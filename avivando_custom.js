/* AVIVANDO EL FUEGO · Radio · v35 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var Pn=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function _n(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let l of Pn)a.save(),a.translate(
l.x,l.y),a.scale(l.e,l.e),a.fill(new Path2D(l.d)),a.restore();return e}function Yt(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+Pn.map(l=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+l.x+" "+l.y+") scale("+l.e+')" d="'+l.d+'"/>').join("")+"</svg>"}var kt="Programado desde la Cabina",Zt=kt+" (sin terminar)",St="10_Programas",Jo={programa:St+"/Grabados",jingle:St+"/Jingles"},Pt=1572864,st=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],On=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Xo=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],In=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Bn=e=>`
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
  </div></div>`,Ya=e=>String(e).padStart(2,"0"),ft=e=>Array.isArray(e)?e:e&&e.rows||[],Kt=e=>new Promise(a=>setTimeout(a,e)),Yo=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",nn=(e,a)=>(e%12||12)+":"+Ya(a)+(e<12?" a. m.":" p. m."),Un=e=>nn(Math.floor(e/100),e%100),Ot=e=>Math.floor(e/100)*60+e%100,Rn=e=>Math.floor(e/60)*100+e%60,en=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Nn=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+Ya(e%60)),pt=e=>e.replace(/\.?$/,"."),it=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1],Zo=(e,a,l)=>e+"-"+Ya(a)+"-"+Ya(l),bt=e=>{let[a,l,j]=e.split("-").map(Number);return new Date(Date.UTC(a,l-1,j))},at=(e,a)=>{let l=bt(e);return l.setUTCDate(l.getUTCDate()+a),Zo(l.getUTCFullYear(),
l.getUTCMonth()+1,l.getUTCDate())},Mt=e=>(bt(e).getUTCDay()+6)%7+1,_t=(e,a)=>e===a?"hoy":e===at(a,1)?"mañana":"el "+st[Mt(e)-1]+" "+Rt(e,a),Rt=(e,a)=>{let[l,j,b]=e.split("-").map(Number);return b+" de "+On[j-1]+(a&&Math.
abs(bt(a)-bt(e))>26e9?" de "+l:"")};function Oa(e,a=new Date){let l={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).
formatToParts(a).forEach(j=>{l[j.type]=j.value})}catch{return Oa("",a)}return{d:l.year+"-"+l.month+"-"+l.day,m:Number(l.hour)%24*60+Number(l.minute)}}var Nt=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function on(e){
let a=Nt.exec(e||"");return a?"En vivo del "+Number(a[3])+" de "+On[Number(a[2])-1]+", "+nn(Number(a[4]),Number(a[5])):""}function Vn(e,a){let l=Ot(e.start_time),j=a.m<l?a.d:at(a.d,1);e.start_date&&e.start_date>j&&(j=e.start_date);
for(let b=0;b<8;b++,j=at(j,1)){if(e.end_date&&j>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Mt(j)))return{d:j,m:l}}return null}var Ia=e=>!!e.start_date&&e.start_date===e.end_date;function Tt(e,a){
let l=Un(e.start_time),j=(e.days||[]).map(Number).sort();if(Ia(e)){let b=_t(e.start_date,a).replace(/^el /,"");return b.charAt(0).toUpperCase()+b.slice(1)+", "+l}return(!j.length||j.length===7?"Cada día":j.join("")==="1\
2345"?"De lunes a viernes":"Cada "+it(j.map(b=>st[b-1])))+", "+l}var Ct=e=>Math.round(bt(e)/864e5),Hn=e=>new Date(e*864e5).toISOString().slice(0,10),It=e=>(e+3)%7+1,At=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,
5,6,7],tn=(e,a)=>(!e.start_date||a>=Ct(e.start_date))&&(!e.end_date||a<=Ct(e.end_date))&&At(e).includes(It(a));function mt(e,a,l,j,b){let D=Ot(e.start_time),A=Ot(l.start_time),d=Math.max(1,a/60-2),h=Math.max(1,j/60-2),p=Ct(
b.d),S=new Set;for(let q=p-1;q<p+400;q++)if(tn(e,q))for(let m=-1;m<2;m++){let Y=m*1440+A-D;(Y>=0?Y<d:-Y<h)&&tn(l,q+m)&&((q-p)*1440+D>b.m||(q+m-p)*1440+A>b.m)&&S.add(q)}return[...S]}function an(e,a,l,j){if(!a.length)return[
e];if(Ia(e))return[];if(!Ia(l)){let D=a.map(It),A=At(e).filter(d=>!D.includes(d));return A.length?[{...e,days:A}]:[]}let b=[e];for(let D of a){let A=b.pop(),d=Hn(D);if(b.push({...A,end_date:at(d,-1)}),A.end_date&&A.end_date<=
d)break;b.push({...A,id:void 0,start_date:at(d,1)})}return b=b.filter(D=>Vn(D,j)),b.length&&(b[0].id=e.id),b}function Fn(e){let{$:a,I:l,O:j,recordar:b}=e,D="/api/station/"+e.CFG.shortcode+"/",A=(t,s)=>{t.textContent!==s&&
(t.textContent=s)},d=(t,s,f)=>{let w=document.createElement(t);return s&&(w.className=s),f!=null&&(w.textContent=f),t==="button"&&(w.type="button"),w},h="nada",p=[],S=[],q="",m="",Y="",O=null,H=null,ie=0,V=40;async function F(){
let t=await fetch("/profile",{credentials:"same-origin"}),s=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!s)throw Object.assign(new Error("sesión"),{cerrada:!0});return Y=s[1]}async function P(t,s={},f){let w={
Accept:"application/json"},C=!!s.method,U=s.cuerpo;s.json&&(w["Content-Type"]="application/json",U=JSON.stringify(s.json)),C&&(w["X-API-CSRF"]=Y||await F());let v=await fetch(D+t,{method:s.method||"GET",headers:w,body:U,
cache:"no-store"});if(v.status===401||v.status===403){if(C&&!f)return Y="",P(t,s,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!v.ok){let z=await v.json().catch(()=>null);throw Object.assign(new Error(z&&
(z.formatted_message||z.message)||String(v.status)),{estado:v.status})}return s.crudo?v:v.status===204?null:v.json().catch(()=>null)}async function I(t,s,f,w){let C=Math.max(1,Math.ceil(t.size/Pt)),U="cabina-"+Date.now().
toString(36)+"-"+t.size,v=1,z=0,x=0;for(;v<=C;){let le=t.slice((v-1)*Pt,Math.min(t.size,v*Pt)),Q=new FormData,te={currentDirectory:s,flowChunkNumber:v,flowChunkSize:Pt,flowCurrentChunkSize:le.size,flowTotalSize:t.size,flowTotalChunks:C,
flowIdentifier:U,flowFilename:f,flowRelativePath:f};Object.keys(te).forEach(Z=>Q.append(Z,te[Z])),Q.append("file_data",le,f);try{let Z=await P("files/upload",{method:"POST",cuerpo:Q,crudo:!0});if(v===C){if(Z.status===204){
if(++x>2)throw Object.assign(new Error("faltan partes"),{fijo:!0});v=1;continue}let be=await Z.json().catch(()=>null);if(!be||be.success===!1)throw Object.assign(new Error(be&&be.message||"la radio no lo aceptó"),{fijo:!0})}
w(v++/C),z=0}catch(Z){if(Z.cerrada||Z.fijo||navigator.onLine!==!1&&++z>5)throw Z;if(navigator.onLine===!1){w((v-1)/C,"Sin internet: sigo en cuanto vuelva…");let be=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
be>9e5)throw Z;await Kt(1e3)}}else await Kt(1200*z)}}}let T=async(t,s)=>ft(await P("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(f=>String(f.path).
split("/").pop()===s&&f.media&&f.media.id);async function G({blob:t,tipo:s,titulo:f,artista:w,creada:C,ext:U,segundos:v,alir:z}){let x=new Date(C),le=""+x.getFullYear()+Ya(x.getMonth()+1)+Ya(x.getDate())+"-"+Ya(x.getHours())+
Ya(x.getMinutes())+Ya(x.getSeconds())+"_"+Yo(f)+"."+U,Q=Jo[s];await I(t,Q,le,z),z(1,"Comprobando que llegó entera…");let te=null;for(let Z=0;Z<7&&!te;Z++)Z&&await Kt(900*Z),te=await T(Q,le).catch(be=>{if(be.cerrada)throw be;
return null});if(!te)throw new Error("no aparece en la radio");if(te.size&&Math.abs(te.size-t.size)>4096&&Math.abs((te.media.length||0)-v)>3)throw new Error("llegó incompleta");return te.media.title!==f&&await P("file/"+
te.media.id,{method:"PUT",json:w?{title:f,artist:w}:{title:f}}).catch(()=>{}),h="nada",e.mesa().refrescar(),{id:te.media.id,t:f,s:v,tipo:s,listas:[]}}let J=t=>t.description===kt,Se=(t,s)=>!t.end_date||t.end_date>=s,Pe=()=>Oa(
e.zona()).d,Oe=t=>(j.emisiones||[]).find(s=>t>s.en-24e4&&t<Math.max(s.en+24e4,s.fin||0));function oe(t,s){let f=[],w=new Map,C=v=>!v||!v.title||Nt.test(v.title),U=(v,z)=>{let x=C(v)&&z&&Oe(z);return C(v)?x&&x.t?x.t+(z-x.
en>24e4?" (sigue)":""):"":v.title};return ft(s).forEach(v=>{let z=v.recording,x=Date.parse(v.timestampStart),le=v.timestampEnd?Date.parse(v.timestampEnd):0,Q=le?(le-x)/1e3:0;if(!z){(!le||Date.now()-le<6e5)&&f.push({k:"b"+
v.id,tipo:"vivo",t:le?"Tu programa de hace un momento":"En vivo ahora",en:x,s:Q,espera:le?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let te=D+"streamer/"+v.streamer.
id+"/broadcast/"+v.id;w.set(z.path.split("/").pop(),f.push({k:"b"+v.id,tipo:"vivo",en:x,s:Q,b:v.id,dj:v.streamer.id,peso:z.size,listas:[],t:U(null,x),toca:te+"/download",ruta:z.path})-1)}),ft(t).forEach(v=>{let z=String(
v.path||""),x=z.split("/");if(x[0].toLowerCase()!==St.toLowerCase())return;let le=x[x.length-1],Q=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(le),te=/^jingles$/i.test(x[1])?"jingle":/^en_vivo$/i.test(x[1])?"vivo":"program\
a",Z=w.get(le),be=Z==null?null:f[Z],Be=be||{k:"m"+v.id,tipo:te,en:Q?new Date(+Q[1],Q[2]-1,+Q[3],+Q[4],+Q[5]).getTime():(v.uploaded_at||v.mtime||0)*1e3};be||f.push(Be),Object.assign(Be,{id:v.id,s:v.length||Be.s||0,ruta:z,
a:v.artist||"",crudo:Be.tipo==="vivo"&&C(v),t:U(v,Be.en)||Be.t,toca:D+"file/"+v.id+"/play",listas:(v.playlists||[]).filter(Qe=>!Qe.folder).map(Qe=>Qe.id),deCarpeta:(v.playlists||[]).filter(Qe=>Qe.folder).map(Qe=>Qe.id)})}),
f.forEach(v=>{let z=Oa(e.zona(),new Date(v.en));v.dia=z.d,v.min=z.m,v.t||(v.t=v.tipo==="vivo"?"En vivo del "+Rt(z.d,Pe()):"Grabación del "+Rt(z.d,Pe()),v.sinNombre=!0)}),f.sort((v,z)=>z.en-v.en)}async function ee(){for(let t of p.
slice()){let s=t.id&&t.crudo&&Oe(t.en);if(!(!s||!s.t)){t.crudo=!1;try{await P("file/"+t.id,{method:"PUT",json:{title:t.t,artist:s.h||e.CFG.station}}),s.ok=1,b()}catch{}}}}let De=t=>S.filter(s=>s.is_enabled&&J(s)&&(t.listas||
[]).includes(s.id)),Le=()=>S.find(t=>t.is_enabled&&t.is_jingle&&/separador|jingle/i.test(t.name))||S.find(t=>t.is_enabled&&t.is_jingle);async function ke(t){if(h==="cargando")return H;let s=h;return h="cargando",(!t||s!==
"lista")&&r(),H=(async()=>{try{let[f,w,C]=await Promise.all([P("files?searchPhrase="+St),P("streamers/broadcasts?per_page=200"),P("playlists")]);S=ft(C),p=oe(f,w),h="lista",se(),ee()}catch(f){h=t&&s==="lista"&&!f.cerrada?
"lista":f.cerrada?"cerrada":"error"}r()})(),H}function Ve(t){let s=Oa(e.zona()),f=[];return De(t).forEach(w=>(w.schedule_items||[]).filter(C=>Se(C,s.d)).forEach(C=>{let U=Tt(C,s.d),v=!Ia(C)&&f.find(z=>z.l===w&&z.t===U);v?
v.xs.push(C):f.push({l:w,t:U,xs:[C],no:""})})),f.forEach(w=>{let C=w.xs[0],U=[],v=Math.max(...w.xs.map(z=>z.start_date?Ct(z.start_date):0));if(!Ia(C))for(let z=Ct(s.d)+(s.m>=Ot(C.start_time)?1:0);z<v&&U.length<3;z++)At(C).
includes(It(z))&&!w.xs.some(x=>tn(x,z))&&U.push(_t(Hn(z),s.d));U.length&&(w.no=", menos "+it(U))}),f}function se(){if(W)return;let t=at(Pe(),-1);S.filter(s=>s.description===Zt||J(s)&&(s.num_songs===0||Array.isArray(s.schedule_items)&&
s.schedule_items.every(f=>f.end_date&&f.end_date<t))).forEach(s=>{S=S.filter(f=>f!==s),P("playlist/"+s.id,{method:"DELETE"}).catch(()=>{})})}let W=0,B=(t,s)=>({name:t,description:Zt,type:"default",source:"songs",order:"s\
equential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:s}),ue=t=>t.map(({id:s,start_time:f,end_time:w,
start_date:C,end_date:U,days:v})=>({...s?{id:s}:{},start_time:f,end_time:w,start_date:C||null,end_date:U||null,days:(v||[]).map(Number),loop_once:!1}));async function Ne(t,s){W++;try{if(!t.id)throw new Error("La radio to\
davía lo está guardando. Espera unos minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let v=Oe(t.en);await P("file/"+t.id,{method:"PUT",json:{title:t.t,artist:t.a&&!Nt.test(t.a)?t.a:v&&v.h||e.CFG.station}}),t.sinNombre=
t.crudo=!1}let f=De(t)[0],w=Oa(e.zona());if(f){let v=await P("playlist/"+f.id),z=(v.schedule_items||[]).flatMap(x=>an(x,mt(x,t.s,s,t.s,w),s,w)).concat([s]);await P("playlist/"+f.id,{method:"PUT",json:{schedule_items:ue(z),
backend_options:["interrupt","single_track"],is_enabled:!0}}),await je(f.id,z.length);return}let C=await P("playlists",{method:"POST",json:B(t.t,ue([s]))}),U=C&&(C.id||C.data&&C.data.id);if(!U){let v=ft(await P("playlist\
s")).filter(z=>z.description===Zt&&z.name===t.t&&!Number(z.num_songs)).pop();U=v&&v.id}if(!U)throw new Error("La radio no creó el horario.");try{await je(U,1),await P("file/"+t.id,{method:"PUT",json:{playlists:t.listas.
concat([U])}}),await P("playlist/"+U,{method:"PUT",json:{is_enabled:!0,description:kt}});let v=await je(U,1);if(!v.is_enabled||!Number(v.num_songs))throw new Error("La radio no guardó el horario.")}catch(v){throw await P(
"playlist/"+U,{method:"DELETE"}).catch(()=>{}),v}}finally{W--}}async function je(t,s){let f=await P("playlist/"+t);if((f.schedule_items||[]).length<s)throw new Error("La radio no guardó la hora.");return f}async function He(t,s){
W++;try{let f=await P("playlist/"+t.id),w=s(f.schedule_items||[]);w.length?await P("playlist/"+t.id,{method:"PUT",json:{schedule_items:ue(w)}}):await P("playlist/"+t.id,{method:"DELETE"})}catch(f){if(f.estado!==404)throw f}finally{
W--}}async function qe(t,s){let f=Le()||await P("playlists").then(C=>(S=ft(C),Le()));if(!f)throw new Error("No encuentro la lista de separadores.");let w=(t.listas||[]).filter(C=>C!==f.id);s&&w.push(f.id),await P("file/"+
t.id,{method:"PUT",json:{playlists:w}}),t.listas=w}let X=null,Me="semana",xe=[6],ve=!1,Ce=null;function ge(t){X=t;let s=Oa(e.zona());Ce=null,ve=!1,Me="semana",xe=[Mt(s.d)],a("ponle-f").min=s.d,a("ponle-f").value=at(s.d,1),
a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(Ke),R(),a("ponle").querySelector(".cb\
-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function Ke(){a("ponle").hidden||(a("ponle").hidden=!0,X=null,e.tapar(!1),e.atras.cerrar(Ke))}function ia(){let[t,s]=(a("ponle-h").value||"").split(":").map(Number),
f=a("ponle-f").value;if(isNaN(t)||isNaN(s))return{falta:"Elige la hora."};if(Me==="vez"&&!f)return{falta:"Elige el día."};if(Me==="semana"&&!xe.length)return{falta:"Elige al menos un día de la semana."};let w=Oa(e.zona()),
C=t*60+s,U=Math.min(1435,Math.max(5,Math.ceil((X.s/60+1)/5)*5)),v={start_time:Rn(C),end_time:Rn((C+U)%1440),start_date:null,end_date:null,days:Me==="semana"?xe.slice().sort():[]};if(Me==="vez"){if(f<w.d||f===w.d&&C<=w.m)
return{falta:"Esa hora ya pasó. Elige otra."};v.start_date=v.end_date=f}else(w.m-C+1440)%1440<=U&&(v.start_date=w.m>=C?at(w.d,1):w.d);return{x:v}}function R(){if(!X)return;let t=Pe(),s=a("ponle-ya"),f=Ve(X);A(a("ponle-n"),
"«"+X.t+"» · "+en(X.s)),s.textContent="",s.hidden=!f.length,f.forEach(Q=>{let te=d("li"),Z=d("button","cb-redondo"),be=Q.xs.map(Be=>Be.id);Z.innerHTML=l.quitar,Z.setAttribute("aria-label","Quitar "+Q.t),Z.disabled=ve,
Z.onclick=()=>he(async()=>(await He(Q.l,Be=>Be.filter(Qe=>!be.includes(Qe.id))),"Listo: ya no sale a esa hora.")),te.append(d("span","",Q.t+Q.no),Z),s.appendChild(te)}),a("ponle").querySelectorAll("[data-cada]").forEach(
Q=>Q.setAttribute("aria-pressed",String(Q.dataset.cada===Me))),a("ponle-fl").hidden=Me!=="vez",a("ponle-d").hidden=Me!=="semana",a("ponle-d").querySelectorAll("button").forEach(Q=>Q.setAttribute("aria-pressed",String(xe.
includes(Number(Q.dataset.d)))));let w=ia(),C=a("ponle-dice"),U=a("ponle-si");if(U.disabled=ve||!!w.falta,A(U,ve?"Guardando…":Ce?w.x&&Ia(w.x)&&!Ia(Ce[0].y[0])?"Cambiar ese día":"Cambiarlo por este":f.length?"Agregar e\
sta hora":"Programar"),ve)return;if(Ce){A(C,ce(w.x)),C.dataset.tono="ojo";return}if(C.dataset.tono=w.falta?"ojo":"",w.falta){A(C,w.falta);return}let v=Oa(e.zona()),z=Vn(w.x,v),x=new Date().getTimezoneOffset()!==ye()?", h\
ora de la radio":"",le=Me==="vez"?_t(w.x.start_date,v.d):Me==="dia"?"todos los días":w.x.days.join("")==="12345"?"de lunes a viernes":"cada "+it(w.x.days.map(Q=>st[Q-1]));A(C,pt("Sale "+le+" a las "+Un(w.x.start_time)+x)+
(Me!=="vez"&&z?" La próxima: "+_t(z.d,v.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function ne(t,s){let f=Oa(e.zona()),w=[];for(let C of S){if(!C.is_enabled||!J(C)||(t.listas||[]).includes(C.id))
continue;let U=(p.find(z=>(z.listas||[]).includes(C.id))||{}).s||Number(C.total_length)||3600,v=(C.schedule_items||[]).filter(z=>Se(z,f.d)&&mt(z,U,s,t.s,f).length);v.length&&w.push({l:C,s:U,y:v})}return w}function ce(t){
let s=Oa(e.zona()),f=x=>x.replace(/^./,le=>le.toLowerCase()),w="«"+Ce[0].l.name+"»",{s:C,y:U}=Ce[0];if(Ce.length>1)return"A esa hora ya salen "+it(Ce.map(x=>"«"+x.l.name+"»"))+". Si lo cambias, "+(Ia(t)?"ese día sale\
 este en su lugar.":"este ocupa su lugar.");if(Ia(U[0]))return w+" ya está para "+pt(f(Tt(U[0],s.d)))+" Si lo cambias, no sale.";if(Ia(t))return"A esa hora ya sale "+w+". Si lo cambias, ese día sale este y después "+w+
" sigue como siempre.";let v=[...new Set(U.flatMap(x=>mt(x,C,t,X.s,s).map(It)))].sort(),z=Ce[0].l.schedule_items.some(x=>Se(x,s.d)&&an(x,mt(x,C,t,X.s,s),t,s).length);return"A esa hora ya sale "+w+", "+pt(f(Tt(U[0],s.d)))+
" Si lo cambias, "+(z?"ya no sale a esa hora"+(v.length>6?"":" los "+it(v.map(x=>st[x-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function ye(){let t=new Date,s=Oa(e.zona(),t),f=bt(s.d).getTime()+s.m*6e4;return Math.
round((Math.floor(t/6e4)*6e4-f)/6e4)}async function he(t){ve=!0,R();let s="",f=!1;try{s=await t()}catch(C){f=!0,C.cerrada?(Xe(),s="Entra al panel de la radio y vuelve a intentar."):s=/^(La radio|No encuentro)/.test(C.message)?
C.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let w=X&&X.k;return await ke(!0),ve=!1,Ce=null,w&&(X=p.find(C=>C.k===w)||X),R(),X&&(A(a("ponle-dice"),s),a("ponle-dice").dataset.tono=f?"\
mal":"bien"),!f}function Je(){let t=ia();if(t.falta||!X)return;let s=X,f=t.x,w=Oa(e.zona()),C=De(s).flatMap(x=>x.schedule_items||[]).filter(x=>Se(x,w.d)&&mt(x,s.s,f,s.s,w).length),U=C.length>0&&(Ia(f)||At(f).every(x=>C.some(
le=>!Ia(le)&&At(le).includes(x))));if(!Ce){let x=ne(s,f);if(x.length){Ce=x,R();return}if(U){A(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let v=Ce||[],z=a("ponle-nn").value.
trim();s.sinNombre&&z&&(s.t=z),he(async()=>{U||await Ne(s,f);for(let{l:x,s:le}of v)await He(x,Q=>Q.flatMap(te=>an(te,mt(te,le,f,s.s,w),f,w)));return pt("Listo. "+Tt(f,Pe()))}).then(x=>{x&&(Ke(),ze(pt("«"+s.t+"» quedó pr\
ogramado: "+Tt(f,Pe()).replace(/^./,le=>le.toLowerCase()))))})}st.forEach((t,s)=>{let f=d("button","",t.slice(0,2).replace(/^./,w=>w.toUpperCase()));f.dataset.d=s+1,f.setAttribute("aria-label",t),f.onclick=()=>{xe=xe.includes(
s+1)?xe.filter(w=>w!==s+1):xe.concat([s+1]),Ce=null,R()},a("ponle-d").appendChild(f)}),a("ponle").querySelectorAll("[data-cada]").forEach(t=>{t.onclick=()=>{Me=t.dataset.cada,Ce=null,R()}}),["ponle-f","ponle-h"].forEach(
t=>{a(t).oninput=a(t).onchange=()=>{Ce=null,R()}}),a("ponle-no").onclick=Ke,a("ponle-si").onclick=Je,a("ponle").addEventListener("click",t=>{t.target.id==="cb-ponle"&&Ke()});let Te=null;function Ze(){let t=Te;if(t){Te=null,
clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),r()}}function ae(t){if(Te&&Te.k===t.k){Te.a.paused?Te.a.play().catch(()=>{}):Te.a.pause(),r();return}Ze();let s=e.motor(),f=new Audio,
w=s.createGain();s.createMediaElementSource(f).connect(w),w.connect(e.casa()),f.src=t.toca;let C=Te={k:t.k,a:f,g:w,t:0,s:t.s};f.onended=Ze,f.onplay=f.onpause=()=>{Te===C&&r()},f.onerror=()=>{Te===C&&(Ze(),P("playlists").
then(()=>ze("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),U=>{U.cerrada&&(h="cerrada",r())}))},C.t=setInterval(Re,250),f.play().catch(()=>{}),r()}let Ee=!1,Re=()=>{if(!Te)return;let t=a("mis-l").querySelector(".cb\
-mi-oye");if(!t)return;let s=isFinite(Te.a.duration)&&Te.a.duration?Te.a.duration:Te.s||1;Ee||(t.querySelector("input").value=Math.round(Te.a.currentTime/s*1e3)),A(t.querySelector("small"),Nn(Te.a.currentTime)+" de "+Nn(
s))};function ze(t,s){O={t,mal:s},clearTimeout(ie),ie=setTimeout(()=>{O=null,r()},9e3),r(),a("mis").hidden&&e.contarle(t,!s)}function Xe(){e.hoja("Entra al panel de la radio","<p>Tu sesión del panel está cerrada en este \
navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},"fuerte"]])}function Fe(t){
t&&(m=t,q=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(Ie),a("mis-x").focus({preventScroll:!0})),V=40,e.grabadora().refrescar(),ke(h==="lista"&&!t),t&&h!=="lista"&&(a("mis-l").scrollTop=0)}function Ie(){
a("mis").hidden||(Ze(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(Ie))}let o=(t,s,f)=>{let w=d("button",f||"cb-suave",t);return w.onclick=s,w},L=t=>[t.sinNombre?"":t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":
"Grabado",(t.dia===Pe()?"hoy, ":t.sinNombre?st[Mt(t.dia)-1]+", ":st[Mt(t.dia)-1]+" "+Rt(t.dia,Pe())+", ")+nn(Math.floor(t.min/60),t.min%60),t.s?en(t.s):""].filter(Boolean).join(" · ");function $(t){let s=d("li"),f=d("di\
v","cb-mi"),w=Te&&Te.k===t.k,C=d("button","cb-mi-t");if(s.dataset.k=t.k,s.dataset.tipo=t.tipo,C.append(d("b","",t.t),d("small","",L(t))),t.espera)return s.classList.add("cb-espera"),C.append(d("small","",t.espera)),C.disabled=
!0,f.append(C),s.append(f),s;let U=d("button","cb-redondo cb-oir"),v=d("button","cb-redondo cb-mi-m"),z=m===t.k,x=()=>{m=z?"":t.k,r()};if(U.innerHTML=w&&!Te.a.paused?l.pausa:l.play,U.setAttribute("aria-label",(w&&!Te.a.paused?
"Pausar «":"Oír «")+t.t+"»"),U.onclick=()=>ae(t),C.setAttribute("aria-expanded",String(z)),C.onclick=x,v.innerHTML=l.puntos,v.setAttribute("aria-label","Más opciones de «"+t.t+"»"),v.setAttribute("aria-expanded",String(
z)),v.onclick=x,f.append(U,C,v),s.append(f),w){let Q=d("div","cb-mi-oye"),te=d("input");te.type="range",te.min=0,te.max=1e3,te.value=0,te.setAttribute("aria-label","Por dónde va"),te.oninput=()=>{Ee=!0},te.onchange=()=>{
Ee=!1;let Z=Te&&isFinite(Te.a.duration)?Te.a.duration:t.s;Te&&(Te.a.currentTime=te.value/1e3*Z)},Q.append(te,d("small","","0:00")),s.append(Q)}let le=d("div","cb-mi-f");if(t.tipo==="jingle"){let Q=Le(),te=!!Q&&(t.listas.
includes(Q.id)||(t.deCarpeta||[]).includes(Q.id)),Z=o("Suena entre canciones",()=>y(Z,async()=>(await qe(t,!te),te?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),be=e.mesa().tieneSep(
t.id),Be=o("En mis separadores",()=>{if(be)e.mesa().quitarSep(t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){ze("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}
r()});Z.setAttribute("aria-pressed",String(te)),Be.setAttribute("aria-pressed",String(be)),le.append(Z,Be)}else{let Q=Ve(t),te=o("",()=>ge(t));te.innerHTML=l.hora,te.append(d("span","",Q.length?it(Q.slice(0,2).map((Z,be)=>be?
Z.t.toLowerCase():Z.t))+(Q.length>2?" y más":""):"Programar")),te.setAttribute("aria-label",Q.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),te.setAttribute("aria-pressed",String(!!Q.length)),le.append(
te)}if(s.append(le),z){let Q=d("div","cb-mi-mas"),te=t.id?{id:t.id,t:t.t,a:t.a&&!Nt.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;te&&Q.append(o("Cambiar el nombre",()=>k(t)),o("Poner en mi fila",()=>{e.mesa().meter(
te),ze("«"+t.t+"» está en tu fila de música.")}));let Z=d("a","cb-suave","Descargar");Z.href=t.toca,Z.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),Q.append(Z,o("Borrar",()=>N(
t))),s.append(Q)}return s}function i(t){let s=d("li","cb-local"),f=d("div","cb-mi"),w=d("button","cb-mi-t"),C=t.trabajo;if(w.append(d("b","",t.t),d("small","",C?C.t:"Solo en este equipo · "+en(t.s)+(t.cortada?" · se cer\
ró la página mientras grababas":""))),w.onclick=()=>e.grabadora().abrir(t.id),f.append(w,o(C&&!C.mal?"Ver":"Abrir",w.onclick,"cb-fuerte")),s.append(f),C&&!C.mal){let U=d("i","cb-progreso"),v=d("b");v.style.transform=`s\
caleX(${C.n||0})`,U.append(v),s.append(U)}return s}async function y(t,s){t.disabled=!0;try{let f=await s();await ke(!0),ze(f)}catch(f){t.disabled=!1,f.cerrada?Xe():ze("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}
function k(t){e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],
["Guardar",()=>{let f=a("nuevo").value.trim();f&&(e.cerrarHoja(),y({},async()=>{await P("file/"+t.id,{method:"PUT",json:{title:f}});for(let w of De(t))await P("playlist/"+w.id,{method:"PUT",json:{name:f}});return e.mesa().
renombrar(t.id,f),"Ahora se llama «"+f+"»."}))},"fuerte"]]);let s=a("nuevo");s.value=t.t,s.focus({preventScroll:!0}),s.select(),s.onkeydown=f=>{f.key==="Enter"&&a("hoja-b").lastChild.click()}}function N(t){let s=Ve(t),
f=d("p","","Se borra de la radio y no se puede recuperar."+(s.length?pt(" También deja de salir: "+it(s.map(w=>w.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",f.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),Te&&
Te.k===t.k&&Ze(),y({},async()=>{for(let w of De(t))await P("playlist/"+w.id,{method:"DELETE"});return t.id&&await P("file/"+t.id,{method:"DELETE"}),t.b&&await P("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&
e.mesa().olvidar(t.id),m="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function r(){let t=e.grabadora()?e.grabadora().piezas():[],s=a("a-mis-t"),f=t.find(Z=>Z.trabajo&&!Z.trabajo.mal);if(A(s,f?f.trabajo.
t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=f?"sube":String(!!t.length),
a("mis").hidden)return;let w=a("mis-l"),C=a("mis-f"),U=a("mis-dice"),v=w.scrollTop,z=h==="lista"||h==="cargando"&&p.length,x=document.activeElement&&w.contains(document.activeElement)?[document.activeElement.closest("li").
dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),U.textContent="",O){let Z=d("p","cb-aviso",O.t);Z.dataset.tono=O.mal?"mal":"bien",U.append(Z)}if(!z)if(U.append(d(
"p","",h==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":h==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus p\
rogramas de la radio…")),h==="cerrada"){let Z=d("a","cb-fuerte","Entrar al panel");Z.href="/login",Z.target="_blank",Z.rel="noopener",U.append(Z,o("Ya entré",()=>ke()))}else h==="error"&&U.append(o("Intentar otra vez",
()=>ke()));let le=Z=>Ve(Z).length>0||Z.tipo==="jingle"&&Le()&&(Z.listas||[]).includes(Le().id),Q=(Z,be)=>!be||(be==="hora"?le(Z):Z.tipo===be),te=z?p.filter(Z=>Q(Z,q)):[];if(C.textContent="",C.hidden=!z||!p.length,Xo.forEach(
([Z,be])=>{let Be=p.filter(ea=>Q(ea,Z)).length;if(Z&&!Be&&q!==Z)return;let Qe=o(be+" "+Be,()=>{q=Z,V=40,w.scrollTop=0,r()},"");Qe.setAttribute("aria-pressed",String(q===Z)),C.append(Qe)}),w.textContent="",q||t.forEach(Z=>w.
append(i(Z))),te.slice(0,V).forEach(Z=>w.append($(Z))),te.length>V){let Z=d("li");Z.append(o("Ver más",()=>{V+=40,r()})),w.append(Z)}if(z&&!te.length&&!t.length&&w.append(d("li","cb-vacio",q?"Aquí no hay ninguno todavía\
.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),A(a("mis-cuenta"),z?"Están en la radio, en la carpeta «"+St+"»":""),w.scrollTop=v,Re(),x){let Z=[...w.children].
find(Be=>Be.dataset.k===x[0]),be=Z&&[...Z.querySelectorAll("button")].find(Be=>Be.className===x[1]);be&&be.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-mis").onclick=()=>Fe(),a("mis-x").onclick=Ie,a("mis").addEventListener(
"click",t=>{t.target.id==="cb-mis"&&Ie()}),a("mis-graba").onclick=()=>{Ie(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&!a("mis").hidden&&h==="cerrada"&&ke()}),setInterval(()=>{!a("mis").
hidden&&!document.hidden&&h==="lista"&&p.some(t=>t.espera)&&a("ponle").hidden&&!Te&&ke(!0)},2e4),setTimeout(()=>{(j.emisiones||[]).some(t=>t.t&&!t.ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&h==="nada"&&ke(!0)},8e3);
function c(t,s,f,w){let C="«"+s.titulo+"» quedó guardado en la radio."+(w||"");f?(Fe("m"+t.id),ke().then(()=>ze(C,!!w))):(e.contarle(C,!w),a("mis").hidden||ke(!0))}return{abrir:Fe,cerrar:Ie,abierta:()=>!a("mis").hidden||
!a("ponle").hidden,subir:G,entreCanciones:qe,guardado:c,entrar:Xe,pintar:r,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(Ie(),!0):(Ke(),!0),_:()=>({estado:h,items:p.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.
id||null,s:Math.round(t.s),horas:De(t).length})),filtro:q,oye:Te?Te.k:""})}}var rn=1.4,$n=3,Lt=12,lt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Gn=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
sn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ko=e=>e.charAt(0).toUpperCase()+e.slice(1),er=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Qn=e=>Ko(er.reduce((a,[l,j])=>a.replace(l,j),e)),Wn=e=>e+(e===1?" canción":" canciones"),ln=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],ar=e=>{let a=ln.find(([l])=>l.test(e));
return a?a[1]:e},cn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',un='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Jn=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Xn=e=>`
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
    </section>`,Yn=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Zn=e=>`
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
    <div class="cb-bib-aire">${cn}${un}</div>
  </div></div>`;function Kn(e){let{$:a,I:l,CFG:j,O:b,recordar:D,motor:A,limpiarTitulo:d,movil:h}=e,p="/api/station/"+j.shortcode+"/",S=u=>u.f?u.u||(u.u=URL.createObjectURL(u.f)):p+"file/"+u.id+"/play",q=(u,E,_)=>{let re=document.
createElement(u);return E&&(re.className=E),_!=null&&(re.textContent=_),u==="button"&&(re.type="button"),re},m=(u,E)=>{u.textContent!==E&&(u.textContent=E)},Y=null,O,H,ie,V,F,P,I,T=null,G=!1,J=!1,Se=1,Pe=0,Oe=0,oe=(b.fila||
[]).slice(),ee=oe.length?0:-1,De=(u,E)=>(u==null?E:u)/100,Le=(u,E,_)=>{let re=Y.currentTime,Ae=u.gain,fe=Ae.value;Ae.cancelScheduledValues(re),Ae.setValueAtTime(fe,re),Ae.linearRampToValueAtTime(E,re+_)};function ke(u){Y=
u.ctx,O=u.G(De(b.volMus,60)),H=u.G(1),ie=u.G(De(b.volSep,80)),O.connect(H),[H,ie].forEach(_=>{_.connect(u.maestro),_.connect(u.casa)});let E=(_,re)=>{let Ae=new Audio,fe=u.G(re);Ae.preload="auto",Y.createMediaElementSource(
Ae).connect(fe),fe.connect(_);try{Ae.load()}catch{}return{a:Ae,g:fe,m:null,src:"",t:0,espera:!1}};V=E(O,0),F=E(O,0),P=E(ie,1),I=E(u.casa,1),[V,F].forEach(_=>{_.a.addEventListener("timeupdate",()=>{_===T&&!_.a.loop&&!_.a.
paused&&!G&&Ve()&&_.a.duration>20&&_.a.duration-_.a.currentTime<rn+.8&&W(ee+1)}),_.a.addEventListener("ended",()=>{_===T&&qe()}),_.a.addEventListener("error",()=>{_===T&&_.src&&_.m&&X(_)}),["playing","pause","waiting"].forEach(
re=>_.a.addEventListener(re,()=>{_===T&&(_.espera=re==="waiting",Ie())}))}),P.a.addEventListener("ended",()=>{Pe=0,r()}),P.a.addEventListener("error",()=>{!Pe||!P.src||(Pe=0,r(),Be())}),I.a.addEventListener("ended",()=>qa())}
let Ve=()=>b.sola!==!1&&!!oe[ee+1]&&!e.hablaLuego(),se=()=>!!(T&&T.m&&!T.a.paused&&!T.a.ended);function W(u){let E=oe[u];if(!E)return;A(),qa(),e.empieza();let _=T===V?F:V,re=T,Ae=se();clearTimeout(_.t),G=J=!1,re&&(clearTimeout(
re.t),Le(re.g,0,Ae?rn:.04),re.t=setTimeout(()=>{re.a.pause(),re.m=null,Ne()},Ae?rn*1e3+80:60)),T=_,ee=u,_.m=E,_.espera=!0;let fe=S(E);_.src!==fe||_.a.error?(_.src=fe,_.a.src=fe):_.a.currentTime>.2&&(_.a.currentTime=0),_.
a.loop=B(),Le(_.g,1,Ae?.5:.05);let _e=_.a.play();_e&&_e.catch(()=>{_===T&&Ie()}),o(),re||setTimeout(Ne,1500)}let B=()=>!!b.repite&&!e.hablaLuego();function ue(){T&&(T.a.loop=B()),Ie()}function Ne(){if(!Y||!T)return;let u=T===
V?F:V,E=oe[ee+1];if(!E||!u.a.paused)return;let _=S(E);u.src!==_&&(u.src=_,u.a.src=_)}function je(){if(se()&&!G){let u=T;clearTimeout(u.t),Le(u.g,0,.12),u.t=setTimeout(()=>u.a.pause(),140);return}if(T&&T.m&&T.m===oe[ee]&&
!T.a.ended&&!T.a.error){A(),e.empieza(),clearTimeout(T.t),G=!1,Le(T.g,1,.15);let u=T.a.play();u&&u.catch(()=>{}),Ie();return}W(Math.max(ee,0))}function He(){if(!se()||G)return;let u=T;G=!0,clearTimeout(u.t),Le(u.g,0,$n),
u.t=setTimeout(()=>{u.a.pause(),u.m=null,G=!1,oe[ee+1]&&ee++,o(),e.sinMusica()},$n*1e3+60),Ie()}function qe(){if(Ve()){W(ee+1);return}T.m=null,oe[ee+1]?ee++:J=!0,o(),e.sinMusica()}function X(u){let E=u.m;if(u.m=null,u.src=
"",Me="«"+E.t+"» no se pudo tocar.",xe=Date.now()+6e3,E.id&&Be(),o(),e.hablaLuego()){e.sinMusica();return}b.sola!==!1&&oe[ee+1]&&f.e!=="cerrada"&&setTimeout(()=>{!se()&&oe[ee+1]&&W(ee+1)},900)}let Me="",xe=0;function ve(){
if(qa(),se()){clearTimeout(T.t),G=!1,Le(T.g,0,.2);let u=T;u.t=setTimeout(()=>u.a.pause(),230)}Pe&&(Pe=0,P.a.pause(),r())}let Ce=!1,ge=!1;function Ke(u){if(ge=u,!Y)return;let E=Math.min(u&&b.baja!==!1?.18:1,Pe?.3:1,Ce?.3:
1);E!==Se&&(H.gain.setTargetAtTime(E,Y.currentTime,E<Se?Ce?.03:.09:.5),Se=E);let _=De(b.volSep,80)*(u&&b.baja!==!1?.5:1);_!==ia&&(ie.gain.setTargetAtTime(_,Y.currentTime,.1),ia=_)}let ia=-1,R=u=>{Ce!==u&&(Ce=u,Ke(ge))};function ne(){
if(!se()||G)return;let u=T;G=!0,clearTimeout(u.t),Le(u.g,0,1.3),u.t=setTimeout(()=>{u.a.pause(),G=!1,Ie(),e.sinMusica()},1360),Ie()}function ce(){if(!se()||G)return!1;let u=T,E=u.a,_=performance.now(),re=1500;G=!0,clearTimeout(
u.t);let Ae=ra=>{E.preservesPitch=E.webkitPreservesPitch=E.mozPreservesPitch=ra};Ae(!1);let fe=Y.currentTime,_e=u.g.gain;_e.cancelScheduledValues(fe),_e.setValueAtTime(_e.value,fe),_e.setValueAtTime(1,fe+re/1e3-.35),_e.linearRampToValueAtTime(
0,fe+re/1e3);let We=setInterval(()=>{let ra=(performance.now()-_)/re;if(ra<1&&T===u&&G){try{E.playbackRate=Math.max(.07,Math.pow(1-ra,1.25))}catch{}return}clearInterval(We);try{E.playbackRate=1}catch{}Ae(!0),!(ra<1)&&(E.
pause(),u.m=null,G=!1,oe[ee+1]&&ee++,o(),e.sinMusica())},16);return Ie(),!0}function ye(){let u=oe[ee];return se()&&!G?u:!u||J||u.id&&f.e==="cerrada"?null:(je(),u)}let he=()=>{oe[ee+1]&&W(ee+1)},Je=()=>{b.fila=oe.filter(
u=>u.id).slice(0,80).map(({id:u,t:E,a:_,s:re,art:Ae})=>({id:u,t:E,a:_,s:re,art:Ae})),D()};function Te(u){oe.push(u),ee<0?ee=0:J&&!se()&&(ee=oe.length-1,J=!1),Je(),Ne(),o()}function Ze(u){for(let E of u){if(E.type&&!/^(audio|video)\//.
test(E.type))continue;let _={f:E,t:d(E.name.replace(/\.[^.]+$/,""))||E.name,a:"De este equipo",s:0},re=new Audio;re.preload="metadata",re.onloadedmetadata=()=>{isFinite(re.duration)&&(_.s=re.duration,o()),re.removeAttribute(
"src")},re.src=S(_),Te(_)}}function ae(u){let E=oe[u];if(E){if(T&&T.m===E){let _=T;clearTimeout(_.t),G=!1,Le(_.g,0,.3),_.m=null,_.t=setTimeout(()=>{_.a.pause(),se()||e.sinMusica()},320)}oe.splice(u,1),E.u&&setTimeout(()=>URL.
revokeObjectURL(E.u),800),(u<ee||ee>=oe.length)&&(ee=oe.length?Math.max(ee-1,0):-1),Je(),o()}}function Ee(u,E){if(E<0||E>=oe.length||E===u)return;let _=oe[ee],[re]=oe.splice(u,1);oe.splice(E,0,re),ee=oe.indexOf(_),Je(),Ne(),
Fe()}let Re=u=>Ee(u,u<ee?ee:ee+1),ze=!1;function Xe(u,E,_){if(u.button)return;u.preventDefault();let re=u.currentTarget,Ae=[...a("lista").children],fe=Ae.length>1?Math.abs(Ae[1].offsetTop-Ae[0].offsetTop):E.offsetHeight,
_e=u.clientY,We=_;ze=!0;try{re.setPointerCapture(u.pointerId)}catch{}E.classList.add("cb-lleva");let ra=Ma=>{let Ea=Ma.clientY-_e;E.style.transform=`translateY(${Ea}px)`,We=Math.max(0,Math.min(Ae.length-1,_+Math.round(Ea/
fe))),Ae.forEach((pe,we)=>{pe!==E&&(pe.style.transform=we>_&&we<=We?`translateY(${-fe}px)`:we<_&&we>=We?`translateY(${fe}px)`:"")})},ha=()=>{re.removeEventListener("pointermove",ra),ze=!1,We!==_?Ee(_,We):Fe()};re.addEventListener(
"pointermove",ra),re.addEventListener("pointerup",ha,{once:!0}),re.addEventListener("pointercancel",ha,{once:!0})}function Fe(){if(ze)return;let u=a("lista");u.textContent="",oe.forEach((_,re)=>{let Ae=q("li",re===ee?"on":
re<ee?"ya":""),fe=q("button","cb-mango"),_e=q("button","cb-cancion"),We=q("button","cb-x"),ra=q("span"),ha=re===ee?"Ahora":re===ee+1?"Sigue":"";fe.innerHTML=l.mango,fe.setAttribute("aria-label","Mover «"+_.t+"»: arrastr\
a, o usa las flechas"),fe.onpointerdown=Ea=>Xe(Ea,Ae,re),fe.onkeydown=Ea=>{let pe=Ea.key==="ArrowUp"?-1:Ea.key==="ArrowDown"?1:0;if(!pe)return;Ea.preventDefault(),Ee(re,re+pe);let we=u.children[Math.max(0,Math.min(oe.length-
1,re+pe))];we&&we.firstChild.focus()};let Ma=q("small","",[_.a,_.s?lt(_.s):""].filter(Boolean).join(" · "));if(ha&&Ma.prepend(q("em","",ha)),ra.append(q("b","",_.t),Ma),_e.append(ra),_e.setAttribute("aria-label","Tocar \
ya «"+_.t+"»"),_e.onclick=()=>W(re),We.innerHTML=l.quitar,We.setAttribute("aria-label","Quitar «"+_.t+"» de la fila"),We.onclick=()=>ae(re),Ae.append(fe,_e),!ha&&oe.length>2){let Ea=q("button","cb-luego-b","Que siga");
Ea.setAttribute("aria-label","Que «"+_.t+"» sea la que sigue"),Ea.onclick=()=>Re(re),Ae.append(Ea)}Ae.append(We),u.appendChild(Ae)});let E=oe.reduce((_,re)=>_+(re.s||0),0);a("m-cabeza").hidden=!oe.length,m(a("m-total"),
Wn(oe.length)+(E?" · "+Gn(E):""))}function Ie(){let u=oe[ee],E=se(),_=oe[ee+1];if(a("mini").hidden=!u||!(E||e.alAire()),a("plato").hidden=!u,a("m-vacia").hidden=!!u,!u)return;m(a("m-que"),u.t),m(a("m-quien"),Date.now()<
xe?Me:E&&T.espera?"Cargando…":G?"Bajando…":u.a||"De la radio");let re=a("m-foto"),Ae=u.art||"/static/img/generic_song.jpg";re.dataset.de!==Ae&&(re.dataset.de=Ae,re.src=Ae);let fe=a("m-play"),_e=E&&!G;fe.dataset.va!==
String(_e)&&(fe.dataset.va=String(_e),fe.firstChild.innerHTML=_e?l.pausa:l.play,m(fe.lastChild,_e?"Pausa":"Tocar")),a("m-sigue").disabled=!oe[ee+1],a("m-parar").disabled=!_e,a("m-repite").setAttribute("aria-pressed",String(
!!b.repite));let We=e.hablaLuego()?"Al terminar se abre tu micrófono":b.repite?"Se repite hasta que la pares":_?b.sola===!1?"Al terminar se detiene. Después: "+_.t:"Sigue: "+_.t:"No hay otra después";m(a("m-luego"),We);
let ra=a("mini-play");ra.dataset.va!==String(_e)&&(ra.dataset.va=String(_e),ra.innerHTML=_e?l.pausa:l.play,ra.setAttribute("aria-label",_e?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=!_,m(a("mini-que"),
u.t),$=We,y()}let o=()=>{Fe(),Ie()},L=!1,$="",i=()=>se()&&isFinite(T.a.duration)?Math.max(0,T.a.duration-T.a.currentTime):0;function y(){let u=oe[ee];if(u){let E=T&&T.m===u?T.a:null,_=E&&isFinite(E.duration)&&E.duration?
E.duration:u.s||0,re=E?E.currentTime:0,Ae=a("m-avance");L||(Ae.value=_?Math.round(re/_*1e3):0,m(a("m-va"),lt(re)),m(a("m-falta"),"-"+lt(_-re))),Ae.disabled=!E,m(a("mini-luego"),(se()?"Quedan "+lt(_-re):"En pausa")+" · "+
$),a("m-falta").dataset.tono=se()&&!b.repite&&_-re<20?"ojo":""}if(Pe){let E=a("pads").querySelector("[aria-pressed=true]"),_=P.a;E&&_.duration&&(E.querySelector("i").style.transform=`scaleX(${_.currentTime/_.duration})`,
m(E.querySelector("small"),"Quedan "+Math.ceil(_.duration-_.currentTime)+" s"))}}setInterval(y,250);let k=new Map,N=()=>(b.sep||[]).slice(0,Lt);function r(){let u=a("pads"),E=N();u.textContent="",E.forEach((_,re)=>{let Ae=q(
"button","cb-pad");Ae.dataset.k=_.k||"",Ae.setAttribute("aria-pressed",String(Pe===_.id)),Ae.append(q("i"),q("b","",_.t),q("small","",[_.a,_.s?Math.round(_.s)+" s":""].filter(Boolean).join(" · "))),re<9&&!h&&Ae.append(q(
"kbd","",String(re+1))),Ae.onclick=()=>c(_),u.appendChild(Ae)}),a("s-volumen").hidden=!E.length,m(a("s-nota"),E.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":f.e==="cerrada"?"Entra al pan\
el en este navegador para traer los separadores de la radio.":f.e==="lista"?"Elige los que quieras tener a mano.":f.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de\
 la radio…")}function c(u){if(A(),clearTimeout(P.t),Pe===u.id){Pe=0,Le(P.g,0,.25),P.t=setTimeout(()=>P.a.pause(),270),r();return}Pe=u.id,P.g.gain.cancelScheduledValues(0),P.g.gain.value=1,P.src=k.get(u.id)||S(u),P.a.src=
P.src;let E=P.a.play();E&&E.catch(()=>{}),r(),setTimeout(s,400)}let t=!1;async function s(){if(!(t||f.e!=="lista")){t=!0;for(let u of N())if(!k.has(u.id))try{let E=await fetch(S(u));E.ok&&k.set(u.id,URL.createObjectURL(await E.
blob()))}catch{}t=!1}}let f={e:"nada",todas:[],grupos:[],p:null},w=async u=>{let E=await fetch(p+u,{headers:{Accept:"application/json"}});if(E.status===401||E.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});
if(!E.ok)throw new Error(String(E.status));return E.json()},C=u=>{let E=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(u||"");if(!E)return{t:d(u)||"Separador",a:"",k:""};let _=sn(E[2]);return{t:Qn(E[3]),a:Qn(E[1]),k:/fuego/.test(
_)?"fuego":/adorac/.test(_)?"adoracion":/alabanza/.test(_)?"alabanza":""}};function U(){return f.e==="cargando"||f.e==="lista"?f.p:(f.e="cargando",Ue(),f.p=Promise.all([w("files"),w("playlists").catch(()=>[])]).then(([u,
E])=>{let _=new Set(E.filter(fe=>fe.is_enabled&&fe.description!==kt).map(fe=>fe.id)),re=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});f.todas=(Array.isArray(u)?u:u.rows||[]).map(fe=>{let _e=[...new Set((fe.playlists||
[]).filter(pe=>!_.size||_.has(pe.id)).map(pe=>ar(pe.name)).concat(/^10_programas\//i.test(fe.path||"")?["Mis grabaciones"]:[]))],We=/^10_programas\//i.test(fe.path||""),ra=We&&(on(fe.title)||fe.title),ha=_e.includes("Sep\
aradores")?C(fe.title):null,Ma=ra||(ha?ha.t:d(fe.title))||String(fe.path||"").split("/").pop().replace(/\.[^.]+$/,""),Ea=ra?on(fe.title)?"En vivo":fe.artist||"Tuyo":ha?ha.a:d(fe.artist)||"";return{id:fe.id,t:Ma,a:Ea,s:fe.
length||0,art:fe.art?String(fe.art).replace(/^https?:\/\/[^/]+/,""):"",g:_e,k:ha?ha.k:"",n:ha?fe.artist||"":Ma,q:sn([Ma,Ea,fe.title,fe.artist,fe.album].concat(_e).join(" "))}}).sort((fe,_e)=>re.compare(fe.n,_e.n));let Ae=new Map;
f.todas.forEach(fe=>fe.g.forEach(_e=>Ae.set(_e,(Ae.get(_e)||0)+1))),f.grupos=ln.map(fe=>fe[1]).filter(fe=>Ae.has(fe)).concat([...Ae.keys()].filter(fe=>!ln.some(_e=>_e[1]===fe))).map(fe=>[fe,Ae.get(fe)]),f.e="lista",b.sep||
(b.sep=f.todas.filter(fe=>fe.g.includes("Separadores")).slice(0,8).map(ea),D())}).catch(u=>{f.e=u.cerrada?"cerrada":"error"}).then(()=>{Ue(),r()}))}let v=u=>Te({id:u.id,t:u.t,a:u.a,s:u.s}),z=u=>N().some(E=>E.id===u),x=()=>N().
length<Lt,le=u=>{b.sep=N().filter(E=>E.id!==u),D(),r()};function Q(u){return!b.sep&&f.e!=="error"&&f.e!=="cerrada"?(Promise.resolve(U()).then(()=>{b.sep=b.sep||[],Q(u)}),!0):z(u.id)?!0:x()?(b.sep=N().concat([ea(u)]),D(),
r(),s(),!0):!1}let te=()=>{f.e==="lista"&&(f.e="nada",U())};function Z(u,E){[...oe,...N()].forEach(_=>{_.id===u&&(_.t=E)}),Je(),o(),r(),te()}function be(u){le(u);for(let E=oe.length-1;E>=0;E--)oe[E].id===u&&ae(E);te()}function Be(){
w("playlists").catch(u=>{u.cerrada&&(f.e="cerrada",r(),e.alAire()||za("fila"))})}let Qe=()=>{(f.e==="cerrada"||f.e==="error")&&(f.e="nada",U())};document.addEventListener("visibilitychange",()=>{!document.hidden&&f.e==="\
cerrada"&&Qe()});let ea=({id:u,t:E,a:_,s:re,k:Ae})=>({id:u,t:E,a:_,s:re,k:Ae}),ka=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},ga="fila",ja="",ya="",xa=80,Ba=null;
function za(u){ga=u,ja=u==="sep"?"Separadores":"",ya="",xa=80,a("busca").value="",a("bib").hidden&&(Ba=ka()?document.activeElement:null),m(a("bib-t"),u==="sep"?"Elige tus separadores":"Canciones de la radio"),a("bib").hidden=
!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}Qe(),U(),Ue(),a(h?"bib-x":"busca").focus({preventScroll:!0})}let da=0;function Ca(u){if(!a("bib").hidden&&(qa(),a("bib").hidden=!0,e.tapar(
!1),Ba?Ba.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!u))try{history.state&&history.state.afBib&&(da++,history.back())}catch{}}let Va=()=>da?(da--,!0):a("bib").hidden?!1:(Ca(!0),!0),wa=u=>ga===
"sep"?N().some(E=>E.id===u.id):oe.some(E=>E.id===u.id);function Ra(u,E){let _=wa(E);u.classList.toggle("on",_);let re=u.querySelector(".cb-signo");re.innerHTML=_?l.bien:l.mas,u.querySelector(".cb-cancion").setAttribute("\
aria-label",(ga==="sep"?_?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+E.t+"»")}function ta(u){let E=q("li"),_=q("button","cb-redondo cb-oir"),re=q("button","cb-cancion"),Ae=q("span");return E.dataset.id=u.id,_.innerHTML=
Oe===u.id?l.pausa:l.play,_.setAttribute("aria-label","Oír antes «"+u.t+"», solo tú"),_.onclick=()=>Ha(u),Ae.append(q("b","",u.t),q("small","",[u.a,lt(u.s)].filter(Boolean).join(" · "))),re.append(Ae,q("i","cb-signo")),
re.onclick=()=>{if(ga==="fila")Te({id:u.id,t:u.t,a:u.a,s:u.s,art:u.art});else if(wa(u))b.sep=N().filter(fe=>fe.id!==u.id),D(),r();else if(N().length>=Lt){m(a("bib-cuenta"),`Caben ${Lt}: quita uno para poner otro.`);return}else
b.sep=N().concat([ea(u)]),D(),r(),s();Ra(E,u),sa()},E.append(_,re),Ra(E,u),E}function sa(){let u=oe.length,E=oe.reduce((_,re)=>_+(re.s||0),0);m(a("bib-cuenta"),f.e!=="lista"?"":ga==="sep"?N().length+" de "+Lt+" a mano":u?
"En tu fila: "+Wn(u)+" · "+Gn(E):"Toca una canción para agregarla")}function Ue(){if(a("bib").hidden)return;let u=a("canciones"),E=a("bib-dice"),_=a("grupos"),re=f.e==="lista";if(u.textContent="",E.textContent="",_.textContent=
"",a("busca").disabled=!re,sa(),!re){let _e=q("p","",f.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":f.e===
"error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(E.appendChild(_e),f.e==="cerrada"){let We=q("a","cb-fuerte","Entrar al panel");We.href="/login",We.
target="_blank",We.rel="noopener",E.appendChild(We)}if(f.e!=="cargando"){let We=q("button","cb-suave",f.e==="cerrada"?"Ya entré":"Intentar otra vez");We.onclick=()=>{Qe()},E.appendChild(We)}return}[["",f.todas.length]].
concat(f.grupos).forEach(([_e,We])=>{let ra=q("button","",(_e||"Todas")+" "+We);ra.setAttribute("aria-pressed",String(_e===ja)),ra.onclick=()=>{ja=_e,xa=80,Ue(),u.scrollTop=0},_.appendChild(ra)});let Ae=sn(ya).split(/\s+/).
filter(Boolean),fe=f.todas.filter(_e=>(!ja||_e.g.includes(ja))&&Ae.every(We=>_e.q.includes(We)));fe.length||E.appendChild(q("p","",ya?`No encuentro «${ya}»${ja?" en "+ja:""}. Prueba con otra palabra.`:"No hay canciones\
 aquí.")),fe.slice(0,xa).forEach(_e=>u.appendChild(ta(_e))),u.dataset.hay=String(fe.length>xa)}a("canciones").addEventListener("scroll",u=>{let E=u.currentTarget;if(E.dataset.hay==="true"&&E.scrollTop+E.clientHeight>E.scrollHeight-
500){let _=E.scrollTop;xa+=80,Ue(),E.scrollTop=_}},{passive:!0});function fa(){a("canciones").querySelectorAll("li").forEach(u=>{let E=Number(u.dataset.id)===Oe;u.firstChild.innerHTML=E?l.pausa:l.play,u.firstChild.classList.
toggle("on",E)})}function Ha(u){if(A(),Oe===u.id){qa();return}Oe=u.id,I.src=S(u),I.a.src=I.src;let E=I.a.play();E&&E.catch(()=>{}),fa(),m(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu\
 micrófono.":"Oyes «"+u.t+"». Esto no sale al aire.")}function qa(){Oe&&(Oe=0,I.a.pause(),fa(),sa())}a("m-vol").value=b.volMus==null?60:b.volMus,a("s-vol").value=b.volSep==null?80:b.volSep,a("m-baja").checked=b.baja!==
!1,a("m-sola").checked=b.sola!==!1,a("m-play").onclick=je,a("m-sigue").onclick=()=>W(ee+1),a("m-parar").onclick=He,a("m-repite").onclick=()=>{b.repite=!b.repite,D(),ue()},a("mini-play").onclick=je,a("mini-otra").onclick=
()=>W(ee+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=u=>{b.volMus=Number(u.target.value),D(),Y&&O.gain.setTargetAtTime(b.volMus/100,Y.currentTime,.03)},a("s-vol").oninput=u=>{b.volSep=Number(u.target.
value),D()},a("m-baja").onchange=u=>{b.baja=u.target.checked,D()},a("m-sola").onchange=u=>{b.sola=u.target.checked,D(),Ie()},a("m-avance").oninput=u=>{let E=T&&T.a;if(!E||!isFinite(E.duration))return;L=!0;let _=Number(u.
target.value)/1e3*E.duration;m(a("m-va"),lt(_)),m(a("m-falta"),"-"+lt(E.duration-_))},a("m-avance").onchange=u=>{let E=T&&T.a;L=!1,E&&isFinite(E.duration)&&(E.currentTime=Math.min(Number(u.target.value)/1e3*E.duration,E.
duration-1))},a("m-vaciar").onclick=()=>{let u=se()?T.m:null;for(let E=oe.length-1;E>=0;E--)oe[E]!==u&&ae(E);u||(ee=-1,o())},a("m-radio").onclick=()=>za("fila"),a("s-elige").onclick=()=>za("sep"),a("archivos").onchange=u=>{
Ze(u.target.files),u.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>Ca(),a("bib").addEventListener("click",u=>{u.target.id==="cb-bib"&&Ca()});let Pa=0;a("busca").oninput=u=>{clearTimeout(Pa);let E=u.target.
value.trim();Pa=setTimeout(()=>{ya=E,xa=80,Ue(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=u=>{u.key==="Enter"&&u.target.blur()},a("m-foto").onerror=u=>{let E=u.target;E.src.indexOf("generic_song")<0&&(E.src=
"/static/img/generic_song.jpg")};function Za(u){if(!a("bib").hidden)return u.key==="Escape"?(Ca(),!0):!1;if(u.key===" "&&oe.length&&!ka())return u.preventDefault(),document.activeElement&&document.activeElement.blur(),je(),
!0;let E=/^[1-9]$/.test(u.key)?N()[Number(u.key)-1]:null;return E?(c(E),!0):!1}return o(),r(),setTimeout(U,700),{conectar:ke,nivelar:Ke,agachar:R,hacerSitio:ne,frenar:ce,seguirla:ye,otra:he,alternar:je,callar:ve,alDia:ue,
queda:i,precargar:s,tecla:Za,atras:Va,cerrar:Ca,abierta:()=>!a("bib").hidden,meter:v,ponerSep:Q,quitarSep:le,tieneSep:z,hayHueco:x,refrescar:te,renombrar:Z,olvidar:be,cancion:()=>se()&&!G?T.m:null,separador:()=>Pe,_:()=>({
lista:oe.map(u=>u.t),i:ee,suena:se(),bib:f.e,todas:f.todas.length,va:T?T.a.currentTime:0,nivel:Se,guardados:k.size,plato:T===V?"A":T===F?"B":""})}}var to="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Bt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],no=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],eo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},tr=[["platillo","Platillo","",{}]],ao=([e,a,l,j],b)=>Object.assign({id:e,
n:a,d:l,g:b},b==="fondos"?{fondo:!0}:{},j),Ut=Object.keys(eo).flatMap(e=>eo[e].map(a=>ao(a,e))).concat(tr.map(e=>ao(e,"")));var fn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',nr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',dn=12,or=30*1048576,oo=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${fn}Favoritos</button>${Bt.map(([a,l,j])=>`<button type="button" \
data-grupo="${a}" data-k="${j}" aria-pressed="false">${l}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${fn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${nr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function ro(e){let{$:a,O:l,recordar:j,motor:b,movil:D}=e,
A=window.AF_SONIDOS||to,d=null,h,p,S,q,m,Y=!1,O="",H=!1,ie=[],V=null,F=0,P=new Map,I=new Map,T=new Set,G=new Map,J=new Set,Se=()=>l.favs||no,Pe=new Map(Ut.map(i=>[i.id,i])),Oe=i=>Pe.get(i)||ie.find(y=>y.id===i),oe=(i,y,k)=>{
let N=d.currentTime,r=i.gain,c=r.value;r.cancelScheduledValues(N),r.setValueAtTime(c,N),r.linearRampToValueAtTime(y,N+k)},ee=i=>Math.pow(i/80,1.5),De=()=>ee(l.volSon==null?80:l.volSon),Le=()=>.55*ee(l.volFon==null?80:l.volFon);
function ke(i,y){d=i.ctx,h=i.G,m=y,p=h(De()),S=h(Le()),q=h(1),p.connect(m),S.connect(q),q.connect(m);let k=h(1);return p.connect(k),q.connect(k),k}let Ve=i=>new Promise((y,k)=>{let N=d.decodeAudioData(i,y,k);N&&N.then&&N.
then(y,k)});async function se(i){if(i.mio)return i.blob.arrayBuffer();let y=A+(i.archivo||i.id)+".mp3",k=null;try{k=await caches.open("af-sonidos");let r=await k.match(y);if(r)return r.arrayBuffer()}catch{}let N=await fetch(
y,{credentials:"omit"});if(!N.ok)throw new Error(String(N.status));return k&&k.put(y,N.clone()).catch(()=>{}),N.arrayBuffer()}function W(i){if(P.has(i)){let N=P.get(i);return P.delete(i),P.set(i,N),Promise.resolve(N)}if(I.
has(i))return I.get(i);let y=Oe(i),k=se(y).then(Ve).then(N=>{I.delete(i),J.delete(i),P.set(i,N);let r=D?26:70;if(y.fondo)for(let c of P.keys())c!==i&&Oe(c)&&Oe(c).fondo&&!G.has(c)&&P.delete(c);for(let c of P.keys()){if(P.
size<=r)break;!G.has(c)&&!Se().includes(c)&&P.delete(c)}return N},N=>{throw I.delete(i),N});return I.set(i,k),k}let B=0;function ue(){if(!d||B)return;let i=Se().concat(R().map(y=>y.id),D?[]:Ut.map(y=>y.id)).find(y=>{let k=Oe(
y);return k&&!k.fondo&&!P.has(y)&&!J.has(y)});i&&(B=1,W(i).catch(()=>{J.add(i)}).then(()=>{B=0,setTimeout(ue,30)}))}async function Ne(i){let y=Oe(i);if(y){if(b(),G.has(i)){y.remate&&!G.get(i).cae?X(i):qe(i);return}if(T.delete(
i)){ae(i);return}if(y.frena&&e.frenar&&!Y&&e.frenar()){Ee(i,1.5);return}if(!P.has(i)){T.add(i),J.delete(i),ae(i);let k=Date.now();try{await W(i)}catch{let r=T.delete(i);J.add(i),ae(i),r&&Ze("«"+y.n+"» no se pudo bajar. \
Revisa tu internet y tócalo otra vez.","mal");return}if(!T.delete(i))return;if(Date.now()-k>(y.fondo?9e3:2500)){ae(i),Ze("«"+y.n+"» ya está listo. Tócalo otra vez.");return}}je(y,P.get(i)),y.remate&&W(y.remate).catch(
()=>{})}}function je(i,y){let k=d.createBufferSource(),N=h(i.fondo?0:i.gana||1),r={n:k,g:N,s:i,t:0};if(k.buffer=y,k.connect(N),N.connect(i.fondo?S:p),i.vuelta||i.fondo){let[c,t]=i.vuelta||[0,y.duration];k.loop=!0,k.loopStart=
c,k.loopEnd=t}if(i.fondo){for(let[c,t]of G)t.s.fondo&&qe(c,1.4);Y||(e.calla(),l.ultFon=i.id,j()),oe(N,i.gana||1,.9),k.start(0,i.vuelta?i.vuelta[0]:0)}else k.start(),k.loop||(r.t=setTimeout(()=>He(i.id,r),y.duration*1e3),
r.cola=setTimeout(()=>{r.cae=!0,xe()},Math.max(150,(y.duration-Math.min(1.2,y.duration*.3))*1e3)));G.set(i.id,r),r.desde=Date.now(),r.dura=k.loop?0:y.duration,xe(),ae(i.id),e.pintar()}let He=(i,y)=>{if(G.get(i)===y){G.delete(
i);try{y.g.disconnect()}catch{}xe(),ae(i),e.pintar()}};function qe(i,y){let k=G.get(i);if(!k)return;clearTimeout(k.t),clearTimeout(k.cola);let N=y||(k.s.fondo?1.6:.16);oe(k.g,0,N),G.delete(i),setTimeout(()=>{try{k.n.stop(),
k.g.disconnect()}catch{}},N*1e3+60),xe(),ae(i),e.pintar()}function X(i){let y=Oe(i).remate;qe(i,.12),W(y).then(k=>je(Object.assign({},Oe(y),{id:i}),k)).catch(()=>{})}let Me=i=>{T.clear();for(let y of[...G.keys()])qe(y,i);
ye()},xe=()=>e.agachar(!Y&&[...G.values()].some(i=>!i.s.fondo&&!i.cae));function ve(i){if(!d)return;let y=(i?.42:1)*([...G.values()].some(k=>!k.s.fondo&&!k.cae)?.5:1);y!==V&&(q.gain.setTargetAtTime(y,d.currentTime,V==null||
y<V?.12:.6),V=y)}let Ce=()=>{for(let i of G.values())if(i.s.fondo)return i.s;return null},ge=()=>Oe(l.ultFon)&&Oe(l.ultFon).fondo?l.ultFon:"fondo-oracion";async function Ke(){if(!Ce()){let i=ge(),y=await W(i);Ce()||je(Oe(
i),y)}return Ce()}let ia=i=>{let y=Ce();y&&qe(y.id,i||1.6)};function R(){return O==="favoritos"?Se().map(Oe).filter(Boolean):O==="mios"?ie:Ut.filter(i=>i.g===O)}let ne=i=>i.mio?"mio":(Bt.find(y=>y[0]===i.g)||[])[2],ce=i=>T.
has(i.id)?"Cargando…":J.has(i.id)?"No se pudo bajar":G.has(i.id)&&i.remate&&!G.get(i.id).cae?"Toca: platillo":G.has(i.id)&&i.fondo?"Sonando":i.d||"";function ye(){let i=a("sonidos"),y=R(),k=Se();i.textContent="",i.dataset.
elige=String(H),y.forEach((r,c)=>{let t=document.createElement("button"),s=(w,C)=>{let U=document.createElement(w);return C&&(U.textContent=C),t.append(U),U};t.type="button",t.className="cb-pad",t.dataset.sonido=r.id,t.dataset.
k=ne(r),r.fondo&&(t.dataset.fondo=""),s("i"),s("b",r.n),s("small");let f=s("em");if(f.innerHTML=fn,f.hidden=!k.includes(r.id)||O==="favoritos",O==="favoritos"&&!D&&c<9&&!H&&s("kbd","⇧"+(c+1)),t.onclick=()=>H?ze(r.id):Ne(
r.id),i.append(t),H&&r.mio){let w=document.createElement("div");w.className="cb-mio",w.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fo\
ndo</span></label><button type="button" class="cb-suave">Quitar</button>';let[C,U]=w.querySelectorAll("input");C.value=r.n,U.checked=!!r.fondo,C.onchange=()=>{r.n=C.value.trim()||r.n,Fe(r)},U.onchange=()=>{qe(r.id),r.fondo=
U.checked,Fe(r)},w.lastChild.onclick=()=>Ie(r),i.append(w)}ae(r.id)});let N=O==="mios"&&!ie.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":O==="fon\
dos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":H?"Toca los que quieras tener a mano. Hasta "+dn+".":O==="favoritos"&&!y.length?"Toca «Elegir favoritos» y marca los que más use\
s.":"";clearTimeout(Je),Te(N),a("son-elige").setAttribute("aria-pressed",String(H)),a("son-elige").lastChild.textContent=H?"Listo":O==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g but\
ton").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.grupo===O)))}let he="",Je=0,Te=i=>{he=i;let y=a("son-nota");y.dataset.tono="",y.textContent=i,y.hidden=!i},Ze=(i,y)=>{let k=a("son-nota");k.hidden=!1,k.dataset.
tono=y||"",k.textContent=i,clearTimeout(Je),Je=setTimeout(()=>Te(he),6e3)};function ae(i){let y=a("sonidos").querySelector('[data-sonido="'+i+'"]'),k=Oe(i);if(!y||!k)return;let N=G.get(i),r=y.firstChild;if(y.setAttribute(
"aria-pressed",String(!!N)),y.toggleAttribute("data-espera",T.has(i)),y.toggleAttribute("data-sigue",!!N&&!N.dura),y.querySelector("small").textContent=ce(k),r.style.transition="none",r.style.transform="",N&&N.dura){let c=(Date.
now()-N.desde)/1e3;r.style.transform=`scaleX(${Math.min(1,c/N.dura)})`,r.offsetWidth,r.style.transition="transform "+Math.max(0,N.dura-c)+"s linear",r.style.transform="scaleX(1)"}}let Ee=(i,y)=>{let k=a("sonidos").querySelector(
'[data-sonido="'+i+'"]');k&&(k.setAttribute("aria-pressed","true"),setTimeout(()=>ae(i),y*1e3))},Re=i=>{O=i,l.grupoSon=i,j(),ye(),ue()};function ze(i){let y=Se().slice(),k=y.indexOf(i);if(k>=0)y.splice(k,1);else if(y.length>=
dn){Ze("Ya tienes "+dn+". Quita uno para poner otro.","ojo");return}else y.push(i);l.favs=y,j();let N=a("sonidos").scrollTop;ye(),a("sonidos").scrollTop=N}let Xe=(i,y)=>new Promise((k,N)=>{let r=indexedDB.open("af-cabina",
1);r.onupgradeneeded=()=>r.result.createObjectStore("sonidos",{keyPath:"id"}),r.onerror=()=>N(r.error),r.onsuccess=()=>{let c=r.result,t=c.transaction("sonidos",i),s=y(t.objectStore("sonidos"));t.oncomplete=()=>{c.close(),
k(s&&s.result)},t.onabort=t.onerror=()=>{c.close(),N(t.error)}}}),Fe=({id:i,n:y,d:k,fondo:N,gana:r,blob:c,cuando:t})=>Xe("readwrite",s=>s.put({id:i,n:y,d:k,fondo:N,gana:r,blob:c,cuando:t,mio:!0})).catch(()=>Ze("No se pud\
o guardar en este equipo.","mal"));async function Ie(i){qe(i.id),ie=ie.filter(y=>y!==i),P.delete(i.id),l.favs&&(l.favs=l.favs.filter(y=>y!==i.id),j()),ye(),await Xe("readwrite",y=>y.delete(i.id)).catch(()=>{})}function o(i){
let y=i.getChannelData(0),k=i.numberOfChannels>1?i.getChannelData(1):y,N=Math.round(i.sampleRate*.4),r=0,c=0;for(let t=0;t<y.length;t+=N>>1){let s=0,f=Math.min(y.length,t+N);for(let w=t;w<f;w++){let C=y[w],U=k[w];s+=C*C+
U*U;let v=Math.max(Math.abs(C),Math.abs(U));v>c&&(c=v)}r=Math.max(r,s/(2*N))}return Math.min(6,.26/(Math.sqrt(r)+1e-6),1.3/(c+1e-6))}async function L(i){b();let y=0,k=null;for(let N of i){if(N.size>or){Ze("«"+N.name+"» \
pesa demasiado: hasta 30 MB.","mal");continue}Ze("Preparando «"+N.name+"»…");try{let r=await Ve(await N.arrayBuffer()),c="mio-"+Date.now().toString(36)+y,t=(N.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(
/\s+/g," ").trim()||"Mi sonido").slice(0,28);k={id:c,n:t.charAt(0).toUpperCase()+t.slice(1),d:r.duration<60?Math.max(1,Math.round(r.duration))+" s":Math.round(r.duration/60)+" min",fondo:r.duration>45,gana:o(r),blob:N,cuando:Date.
now(),mio:!0},await Fe(k),ie.push(k),P.set(c,r),y++}catch{Ze("«"+N.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}y&&(O="mios",l.grupoSon=O,j(),ye(),$(),Ze(y===1?"«"+k.n+"» quedó en «Míos».":
y+" sonidos quedaron en «Míos»."))}Xe("readonly",i=>i.getAll()).then(i=>{ie=(i||[]).sort((y,k)=>y.cuando-k.cuando),ye()}).catch(()=>{});function $(){let i=a("son-g"),y=i.querySelector("[aria-pressed=true]");y&&i.scrollTo(
{left:y.offsetLeft-i.offsetLeft-(i.clientWidth-y.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(i=>{i.onclick=()=>{Re(i.dataset.grupo),$()}}),a("son-elige").onclick=()=>{H=
!H,ye()},a("son-mas").querySelector("input").onchange=i=>{let y=[...i.target.files];i.target.value="",y.length&&L(y)},a("e-vol").value=l.volSon==null?80:l.volSon,a("e-vol").oninput=i=>{l.volSon=Number(i.target.value),j(),
d&&p.gain.setTargetAtTime(De(),d.currentTime,.03)},a("e-fon").value=l.volFon==null?80:l.volFon,a("e-fon").oninput=i=>{l.volFon=Number(i.target.value),j(),d&&S.gain.setTargetAtTime(Le(),d.currentTime,.03)},O=["favoritos",
...Bt.map(i=>i[0])].includes(l.grupoSon)?l.grupoSon:"favoritos",ye(),{conectar:ke,preparar:ue,tocar:Ne,parar:qe,pararTodo:Me,pararFondo:ia,nivelar:ve,fondo:Ce,acompana:Ke,alistarFondo:()=>W(ge()).catch(()=>{}),suenan:()=>G.
size,largo:()=>[...G.values()].some(i=>!i.dura||i.dura>2.5),probar:i=>{Y=i,Me(.05)},favorito:i=>{let y=Se()[i];y&&Ne(y)},_:()=>({vivos:[...G.keys()],hechos:P.size,pide:[...T],fallo:[...J],grupo:O,favs:Se(),mios:ie.map(i=>({
id:i.id,n:i.n,gana:i.gana,fondo:i.fondo})),fondo:(Ce()||{}).id||"",volumen:p?p.gain.value:0,baja:q?q.gain.value:1})}}var so=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],rr=["Suave","Normal","Fuerte"],lo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${oo(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${so.map(([a,l,j])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${l}</b><small>${j}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${rr.map((a,l)=>`<button type="button" data-fuerza="${l}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,ir=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,pn=new WeakMap;async function io(e){if(!pn.has(e)){let a=URL.createObjectURL(new Blob([ir],{type:"text/javas\
cript"}));pn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await pn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function sr(e,a){let l=Math.
round(a*e.sampleRate),j=e.createBuffer(2,l,e.sampleRate);for(let b=0;b<2;b++){let D=j.getChannelData(b),A=0;for(let d=0;d<l;d++){let h=d/l,p=.5*Math.pow(1-h,1.5)+.05;A+=(Math.random()*2-1-A)*p,D[d]=A/Math.sqrt(p)*Math.pow(
10,-3*h)*Math.min(1,d/500)}}return j}function lr(e){let a=e.sampleRate*3,l=e.createBuffer(1,a,e.sampleRate),j=l.getChannelData(0);for(let b=0;b<a;b++)j[b]=(Math.random()*2-1)*.1;for(let b=0;b<46;b++){let D=Math.floor(Math.
random()*(a-300)),A=Math.pow(Math.random(),3)*1.6+.25;for(let d=0;d<120;d++)j[D+d]+=(Math.random()*2-1)*A*Math.exp(-d/16)}return l}var cr=e=>{let a=new Float32Array(1025);for(let l=0;l<1025;l++)a[l]=Math.tanh(e*(l/512-1))/
Math.tanh(e);return a};function ur(e,a,l,j){let b=O=>{let H=e.createGain();return H.gain.value=O,H},D=b(1),A=b(1),d=[],h=(O,H,ie,V)=>{let F=e.createBiquadFilter();return F.type=O,F.frequency.value=H,ie!=null&&(F.Q.value=
ie),V!=null&&(F.gain.value=V),F},p=(...O)=>{O.reduce((H,ie)=>(H.connect(ie),ie))},S=(O,H)=>{let ie=e.createDynamicsCompressor();return ie.threshold.value=O,ie.knee.value=10,ie.ratio.value=H,ie.attack.value=.004,ie.release.
value=.16,ie},q=O=>{let H=e.createWaveShaper();return H.curve=cr(O),H.oversample="2x",H},m=!1,Y=.06;if(a==="locutor")p(D,h("lowshelf",160,null,[3,5,7][l]),h("peaking",390,1,[-2,-3,-4][l]),h("peaking",3300,.9,[2.5,4,5.5][l]),
h("highshelf",9500,null,[1,2,3][l]),S(-30,4),b([.8,.72,.64][l]),A);else if(a==="templo"){m=!0,Y=3.2;let O=e.createDelay(.1),H=e.createConvolver();O.delayTime.value=.022,H.buffer=sr(e,3),p(D,O,h("highpass",220),h("lowpass",
5200),H,b([.45,.85,1.5][l]),A)}else if(a==="eco"){m=!0,Y=4;let O=e.createDelay(1),H=b([.3,.42,.55][l]),ie=h("lowpass",3200),V=h("highpass",240);O.delayTime.value=.33,p(D,ie,V,O,b([.34,.5,.68][l]),A),O.connect(H),H.connect(
ie)}else if(a==="telefono")p(D,h("highpass",430),h("highpass",430),h("lowpass",3e3),h("lowpass",3e3),h("peaking",1700,1,5),S(-26,6),b([1.4,2.2,3.4][l]),q([1.2,2,3.2][l]),b([.66,.39,.26][l]),A);else if(a==="antigua"){let O=e.
createDelay(.05),H=e.createOscillator(),ie=b(5e-4),V=e.createBufferSource(),F=b([.1,.17,.28][l]),P=h("highpass",520);O.delayTime.value=.008,H.frequency.value=.9,H.connect(ie),ie.connect(O.delayTime),H.start(),V.buffer=lr(
e),V.loop=!0,V.start(),p(D,S(-28,5),b([1.8,2.8,4.4][l]),q([1.6,2.6,4][l]),O,P,h("highpass",520),h("lowpass",2500),h("lowpass",2500),h("peaking",1150,1.1,4),b([.56,.4,.31][l]),A),V.connect(F),F.connect(P),d.push(H,V)}else
a==="profunda"&&(j.parameters.get("r").value=[.87,.8,.73][l],p(D,j,h("lowshelf",170,null,3),h("peaking",2600,.8,3),b(.8),A),Y=.08);return{e:D,s:A,seco:m,cola:Y,quitar:()=>{d.forEach(O=>{try{O.stop()}catch{}});try{A.disconnect(),
a==="profunda"&&j.disconnect()}catch{}}}}function co({$:e,O:a,recordar:l,motor:j,pintar:b,yo:D,movil:A,mesa:d}){let h=null,p,S,q,m,Y,O=!1,H=0,ie=!1,V={id:a.voz==="locutor"?"locutor":"natural",rama:null,grave:null},F={id:"\
natural",rama:null,grave:null},P=()=>O?F:V,I=ro({$:e,O:a,recordar:l,motor:j,movil:A,pintar:b,agachar:B=>d().agachar(B),frenar:()=>d().frenar(),calla:()=>d().hacerSitio()}),T=(B,ue)=>e("p-voz").querySelectorAll(B).forEach(
ue),G=B=>{let ue=(a.fuerza||{})[B];return ue==null?1:ue},J=(B,ue,Ne)=>{let je=h.currentTime,He=B.gain,qe=He.value;He.cancelScheduledValues(je),He.setValueAtTime(qe,je),He.linearRampToValueAtTime(ue,je+Ne)};function Se(B){
h=B.ctx,p=B.G,S=p(1),V.seco=p(1),V.sale=p(1),q=p(1),m=p(1),Y=p(1),F.seco=p(1),F.sale=p(0),S.connect(V.seco),V.seco.connect(V.sale),V.sale.connect(m),m.connect(Y),F.seco.connect(F.sale),F.sale.connect(Y),q.connect(B.maestro);
let ue=I.conectar(B,q);return h.audioWorklet?io(h).then(Ne=>{V.grave=Ne,V.id==="profunda"&&Oe(V)}).catch(Pe):Pe(),V.id!=="natural"&&Oe(V),{entra:S,sale:V.sale,oreja:Y,sonidos:ue}}let Pe=()=>{ie=!0,T("[data-voz=profunda]",
B=>{B.hidden=!0}),P().id==="profunda"&&oe("natural")};function Oe(B){if(!h)return;let ue=B.rama;if(B.rama=null,ue)try{J(ue.e,0,.03),ue.seco||J(ue.s,0,.03),setTimeout(()=>{(!B.rama||B.rama.id!=="profunda"||ue.id!=="profun\
da")&&ue.quitar();try{S.disconnect(ue.e)}catch{}},ue.cola*1e3+60)}catch{}if(B.id!=="natural"&&(B.id!=="profunda"||B.grave)){if(ue&&ue.id==="profunda"&&B.id==="profunda"){B.rama=ue,B.grave.parameters.get("r").value=[.87,.8,
.73][G(B.id)],J(ue.e,1,.03),J(ue.s,1,.03);return}B.rama=ur(h,B.id,G(B.id),B.grave),B.rama.id=B.id,B.rama.e.gain.value=0,S.connect(B.rama.e),B.rama.s.connect(B.sale),J(B.rama.e,1,.03)}J(B.seco,!B.rama||B.rama.seco?1:0,.03)}
function oe(B){let ue=P();B===ue.id||B==="profunda"&&ie||(ue.id=B,O||(a.voz=B,l()),Oe(ue),se(),b())}function ee(B){if(B!==O){if(j(),clearTimeout(H),I.probar(B),O=B,B)F.id=V.id,S.connect(F.seco),!F.grave&&!ie&&io(h).then(
ue=>{F.grave=ue,O&&F.id==="profunda"&&Oe(F)}).catch(()=>{}),Oe(F),J(q,0,.01);else{F.id="natural",Oe(F);try{S.disconnect(F.seco)}catch{}H=setTimeout(()=>J(q,1,.03),260)}J(F.sale,B?1:0,.04),J(m,B?0:1,.04),se(),b()}}let De=()=>{
let B=F.id;ee(!1),oe(B)};function Le(B,ue){let Ne=0,je=0,He="",qe=!1,X=0,Me=0;B.addEventListener("pointerdown",ve=>{ve.button||(j(),He=P().id,qe=!1,je=performance.now(),X=ve.clientX,Me=ve.clientY,clearTimeout(Ne),Ne=setTimeout(
()=>{qe=!0,oe(ue)},ve.pointerType==="mouse"?0:80))});let xe=ve=>{if(!je)return;clearTimeout(Ne);let Ce=performance.now()-je>450;je=0,ve.type==="pointercancel"?qe&&oe(He):oe(Ce?He:He===ue?"natural":ue)};B.addEventListener(
"pointermove",ve=>{je&&performance.now()-je<350&&Math.hypot(ve.clientX-X,ve.clientY-Me)>14&&xe({type:"pointercancel"})}),B.addEventListener("pointerup",xe),B.addEventListener("pointercancel",xe),B.addEventListener("conte\
xtmenu",ve=>ve.preventDefault()),B.addEventListener("click",ve=>{ve.detail===0&&(j(),oe(P().id===ue?"natural":ue))})}let ke="";function Ve(B){if(B){if(ke)return;ke=P().id==="eco"?"natural":P().id,j(),oe("eco")}else ke&&(oe(
ke),ke="")}function se(){let B=D(),ue=P();T("[data-voz]",ve=>ve.setAttribute("aria-pressed",String(ve.dataset.voz===ue.id))),e("fuerza").hidden=ue.id==="natural",T("[data-fuerza]",ve=>ve.setAttribute("aria-pressed",String(
Number(ve.dataset.fuerza)===G(ue.id))));let Ne=e("e-prueba"),je=e("e-sacar"),He=O?B.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":B.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes\
 tú; los oyentes, no",qe=B.graba?"Ponerlo":"Sacar al aire",X=qe+": "+W(F.id);Ne.hidden=!B.aire,Ne.firstChild.checked=O,Ne.dataset.si=String(O),e("p-efectos").dataset.prueba=e("p-voz").dataset.prueba=String(O),Ne.querySelector(
"small").textContent!==He&&(Ne.querySelector("small").textContent=He),je.hidden=!O||F.id===V.id,je.setAttribute("aria-label",X),je.textContent!==qe&&(je.textContent=qe);let Me="Un toque lo deja puesto. Apretado, dura lo \
que aprietes."+(B.aire||B.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),xe=e("e-dice");xe.textContent!==Me&&(xe.textContent=Me),e("e-probar").hidden=B.aire||!B.abierto}T("[data-voz]",B=>{B.
dataset.voz==="natural"?B.onclick=()=>oe("natural"):Le(B,B.dataset.voz)}),T("[data-fuerza]",B=>{B.onclick=()=>{a.fuerza=Object.assign({},a.fuerza,{[P().id]:Number(B.dataset.fuerza)}),l(),Oe(P()),se()}}),e("e-prueba").firstChild.
onchange=B=>ee(B.target.checked),e("e-sacar").onclick=De;function W(B){return(so.find(ue=>ue[0]===B)||[])[1]}return se(),{conectar:Se,son:I,dejarPrueba:()=>{O&&ee(!1)},tecla:Ve,pintar:se,voz:oe,activa:()=>V.id,nombre:()=>W(
V.id),quitar:()=>{ee(!1),oe("natural")},acabo:()=>{ee(!1),I.pararTodo(.3),V.id!=="locutor"&&oe("natural")},_:()=>({activa:P().id,enAire:V.id,prueba:O,nivel:G(P().id),son:I._(),grave:!!V.grave,aire:q?q.gain.value:1})}}var dr=[1875,2344,2812],mn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,fr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,uo=e=>new Promise(a=>setTimeout(a,e)),fo=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function pr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),l=a?a[1]:e,j=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+l:(mn.test(l)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(l)?"Parlantes":l)+(j?" · "+j:"")}function po({$:e,O:a,recordar:l,motor:j,suave:b,hoja:D,cerrarHoja:A,avisar:d,pintar:h,abrirMic:p,yo:S}){let q=null,m=null,Y=null,O=null,H=!1,ie=!1,V=!1,F="",P="",I="",T=0,G=[],J=()=>a.
volOido==null?100:a.volOido,Se=(ae,Ee)=>{ae.textContent!==Ee&&(ae.textContent=Ee)};function Pe(ae){q=ae.ctx,m=ae.G(1),Y=ae.G(0),O=ae.G(J()/100);let Ee=ae.limitador();return ae.voz.connect(Y),Y.connect(m),m.connect(Ee),Ee.
connect(O),O.connect(q.destination),Le(),m}function Oe(ae){ae=ae.filter(Re=>Re.kind==="audiooutput"&&Re.label);let Ee=ae.find(Re=>Re.deviceId==="default");G=ae.filter(Re=>Re.deviceId&&!/^(default|communications)$/.test(Re.
deviceId)).map(Re=>({id:Re.deviceId,t:Re.label,n:pr(Re.label),base:!!Ee&&Ee.label.endsWith(Re.label)})),Le()}let oe=()=>G.find(ae=>ae.id===a.salida)||G.find(ae=>ae.base)||{id:"",t:"",n:""},ee=()=>G.length>1&&!!(q&&q.setSinkId),
De=()=>[a.salida||""].concat(S().mics.map(ae=>ae.id),G.map(ae=>ae.id)).join("|");async function Le(){if(!q||!q.setSinkId)return;let ae=G.some(Ee=>Ee.id===a.salida)?a.salida:"";if(q.sinkId!==ae){try{await q.setSinkId(ae)}catch{
if(ae)try{await q.setSinkId("")}catch{}}q.state!=="running"&&q.resume().catch(()=>{})}}let ke=ae=>{ae.setSinkId&&G.some(Ee=>Ee.id===a.salida)&&ae.setSinkId(a.salida).catch(()=>{})};function Ve(ae,Ee){let Re=(Xe,Fe)=>{let Ie=document.
createElement("option");Ie.value=Xe,Ie.textContent=Fe,ae.appendChild(Ie)},ze=G.find(Xe=>Xe.base);Re("",ze?ze.n+" (la de este equipo)":"La de este equipo"),G.forEach(Xe=>{Xe!==ze&&Re(Xe.id,Xe.n)}),ae.value=G.some(Xe=>Xe.id===
a.salida&&Xe!==ze)?a.salida:"",ae.onchange=async()=>{a.salida=ae.value,l(),F="",H&&b(Y,0,.005),await Le(),Ee()}}let se=()=>{let ae=S().flujo;return!!ae&&ae.getAudioTracks()[0].getSettings().echoCancellation===!0},W=()=>ie||
H||!!a.oirme&&!V,B=()=>{S().flujo&&a.modo!=="mesa"&&!se()&&!W()&&p(!0)};async function ue(ae){if(ie||S().ocupado)return;if(H){a.oirme=!1,l(),je();return}a.oirme=!0,l(),ie=!0,V=!1,j(),h();let Ee="";try{if((!S().flujo||se())&&
!await p(!!S().flujo))return;Ee=S().fase==="lista"?await He():F===De()||mn.test(oe().t)?"bien":"aire"}finally{ie=!1,h()}Ee==="bien"?Ne():Ee==="bocina"?(V=!0,B(),ae?d("Eso suena por la bocina. Conecta tus audífonos para o\
írte."):qe("bocina")):Ee==="aire"?qe("aire"):ae||d("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Ne(){S().flujo&&(H=!0,V=!1,F=De(),Ke=Ce=ce=ne=0,ve.length=
0,b(Y,1,.04),h(),setTimeout(h,1600))}function je(){H=!1,Y&&b(Y,0,.008),h(),S().fase==="lista"&&B()}async function He(){for(let $=0;$<12&&!S().senal;$++)await uo(100);if(!S().senal)return"sordo";let ae=S().crudo,Ee=new Float32Array(
ae.frequencyBinCount),Re=q.sampleRate/ae.fftSize,ze=dr.map($=>Math.round($/Re)),Xe=q.currentTime+.14,Fe=[];ae.smoothingTimeConstant=0,ze.forEach(($,i)=>{let y=q.createOscillator(),k=q.createGain(),N=Xe+i*.17;y.frequency.
value=$*Re,k.gain.setValueAtTime(0,N),k.gain.linearRampToValueAtTime(.13,N+.012),k.gain.setValueAtTime(.13,N+.09),k.gain.exponentialRampToValueAtTime(4e-4,N+.27),y.connect(k),k.connect(q.destination),y.start(N),y.stop(N+
.3)});for(let $=performance.now()+1250;performance.now()<$;await uo(15))ae.getFloatFrequencyData(Ee),Fe.push({t:q.currentTime,nota:ze.map(i=>Math.max(Ee[i-1],Ee[i],Ee[i+1])),lado:ze.map(i=>Math.max(Ee[i-5],Ee[i+5]))});if(Fe.
length<20)return"sordo";let Ie=$=>$.sort((i,y)=>i-y)[$.length>>1],o=a.fuga&&a.fuga.con===De()?Math.min(-40,a.fuga.db+8):-66,L=0;T=-99;for(let $=0;$<.6;$+=.015){let i=ze.map((y,k)=>{let N=Xe+k*.17+$,r=Fe.filter(s=>s.t>=N+
.02&&s.t<=N+.1),c=Fe.filter(s=>s.t>=N-.075&&s.t<=N-.01);if(!r.length||!c.length)return 0;let t=Ie(r.map(s=>s.nota[k]));return t>o&&t-Ie(r.map(s=>s.lado[k]))>8&&t-Ie(c.map(s=>s.nota[k]))>8?t:0}).filter(Boolean);i.length>L&&
(L=i.length,T=Math.min(...i),I=L+" de 3, "+Math.round(T)+" dB, "+Math.round($*1e3)+" ms")}return L||(I="ninguno"),L>1?"bocina":"bien"}function qe(ae){let Ee=()=>{A(),a.oirme=!1,l()},Re=()=>{A(),H&&(H=!1,b(Y,0,.008)),ue()},
ze=()=>{A(),V=!1,se()?p(!0).then(Ne):Ne()},[Xe,Fe,Ie]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus au\
dífonos</b> y prueba otra vez.</p>",[["Ahora no",Ee],["Sí, son audífonos",()=>{a.fuga={con:De(),db:Math.round(T)},l(),ze()}],["Probar otra vez",Re,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",S().fase==="graba"?
"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{Ee(),B()}],["Sí, oírme",ze,"\
fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(S().fase==="lista"?
"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",S().fase==="lista"?[["Cerrar",A],["Probar",Re,"fuerte"]]:[["Entendido",A,"fuerte"]]]}[ae];D(Xe,Fe+(ee()?'<label>Por dónde escucho<select id="cb-salida"><\
/select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),Ie),e("salida")&&Ve(e("salida"),()=>{(ae!=="aire"||mn.test(oe().t))&&Re()})}function X(){P||(P=De()),H&&
b(Y,0,.005)}function Me(){let ae=P!==De();if(P="",Le(),!ae){H&&b(Y,1,.05);return}let Ee=H;H=!1,F="",V=!1,h(),S().fase==="lista"?a.oirme&&S().flujo&&setTimeout(()=>{!H&&a.oirme&&ue(!0)},700):Ee&&(d("Cambiaron tus audífono\
s. Cuando los tengas puestos, toca «Oírme»."),V=!0,B())}let xe=new Float32Array(512),ve=[],Ce=0,ge=0,Ke=0,ia=0,R=0,ne=0,ce=0;function ye(ae){if(!H){ve.length=0;return}let Ee=S().crudo;Ee.smoothingTimeConstant=0,Ee.getFloatFrequencyData(
xe);let Re=8,ze=1e-12,Xe=0;for(let o=8;o<420;o++)ze+=Math.pow(10,xe[o]/10),xe[o]>xe[Re]&&(Re=o);let Fe=10*Math.log10(ze);if(Ke){if(ae-Ke>150&&(R=Math.min(R,Fe)),ae-Ke<560)return;if(Ke=0,ve.length=0,Ce=-30,R>ia-10){ne=ae+
Math.min(9e4,4e3*Math.pow(3,ce++)),b(Y,1,.05);return}H=!1,V=!0,F="",h(),d("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),B();return}ve.push(Fe),ve.length>12&&ve.shift(),ia=ve.reduce((o,L)=>o+
L,0)/ve.length;for(let o=Re-2;o<=Re+2;o++)Xe+=Math.pow(10,xe[o]/10);Ce=xe[Re]>-34&&Xe>.8*ze&&Math.abs(Re-ge)<2?Ce+1:Math.min(Ce,0),ge=Re;let Ie=ae>ne&&ve.length===12&&ia>-42&&Math.max(...ve)-Math.min(...ve)<8;(Ce>=4||Ie)&&
(Ie||(ia=Fe),Ke=ae,R=0,b(Y,0,.004))}let he=()=>fr.test(oe().t)||!!q&&(q.baseLatency||0)+(q.outputLatency||0)>.15;function Je(){let ae=e("oirme"),Ee=S();ae.setAttribute("aria-checked",String(H)),ae.dataset.prueba=String(ie),
Se(ae.querySelector("b"),ie?"Un momento…":H?"Te estás oyendo":"Oírme en mis audífonos"),Se(ae.querySelector("small"),ie?Ee.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":H?Ee.mudo?Ee.fase==="g\
raba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":he()?"Sin cable te llega un poco tarde":Ee.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),
e("oidos-mas").hidden=!H&&J()===100,e("oido-no").hidden=!H}e("oirme").onclick=()=>ue(),e("oido-no").onclick=()=>qe("nada"),e("voido").value=J(),e("voido").oninput=ae=>{a.volOido=Number(ae.target.value),l(),O&&b(O,a.volOido/
100,.03)};let Te=null,Ze=null;return{conectar:Pe,leer:Oe,por:ke,oye:()=>H,sinEco:W,alternar:ue,antes:X,cambio:Me,vigilar:ye,pintar:Je,revisar:Le,abierto:()=>{a.oirme&&!H&&S().fase==="lista"&&ue(!0)},cerrado:()=>{H=!1,Y&&
b(Y,0,.008)},_:()=>{m&&!Te&&(Te=q.createAnalyser(),Te.fftSize=2048,O.connect(Te),Ze=new Float32Array(2048));let ae=0;if(Te){Te.getFloatTimeDomainData(Ze);for(let Ee of Ze)ae=Math.max(ae,Math.abs(Ee))}return{si:H,probando:ie,
bocina:V,eco:se(),oye:ae,medida:I,sale:oe().n,salidas:G.map(Ee=>Ee.n)}}}}function mr(){let a=new DataView(new ArrayBuffer(160044)),l=(j,b)=>{for(let D=0;D<b.length;D++)a.setUint8(j+D,b.charCodeAt(D))};l(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),l(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),l(36,"data"),a.setUint32(40,8e4*2,!0);for(let j=0;j<8e4;j++)a.setInt16(44+j*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function mo(e){let a=null,l=!1,j=null,b=0,D=0,A=0,d=null,h="",p=!1;function S(){a||(a=new Audio(URL.createObjectURL(mr())),a.loop=!0,a.addEventListener("pause",()=>{
l&&setTimeout(()=>{l&&a.paused&&a.play().catch(()=>{})},250)})),l=!0,a.play().catch(()=>{}),m()}function q(){l=!1,a&&a.pause(),O(),d=null,p=!1,h="";let I=navigator.mediaSession;if(I)try{I.metadata=null,I.playbackState="n\
one",["play","pause","nexttrack"].forEach(T=>I.setActionHandler(T,null))}catch{}}function m(){let I=navigator.mediaSession;if(!I||!l)return;let T=e.yo(),G=T.cancion?"Suena «"+T.cancion.t+"»":T.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(G!==h){h=G;try{I.metadata=new MediaMetadata({title:"Estás al aire",artist:G,album:"Avivando el Fuego Radio",artwork:[{src:T.cancion&&T.cancion.art||e.foto}]}),I.playbackState="playing",I.
setActionHandler("play",()=>e.mesa().alternar()),I.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),I.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function Y(){try{let I=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),T=new Worker(I);T.onmessage=ie,j=()=>{T.terminate(),URL.revokeObjectURL(I)}}catch{let T=setInterval(ie,200);j=()=>clearInterval(T)}}let O=()=>{
j&&(j(),j=null)};function H(){d={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},b=0,A=Date.now(),p=!1,j||Y()}function ie(){let I=Date.now(),T=e.yo();if(!d||!T.aire){O();return}e.mirar(),m();let G=Math.min(
I-A,2e3);if(A=I,!d.cedida){if(T.suena||T.voz){b=0,d.fondoEn&&!T.voz&&e.son().fondo()&&I-d.fondoEn>(window.AF_RATO||18e4)&&(d.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}d.nada+=G,b=b||I,I-b>(e.movil?100:1500)&&I>D&&
V(I)}}function V(I){D=I+4e3,e.sinPrueba();let T=d.canciones.length<40&&e.mesa().seguirla();if(T){d.canciones[d.canciones.length-1]!==T.t&&d.canciones.push(T.t),D=I+1500;return}let G=d;e.son().acompana().then(J=>{d!==G||!J||
(d.fondo=J.n,d.fondoEn=d.fondoEn||Date.now())},()=>{d===G&&!d.cedida&&e.yo().aire&&(d.cedida=!0,e.ceder())})}function F(){O();let I=d;if(d=null,!I)return null;if(I.cedida){let T=()=>{p=!!e.son().fondo(),e.retomar()};e.son().
acompana().then(T,T)}else p=!!I.fondo&&!!e.son().fondo();return I}function P(){p&&(p=!1,e.son().pararFondo(5))}return{sostener:S,soltar:q,rotular:m,sale:H,vuelve:F,habla:P,_:()=>({puesto:l,suena:!!a&&!a.paused,r:d,sueltaFondo:p,
dicho:h})}}var bo=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${e==="guion"?"Guion":"Mensajes de los oyentes"}" aria-hidden="true"><div class="cb-marco-dice"><p>${a}</p><button type="button" class\
="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,ho=()=>bo("guion","Abriendo tu guion…"),vo=()=>bo("mensajes","Abriendo los mensajes…");function go(e){let{$:a}=e,l={guion:null,mensajes:null},
j=!1,b=!1,D=0,A=0,d=0,h="",p=0,S={guion:"tu guion",mensajes:"los mensajes"};function q(V){let F=l[V];if(F&&!F.fallo)return;let P=a("p-"+V),I=P.querySelector(".cb-marco-dice");F&&F.f.remove();let T=document.createElement(
"iframe"),G=l[V]={f:T,hola:!1,fallo:!1,t:0};T.title=V==="guion"?"Guion":"Mensajes de los oyentes",T.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",T.src=e.web+"/cabina/"+V+"?incrustado=cabina",I.hidden=
!1,I.firstChild.textContent="Abriendo "+S[V]+"…",I.lastChild.hidden=!0;let J=()=>{G.hola||l[V]!==G||(G.fallo=!0,I.hidden=!1,I.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo a\
brir "+S[V]+".",I.lastChild.hidden=!1)};G.t=setTimeout(()=>{G.cargo||J()},15e3),T.onload=()=>{fetch(T.src,{mode:"no-cors",credentials:"omit"}).then(()=>{G.cargo=!0,G.fallo=!1,I.hidden=!0},()=>{clearTimeout(G.t),J()})},P.
append(T)}let m=(V,F)=>{let P=l[V];if(P&&P.hola)try{P.f.contentWindow.postMessage(Object.assign({af:"cabina"},F),e.web)}catch{}};window.addEventListener("message",V=>{if(V.origin!==e.web||!V.data)return;let F=V.data.af,P=l[F];
if(!P||V.source!==P.f.contentWindow)return;let I=V.data;I.tipo==="hola"?(P.hola=!0,P.fallo=!1,clearTimeout(P.t),a("p-"+F).querySelector(".cb-marco-dice").hidden=!0,m(F,{tipo:"hola"}),m(F,Y()),m(F,{tipo:"visible",si:e.seVe(
F)})):F==="guion"&&I.tipo==="voz"?(j=!!I.quiero,j&&m(F,{tipo:"voz",hablando:b})):F==="guion"&&I.tipo==="pantalla"?e.pantalla(!!I.completa):F==="mensajes"&&I.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(I.cuantos)||
0))):F==="mensajes"&&I.tipo==="ir"&&I.parte==="guion"&&(q("guion"),e.ver("guion"))}),["guion","mensajes"].forEach(V=>{a("p-"+V).querySelector("[data-otra-vez]").onclick=()=>q(V)});let Y=()=>Object.assign({tipo:"estado"},
e.yo());function O(){if(!l.guion&&!l.mensajes)return;let V=e.yo(),F=[V.alAire,V.desde,V.microfono,V.cancion].join("|"),P=Date.now();if(F===h&&!(V.cancion&&P-p>5e3))return;h=F,p=P;let I=Y();m("guion",I),m("mensajes",I)}function H(V){
if(!j)return;let F=Date.now();V?(D=D||F,A=F):b||(D=0);let P=b;!b&&D&&F-D>=150?b=!0:b&&F-A>=700&&(b=!1,D=0),(b!==P||b&&F-d>1e3)&&(d=F,m("guion",{tipo:"voz",hablando:b}))}function ie(V){for(let F of["guion","mensajes"]){let P=V.
includes(F),I=a("p-"+F);P&&q(F),I.dataset.si!==String(P)&&(I.dataset.si=String(P),I.setAttribute("aria-hidden",String(!P)),m(F,{tipo:"visible",si:P}))}}return{abrir:q,mostrar:ie,estado:O,voz:H,_:()=>({guion:!!l.guion,mensajes:!!l.
mensajes,holaG:!!(l.guion&&l.guion.hola),holaM:!!(l.mensajes&&l.mensajes.hola),habla:b,quiereVoz:j})}}function yo(){let e=[],a=!1,l=0,j=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(b){e.push(b),j()},cerrar(b){let D=e.lastIndexOf(b);D<0||(e.splice(D,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let A=!1;try{A=history.state&&history.state.af}catch{}A&&(l++,setTimeout(()=>{l=0},700),history.back())},0))},atras(){if(l)return l--,!0;if(!e.length)return a=!1,!1;a=!1;let b=e.pop();return b()===!1&&e.push(b),e.length&&
j(),!0},hay:()=>e.length}}var Ht={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},Ua=(e,a)=>e==="ogg"?.02:Ht[e].cuadro/a;async function hn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(To(a,e))).supported)return a}catch{}return null}var To=(e,a)=>({codec:Ht[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Ht[e].
kbps*1e3});function vn(e,a,l,j){let b=0,D=new AudioEncoder({error:j,output:(A,d)=>{let h=d&&d.decoderConfig&&d.decoderConfig.description,p=new Uint8Array(A.byteLength);A.copyTo(p),l(p,h?new Uint8Array(h.buffer?h.buffer.slice(
h.byteOffset,h.byteOffset+h.byteLength):h.slice(0)):null)}});return D.configure(To(e,a)),{poner(A){let d=A.length/2,h=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:d,timestamp:Math.round(
b/a*1e6),data:A});b+=d,D.encode(h),h.close()},cola:()=>D.encodeQueueSize,turno:()=>new Promise(A=>{D.addEventListener("dequeue",A,{once:!0}),setTimeout(A,400)}),acabar:()=>D.flush().then(()=>{try{D.close()}catch{}}),cerrar:()=>{
try{D.close()}catch{}}}}function wo(e){let a=Math.tan(Math.PI*1681.974450955533/e),l=.7071752369554196,j=Math.pow(10,3.999843853973347/20),b=Math.pow(j,.4996667741545416),D=1+a/l+a*a,A=[(j+b*a/l+a*a)/D,2*(a*a-j)/D,(j-b*a/
l+a*a)/D,2*(a*a-1)/D,(1-a/l+a*a)/D];a=Math.tan(Math.PI*38.13547087602444/e);let d=.5003270373238773,h=1+a/d+a*a,p=[1,-2,1,2*(a*a-1)/h,(1-a/d+a*a)/h],S=new Float64Array(4);return q=>{let m=A[0]*q+S[0];return S[0]=A[1]*q-A[3]*
m+S[1],S[1]=A[2]*q-A[4]*m,q=m,m=p[0]*q+S[2],S[2]=p[1]*q-p[3]*m+S[3],S[3]=p[2]*q-p[4]*m,m}}function gn(e,a){let l=wo(a),j=wo(a),b=Ua(e,a)*a,D=0,A=0,d=0,h=b,p=0,S={pico:[],fuerza:[],ahora:0,poner(q){let m=q.length/2;for(let Y=0;Y<
m;Y++){let O=q[Y],H=q[m+Y],ie=Math.max(O<0?-O:O,H<0?-H:H);ie>D&&(D=ie);let V=l(O),F=j(H);A+=V*V+F*F,d++,p++,p>=h&&(S.pico.push(br(D)),S.fuerza.push(A/d),S.ahora=D,D=A=d=0,h+=b)}}};return S}var br=e=>e<1e-4?0:Math.min(255,
Math.max(1,Math.round(255+60*Math.log10(e)))),yn=e=>e?(e-255)/3:-90;function wn(e,a,l=0,j=e.length){let b=Math.max(1,Math.round(.4/a)),D=Math.max(1,Math.round(.1/a)),A=[],d=m=>-.691+10*Math.log10(m||1e-12);if(j-l<b){let m=0;
for(let Y=l;Y<j;Y++)m+=e[Y];return d(m/Math.max(1,j-l))}for(let m=l;m+b<=j;m+=D){let Y=0;for(let O=0;O<b;O++)Y+=e[m+O];A.push(Y/b)}let h=m=>m.reduce((Y,O)=>Y+O,0)/m.length,p=A.filter(m=>d(m)>-70);if(!p.length)return-90;let S=d(
h(p))-10,q=p.filter(m=>d(m)>S);return d(h(q.length?q:p))}function So(e,a){let l=0;for(let d of e)d>l&&(l=d);if(yn(l)<-50)return[0,e.length];let j=Math.max(117,l-114),b=d=>e[d]>j&&(e[d+1]>j||e[d-1]>j),D=0,A=e.length-1;for(;D<
A&&!b(D);)D++;for(;A>D&&!b(A);)A--;return[Math.max(0,D-Math.round(.12/a)),Math.min(e.length,A+1+Math.round(.35/a))]}function hr(e,a){let l=Math.round(e*.005),j=1-Math.exp(-1/(e*.12)),b=new Float32Array(l),D=new Float32Array(
l),A=new Float32Array(l).fill(1),d=new Float32Array(l).fill(1),h=0,p=l,S=1,q=1,m=-1,Y=0;return(O,H,ie,V,F,P)=>{for(let I=0;I<ie;I++){let T=Math.max(Math.abs(O[I]),Math.abs(H[I])),G=T>a?a/T:1;if(d[h]=G,G<=q)q=G,m=Y+l;else if(Y>=
m){q=1;for(let Se=0;Se<l;Se++)d[Se]<q&&(q=d[Se]);m=q<1?Y+1:Y+l}S=q<S?q:S+(q-S)*j,p+=S-A[h],A[h]=S;let J=p/l;V[P+I]=b[h]*J,F[P+I]=D[h]*J,b[h]=O[I],D[h]=H[I],h=(h+1)%l,Y++}}}async function Mo({f:e,hz:a,desc:l,tramos:j,gana:b,
cuadros:D,alir:A,sigue:d}){e==="ogg"&&(a=48e3);let h=Math.round(Ua(e,a)*a),p=Ua(e,a)*1e6,S=Math.round(a*.005),q=Math.round(a*.008),m=hr(a,.89),Y={datos:[],tam:[],desc:l},O=[],H=0,ie=0,V=[],F=null,P=0,I=S,T=0,G=0,J=0;for(let[
ee,De]of j){let Le=Math.min(ee,2);O.push({d:(H+Le)*h,h:(H+Le+De-ee)*h}),H+=Le+De-ee,ie+=(De-ee)*h}let Se=ee=>{F=F||ee},Pe=vn(e,a,(ee,De)=>{Y.tam.push(ee.length),V.push(ee),De&&(Y.desc=De),e==="m4a"&&V.length>1500&&(Y.datos.
push(new Blob(V)),V=[])},Se),Oe=(ee,De,Le)=>{let ke=new Float32Array(Le),Ve=new Float32Array(Le);m(ee,De,Le,ke,Ve,0);let se=Math.min(I,Le),W=Math.min(Le-se,ie-P);if(I-=se,W<=0)return;let B=new Float32Array(W*2);B.set(ke.
subarray(se,se+W)),B.set(Ve.subarray(se,se+W),W),P+=W,Pe.poner(B)},oe=new AudioDecoder({error:Se,output:ee=>{try{let De=ee.numberOfFrames,Le=Math.round(ee.timestamp*a/1e6),ke=new Float32Array(De),Ve=new Float32Array(De);
for(ee.copyTo(ke,{planeIndex:0,format:"f32-planar"}),ee.copyTo(Ve,{planeIndex:ee.numberOfChannels>1?1:0,format:"f32-planar"});T<O.length&&O[T].h<=Le;)T++;for(let se=T;se<O.length&&O[se].d<Le+De;se++){let W=O[se],B=Math.max(
0,W.d-Le),ue=Math.min(De,W.h-Le),Ne=W.h-W.d;if(!(ue<=B)){for(let je=B;je<ue;je++){let He=Le+je-W.d,qe=He<q||Ne-He<=q?Math.min(1,(He+1)/q,(Ne-He)/q)*b:b;ke[je]*=qe,Ve[je]*=qe}Oe(ke.subarray(B,ue),Ve.subarray(B,ue),ue-B)}}}catch(De){
Se(De)}finally{ee.close()}}});oe.configure({codec:Ht[e].codec,sampleRate:a,numberOfChannels:2,...l?{description:l}:{}});for(let[ee,De]of j)for await(let Le of D(ee-Math.min(ee,2),De)){if(F||d&&!d())break;for(oe.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(J*p),duration:Math.round(p),data:Le})),J++,oe.decodeQueueSize>40&&await new Promise(ke=>{oe.addEventListener("dequeue",ke,{once:!0}),setTimeout(ke,400)});Pe.cola()>40&&!F;)await Pe.turno();
A&&performance.now()-G>120&&(G=performance.now(),A(J/H),await new Promise(ke=>setTimeout(ke)))}if(!F)try{await oe.flush()}catch(ee){Se(ee)}try{oe.close()}catch{}if(F||d&&!d())throw Pe.cerrar(),F||new Error("parado");for(;P<
ie;)Oe(new Float32Array(1024),new Float32Array(1024),1024);if(await Pe.acabar(),F)throw F;return Y.datos=Y.datos.concat(V),Y}var Wa=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),Ao=e=>new TextEncoder().encode(e),Qa=(...e)=>Uint8Array.
from(e),ht=(...e)=>{let a=new Uint8Array(e.length*2),l=new DataView(a.buffer);return e.forEach((j,b)=>l.setUint16(b*2,j)),a},ca=(...e)=>bn(e),bn=e=>{let a=new Uint8Array(e.length*4),l=new DataView(a.buffer);for(let j=0;j<
e.length;j++)l.setUint32(j*4,e[j]);return a},tt=(...e)=>{let a=new Uint8Array(e.reduce((j,b)=>j+b.length,0)),l=0;for(let j of e)a.set(j,l),l+=j.length;return a},la=(e,...a)=>{let l=tt(...a);return tt(ca(l.length+8),Wa(e),
l)},Eo=[65536,0,0,0,65536,0,0,0,1073741824],Vt=48;function En({hz:e,desc:a,tam:l,partes:j,d:b={}}){let D=l.length,A=D*1024/e,d=Math.round(A*1e3),h=l.reduce((I,T)=>I+T,0),p=Math.round(h*8/Math.max(A,.1)),S=(I,T)=>tt(Qa(I,
128,128,128,T.length),T),q=la("esds",ca(0),S(3,tt(ht(1),Qa(0),S(4,tt(Qa(64,21,0,0,0),ca(Math.round(p*1.3),p),S(5,a))),S(6,Qa(2))))),m=Math.ceil(D/Vt),Y=D%Vt,O=[];m-(Y?1:0)>0&&O.push(1,Vt,1),Y&&O.push(m,Y,1);let H=(I,T)=>T?
la(I,la("data",ca(1,0),Ao(T))):Qa(),ie=la("udta",la("meta",ca(0),la("hdlr",ca(0,0),Wa("mdirappl"),ca(0,0),Qa(0)),la("ilst",H("©nam",b.titulo),H("©ART",b.artista),H("©alb",b.album),H("©day",b.fecha)))),V=I=>{let T=new Array(
m),G=I;for(let J=0,Se=0;J<m;J++){T[J]=G;for(let Pe=0;Pe<Vt&&Se<D;Pe++)G+=l[Se++]}return la("moov",la("mvhd",ca(0,0,0,1e3,d,65536),ht(256,0),ca(0,0,...Eo,0,0,0,0,0,0,2)),la("trak",la("tkhd",ca(7,0,0,1,0,d,0,0),ht(0,0,256,
0),ca(...Eo,0,0)),la("mdia",la("mdhd",ca(0,0,0,e,D*1024),ht(21956,0)),la("hdlr",ca(0,0),Wa("soun"),ca(0,0,0),Wa("Sonido\0")),la("minf",la("smhd",ca(0,0)),la("dinf",la("dref",ca(0,1),la("url ",ca(1)))),la("stbl",la("stsd",
ca(0,1),la("mp4a",Qa(0,0,0,0,0,0),ht(1),ca(0,0),ht(2,16,0,0),ca(e*65536),q)),la("stts",ca(0,1,D,1024)),la("stsc",ca(0,O.length/3,...O)),la("stsz",ca(0,0,D),bn(l)),la("stco",ca(0,m),bn(T)))))),ie)},F=la("ftyp",Wa("M4A "),
ca(0),Wa("M4A mp42isom")),P=F.length+V(0).length+8;return new Blob([F,V(P),ca(h+8),Wa("mdat"),...j],{type:"audio/mp4"})}var vr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let l=a<<24;for(let j=0;j<8;j++)l=l&2147483648?
l<<1^79764919:l<<1;e[a]=l>>>0}return e})();function Tn({hz:e,desc:a,cuadros:l,d:j={}}){let b=(Date.now()&2147483647)>>>0,D=[],A=0,d=(H,ie,V)=>{let F=[];for(let J of V){let Se=J.length;for(;Se>=255;)F.push(255),Se-=255;F.
push(Se)}let P=new Uint8Array(27+F.length+V.reduce((J,Se)=>J+Se.length,0)),I=new DataView(P.buffer);P.set(Wa("OggS")),P[5]=H,I.setUint32(6,ie>>>0,!0),I.setUint32(10,Math.floor(ie/4294967296),!0),I.setUint32(14,b,!0),I.setUint32(
18,A++,!0),P[26]=F.length,P.set(F,27);let T=27+F.length;for(let J of V)P.set(J,T),T+=J.length;let G=0;for(let J=0;J<P.length;J++)G=(G<<8^vr[(G>>>24^P[J])&255])>>>0;I.setUint32(22,G,!0),D.push(P)},h=H=>Qa(H&255,H>>8&255,H>>
16&255,H>>24&255),p=a&&a.length>=19?a[10]|a[11]<<8:312,S=H=>{let ie=Ao(H);return tt(h(ie.length),ie)},q=[["TITLE",j.titulo],["ARTIST",j.artista],["ALBUM",j.album],["DATE",j.fecha]].filter(H=>H[1]).map(H=>S(H[0]+"="+H[1]));
d(2,0,[tt(Wa("OpusHead"),Qa(1,2,p&255,p>>8),h(e),Qa(0,0,0))]),d(0,0,[tt(Wa("OpusTags"),S("Cabina"),h(q.length),...q)]);let m=[],Y=0,O=0;return l.forEach((H,ie)=>{let V=Math.floor(H.length/255)+1;(Y+V>250||m.length>=50)&&
(d(0,O*960,m),m=[],Y=0),m.push(H),Y+=V,O++,ie===l.length-1&&d(4,O*960,m)}),new Blob(D,{type:"audio/ogg"})}var gr=3,ko=90,yr=3*3600,wr=-14,Er=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,Lo=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,jo=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,xo='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',qo=e=>`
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
  </div></div>`;function Tr(){let e={piezas:new Map,trozos:new Map},a=null,l=!1,j=()=>a||(a=new Promise((A,d)=>{let h=indexedDB.open("af-grabaciones",1);h.onerror=()=>d(h.error),h.onblocked=()=>d(new Error("ocupada")),h.
onupgradeneeded=()=>{h.result.createObjectStore("piezas",{keyPath:"id"}),h.result.createObjectStore("trozos",{keyPath:["id","k"]})},h.onsuccess=()=>{let p=h.result;p.onclose=()=>{a=null},p.onversionchange=()=>{p.close(),
a=null},A(p)}}).catch(A=>{throw a=null,A})),b=async(A,d,h)=>{let p=await j();return new Promise((S,q)=>{let m=p.transaction(A,d),Y=h(m);m.oncomplete=()=>S(Y&&Y.result),m.onabort=m.onerror=()=>q(m.error||new Error("no se \
guardó"))})},D=A=>IDBKeyRange.bound([A,0],[A,1e9]);return{sinDisco:()=>l,pieza:A=>(l?Promise.resolve(e.piezas.set(A.id,A)):b(["piezas"],"readwrite",d=>d.objectStore("piezas").put(A))).catch(d=>{throw l=!0,e.piezas.set(A.
id,A),d}),trozo:(A,d)=>l?(e.trozos.set(A.id+":"+A.k,A),Promise.resolve()):b(["piezas","trozos"],"readwrite",h=>(h.objectStore("trozos").put(A),h.objectStore("piezas").put(d))),enMemoria(A){e.trozos.set(A.id+":"+A.k,A)},async piezas(){
let A=[];try{A=await b(["piezas"],"readonly",d=>d.objectStore("piezas").getAll())}catch{}return A.filter(d=>!e.piezas.has(d.id)).concat([...e.piezas.values()])},async trozos(A){let d=[];try{d=await b(["trozos"],"readonly",
p=>p.objectStore("trozos").getAll(D(A)))}catch{}let h=[...e.trozos.values()].filter(p=>p.id===A&&!d.some(S=>S.k===p.k));return d.concat(h).sort((p,S)=>p.k-S.k)},async borrar(A){e.piezas.delete(A),[...e.trozos.keys()].forEach(
d=>{d.indexOf(A+":")===0&&e.trozos.delete(d)});try{await b(["piezas","trozos"],"readwrite",d=>(d.objectStore("trozos").delete(D(A)),d.objectStore("piezas").delete(A)))}catch{}}}}var jt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),l=Math.floor(e/60)%60;return(a?a+":"+String(l).padStart(2,"0"):l)+":"+String(e%60).padStart(2,"0")},xt=e=>e.reduce((a,[l,j])=>a+j-l,0);function Sn(e,a,l){let j=[],b=0;for(let[D,A]of e){let d=Math.max(a-b,0),
h=Math.min(l-b,A-D);h>d&&j.push([D+d,D+h]),b+=A-D}return j}var Co=e=>e.reduce((a,[l,j])=>{let b=a[a.length-1];return j>l&&(b&&b[1]===l?b[1]=j:a.push([l,j])),a},[]);function zo(e){let{$:a,I:l,O:j,recordar:b}=e,D=Tr(),A=(o,L)=>{
o.textContent!==L&&(o.textContent=L)},d=null,h="vivo",p=null,S=[],q=new WeakSet,m=!1;async function Y(){if(!(m||d)){m=!0;try{await O()}finally{m=!1}}}async function O(){e.faltar("");let o=await H();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let L=e.yo();if(!L.flujo&&!L.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?ie(o):e.esperarVoz(
()=>ie(o))}async function H(){let o=e.motor(),L=await hn(o.sampleRate);if(L)return{ctx:o,f:L,hz:o.sampleRate};let $=await hn(48e3);if(!$)return null;try{return p=p||new AudioContext({sampleRate:48e3}),{ctx:p,f:$,hz:48e3,
puente:!0}}catch{return null}}function ie(o){let L=3,$=0;e.mesa().cerrar();let i=()=>{clearTimeout($),e.cerrarHoja()},y=e.yo().mudo;e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Esto <b>no sal\
e al aire</b>. '+(y?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(y?[["Abrir mi micrófono",()=>{i(),e.
habla(),Y()}]]:[]).concat([["Todavía no",i]]));let k=()=>{if(a("hoja").hidden)return;let N=a("cuenta");N&&(N.textContent=L),L-- >0?$=setTimeout(k,1e3):(i(),V(o))};k()}async function V({ctx:o,f:L,hz:$,puente:i}){let y=new Date;
e.faltar(""),e.motor(),i&&o.resume().catch(()=>{});try{if(!q.has(o)){let N=URL.createObjectURL(new Blob([Er],{type:"text/javascript"}));await o.audioWorklet.addModule(N),URL.revokeObjectURL(N),q.add(o)}}catch{return e.faltar(
"No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let k=d={p:{id:"g"+y.getTime().toString(36),creada:y.getTime(),late:Date.now(),estado:"graba",f:L,hz:$,desc:null,tramos:[[0,0]],
n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};k.mide=gn(L,$),k.cada=Math.round(gr/Ua(L,$)),P(k),k.nodo=new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,
numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),k.nodo.port.onmessage=N=>{if(N.data==="fin"){k.fin&&k.fin();return}if(!k.cerrado){k.mide.poner(N.data);try{k.com.poner(N.data)}catch(r){
I(k,r)}}},k.nada=o.createGain(),k.nada.gain.value=0,k.de=i?o.createMediaStreamSource(e.chorro()):e.nodo(),k.de.connect(k.nodo),k.nodo.connect(k.nada),k.nada.connect(o.destination),e.fase("graba"),k.nodo.port.postMessage(
1),e.atras.abrir(F),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),D.pieza(k.p).catch(()=>T(k)),e.despierta(),e.pintar()}let F=()=>(ee(),!1),P=o=>{o.com=vn(o.p.f,o.p.hz,(L,$)=>{$&&
!o.p.desc&&(o.p.desc=$),o.tam.push(L.length),o.buf.push(L),o.buf.length>=o.cada&&G(o)},L=>I(o,L))};function I(o,L){o.mal||d!==o||(o.mal=String(L&&L.message||L),Se().then(()=>e.contarle("La grabación se detuvo sola. Lo gr\
abado está a salvo: toca «Terminar» para oírlo.")))}function T(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, pero no cierres la página hasta guardarla en la radio."))}function G(o){
let L=o.buf.length;if(!L)return o.cola;for(;o.mide.pico.length<o.van+L;)o.mide.pico.push(0),o.mide.fuerza.push(0);let $=o.van,i={id:o.p.id,k:o.k++,d:$,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice($,$+L)),pico:Uint8Array.
from(o.mide.pico.slice($,$+L)),fuerza:Float32Array.from(o.mide.fuerza.slice($,$+L))};o.buf=[],o.van+=L,o.p.n=o.van,o.p.late=Date.now(),o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let y=Object.assign({},o.p,{tramos:o.
p.tramos.map(k=>k.slice())});return o.cola=o.cola.then(()=>D.trozo(i,y)).catch(()=>{D.enMemoria(i),T(o)}),o.cola}let J=()=>{if(!d)return 0;let o=d.p.tramos,L=d.pausa?0:d.mide.pico.length-o[o.length-1][1];return(xt(o)+Math.
max(0,L))*Ua(d.p.f,d.p.hz)};async function Se(){let o=d;if(o){if(o.pausa){for(;d===o&&!o.lista;)await new Promise(L=>setTimeout(L,40));return}o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),
Fe(),await new Promise(L=>{o.fin=L,o.nodo.port.postMessage(0),setTimeout(L,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),
G(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=Co(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,o.lista=!0,Fe(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"\
smooth"})}}async function Pe(){let o=d;if(!o||!o.pausa||!o.lista)return;W(),e.faltar("");let L=e.yo();if(!L.mudo&&(!L.flujo||Date.now()-L.conSenal>1500)&&!await e.abrirMic(!0))return d!==o?void 0:(e.voz(!0),e.pintar(),e.
faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(d!==o)return;let $=o.tam.length,i=o.mide=gn(o.p.f,o.p.hz);i.pico=new Array($).fill(0),i.fuerza=new Array($).
fill(0),P(o),o.p.tramos.push([$,$]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),Fe()}function Oe(o){
let L=d;if(!L||!L.lista)return;W();let $=Math.round(o/Ua(L.p.f,L.p.hz)),i=L.p.tramos,y=xt(i);L.quitado.push(i),L.p.tramos=Sn(i,0,Math.max(0,y-$)),L.p.tramos.length||(L.p.tramos=[[0,0]]),D.pieza(Object.assign({},L.p)).catch(
()=>{}),Fe(),e.pintar()}function oe(){let o=d;!o||!o.quitado.length||(W(),o.p.tramos=o.quitado.pop(),D.pieza(Object.assign({},o.p)).catch(()=>{}),Fe(),e.pintar())}async function ee(){let o=d;if(!o||(await Se(),d!==o))return;
let L=J();if(L>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${jt(L)}</b>. Ya está guardada en este equipo.</p>`,[["Seguir grabando",()=>{e.cerrarHoja(),Pe()}],["Sí, terminar",()=>{e.cerrarHoja(),De(o)},"fuerte"]]);
return}De(o)}async function De(o){W(),d=null,e.atras.cerrar(F);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.disconnect()}catch{}o.com.cerrar();let L=xt(o.p.tramos)*Ua(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().
acabo(),e.suelta(),e.fase("lista"),e.pintar(),Fe(),L<.5){await D.borrar(o.p.id),e.contarle("No quedó nada grabado.");return}o.p.estado="lista",o.p.tipo=L<=ko?"jingle":"programa",await D.pieza(o.p).catch(()=>{}),await ze(),
ia(o.p)}function Le(){!d||d.pausa||!e.movil||(d.sola=!0,Se())}function ke(){!d||!d.sola||(d.sola=!1,e.contarle("La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function Ve(){!d||
d.pausa||(Se(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let se=null;function W(){let o=se;if(o){se=null,clearInterval(o.t),o.
a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),Fe()}}function B(o,L,$,i,y){W();let k=e.motor(),N=new Audio(URL.createObjectURL(o)),r=k.createGain(),c=k.createDynamicsCompressor();c.threshold.
value=-2,c.knee.value=0,c.ratio.value=20,c.attack.value=.002,c.release.value=.1,r.gain.value=Math.pow(10,(i||0)/20),k.createMediaElementSource(N).connect(r),r.connect(c),c.connect(e.casa());let t=se={a:N,g:r,l:c,u:N.src,
t:0},s=()=>{se===t&&(W(),y&&y(null))};return N.onended=N.onerror=s,N.onloadedmetadata=()=>{L>0&&(N.currentTime=L)},t.t=setInterval(()=>{se===t&&(N.currentTime>=$-.02&&N.currentTime>L?s():y&&y(N.currentTime))},40),N.play().
catch(s),Fe(),t}async function ue(o){let L=await D.trozos(o.id);if(!L.length&&o.n>0&&(await new Promise(C=>setTimeout(C,400)),L=await D.trozos(o.id),!L.length))throw new Error("no se pudo leer");let $=[],i=[],y=[],k=[];for(let C of L){
k.push($.length);for(let U=0;U<C.tam.length;U++)$.push(C.tam[U]),i.push(C.pico[U]),y.push(C.fuerza[U])}let N=Co(o.tramos.map(([C,U])=>[Math.min(C,$.length),Math.min(U,$.length)]));!N.length&&$.length&&(N=o.tramos=[[0,$.length]]);
let r=C=>[].concat(...N.map(([U,v])=>C.slice(U,v))),c=-1,t=null,s=null;async function*f(C,U){let v=Math.max(0,k.findIndex((z,x)=>C<(x+1<k.length?k[x+1]:$.length)));for(let z=C;z<U;z++){for(;v+1<k.length&&z>=k[v+1];)v++;if(c!==
v){t=new Uint8Array(await L[v].b.arrayBuffer()),s=[0];for(let le of L[v].tam)s.push(s[s.length-1]+le);c=v}let x=z-k[v];yield t.subarray(s[x],s[x+1])}}function w(C){let U=[];for(let[v,z]of C)L.forEach((x,le)=>{let Q=Math.
max(v,k[le]),te=Math.min(z,k[le]+x.tam.length);if(te<=Q)return;let Z=0,be=0;for(let Be=0;Be<te-k[le];Be++)Be<Q-k[le]&&(Z+=x.tam[Be]),be+=x.tam[Be];U.push(x.b.slice(Z,be))});return U}return{p:o,tam:$,tramos:N,pico:r(i),fuerza:r(
y),cuadros:f,partes:w,seg:Ua(o.f,o.hz)}}let Ne=o=>({titulo:o.titulo||qe(o),artista:o.tipo==="programa"&&j.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.
creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function je(o,L,$){let{f:i,hz:y,desc:k}=o.p;if(i==="m4a")return En({hz:y,desc:k,tam:[].concat(...L.map(([r,c])=>o.tam.slice(r,c))),partes:o.partes(L),d:$});
let N=[];for(let[r,c]of L)for await(let t of o.cuadros(r,c))N.push(t.slice());return Tn({hz:y,desc:k,cuadros:N,d:$})}async function He(o,L,$,i,y){let k=Sn(o.tramos,L,$),N=Ne(o.p),{f:r,hz:c,desc:t}=o.p;if(Math.abs(i)<1.2)
return je(o,k,N);let s=await Mo({f:r,hz:c,desc:t,tramos:k,gana:Math.pow(10,i/20),cuadros:o.cuadros,alir:y});return r==="m4a"?En({hz:c,desc:s.desc||t,tam:s.tam,partes:s.datos,d:N}):Tn({hz:c,desc:s.desc||t,cuadros:s.datos,
d:N})}let qe=o=>{let L=new Date(o.creada),$=L.toLocaleDateString("es-US",{day:"numeric",month:"long"});return o.tipo==="jingle"?"Jingle del "+$+", "+L.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(
/\u202f/g," "):j.titulo&&j.titulo.trim()||"Programa del "+$},X=null,Me=0,xe=0,ve=0,Ce=new Map,ge=null,Ke=0;a("ficha").addEventListener("click",o=>{Date.now()-Ke<450&&(Ke=Date.now(),o.stopPropagation(),o.preventDefault())},
!0);async function ia(o){o.tipo||(o.tipo=xt(o.tramos)*Ua(o.f,o.hz)<=ko?"jingle":"programa");let L;try{L=await ue(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a\
 abrirla e intenta otra vez.")}if(X=L,ge=null,!X.pico.length){X=null,e.contarle("Esa grabación está vacía."),await D.borrar(o.id),ze();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&
(o.mano=!0),ve=0,o.corte?[Me,xe]=o.corte:R(),a("f-nombre").value=o.titulo||qe(o),a("ficha").hidden=!1,Ke=Date.now(),e.tapar(!0),e.atras.abrir(ce),a("f-cuerpo").scrollTop=0,ye(),requestAnimationFrame(he),a("f-x").focus({preventScroll:!0})}
let R=()=>{[Me,xe]=X.p.silencio?So(X.pico,X.seg):[0,X.pico.length]},ne=()=>{if(!X.p.pareja)return 0;let o=wn(X.fuerza,X.seg,Me,xe);return o<-60?0:Math.max(-12,Math.min(18,wr-o))};function ce(){if(!a("ficha").hidden){if(W(),
X){X.p.titulo=a("f-nombre").value.trim();let o=Ce.get(X.p.id);(!o||o.mal)&&D.pieza(X.p).catch(()=>{})}X=null,ge=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(ce)}}function ye(){if(!X)return;let o=X.p,L=Ce.get(o.id),
$=(xe-Me)*X.seg;A(a("f-dura")," de "+jt($)),A(a("f-va"),jt(Math.max(0,ve-Me)*X.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").
hidden=o.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.tipo===o.tipo))),a("f-oye").innerHTML=se?l.
pausa:l.play;let i=X.pico.length;[["f-de",Me],["f-a",xe]].forEach(([r,c])=>{let t=a(r);t.style.left=c/i*100+"%",t.setAttribute("aria-valuemin",0),t.setAttribute("aria-valuemax",Math.round(i*X.seg)),t.setAttribute("aria-v\
aluenow",Math.round(c*X.seg)),t.setAttribute("aria-valuetext",jt(c*X.seg))}),a("f-aqui").style.left=Math.max(Me,ve)/i*100+"%";let y=!!L&&!L.mal;a("f-cuerpo").dataset.ocupada=String(y);let k=a("f-guarda");k.disabled=y,A(k,
y?"Guardando…":L?"Intentar otra vez":"Guardar en la radio");let N=a("f-dice");N.hidden=!L,L&&(A(N,L.t),N.dataset.tono=L.mal?"mal":""),a("f-prog").hidden=!y,y&&(a("f-prog").firstChild.style.transform=`scaleX(${L.n||0})`)}
function he(){if(!X)return;let o=a("f-pinta"),L=o.clientWidth,$=o.clientHeight,i=Math.min(window.devicePixelRatio||1,2),y=o.getContext("2d");o.width=L*i,o.height=$*i,y.setTransform(i,0,0,i,0,0);let k=X.pico.length,N=Math.
max(1,Math.floor(L/4)),r=k/N;for(let c=0;c<N;c++){let t=0;for(let w=Math.floor(c*r);w<Math.max(Math.floor(c*r)+1,Math.floor((c+1)*r))&&w<k;w++)X.pico[w]>t&&(t=X.pico[w]);let s=Math.max(2,Math.pow(Math.max(0,(yn(t)+48)/48),
1.3)*($-8)),f=(c+.5)*r;y.fillStyle=f>=Me&&f<=xe?"#ffb347":"rgba(251,238,214,.2)",y.fillRect(c*4+.5,($-s)/2,3,s)}}let Je=()=>{X.p.corte=[Me,xe],ve=Math.max(Me,Math.min(xe,ve)),ye(),he()};function Te(o,L){let $=Math.max(1,
Math.round(.4/X.seg));L=Math.round(Math.max(0,Math.min(X.pico.length,L))),o==="f-de"?Me=Math.min(L,xe-$):xe=Math.max(L,Me+$),Me=Math.max(0,Me),W(),Je()}["f-de","f-a"].forEach(o=>{let L=a(o);L.addEventListener("pointerdow\
n",$=>{if(!X||$.button)return;$.preventDefault(),L.focus({preventScroll:!0});try{L.setPointerCapture($.pointerId)}catch{}let i=a("f-onda").getBoundingClientRect(),y=N=>Te(o,(N.clientX-i.left)/i.width*X.pico.length),k=()=>{
L.removeEventListener("pointermove",y)};L.addEventListener("pointermove",y),L.addEventListener("pointerup",k,{once:!0}),L.addEventListener("pointercancel",k,{once:!0})}),L.addEventListener("keydown",$=>{let i={ArrowLeft:-.1,
ArrowRight:.1,PageDown:-2,PageUp:2}[$.key];!X||!i||($.preventDefault(),Te(o,(o==="f-de"?Me:xe)+i/X.seg))})}),a("f-onda").addEventListener("click",o=>{if(!X||o.target.closest(".cb-tope"))return;let L=a("f-onda").getBoundingClientRect();
ve=Math.max(Me,Math.min(xe,(o.clientX-L.left)/L.width*X.pico.length));let $=!!se;W(),ye(),$&&Ze()});async function Ze(){if(!X)return;if(se){W(),ye();return}let o=X;ge||(ge=await je(o,o.tramos,{})),X===o&&((ve<Me||ve>=xe-
2)&&(ve=Me),B(ge,ve*o.seg,xe*o.seg,ne(),L=>{X===o&&(ve=L==null?Me:L/o.seg,ye())}),ye())}a("f-oye").onclick=Ze,a("f-desde").onclick=()=>X&&Te("f-de",ve),a("f-hasta").onclick=()=>X&&Te("f-a",ve),a("f-silen").onchange=o=>{X.
p.silencio=o.target.checked,W(),R(),Je(),o.target.checked&&(X.p.corte=null)},a("f-pareja").onchange=o=>{X.p.pareja=o.target.checked,W(),ye()},a("f-suena").onchange=o=>{X.p.suena=o.target.checked},a("f-mano").onchange=o=>{
X.p.mano=o.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(o=>{o.onclick=()=>{let L=a("f-nombre"),$=qe(X.p);X.p.tipo=o.dataset.tipo,(!L.value.trim()||L.value===$)&&(L.value=qe(X.p)),ye()}}),a("f-nombre").
oninput=o=>{X&&(X.p.titulo=o.target.value.trim())},a("f-x").onclick=()=>ce(),window.addEventListener("resize",()=>{X&&he()}),a("f-guarda").onclick=()=>{X.p.titulo=a("f-nombre").value.trim()||qe(X.p),Ee(X,Me,xe,ne())},a("\
f-baja").onclick=async()=>{let o=X,L=ne(),$=Me,i=xe;X.p.titulo=a("f-nombre").value.trim()||qe(X.p),A(a("f-baja"),"Preparando…");try{let y=await He(o,$,i,L),k=document.createElement("a");k.href=URL.createObjectURL(y),k.
download=o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(o.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(k),k.click(),k.remove(),setTimeout(()=>URL.revokeObjectURL(k.href),6e4)}catch{e.contarle("No se pudo prepar\
ar el archivo. Intenta otra vez.")}A(a("f-baja"),"Descargar")};let ae=(o,L)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),
X&&X.p.id===o.id){let $=D;ce(),await $.borrar(o.id)}else await D.borrar(o.id);await ze(),L&&L()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>ae(X.p),a("f-otra").onclick=()=>ae(X.p,()=>{Xe("grabar"),Y()});
async function Ee(o,L,$,i){let y=o.p;if(Ce.has(y.id)&&!Ce.get(y.id).mal)return;let k={t:"Preparando el sonido…",n:0,mal:!1};Ce.set(y.id,k),D.pieza(y).catch(()=>{}),W();let N="",r=(c,t)=>{k.t=c,k.n=t,X&&X.p.id===y.id&&ye(),
e.programas().pintar()};r(k.t,0);try{k.blob||(k.blob=await He(o,L,$,i,w=>r("Preparando el sonido… "+Math.round(w*100)+" %",w*.3)));let c=e.programas(),t=($-L)*o.seg,s=await c.subir({blob:k.blob,tipo:y.tipo,titulo:y.titulo,
artista:Ne(y).artista,creada:y.creada,ext:y.f,segundos:t,alir:(w,C)=>r(C||"Subiendo a la radio… "+Math.round(w*100)+" %",.3+w*.7)});y.tipo==="jingle"&&(y.suena&&await c.entreCanciones(s,!0).catch(()=>{N=" Falta ponerlo\
 entre canciones: toca «Suena entre canciones»."}),y.mano&&e.mesa().ponerSep({id:s.id,t:y.titulo,a:"Tuyo",s:Math.round(t),k:""}));let f=X&&X.p.id===y.id;f&&ce(),await D.borrar(y.id),Ce.delete(y.id),await ze(),c.guardado(
s,y,f&&!e.yo().aire,N)}catch(c){k.mal=!0,r(c&&c.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo e\
stá sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),c&&c.cerrada&&e.programas().entrar()}}let Re=0;async function ze(){let o=await D.
piezas(),L=Date.now(),$=!1;for(let i of o)if(i.estado==="graba"&&!(d&&d.p.id===i.id)){if(L-i.late<2e4){clearTimeout(Re),Re=setTimeout(ze,21e3);continue}i.estado="lista",i.cortada=$=!0,await D.pieza(i).catch(()=>{})}return $&&
e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),S=o.filter(i=>i.estado==="lista").sort((i,y)=>y.creada-i.creada),e.programas().pintar(),Fe(),S}function Xe(o){
h=o,document.getElementById("cb").dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.para===o))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-p\
ara]").forEach(o=>{o.onclick=()=>Xe(o.dataset.para)});function Fe(){let o=d,L=a("g-pausa");if(L.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.lista,!o)return;let $=String(o.pausa);L.dataset.cerrado!==$&&(L.dataset.cerrado=
$,L.firstChild.innerHTML=o.pausa?l.punto:l.pausa),A(L.querySelector("b"),o.pausa?"Seguir":"Grabando"),A(L.querySelector("small"),o.pausa?"Llevas "+jt(Math.floor(J())):"Toca para pausar"),L.disabled=o.pausa&&!o.lista,a("g\
-dev").hidden=!o.quitado.length;let i=a("g-oir");i.dataset.va!==String(!!se)&&(i.dataset.va=String(!!se),i.innerHTML=(se?l.pausa:l.play)+(se?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>Ie(),a("g-dev").onclick=oe,a(
"pausa").querySelectorAll("[data-quita]").forEach(o=>{o.onclick=()=>Oe(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=d;if(!o||!o.lista)return;if(se){W();return}let L=await ue(o.p),$=L.pico.length,i=Math.max(
0,$-Math.round(8/L.seg)),y=await je(L,Sn(L.tramos,i,$),{});d===o&&o.pausa&&B(y,0,1e9,0)},setInterval(()=>{if(d&&!d.pausa&&J()>yr){let o=d;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),
Se().then(()=>{d===o&&De(o)})}d&&d.lista&&Date.now()-d.latio>8e3&&(d.latio=d.p.late=Date.now(),D.pieza(Object.assign({},d.p)).catch(()=>{}))},1e3),ze(),Fe();let Ie=()=>d&&d.pausa?Pe():Se();return{empezar:Y,terminar:ee,alternar:Ie,
sale:Le,vuelve:ke,corte:Ve,refrescar:ze,dura:J,abrir:o=>{let L=S.find($=>$.id===o);L&&ia(L)},borrar:ae,para:()=>h,elegir:Xe,graba:()=>!!d,enPausa:()=>!!d&&d.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[...Ce.values()].
some(o=>!o.mal),tecla:o=>o.key!=="Escape"||a("ficha").hidden?!1:(ce(),!0),piezas:()=>S.map(o=>({id:o.id,t:o.titulo||qe(o),creada:o.creada,s:(o.corte?o.corte[1]-o.corte[0]:xt(o.tramos))*Ua(o.f,o.hz),cortada:!!o.cortada,trabajo:Ce.
get(o.id)||null})),pintar:Fe,_:()=>({para:h,va:d&&{f:d.p.f,hz:d.p.hz,n:d.tam.length,pausa:d.pausa,lista:d.lista,tramos:d.p.tramos,mal:d.mal},z:X&&{a:Me,b:xe,n:X.pico.length,gana:ne(),volumen:wn(X.fuerza,X.seg,Me,xe)},piezas:S.
length,sinDisco:D.sinDisco()})}}var vt="audio/webm;codecs=opus",Do=[1e3,2e3,4e3,8e3,15e3],Sr=600*1e3,Po=1600,Mr=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ye={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},_o=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),l=Math.floor(e/60)%60,j=e%60;return(a?a+":":"")+String(l).padStart(2,"0")+":"+String(j).padStart(2,"0")},Ar=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",kr=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${Ye.atras}</a>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${Lo(Ye)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${fo(Ye)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${Ye.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${Ye.atras}</button>${In(
Ye)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${cn}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button></di\
v>${jo(Ye)}${Jn(Ye)}
        <div class="cb-mando">${un}${xo}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Ye.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Ye.nota}Música</button>
          <button type="button" data-ver="sonidos">${Ye.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${Ye.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${Ye.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Ye.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${Ye.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${Ye.
hojita}Guion</button></div>
${Xn(Ye)}
${ho()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${Ye.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${Ye.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Yn(Ye)}
${lo(Ye)}
${vo()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Ye.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Ye.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Ye.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Ye.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${Zn(Ye)}${Bn(Ye)}${qo(Ye)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Cr=e=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
</dd></dl>`]});function Ro({CFG:e,letras:a,donde:l,limpiarTitulo:j,movil:b}){let D=document.getElementById("webdj-original");D&&(D.hidden=!0);let A=document.getElementById("footer");A&&(A.hidden=!0);let d=document.createElement(
"div");d.innerHTML=kr(a,e).trim(),l.insertAdjacentElement("afterbegin",d.firstChild);let h=document.getElementById("cb"),p=n=>document.getElementById("cb-"+n),S={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{S=Object.assign(S,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in S&&(b?S.microfono=S.mic:S.mic&&S.vol>130&&(S.vol=100),delete S.mic);let q=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(S))}catch{}},m="lista",Y=!1,O=!1,H=!1,ie=0,V=0,F=null,P=null,I=null,T=!1,G=0,J=0,Se=0,Pe=0,Oe=0,oe=!1,ee=null,De=null,Le=!1,ke=null,Ve=null,se=null,W=null,B,ue,Ne,je,He,qe,X,Me,xe,ve,Ce,ge=null,
Ke=null,ia=!1,R=!1,ne,ce=S.microfono||"",ye=0,he=0,Je=!1,Te=!1,Ze="",ae=0,Ee=new Set,Re=new Float32Array(1024);function ze(){if(!W){W=new(window.AudioContext||window.webkitAudioContext);let n=de=>{let $e=W.createGain();return $e.
gain.value=de,$e},g=()=>{let de=W.createDynamicsCompressor();return de.threshold.value=-3,de.knee.value=0,de.ratio.value=20,de.attack.value=.002,de.release.value=.2,de};B=n(1),ue=g(),Ne=W.createMediaStreamDestination();try{
Ne.channelCount=2}catch{}B.connect(ue),ue.connect(Ne),je=n(S.vol/100),Me=n(1),He=W.createBiquadFilter(),He.type="highpass",He.frequency.value=80,qe=W.createDynamicsCompressor(),qe.threshold.value=-26,qe.knee.value=14,qe.
ratio.value=3,qe.attack.value=.005,qe.release.value=.25,xe=W.createAnalyser(),xe.fftSize=1024,Ce=W.createAnalyser(),Ce.fftSize=256,Ce.smoothingTimeConstant=.72,je.connect(xe),je.connect(Ce);let M=oa.conectar({ctx:W,G:n,maestro:B});
X=M.entra,M.sale.connect(Me),Me.connect(B);let K=P=pa.conectar({ctx:W,voz:M.oreja,G:n,limitador:g});M.sonidos.connect(K),Xe(),ve=W.createAnalyser(),ve.fftSize=512,ue.connect(ve),na.conectar({ctx:W,maestro:B,casa:K,G:n});
let me=W.createConstantSource();me.offset.value=0,me.connect(B),me.start(),setTimeout(oa.son.preparar,b?600:1500)}return W.state!=="running"&&W.resume().catch(()=>{}),W}function Xe(){if(W){try{je.disconnect(He)}catch{}try{
je.disconnect(X)}catch{}He.disconnect(),qe.disconnect(),S.modo==="mesa"?je.connect(X):(je.connect(He),He.connect(qe),qe.connect(X))}}let Fe=(n,g,M=.02)=>{W&&n.gain.setTargetAtTime(g,W.currentTime,M)};async function Ie(n){
if(ia)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return ma("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;ia=!0,ze(),ua(),!Je&&!n&&ma("Abrie\
ndo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let g=setTimeout(()=>{ia=!1,ua(),ma("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abri\
rlo y entra otra vez.","mal")},9e3),M=S.modo!=="mesa",K={echoCancellation:M&&!pa.sinEco(),noiseSuppression:M,autoGainControl:M,channelCount:{ideal:M?1:2}};await k();let me=N();me?K.deviceId={exact:me.id}:ce&&(K.deviceId=
{exact:ce});try{let de;try{de=await navigator.mediaDevices.getUserMedia({audio:K})}catch(Sa){if(!K.deviceId||!/NotFound|Overconstrained/.test(Sa.name))throw Sa;ce="",delete K.deviceId,de=await navigator.mediaDevices.getUserMedia(
{audio:K})}!b&&!K.deviceId&&(await k(),me=N(),me&&$(de.getAudioTracks()[0].label)!==me.n&&(de.getTracks().forEach(Sa=>Sa.stop()),de=await navigator.mediaDevices.getUserMedia({audio:Object.assign(K,{deviceId:{exact:me.id}})})));
let $e=c();return o(),ge=de,Ke=W.createMediaStreamSource(de),Ke.connect(je),ne=W.createAnalyser(),ne.fftSize=1024,Ke.connect(ne),ye=Date.now(),he=0,de.getAudioTracks()[0].addEventListener("ended",()=>{ge===de&&(o(),pa.cerrado(),
ma("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),ua(),m==="graba"&&!T&&va.corte(),m!=="lista"&&L())}),U=Date.now(),C=-99,$e!==c()&&(R=!1),await r(),!0}catch(de){let $e=de&&de.name;return ma($e==="\
NotAllowedError"||$e==="SecurityError"?b?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a l\
a dirección de la página, permite el micrófono y vuelve a intentar.":$e==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":$e==="NotReadableError"?"Otro programa está usando el micrófon\
o. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(g),ia=!1,ua()}}function o(){if(Ke){try{Ke.disconnect()}catch{}Ke=null}if(ge){let n=ge;
ge=null,n.getTracks().forEach(g=>g.stop())}}function L(){setTimeout(()=>{!ge&&m!=="lista"&&Ie().then(n=>{n||L()})},2500)}let $=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),i=[],y=0;async function k(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}pa.leer(n),n=n.filter(M=>M.kind==="audioinput"&&M.label);let g=n.
find(M=>M.deviceId==="default");i=n.filter(M=>M.deviceId&&!/^(default|communications)$/.test(M.deviceId)).map(M=>({id:M.deviceId,n:$(M.label),raro:Mr.test(M.label),equipo:!!g&&g.label.endsWith(M.label)})),i.sort((M,K)=>M.
raro-K.raro||K.equipo-M.equipo)}let N=()=>i.find(n=>n.id===ce)||(b?null:i[0])||null;async function r(){if(await k(),!i.length)return;let n=p("cual");n.textContent="";let g=(K,me)=>{let de=document.createElement("option");
de.value=K,de.textContent=me,n.appendChild(de)};b&&g("","El de este equipo"),i.forEach(K=>g(K.id,K.n+(K.equipo?" (el de este equipo)":K.raro?" · programa, no micrófono":"")));let M=ge&&!b&&i.find(K=>K.n===c());n.value=
(M||N()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{pa.antes(),clearTimeout(y),y=setTimeout(async()=>{await k(),await r(),pa.cambio()},
250)});let c=()=>ge?$(ge.getAudioTracks()[0].label):"",t=!1,s=(n,g)=>{Ze=n,t=!!g,ae=Date.now()+7e3,ma(n,"ojo")};async function f(){if(Je||b||m!=="lista")return;Je=!0;let n=c(),g=ce;Ee.add(n),ma(`«${n}» no da sonido. Pru\
ebo otro micrófono…`,"ojo");let M=new Set([n]);for(let{id:K,n:me}of i.slice())if(!(M.has(me)||!ge||m!=="lista")&&(M.add(me),ce=K,!!await Ie())){for(let de=0;de<14&&!he;de++)await new Promise($e=>setTimeout($e,100));if(he){
Je=!1,s(`«${n}» no da sonido, así que puse «${me}». Habla para probarlo.`),pa.abierto();return}Ee.add(me)}ge&&m==="lista"&&(ce=g,await Ie()),Je=!1,Te=!0}let w=0,C=-99,U=0,v=0,z=0,x=0,le=0,Q=()=>{xe.getFloatTimeDomainData(
Re);let n=0,g=0;for(let M of Re){n+=M*M;let K=Math.abs(M);K>g&&(g=K)}return g>.985&&(v=Date.now()),10*Math.log10(n/Re.length+1e-10)};function te(n){if(ge){ne.getFloatTimeDomainData(Re);for(let g of Re)if(g>1e-5||g<-1e-5){
!he&&S.microfono!==ce&&(S.microfono=ce,q()),he=n;return}}}setInterval(()=>{if(!W)return;let n=Date.now();m!=="lista"&&W.state!=="running"&&n-w>1200&&(w=n,pa.revisar(),W.resume().catch(()=>{}),ma("El sonido se detuvo. Lo \
estoy encendiendo otra vez…","mal"));let g=m==="graba",M=g&&va.enPausa();if(!ge){na.nivelar(!1),oa.son.nivelar(!1),ot.voz(!1),h.style.setProperty("--n",0),g&&!ia&&ma(M?"En pausa: no se está grabando nada.":"Se graba s\
in tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let K=Q();te(n);let me=n-Math.max(he,ye);g&&b&&!T&&!M&&!ia&&he&&me>2e3&&va.corte(),!he&&me>1500&&!Te&&!Je&&!b&&m==="lista"&&f(),C=Math.max(C-1.1,K),K>-52&&
(U=n),K>-38&&(z=n,R=!0);let de=!T&&n-z<900;de&&!I&&et.habla(),na.nivelar(de),oa.son.nivelar(de),ot.voz(!T&&K>-38),pa.vigilar(n),h.style.setProperty("--n",Math.max(0,Math.min(1,(K+58)/46)).toFixed(2));let $e=String(T&&m!==
"lista"&&n-z<700);h.dataset.habla!==$e&&(h.dataset.habla=$e);let aa=T&&m==="aire"&&ga<.01&&!na.cancion()&&!na.separador()&&!oa.son.suenan();aa||(le=n),!(za||ia||Je||n-x<700)&&(x=n,M?ma("En pausa: no se está grabando nada\
.","ojo"):T?ma(n<ae&&t?Ze:na.cancion()?"Micrófono cerrado: solo se oye la música.":oa.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":aa?"Micrófono cerrado y sin música: la radio está en silencio.":g?"Micróf\
ono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",n-le>4e3?"mal":"ojo"):me>2500&&!(b&&he)?ma(he?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apag\
ar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):n<ae&&(t||!R)?ma(Ze,"ojo"):n-U>3500?ma(m==="li\
sta"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):n-v<1800?ma("Muy fuerte: aléjate un poco o baja el vol\
umen del micrófono.","ojo"):C<-34?ma("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?ma("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):ma(m==="aire"?"Te es\
tán oyendo bien.":g?"Se está grabando bien.":va.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Z=p("fuego"),be=Z.getContext("2d"),Be=new Uint8Array(
128),Qe=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,ea=0,ka=0,ga=0,ja=p("nivel"),ya=new Float32Array(72);function xa(){let n=Z.clientWidth||260,g=Math.min(window.devicePixelRatio||1,2);ea=n,
Z.width=Z.height=Math.round(n*g),be.setTransform(g,0,0,g,0,0)}function Ba(n){if(requestAnimationFrame(Ba),document.hidden||n-ka<32)return;ka=n,(!ea||Z.clientWidth!==ea)&&xa();let g=ea/2,M=ea*.315,K=!!(W&&ge),me=m==="aire";
K&&Ce.getByteFrequencyData(Be),be.clearRect(0,0,ea,ea),be.lineCap="round";for(let de=0;de<72;de++){let $e=Math.abs((de+36)%72-36)/36,aa=K?Math.pow(Be[2+Math.floor($e*58)]/255,1.5):0,Sa=Qe?.05:.05+.035*Math.sin(n/700+de*.7);
ya[de]+=(Math.max(aa,Sa)-ya[de])*.38;let La=de/72*Math.PI*2+Math.PI/2,Da=3+ya[de]*ea*.15,ba=Math.cos(La),Ga=Math.sin(La);be.strokeStyle=T?"rgba(180,160,200,.35)":`hsla(${8+ya[de]*42},100%,${46+ya[de]*24}%,${K?.95:.4})`,be.
lineWidth=ea*.0135,be.beginPath(),be.moveTo(g+ba*M,g+Ga*M),be.lineTo(g+ba*(M+Da),g+Ga*(M+Da)),be.stroke()}if(W){ve.getFloatTimeDomainData(Re);let de=0;for(let $e=0;$e<512;$e++){let aa=Math.abs(Re[$e]);aa>de&&(de=aa)}ga=Math.
max(de,ga*.9),ja.style.transform=`scaleX(${Math.min(1,Math.pow(ga,.6)).toFixed(3)})`}if(me||m==="graba"&&!va.enPausa()){let de=.5+.5*Math.sin(n/420);be.strokeStyle=`rgba(${me?"255,70,20":"251,238,214"},${.25+de*.35})`,be.
lineWidth=2,be.beginPath(),be.arc(g,g,M-5,0,7),be.stroke()}}requestAnimationFrame(Ba);let za=null,da=null,Ca=n=>h.querySelectorAll("[data-grabarme]").forEach(g=>Ta(g,n));function Va(){if(za||m!=="lista")return;if(da){da.
pause(),da=null,ua();return}if(!ge||!window.MediaRecorder)return;let n=MediaRecorder.isTypeSupported(vt)?vt:"",g=new MediaRecorder(Ne.stream,n?{mimeType:n}:{}),M=[];za=g;let K=6,me=()=>{Ca(K?"Habla ahora… "+K:"Un momen\
to…"),ma("Grabando tu prueba. Solo la oyes tú.","bien"),K-- >0?setTimeout(me,1e3):g.stop()};g.ondataavailable=de=>{de.data.size&&M.push(de.data)},g.onstop=()=>{za=null;let de=URL.createObjectURL(new Blob(M,{type:g.mimeType})),
$e=new Audio(de);da=$e,pa.por($e),$e.onended=$e.onpause=()=>{URL.revokeObjectURL(de),da===$e&&(da=null),ua()},$e.play().catch(()=>{da=null,ua()}),ua()},g.start(),me()}let wa=()=>(location.protocol==="https:"?"wss://":"ws\
://")+location.host+"/webdj/"+e.shortcode+"/",Ra=(n,g)=>JSON.stringify({type:"hello",data:{mime:vt,user:n.u,password:n.p,audio:{channels:2,bitrate:g}}});function ta(n,g){let M=String(n&&n.reason||"");return/auth/i.test(M)?
{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(M)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(M)?{t:"Ya hay\
 alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:g?"La emisora cortó la conexión"+(M?" («"+M+"»)":"")+". Vuelve a intentar.":"No se pudo lle\
gar a la emisora. Revisa el internet y vuelve a intentar."}}let sa=()=>{let n=p("usuario").value.trim(),g=p("clave").value;return n&&g?{u:n,p:g}:null};function Ue(){let n=sa();if(!n)return dt("Escribe tu usuario y tu cla\
ve de locutor.","mal"),Promise.resolve(!1);let g=p("comprobar");return g.disabled=!0,g.textContent="Comprobando…",dt(""),new Promise(M=>{let K=!1,me=!1,de=0,$e=(Sa,La,Da)=>{me||(me=!0,clearTimeout(de),g.disabled=!1,g.textContent=
"Comprobar la clave",Le=Sa,dt(La,Da),Sa&&fa(n),ua(),M(Sa))},aa;try{aa=new WebSocket(wa(),"webcast")}catch{$e(!1,"No se pudo llegar a la emisora.","mal");return}de=setTimeout(()=>{try{aa.close()}catch{}$e(!1,"La emisora n\
o contesta. Vuelve a intentar.","mal")},9e3),aa.onopen=()=>{K=!0,aa.send(Ra(n,128)),setTimeout(()=>{aa.readyState===1&&($e(!0,"Clave correcta. No salió nada al aire.","bien"),aa.close(1e3))},Po)},aa.onclose=Sa=>{let La=ta(
Sa,K);$e(!1,La.t,"mal")}})}function fa(n){if(S.usuario=n.u,q(),Le=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avi\
vando el Fuego"})).catch(()=>{})}catch{}}async function Ha(){if(m==="graba")return va.terminar();if(m==="lista"&&va.para()==="grabar")return va.empezar();if(m!=="lista")return _e();if(_a(""),!window.MediaRecorder||!MediaRecorder.
isTypeSupported(vt))return _a(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en C\
hrome.");if(ze(),!p("titulo").value.trim())return _a("Ponle nombre a tu programa.","titulo");if(!sa())return _a("Falta tu clave de locutor.",p("usuario").value.trim()?"clave":"usuario");et.sostener();let n=g=>(et.soltar(),
_a(g));if(!ge){if(!await Ie())return n("Primero hay que abrir el micrófono.");pa.abierto()}if(da&&da.pause(),ke&&ke.live&&ke.live.is_live&&(await Xa(),ke&&ke.live&&ke.live.is_live))return n("Ahora mismo hay alguien al a\
ire. Si eras tú, espera medio minuto y vuelve a tocar.");$a(O),R||T?u():Pa()}function qa(){$a(!1),O&&ge&&(o(),pa.cerrado())}function Pa(n=u,g="Salir así"){let M=0,K=me=>()=>{clearInterval(M),Na(),me()};rt("Di unas pala\
bras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",K(()=>_a("Elige otro micrófono y habla para probarlo.",
"cual"))],[g,K(n)]]),M=setInterval(()=>{p("hoja").hidden?clearInterval(M):R&&K(n)()},150)}let Za=0;function u(){let n=T?5:3;m="conectando",na.cerrar(),Fa("mic"),ua(),window.scrollTo(0,0);let g=()=>rt("Sales al aire en",`\
<p class="cb-cuenta" id="cb-cuenta">${n+1}</p><p>${T?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(T?[["Abrir \
mi micrófono",()=>{O=!1,$a(!1),g()}]]:[]).concat([["Todavía no",()=>{clearTimeout(Za),et.soltar(),m="lista",qa(),Na(),ua()}]]));g();let M=()=>{let K=p("cuenta");if(K&&(K.textContent=n),n-- >0){Za=setTimeout(M,1e3);return}
wt=p("mic"),Na(),De=sa(),G=0,J=0,Se=0,Oe=0,oe=!1,E()};M()}function E(){clearTimeout(Pe),Pe=0;let n=Number(S.kbps)||128,g={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};ee=g,ua();try{g.ws=new WebSocket(wa(),"webcast")}catch{
return re(g,null)}let M=setTimeout(()=>{if(!g.abierto){try{g.ws.close()}catch{}re(g,null)}},12e3);g.ws.onopen=()=>{if(clearTimeout(M),g.abierto=!0,ee!==g){g.ws.close(1e3);return}g.ws.send(Ra(De,n)),g.rec=new MediaRecorder(
Ne.stream,{mimeType:vt,audioBitsPerSecond:n*1e3}),g.rec.ondataavailable=K=>{K.data.size&&g.ws.readyState===1&&g.ws.send(K.data)},g.rec.start(1e3),setTimeout(()=>{ee===g&&g.ws.readyState===1&&_(g)},Po)},g.ws.onclose=K=>{clearTimeout(
M),re(g,K)}}function _(n){n.seguro=!0;let g=m==="volviendo";if(m="aire",Se=0,G||(G=Date.now()),fa(De),dt(""),pe(),!g){Ja(),Ge(),S.emisiones=[{en:Date.now(),t:S.titulo,h:S.habla}].concat(S.emisiones||[]).slice(0,80),q();try{
history.pushState({afCabina:1},"")}catch{}}Ft(),na.alDia(),ua(),setTimeout(Xa,4e3),oa.son.alistarFondo()}function re(n,g){if(n.fin)return;if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(ee!==n||(ee=
null,Y))return;let M=ta(g,n.abierto);if(!G||M.clave){We(!!G?M.t:""),M.clave&&(Le=!1,dt(M.t,"mal")),_a(M.t,M.clave?"clave":"");return}if(I&&(I.cayo=!0),m="volviendo",oe=!1,Se||(Se=Date.now(),J=0),Date.now()-Se>Sr&&!I){We(
"Se perdió la conexión y no se pudo volver.");return}Pe=setTimeout(E,Do[Math.min(J++,Do.length-1)]),ua()}window.addEventListener("online",()=>{m==="volviendo"&&!ee&&!Y&&(clearTimeout(Pe),E())});function Ae(){clearTimeout(
Pe),Pe=0;let n=ee;if(ee=null,Y=!0,Se=0,m="volviendo",oe=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}ua()}function fe(){Y=!1,J=0,$a(!0),E()}function _e(){if(m==="c\
onectando"){We("");return}rt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Na],["Sí, terminar",()=>{Na(),Fe(B,0,.25),setTimeout(()=>{We("fin"),Fe(B,1)},900)},"fuerte"]])}
function We(n){clearTimeout(Pe),clearTimeout(Za),Pe=0;let g=G?(Date.now()-G)/1e3:0,M=ee;if(ee=null,De=null,g&&S.emisiones&&S.emisiones[0]&&(S.emisiones[0].fin=Date.now(),q()),M){if(M.fin=!0,M.rec&&M.rec.state!=="inactive")
try{M.rec.stop()}catch{}try{M.ws.close(1e3)}catch{}}Y=!1,et.soltar(),m="lista",G=0,g&&(O=!1),qa(),g&&(na.callar(),oa.acabo()),Ve&&(Ve.release().catch(()=>{}),Ve=null);let K=qt();try{history.state&&history.state.afCabina&&
history.back()}catch{}ua(),Xa(),g&&K.then(me=>{se=me,rt(n==="fin"?"Programa terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${g>15?" Lo que salió al aire\
 queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${_o(g)}</dd>${Oe?`<dt>Máximo de oyentes</dt><dd>${Oe}</dd>`:""}${me?`<dt>Tu copia</dt><dd>${Ar(me.peso)}</dd>`:""}</dl>`,(me?[["Descar\
gar la copia",()=>{let de=document.createElement("a");de.href=me.url,de.download=me.nombre,document.body.appendChild(de),de.click(),de.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Na(),ut.abrir()}],["Listo",
Na,"fuerte"]]))})}let ra=null,ha="",Ma=0,Ea=n=>{ha=n.title+"|"+n.artist,Ma=0,ee&&ee.ws&&ee.ws.readyState===1&&ee.ws.send(JSON.stringify({type:"metadata",data:n}))};function pe(){let n=p("titulo").value.trim(),g=p("habla").
value.trim();S.titulo=n,S.habla=g,q(),ra={title:n||"En vivo",artist:g||e.station},Ea(ra)}function we(){if(m!=="aire"||!ra)return;let n=S.anuncia!==!1&&T&&na.cancion(),g=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:ra;
g.title+"|"+g.artist===ha?Ma=0:Ma?Date.now()-Ma>1400&&Ea(g):Ma=Date.now()}function Ge(){let n=p("titulo").value.trim(),g=p("habla").value.trim();n&&(S.recientes=[{t:n,h:g}].concat((S.recientes||[]).filter(M=>M.t!==n)).slice(
0,5),q(),Aa())}function Aa(){let n=p("recientes"),g=(S.recientes||[]).filter(M=>M.t!==p("titulo").value.trim());n.textContent="",n.hidden=!g.length||m!=="lista",g.forEach(M=>{let K=document.createElement("button");K.type=
"button",K.textContent=M.t,K.onclick=()=>{p("titulo").value=M.t,p("habla").value=M.h||"",S.titulo=M.t,S.habla=M.h||"",q(),Aa()},n.appendChild(K)})}let nt=null;function Ja(){if(S.copia)try{let n=new MediaRecorder(Ne.stream,
{mimeType:vt,audioBitsPerSecond:128e3}),g=[];n.ondataavailable=M=>{M.data.size&&g.push(M.data)},n.start(5e3),nt={r:n,partes:g,t:p("titulo").value.trim(),d:new Date}}catch{nt=null}}function qt(){let n=nt;return nt=null,n?
(se&&(URL.revokeObjectURL(se.url),se=null),new Promise(g=>{let M=()=>{let K=new Blob(n.partes,{type:"audio/webm"}),me=n.d,de=$e=>String($e).padStart(2,"0");g(K.size?{url:URL.createObjectURL(K),peso:K.size,nombre:(n.t||"P\
rograma").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+me.getFullYear()+"-"+de(me.getMonth()+1)+"-"+de(me.getDate())+" "+de(me.getHours())+"."+de(me.getMinutes())+".webm"}:null)};if(n.r.state==="inactive")M();else{n.r.onstop=
M;try{n.r.stop()}catch{M()}}})):Promise.resolve(null)}let ct=0,Ka=0;function Xa(){return clearTimeout(ct),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{ke=n,Ka=
Date.now();let g=n.listeners&&n.listeners.current||0,M=!!(n.live&&n.live.is_live);m==="aire"&&(Oe=Math.max(Oe,g),M&&(oe=!0)),p("oyentes").innerHTML=Ye.gente+" "+g+(g===1?" oyente":" oyentes"),p("oyentes").hidden=!1,zt()}).
catch(()=>{ke=null,zt()}).then(()=>{ct=setTimeout(Xa,m==="aire"&&!oe?4e3:12e3)})}function zt(){let n=ke&&ke.now_playing&&ke.now_playing.song,g=p("suena");if(m==="graba")g.textContent="La radio sigue con lo suyo: esto no \
sale al aire.";else if(m==="aire")g.textContent=oe?b?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(m===
"volviendo")g.textContent=Y?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")g.textContent="Entrando a la emisora…";else if(!ke)g.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(ke.live&&ke.live.is_live)g.textContent="Ahora mismo hay alguien al aire: "+(j(n&&n.title)||"programa en v\
ivo");else{let M=Math.round((ke.now_playing&&ke.now_playing.remaining||0)-(Date.now()-Ka)/1e3);Ta(g,"En la radio suena "+(j(n&&n.title)||"la programación")+(M>0?" · le quedan "+Math.floor(M/60)+":"+String(M%60).padStart(
2,"0"):""))}}async function Ft(){try{navigator.wakeLock&&m!=="lista"&&!Ve&&(Ve=await navigator.wakeLock.request("screen"),Ve.addEventListener("release",()=>{Ve=null}))}catch{}}document.addEventListener("visibilitychange",
()=>{if(m==="graba"&&va[document.hidden?"sale":"vuelve"](),document.hidden){(m==="aire"||m==="volviendo")&&W&&(I={en:Date.now(),reloj:W.currentTime,cayo:!1},et.sale());return}let n=I;I=null,Ft(),W&&W.state!=="running"&&W.
resume().catch(()=>{}),m==="lista"?Xa():n&&Uo(n)});let Bo=n=>n<60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function Uo(n){let g=(Date.now()-n.en)/1e3,M=et.vuelve()||{canciones:[],nada:0},K=g-
(W.currentTime-n.reloj),me=M.canciones,de="la radio siguió con su programación.";if(ge&&!T&&setTimeout(()=>{m!=="lista"&&ge&&!document.hidden&&Date.now()-he>1200&&Ie(!0)},1300),M.cedida){yt("Volviste al aire"+(oa.son.fondo()?
" con un fondo suave":"")+". Mientras no estabas, "+de+" Abre tu micrófono para hablar.",!0);return}if(n.cayo){yt((m==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+
de,!0);return}if(K>7){yt("Sigues al aire. Tu teléfono detuvo la Cabina "+Bo(K)+" y en ese rato "+de,!0);return}g<3||!b&&!me.length&&!M.fondo&&!n.cerro||yt("Sigues al aire. "+(me.length?"Mientras no estabas siguió tu mús\
ica: «"+me[me.length-1]+"».":M.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(T?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",n=>{(m==="aire"||
m==="volviendo"||m==="graba"||va.subiendo())&&(n.preventDefault(),n.returnValue="")}),window.addEventListener("popstate",()=>{if(!(na.atras()||kn.atras())&&(m==="aire"||m==="volviendo")){try{history.pushState({afCabina:1},
"")}catch{}_e()}});let kn=yo(),$t=n=>document.documentElement.classList.toggle("cb-tapado",n||!p("hoja").hidden||na.abierta()||va.abierta()||ut.abierta()),na=Kn({$:p,I:Ye,CFG:e,O:S,recordar:q,motor:ze,limpiarTitulo:j,movil:b,
tapar:$t,ver:n=>Fa(n),alAire:()=>m!=="lista",hablaLuego:()=>H&&Jt(),sinFonos:()=>m!=="lista"&&!!ge&&!T&&!pa.oye(),sinMusica:()=>Qo(),empieza:()=>oa.son.pararFondo()}),Cn=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},
pa=po({$:p,O:S,recordar:q,motor:ze,suave:Fe,hoja:rt,cerrarHoja:Na,abrirMic:Ie,avisar:n=>s(n,!0),pintar:()=>ua(),yo:()=>({fase:m,mudo:T,flujo:ge,crudo:ne,senal:he,mics:i,ocupado:!!za||ia||Je})}),oa=co({$:p,O:S,recordar:q,
motor:ze,movil:b,mesa:()=>na,pintar:()=>ua(),yo:()=>({aire:m!=="lista",graba:m==="graba",abierto:!!ge,oye:pa.oye()})}),et=mo({movil:b,foto:e.logo,mirar:()=>te(Date.now()),mesa:()=>na,son:()=>oa.son,sinPrueba:()=>oa.dejarPrueba(),
ceder:Ae,retomar:fe,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:T,voz:!!ge&&!T&&W.state==="running"&&Date.now()-he<(document.hidden?400:700),suena:!!na.cancion()||!!na.separador()||oa.son.suenan()>0,cancion:na.cancion()})}),
Vo=window.AF_WEB||e.webOrigin,ot=go({$:p,web:Vo,ver:n=>Fa(n),seVe:n=>(window.innerWidth<900?h.dataset.vista:n==="guion"?h.dataset.centro:h.dataset.derecha)===n,sinLeer:Ho,pantalla:n=>{h.dataset.pantalla=String(n),Dt()},yo:()=>{
let n=na.cancion(),g=na.queda();return{alAire:m==="aire"||m==="volviendo",desde:G||null,microfono:ge?T?"cerrado":"abierto":"apagado",cancion:n?n.t:null,quedan:n&&g?Math.round(g):null}}});function Ho(n){Gt=n,h.querySelectorAll(
".cb-cuantos").forEach(g=>{g.hidden=!n,Ta(g,n>99?"99+":String(n))}),p("ver-mens").setAttribute("aria-label",n?"Mensajes, "+n+" sin leer":"Mensajes"),qn()}let Gt=0,Ln={$:p,I:Ye,CFG:e,O:S,recordar:q,motor:ze,movil:b,limpiarTitulo:j,
hoja:rt,cerrarHoja:Na,tapar:$t,atras:kn,faltar:n=>_a(n),contarle:(n,g)=>yt(n,!!g),pintar:()=>ua(),mesa:()=>na,efectos:()=>oa,audifonos:pa,casa:()=>P},ut=Fn(Object.assign({grabadora:()=>va,zona:()=>ke&&ke.station&&ke.station.
timezone||"America/Chicago",aire:()=>m!=="lista"&&m!=="graba",grabar:()=>{Fa("mic"),va.elegir("grabar"),window.scrollTo(0,0)}},Ln)),va=zo(Object.assign({programas:()=>ut,abrirMic:n=>Ie(n),voz:n=>$a(n),habla:()=>{O=!1},despierta:()=>Ft(),
esperarVoz:n=>Pa(n,"Grabar así"),nodo:()=>ue,chorro:()=>Ne.stream,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:T,callado:O,flujo:ge,oida:R,conSenal:he}),fase:n=>{m=n,x=0,n==="graba"&&Fa("mic")},suelta:()=>{O=!1,qa(),Ve&&
(Ve.release().catch(()=>{}),Ve=null)}},Ln)),Ta=(n,g)=>{n.textContent!==g&&(n.textContent=g)};function ma(n,g){let M=p("dice");Ta(M,n),M.dataset.tono=g||""}function dt(n,g){let M=p("entrada-dice");M.hidden=!n,Ta(M,n),M.dataset.
tono=g||""}let Fo={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},jn={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},Qt="efectos";function Fa(n){n==="sonidos"?n=Qt:jn[n]===
"sonidos"&&(Qt=n);let g=jn[n]||n;n==="guion"||n==="musica"?gt("centro",n):(n==="mensajes"||g==="sonidos")&&gt("derecha",n==="mensajes"?n:"sonidos"),h.dataset.vista!==n&&(h.dataset.vista=n,h.querySelectorAll("[data-ver]").
forEach(M=>{M.dataset.ver===g?M.setAttribute("aria-current","page"):M.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),h.querySelectorAll(".cb-lados button").forEach(M=>M.setAttribute("aria-\
pressed",String(M.dataset.lado===Qt))),n==="separadores"&&na.precargar(),n==="efectos"&&(ze(),oa.son.preparar()),Wt()}function gt(n,g){h.dataset[n]=g,h.querySelectorAll("[data-"+n+"]").forEach(M=>{M!==h&&M.setAttribute("\
aria-pressed",String(M.dataset[n]===g))}),Wt()}let Wt=()=>{ot.mostrar(window.innerWidth<900?[h.dataset.vista]:[h.dataset.centro,h.dataset.derecha]),Dt()};function Dt(){let n=window.visualViewport,g=window.innerHeight,M=window.
innerWidth<900&&!!n&&n.scale<1.1&&g-n.height>130&&["guion","mensajes"].includes(h.dataset.vista);h.dataset.teclado=String(M);let K=M?n.offsetTop:h.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,me=M?
g-n.offsetTop-n.height:g-h.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;h.style.setProperty("--arriba",Math.round(h.dataset.pantalla==="true"&&!M?0:K)+"px"),h.style.setProperty("--abajo",Math.round(Math.
max(0,me))+"px")}function _a(n,g){let M=p("falta");if(M.hidden=!n,M.dataset.bien="false",Ta(M,n),g){Fa(Fo[g]);let K=p(g);K.scrollIntoView({block:"center",behavior:Qe?"auto":"smooth"}),setTimeout(()=>K.focus({preventScroll:!0}),
Qe?0:350)}}let xn=0;function yt(n,g){_a(n),p("falta").dataset.bien=String(g),clearTimeout(xn),xn=setTimeout(()=>{p("falta").textContent===n&&_a("")},g?8e3:25e3)}let wt=null;function rt(n,g,M){p("hoja").hidden&&(wt=document.
activeElement),p("hoja-t").textContent=n,p("hoja-c").innerHTML=g;let K=p("hoja-b");K.textContent="",(M||[["Entendido",Na,"fuerte"]]).forEach(([me,de,$e])=>{let aa=document.createElement("button");aa.type="button",aa.textContent=
me,aa.className=$e==="fuerte"?"cb-fuerte":"cb-suave",aa.onclick=de,K.appendChild(aa)}),p("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),K.lastChild.focus({preventScroll:!0})}function Na(){p("hoja").
hidden=!0,$t(!1),wt&&wt.focus&&wt.focus({preventScroll:!0})}function ua(){let n=m==="aire",g=n||m==="volviendo",M=m==="graba",K=M&&va.enPausa(),me=va.para()==="grabar";h.dataset.fase=m,h.dataset.pausa=String(K),p("para").
hidden=m!=="lista",h.dataset.mic=ge?T?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",g),Ta(p("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",
graba:K?"En pausa":"Grabando"}[m]),p("reloj").hidden=!g&&!M;let de=p("mic");de.querySelector(".cb-i").innerHTML=(ge?T:O)?Ye.micno:Ye.mic;let $e=ia?"Abriendo…":ge?g||M?T?"Hablar":"Silenciar":"Cerrar":O||M?"Abrir micrófo\
no":"Probar micrófono";Ta(de.querySelector("b"),$e),p("prueba").hidden=!ge||m!=="lista"||me,p("listos").hidden=m!=="lista"||me,Ta(p("m-donde"),g?"Sale al aire":M?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),
p("m-donde").classList.toggle("cb-sale",g||M),za||Ca(da?"Parar la prueba":"Grabar 6 segundos y oírme");let aa=p("aire");aa.classList.toggle("cb-fin",m!=="lista"),Ta(aa.querySelector("b"),m==="lista"?me?"Empezar a grabar":
"Salir al aire":m==="conectando"?"Cancelar":"Terminar"),Ta(aa.querySelector("small"),m==="lista"?me?"No sale al aire":"Te escucharán en toda la radio":m==="conectando"?"Todavía no te oyen":M?"Para oírla y guardarla":"\
La radio sigue con su programación"),p("cambiar").hidden=!n,p("p-entrada").hidden=g,p("entrada-bien").hidden=!Le,["kbps","copia"].forEach(Da=>{p(Da).disabled=g}),h.querySelectorAll("[data-modo]").forEach(Da=>Da.setAttribute(
"aria-pressed",String(Da.dataset.modo===S.modo))),Aa(),zt(),pa.pintar(),oa.pintar(),Et(),qn();let Sa=p("titulo").value.trim(),La=p("habla").value.trim();Ta(p("a-prog"),Sa?[Sa,La].filter(Boolean).join(" · "):"Nombre, qui\
én habla y tu clave"),ot.estado()}let qn=()=>{let n=(Gt?"("+Gt+") ":"")+(m==="aire"||m==="volviendo"?"● AL AIRE · Cabina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==n&&
(document.title=n)};function Et(){let n=Go(),g=n!=null&&n<=10;if(g){if(V||(V=Date.now(),Cn([60,80,60])),n<=3.6&&Wo(n),ie&&Date.now()>=ie){zn();return}}else V&&(V=0,Dn());h.querySelectorAll("[data-abre]").forEach(ba=>{ba.
hidden=!g,g&&Ta(ba.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});let M=m==="graba",K=m==="aire"||m==="volviendo"||M,me=na.queda(),de=T&&(me>0||!!na.cancion());h.querySelectorAll("[data-llave]").forEach(
ba=>{ba.hidden=!K;let Ga=String(T);ba.dataset.cerrado!==Ga&&(ba.dataset.cerrado=Ga,ba.firstChild.innerHTML=T?Ye.micno:Ye.mic),Ta(ba.querySelector("b"),T?"Micrófono cerrado":M?"Tu voz se graba":"Te oyen"),Ta(ba.querySelector(
"small"),T?"Toca para hablar":"Toca para silenciar tu voz")});let $e=p("alfin"),aa=p("voz-on"),Sa=oa.activa();if(aa.hidden=Sa==="natural"||Sa==="locutor",$e.hidden=!K||!T||g||!(de||H),$e.setAttribute("aria-pressed",String(
H)),Ta($e,(H?"Hablas al terminar":"Hablar al terminar")+(aa.hidden?" la canción":"")+(H&&me?" · "+Math.floor(me/60)+":"+String(Math.floor(me%60)).padStart(2,"0"):"")),!aa.hidden){let ba=oa.nombre(),Ga=/^voz/i.test(ba)?
ba:"Voz: "+ba;aa.dataset.t!==Ga&&(aa.dataset.t=Ga,aa.innerHTML=Ga+Ye.quitar,aa.setAttribute("aria-label",Ga+". Quitar el efecto"))}let La=p("son-on"),Da=oa.son.fondo();if(La.hidden=!Da&&!oa.son.largo(),!La.hidden){let ba=Da?
"Fondo: "+Da.n:"Parar sonidos";La.dataset.t!==ba&&(La.dataset.t=ba,La.innerHTML=ba+Ye.quitar,La.setAttribute("aria-label",Da?ba+". Quitar":ba))}p("chips").hidden=$e.hidden&&aa.hidden&&La.hidden,h.dataset.extra=String(Math.
min(2,(g?2:+!p("chips").hidden)+ +!p("mini").hidden))}setInterval(()=>{Et(),ot.estado();let n=new Date;if(Ta(p("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),
we(),m==="lista"&&(zt(),$o()),G||m==="graba"){let K=_o(G?(Date.now()-G)/1e3:va.dura());Ta(p("reloj"),K),Ta(p("vivito"),K),G||va.pintar()}let g=p("senal"),M=ee&&ee.ws?ee.ws.bufferedAmount:0;if(g.hidden=m!=="aire",m==="air\
e"){let K=M>S.kbps*125*4;Ta(g,K?"Internet lento: puede cortarse":"Conexión buena"),g.dataset.tono=K?"mal":"bien"}},500);function $o(){let n=!!p("clave").value;try{n=n||p("clave").matches(":-webkit-autofill")}catch{}let g={
mic:!!ge&&R||O,titulo:!!p("titulo").value.trim(),clave:Le||n&&!!p("usuario").value.trim()};h.querySelectorAll("[data-ir]").forEach(M=>{let K=String(g[M.dataset.ir]);M.dataset.si!==K&&(M.dataset.si=K,M.setAttribute("aria-\
label",M.textContent+(g[M.dataset.ir]?": listo":": falta")))})}function $a(n){H=!1,ie=V=0,Dn(),T=n,W&&Fe(Me,n?0:1,.012),x=0,na.alDia(),ua()}let Jt=()=>!document.hidden||pa.oye(),Go=()=>{if(!H||!T||!Jt())return null;if(ie)
return Math.max(0,(ie-Date.now())/1e3);let n=na.queda();return n>0?n:null};function zn(){$a(!1),s(m==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),Cn([220])}function Qo(){
if(H){if(!Jt()){H=!1,I&&(I.cerro=!0),Et();return}V&&Date.now()-V>3500?zn():(ie=Date.now()+5e3,V=V||Date.now(),Et())}}function Dn(){if(F){try{F.disconnect()}catch{}F=null}}function Wo(n){F||!P||!pa.oye()||(F=W.createGain(),
F.gain.value=.14,F.connect(P),[3,2,1].forEach(g=>{let M=W.currentTime+n-g;if(M<W.currentTime)return;let K=W.createOscillator(),me=W.createGain();K.frequency.value=g>1?880:1320,me.gain.setValueAtTime(0,M),me.gain.linearRampToValueAtTime(
1,M+.01),me.gain.exponentialRampToValueAtTime(.001,M+.16),K.connect(me),me.connect(F),K.start(M),K.stop(M+.18)}))}h.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>$a(!1)}),h.querySelectorAll("[data-abre-no]").
forEach(n=>{n.onclick=()=>{$a(!0),s("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Xt=()=>{ge?$a(!T):p("mic").click()};if(h.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=Xt}),p("alfin").onclick=
()=>{H=!H,na.alDia(),Et()},p("voz-on").onclick=()=>oa.quitar(),p("son-on").onclick=()=>{oa.son.largo()&&!oa.son.fondo()?oa.son.pararTodo():oa.son.pararFondo()},p("e-probar").onclick=()=>Va(),p("mic").onclick=async()=>{if(!ge){
await Ie()&&(O=!1,m==="graba"&&$a(!1),ua(),ma("Habla para probar: el fuego se mueve con tu voz.","bien"),pa.abierto());return}if(m==="lista"){o(),pa.cerrado(),O=!0,ma("Micrófono cerrado: si sales así, no te oyen."),ua();
return}Xt()},p("aire").onclick=Ha,p("grabarme").onclick=Va,p("entrada").addEventListener("submit",n=>{n.preventDefault(),Ue()}),p("ver").onclick=n=>{let g=p("clave"),M=g.type==="password";g.type=M?"text":"password",n.currentTarget.
setAttribute("aria-pressed",String(M)),n.currentTarget.setAttribute("aria-label",M?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(n=>p(n).addEventListener("input",()=>{Le=!1,p("entrada-bien").hidden=
!0,dt(n==="usuario"&&/@/.test(p("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),_a("")})),p("titulo").addEventListener("input",()=>{S.titulo=p("titulo").value,q(),_a(""),Aa()}),p("h\
abla").addEventListener("input",()=>{S.habla=p("habla").value,q()}),p("cambiar").onclick=()=>{pe(),Ge(),S.emisiones&&S.emisiones[0]&&(Object.assign(S.emisiones[0],{t:S.titulo,h:S.habla}),q());let n=p("cambiar");n.textContent=
"Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},p("cual").onchange=n=>{ce=n.target.value,ae=0,Te=Ee.has(n.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,
"")),ge&&Ie()},h.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=()=>{S.modo=n.dataset.modo,q(),Xe(),ua(),ge&&Ie()}}),p("vol").oninput=n=>{S.vol=Number(n.target.value),q(),W&&Fe(je,S.vol/100)},p("kbps").onchange=n=>{
S.kbps=Number(n.target.value),q()},p("copia").onchange=n=>{S.copia=n.target.checked,q()},p("anuncia").onchange=n=>{S.anuncia=n.target.checked,q()},h.querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Fa(n.dataset.ver)}),
h.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Fa(n.dataset.lado)}),["centro","derecha"].forEach(n=>h.querySelectorAll(".cb-pest [data-"+n+"]").forEach(g=>{g.onclick=()=>gt(n,g.dataset[n])})),h.querySelector(
".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&h.dataset.vista==="programa"&&(n.preventDefault(),Fa("mic"))}),window.ResizeObserver){let n=new ResizeObserver(Dt);n.observe(h.querySelector(".cb-barra")),
n.observe(h.querySelector(".cb-alto"))}window.addEventListener("resize",Wt),window.visualViewport&&["resize","scroll"].forEach(n=>window.visualViewport.addEventListener(n,Dt)),h.querySelectorAll("[data-ir]").forEach(n=>{
n.onclick=()=>{n.dataset.ir==="mic"?(Fa("mic"),ge||p("mic").click()):_a("",n.dataset.ir)}}),h.addEventListener("click",n=>{let g=n.target.closest("[data-hoja]");if(g){let[M,K]=Cr(e)[g.dataset.hoja];rt(M,K)}else n.target.
id==="cb-hoja"&&m!=="conectando"&&Na()}),document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!p("hoja").hidden&&m!=="conectando"){Na();return}if(p("hoja").hidden&&(va.tecla(n)||ut.tecla(n))||va.abierta()||ut.abierta())
return;let g=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",M=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!g&&p("hoja").hidden;if((n.key==="m"||n.key==="M")&&M&&!n.repeat&&
ge&&m!=="lista"){Xt();return}if((n.key==="p"||n.key==="P")&&M&&!n.repeat&&m==="graba"){va.alternar();return}if((n.key==="e"||n.key==="E")&&M&&ge){oa.tecla(!0);return}if(n.shiftKey&&M&&!n.repeat&&!na.abierta()&&/^Digit[1-9]$/.
test(n.code)){n.preventDefault(),oa.son.favorito(Number(n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&p("hoja").hidden&&(na.abierta()||!g)&&na.tecla(n)||na.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&
!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&p("hoja").hidden&&pa.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&oa.tecla(!1)}),window.addEventListener(
"blur",()=>oa.tecla(!1)),r(),p("titulo").value=S.titulo||"",p("habla").value=S.habla||"",p("vol").value=S.vol,p("kbps").value=String(S.kbps),p("copia").checked=S.copia!==!1,p("anuncia").checked=S.anuncia!==!1,S.usuario&&
(p("usuario").value=S.usuario,p("usuario").autocomplete="username",p("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&
ma("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo"),gt("centro","musica"),gt("derecha","sonidos"),ua(),Xa(),setTimeout(()=>ot.abrir("mensajes"),1200),window.__afCabina={fase:()=>m,mudo:()=>T,
confirmada:()=>oe,nivel:()=>C,sale:()=>ga,mesa:()=>na._(),efectos:()=>oa._(),parar:()=>oa.son.pararTodo(.1),audifonos:()=>pa._(),ausencia:()=>et._(),marcos:()=>ot._(),grabadora:()=>va._(),programas:()=>ut._(),opciones:()=>Object.
assign({},S)}}var Mn="af:escribenos",An="af:escribenos:mas";var No=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Lr="Escribe tu respuesta",jr={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},Oo='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',xr='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',qr='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',zr='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',Dr=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${zr}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${No.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${Oo}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${qr}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function Io(e){let a=document.documentElement,l={},j=R=>{try{return localStorage.getItem(R)||l[R]||""}catch{return l[R]||""}},b=(R,ne)=>{l[R]=ne;try{ne?localStorage.setItem(R,ne):localStorage.removeItem(R)}catch{}},
D=j(Mn),A={};try{A=JSON.parse(j(An)||"{}")||{}}catch{}let d=R=>{Object.assign(A,R),b(An,JSON.stringify(A))},h=null,p=!1,S="saludo",q={},m=new Map,Y=0,O=new Set,H=0,ie=!1,V=!1,F=600,P=!0,I={},T=!1,G=null,J=R=>h.querySelector(
R),Se=()=>window.innerWidth<760;function Pe(R,ne,ce){let ye=new AbortController,he=setTimeout(()=>ye.abort(),15e3),Je={};return D&&(Je["X-Conversacion"]=D),ne&&(Je["Content-Type"]="application/json"),fetch(e.api+(ce||""),
{method:R,mode:"cors",credentials:"omit",cache:"no-store",headers:Je,body:ne?JSON.stringify(ne):void 0,signal:ye.signal}).then(Te=>(Te.status===204?Promise.resolve({}):Te.json().catch(()=>({}))).then(Ze=>{if(!Te.ok){let ae=new Error(
Ze.message||"No se pudo. Prueba otra vez en un momento.");throw ae.suyo=!0,ae}return Ze})).finally(()=>clearTimeout(he))}let Oe=()=>{let R=0;return m.forEach(ne=>{R=Math.max(R,ne.id)}),R},oe=()=>{let R=0;return m.forEach(
ne=>{!ne.mio&&ne.id>(A.visto||0)&&R++}),R};function ee(R,ne){ne&&(m=new Map);let ce=oe();if((R.mensajes||[]).forEach(ye=>m.set(ye.id,ye)),Y=R.vistoHasta||0,O=new Set(R.atendidos||[]),R.maximo&&(F=R.maximo),P=R.abierto!==
!1,h){J(".af-c-saludo").textContent=R.saludo||"";let ye=J(".af-c-preg"),he=ye.hidden?"":ye.querySelector("span").textContent;ye.hidden=!R.pregunta||!P,ye.querySelector("span").textContent=R.pregunta||"",!R.pregunta&&S===
"opinion"&&je("saludo"),R.pregunta&&R.pregunta!==he&&p&&W(),!A.nombre&&R.nombre&&d({nombre:R.nombre,lugar:R.lugar||""}),B()}oe()>ce&&!p&&e.aviso("Te contestaron en la radio"),ue()}function De(R){if(clearTimeout(H),ie||document.
hidden)return Le();ie=!0;let ne=Oe();Pe("GET",null,!R&&ne?"?desde="+ne:"").then(ce=>{ee(ce,R),p&&Ve("")},ce=>{p&&R&&!m.size&&Ve(navigator.onLine===!1?"Este equipo está sin internet.":ce.suyo?ce.message:"No se pudo abrir\
 la conversación. Seguimos intentando.")}).then(()=>{ie=!1,Le()})}function Le(){if(clearTimeout(H),document.hidden)return;let R=p?6e3:D&&Date.now()-(A.escribio||0)<108e5?3e4:0;R&&(H=setTimeout(De,R))}let ke=R=>{let ne=new Date(
R),ce=ne.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return ne.toDateString()===new Date().toDateString()?ce:ne.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+ce},Ve=R=>{let ne=J(".af-c-\
mal");ne.hidden=!R,ne.textContent=R||""},se=()=>{let R=J(".af-c-lista");return R.scrollHeight-R.scrollTop-R.clientHeight<60},W=()=>{let R=J(".af-c-lista");R.scrollTop=R.scrollHeight};function B(){let R=se(),ne=J(".af-c-m\
ens"),ce=[...m.values()].sort((he,Je)=>he.id-Je.id),ye=JSON.stringify([ce.map(he=>he.id),Y,[...O],I]);if(J(".af-c-fuera").hidden=!ce.length,J(".af-c-pie").hidden=!P,ne.dataset.huella!==ye){ne.dataset.huella=ye,ne.textContent=
"";for(let he of ce){let Je=document.createElement("div"),Te=document.createElement("p"),Ze=document.createElement("small");if(Je.className="af-c-m "+(he.mio?"mio":"suyo"),Te.textContent=he.texto,Ze.textContent=he.mio?[jr[he.
tipo]||"",ke(he.cuando),O.has(he.id)?"Atendido":he.id<=Y?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+ke(he.cuando),Je.append(Te,Ze),ne.append(Je),I[he.id]){let ae=document.createElement("p");ae.className=
"af-c-urge",/988/.test(I[he.id])?ae.innerHTML=Oo:ae.textContent=I[he.id],ne.append(ae)}}R&&W()}}function ue(){let R=document.getElementById("af-escribe"),ne=p?0:oe();if(!R)return;R.classList.toggle("af-nuevo",!!ne);let ce=R.
querySelector("small"),ye=ne?"Te contestaron. Toca para leer":"Saluda o pide oración";ce.textContent!==ye&&(ce.textContent=ye)}function Ne(){let R=document.getElementById("af-envivo"),ne=a.classList.contains("af-envivo")&&
R&&!R.hidden?[R.querySelector("b"),R.querySelector("span")].map(he=>he?he.textContent.trim():"").filter(Boolean).join(" · "):"",ce=ne?"En vivo: "+ne:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",ye=document.
getElementById("af-c-sub");ye.textContent!==ce&&(ye.textContent=ce),h.classList.toggle("af-c-suena",e.sonando())}function je(R){S=R,h.querySelectorAll("[data-tipo]").forEach(ce=>ce.setAttribute("aria-pressed",String(ce.dataset.
tipo===R)));let ne=No.find(ce=>ce[0]===R);J("textarea").placeholder=ne?ne[2]:Lr,J(".af-c-pie > .af-c-urge").hidden=R!=="oracion",J("select").value=q[R]||(R==="oracion"?"no":"nombre"),J(".af-c-preg").classList.toggle("on",
R==="opinion"),se()&&requestAnimationFrame(W)}function He(){let R=A.sabe&&!T;J(".af-c-quien").hidden=!!R,J(".af-c-soy").hidden=!R,J(".af-c-soy span").textContent=[A.nombre,A.lugar].filter(Boolean).join(" · ")||"Escribes\
 sin nombre",J(".af-c-soy button").textContent=A.nombre?"Cambiar":"Poner mi nombre",J("[name=nombre]").value=A.nombre||"",J("[name=lugar]").value=A.lugar||""}function qe(){let R=J("textarea");R.style.height="auto",R.style.
height=Math.min(R.scrollHeight,132)+"px";let ne=R.value.length,ce=J(".af-c-van");ce.hidden=ne<F-100,ce.textContent=ne>F?"Te pasaste por "+(ne-F)+" letras.":"Te quedan "+(F-ne)+" letras.",ce.classList.toggle("mucho",ne>F)}
function X(){let R=window.visualViewport;if(!R||!p)return;let ne=Se()&&window.innerHeight-R.height>130&&R.scale<1.1;h.classList.toggle("af-c-teclado",ne),h.style.setProperty("--abajo",ne?Math.max(0,window.innerHeight-R.height-
R.offsetTop)+"px":"0px"),h.style.setProperty("--alto",ne?Math.round(R.height-6)+"px":""),ne&&W()}function Me(){let R=J("textarea"),ne=R.value.trim();if(V)return;if(!ne){Ve("Escribe algo primero."),R.focus();return}if(ne.
length>F)return;if(!D){let he=crypto.getRandomValues(new Uint8Array(32));D=btoa(String.fromCharCode(...he)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),b(Mn,D)}let ce=J("[name=nombre]").value.trim(),ye=J("[na\
me=lugar]").value.trim();V=!0,h.classList.add("af-c-manda"),Ve(""),Pe("POST",{texto:ne,tipo:S,nombre:ce,lugar:ye,lectura:J("select").value,web:J(".af-c-web").value}).then(he=>{he.mensaje&&(m.set(he.mensaje.id,Object.assign(
{mio:!0,tipo:S,texto:ne,cuando:new Date().toISOString()},he.mensaje)),he.ayuda&&(I[he.mensaje.id]=he.ayuda)),R.value="",d({escribio:Date.now(),nombre:ce,lugar:ye,sabe:!0}),T=!1,He(),qe(),S==="opinion"&&je("saludo"),B(),W()},
he=>Ve(he.suyo?he.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{V=!1,h.classList.remove("af-c-mand\
a"),Le()})}function xe(R){let ne=J(".af-c-fuera");if(R==="pide"){ne.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',
W();return}let ce=()=>{ne.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(R==="no")return ce();Pe("DELETE").then(()=>{D="",b(Mn,""),A={},b(An,""),m=new Map,I={},ce(),He(),B(),ue(),
e.aviso("Tu conversación se borró")},ye=>{ce(),Ve(ye.suyo?ye.message:"No se pudo borrar. Prueba otra vez.")})}function ve(){let R=document.createElement("div");R.innerHTML=Dr,h=R.firstElementChild,document.body.append(
h);let ne=document.createElement("div");ne.id="af-c-sombra",ne.onclick=ge,h.before(ne),h.addEventListener("click",ce=>{let ye=ce.target.closest("button");ye&&(ye.classList.contains("af-c-x")?ge():ye.classList.contains("a\
f-c-radio")?(e.tocar(),setTimeout(Ne,300)):ye.dataset.tipo?(je(ye.dataset.tipo),Se()||J("textarea").focus()):ye.dataset.borra?xe(ye.dataset.borra):ye.parentNode.classList.contains("af-c-preg")?(je("opinion"),J("textarea").
focus()):ye.parentNode.classList.contains("af-c-soy")&&(T=!0,He(),J("[name=nombre]").focus()))}),J("form").addEventListener("submit",ce=>{ce.preventDefault(),Me()}),J("textarea").addEventListener("input",()=>{qe(),Ve("")}),
J("textarea").addEventListener("keydown",ce=>{ce.key==="Enter"&&!ce.shiftKey&&!ce.isComposing&&!Se()&&(ce.preventDefault(),Me())}),J("select").addEventListener("change",()=>{q[S]=J("select").value}),h.addEventListener("k\
eydown",ce=>{ce.key==="Escape"&&(ce.stopPropagation(),ge())}),window.visualViewport&&["resize","scroll"].forEach(ce=>window.visualViewport.addEventListener(ce,X)),je("saludo"),He()}function Ce(){if(p)return;h||ve(),G=document.
activeElement,p=!0;let R=document.getElementById("af-toast");R&&R.classList.remove("show"),h.hidden=!1,a.classList.add("af-chat-abierto"),Ne(),B(),W(),ue(),X(),Se()?h.querySelector(".af-c-x").focus({preventScroll:!0}):J(
"textarea").focus(),Ke(),De(!0)}function ge(){p&&(Ke(),p=!1,h.hidden=!0,a.classList.remove("af-chat-abierto"),ue(),Le(),G&&G.focus&&G.focus({preventScroll:!0}))}function Ke(){let R=Oe();R>(A.visto||0)&&d({visto:R})}function ia(){
if(document.getElementById("af-escribe"))return;let R=document.querySelector(".public-page .radio-control-play-button");if(!R)return;let ne=document.createElement("button");ne.id="af-escribe",ne.type="button",ne.innerHTML=
xr+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',ne.onclick=Ce,R.after(ne),ue()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(
H);return}(p||D&&Date.now()-(A.escribio||0)<108e5)&&De()}),setInterval(()=>{p&&(Ne(),Ke())},1e3),D&&De(!0),{poner:ia,abrir:Ce,cerrar:ge,abierta:()=>p,ocupado:()=>p||!!(h&&J("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="35";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var r="";try{var c=location.ancestorOrigins;c&&c.length&&(r=c[0])}catch{}if(!r)try{r=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(r)?r:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(r){r.preventDefault(),window.__afInstallPrompt=
r;var c=document.getElementById("af-cta-install");c&&c.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),j=/[?&]afforce=1/.test(location.search),b=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);b&&document.documentElement.classList.add("af-account");var D="Vol\
vemos en un momento";b||(function(){var r=window.vueComponent;function c(t){return typeof t!="function"?t:function(s,f){try{f.locale="es_ES",f.localeShort="es",f.localeWithDashes="es-US";var w=f.componentProps&&f.componentProps.
player;w&&!w.offlineText&&(w.offlineText=D)}catch{}return t.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return r},set:function(t){r=c(t)}}),r&&(window.vueComponent=
r)}catch{}})();var A=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),d=A&&/[?&]original=1/.test(location.search),h=A&&!d,p=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),S=!b&&/^(embed|history|embed-requests)$/.test(p),q=!b&&/^(podcasts?|ondemand)(\/|$)/.test(p);if(S?document.documentElement.classList.add("af-widget"):q?document.documentElement.classList.add("af-segunda"):!b&&!A&&
document.documentElement.classList.add("af-radio"),p==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(h){document.documentElement.classList.add("af-cabina");var m=function(){var r=document.
getElementById("webdj");return r&&(r.id="webdj-original",r.hidden=!0),!!r};if(!m()){var Y=new MutationObserver(function(){m()&&Y.disconnect()});Y.observe(document.documentElement,{childList:!0,subtree:!0})}}var O=(function(){
try{return window.self!==window.top}catch{return!0}})();O&&document.documentElement.classList.add("af-embedded");var H=!O&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);H&&document.documentElement.classList.add("af-standalone");var ie=!1;if(O){window.addEventListener("message",function(r){if(!(r.source!==window.parent||r.origin!==e.webOrigin)){var c=r.data;c&&c.af==="web"&&c.tipo===
"hola"&&(ie=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function V(r){if(!ie)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:r},e.webOrigin),!0}catch{return!1}}
function F(r){try{window.open(r,"_blank","noopener")}catch{}}(function(){var r=document.querySelector('meta[name="theme-color"]');r||(r=document.createElement("meta"),r.name="theme-color",document.head.appendChild(r)),r.
content=e.themeColor,b||(document.title=A?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var P=(function(){var r,c,t,s,f=0,w=!1,C=0,U=0,v,z,x,le,Q,te=[],Z=0,be=.75,Be=.75,Qe=12,ea=new Float32Array(
Qe*3),ka=1e3/30,ga=!1,ja="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ya=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Qe+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Qe+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function xa(ta,sa){var Ue=c.createShader(ta);return c.shaderSource(Ue,sa),c.compileShader(Ue),c.getShaderParameter(Ue,c.COMPILE_STATUS)?Ue:(console.warn("[af13]",c.getShaderInfoLog(Ue)),null)}function Ba(){var ta=xa(c.
VERTEX_SHADER,ja),sa=xa(c.FRAGMENT_SHADER,ya);if(!ta||!sa||(t=c.createProgram(),c.attachShader(t,ta),c.attachShader(t,sa),c.linkProgram(t),!c.getProgramParameter(t,c.LINK_STATUS)))return!1;c.useProgram(t);var Ue=c.createBuffer();
c.bindBuffer(c.ARRAY_BUFFER,Ue),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),c.STATIC_DRAW);var fa=c.getAttribLocation(t,"p");return c.enableVertexAttribArray(fa),c.vertexAttribPointer(fa,2,c.FLOAT,
!1,0,0),v=c.getUniformLocation(t,"uTime"),z=c.getUniformLocation(t,"uTrail"),x=c.getUniformLocation(t,"uAspect"),le=c.getUniformLocation(t,"uBoost"),s=c.createTexture(),c.bindTexture(c.TEXTURE_2D,s),c.texImage2D(c.TEXTURE_2D,
0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,_n()),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MIN_FILTER,c.LINEAR),
c.texParameteri(c.TEXTURE_2D,c.TEXTURE_MAG_FILTER,c.LINEAR),c.uniform1i(c.getUniformLocation(t,"uMask"),0),c.enable(c.BLEND),c.blendFunc(c.SRC_ALPHA,c.ONE_MINUS_SRC_ALPHA),!0}function za(ta){if(Q=ta,r=document.createElement(
"canvas"),r.id="af-firetext-canvas",c=r.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!c||!Ba())return c=null,!1;ta.appendChild(r),da(),window.addEventListener("resize",da,{passive:!0}),r.addEventListener(
"webglcontextlost",function(Ue){Ue.preventDefault(),ga=!0,wa(),Q.classList.remove("af-arde")}),r.addEventListener("webglcontextrestored",function(){ga=!1,Ba()&&(da(),a?Ra():document.hidden||Va())});function sa(Ue,fa){var Ha=Q.
getBoundingClientRect(),qa=(Ue-Ha.left)/Ha.width,Pa=1-(fa-Ha.top)/Ha.height;qa<-.1||qa>1.1||Pa<-.1||Pa>1.1||(te.unshift({x:qa,y:Pa,s:1}),te.length>Qe&&(te.length=Qe),Z=performance.now())}return window.addEventListener("p\
ointermove",function(Ue){sa(Ue.clientX,Ue.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Ue){var fa=Ue.touches[0];fa&&sa(fa.clientX,fa.clientY)},{passive:!0}),!0}function da(){if(r){var ta=Math.min(
window.devicePixelRatio||1,l?3:2),sa=r.clientWidth||700,Ue=r.clientHeight||350;r.width=Math.round(sa*ta),r.height=Math.round(Ue*ta),c.viewport(0,0,r.width,r.height),x&&(c.useProgram(t),c.uniform1f(x,sa/Ue))}}function Ca(ta){
if(w&&(j?f=setTimeout(function(){Ca(performance.now())},50):f=requestAnimationFrame(Ca),!(!j&&ta-U<ka))){U=ta,C||(C=ta);var sa=(ta-C)/1e3;be+=(Be-be)*.06,ta-Z>2200&&(te.unshift({x:.5+.38*Math.sin(sa*.5),y:.62+.18*Math.sin(
sa*.33+1.7),s:.6}),te.length>Qe&&(te.length=Qe));for(var Ue=0;Ue<Qe;Ue++){var fa=te[Ue];fa?(fa.s*=.945,ea[Ue*3]=fa.x,ea[Ue*3+1]=fa.y,ea[Ue*3+2]=fa.s):ea[Ue*3+2]=0}c.uniform1f(v,sa),c.uniform1f(le,be),c.uniform3fv(z,ea),c.
drawArrays(c.TRIANGLE_STRIP,0,4),Q.classList.add("af-arde")}}function Va(){w||!c||ga||(w=!0,U=0,j?f=setTimeout(function(){Ca(performance.now())},30):f=requestAnimationFrame(Ca))}function wa(){j||(w=!1,f&&(cancelAnimationFrame(
f),clearTimeout(f)),f=0)}function Ra(){!c||ga||(c.uniform1f(v,6),c.uniform1f(le,.9),ea[0]=.5,ea[1]=.6,ea[2]=.9,c.uniform3fv(z,ea),c.drawArrays(c.TRIANGLE_STRIP,0,4),Q.classList.add("af-arde"))}return{mount:function(ta){ta.
setAttribute("role","img"),ta.setAttribute("aria-label","Avivando el Fuego"),ta.innerHTML=Yt("grande");var sa=!1;try{sa=za(ta)}catch{}sa&&(a?Ra():Va())},play:function(){a||Va()},pause:wa,setIntensity:function(ta){Be=.55+
Math.max(0,Math.min(1,ta))*.75}}})(),I=(function(){var r=28,c=[],t,s=0,f=!1,w=0;function C(v){t=document.createElement("div"),t.id="af-viz";for(var z=0;z<r;z++){var x=document.createElement("span");x.className="af-viz-ba\
r",t.appendChild(x),c.push(x)}v.appendChild(t)}function U(){if(f){var v=0;w+=.06;for(var z=0;z<r;z++){var x=.45+.4*Math.sin(w+z*.5)*Math.sin(w*.7+z);x=.15+Math.abs(x)*.85,c[z].style.transform="scaleY("+x.toFixed(3)+")",v+=
x}P.setIntensity(v/r||0),j?s=setTimeout(U,90):s=requestAnimationFrame(U)}}return{mount:function(v){C(v)},play:function(){f||(f=!0,U())},pause:function(){j||(f=!1,s&&(cancelAnimationFrame(s),clearTimeout(s)),s=0)}}})();function T(r){
var c=document.createElement("div");return c.innerHTML=r.trim(),c.firstChild}var G='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="\
true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',J='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin=\
"round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Se='<svg viewBox="0 0 24 24" fill="none" stroke="cu\
rrentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',Pe='<svg viewBox="0 0 24 24" fill="none" stroke="cur\
rentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="\
18" cy="13.5" r="1"/></svg>',Oe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 \
9.8 9.8z"/></svg>',oe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hid\
den></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+Pe+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+G+
'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+J+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Se+"<span>Instalar app</span></button></div></header>",ee='<div id="af-n\
p" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np\
-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',De='<div id="af-inst" class="af-overlay"><di\
v class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</\
p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane\
="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.\
</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla\
 principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor \
con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Le='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" ar\
ia-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</bu\
tton><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id=\
"af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',ke='<div id="af-toast" role="status" aria-live="polite"></div>',Ve='<section id="af-games" role="dialog" aria-modal="true" aria-label="J\
uegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="\
af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+G+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-fram\
e"></div></section>',se=(function(){var r=[1e3,2e3,4e3,8e3,15e3,3e4],c=12e3,t=15e3,s=2e4,f="/listen/"+e.shortcode+"/",w="/hls/"+e.shortcode+"/",C={normal:[["mp3",f+"radio.mp3"],["hls",w+"aac_hifi.m3u8"],["aac",f+"ligero.\
aac"]],ligero:[["aac",f+"ligero.aac"],["hls",w+"aac_lofi.m3u8"],["mp3",f+"radio.mp3"]]},U=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,v={},z=0;(function(){try{var pe=JSON.parse(
localStorage.getItem("af:senal")||"null");pe&&pe.ua===navigator.userAgent&&pe.no.forEach(function(we){v[we]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(v.mp3=2)})();var x=null,le=!1,Q="idle",te=0,Z=0,be=0,Be=0,
Qe=0,ea=0,ka=0,ga=-1,ja=0,ya=Ba(),xa=[];function Ba(){try{var pe=localStorage.getItem("af:calidad");if(pe==="normal"||pe==="ligero")return pe}catch{}var we=navigator.connection;return we&&(we.saveData||/(^|-)(2g|3g)$/.test(
String(we.effectiveType||"")))?"ligero":"normal"}function za(){for(var pe=[],we=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),Ge=0;Ge<we.length;Ge++)we[Ge]&&pe.
indexOf(we[Ge])<0&&pe.push(we[Ge]);return pe}function da(){for(var pe=C[ya],we=0;we<pe.length;we++)if(!v[pe[we][0]])return pe[we];return v={},pe[0]}function Ca(pe){if(le){v[da()[0]]=pe;for(var we=0,Ge=C[ya];we<Ge.length;we++)
if(!v[Ge[we][0]]){Ue();return}E()}}function Va(){var pe=za(),we=da(),Ge=pe[Z%pe.length]+we[1];return we[0]==="hls"?Ge:Ge+"?af="+Date.now()}function wa(pe){Q!==pe&&(Q=pe,Ra())}function Ra(){for(var pe=0;pe<xa.length;pe++)
try{xa[pe](Q)}catch{}}function ta(){return r[Math.min(Math.max(te,1)-1,r.length-1)]}function sa(){return x||(x=new Audio,x.preload="none",x.setAttribute("playsinline",""),x.addEventListener("playing",fa),x.addEventListener(
"timeupdate",qa),x.addEventListener("waiting",Za),x.addEventListener("stalled",Za),x.addEventListener("progress",function(){!z&&x.readyState===0&&(z=setTimeout(function(){x.readyState===0&&Ca(2)},U))}),x.addEventListener(
"error",function(){x.getAttribute("src")&&(le&&da()[0]==="hls"?Ca(1):E())}),x.addEventListener("ended",function(){E()}),x.addEventListener("pause",_),We(),x)}function Ue(){if(clearTimeout(be),clearTimeout(Be),clearTimeout(
z),be=z=0,!!le){if(sa(),navigator.onLine===!1){wa("offline");return}wa(te?"reconnecting":"connecting"),ja=Date.now()+1500;try{x.pause()}catch{}x.src=Va(),ka=Date.now(),ga=-1;var pe=null;try{pe=x.play()}catch{}pe&&pe.catch&&
pe.catch(function(we){if(le){var Ge=we&&we.name;if(Ge!=="AbortError"){if(Ge==="NotAllowedError"){wa("tap");return}E()}}}),Be=setTimeout(E,t),u()}}function fa(){clearTimeout(Be),ka=Date.now(),wa("playing"),Ha(),clearTimeout(
Qe),te&&(Qe=setTimeout(function(){te=0,Ra()},s))}function Ha(){var pe=[];for(var we in v)v[we]===2&&pe.push(we);try{pe.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:pe}))}catch{}}function qa(){
var pe=x.currentTime;pe!==ga&&(ga=pe,ka=Date.now(),le&&(Q==="buffering"||Q==="reconnecting"||Q==="connecting")&&!x.paused&&wa("playing"))}var Pa=0;function Za(){Pa||!le||Q!=="playing"||x.readyState>2||(Pa=setTimeout(function(){
Pa=0,le&&Q==="playing"&&x.readyState<3&&wa("buffering")},450))}function u(){clearInterval(ea),ea=setInterval(function(){if(!le){clearInterval(ea),ea=0;return}(Q==="playing"||Q==="buffering")&&Date.now()-ka>c&&E()},2e3)}function E(){
if(le&&!(Q==="reconnecting"&&be)){clearTimeout(Be),clearTimeout(Qe),clearTimeout(z);for(var pe in v)v[pe]===1&&delete v[pe];if(te++,Z++,navigator.onLine===!1){wa("offline");return}wa("reconnecting"),be=setTimeout(Ue,ta())}}
function _(){!le||Date.now()<ja||Q==="reconnecting"&&be||(clearTimeout(Be),te++,wa("reconnecting"),be=setTimeout(Ue,te<=1?1500:ta()))}function re(){le=!0,te=0,Z=0,sa(),Ue(),B.manejar(),B.actualizar()}function Ae(){if(le=
!1,clearTimeout(be),clearTimeout(Be),clearTimeout(Qe),clearTimeout(z),clearInterval(ea),be=Be=Qe=ea=0,x){ja=Date.now()+1500;try{x.pause()}catch{}x.removeAttribute("src");try{x.load()}catch{}}wa(x?"paused":"idle")}function fe(){
le&&Q!=="tap"?Ae():re()}function _e(pe){if(!(pe!=="normal"&&pe!=="ligero")){try{localStorage.setItem("af:calidad",pe)}catch{}pe!==ya&&(ya=pe,Z=0,le&&(te=0,Ue()),Ra())}}function We(){if(x){var pe=document.querySelector('.\
radio-control-volume-slider input[type="range"]');if(pe){var we=Number(pe.value)/(Number(pe.max)||100);isFinite(we)&&(x.volume=Math.max(0,Math.min(1,we)))}var Ge=document.querySelector(".radio-control-volume button");if(Ge){
var Aa=String(Ge.getAttribute("aria-label")||Ge.getAttribute("title")||"").toLowerCase();x.muted=!!Aa&&!/^(silenciar|mute)/.test(Aa)}}}function ra(pe){var we=pe.closest&&pe.closest(".dropdown");if(we){var Ge=we.querySelector(
".dropdown-toggle"),Aa=we.querySelector(".dropdown-menu");Ge&&(Ge.classList.remove("show"),Ge.setAttribute("aria-expanded","false")),Aa&&Aa.classList.remove("show")}}var ha={connecting:"Conectando con la radio…",buffering:"\
Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ma(){var pe=document.documentElement,we=le&&Q!=="tap";pe.classList.toggle("af-\
sonando",we),pe.classList.toggle("af-ocupado",we&&Q!=="playing");var Ge=document.querySelector(".radio-control-play-button");if(Ge){var Aa=we?"Pausar la radio":"Escuchar la radio",nt=we?Q==="playing"?"Detener":Q==="offli\
ne"?"Sin internet":Q==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";Ge.getAttribute("data-af")!==nt&&Ge.setAttribute("data-af",nt),Ge.getAttribute("aria-label")!==Aa&&(Ge.setAttribute("aria-label",Aa),Ge.setAttribute(
"title",Aa))}var Ja=document.getElementById("af-estado"),qt=document.querySelector(".radio-controls");if(!Ja&&qt&&(Ja=T('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),qt.insertAdjacentElement("afterend",
Ja)),Ja){var ct=le?Q==="reconnecting"?te>2?"Se cortó la señal · reconectando sola (intento "+te+")…":"Se cortó la señal · volviendo a conectar…":ha[Q]||"":"";Ja.textContent!==ct&&(Ja.textContent=ct),Ja.hidden=!ct}
var Ka=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Ka&&Ka.firstChild&&Ka.firstChild.nodeType===3){var Xa=ya==="ligero"?"Ahorra datos":"Calidad normal";Ka.firstChild.nodeValue!==Xa&&(Ka.firstChild.
nodeValue=Xa)}}function Ea(){document.addEventListener("click",function(we){var Ge=we.target;if(!(!Ge||!Ge.closest)){if(Ge.closest(".radio-control-play-button")){we.preventDefault(),we.stopImmediatePropagation(),fe();return}
var Aa=Ge.closest(".radio-control-select-stream .dropdown-item");if(Aa){we.preventDefault(),we.stopImmediatePropagation(),_e(/ahorra|ligero|64\s?kbps|\.aac/i.test(Aa.textContent||"")?"ligero":"normal"),ra(Aa),Ma();return}
Ge.closest(".radio-control-volume button")&&setTimeout(We,0)}},!0),document.addEventListener("input",function(we){we.target&&we.target.closest&&we.target.closest(".radio-control-volume-slider")&&We()},!0),window.addEventListener(
"online",function(){le&&Q!=="playing"&&(te=Math.max(te,1),Ue())}),window.addEventListener("offline",function(){le&&Q!=="playing"&&(clearTimeout(be),be=0,wa("offline"))});function pe(){document.hidden||!le||(Q==="reconnec\
ting"||Q==="offline"||x&&x.paused&&Q!=="tap"||(Q==="playing"||Q==="buffering")&&Date.now()-ka>c)&&(te=Math.max(te,1),Ue())}document.addEventListener("visibilitychange",pe),window.addEventListener("pageshow",pe),window.addEventListener(
"focus",pe),xa.push(function(){Ma(),B.actualizar()})}return{instalar:Ea,play:re,pause:Ae,toggle:fe,pintar:Ma,ponerCalidad:_e,estado:function(){return Q},sonando:function(){return le&&Q!=="tap"},calidad:function(){return ya},
_audio:function(){return x},_intento:function(){return te},_forma:function(){return da()[0]}}})();function W(r){return String(r||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var B=(function(){var r="mediaSession"in navigator?navigator.mediaSession:null,c="",t=null,s=0;function f(){if(!r)return;function v(z,x){
try{r.setActionHandler(z,x)}catch{}}v("play",function(){se.play()}),v("pause",function(){se.pause()}),v("stop",function(){se.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(z){
v(z,null)})}function w(){var v=Me();return t&&(!v.title||t.at>Date.now()-3e4)&&(v={title:t.title||v.title,artist:t.artist||v.artist,art:t.art||v.art}),v}function C(){if(r){var v=w(),z=W(v.title)||e.station,x=W(v.artist)||
(v.title?e.station:e.tagline),le=v.art||e.logo,Q=z+"|"+x+"|"+le,te=r.metadata,Z=!!te&&te.title===z&&te.artist===x&&!!te.artwork&&te.artwork.length===6;if((Q!==c||!Z)&&typeof window.MediaMetadata=="function")try{r.metadata=
new window.MediaMetadata({title:z,artist:x,album:e.station,artwork:[96,128,192,256,384,512].map(function(be){return{src:le,sizes:be+"x"+be}})}),c=Q}catch{}try{r.playbackState=se.sonando()?"playing":se.estado()==="idle"?"\
none":"paused"}catch{}clearTimeout(s),se.sonando()&&(s=setTimeout(U,2e4))}}function U(){!window.fetch||!se.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(v){return v.json()}).then(function(v){
var z=v&&v.now_playing&&v.now_playing.song;z&&(t={title:z.title||z.text||"",artist:z.artist||"",art:z.art||"",at:Date.now()})}).catch(function(){}).then(C)}return{manejar:f,actualizar:C,consultar:U}})();!b&&!A&&se.instalar(),
window.__afRadio=se;function ue(){var r=navigator.userAgent;return/iPhone|iPad|iPod/i.test(r)?"ios":/Android/i.test(r)?"android":"desktop"}var Ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\
2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',je=(function(){var r=0;function c(v){var z=String(v.
title||v.name||"").trim();return v.type==="streamer"?/@/.test(z)||!z?"Programa en vivo":z:/^pr[eé]dicas programadas/i.test(z)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(z)?"Adoración y ministración":
/^alabanza y coros/i.test(z)?"Alabanza y coros":z}function t(v){return new Date(v).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function s(v){var z=new Date(v),x=new Date,
le=new Date(Date.now()+864e5);return z.toDateString()===x.toDateString()?"Hoy":z.toDateString()===le.toDateString()?"Mañana":z.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Q){return Q.toUpperCase()})}
function f(v){var z=[];return v.slice().sort(function(x,le){return x.start_timestamp-le.start_timestamp}).forEach(function(x){var le=x.start_timestamp*1e3,Q=Math.ceil(x.end_timestamp/300)*3e5,te=c(x),Z=z[z.length-1];if(Z&&
Z.n===te&&le<=Z.f+6e4){Z.f=Math.max(Z.f,Q);return}z.push({n:te,a:le,f:Q,vivo:x.type==="streamer"})}),z}function w(v){var z=document.getElementById("af-prog-lista"),x=Date.now(),le="";z&&(z.textContent="",f(v).filter(function(Q){
return Q.f>x}).forEach(function(Q){var te=Q.a<=x+6e4,Z=te?"Ahora":s(Q.a);if(Z!==le){var be=document.createElement("li");be.className="af-dia",be.textContent=Z,z.appendChild(be),le=Z}var Be=document.createElement("li"),Qe=document.
createElement("b"),ea=document.createElement("span");if(Be.className="af-bloque"+(te?" on":"")+(Q.vivo?" vivo":""),Qe.textContent=Q.n,ea.textContent=(te?"Hasta las ":t(Q.a)+" a ")+t(Q.f),Be.appendChild(Qe),Be.appendChild(
ea),te){var ka=document.createElement("i");ka.style.width=Math.min(100,Math.max(3,(x-Q.a)/(Q.f-Q.a)*100))+"%",Be.appendChild(ka)}z.appendChild(Be)}),z.children.length||C("Música cristiana las 24 horas."))}function C(v){
var z=document.getElementById("af-prog-lista");if(z){z.textContent="";var x=document.createElement("li");x.className="af-dia",x.textContent=v,z.appendChild(x)}}function U(){Ce("af-prog"),!(Date.now()-r<6e4)&&(r||C("Busca\
ndo la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(v){return v.ok?v.json():Promise.reject()}).then(function(v){r=Date.now(),w(v)}).catch(function(){r=0,C("No\
 se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:U}})(),He='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Ce\
rrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',qe=null;function X(){if(!(b||d||document.getElementById("af-hero"))){var r=document.
querySelector("main")||document.querySelector(".public-page")||document.body;if(S){ve(),setInterval(function(){se.pintar(),B.actualizar()},1500);return}if(h){Ro({CFG:e,letras:Yt("chico"),donde:r,limpiarTitulo:W,movil:l});
return}r.insertAdjacentElement("afterbegin",T(oe)),document.body.appendChild(T(He)),q&&document.getElementById("af-hero").appendChild(T('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.
body.appendChild(T(ee)),document.body.appendChild(T(De)),document.body.appendChild(T(Le)),document.body.appendChild(T(ke)),O||document.body.appendChild(T(Ve)),P.mount(document.getElementById("af-firetext")),I.mount(document.
getElementById("af-viz-mount")),a||I.play();var c=ue(),t=document.querySelector('.af-tab[data-tab="'+c+'"]'),s=document.querySelector('.af-pane[data-pane="'+c+'"]');if(t&&t.classList.add("active"),s&&s.classList.add("act\
ive"),qe=Io({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:he,sonando:function(){return se.sonando()},tocar:function(){se.toggle()}}),ia(),ve(),N(),!O&&location.hash==="#juegos"&&location.hostname===e.officialHost){
try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}R.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}qe.abrir()}
if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}je.abrir()}if(!O&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+
location.search)}catch{}H||Ce("af-inst")}}}function Me(){function r(s){var f=document.querySelector(s);return f?(f.innerText||"").trim():""}var c=document.querySelector("img.album_art"),t=r(".now-playing-title");return t===
D&&(t=""),{title:t,artist:r(".now-playing-artist"),art:c?c.src:""}}function xe(){var r=Me();document.getElementById("af-np-art").src=r.art||"",document.getElementById("af-np-title").textContent=r.title||"—",document.getElementById(
"af-np-artist").textContent=r.artist||""}function ve(){B.manejar(),B.actualizar(),se.pintar()}function Ce(r){var c=document.getElementById(r);c&&(r==="af-np"&&(xe(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=
setInterval(xe,1500)),c.classList.add("show"),document.body.style.overflow="hidden")}function ge(r){var c=document.getElementById(r);c&&(c.classList.remove("show"),document.body.style.overflow="",r==="af-np"&&window.__afNPT&&
(clearInterval(window.__afNPT),window.__afNPT=null))}function Ke(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),Ce("af-\
inst")}function ia(){document.addEventListener("click",function(r){var c=r.target.closest&&r.target.closest("a.album-art");if(c){r.preventDefault(),Ce("af-np");return}if(r.target.closest&&r.target.closest("#af-cta-instal\
l")){if(r.preventDefault(),O){F(e.radioUrl+"#instalar");return}Ke();return}if(r.target.closest&&r.target.closest("#af-cta-share")){r.preventDefault(),Te();return}if(r.target.closest&&r.target.closest("#af-cta-games")){if(r.
preventDefault(),V(e.webGames))return;if(O){F(e.radioUrl+"#juegos");return}R.open();return}if(r.target.closest&&r.target.closest("#af-cta-ministry")&&V(e.webMinistry)){r.preventDefault();return}if(r.target.closest&&r.target.
closest("#af-games-x")){r.preventDefault(),R.close(!0);return}if(r.target.closest&&r.target.closest("#af-games-play")){r.preventDefault();var t=document.querySelector(".radio-control-play-button");t&&t.click(),setTimeout(
R.sync,250);return}if(r.target.closest&&r.target.closest("#af-prog-chip")){r.preventDefault(),je.abrir();return}if(r.target.closest&&r.target.closest("#af-timer-chip")){r.preventDefault();var s=document.getElementById("a\
f-timer-cancel");s&&(s.hidden=!ze.end),Ce("af-timer");return}var f=r.target.closest&&r.target.closest(".af-opt");if(f){y(parseInt(f.getAttribute("data-min"),10));return}if(r.target.closest&&r.target.closest("#af-timer-ca\
ncel")){k(!1);return}var w=r.target.getAttribute&&r.target.getAttribute("data-close");if(w){ge(w);return}if(r.target.classList&&r.target.classList.contains("af-overlay")){ge(r.target.id);return}var C=r.target.getAttribute&&
r.target.getAttribute("data-tab");if(C){document.querySelectorAll(".af-tab").forEach(function(v){v.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(v){v.classList.remove("active")}),r.target.
classList.add("active");var U=document.querySelector('.af-pane[data-pane="'+C+'"]');U&&U.classList.add("active")}}),document.addEventListener("keydown",function(r){r.key==="Escape"&&(ge("af-np"),ge("af-inst"),ge("af-time\
r"))})}var R=(function(){var r=null,c=!1,t=0;function s(){if(r){var C=Xe(),U=document.getElementById("af-games-play");U&&(U.classList.toggle("on",C),U.setAttribute("aria-label",C?"Pausar la radio":"Seguir la radio"));var v=Me(),
z=document.getElementById("af-games-np");z&&(z.querySelector("span").textContent=C?"La radio sigue sonando":"La radio está en pausa",z.querySelector("b").textContent=v.title?v.title+(v.artist?" · "+v.artist:""):"")}}function f(){
if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(r=r||document.getElementById("af-games"),!(!r||c)){var C=document.getElementById("af-games-frame");if(!C.firstChild){var U=document.createElement(
"iframe");U.src=e.gamesUrl,U.title="Juegos del ministerio",U.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),U.setAttribute("allowfullscreen",""),C.appendChild(U)}r.hidden=!1,c=!0,
document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}s(),clearInterval(t),t=setInterval(s,2e3)}}function w(C){if(!(!r||!c)&&(r.hidden=!0,c=!1,document.documentElement.classList.
remove("af-games-open"),clearInterval(t),t=0,C))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){c&&w(!1)}),{open:f,close:w,sync:s}})(),ne=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ce(){for(var r=document.querySelectorAll(".radio-control-select-stream"),c=0;c<r.length;c++)for(var t=document.createTreeWalker(
r[c],NodeFilter.SHOW_TEXT,null),s;s=t.nextNode();){var f=(s.nodeValue||"").trim();if(f){for(var w=0;w<ne.length;w++)if(ne[w][0].test(f)){f!==ne[w][1]&&(s.nodeValue=ne[w][1]);break}}}}var ye=0;function he(r){var c=document.
getElementById("af-toast");c&&(c.textContent=r,c.classList.add("show"),clearTimeout(ye),ye=setTimeout(function(){c.classList.remove("show")},3400))}function Je(){var r=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){he("Enlace copiado: "+r)},function(){he("Comparte: "+r)}):he("Comparte: "+r)}function Te(){var r={title:e.station,text:"Escucha "+e.
station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(r).catch(function(c){(!c||c.name!=="AbortError")&&Je()});return}Je()}function Ze(){qe&&qe.poner();var r=document.querySelector(".publi\
c-page .card .card-body.buttons");if(r){document.getElementById("af-next")||(r.insertAdjacentElement("afterbegin",T('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),ae="",Ee()),document.getElementById("\
af-timer-chip")||(r.appendChild(T('<button id="af-timer-chip" type="button">'+Oe+"<span>Temporizador</span></button>")),$()),document.getElementById("af-prog-chip")||r.appendChild(T('<button id="af-prog-chip" type="butto\
n">'+Ne+"<span>Programación</span></button>"));var c=r.querySelector('a:not([href$=".pls"]) span');c&&c.textContent!=="Historial"&&(c.textContent="Historial")}}var ae="";function Ee(){document.hidden||!window.fetch||fetch(
"/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(r){return r.json()}).then(function(r){Re.poner(r);var c=r&&!(r.live&&r.live.is_live)&&r.playing_next&&r.playing_next.song,t=document.getElementById("af-nex\
t");if(t){var s=c?c.title?c.title+(c.artist?" · "+c.artist:""):c.text||"":"";s&&s!==ae&&(t.querySelector("b").textContent=s,ae=s),t.hidden=!s}}).catch(function(){})}var Re=(function(){var r="";function c(t){var s=t&&t.live&&
t.live.is_live,f=s&&t.now_playing&&t.now_playing.song||{},w=s&&!/@/.test(t.live.streamer_name||"")?W(t.live.streamer_name):"",C=s?W(f.title):"",U=s?W(f.artist):"";(/^en vivo\b/i.test(C)||C===e.station)&&(C="");var v=s?"v\
|"+w+"|"+C+"|"+U:"";if(v!==r){r=v,document.documentElement.classList.toggle("af-envivo",!!s);var z=document.querySelector("#af-live b"),x=document.getElementById("af-envivo"),le=document.querySelector(".af-np-live b");if(z&&
(z.textContent=s?"EN VIVO AHORA":"AL AIRE · 24/7"),le&&(le.textContent=s?"EN VIVO AHORA":"AL AIRE"),x&&(x.textContent="",x.hidden=!s,s)){var Q=document.createElement("b");Q.textContent=C||"Estamos en vivo",x.appendChild(
Q);var te=U||w;if(te){var Z=document.createElement("span");Z.textContent="con "+te,x.appendChild(Z)}}document.title=s?"● En vivo: "+(C||w||U||e.station):e.title}}return{poner:c}})();(function(){if(b||A||!window.fetch)return;
var r=Date.now(),c=!1;function t(){return!se.sonando()&&!(qe&&qe.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function s(){c&&t()&&!document.hidden&&
(c=!1,location.reload())}function f(w){if(!document.hidden){if(c){s();return}Date.now()-r<w||(r=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(C){return C.ok?C.text():""}).then(function(C){
var U=/__afVersion\s*=\s*["']([^"']+)["']/.exec(C);U&&U[1]!==window.__afVersion&&(c=!0,s())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){f(20*6e4)}),window.addEventListener("pageshow",function(w){
f(w.persisted?6e4:20*6e4)}),window.__afMirarVersion=f})();var ze={end:0,iv:0};function Xe(){return se.sonando()}function Fe(){for(var r=document.querySelectorAll("audio"),c=0;c<r.length;c++){var t=r[c];if(t.getAttribute(
"src")){var s=!t.paused;try{t.pause()}catch{}t.removeAttribute("src");try{t.load()}catch{}s&&!se.sonando()&&se.play()}}}function Ie(){se.sonando()&&se.pause()}function o(r){return(r<10?"0":"")+r}function L(r){return r<60?
r+" min":Math.floor(r/60)+" h"+(r%60?" "+r%60:"")}function $(){var r=document.getElementById("af-timer-chip");if(r){var c=r.querySelector("span"),t=ze.end-Date.now();if(!ze.end||t<=0){c.textContent="Temporizador",r.classList.
remove("on"),r.setAttribute("aria-label","Temporizador para apagar la radio");return}var s=Math.floor(t/6e4),f=Math.floor(t%6e4/1e3);c.textContent="Se apaga en "+s+":"+o(f),r.classList.add("on"),r.setAttribute("aria-labe\
l","La radio se apaga en "+(s+1)+" minutos. Toca para cambiarlo")}}function i(){if(ze.end&&Date.now()>=ze.end){k(!0),Ie(),he("La radio se apagó. ¡Que descanses!");return}$()}function y(r){r&&(ze.end=Date.now()+r*6e4,clearInterval(
ze.iv),ze.iv=setInterval(i,1e3),$(),ge("af-timer"),he("La radio se apagará en "+L(r)+"."))}function k(r){ze.end=0,clearInterval(ze.iv),ze.iv=0,$(),r||(ge("af-timer"),he("Temporizador quitado."))}function N(){ce(),Ze();var r=!1,
c=new MutationObserver(function(){r||(r=!0,setTimeout(function(){r=!1,ce(),Ze(),Fe(),se.pintar(),B.actualizar()},60))});c.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),
setInterval(Ee,3e4),window.addEventListener("pageshow",i),window.addEventListener("focus",i)}document.addEventListener("visibilitychange",function(){b||A||(document.hidden?(P.pause(),I.pause()):(P.play(),a||I.play(),Ee(),
i()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",X):X()})();})();