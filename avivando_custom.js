/* AVIVANDO EL FUEGO · Radio · v36 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var po=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function mo(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let i of po)a.save(),a.translate(
i.x,i.y),a.scale(i.e,i.e),a.fill(new Path2D(i.d)),a.restore();return e}function An(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+po.map(i=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+i.x+" "+i.y+") scale("+i.e+')" d="'+i.d+'"/>').join("")+"</svg>"}var wt="Programado desde la Cabina",Mn=wt+" (sin terminar)",Ut="10_Programas",ar={programa:Ut+"/Grabados",jingle:Ut+"/Jingles"},en=1572864,et=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],bo=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],tr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],ho=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,vo=e=>`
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
  </div></div>`,lt=e=>String(e).padStart(2,"0"),Ha=e=>Array.isArray(e)?e:e&&e.rows||[],kn=e=>new Promise(a=>setTimeout(a,e)),Ft=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",qt=(e,a)=>(e%12||12)+":"+lt(a)+(e<12?" a. m.":" p. m."),zt=e=>qt(Math.floor(e/100),e%100),ct=e=>Math.floor(e/100)*60+e%100,on=e=>Math.floor(e/60)*100+e%60,gt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",jt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+lt(e%60)),Ga=e=>e.replace(/\.?$/,"."),Qa=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var nr=(e,a,i)=>e+"-"+lt(a)+"-"+lt(i),Lt=e=>{let[a,i,S]=e.split("-").map(Number);return new Date(Date.UTC(a,i-1,S))},tt=(e,a)=>{let i=Lt(e);return i.setUTCDate(i.getUTCDate()+a),nr(i.getUTCFullYear(),i.getUTCMonth()+1,i.
getUTCDate())},yt=e=>(Lt(e).getUTCDay()+6)%7+1,an=(e,a)=>e===a?"hoy":e===tt(a,1)?"mañana":"el "+et[yt(e)-1]+" "+tn(e,a),tn=(e,a)=>{let[i,S,l]=e.split("-").map(Number);return l+" de "+bo[S-1]+(a&&Math.abs(Lt(a)-Lt(e))>26e9?
" de "+i:"")};function Ba(e,a=new Date){let i={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
S=>{i[S.type]=S.value})}catch{return Ba("",a)}return{d:i.year+"-"+i.month+"-"+i.day,m:Number(i.hour)%24*60+Number(i.minute)}}var nn=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function jn(e){let a=nn.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+bo[Number(a[2])-1]+", "+qt(Number(a[4]),Number(a[5])):""}function go(e,a){let i=ct(e.start_time),S=a.m<i?a.d:tt(a.d,1);e.start_date&&e.start_date>S&&(S=e.start_date);for(let l=0;l<
8;l++,S=tt(S,1)){if(e.end_date&&S>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(yt(S)))return{d:S,m:i}}return null}var Ya=e=>!!e.start_date&&e.start_date===e.end_date;function kt(e,a){let i=zt(
e.start_time),S=(e.days||[]).map(Number).sort();if(Ya(e)){let l=an(e.start_date,a).replace(/^el /,"");return l.charAt(0).toUpperCase()+l.slice(1)+", "+i}return(!S.length||S.length===7?"Cada día":S.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Qa(S.map(l=>et[l-1])))+", "+i}var ft=e=>Math.round(Lt(e)/864e5),yo=e=>new Date(e*864e5).toISOString().slice(0,10),rn=e=>(e+3)%7+1,Ht=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],pt=(e,a)=>(!e.
start_date||a>=ft(e.start_date))&&(!e.end_date||a<=ft(e.end_date))&&Ht(e).includes(rn(a));function Ct(e,a,i,S,l){let x=ct(e.start_time),T=ct(i.start_time),u=Math.max(1,a/60-2),v=Math.max(1,S/60-2),d=ft(l.d),p=new Set;for(let A=d-
1;A<d+400;A++)if(pt(e,A))for(let h=-1;h<2;h++){let Z=h*1440+T-x;(Z>=0?Z<u:-Z<v)&&pt(i,A+h)&&((A-d)*1440+x>l.m||(A+h-d)*1440+T>l.m)&&p.add(A)}return[...p]}function Cn(e,a,i,S){if(!a.length)return[e];if(Ya(e))return[];if(!Ya(
i)){let x=a.map(rn),T=Ht(e).filter(u=>!x.includes(u));return T.length?[{...e,days:T}]:[]}let l=[e];for(let x of a){let T=l.pop(),u=yo(x);if(l.push({...T,end_date:tt(u,-1)}),T.end_date&&T.end_date<=u)break;l.push({...T,id:void 0,
start_date:tt(u,1)})}return l=l.filter(x=>go(x,S)),l.length&&(l[0].id=e.id),l}function wo(e){let{$:a,I:i,O:S,recordar:l}=e,x="/api/station/"+e.CFG.shortcode+"/",T=(n,b)=>{n.textContent!==b&&(n.textContent=b)},u=(n,b,k)=>{
let z=document.createElement(n);return b&&(z.className=b),k!=null&&(z.textContent=k),n==="button"&&(z.type="button"),z},v="nada",d=[],p=[],A="",h="",Z="",L=null,B=null,Ee=0,de=40;async function ce(){let n=await fetch("/p\
rofile",{credentials:"same-origin"}),b=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await n.text());if(!b)throw Object.assign(new Error("sesión"),{cerrada:!0});return Z=b[1]}async function $(n,b={},k){let z={Accept:"applicat\
ion/json"},N=!!b.method,F=b.cuerpo;b.json&&(z["Content-Type"]="application/json",F=JSON.stringify(b.json)),N&&(z["X-API-CSRF"]=Z||await ce());let P=await fetch(x+n,{method:b.method||"GET",headers:z,body:F,cache:"no-store"});
if(P.status===401||P.status===403){if(N&&!k)return Z="",$(n,b,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!P.ok){let V=await P.json().catch(()=>null);throw Object.assign(new Error(V&&(V.formatted_message||
V.message)||String(P.status)),{estado:P.status})}return b.crudo?P:P.status===204?null:P.json().catch(()=>null)}async function ae(n,b,k,z){let N=Math.max(1,Math.ceil(n.size/en)),F="cabina-"+Date.now().toString(36)+"-"+n.size,
P=1,V=0,ue=0;for(;P<=N;){let Me=n.slice((P-1)*en,Math.min(n.size,P*en)),he=new FormData,Ne={currentDirectory:b,flowChunkNumber:P,flowChunkSize:en,flowCurrentChunkSize:Me.size,flowTotalSize:n.size,flowTotalChunks:N,flowIdentifier:F,
flowFilename:k,flowRelativePath:k};Object.keys(Ne).forEach(we=>he.append(we,Ne[we])),he.append("file_data",Me,k);try{let we=await $("files/upload",{method:"POST",cuerpo:he,crudo:!0});if(P===N){if(we.status===204){if(++ue>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});P=1;continue}let Xe=await we.json().catch(()=>null);if(!Xe||Xe.success===!1)throw Object.assign(new Error(Xe&&Xe.message||"la radio no lo aceptó"),{fijo:!0})}z(
P++/N),V=0}catch(we){if(we.cerrada||we.fijo||navigator.onLine!==!1&&++V>5)throw we;if(navigator.onLine===!1){z((P-1)/N,"Sin internet: sigo en cuanto vuelva…");let Xe=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Xe>9e5)throw we;await kn(1e3)}}else await kn(1200*V)}}}let y=async(n,b)=>Ha(await $("files/list?currentDirectory="+encodeURIComponent(n)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(k=>String(k.path).
split("/").pop()===b&&k.media&&k.media.id);async function w({blob:n,tipo:b,titulo:k,artista:z,creada:N,ext:F,segundos:P,alir:V}){let ue=new Date(N),Me=""+ue.getFullYear()+lt(ue.getMonth()+1)+lt(ue.getDate())+"-"+lt(ue.getHours())+
lt(ue.getMinutes())+lt(ue.getSeconds())+"_"+Ft(k)+"."+F,he=ar[b];await ae(n,he,Me,V),V(1,"Comprobando que llegó entera…");let Ne=null;for(let we=0;we<7&&!Ne;we++)we&&await kn(900*we),Ne=await y(he,Me).catch(Xe=>{if(Xe.
cerrada)throw Xe;return null});if(!Ne)throw new Error("no aparece en la radio");if(Ne.size&&Math.abs(Ne.size-n.size)>4096&&Math.abs((Ne.media.length||0)-P)>3)throw new Error("llegó incompleta");return Ne.media.title!==k&&
await $("file/"+Ne.media.id,{method:"PUT",json:z?{title:k,artist:z}:{title:k}}).catch(()=>{}),v="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(b==="jingle"?"el jingle":"la grabación")+" «"+k+"»",{t:k,
s:Math.round(P)}),{id:Ne.media.id,t:k,s:P,tipo:b,listas:[]}}let j=n=>n.description===wt,ne=(n,b)=>!n.end_date||n.end_date>=b,pe=()=>Ba(e.zona()).d,Le=n=>(S.emisiones||[]).find(b=>n>b.en-24e4&&n<Math.max(b.en+24e4,b.fin||
0));function me(n,b){let k=[],z=new Map,N=P=>!P||!P.title||nn.test(P.title),F=(P,V)=>{let ue=N(P)&&V&&Le(V);return N(P)?ue&&ue.t?ue.t+(V-ue.en>24e4?" (sigue)":""):"":P.title};return Ha(b).forEach(P=>{let V=P.recording,ue=Date.
parse(P.timestampStart),Me=P.timestampEnd?Date.parse(P.timestampEnd):0,he=Me?(Me-ue)/1e3:0;if(!V){(!Me||Date.now()-Me<6e5)&&k.push({k:"b"+P.id,tipo:"vivo",t:Me?"Tu programa de hace un momento":"En vivo ahora",en:ue,s:he,
espera:Me?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let Ne=x+"streamer/"+P.streamer.id+"/broadcast/"+P.id;z.set(V.path.split("/").pop(),k.push({k:"b"+P.id,tipo:"\
vivo",en:ue,s:he,b:P.id,dj:P.streamer.id,peso:V.size,listas:[],t:F(null,ue),toca:Ne+"/download",ruta:V.path})-1)}),Ha(n).forEach(P=>{let V=String(P.path||""),ue=V.split("/");if(ue[0].toLowerCase()!==Ut.toLowerCase())return;
let Me=ue[ue.length-1],he=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(Me),Ne=/^jingles$/i.test(ue[1])?"jingle":/^en_vivo$/i.test(ue[1])?"vivo":"programa",we=z.get(Me),Xe=we==null?null:k[we],oa=Xe||{k:"m"+P.id,tipo:Ne,en:he?
new Date(+he[1],he[2]-1,+he[3],+he[4],+he[5]).getTime():(P.uploaded_at||P.mtime||0)*1e3};Xe||k.push(oa),Object.assign(oa,{id:P.id,s:P.length||oa.s||0,ruta:V,a:P.artist||"",crudo:oa.tipo==="vivo"&&N(P),t:F(P,oa.en)||oa.t,
toca:x+"file/"+P.id+"/play",listas:(P.playlists||[]).filter(ra=>!ra.folder).map(ra=>ra.id),deCarpeta:(P.playlists||[]).filter(ra=>ra.folder).map(ra=>ra.id)})}),k.forEach(P=>{let V=Ba(e.zona(),new Date(P.en));P.dia=V.d,P.
min=V.m,P.t||(P.t=P.tipo==="vivo"?"En vivo del "+tn(V.d,pe()):"Grabación del "+tn(V.d,pe()),P.sinNombre=!0)}),k.sort((P,V)=>V.en-P.en)}async function ee(){for(let n of d.slice()){let b=n.id&&n.crudo&&Le(n.en);if(!(!b||!b.
t)){n.crudo=!1;try{await $("file/"+n.id,{method:"PUT",json:{title:n.t,artist:b.h||e.CFG.station}}),b.ok=1,l()}catch{}}}}let Ie=n=>p.filter(b=>b.is_enabled&&j(b)&&(n.listas||[]).includes(b.id)),Ve=()=>p.find(n=>n.is_enabled&&
n.is_jingle&&/separador|jingle/i.test(n.name))||p.find(n=>n.is_enabled&&n.is_jingle);async function Ge(n){if(v==="cargando")return B;let b=v;return v="cargando",(!n||b!=="lista")&&r(),B=(async()=>{try{let[k,z,N]=await Promise.
all([$("files?searchPhrase="+Ut),$("streamers/broadcasts?per_page=200"),$("playlists")]);p=Ha(N),d=me(k,z),v="lista",je(),ee()}catch(k){v=n&&b==="lista"&&!k.cerrada?"lista":k.cerrada?"cerrada":"error"}r()})(),B}function Ye(n){
let b=Ba(e.zona()),k=[];return Ie(n).forEach(z=>(z.schedule_items||[]).filter(N=>ne(N,b.d)).forEach(N=>{let F=kt(N,b.d),P=!Ya(N)&&k.find(V=>V.l===z&&V.t===F);P?P.xs.push(N):k.push({l:z,t:F,xs:[N],no:""})})),k.forEach(z=>{
let N=z.xs[0],F=[],P=Math.max(...z.xs.map(V=>V.start_date?ft(V.start_date):0));if(!Ya(N))for(let V=ft(b.d)+(b.m>=ct(N.start_time)?1:0);V<P&&F.length<3;V++)Ht(N).includes(rn(V))&&!z.xs.some(ue=>pt(ue,V))&&F.push(an(yo(V),
b.d));F.length&&(z.no=", menos "+Qa(F))}),k}function je(){if(Oe)return;let n=tt(pe(),-1);p.filter(b=>b.description===Mn||j(b)&&(b.num_songs===0||Array.isArray(b.schedule_items)&&b.schedule_items.every(k=>k.end_date&&k.end_date<
n))).forEach(b=>{p=p.filter(k=>k!==b),$("playlist/"+b.id,{method:"DELETE"}).catch(()=>{})})}let Oe=0,Ze=(n,b)=>({name:n,description:Mn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,
include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:b}),ie=n=>n.map(({id:b,start_time:k,end_time:z,start_date:N,end_date:F,days:P})=>({...b?{id:b}:
{},start_time:k,end_time:z,start_date:N||null,end_date:F||null,days:(P||[]).map(Number),loop_once:!1}));async function $e(n,b){Oe++;try{if(!n.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y \
vuelve a intentar.");if(n.sinNombre||n.crudo){let P=Le(n.en);await $("file/"+n.id,{method:"PUT",json:{title:n.t,artist:n.a&&!nn.test(n.a)?n.a:P&&P.h||e.CFG.station}}),n.sinNombre=n.crudo=!1}let k=Ie(n)[0],z=Ba(e.zona());
if(k){let P=await $("playlist/"+k.id),V=(P.schedule_items||[]).flatMap(ue=>Cn(ue,Ct(ue,n.s,b,n.s,z),b,z)).concat([b]);await $("playlist/"+k.id,{method:"PUT",json:{schedule_items:ie(V),backend_options:["interrupt","single\
_track"],is_enabled:!0}}),await Se(k.id,V.length);return}let N=await $("playlists",{method:"POST",json:Ze(n.t,ie([b]))}),F=N&&(N.id||N.data&&N.data.id);if(!F){let P=Ha(await $("playlists")).filter(V=>V.description===Mn&&
V.name===n.t&&!Number(V.num_songs)).pop();F=P&&P.id}if(!F)throw new Error("La radio no creó el horario.");try{await Se(F,1),await $("file/"+n.id,{method:"PUT",json:{playlists:n.listas.concat([F])}}),await $("playlist/"+
F,{method:"PUT",json:{is_enabled:!0,description:wt}});let P=await Se(F,1);if(!P.is_enabled||!Number(P.num_songs))throw new Error("La radio no guardó el horario.")}catch(P){throw await $("playlist/"+F,{method:"DELETE"}).
catch(()=>{}),P}}finally{Oe--}}async function Se(n,b){let k=await $("playlist/"+n);if((k.schedule_items||[]).length<b)throw new Error("La radio no guardó la hora.");return k}async function G(n,b){Oe++;try{let k=await $(
"playlist/"+n.id),z=b(k.schedule_items||[]);z.length?await $("playlist/"+n.id,{method:"PUT",json:{schedule_items:ie(z)}}):await $("playlist/"+n.id,{method:"DELETE"})}catch(k){if(k.estado!==404)throw k}finally{Oe--}}async function oe(n,b){
let k=Ve()||await $("playlists").then(N=>(p=Ha(N),Ve()));if(!k)throw new Error("No encuentro la lista de separadores.");let z=(n.listas||[]).filter(N=>N!==k.id);b&&z.push(k.id),await $("file/"+n.id,{method:"PUT",json:{playlists:z}}),
n.listas=z}let Q=null,Te="semana",De=[6],Re=!1,Ae=null;function aa(n){Q=n;let b=Ba(e.zona());Ae=null,Re=!1,Te="semana",De=[yt(b.d)],a("ponle-f").min=b.d,a("ponle-f").value=tt(b.d,1),a("ponle-h").value||(a("ponle-h").value=
"19:00"),a("ponle-nl").hidden=!n.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=n.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(na),J(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus(
{preventScroll:!0})}function na(){a("ponle").hidden||(a("ponle").hidden=!0,Q=null,e.tapar(!1),e.atras.cerrar(na))}function ma(){let[n,b]=(a("ponle-h").value||"").split(":").map(Number),k=a("ponle-f").value;if(isNaN(n)||isNaN(
b))return{falta:"Elige la hora."};if(Te==="vez"&&!k)return{falta:"Elige el día."};if(Te==="semana"&&!De.length)return{falta:"Elige al menos un día de la semana."};let z=Ba(e.zona()),N=n*60+b,F=Math.min(1435,Math.max(5,
Math.ceil((Q.s/60+1)/5)*5)),P={start_time:on(N),end_time:on((N+F)%1440),start_date:null,end_date:null,days:Te==="semana"?De.slice().sort():[]};if(Te==="vez"){if(k<z.d||k===z.d&&N<=z.m)return{falta:"Esa hora ya pasó. Elig\
e otra."};P.start_date=P.end_date=k}else(z.m-N+1440)%1440<=F&&(P.start_date=z.m>=N?tt(z.d,1):z.d);return{x:P}}function J(){if(!Q)return;let n=pe(),b=a("ponle-ya"),k=Ye(Q);T(a("ponle-n"),"«"+Q.t+"» · "+gt(Q.s)),b.textContent=
"",b.hidden=!k.length,k.forEach(he=>{let Ne=u("li"),we=u("button","cb-redondo"),Xe=he.xs.map(oa=>oa.id);we.innerHTML=i.quitar,we.setAttribute("aria-label","Quitar "+he.t),we.disabled=Re,we.onclick=()=>ke(async()=>(await G(
he.l,oa=>oa.filter(ra=>!Xe.includes(ra.id))),e.hizo("quito","Quitó una hora de «"+Q.t+"»: "+he.t,{t:Q.t}),"Listo: ya no sale a esa hora.")),Ne.append(u("span","",he.t+he.no),we),b.appendChild(Ne)}),a("ponle").querySelectorAll(
"[data-cada]").forEach(he=>he.setAttribute("aria-pressed",String(he.dataset.cada===Te))),a("ponle-fl").hidden=Te!=="vez",a("ponle-d").hidden=Te!=="semana",a("ponle-d").querySelectorAll("button").forEach(he=>he.setAttribute(
"aria-pressed",String(De.includes(Number(he.dataset.d)))));let z=ma(),N=a("ponle-dice"),F=a("ponle-si");if(F.disabled=Re||!!z.falta,T(F,Re?"Guardando…":Ae?z.x&&Ya(z.x)&&!Ya(Ae[0].y[0])?"Cambiar ese día":"Cambiarlo por\
 este":k.length?"Agregar esta hora":"Programar"),Re)return;if(Ae){T(N,K(z.x)),N.dataset.tono="ojo";return}if(N.dataset.tono=z.falta?"ojo":"",z.falta){T(N,z.falta);return}let P=Ba(e.zona()),V=go(z.x,P),ue=new Date().getTimezoneOffset()!==
re()?", hora de la radio":"",Me=Te==="vez"?an(z.x.start_date,P.d):Te==="dia"?"todos los días":z.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Qa(z.x.days.map(he=>et[he-1]));T(N,Ga("Sale "+Me+" a las "+zt(z.x.start_time)+
ue)+(Te!=="vez"&&V?" La próxima: "+an(V.d,P.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function ge(n,b){let k=Ba(e.zona()),z=[];for(let N of p){if(!N.is_enabled||!j(N)||(n.listas||[]).includes(N.
id))continue;let F=(d.find(V=>(V.listas||[]).includes(N.id))||{}).s||Number(N.total_length)||3600,P=(N.schedule_items||[]).filter(V=>ne(V,k.d)&&Ct(V,F,b,n.s,k).length);P.length&&z.push({l:N,s:F,y:P})}return z}function K(n){
let b=Ba(e.zona()),k=ue=>ue.replace(/^./,Me=>Me.toLowerCase()),z="«"+Ae[0].l.name+"»",{s:N,y:F}=Ae[0];if(Ae.length>1)return"A esa hora ya salen "+Qa(Ae.map(ue=>"«"+ue.l.name+"»"))+". Si lo cambias, "+(Ya(n)?"ese día \
sale este en su lugar.":"este ocupa su lugar.");if(Ya(F[0]))return z+" ya está para "+Ga(k(kt(F[0],b.d)))+" Si lo cambias, no sale.";if(Ya(n))return"A esa hora ya sale "+z+". Si lo cambias, ese día sale este y después "+
z+" sigue como siempre.";let P=[...new Set(F.flatMap(ue=>Ct(ue,N,n,Q.s,b).map(rn)))].sort(),V=Ae[0].l.schedule_items.some(ue=>ne(ue,b.d)&&Cn(ue,Ct(ue,N,n,Q.s,b),n,b).length);return"A esa hora ya sale "+z+", "+Ga(k(kt(F[0],
b.d)))+" Si lo cambias, "+(V?"ya no sale a esa hora"+(P.length>6?"":" los "+Qa(P.map(ue=>et[ue-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function re(){let n=new Date,b=Ba(e.zona(),n),k=Lt(b.d).getTime()+b.m*6e4;return Math.
round((Math.floor(n/6e4)*6e4-k)/6e4)}async function ke(n){Re=!0,J();let b="",k=!1;try{b=await n()}catch(N){k=!0,N.cerrada?(ca(),b="Entra al panel de la radio y vuelve a intentar."):b=/^(La radio|No encuentro)/.test(N.message)?
N.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let z=Q&&Q.k;return await Ge(!0),Re=!1,Ae=null,z&&(Q=d.find(N=>N.k===z)||Q),J(),Q&&(T(a("ponle-dice"),b),a("ponle-dice").dataset.tono=k?"\
mal":"bien"),!k}function s(){let n=ma();if(n.falta||!Q)return;let b=Q,k=n.x,z=Ba(e.zona()),N=Ie(b).flatMap(ue=>ue.schedule_items||[]).filter(ue=>ne(ue,z.d)&&Ct(ue,b.s,k,b.s,z).length),F=N.length>0&&(Ya(k)||Ht(k).every(ue=>N.
some(Me=>!Ya(Me)&&Ht(Me).includes(ue))));if(!Ae){let ue=ge(b,k);if(ue.length){Ae=ue,J();return}if(F){T(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let P=Ae||[],V=a("pon\
le-nn").value.trim();b.sinNombre&&V&&(b.t=V),ke(async()=>{F||await $e(b,k);for(let{l:ue,s:Me}of P)await G(ue,he=>he.flatMap(Ne=>Cn(Ne,Ct(Ne,Me,k,b.s,z),k,z)));return e.hizo("programo","Programó «"+b.t+"»: "+kt(k,pe()),
{t:b.t}),Ga("Listo. "+kt(k,pe()))}).then(ue=>{ue&&(na(),Ce(Ga("«"+b.t+"» quedó programado: "+kt(k,pe()).replace(/^./,Me=>Me.toLowerCase()))))})}et.forEach((n,b)=>{let k=u("button","",n.slice(0,2).replace(/^./,z=>z.toUpperCase()));
k.dataset.d=b+1,k.setAttribute("aria-label",n),k.onclick=()=>{De=De.includes(b+1)?De.filter(z=>z!==b+1):De.concat([b+1]),Ae=null,J()},a("ponle-d").appendChild(k)}),a("ponle").querySelectorAll("[data-cada]").forEach(n=>{n.
onclick=()=>{Te=n.dataset.cada,Ae=null,J()}}),["ponle-f","ponle-h"].forEach(n=>{a(n).oninput=a(n).onchange=()=>{Ae=null,J()}}),a("ponle-no").onclick=na,a("ponle-si").onclick=s,a("ponle").addEventListener("click",n=>{n.target.
id==="cb-ponle"&&na()});let _=null;function U(){let n=_;if(n){_=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect()}catch{}n.a.removeAttribute("src"),r()}}function E(n){if(_&&_.k===n.k){_.a.paused?_.a.play().catch(()=>{}):
_.a.pause(),r();return}U();let b=e.motor(),k=new Audio,z=b.createGain();b.createMediaElementSource(k).connect(z),z.connect(e.casa()),k.src=n.toca;let N=_={k:n.k,a:k,g:z,t:0,s:n.s};k.onended=U,k.onplay=k.onpause=()=>{_===
N&&r()},k.onerror=()=>{_===N&&(U(),$("playlists").then(()=>Ce("No se pudo oír «"+n.t+"». Intenta otra vez.",!0),F=>{F.cerrada&&(v="cerrada",r())}))},N.t=setInterval(Pe,250),k.play().catch(()=>{}),r()}let ye=!1,Pe=()=>{
if(!_)return;let n=a("mis-l").querySelector(".cb-mi-oye");if(!n)return;let b=isFinite(_.a.duration)&&_.a.duration?_.a.duration:_.s||1;ye||(n.querySelector("input").value=Math.round(_.a.currentTime/b*1e3)),T(n.querySelector(
"small"),jt(_.a.currentTime)+" de "+jt(b))};function Ce(n,b){L={t:n,mal:b},clearTimeout(Ee),Ee=setTimeout(()=>{L=null,r()},9e3),r(),a("mis").hidden&&e.contarle(n,!b)}function ca(){e.hoja("Entra al panel de la radio","<p>\
Tu sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","n\
oopener"),e.cerrarHoja()},"fuerte"]])}function sa(n){n&&(h=n,A=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(la),a("mis-x").focus({preventScroll:!0})),de=40,e.grabadora().refrescar(),Ge(v==="lista"&&
!n),n&&v!=="lista"&&(a("mis-l").scrollTop=0)}function la(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(la))}let o=(n,b,k)=>{let z=u("button",k||"cb-suave",n);return z.onclick=b,z},I=n=>[n.sinNombre?
"":n.tipo==="vivo"?"En vivo":n.tipo==="jingle"?"Jingle":"Grabado",(n.dia===pe()?"hoy, ":n.sinNombre?et[yt(n.dia)-1]+", ":et[yt(n.dia)-1]+" "+tn(n.dia,pe())+", ")+qt(Math.floor(n.min/60),n.min%60),n.s?gt(n.s):""].filter(Boolean).
join(" · ");function le(n){let b=u("li"),k=u("div","cb-mi"),z=_&&_.k===n.k,N=u("button","cb-mi-t");if(b.dataset.k=n.k,b.dataset.tipo=n.tipo,N.append(u("b","",n.t),u("small","",I(n))),n.espera)return b.classList.add("cb-\
espera"),N.append(u("small","",n.espera)),N.disabled=!0,k.append(N),b.append(k),b;let F=u("button","cb-redondo cb-oir"),P=u("button","cb-redondo cb-mi-m"),V=h===n.k,ue=()=>{h=V?"":n.k,r()};if(F.innerHTML=z&&!_.a.paused?i.
pausa:i.play,F.setAttribute("aria-label",(z&&!_.a.paused?"Pausar «":"Oír «")+n.t+"»"),F.onclick=()=>E(n),N.setAttribute("aria-expanded",String(V)),N.onclick=ue,P.innerHTML=i.puntos,P.setAttribute("aria-label","Más op\
ciones de «"+n.t+"»"),P.setAttribute("aria-expanded",String(V)),P.onclick=ue,k.append(F,N,P),b.append(k),z){let he=u("div","cb-mi-oye"),Ne=u("input");Ne.type="range",Ne.min=0,Ne.max=1e3,Ne.value=0,Ne.setAttribute("aria\
-label","Por dónde va"),Ne.oninput=()=>{ye=!0},Ne.onchange=()=>{ye=!1;let we=_&&isFinite(_.a.duration)?_.a.duration:n.s;_&&(_.a.currentTime=Ne.value/1e3*we)},he.append(Ne,u("small","","0:00")),b.append(he)}let Me=u("div",
"cb-mi-f");if(n.tipo==="jingle"){let he=Ve(),Ne=!!he&&(n.listas.includes(he.id)||(n.deCarpeta||[]).includes(he.id)),we=o("Suena entre canciones",()=>D(we,async()=>(await oe(n,!Ne),e.hizo("lista","«"+n.t+"» "+(Ne?"ya no\
 suena":"suena")+" entre canciones",{t:n.t}),Ne?"«"+n.t+"» ya no suena entre canciones.":"«"+n.t+"» va a sonar entre canciones."))),Xe=e.mesa().tieneSep(n.id),oa=o("En mis separadores",()=>{if(Xe)e.mesa().quitarSep(n.
id);else if(!e.mesa().ponerSep({id:n.id,t:n.t,a:"Tuyo",s:Math.round(n.s),k:""})){Ce("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}r()});we.setAttribute("aria-pressed",String(Ne)),oa.setAttribute(
"aria-pressed",String(Xe)),Me.append(we,oa)}else{let he=Ye(n),Ne=o("",()=>aa(n));Ne.innerHTML=i.hora,Ne.append(u("span","",he.length?Qa(he.slice(0,2).map((we,Xe)=>Xe?we.t.toLowerCase():we.t))+(he.length>2?" y más":""):"\
Programar")),Ne.setAttribute("aria-label",he.length?"Cambiar el horario de «"+n.t+"»":"Programar «"+n.t+"»"),Ne.setAttribute("aria-pressed",String(!!he.length)),Me.append(Ne)}if(b.append(Me),V){let he=u("div","cb-mi-\
mas"),Ne=n.id?{id:n.id,t:n.t,a:n.a&&!nn.test(n.a)?n.a:n.tipo==="vivo"?"En vivo":"",s:n.s}:null;Ne&&he.append(o("Cambiar el nombre",()=>O(n)),o("Poner en mi fila",()=>{e.mesa().meter(Ne),Ce("«"+n.t+"» está en tu fila de \
música.")}));let we=u("a","cb-suave","Descargar");we.href=n.toca,we.download=n.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(n.ruta.split(".").pop()||"mp3"),he.append(we,o("Borrar",()=>X(n))),b.append(he)}return b}function m(n){
let b=u("li","cb-local"),k=u("div","cb-mi"),z=u("button","cb-mi-t"),N=n.trabajo;if(z.append(u("b","",n.t),u("small","",N?N.t:"Solo en este equipo · "+gt(n.s)+(n.cortada?" · se cerró la página mientras grababas":""))),
z.onclick=()=>e.grabadora().abrir(n.id),k.append(z,o(N&&!N.mal?"Ver":"Abrir",z.onclick,"cb-fuerte")),b.append(k),N&&!N.mal){let F=u("i","cb-progreso"),P=u("b");P.style.transform=`scaleX(${N.n||0})`,F.append(P),b.append(F)}
return b}async function D(n,b){n.disabled=!0;try{let k=await b();await Ge(!0),Ce(k)}catch(k){n.disabled=!1,k.cerrada?ca():Ce("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function O(n){e.hoja("Cambiar el nombr\
e",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let k=a("nuevo").value.
trim();k&&(e.cerrarHoja(),D({},async()=>{await $("file/"+n.id,{method:"PUT",json:{title:k}});for(let z of Ie(n))await $("playlist/"+z.id,{method:"PUT",json:{name:k}});return e.mesa().renombrar(n.id,k),"Ahora se llama «"+
k+"»."}))},"fuerte"]]);let b=a("nuevo");b.value=n.t,b.focus({preventScroll:!0}),b.select(),b.onkeydown=k=>{k.key==="Enter"&&a("hoja-b").lastChild.click()}}function X(n){let b=Ye(n),k=u("p","","Se borra de la radio y no \
se puede recuperar."+(b.length?Ga(" También deja de salir: "+Qa(b.map(z=>z.t.toLowerCase()))):""));e.hoja("¿Borrar «"+n.t+"»?",k.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),_&&_.k===n.k&&U(),D({},async()=>{for(let z of Ie(
n))await $("playlist/"+z.id,{method:"DELETE"});return n.id&&await $("file/"+n.id,{method:"DELETE"}),n.b&&await $("streamer/"+n.dj+"/broadcast/"+n.b,{method:"DELETE"}),n.id&&e.mesa().olvidar(n.id),e.hizo("borro","Borró «"+
n.t+"» de la radio",{t:n.t}),h="","«"+n.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function r(){let n=e.grabadora()?e.grabadora().piezas():[],b=a("a-mis-t"),k=n.find(we=>we.trabajo&&!we.trabajo.mal);if(T(
b,k?k.trabajo.t:n.length?n.length===1?"Tienes una grabación sin guardar":"Tienes "+n.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=k?"sube":
String(!!n.length),a("mis").hidden)return;let z=a("mis-l"),N=a("mis-f"),F=a("mis-dice"),P=z.scrollTop,V=v==="lista"||v==="cargando"&&d.length,ue=document.activeElement&&z.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),F.textContent="",L){let we=u("p","cb-aviso",L.t);we.dataset.tono=L.mal?"mal":"bien",F.append(we)}if(!V)
if(F.append(u("p","",v==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":v==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"\
Trayendo tus programas de la radio…")),v==="cerrada"){let we=u("a","cb-fuerte","Entrar al panel");we.href="/login",we.target="_blank",we.rel="noopener",F.append(we,o("Ya entré",()=>Ge()))}else v==="error"&&F.append(o(
"Intentar otra vez",()=>Ge()));let Me=we=>Ye(we).length>0||we.tipo==="jingle"&&Ve()&&(we.listas||[]).includes(Ve().id),he=(we,Xe)=>!Xe||(Xe==="hora"?Me(we):we.tipo===Xe),Ne=V?d.filter(we=>he(we,A)):[];if(N.textContent="",
N.hidden=!V||!d.length,tr.forEach(([we,Xe])=>{let oa=d.filter(Pa=>he(Pa,we)).length;if(we&&!oa&&A!==we)return;let ra=o(Xe+" "+oa,()=>{A=we,de=40,z.scrollTop=0,r()},"");ra.setAttribute("aria-pressed",String(A===we)),N.append(
ra)}),z.textContent="",A||n.forEach(we=>z.append(m(we))),Ne.slice(0,de).forEach(we=>z.append(le(we))),Ne.length>de){let we=u("li");we.append(o("Ver más",()=>{de+=40,r()})),z.append(we)}if(V&&!Ne.length&&!n.length&&z.append(
u("li","cb-vacio",A?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),T(a("mis-cuenta"),V?"Están en la radio, en la carpeta «"+Ut+
"»":""),z.scrollTop=P,Pe(),ue){let we=[...z.children].find(oa=>oa.dataset.k===ue[0]),Xe=we&&[...we.querySelectorAll("button")].find(oa=>oa.className===ue[1]);Xe&&Xe.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-\
mis").onclick=()=>sa(),a("mis-x").onclick=la,a("mis").addEventListener("click",n=>{n.target.id==="cb-mis"&&la()}),a("mis-graba").onclick=()=>{la(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&
!a("mis").hidden&&v==="cerrada"&&Ge()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&v==="lista"&&d.some(n=>n.espera)&&a("ponle").hidden&&!_&&Ge(!0)},2e4),setTimeout(()=>{(S.emisiones||[]).some(n=>n.t&&!n.ok&&Date.
now()-n.en>9e5&&Date.now()-n.en<3*864e5)&&v==="nada"&&Ge(!0)},8e3);function g(n,b,k,z){let N="«"+b.titulo+"» quedó guardado en la radio."+(z||"");k?(sa("m"+n.id),Ge().then(()=>Ce(N,!!z))):(e.contarle(N,!z),a("mis").hidden||
Ge(!0))}async function W(n){sa(),v!=="lista"&&(v==="cargando"?await B:await Ge());let b=d.find(z=>z.id===n);if(!b)throw Object.assign(new Error("no"),{motivo:"no"});h=b.k,E(b);let k=[...a("mis-l").children].find(z=>z.dataset.
k===b.k);return k&&k.scrollIntoView({block:"center"}),!0}return{abrir:sa,cerrar:la,pide:$,enviar:ae,buscar:y,oirlo:W,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:w,entreCanciones:oe,guardado:g,entrar:ca,pintar:r,
tecla:n=>n.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(la(),!0):(na(),!0),_:()=>({estado:v,items:d.map(n=>({k:n.k,tipo:n.tipo,t:n.t,id:n.id||null,s:Math.round(n.s),horas:Ie(n).length})),filtro:A,oye:_?_.k:""})}}var Ln=1.4,Eo=3,$t=12,Et=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),So=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
qn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),or=e=>e.charAt(0).toUpperCase()+e.slice(1),ir=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],To=e=>or(ir.reduce((a,[i,S])=>a.replace(i,S),e)),Ao=e=>e+(e===1?" canción":" canciones"),zn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],rr=e=>{let a=zn.find(([i])=>i.test(e));
return a?a[1]:e},xn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Dn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Mo=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,ko=e=>`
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
    </section>`,Co=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,jo=e=>`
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
    <div class="cb-bib-aire">${xn}${Dn}</div>
  </div></div>`;function Lo(e){let{$:a,I:i,CFG:S,O:l,recordar:x,motor:T,limpiarTitulo:u,movil:v}=e,d="/api/station/"+S.shortcode+"/",p=f=>f.f?f.u||(f.u=URL.createObjectURL(f.f)):d+"file/"+f.id+"/play",A=(f,M,Y)=>{let be=document.
createElement(f);return M&&(be.className=M),Y!=null&&(be.textContent=Y),f==="button"&&(be.type="button"),be},h=(f,M)=>{f.textContent!==M&&(f.textContent=M)},Z=null,L,B,Ee,de,ce,$,ae,y=null,w=!1,j=!1,ne=1,pe=0,Le=0,me=(l.
fila||[]).slice(),ee=me.length?0:-1,Ie=(f,M)=>(f==null?M:f)/100,Ve=(f,M,Y)=>{let be=Z.currentTime,_e=f.gain,ze=_e.value;_e.cancelScheduledValues(be),_e.setValueAtTime(ze,be),_e.linearRampToValueAtTime(M,be+Y)};function Ge(f){
Z=f.ctx,L=f.G(Ie(l.volMus,60)),B=f.G(1),Ee=f.G(Ie(l.volSep,80)),L.connect(B),[B,Ee].forEach(Y=>{Y.connect(f.maestro),Y.connect(f.casa)});let M=(Y,be)=>{let _e=new Audio,ze=f.G(be);_e.preload="auto",Z.createMediaElementSource(
_e).connect(ze),ze.connect(Y);try{_e.load()}catch{}return{a:_e,g:ze,m:null,src:"",t:0,espera:!1}};de=M(L,0),ce=M(L,0),$=M(Ee,1),ae=M(f.casa,1),[de,ce].forEach(Y=>{Y.a.addEventListener("timeupdate",()=>{Y===y&&!Y.a.loop&&
!Y.a.paused&&!w&&Ye()&&Y.a.duration>20&&Y.a.duration-Y.a.currentTime<Ln+.8&&Oe(ee+1)}),Y.a.addEventListener("ended",()=>{Y===y&&oe()}),Y.a.addEventListener("error",()=>{Y===y&&Y.src&&Y.m&&Q(Y)}),["playing","pause","waiti\
ng"].forEach(be=>Y.a.addEventListener(be,()=>{Y===y&&(Y.espera=be==="waiting",la())}))}),$.a.addEventListener("ended",()=>{pe=0,r()}),$.a.addEventListener("error",()=>{!pe||!$.src||(pe=0,r(),Xe())}),ae.a.addEventListener(
"ended",()=>Ue())}let Ye=()=>l.sola!==!1&&!!me[ee+1]&&!e.hablaLuego(),je=()=>!!(y&&y.m&&!y.a.paused&&!y.a.ended);function Oe(f){let M=me[f];if(!M)return;T(),Ue(),e.empieza();let Y=y===de?ce:de,be=y,_e=je();clearTimeout(Y.
t),w=j=!1,be&&(clearTimeout(be.t),Ve(be.g,0,_e?Ln:.04),be.t=setTimeout(()=>{be.a.pause(),be.m=null,$e()},_e?Ln*1e3+80:60)),y=Y,ee=f,Y.m=M,Y.espera=!0;let ze=p(M);Y.src!==ze||Y.a.error?(Y.src=ze,Y.a.src=ze):Y.a.currentTime>
.2&&(Y.a.currentTime=0),Y.a.loop=Ze(),Ve(Y.g,1,_e?.5:.05);let Je=Y.a.play();Je&&Je.catch(()=>{Y===y&&la()}),o(),be||setTimeout($e,1500)}let Ze=()=>!!l.repite&&!e.hablaLuego();function ie(){y&&(y.a.loop=Ze()),la()}function $e(){
if(!Z||!y)return;let f=y===de?ce:de,M=me[ee+1];if(!M||!f.a.paused)return;let Y=p(M);f.src!==Y&&(f.src=Y,f.a.src=Y)}function Se(){if(je()&&!w){let f=y;clearTimeout(f.t),Ve(f.g,0,.12),f.t=setTimeout(()=>f.a.pause(),140);return}
if(y&&y.m&&y.m===me[ee]&&!y.a.ended&&!y.a.error){T(),e.empieza(),clearTimeout(y.t),w=!1,Ve(y.g,1,.15);let f=y.a.play();f&&f.catch(()=>{}),la();return}Oe(Math.max(ee,0))}function G(){if(!je()||w)return;let f=y;w=!0,clearTimeout(
f.t),Ve(f.g,0,Eo),f.t=setTimeout(()=>{f.a.pause(),f.m=null,w=!1,me[ee+1]&&ee++,o(),e.sinMusica()},Eo*1e3+60),la()}function oe(){if(Ye()){Oe(ee+1);return}y.m=null,me[ee+1]?ee++:j=!0,o(),e.sinMusica()}function Q(f){let M=f.
m;if(f.m=null,f.src="",Te="«"+M.t+"» no se pudo tocar.",De=Date.now()+6e3,M.id&&Xe(),o(),e.hablaLuego()){e.sinMusica();return}l.sola!==!1&&me[ee+1]&&b.e!=="cerrada"&&setTimeout(()=>{!je()&&me[ee+1]&&Oe(ee+1)},900)}let Te="",
De=0;function Re(){if(Ue(),je()){clearTimeout(y.t),w=!1,Ve(y.g,0,.2);let f=y;f.t=setTimeout(()=>f.a.pause(),230)}pe&&(pe=0,$.a.pause(),r())}let Ae=!1,aa=!1;function na(f){if(aa=f,!Z)return;let M=Math.min(f&&l.baja!==!1?.18:
1,pe?.3:1,Ae?.3:1);M!==ne&&(B.gain.setTargetAtTime(M,Z.currentTime,M<ne?Ae?.03:.09:.5),ne=M);let Y=Ie(l.volSep,80)*(f&&l.baja!==!1?.5:1);Y!==ma&&(Ee.gain.setTargetAtTime(Y,Z.currentTime,.1),ma=Y)}let ma=-1,J=f=>{Ae!==f&&
(Ae=f,na(aa))};function ge(){if(!je()||w)return;let f=y;w=!0,clearTimeout(f.t),Ve(f.g,0,1.3),f.t=setTimeout(()=>{f.a.pause(),w=!1,la(),e.sinMusica()},1360),la()}function K(){if(!je()||w)return!1;let f=y,M=f.a,Y=performance.
now(),be=1500;w=!0,clearTimeout(f.t);let _e=ba=>{M.preservesPitch=M.webkitPreservesPitch=M.mozPreservesPitch=ba};_e(!1);let ze=Z.currentTime,Je=f.g.gain;Je.cancelScheduledValues(ze),Je.setValueAtTime(Je.value,ze),Je.setValueAtTime(
1,ze+be/1e3-.35),Je.linearRampToValueAtTime(0,ze+be/1e3);let ua=setInterval(()=>{let ba=(performance.now()-Y)/be;if(ba<1&&y===f&&w){try{M.playbackRate=Math.max(.07,Math.pow(1-ba,1.25))}catch{}return}clearInterval(ua);try{
M.playbackRate=1}catch{}_e(!0),!(ba<1)&&(M.pause(),f.m=null,w=!1,me[ee+1]&&ee++,o(),e.sinMusica())},16);return la(),!0}function re(){let f=me[ee];return je()&&!w?f:!f||j||f.id&&b.e==="cerrada"?null:(Se(),f)}let ke=()=>{me[ee+
1]&&Oe(ee+1)},s=()=>{l.fila=me.filter(f=>f.id).slice(0,80).map(({id:f,t:M,a:Y,s:be,art:_e})=>({id:f,t:M,a:Y,s:be,art:_e})),x()};function _(f){me.push(f),ee<0?ee=0:j&&!je()&&(ee=me.length-1,j=!1),s(),$e(),o()}function U(f){
for(let M of f){if(M.type&&!/^(audio|video)\//.test(M.type))continue;let Y={f:M,t:u(M.name.replace(/\.[^.]+$/,""))||M.name,a:"De este equipo",s:0},be=new Audio;be.preload="metadata",be.onloadedmetadata=()=>{isFinite(be.duration)&&
(Y.s=be.duration,o()),be.removeAttribute("src")},be.src=p(Y),_(Y)}}function E(f){let M=me[f];if(M){if(y&&y.m===M){let Y=y;clearTimeout(Y.t),w=!1,Ve(Y.g,0,.3),Y.m=null,Y.t=setTimeout(()=>{Y.a.pause(),je()||e.sinMusica()},
320)}me.splice(f,1),M.u&&setTimeout(()=>URL.revokeObjectURL(M.u),800),(f<ee||ee>=me.length)&&(ee=me.length?Math.max(ee-1,0):-1),s(),o()}}function ye(f,M){if(M<0||M>=me.length||M===f)return;let Y=me[ee],[be]=me.splice(f,1);
me.splice(M,0,be),ee=me.indexOf(Y),s(),$e(),sa()}let Pe=f=>ye(f,f<ee?ee:ee+1),Ce=!1;function ca(f,M,Y){if(f.button)return;f.preventDefault();let be=f.currentTarget,_e=[...a("lista").children],ze=_e.length>1?Math.abs(_e[1].
offsetTop-_e[0].offsetTop):M.offsetHeight,Je=f.clientY,ua=Y;Ce=!0;try{be.setPointerCapture(f.pointerId)}catch{}M.classList.add("cb-lleva");let ba=Na=>{let za=Na.clientY-Je;M.style.transform=`translateY(${za}px)`,ua=Math.
max(0,Math.min(_e.length-1,Y+Math.round(za/ze))),_e.forEach((He,We)=>{He!==M&&(He.style.transform=We>Y&&We<=ua?`translateY(${-ze}px)`:We<Y&&We>=ua?`translateY(${ze}px)`:"")})},ka=()=>{be.removeEventListener("pointermove",
ba),Ce=!1,ua!==Y?ye(Y,ua):sa()};be.addEventListener("pointermove",ba),be.addEventListener("pointerup",ka,{once:!0}),be.addEventListener("pointercancel",ka,{once:!0})}function sa(){if(Ce)return;let f=a("lista");f.textContent=
"",me.forEach((Y,be)=>{let _e=A("li",be===ee?"on":be<ee?"ya":""),ze=A("button","cb-mango"),Je=A("button","cb-cancion"),ua=A("button","cb-x"),ba=A("span"),ka=be===ee?"Ahora":be===ee+1?"Sigue":"";ze.innerHTML=i.mango,ze.setAttribute(
"aria-label","Mover «"+Y.t+"»: arrastra, o usa las flechas"),ze.onpointerdown=za=>ca(za,_e,be),ze.onkeydown=za=>{let He=za.key==="ArrowUp"?-1:za.key==="ArrowDown"?1:0;if(!He)return;za.preventDefault(),ye(be,be+He);let We=f.
children[Math.max(0,Math.min(me.length-1,be+He))];We&&We.firstChild.focus()};let Na=A("small","",[Y.a,Y.s?Et(Y.s):""].filter(Boolean).join(" · "));if(ka&&Na.prepend(A("em","",ka)),ba.append(A("b","",Y.t),Na),Je.append(ba),
Je.setAttribute("aria-label","Tocar ya «"+Y.t+"»"),Je.onclick=()=>Oe(be),ua.innerHTML=i.quitar,ua.setAttribute("aria-label","Quitar «"+Y.t+"» de la fila"),ua.onclick=()=>E(be),_e.append(ze,Je),!ka&&me.length>2){let za=A(
"button","cb-luego-b","Que siga");za.setAttribute("aria-label","Que «"+Y.t+"» sea la que sigue"),za.onclick=()=>Pe(be),_e.append(za)}_e.append(ua),f.appendChild(_e)});let M=me.reduce((Y,be)=>Y+(be.s||0),0);a("m-cabeza").
hidden=!me.length,h(a("m-total"),Ao(me.length)+(M?" · "+So(M):""))}function la(){let f=me[ee],M=je(),Y=me[ee+1];if(a("mini").hidden=!f||!(M||e.alAire()),a("plato").hidden=!f,a("m-vacia").hidden=!!f,!f)return;h(a("m-que"),
f.t),h(a("m-quien"),Date.now()<De?Te:M&&y.espera?"Cargando…":w?"Bajando…":f.a||"De la radio");let be=a("m-foto"),_e=f.art||"/static/img/generic_song.jpg";be.dataset.de!==_e&&(be.dataset.de=_e,be.src=_e);let ze=a("m-p\
lay"),Je=M&&!w;ze.dataset.va!==String(Je)&&(ze.dataset.va=String(Je),ze.firstChild.innerHTML=Je?i.pausa:i.play,h(ze.lastChild,Je?"Pausa":"Tocar")),a("m-sigue").disabled=!me[ee+1],a("m-parar").disabled=!Je,a("m-repite").setAttribute(
"aria-pressed",String(!!l.repite));let ua=e.hablaLuego()?"Al terminar se abre tu micrófono":l.repite?"Se repite hasta que la pares":Y?l.sola===!1?"Al terminar se detiene. Después: "+Y.t:"Sigue: "+Y.t:"No hay otra despu\
és";h(a("m-luego"),ua);let ba=a("mini-play");ba.dataset.va!==String(Je)&&(ba.dataset.va=String(Je),ba.innerHTML=Je?i.pausa:i.play,ba.setAttribute("aria-label",Je?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!Y,h(a("mini-que"),f.t),le=ua,D()}let o=()=>{sa(),la()},I=!1,le="",m=()=>je()&&isFinite(y.a.duration)?Math.max(0,y.a.duration-y.a.currentTime):0;function D(){let f=me[ee];if(f){let M=y&&y.m===f?y.a:null,Y=M&&isFinite(M.duration)&&
M.duration?M.duration:f.s||0,be=M?M.currentTime:0,_e=a("m-avance");I||(_e.value=Y?Math.round(be/Y*1e3):0,h(a("m-va"),Et(be)),h(a("m-falta"),"-"+Et(Y-be))),_e.disabled=!M,h(a("mini-luego"),(je()?"Quedan "+Et(Y-be):"En pau\
sa")+" · "+le),a("m-falta").dataset.tono=je()&&!l.repite&&Y-be<20?"ojo":""}if(pe){let M=a("pads").querySelector("[aria-pressed=true]"),Y=$.a;M&&Y.duration&&(M.querySelector("i").style.transform=`scaleX(${Y.currentTime/Y.
duration})`,h(M.querySelector("small"),"Quedan "+Math.ceil(Y.duration-Y.currentTime)+" s"))}}setInterval(D,250);let O=new Map,X=()=>(l.sep||[]).slice(0,$t);function r(){let f=a("pads"),M=X();f.textContent="",M.forEach((Y,be)=>{
let _e=A("button","cb-pad");_e.dataset.k=Y.k||"",_e.setAttribute("aria-pressed",String(pe===Y.id)),_e.append(A("i"),A("b","",Y.t),A("small","",[Y.a,Y.s?Math.round(Y.s)+" s":""].filter(Boolean).join(" · "))),be<9&&!v&&_e.
append(A("kbd","",String(be+1))),_e.onclick=()=>g(Y),f.appendChild(_e)}),a("s-volumen").hidden=!M.length,h(a("s-nota"),M.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":b.e==="cerrada"?"Ent\
ra al panel en este navegador para traer los separadores de la radio.":b.e==="lista"?"Elige los que quieras tener a mano.":b.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separ\
adores de la radio…")}function g(f){if(T(),clearTimeout($.t),pe===f.id){pe=0,Ve($.g,0,.25),$.t=setTimeout(()=>$.a.pause(),270),r();return}e.anota("separador",{t:f.t}),pe=f.id,$.g.gain.cancelScheduledValues(0),$.g.gain.
value=1,$.src=O.get(f.id)||p(f),$.a.src=$.src;let M=$.a.play();M&&M.catch(()=>{}),r(),setTimeout(n,400)}let W=!1;async function n(){if(!(W||b.e!=="lista")){W=!0;for(let f of X())if(!O.has(f.id))try{let M=await fetch(p(f));
M.ok&&O.set(f.id,URL.createObjectURL(await M.blob()))}catch{}W=!1}}let b={e:"nada",todas:[],grupos:[],p:null},k=async f=>{let M=await fetch(d+f,{headers:{Accept:"application/json"}});if(M.status===401||M.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!M.ok)throw new Error(String(M.status));return M.json()},z=f=>{let M=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(f||"");if(!M)return{t:u(f)||"Separador",a:"",k:""};let Y=qn(M[2]);return{
t:To(M[3]),a:To(M[1]),k:/fuego/.test(Y)?"fuego":/adorac/.test(Y)?"adoracion":/alabanza/.test(Y)?"alabanza":""}};function N(){return b.e==="cargando"||b.e==="lista"?b.p:(b.e="cargando",se(),b.p=Promise.all([k("files"),k("\
playlists").catch(()=>[])]).then(([f,M])=>{let Y=new Set(M.filter(ze=>ze.is_enabled&&ze.description!==wt).map(ze=>ze.id)),be=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});b.todas=(Array.isArray(f)?f:f.rows||[]).
map(ze=>{let Je=[...new Set((ze.playlists||[]).filter(He=>!Y.size||Y.has(He.id)).map(He=>rr(He.name)).concat(/^10_programas\//i.test(ze.path||"")?["Mis grabaciones"]:[]))],ua=/^10_programas\//i.test(ze.path||""),ba=ua&&(jn(
ze.title)||ze.title),ka=Je.includes("Separadores")?z(ze.title):null,Na=ba||(ka?ka.t:u(ze.title))||String(ze.path||"").split("/").pop().replace(/\.[^.]+$/,""),za=ba?jn(ze.title)?"En vivo":ze.artist||"Tuyo":ka?ka.a:u(ze.artist)||
"";return{id:ze.id,t:Na,a:za,s:ze.length||0,art:ze.art?String(ze.art).replace(/^https?:\/\/[^/]+/,""):"",g:Je,k:ka?ka.k:"",n:ka?ze.artist||"":Na,q:qn([Na,za,ze.title,ze.artist,ze.album].concat(Je).join(" "))}}).sort((ze,Je)=>be.
compare(ze.n,Je.n));let _e=new Map;b.todas.forEach(ze=>ze.g.forEach(Je=>_e.set(Je,(_e.get(Je)||0)+1))),b.grupos=zn.map(ze=>ze[1]).filter(ze=>_e.has(ze)).concat([..._e.keys()].filter(ze=>!zn.some(Je=>Je[1]===ze))).map(ze=>[
ze,_e.get(ze)]),b.e="lista",l.sep||(l.sep=b.todas.filter(ze=>ze.g.includes("Separadores")).slice(0,8).map(ra),x())}).catch(f=>{b.e=f.cerrada?"cerrada":"error"}).then(()=>{se(),r()}))}let F=f=>_({id:f.id,t:f.t,a:f.a,s:f.s}),
P=f=>X().some(M=>M.id===f),V=()=>X().length<$t,ue=f=>{l.sep=X().filter(M=>M.id!==f),x(),r()};function Me(f){return!l.sep&&b.e!=="error"&&b.e!=="cerrada"?(Promise.resolve(N()).then(()=>{l.sep=l.sep||[],Me(f)}),!0):P(f.id)?
!0:V()?(l.sep=X().concat([ra(f)]),x(),r(),n(),!0):!1}let he=()=>{b.e==="lista"&&(b.e="nada",N())};function Ne(f,M){[...me,...X()].forEach(Y=>{Y.id===f&&(Y.t=M)}),s(),o(),r(),he()}function we(f){ue(f);for(let M=me.length-
1;M>=0;M--)me[M].id===f&&E(M);he()}function Xe(){k("playlists").catch(f=>{f.cerrada&&(b.e="cerrada",r(),e.alAire()||c("fila"))})}let oa=()=>{(b.e==="cerrada"||b.e==="error")&&(b.e="nada",N())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&b.e==="cerrada"&&oa()});let ra=({id:f,t:M,a:Y,s:be,k:_e})=>({id:f,t:M,a:Y,s:be,k:_e}),Pa=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},xa="fila",qa="",ga="",Ra=80,Va=null;function c(f){xa=f,qa=f==="sep"?"Separadores":"",ga="",Ra=80,a("busca").value="",a("bib").hidden&&(Va=Pa()?document.activeElement:null),h(a("bib-t"),f==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}oa(),N(),se(),a(v?"bib-x":"busca").focus({preventScroll:!0})}let q=0;function H(f){if(!a(
"bib").hidden&&(Ue(),a("bib").hidden=!0,e.tapar(!1),Va?Va.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!f))try{history.state&&history.state.afBib&&(q++,history.back())}catch{}}let te=()=>q?
(q--,!0):a("bib").hidden?!1:(H(!0),!0),ve=f=>xa==="sep"?X().some(M=>M.id===f.id):me.some(M=>M.id===f.id);function Be(f,M){let Y=ve(M);f.classList.toggle("on",Y);let be=f.querySelector(".cb-signo");be.innerHTML=Y?i.bien:i.
mas,f.querySelector(".cb-cancion").setAttribute("aria-label",(xa==="sep"?Y?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+M.t+"»")}function xe(f){let M=A("li"),Y=A("button","cb-redondo cb-oir"),be=A("button","cb-cancion"),
_e=A("span");return M.dataset.id=f.id,Y.innerHTML=Le===f.id?i.pausa:i.play,Y.setAttribute("aria-label","Oír antes «"+f.t+"», solo tú"),Y.onclick=()=>ya(f),_e.append(A("b","",f.t),A("small","",[f.a,Et(f.s)].filter(Boolean).
join(" · "))),be.append(_e,A("i","cb-signo")),be.onclick=()=>{if(xa==="fila")_({id:f.id,t:f.t,a:f.a,s:f.s,art:f.art});else if(ve(f))l.sep=X().filter(ze=>ze.id!==f.id),x(),r();else if(X().length>=$t){h(a("bib-cuenta"),`C\
aben ${$t}: quita uno para poner otro.`);return}else l.sep=X().concat([ra(f)]),x(),r(),n();Be(M,f),qe()},M.append(Y,be),Be(M,f),M}function qe(){let f=me.length,M=me.reduce((Y,be)=>Y+(be.s||0),0);h(a("bib-cuenta"),b.e!=="\
lista"?"":xa==="sep"?X().length+" de "+$t+" a mano":f?"En tu fila: "+Ao(f)+" · "+So(M):"Toca una canción para agregarla")}function se(){if(a("bib").hidden)return;let f=a("canciones"),M=a("bib-dice"),Y=a("grupos"),be=b.
e==="lista";if(f.textContent="",M.textContent="",Y.textContent="",a("busca").disabled=!be,qe(),!be){let Je=A("p","",b.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":b.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(M.appendChild(Je),b.e==="cerrada"){
let ua=A("a","cb-fuerte","Entrar al panel");ua.href="/login",ua.target="_blank",ua.rel="noopener",M.appendChild(ua)}if(b.e!=="cargando"){let ua=A("button","cb-suave",b.e==="cerrada"?"Ya entré":"Intentar otra vez");ua.onclick=
()=>{oa()},M.appendChild(ua)}return}[["",b.todas.length]].concat(b.grupos).forEach(([Je,ua])=>{let ba=A("button","",(Je||"Todas")+" "+ua);ba.setAttribute("aria-pressed",String(Je===qa)),ba.onclick=()=>{qa=Je,Ra=80,se(),f.
scrollTop=0},Y.appendChild(ba)});let _e=qn(ga).split(/\s+/).filter(Boolean),ze=b.todas.filter(Je=>(!qa||Je.g.includes(qa))&&_e.every(ua=>Je.q.includes(ua)));ze.length||M.appendChild(A("p","",ga?`No encuentro «${ga}»${qa?
" en "+qa:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),ze.slice(0,Ra).forEach(Je=>f.appendChild(xe(Je))),f.dataset.hay=String(ze.length>Ra)}a("canciones").addEventListener("scroll",f=>{let M=f.currentTarget;
if(M.dataset.hay==="true"&&M.scrollTop+M.clientHeight>M.scrollHeight-500){let Y=M.scrollTop;Ra+=80,se(),M.scrollTop=Y}},{passive:!0});function Ke(){a("canciones").querySelectorAll("li").forEach(f=>{let M=Number(f.dataset.
id)===Le;f.firstChild.innerHTML=M?i.pausa:i.play,f.firstChild.classList.toggle("on",M)})}function ya(f){if(T(),Le===f.id){Ue();return}Le=f.id,ae.src=p(f),ae.a.src=ae.src;let M=ae.a.play();M&&M.catch(()=>{}),Ke(),h(a("bib\
-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+f.t+"». Esto no sale al aire.")}function Ue(){Le&&(Le=0,ae.a.pause(),Ke(),qe())}a("m-vol").value=l.volMus==null?60:l.volMus,
a("s-vol").value=l.volSep==null?80:l.volSep,a("m-baja").checked=l.baja!==!1,a("m-sola").checked=l.sola!==!1,a("m-play").onclick=Se,a("m-sigue").onclick=()=>Oe(ee+1),a("m-parar").onclick=G,a("m-repite").onclick=()=>{l.repite=
!l.repite,x(),ie()},a("mini-play").onclick=Se,a("mini-otra").onclick=()=>Oe(ee+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=f=>{l.volMus=Number(f.target.value),x(),Z&&L.gain.setTargetAtTime(l.volMus/100,
Z.currentTime,.03)},a("s-vol").oninput=f=>{l.volSep=Number(f.target.value),x()},a("m-baja").onchange=f=>{l.baja=f.target.checked,x()},a("m-sola").onchange=f=>{l.sola=f.target.checked,x(),la()},a("m-avance").oninput=f=>{let M=y&&
y.a;if(!M||!isFinite(M.duration))return;I=!0;let Y=Number(f.target.value)/1e3*M.duration;h(a("m-va"),Et(Y)),h(a("m-falta"),"-"+Et(M.duration-Y))},a("m-avance").onchange=f=>{let M=y&&y.a;I=!1,M&&isFinite(M.duration)&&(M.currentTime=
Math.min(Number(f.target.value)/1e3*M.duration,M.duration-1))},a("m-vaciar").onclick=()=>{let f=je()?y.m:null;for(let M=me.length-1;M>=0;M--)me[M]!==f&&E(M);f||(ee=-1,o())},a("m-radio").onclick=()=>c("fila"),a("s-elige").
onclick=()=>c("sep"),a("archivos").onchange=f=>{U(f.target.files),f.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>H(),a("bib").addEventListener("click",f=>{f.target.id==="cb-bib"&&H()});let ea=0;a("busca").
oninput=f=>{clearTimeout(ea);let M=f.target.value.trim();ea=setTimeout(()=>{ga=M,Ra=80,se(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=f=>{f.key==="Enter"&&f.target.blur()},a("m-foto").onerror=f=>{let M=f.target;
M.src.indexOf("generic_song")<0&&(M.src="/static/img/generic_song.jpg")};function ta(f){if(!a("bib").hidden)return f.key==="Escape"?(H(),!0):!1;if(f.key===" "&&me.length&&!Pa())return f.preventDefault(),document.activeElement&&
document.activeElement.blur(),Se(),!0;let M=/^[1-9]$/.test(f.key)?X()[Number(f.key)-1]:null;return M?(g(M),!0):!1}return o(),r(),setTimeout(N,700),{conectar:Ge,nivelar:na,agachar:J,hacerSitio:ge,frenar:K,seguirla:re,otra:ke,
alternar:Se,callar:Re,alDia:ie,queda:m,precargar:n,tecla:ta,atras:te,cerrar:H,abierta:()=>!a("bib").hidden,meter:F,ponerSep:Me,quitarSep:ue,tieneSep:P,hayHueco:V,refrescar:he,renombrar:Ne,olvidar:we,cancion:()=>je()&&!w?
y.m:null,separador:()=>pe,_:()=>({lista:me.map(f=>f.t),i:ee,suena:je(),bib:b.e,todas:b.todas.length,va:y?y.a.currentTime:0,nivel:ne,guardados:O.size,plato:y===de?"A":y===ce?"B":""})}}var xo="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Gt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Do=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],qo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},sr=[["platillo","Platillo","",{}]],zo=([e,a,i,S],l)=>Object.assign({id:e,
n:a,d:i,g:l},l==="fondos"?{fondo:!0}:{},S),sn=Object.keys(qo).flatMap(e=>qo[e].map(a=>zo(a,e))).concat(sr.map(e=>zo(e,"")));var Pn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',lr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',_n=12,cr=30*1048576,_o=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Pn}Favoritos</button>${Gt.map(([a,i,S])=>`<button type="button" \
data-grupo="${a}" data-k="${S}" aria-pressed="false">${i}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Pn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${lr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Po(e){let{$:a,O:i,recordar:S,motor:l,movil:x}=e,
T=window.AF_SONIDOS||xo,u=null,v,d,p,A,h,Z=!1,L="",B=!1,Ee=[],de=null,ce=0,$=new Map,ae=new Map,y=new Set,w=new Map,j=new Set,ne=()=>i.favs||Do,pe=new Map(sn.map(m=>[m.id,m])),Le=m=>pe.get(m)||Ee.find(D=>D.id===m),me=(m,D,O)=>{
let X=u.currentTime,r=m.gain,g=r.value;r.cancelScheduledValues(X),r.setValueAtTime(g,X),r.linearRampToValueAtTime(D,X+O)},ee=m=>Math.pow(m/80,1.5),Ie=()=>ee(i.volSon==null?80:i.volSon),Ve=()=>.55*ee(i.volFon==null?80:i.volFon);
function Ge(m,D){u=m.ctx,v=m.G,h=D,d=v(Ie()),p=v(Ve()),A=v(1),d.connect(h),p.connect(A),A.connect(h);let O=v(1);return d.connect(O),A.connect(O),O}let Ye=m=>new Promise((D,O)=>{let X=u.decodeAudioData(m,D,O);X&&X.then&&X.
then(D,O)});async function je(m){if(m.mio)return m.blob.arrayBuffer();let D=T+(m.archivo||m.id)+".mp3",O=null;try{O=await caches.open("af-sonidos");let r=await O.match(D);if(r)return r.arrayBuffer()}catch{}let X=await fetch(
D,{credentials:"omit"});if(!X.ok)throw new Error(String(X.status));return O&&O.put(D,X.clone()).catch(()=>{}),X.arrayBuffer()}function Oe(m){if($.has(m)){let X=$.get(m);return $.delete(m),$.set(m,X),Promise.resolve(X)}if(ae.
has(m))return ae.get(m);let D=Le(m),O=je(D).then(Ye).then(X=>{ae.delete(m),j.delete(m),$.set(m,X);let r=x?26:70;if(D.fondo)for(let g of $.keys())g!==m&&Le(g)&&Le(g).fondo&&!w.has(g)&&$.delete(g);for(let g of $.keys()){if($.
size<=r)break;!w.has(g)&&!ne().includes(g)&&$.delete(g)}return X},X=>{throw ae.delete(m),X});return ae.set(m,O),O}let Ze=0;function ie(){if(!u||Ze)return;let m=ne().concat(J().map(D=>D.id),x?[]:sn.map(D=>D.id)).find(D=>{
let O=Le(D);return O&&!O.fondo&&!$.has(D)&&!j.has(D)});m&&(Ze=1,Oe(m).catch(()=>{j.add(m)}).then(()=>{Ze=0,setTimeout(ie,30)}))}async function $e(m){let D=Le(m);if(D){if(l(),w.has(m)){D.remate&&!w.get(m).cae?Q(m):oe(m);return}
if(y.delete(m)){E(m);return}if(D.frena&&e.frenar&&!Z&&e.frenar()){ye(m,1.5);return}if(!$.has(m)){y.add(m),j.delete(m),E(m);let O=Date.now();try{await Oe(m)}catch{let r=y.delete(m);j.add(m),E(m),r&&U("«"+D.n+"» no se pud\
o bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!y.delete(m))return;if(Date.now()-O>(D.fondo?9e3:2500)){E(m),U("«"+D.n+"» ya está listo. Tócalo otra vez.");return}}Se(D,$.get(m)),D.remate&&Oe(D.remate).
catch(()=>{})}}function Se(m,D){!Z&&!m.fondo&&e.anota("sonido",{t:m.n,g:m.mio?"Los míos":(Gt.find(g=>g[0]===m.g)||[])[1]});let O=u.createBufferSource(),X=v(m.fondo?0:m.gana||1),r={n:O,g:X,s:m,t:0};if(O.buffer=D,O.connect(
X),X.connect(m.fondo?p:d),m.vuelta||m.fondo){let[g,W]=m.vuelta||[0,D.duration];O.loop=!0,O.loopStart=g,O.loopEnd=W}if(m.fondo){for(let[g,W]of w)W.s.fondo&&oe(g,1.4);Z||(e.calla(),i.ultFon=m.id,S()),me(X,m.gana||1,.9),O.start(
0,m.vuelta?m.vuelta[0]:0)}else O.start(),O.loop||(r.t=setTimeout(()=>G(m.id,r),D.duration*1e3),r.cola=setTimeout(()=>{r.cae=!0,De()},Math.max(150,(D.duration-Math.min(1.2,D.duration*.3))*1e3)));w.set(m.id,r),r.desde=Date.
now(),r.dura=O.loop?0:D.duration,De(),E(m.id),e.pintar()}let G=(m,D)=>{if(w.get(m)===D){w.delete(m);try{D.g.disconnect()}catch{}De(),E(m),e.pintar()}};function oe(m,D){let O=w.get(m);if(!O)return;clearTimeout(O.t),clearTimeout(
O.cola);let X=D||(O.s.fondo?1.6:.16);me(O.g,0,X),w.delete(m),setTimeout(()=>{try{O.n.stop(),O.g.disconnect()}catch{}},X*1e3+60),De(),E(m),e.pintar()}function Q(m){let D=Le(m).remate;oe(m,.12),Oe(D).then(O=>Se(Object.assign(
{},Le(D),{id:m}),O)).catch(()=>{})}let Te=m=>{y.clear();for(let D of[...w.keys()])oe(D,m);re()},De=()=>e.agachar(!Z&&[...w.values()].some(m=>!m.s.fondo&&!m.cae));function Re(m){if(!u)return;let D=(m?.42:1)*([...w.values()].
some(O=>!O.s.fondo&&!O.cae)?.5:1);D!==de&&(A.gain.setTargetAtTime(D,u.currentTime,de==null||D<de?.12:.6),de=D)}let Ae=()=>{for(let m of w.values())if(m.s.fondo)return m.s;return null},aa=()=>Le(i.ultFon)&&Le(i.ultFon).fondo?
i.ultFon:"fondo-oracion";async function na(){if(!Ae()){let m=aa(),D=await Oe(m);Ae()||Se(Le(m),D)}return Ae()}let ma=m=>{let D=Ae();D&&oe(D.id,m||1.6)};function J(){return L==="favoritos"?ne().map(Le).filter(Boolean):L===
"mios"?Ee:sn.filter(m=>m.g===L)}let ge=m=>m.mio?"mio":(Gt.find(D=>D[0]===m.g)||[])[2],K=m=>y.has(m.id)?"Cargando…":j.has(m.id)?"No se pudo bajar":w.has(m.id)&&m.remate&&!w.get(m.id).cae?"Toca: platillo":w.has(m.id)&&m.
fondo?"Sonando":m.d||"";function re(){let m=a("sonidos"),D=J(),O=ne();m.textContent="",m.dataset.elige=String(B),D.forEach((r,g)=>{let W=document.createElement("button"),n=(k,z)=>{let N=document.createElement(k);return z&&
(N.textContent=z),W.append(N),N};W.type="button",W.className="cb-pad",W.dataset.sonido=r.id,W.dataset.k=ge(r),r.fondo&&(W.dataset.fondo=""),n("i"),n("b",r.n),n("small");let b=n("em");if(b.innerHTML=Pn,b.hidden=!O.includes(
r.id)||L==="favoritos",L==="favoritos"&&!x&&g<9&&!B&&n("kbd","⇧"+(g+1)),W.onclick=()=>B?Ce(r.id):$e(r.id),m.append(W),B&&r.mio){let k=document.createElement("div");k.className="cb-mio",k.innerHTML='<input type="text" m\
axlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[z,N]=k.querySelectorAll("input");z.value=
r.n,N.checked=!!r.fondo,z.onchange=()=>{r.n=z.value.trim()||r.n,sa(r)},N.onchange=()=>{oe(r.id),r.fondo=N.checked,sa(r)},k.lastChild.onclick=()=>la(r),m.append(k)}E(r.id)});let X=L==="mios"&&!Ee.length?"Aquí van los tuyo\
s: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":L==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":B?"Toca los que quieras te\
ner a mano. Hasta "+_n+".":L==="favoritos"&&!D.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(s),_(X),a("son-elige").setAttribute("aria-pressed",String(B)),a("son-elige").lastChild.textContent=
B?"Listo":L==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.grupo===L)))}let ke="",s=0,_=m=>{ke=m;let D=a("son-nota");
D.dataset.tono="",D.textContent=m,D.hidden=!m},U=(m,D)=>{let O=a("son-nota");O.hidden=!1,O.dataset.tono=D||"",O.textContent=m,clearTimeout(s),s=setTimeout(()=>_(ke),6e3)};function E(m){let D=a("sonidos").querySelector('[\
data-sonido="'+m+'"]'),O=Le(m);if(!D||!O)return;let X=w.get(m),r=D.firstChild;if(D.setAttribute("aria-pressed",String(!!X)),D.toggleAttribute("data-espera",y.has(m)),D.toggleAttribute("data-sigue",!!X&&!X.dura),D.querySelector(
"small").textContent=K(O),r.style.transition="none",r.style.transform="",X&&X.dura){let g=(Date.now()-X.desde)/1e3;r.style.transform=`scaleX(${Math.min(1,g/X.dura)})`,r.offsetWidth,r.style.transition="transform "+Math.max(
0,X.dura-g)+"s linear",r.style.transform="scaleX(1)"}}let ye=(m,D)=>{let O=a("sonidos").querySelector('[data-sonido="'+m+'"]');O&&(O.setAttribute("aria-pressed","true"),setTimeout(()=>E(m),D*1e3))},Pe=m=>{L=m,i.grupoSon=
m,S(),re(),ie()};function Ce(m){let D=ne().slice(),O=D.indexOf(m);if(O>=0)D.splice(O,1);else if(D.length>=_n){U("Ya tienes "+_n+". Quita uno para poner otro.","ojo");return}else D.push(m);i.favs=D,S();let X=a("sonidos").
scrollTop;re(),a("sonidos").scrollTop=X}let ca=(m,D)=>new Promise((O,X)=>{let r=indexedDB.open("af-cabina",1);r.onupgradeneeded=()=>r.result.createObjectStore("sonidos",{keyPath:"id"}),r.onerror=()=>X(r.error),r.onsuccess=
()=>{let g=r.result,W=g.transaction("sonidos",m),n=D(W.objectStore("sonidos"));W.oncomplete=()=>{g.close(),O(n&&n.result)},W.onabort=W.onerror=()=>{g.close(),X(W.error)}}}),sa=({id:m,n:D,d:O,fondo:X,gana:r,blob:g,cuando:W})=>ca(
"readwrite",n=>n.put({id:m,n:D,d:O,fondo:X,gana:r,blob:g,cuando:W,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function la(m){oe(m.id),Ee=Ee.filter(D=>D!==m),$.delete(m.id),i.favs&&(i.favs=i.favs.
filter(D=>D!==m.id),S()),re(),await ca("readwrite",D=>D.delete(m.id)).catch(()=>{})}function o(m){let D=m.getChannelData(0),O=m.numberOfChannels>1?m.getChannelData(1):D,X=Math.round(m.sampleRate*.4),r=0,g=0;for(let W=0;W<
D.length;W+=X>>1){let n=0,b=Math.min(D.length,W+X);for(let k=W;k<b;k++){let z=D[k],N=O[k];n+=z*z+N*N;let F=Math.max(Math.abs(z),Math.abs(N));F>g&&(g=F)}r=Math.max(r,n/(2*X))}return Math.min(6,.26/(Math.sqrt(r)+1e-6),1.3/
(g+1e-6))}async function I(m){l();let D=0,O=null;for(let X of m){if(X.size>cr){U("«"+X.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Preparando «"+X.name+"»…");try{let r=await Ye(await X.arrayBuffer()),g="\
mio-"+Date.now().toString(36)+D,W=(X.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);O={id:g,n:W.charAt(0).toUpperCase()+W.slice(1),d:r.duration<60?Math.max(1,Math.round(
r.duration))+" s":Math.round(r.duration/60)+" min",fondo:r.duration>45,gana:o(r),blob:X,cuando:Date.now(),mio:!0},await sa(O),Ee.push(O),$.set(g,r),D++}catch{U("«"+X.name+"» no se pudo abrir: no parece un archivo de son\
ido.","mal");return}}D&&(L="mios",i.grupoSon=L,S(),re(),le(),U(D===1?"«"+O.n+"» quedó en «Míos».":D+" sonidos quedaron en «Míos»."))}ca("readonly",m=>m.getAll()).then(m=>{Ee=(m||[]).sort((D,O)=>D.cuando-O.cuando),
re()}).catch(()=>{});function le(){let m=a("son-g"),D=m.querySelector("[aria-pressed=true]");D&&m.scrollTo({left:D.offsetLeft-m.offsetLeft-(m.clientWidth-D.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(m=>{m.onclick=()=>{Pe(m.dataset.grupo),le()}}),a("son-elige").onclick=()=>{B=!B,re()},a("son-mas").querySelector("input").onchange=m=>{let D=[...m.target.files];m.target.value="",D.length&&I(D)},
a("e-vol").value=i.volSon==null?80:i.volSon,a("e-vol").oninput=m=>{i.volSon=Number(m.target.value),S(),u&&d.gain.setTargetAtTime(Ie(),u.currentTime,.03)},a("e-fon").value=i.volFon==null?80:i.volFon,a("e-fon").oninput=m=>{
i.volFon=Number(m.target.value),S(),u&&p.gain.setTargetAtTime(Ve(),u.currentTime,.03)},L=["favoritos",...Gt.map(m=>m[0])].includes(i.grupoSon)?i.grupoSon:"favoritos",re(),{conectar:Ge,preparar:ie,tocar:$e,parar:oe,pararTodo:Te,
pararFondo:ma,nivelar:Re,fondo:Ae,acompana:na,alistarFondo:()=>Oe(aa()).catch(()=>{}),suenan:()=>w.size,largo:()=>[...w.values()].some(m=>!m.dura||m.dura>2.5),probar:m=>{Z=m,Te(.05)},favorito:m=>{let D=ne()[m];D&&$e(D)},
_:()=>({vivos:[...w.keys()],hechos:$.size,pide:[...y],fallo:[...j],grupo:L,favs:ne(),mios:Ee.map(m=>({id:m.id,n:m.n,gana:m.gana,fondo:m.fondo})),fondo:(Ae()||{}).id||"",volumen:d?d.gain.value:0,baja:A?A.gain.value:1})}}var Oo=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],ur=["Suave","Normal","Fuerte"],No=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${_o(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Oo.map(([a,i,S])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${i}</b><small>${S}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${ur.map((a,i)=>`<button type="button" data-fuerza="${i}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,dr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Rn=new WeakMap;async function Ro(e){if(!Rn.has(e)){let a=URL.createObjectURL(new Blob([dr],{type:"text/javas\
cript"}));Rn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Rn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function fr(e,a){let i=Math.
round(a*e.sampleRate),S=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let x=S.getChannelData(l),T=0;for(let u=0;u<i;u++){let v=u/i,d=.5*Math.pow(1-v,1.5)+.05;T+=(Math.random()*2-1-T)*d,x[u]=T/Math.sqrt(d)*Math.pow(
10,-3*v)*Math.min(1,u/500)}}return S}function pr(e){let a=e.sampleRate*3,i=e.createBuffer(1,a,e.sampleRate),S=i.getChannelData(0);for(let l=0;l<a;l++)S[l]=(Math.random()*2-1)*.1;for(let l=0;l<46;l++){let x=Math.floor(Math.
random()*(a-300)),T=Math.pow(Math.random(),3)*1.6+.25;for(let u=0;u<120;u++)S[x+u]+=(Math.random()*2-1)*T*Math.exp(-u/16)}return i}var mr=e=>{let a=new Float32Array(1025);for(let i=0;i<1025;i++)a[i]=Math.tanh(e*(i/512-1))/
Math.tanh(e);return a};function br(e,a,i,S){let l=L=>{let B=e.createGain();return B.gain.value=L,B},x=l(1),T=l(1),u=[],v=(L,B,Ee,de)=>{let ce=e.createBiquadFilter();return ce.type=L,ce.frequency.value=B,Ee!=null&&(ce.Q.value=
Ee),de!=null&&(ce.gain.value=de),ce},d=(...L)=>{L.reduce((B,Ee)=>(B.connect(Ee),Ee))},p=(L,B)=>{let Ee=e.createDynamicsCompressor();return Ee.threshold.value=L,Ee.knee.value=10,Ee.ratio.value=B,Ee.attack.value=.004,Ee.release.
value=.16,Ee},A=L=>{let B=e.createWaveShaper();return B.curve=mr(L),B.oversample="2x",B},h=!1,Z=.06;if(a==="locutor")d(x,v("lowshelf",160,null,[3,5,7][i]),v("peaking",390,1,[-2,-3,-4][i]),v("peaking",3300,.9,[2.5,4,5.5][i]),
v("highshelf",9500,null,[1,2,3][i]),p(-30,4),l([.8,.72,.64][i]),T);else if(a==="templo"){h=!0,Z=3.2;let L=e.createDelay(.1),B=e.createConvolver();L.delayTime.value=.022,B.buffer=fr(e,3),d(x,L,v("highpass",220),v("lowpass",
5200),B,l([.45,.85,1.5][i]),T)}else if(a==="eco"){h=!0,Z=4;let L=e.createDelay(1),B=l([.3,.42,.55][i]),Ee=v("lowpass",3200),de=v("highpass",240);L.delayTime.value=.33,d(x,Ee,de,L,l([.34,.5,.68][i]),T),L.connect(B),B.connect(
Ee)}else if(a==="telefono")d(x,v("highpass",430),v("highpass",430),v("lowpass",3e3),v("lowpass",3e3),v("peaking",1700,1,5),p(-26,6),l([1.4,2.2,3.4][i]),A([1.2,2,3.2][i]),l([.66,.39,.26][i]),T);else if(a==="antigua"){let L=e.
createDelay(.05),B=e.createOscillator(),Ee=l(5e-4),de=e.createBufferSource(),ce=l([.1,.17,.28][i]),$=v("highpass",520);L.delayTime.value=.008,B.frequency.value=.9,B.connect(Ee),Ee.connect(L.delayTime),B.start(),de.buffer=
pr(e),de.loop=!0,de.start(),d(x,p(-28,5),l([1.8,2.8,4.4][i]),A([1.6,2.6,4][i]),L,$,v("highpass",520),v("lowpass",2500),v("lowpass",2500),v("peaking",1150,1.1,4),l([.56,.4,.31][i]),T),de.connect(ce),ce.connect($),u.push(B,
de)}else a==="profunda"&&(S.parameters.get("r").value=[.87,.8,.73][i],d(x,S,v("lowshelf",170,null,3),v("peaking",2600,.8,3),l(.8),T),Z=.08);return{e:x,s:T,seco:h,cola:Z,quitar:()=>{u.forEach(L=>{try{L.stop()}catch{}});try{
T.disconnect(),a==="profunda"&&S.disconnect()}catch{}}}}function Io({anota:e,$:a,O:i,recordar:S,motor:l,pintar:x,yo:T,movil:u,mesa:v}){let d=null,p,A,h,Z,L,B=!1,Ee=0,de=!1,ce={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},$={id:"natural",rama:null,grave:null},ae=()=>B?$:ce,y=Po({$:a,O:i,recordar:S,motor:l,movil:u,pintar:x,agachar:ie=>v().agachar(ie),frenar:()=>v().frenar(),calla:()=>v().hacerSitio(),anota:e}),w=(ie,$e)=>a("p-v\
oz").querySelectorAll(ie).forEach($e),j=ie=>{let $e=(i.fuerza||{})[ie];return $e==null?1:$e},ne=(ie,$e,Se)=>{let G=d.currentTime,oe=ie.gain,Q=oe.value;oe.cancelScheduledValues(G),oe.setValueAtTime(Q,G),oe.linearRampToValueAtTime(
$e,G+Se)};function pe(ie){d=ie.ctx,p=ie.G,A=p(1),ce.seco=p(1),ce.sale=p(1),h=p(1),Z=p(1),L=p(1),$.seco=p(1),$.sale=p(0),A.connect(ce.seco),ce.seco.connect(ce.sale),ce.sale.connect(Z),Z.connect(L),$.seco.connect($.sale),$.
sale.connect(L),h.connect(ie.maestro);let $e=y.conectar(ie,h);return d.audioWorklet?Ro(d).then(Se=>{ce.grave=Se,ce.id==="profunda"&&me(ce)}).catch(Le):Le(),ce.id!=="natural"&&me(ce),{entra:A,sale:ce.sale,oreja:L,sonidos:$e}}
let Le=()=>{de=!0,w("[data-voz=profunda]",ie=>{ie.hidden=!0}),ae().id==="profunda"&&ee("natural")};function me(ie){if(!d)return;let $e=ie.rama;if(ie.rama=null,$e)try{ne($e.e,0,.03),$e.seco||ne($e.s,0,.03),setTimeout(()=>{
(!ie.rama||ie.rama.id!=="profunda"||$e.id!=="profunda")&&$e.quitar();try{A.disconnect($e.e)}catch{}},$e.cola*1e3+60)}catch{}if(ie.id!=="natural"&&(ie.id!=="profunda"||ie.grave)){if($e&&$e.id==="profunda"&&ie.id==="profun\
da"){ie.rama=$e,ie.grave.parameters.get("r").value=[.87,.8,.73][j(ie.id)],ne($e.e,1,.03),ne($e.s,1,.03);return}ie.rama=br(d,ie.id,j(ie.id),ie.grave),ie.rama.id=ie.id,ie.rama.e.gain.value=0,A.connect(ie.rama.e),ie.rama.s.
connect(ie.sale),ne(ie.rama.e,1,.03)}ne(ie.seco,!ie.rama||ie.rama.seco?1:0,.03)}function ee(ie){let $e=ae();ie===$e.id||ie==="profunda"&&de||($e.id=ie,B||(i.voz=ie,S()),me($e),Oe(),x())}function Ie(ie){if(ie!==B){if(l(),
clearTimeout(Ee),y.probar(ie),B=ie,ie)$.id=ce.id,A.connect($.seco),!$.grave&&!de&&Ro(d).then($e=>{$.grave=$e,B&&$.id==="profunda"&&me($)}).catch(()=>{}),me($),ne(h,0,.01);else{$.id="natural",me($);try{A.disconnect($.seco)}catch{}
Ee=setTimeout(()=>ne(h,1,.03),260)}ne($.sale,ie?1:0,.04),ne(Z,ie?0:1,.04),Oe(),x()}}let Ve=()=>{let ie=$.id;Ie(!1),ee(ie)};function Ge(ie,$e){let Se=0,G=0,oe="",Q=!1,Te=0,De=0;ie.addEventListener("pointerdown",Ae=>{Ae.button||
(l(),oe=ae().id,Q=!1,G=performance.now(),Te=Ae.clientX,De=Ae.clientY,clearTimeout(Se),Se=setTimeout(()=>{Q=!0,ee($e)},Ae.pointerType==="mouse"?0:80))});let Re=Ae=>{if(!G)return;clearTimeout(Se);let aa=performance.now()-G>
450;G=0,Ae.type==="pointercancel"?Q&&ee(oe):ee(aa?oe:oe===$e?"natural":$e)};ie.addEventListener("pointermove",Ae=>{G&&performance.now()-G<350&&Math.hypot(Ae.clientX-Te,Ae.clientY-De)>14&&Re({type:"pointercancel"})}),ie.addEventListener(
"pointerup",Re),ie.addEventListener("pointercancel",Re),ie.addEventListener("contextmenu",Ae=>Ae.preventDefault()),ie.addEventListener("click",Ae=>{Ae.detail===0&&(l(),ee(ae().id===$e?"natural":$e))})}let Ye="";function je(ie){
if(ie){if(Ye)return;Ye=ae().id==="eco"?"natural":ae().id,l(),ee("eco")}else Ye&&(ee(Ye),Ye="")}function Oe(){let ie=T(),$e=ae();w("[data-voz]",Ae=>Ae.setAttribute("aria-pressed",String(Ae.dataset.voz===$e.id))),a("fuerza").
hidden=$e.id==="natural",w("[data-fuerza]",Ae=>Ae.setAttribute("aria-pressed",String(Number(Ae.dataset.fuerza)===j($e.id))));let Se=a("e-prueba"),G=a("e-sacar"),oe=B?ie.oye?"Probando: solo tú lo oyes":"Probando. Enciend\
e «Oírme en mis audífonos»":ie.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",Q=ie.graba?"Ponerlo":"Sacar al aire",Te=Q+": "+Ze($.id);Se.hidden=!ie.aire,Se.firstChild.checked=B,Se.dataset.si=
String(B),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(B),Se.querySelector("small").textContent!==oe&&(Se.querySelector("small").textContent=oe),G.hidden=!B||$.id===ce.id,G.setAttribute("aria-label",Te),
G.textContent!==Q&&(G.textContent=Q);let De="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ie.aire||ie.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Re=a("e-dice");Re.textContent!==
De&&(Re.textContent=De),a("e-probar").hidden=ie.aire||!ie.abierto}w("[data-voz]",ie=>{ie.dataset.voz==="natural"?ie.onclick=()=>ee("natural"):Ge(ie,ie.dataset.voz)}),w("[data-fuerza]",ie=>{ie.onclick=()=>{i.fuerza=Object.
assign({},i.fuerza,{[ae().id]:Number(ie.dataset.fuerza)}),S(),me(ae()),Oe()}}),a("e-prueba").firstChild.onchange=ie=>Ie(ie.target.checked),a("e-sacar").onclick=Ve;function Ze(ie){return(Oo.find($e=>$e[0]===ie)||[])[1]}return Oe(),
{conectar:pe,son:y,dejarPrueba:()=>{B&&Ie(!1)},tecla:je,pintar:Oe,voz:ee,activa:()=>ce.id,nombre:()=>Ze(ce.id),quitar:()=>{Ie(!1),ee("natural")},acabo:()=>{Ie(!1),y.pararTodo(.3),ce.id!=="locutor"&&ee("natural")},_:()=>({
activa:ae().id,enAire:ce.id,prueba:B,nivel:j(ae().id),son:y._(),grave:!!ce.grave,aire:h?h.gain.value:1})}}var hr=[1875,2344,2812],On=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,vr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Bo=e=>new Promise(a=>setTimeout(a,e)),Vo=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function gr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),i=a?a[1]:e,S=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+i:(On.test(i)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(i)?"Parlantes":i)+(S?" · "+S:"")}function Uo({$:e,O:a,recordar:i,motor:S,suave:l,hoja:x,cerrarHoja:T,avisar:u,pintar:v,abrirMic:d,yo:p}){let A=null,h=null,Z=null,L=null,B=!1,Ee=!1,de=!1,ce="",$="",ae="",y=0,w=[],j=()=>a.
volOido==null?100:a.volOido,ne=(E,ye)=>{E.textContent!==ye&&(E.textContent=ye)};function pe(E){A=E.ctx,h=E.G(1),Z=E.G(0),L=E.G(j()/100);let ye=E.limitador();return E.voz.connect(Z),Z.connect(h),h.connect(ye),ye.connect(L),
L.connect(A.destination),Ve(),h}function Le(E){E=E.filter(Pe=>Pe.kind==="audiooutput"&&Pe.label);let ye=E.find(Pe=>Pe.deviceId==="default");w=E.filter(Pe=>Pe.deviceId&&!/^(default|communications)$/.test(Pe.deviceId)).map(
Pe=>({id:Pe.deviceId,t:Pe.label,n:gr(Pe.label),base:!!ye&&ye.label.endsWith(Pe.label)})),Ve()}let me=()=>w.find(E=>E.id===a.salida)||w.find(E=>E.base)||{id:"",t:"",n:""},ee=()=>w.length>1&&!!(A&&A.setSinkId),Ie=()=>[a.salida||
""].concat(p().mics.map(E=>E.id),w.map(E=>E.id)).join("|");async function Ve(){if(!A||!A.setSinkId)return;let E=w.some(ye=>ye.id===a.salida)?a.salida:"";if(A.sinkId!==E){try{await A.setSinkId(E)}catch{if(E)try{await A.setSinkId(
"")}catch{}}A.state!=="running"&&A.resume().catch(()=>{})}}let Ge=E=>{E.setSinkId&&w.some(ye=>ye.id===a.salida)&&E.setSinkId(a.salida).catch(()=>{})};function Ye(E,ye){let Pe=(ca,sa)=>{let la=document.createElement("opti\
on");la.value=ca,la.textContent=sa,E.appendChild(la)},Ce=w.find(ca=>ca.base);Pe("",Ce?Ce.n+" (la de este equipo)":"La de este equipo"),w.forEach(ca=>{ca!==Ce&&Pe(ca.id,ca.n)}),E.value=w.some(ca=>ca.id===a.salida&&ca!==Ce)?
a.salida:"",E.onchange=async()=>{a.salida=E.value,i(),ce="",B&&l(Z,0,.005),await Ve(),ye()}}let je=()=>{let E=p().flujo;return!!E&&E.getAudioTracks()[0].getSettings().echoCancellation===!0},Oe=()=>Ee||B||!!a.oirme&&!de,Ze=()=>{
p().flujo&&a.modo!=="mesa"&&!je()&&!Oe()&&d(!0)};async function ie(E){if(Ee||p().ocupado)return;if(B){a.oirme=!1,i(),Se();return}a.oirme=!0,i(),Ee=!0,de=!1,S(),v();let ye="";try{if((!p().flujo||je())&&!await d(!!p().flujo))
return;ye=p().fase==="lista"?await G():ce===Ie()||On.test(me().t)?"bien":"aire"}finally{Ee=!1,v()}ye==="bien"?$e():ye==="bocina"?(de=!0,Ze(),E?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):oe("bocina")):
ye==="aire"?oe("aire"):E||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function $e(){p().flujo&&(B=!0,de=!1,ce=Ie(),na=Ae=K=ge=0,Re.length=0,l(Z,1,.04),v(),setTimeout(
v,1600))}function Se(){B=!1,Z&&l(Z,0,.008),v(),p().fase==="lista"&&Ze()}async function G(){for(let le=0;le<12&&!p().senal;le++)await Bo(100);if(!p().senal)return"sordo";let E=p().crudo,ye=new Float32Array(E.frequencyBinCount),
Pe=A.sampleRate/E.fftSize,Ce=hr.map(le=>Math.round(le/Pe)),ca=A.currentTime+.14,sa=[];E.smoothingTimeConstant=0,Ce.forEach((le,m)=>{let D=A.createOscillator(),O=A.createGain(),X=ca+m*.17;D.frequency.value=le*Pe,O.gain.setValueAtTime(
0,X),O.gain.linearRampToValueAtTime(.13,X+.012),O.gain.setValueAtTime(.13,X+.09),O.gain.exponentialRampToValueAtTime(4e-4,X+.27),D.connect(O),O.connect(A.destination),D.start(X),D.stop(X+.3)});for(let le=performance.now()+
1250;performance.now()<le;await Bo(15))E.getFloatFrequencyData(ye),sa.push({t:A.currentTime,nota:Ce.map(m=>Math.max(ye[m-1],ye[m],ye[m+1])),lado:Ce.map(m=>Math.max(ye[m-5],ye[m+5]))});if(sa.length<20)return"sordo";let la=le=>le.
sort((m,D)=>m-D)[le.length>>1],o=a.fuga&&a.fuga.con===Ie()?Math.min(-40,a.fuga.db+8):-66,I=0;y=-99;for(let le=0;le<.6;le+=.015){let m=Ce.map((D,O)=>{let X=ca+O*.17+le,r=sa.filter(n=>n.t>=X+.02&&n.t<=X+.1),g=sa.filter(n=>n.
t>=X-.075&&n.t<=X-.01);if(!r.length||!g.length)return 0;let W=la(r.map(n=>n.nota[O]));return W>o&&W-la(r.map(n=>n.lado[O]))>8&&W-la(g.map(n=>n.nota[O]))>8?W:0}).filter(Boolean);m.length>I&&(I=m.length,y=Math.min(...m),ae=
I+" de 3, "+Math.round(y)+" dB, "+Math.round(le*1e3)+" ms")}return I||(ae="ninguno"),I>1?"bocina":"bien"}function oe(E){let ye=()=>{T(),a.oirme=!1,i()},Pe=()=>{T(),B&&(B=!1,l(Z,0,.008)),ie()},Ce=()=>{T(),de=!1,je()?d(!0).
then($e):$e()},[ca,sa,la]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra ve\
z.</p>",[["Ahora no",ye],["Sí, son audífonos",()=>{a.fuga={con:Ie(),db:Math.round(y)},i(),Ce()}],["Probar otra vez",Pe,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",p().fase==="graba"?"<p>Estás grabando. Si tu v\
oz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{ye(),Ze()}],["Sí, oírme",Ce,"fuerte"]]],nada:["Si no te \
oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(p().fase==="lista"?"<li>Toca «Probar»: suenan\
 tres toques suaves.</li>":"")+"</ul>",p().fase==="lista"?[["Cerrar",T],["Probar",Pe,"fuerte"]]:[["Entendido",T,"fuerte"]]]}[E];x(ca,sa+(ee()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-\
nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),la),e("salida")&&Ye(e("salida"),()=>{(E!=="aire"||On.test(me().t))&&Pe()})}function Q(){$||($=Ie()),B&&l(Z,0,.005)}function Te(){let E=$!==
Ie();if($="",Ve(),!E){B&&l(Z,1,.05);return}let ye=B;B=!1,ce="",de=!1,v(),p().fase==="lista"?a.oirme&&p().flujo&&setTimeout(()=>{!B&&a.oirme&&ie(!0)},700):ye&&(u("Cambiaron tus audífonos. Cuando los tengas puestos, toca «\
Oírme»."),de=!0,Ze())}let De=new Float32Array(512),Re=[],Ae=0,aa=0,na=0,ma=0,J=0,ge=0,K=0;function re(E){if(!B){Re.length=0;return}let ye=p().crudo;ye.smoothingTimeConstant=0,ye.getFloatFrequencyData(De);let Pe=8,Ce=1e-12,
ca=0;for(let o=8;o<420;o++)Ce+=Math.pow(10,De[o]/10),De[o]>De[Pe]&&(Pe=o);let sa=10*Math.log10(Ce);if(na){if(E-na>150&&(J=Math.min(J,sa)),E-na<560)return;if(na=0,Re.length=0,Ae=-30,J>ma-10){ge=E+Math.min(9e4,4e3*Math.pow(
3,K++)),l(Z,1,.05);return}B=!1,de=!0,ce="",v(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ze();return}Re.push(sa),Re.length>12&&Re.shift(),ma=Re.reduce((o,I)=>o+I,0)/Re.length;for(let o=Pe-
2;o<=Pe+2;o++)ca+=Math.pow(10,De[o]/10);Ae=De[Pe]>-34&&ca>.8*Ce&&Math.abs(Pe-aa)<2?Ae+1:Math.min(Ae,0),aa=Pe;let la=E>ge&&Re.length===12&&ma>-42&&Math.max(...Re)-Math.min(...Re)<8;(Ae>=4||la)&&(la||(ma=sa),na=E,J=0,l(Z,0,
.004))}let ke=()=>vr.test(me().t)||!!A&&(A.baseLatency||0)+(A.outputLatency||0)>.15;function s(){let E=e("oirme"),ye=p();E.setAttribute("aria-checked",String(B)),E.dataset.prueba=String(Ee),ne(E.querySelector("b"),Ee?"Un\
 momento…":B?"Te estás oyendo":"Oírme en mis audífonos"),ne(E.querySelector("small"),Ee?ye.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":B?ye.mudo?ye.fase==="graba"?"Solo tú: tu voz no se gra\
ba":"Solo tú: los oyentes no te escuchan":ke()?"Sin cable te llega un poco tarde":ye.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!B&&j()===
100,e("oido-no").hidden=!B}e("oirme").onclick=()=>ie(),e("oido-no").onclick=()=>oe("nada"),e("voido").value=j(),e("voido").oninput=E=>{a.volOido=Number(E.target.value),i(),L&&l(L,a.volOido/100,.03)};let _=null,U=null;return{
conectar:pe,leer:Le,por:Ge,oye:()=>B,sinEco:Oe,alternar:ie,antes:Q,cambio:Te,vigilar:re,pintar:s,revisar:Ve,abierto:()=>{a.oirme&&!B&&p().fase==="lista"&&ie(!0)},cerrado:()=>{B=!1,Z&&l(Z,0,.008)},_:()=>{h&&!_&&(_=A.createAnalyser(),
_.fftSize=2048,L.connect(_),U=new Float32Array(2048));let E=0;if(_){_.getFloatTimeDomainData(U);for(let ye of U)E=Math.max(E,Math.abs(ye))}return{si:B,probando:Ee,bocina:de,eco:je(),oye:E,medida:ae,sale:me().n,salidas:w.
map(ye=>ye.n)}}}}function yr(){let a=new DataView(new ArrayBuffer(160044)),i=(S,l)=>{for(let x=0;x<l.length;x++)a.setUint8(S+x,l.charCodeAt(x))};i(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),i(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),i(36,"data"),a.setUint32(40,8e4*2,!0);for(let S=0;S<8e4;S++)a.setInt16(44+S*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Ho(e){let a=null,i=!1,S=null,l=0,x=0,T=0,u=null,v="",d=!1;function p(){a||(a=new Audio(URL.createObjectURL(yr())),a.loop=!0,a.addEventListener("pause",()=>{
i&&setTimeout(()=>{i&&a.paused&&a.play().catch(()=>{})},250)})),i=!0,a.play().catch(()=>{}),h()}function A(){i=!1,a&&a.pause(),L(),u=null,d=!1,v="";let ae=navigator.mediaSession;if(ae)try{ae.metadata=null,ae.playbackState=
"none",["play","pause","nexttrack"].forEach(y=>ae.setActionHandler(y,null))}catch{}}function h(){let ae=navigator.mediaSession;if(!ae||!i)return;let y=e.yo(),w=y.cancion?"Suena «"+y.cancion.t+"»":y.mudo?"Micrófono cerr\
ado":"Tu micrófono está abierto";if(w!==v){v=w;try{ae.metadata=new MediaMetadata({title:"Estás al aire",artist:w,album:"Avivando el Fuego Radio",artwork:[{src:y.cancion&&y.cancion.art||e.foto}]}),ae.playbackState="pla\
ying",ae.setActionHandler("play",()=>e.mesa().alternar()),ae.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),ae.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function Z(){try{let ae=URL.
createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),y=new Worker(ae);y.onmessage=Ee,S=()=>{y.terminate(),URL.revokeObjectURL(ae)}}catch{let y=setInterval(Ee,200);S=()=>clearInterval(
y)}}let L=()=>{S&&(S(),S=null)};function B(){u={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},l=0,T=Date.now(),d=!1,S||Z()}function Ee(){let ae=Date.now(),y=e.yo();if(!u||!y.aire){L();return}e.mirar(),h();
let w=Math.min(ae-T,2e3);if(T=ae,!u.cedida){if(y.suena||y.voz){l=0,u.fondoEn&&!y.voz&&e.son().fondo()&&ae-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=w,l=l||ae,ae-l>(e.
movil?100:1500)&&ae>x&&de(ae)}}function de(ae){x=ae+4e3,e.sinPrueba();let y=u.canciones.length<40&&e.mesa().seguirla();if(y){u.canciones[u.canciones.length-1]!==y.t&&u.canciones.push(y.t),x=ae+1500;return}let w=u;e.son().
acompana().then(j=>{u!==w||!j||(u.fondo=j.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===w&&!u.cedida&&e.yo().aire&&(u.cedida=!0,e.ceder())})}function ce(){L();let ae=u;if(u=null,!ae)return null;if(ae.cedida){let y=()=>{d=
!!e.son().fondo(),e.retomar()};e.son().acompana().then(y,y)}else d=!!ae.fondo&&!!e.son().fondo();return ae}function $(){d&&(d=!1,e.son().pararFondo(5))}return{sostener:p,soltar:A,rotular:h,sale:B,vuelve:ce,habla:$,_:()=>({
puesto:i,suena:!!a&&!a.paused,r:u,sueltaFondo:d,dicho:v})}}var Fo={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Nn=["guion","mensajes","reportes"],In=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Fo[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,$o=()=>In("guion","Abriendo tu guion…"),Go=()=>In("mensajes","Abr\
iendo los mensajes…"),Qo=()=>In("reportes","Abriendo tus reportes…");function Wo(e){let{$:a}=e,i={guion:null,mensajes:null,reportes:null},S=!1,l=!1,x=0,T=0,u=0,v="",d=0,p={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function A(y){let w=i[y];if(w&&!w.fallo)return;let j=a("p-"+y),ne=j.querySelector(".cb-marco-dice");w&&w.f.remove();let pe=document.createElement("iframe"),Le=i[y]={f:pe,hola:!1,fallo:!1,t:0};pe.title=Fo[y],
pe.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",pe.src=e.web+"/cabina/"+y+"?incrustado=cabina",ne.hidden=!1,ne.firstChild.textContent="Abriendo "+p[y]+"…",ne.lastChild.hidden=!0;let me=()=>{Le.
hola||i[y]!==Le||(Le.fallo=!0,ne.hidden=!1,ne.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+p[y]+".",ne.lastChild.hidden=!1)};Le.t=setTimeout(()=>{Le.cargo||me()},15e3),
pe.onload=()=>{fetch(pe.src,{mode:"no-cors",credentials:"omit"}).then(()=>{Le.cargo=!0,Le.fallo=!1,ne.hidden=!0,y==="mensajes"&&setTimeout(()=>{i[y]===Le&&!Le.hola&&(Le.sinHola=!0,Ee())},2500)},()=>{clearTimeout(Le.t),me()})},
j.append(pe)}let h=(y,w)=>{let j=i[y];if(j&&(j.hola||w.tipo==="guarda"))try{j.f.contentWindow.postMessage(Object.assign({af:"cabina"},w),e.web)}catch{}};window.addEventListener("message",y=>{if(y.origin!==e.web||!y.data)
return;let w=y.data.af,j=i[w];if(!j||y.source!==j.f.contentWindow)return;let ne=y.data;if(ne.tipo==="hola")j.hola=!0,j.fallo=!1,clearTimeout(j.t),a("p-"+w).querySelector(".cb-marco-dice").hidden=!0,h(w,{tipo:"hola"}),h(w,
de()),h(w,{tipo:"visible",si:e.seVe(w)}),w==="mensajes"&&Ee();else if(w==="mensajes"&&ne.tipo==="guardado"){let pe=Z.get(ne.id);if(!pe)return;Z.delete(ne.id),clearTimeout(pe.t),ne.ok?pe.si(ne.datos):pe.no({motivo:ne.motivo||
"no"})}else w==="reportes"&&ne.tipo==="pide"?e.trae(String(ne.que||""),ne.datos||{}).then(pe=>h(w,{tipo:"trae",id:ne.id,ok:!0,datos:pe}),pe=>h(w,{tipo:"trae",id:ne.id,ok:!1,motivo:pe&&pe.cerrada?"cerrada":pe&&pe.motivo||
(navigator.onLine===!1?"red":"no")})):w==="guion"&&ne.tipo==="voz"?(S=!!ne.quiero,S&&h(w,{tipo:"voz",hablando:l})):w==="guion"&&ne.tipo==="pantalla"?e.pantalla(!!ne.completa):w==="mensajes"&&ne.tipo==="sin-leer"?e.sinLeer(
Math.max(0,Math.min(999,Number(ne.cuantos)||0))):w==="mensajes"&&ne.tipo==="ir"&&ne.parte==="guion"&&(A("guion"),e.ver("guion"))}),Nn.forEach(y=>{a("p-"+y).querySelector("[data-otra-vez]").onclick=()=>A(y)});let Z=new Map,
L=0;function B(y,w,j){return A("mensajes"),new Promise((ne,pe)=>{let Le=++L,me={si:ne,no:pe,que:y,datos:w,ida:!1};Z.set(Le,me),Ee(),me.t=setTimeout(()=>{Z.delete(Le);let ee=i.mensajes;pe({motivo:ee&&ee.cargo&&!ee.hola?"s\
esion":"red"})},j||25e3)})}function Ee(){let y=i.mensajes;y&&(y.hola||y.sinHola)&&Z.forEach((w,j)=>{w.ida||(w.ida=!0,h("mensajes",{tipo:"guarda",id:j,que:w.que,datos:w.datos}))})}let de=()=>Object.assign({tipo:"estado"},
e.yo());function ce(){if(!i.guion&&!i.mensajes&&!i.reportes)return;let y=e.yo(),w=[y.alAire,y.desde,y.microfono,y.cancion].join("|"),j=Date.now();if(w===v&&!(y.cancion&&j-d>5e3))return;v=w,d=j;let ne=de();Nn.forEach(pe=>h(
pe,ne))}function $(y){if(!S)return;let w=Date.now();y?(x=x||w,T=w):l||(x=0);let j=l;!l&&x&&w-x>=150?l=!0:l&&w-T>=700&&(l=!1,x=0),(l!==j||l&&w-u>1e3)&&(u=w,h("guion",{tipo:"voz",hablando:l}))}function ae(y){for(let w of Nn){
let j=y.includes(w),ne=a("p-"+w);j&&A(w),ne.dataset.si!==String(j)&&(ne.dataset.si=String(j),ne.setAttribute("aria-hidden",String(!j)),h(w,{tipo:"visible",si:j}))}}return{abrir:A,mostrar:ae,estado:ce,voz:$,correo:B,sesion:()=>{
let y=i.mensajes;return!!(y&&y.hola)},_:()=>({guion:!!i.guion,mensajes:!!i.mensajes,reportes:!!(i.reportes&&i.reportes.hola),cartas:Z.size,holaG:!!(i.guion&&i.guion.hola),holaM:!!(i.mensajes&&i.mensajes.hola),habla:l,quiereVoz:S})}}function Jo(){let e=[],a=!1,i=0,S=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(l){e.push(l),S()},cerrar(l){let x=e.lastIndexOf(l);x<0||(e.splice(x,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let T=!1;try{T=history.state&&history.state.af}catch{}T&&(i++,setTimeout(()=>{i=0},700),history.back())},0))},atras(){if(i)return i--,!0;if(!e.length)return a=!1,!1;a=!1;let l=e.pop();return l()===!1&&e.push(l),e.length&&
S(),!0},hay:()=>e.length}}var cn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},at=(e,a)=>e==="ogg"?.02:cn[e].cuadro/a;async function Vn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(Zo(a,e))).supported)return a}catch{}return null}var Zo=(e,a)=>({codec:cn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:cn[e].
kbps*1e3});function Un(e,a,i,S){let l=0,x=new AudioEncoder({error:S,output:(T,u)=>{let v=u&&u.decoderConfig&&u.decoderConfig.description,d=new Uint8Array(T.byteLength);T.copyTo(d),i(d,v?new Uint8Array(v.buffer?v.buffer.slice(
v.byteOffset,v.byteOffset+v.byteLength):v.slice(0)):null)}});return x.configure(Zo(e,a)),{poner(T){let u=T.length/2,v=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
l/a*1e6),data:T});l+=u,x.encode(v),v.close()},cola:()=>x.encodeQueueSize,turno:()=>new Promise(T=>{x.addEventListener("dequeue",T,{once:!0}),setTimeout(T,400)}),acabar:()=>x.flush().then(()=>{try{x.close()}catch{}}),cerrar:()=>{
try{x.close()}catch{}}}}function Yo(e){let a=Math.tan(Math.PI*1681.974450955533/e),i=.7071752369554196,S=Math.pow(10,3.999843853973347/20),l=Math.pow(S,.4996667741545416),x=1+a/i+a*a,T=[(S+l*a/i+a*a)/x,2*(a*a-S)/x,(S-l*a/
i+a*a)/x,2*(a*a-1)/x,(1-a/i+a*a)/x];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,v=1+a/u+a*a,d=[1,-2,1,2*(a*a-1)/v,(1-a/u+a*a)/v],p=new Float64Array(4);return A=>{let h=T[0]*A+p[0];return p[0]=T[1]*A-T[3]*
h+p[1],p[1]=T[2]*A-T[4]*h,A=h,h=d[0]*A+p[2],p[2]=d[1]*A-d[3]*h+p[3],p[3]=d[2]*A-d[4]*h,h}}function Hn(e,a){let i=Yo(a),S=Yo(a),l=at(e,a)*a,x=0,T=0,u=0,v=l,d=0,p={pico:[],fuerza:[],ahora:0,poner(A){let h=A.length/2;for(let Z=0;Z<
h;Z++){let L=A[Z],B=A[h+Z],Ee=Math.max(L<0?-L:L,B<0?-B:B);Ee>x&&(x=Ee);let de=i(L),ce=S(B);T+=de*de+ce*ce,u++,d++,d>=v&&(p.pico.push(wr(x)),p.fuerza.push(T/u),p.ahora=x,x=T=u=0,v+=l)}}};return p}var wr=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Fn=e=>e?(e-255)/3:-90;function $n(e,a,i=0,S=e.length){let l=Math.max(1,Math.round(.4/a)),x=Math.max(1,Math.round(.1/a)),T=[],u=h=>-.691+10*Math.log10(h||1e-12);if(S-i<l){
let h=0;for(let Z=i;Z<S;Z++)h+=e[Z];return u(h/Math.max(1,S-i))}for(let h=i;h+l<=S;h+=x){let Z=0;for(let L=0;L<l;L++)Z+=e[h+L];T.push(Z/l)}let v=h=>h.reduce((Z,L)=>Z+L,0)/h.length,d=T.filter(h=>u(h)>-70);if(!d.length)return-90;
let p=u(v(d))-10,A=d.filter(h=>u(h)>p);return u(v(A.length?A:d))}function Ko(e,a){let i=0;for(let u of e)u>i&&(i=u);if(Fn(i)<-50)return[0,e.length];let S=Math.max(117,i-114),l=u=>e[u]>S&&(e[u+1]>S||e[u-1]>S),x=0,T=e.length-
1;for(;x<T&&!l(x);)x++;for(;T>x&&!l(T);)T--;return[Math.max(0,x-Math.round(.12/a)),Math.min(e.length,T+1+Math.round(.35/a))]}function Er(e,a){let i=Math.round(e*.005),S=1-Math.exp(-1/(e*.12)),l=new Float32Array(i),x=new Float32Array(
i),T=new Float32Array(i).fill(1),u=new Float32Array(i).fill(1),v=0,d=i,p=1,A=1,h=-1,Z=0;return(L,B,Ee,de,ce,$)=>{for(let ae=0;ae<Ee;ae++){let y=Math.max(Math.abs(L[ae]),Math.abs(B[ae])),w=y>a?a/y:1;if(u[v]=w,w<=A)A=w,h=Z+
i;else if(Z>=h){A=1;for(let ne=0;ne<i;ne++)u[ne]<A&&(A=u[ne]);h=A<1?Z+1:Z+i}p=A<p?A:p+(A-p)*S,d+=p-T[v],T[v]=p;let j=d/i;de[$+ae]=l[v]*j,ce[$+ae]=x[v]*j,l[v]=L[ae],x[v]=B[ae],v=(v+1)%i,Z++}}}async function ei({f:e,hz:a,desc:i,
tramos:S,gana:l,cuadros:x,alir:T,sigue:u}){e==="ogg"&&(a=48e3);let v=Math.round(at(e,a)*a),d=at(e,a)*1e6,p=Math.round(a*.005),A=Math.round(a*.008),h=Er(a,.89),Z={datos:[],tam:[],desc:i},L=[],B=0,Ee=0,de=[],ce=null,$=0,ae=p,
y=0,w=0,j=0;for(let[ee,Ie]of S){let Ve=Math.min(ee,2);L.push({d:(B+Ve)*v,h:(B+Ve+Ie-ee)*v}),B+=Ve+Ie-ee,Ee+=(Ie-ee)*v}let ne=ee=>{ce=ce||ee},pe=Un(e,a,(ee,Ie)=>{Z.tam.push(ee.length),de.push(ee),Ie&&(Z.desc=Ie),e==="m4a"&&
de.length>1500&&(Z.datos.push(new Blob(de)),de=[])},ne),Le=(ee,Ie,Ve)=>{let Ge=new Float32Array(Ve),Ye=new Float32Array(Ve);h(ee,Ie,Ve,Ge,Ye,0);let je=Math.min(ae,Ve),Oe=Math.min(Ve-je,Ee-$);if(ae-=je,Oe<=0)return;let Ze=new Float32Array(
Oe*2);Ze.set(Ge.subarray(je,je+Oe)),Ze.set(Ye.subarray(je,je+Oe),Oe),$+=Oe,pe.poner(Ze)},me=new AudioDecoder({error:ne,output:ee=>{try{let Ie=ee.numberOfFrames,Ve=Math.round(ee.timestamp*a/1e6),Ge=new Float32Array(Ie),Ye=new Float32Array(
Ie);for(ee.copyTo(Ge,{planeIndex:0,format:"f32-planar"}),ee.copyTo(Ye,{planeIndex:ee.numberOfChannels>1?1:0,format:"f32-planar"});y<L.length&&L[y].h<=Ve;)y++;for(let je=y;je<L.length&&L[je].d<Ve+Ie;je++){let Oe=L[je],Ze=Math.
max(0,Oe.d-Ve),ie=Math.min(Ie,Oe.h-Ve),$e=Oe.h-Oe.d;if(!(ie<=Ze)){for(let Se=Ze;Se<ie;Se++){let G=Ve+Se-Oe.d,oe=G<A||$e-G<=A?Math.min(1,(G+1)/A,($e-G)/A)*l:l;Ge[Se]*=oe,Ye[Se]*=oe}Le(Ge.subarray(Ze,ie),Ye.subarray(Ze,ie),
ie-Ze)}}}catch(Ie){ne(Ie)}finally{ee.close()}}});me.configure({codec:cn[e].codec,sampleRate:a,numberOfChannels:2,...i?{description:i}:{}});for(let[ee,Ie]of S)for await(let Ve of x(ee-Math.min(ee,2),Ie)){if(ce||u&&!u())break;
for(me.decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(j*d),duration:Math.round(d),data:Ve})),j++,me.decodeQueueSize>40&&await new Promise(Ge=>{me.addEventListener("dequeue",Ge,{once:!0}),setTimeout(Ge,400)});pe.
cola()>40&&!ce;)await pe.turno();T&&performance.now()-w>120&&(w=performance.now(),T(j/B),await new Promise(Ge=>setTimeout(Ge)))}if(!ce)try{await me.flush()}catch(ee){ne(ee)}try{me.close()}catch{}if(ce||u&&!u())throw pe.cerrar(),
ce||new Error("parado");for(;$<Ee;)Le(new Float32Array(1024),new Float32Array(1024),1024);if(await pe.acabar(),ce)throw ce;return Z.datos=Z.datos.concat(de),Z}var ot=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),ai=e=>new TextEncoder().
encode(e),nt=(...e)=>Uint8Array.from(e),xt=(...e)=>{let a=new Uint8Array(e.length*2),i=new DataView(a.buffer);return e.forEach((S,l)=>i.setUint16(l*2,S)),a},Sa=(...e)=>Bn(e),Bn=e=>{let a=new Uint8Array(e.length*4),i=new DataView(
a.buffer);for(let S=0;S<e.length;S++)i.setUint32(S*4,e[S]);return a},mt=(...e)=>{let a=new Uint8Array(e.reduce((S,l)=>S+l.length,0)),i=0;for(let S of e)a.set(S,i),i+=S.length;return a},wa=(e,...a)=>{let i=mt(...a);return mt(
Sa(i.length+8),ot(e),i)},Xo=[65536,0,0,0,65536,0,0,0,1073741824],ln=48;function Gn({hz:e,desc:a,tam:i,partes:S,d:l={}}){let x=i.length,T=x*1024/e,u=Math.round(T*1e3),v=i.reduce((ae,y)=>ae+y,0),d=Math.round(v*8/Math.max(T,
.1)),p=(ae,y)=>mt(nt(ae,128,128,128,y.length),y),A=wa("esds",Sa(0),p(3,mt(xt(1),nt(0),p(4,mt(nt(64,21,0,0,0),Sa(Math.round(d*1.3),d),p(5,a))),p(6,nt(2))))),h=Math.ceil(x/ln),Z=x%ln,L=[];h-(Z?1:0)>0&&L.push(1,ln,1),Z&&L.push(
h,Z,1);let B=(ae,y)=>y?wa(ae,wa("data",Sa(1,0),ai(y))):nt(),Ee=wa("udta",wa("meta",Sa(0),wa("hdlr",Sa(0,0),ot("mdirappl"),Sa(0,0),nt(0)),wa("ilst",B("©nam",l.titulo),B("©ART",l.artista),B("©alb",l.album),B("©day",l.fecha)))),
de=ae=>{let y=new Array(h),w=ae;for(let j=0,ne=0;j<h;j++){y[j]=w;for(let pe=0;pe<ln&&ne<x;pe++)w+=i[ne++]}return wa("moov",wa("mvhd",Sa(0,0,0,1e3,u,65536),xt(256,0),Sa(0,0,...Xo,0,0,0,0,0,0,2)),wa("trak",wa("tkhd",Sa(7,0,
0,1,0,u,0,0),xt(0,0,256,0),Sa(...Xo,0,0)),wa("mdia",wa("mdhd",Sa(0,0,0,e,x*1024),xt(21956,0)),wa("hdlr",Sa(0,0),ot("soun"),Sa(0,0,0),ot("Sonido\0")),wa("minf",wa("smhd",Sa(0,0)),wa("dinf",wa("dref",Sa(0,1),wa("url ",Sa(1)))),
wa("stbl",wa("stsd",Sa(0,1),wa("mp4a",nt(0,0,0,0,0,0),xt(1),Sa(0,0),xt(2,16,0,0),Sa(e*65536),A)),wa("stts",Sa(0,1,x,1024)),wa("stsc",Sa(0,L.length/3,...L)),wa("stsz",Sa(0,0,x),Bn(i)),wa("stco",Sa(0,h),Bn(y)))))),Ee)},ce=wa(
"ftyp",ot("M4A "),Sa(0),ot("M4A mp42isom")),$=ce.length+de(0).length+8;return new Blob([ce,de($),Sa(v+8),ot("mdat"),...S],{type:"audio/mp4"})}var Sr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let i=a<<24;for(let S=0;S<
8;S++)i=i&2147483648?i<<1^79764919:i<<1;e[a]=i>>>0}return e})();function Qn({hz:e,desc:a,cuadros:i,d:S={}}){let l=(Date.now()&2147483647)>>>0,x=[],T=0,u=(B,Ee,de)=>{let ce=[];for(let j of de){let ne=j.length;for(;ne>=255;)
ce.push(255),ne-=255;ce.push(ne)}let $=new Uint8Array(27+ce.length+de.reduce((j,ne)=>j+ne.length,0)),ae=new DataView($.buffer);$.set(ot("OggS")),$[5]=B,ae.setUint32(6,Ee>>>0,!0),ae.setUint32(10,Math.floor(Ee/4294967296),
!0),ae.setUint32(14,l,!0),ae.setUint32(18,T++,!0),$[26]=ce.length,$.set(ce,27);let y=27+ce.length;for(let j of de)$.set(j,y),y+=j.length;let w=0;for(let j=0;j<$.length;j++)w=(w<<8^Sr[(w>>>24^$[j])&255])>>>0;ae.setUint32(
22,w,!0),x.push($)},v=B=>nt(B&255,B>>8&255,B>>16&255,B>>24&255),d=a&&a.length>=19?a[10]|a[11]<<8:312,p=B=>{let Ee=ai(B);return mt(v(Ee.length),Ee)},A=[["TITLE",S.titulo],["ARTIST",S.artista],["ALBUM",S.album],["DATE",S.fecha]].
filter(B=>B[1]).map(B=>p(B[0]+"="+B[1]));u(2,0,[mt(ot("OpusHead"),nt(1,2,d&255,d>>8),v(e),nt(0,0,0))]),u(0,0,[mt(ot("OpusTags"),p("Cabina"),v(A.length),...A)]);let h=[],Z=0,L=0;return i.forEach((B,Ee)=>{let de=Math.floor(
B.length/255)+1;(Z+de>250||h.length>=50)&&(u(0,L*960,h),h=[],Z=0),h.push(B),Z+=de,L++,Ee===i.length-1&&u(4,L*960,h)}),new Blob(x,{type:"audio/ogg"})}var Tr=3,ti=90,Ar=3*3600,Mr=-14,kr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,oi=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,ii=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,ri='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',si=e=>`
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
  </div></div>`;function Cr(){let e={piezas:new Map,trozos:new Map},a=null,i=!1,S=()=>a||(a=new Promise((T,u)=>{let v=indexedDB.open("af-grabaciones",1);v.onerror=()=>u(v.error),v.onblocked=()=>u(new Error("ocupada")),v.
onupgradeneeded=()=>{v.result.createObjectStore("piezas",{keyPath:"id"}),v.result.createObjectStore("trozos",{keyPath:["id","k"]})},v.onsuccess=()=>{let d=v.result;d.onclose=()=>{a=null},d.onversionchange=()=>{d.close(),
a=null},T(d)}}).catch(T=>{throw a=null,T})),l=async(T,u,v)=>{let d=await S();return new Promise((p,A)=>{let h=d.transaction(T,u),Z=v(h);h.oncomplete=()=>p(Z&&Z.result),h.onabort=h.onerror=()=>A(h.error||new Error("no se \
guardó"))})},x=T=>IDBKeyRange.bound([T,0],[T,1e9]);return{sinDisco:()=>i,pieza:T=>(i?Promise.resolve(e.piezas.set(T.id,T)):l(["piezas"],"readwrite",u=>u.objectStore("piezas").put(T))).catch(u=>{throw i=!0,e.piezas.set(T.
id,T),u}),trozo:(T,u)=>i?(e.trozos.set(T.id+":"+T.k,T),Promise.resolve()):l(["piezas","trozos"],"readwrite",v=>(v.objectStore("trozos").put(T),v.objectStore("piezas").put(u))),enMemoria(T){e.trozos.set(T.id+":"+T.k,T)},async piezas(){
let T=[];try{T=await l(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return T.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(T){let u=[];try{u=await l(["trozos"],"readonly",
d=>d.objectStore("trozos").getAll(x(T)))}catch{}let v=[...e.trozos.values()].filter(d=>d.id===T&&!u.some(p=>p.k===d.k));return u.concat(v).sort((d,p)=>d.k-p.k)},async borrar(T){e.piezas.delete(T),[...e.trozos.keys()].forEach(
u=>{u.indexOf(T+":")===0&&e.trozos.delete(u)});try{await l(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(x(T)),u.objectStore("piezas").delete(T)))}catch{}}}}var Qt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),i=Math.floor(e/60)%60;return(a?a+":"+String(i).padStart(2,"0"):i)+":"+String(e%60).padStart(2,"0")},Wt=e=>e.reduce((a,[i,S])=>a+S-i,0);function Wn(e,a,i){let S=[],l=0;for(let[x,T]of e){let u=Math.max(a-l,0),
v=Math.min(i-l,T-x);v>u&&S.push([x+u,x+v]),l+=T-x}return S}var ni=e=>e.reduce((a,[i,S])=>{let l=a[a.length-1];return S>i&&(l&&l[1]===i?l[1]=S:a.push([i,S])),a},[]);function li(e){let{$:a,I:i,O:S,recordar:l}=e,x=Cr(),T=(o,I)=>{
o.textContent!==I&&(o.textContent=I)},u=null,v="vivo",d=null,p=[],A=new WeakSet,h=!1;async function Z(){if(!(h||u)){h=!0;try{await L()}finally{h=!1}}}async function L(){e.faltar("");let o=await B();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let I=e.yo();if(!I.flujo&&!I.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?Ee(o):e.esperarVoz(
()=>Ee(o))}async function B(){let o=e.motor(),I=await Vn(o.sampleRate);if(I)return{ctx:o,f:I,hz:o.sampleRate};let le=await Vn(48e3);if(!le)return null;try{return d=d||new AudioContext({sampleRate:48e3}),{ctx:d,f:le,hz:48e3,
puente:!0}}catch{return null}}function Ee(o){let I=3,le=0;e.mesa().cerrar();let m=()=>{clearTimeout(le),e.pronto(!1),e.cerrarHoja()},D=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(D?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(D?[["Abri\
r mi micrófono",()=>{m(),e.habla(),Z()}]]:[]).concat([["Todavía no",m]]));let O=()=>{if(a("hoja").hidden){e.pronto(!1);return}let X=a("cuenta");X&&(X.textContent=I),I-- >0?le=setTimeout(O,1e3):(m(),de(o))};O()}async function de({
ctx:o,f:I,hz:le,puente:m}){let D=new Date;e.faltar(""),e.motor(),m&&o.resume().catch(()=>{});try{if(!A.has(o)){let X=URL.createObjectURL(new Blob([kr],{type:"text/javascript"}));await o.audioWorklet.addModule(X),URL.revokeObjectURL(
X),A.add(o)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let O=u={p:{id:"g"+D.getTime().toString(36),creada:D.getTime(),late:Date.now(),estado:"graba",
f:I,hz:le,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};O.mide=Hn(I,le),O.cada=Math.round(Tr/at(I,le)),$(O),O.nodo=
new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),O.nodo.port.onmessage=X=>{if(X.data==="fin"){O.fin&&O.fin();return}if(!O.
cerrado){O.mide.poner(X.data);try{O.com.poner(X.data)}catch(r){ae(O,r)}}},O.nada=o.createGain(),O.nada.gain.value=0,O.de=m?o.createMediaStreamSource(e.chorro()):e.nodo(),O.de.connect(O.nodo),O.nodo.connect(O.nada),O.nada.
connect(o.destination),e.fase("graba"),O.nodo.port.postMessage(1),e.atras.abrir(ce),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),x.pieza(O.p).catch(()=>y(O)),e.despierta(),e.pintar()}
let ce=()=>(ee(),!1),$=o=>{o.com=Un(o.p.f,o.p.hz,(I,le)=>{le&&!o.p.desc&&(o.p.desc=le),o.tam.push(I.length),o.buf.push(I),o.buf.length>=o.cada&&w(o)},I=>ae(o,I))};function ae(o,I){o.mal||u!==o||(o.mal=String(I&&I.message||
I),ne().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function y(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sig\
ue, pero no cierres la página hasta guardarla en la radio."))}function w(o){let I=o.buf.length;if(!I)return o.cola;for(;o.mide.pico.length<o.van+I;)o.mide.pico.push(0),o.mide.fuerza.push(0);let le=o.van,m={id:o.p.id,k:o.
k++,d:le,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice(le,le+I)),pico:Uint8Array.from(o.mide.pico.slice(le,le+I)),fuerza:Float32Array.from(o.mide.fuerza.slice(le,le+I))};o.buf=[],o.van+=I,o.p.n=o.van,o.p.late=Date.now(),
o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let D=Object.assign({},o.p,{tramos:o.p.tramos.map(O=>O.slice())});return o.cola=o.cola.then(()=>x.trozo(m,D)).catch(()=>{x.enMemoria(m),y(o)}),o.cola}let j=()=>{if(!u)return 0;
let o=u.p.tramos,I=u.pausa?0:u.mide.pico.length-o[o.length-1][1];return(Wt(o)+Math.max(0,I))*at(u.p.f,u.p.hz)};async function ne(){let o=u;if(o){if(o.pausa){for(;u===o&&!o.lista;)await new Promise(I=>setTimeout(I,40));return}
o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),sa(),await new Promise(I=>{o.fin=I,o.nodo.port.postMessage(0),setTimeout(I,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}
o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),w(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=ni(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,
o.lista=!0,sa(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function pe(){let o=u;if(!o||!o.pausa||!o.lista)return;Oe(),e.faltar("");let I=e.yo();if(!I.mudo&&(!I.flujo||Date.now()-
I.conSenal>1500)&&!await e.abrirMic(!0))return u!==o?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(u!==o)return;let le=o.tam.
length,m=o.mide=Hn(o.p.f,o.p.hz);m.pico=new Array(le).fill(0),m.fuerza=new Array(le).fill(0),$(o),o.p.tramos.push([le,le]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),sa()}function Le(o){let I=u;if(!I||!I.lista)return;Oe();let le=Math.round(o/at(I.p.f,I.p.hz)),m=I.p.tramos,D=Wt(m);I.quitado.push(m),I.p.tramos=
Wn(m,0,Math.max(0,D-le)),I.p.tramos.length||(I.p.tramos=[[0,0]]),x.pieza(Object.assign({},I.p)).catch(()=>{}),sa(),e.pintar()}function me(){let o=u;!o||!o.quitado.length||(Oe(),o.p.tramos=o.quitado.pop(),x.pieza(Object.assign(
{},o.p)).catch(()=>{}),sa(),e.pintar())}async function ee(){let o=u;if(!o||(await ne(),u!==o))return;let I=j();if(I>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Qt(I)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),pe()}],["Sí, terminar",()=>{e.cerrarHoja(),Ie(o)},"fuerte"]]);return}Ie(o)}async function Ie(o){Oe(),u=null,e.atras.cerrar(ce);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.
disconnect()}catch{}o.com.cerrar();let I=Wt(o.p.tramos)*at(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),sa(),I<.5){await x.borrar(o.p.id),e.contarle("No quedó nada grabado.");
return}o.p.estado="lista",o.p.tipo=I<=ti?"jingle":"programa",await x.pieza(o.p).catch(()=>{}),await Ce(),ma(o.p)}function Ve(){!u||u.pausa||!e.movil||(u.sola=!0,ne())}function Ge(){!u||!u.sola||(u.sola=!1,e.contarle("La \
grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function Ye(){!u||u.pausa||(ne(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísal\
o y toca «Seguir grabando»."))}let je=null;function Oe(){let o=je;if(o){je=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),sa()}}function Ze(o,I,le,m,D){Oe();let O=e.
motor(),X=new Audio(URL.createObjectURL(o)),r=O.createGain(),g=O.createDynamicsCompressor();g.threshold.value=-2,g.knee.value=0,g.ratio.value=20,g.attack.value=.002,g.release.value=.1,r.gain.value=Math.pow(10,(m||0)/20),
O.createMediaElementSource(X).connect(r),r.connect(g),g.connect(e.casa());let W=je={a:X,g:r,l:g,u:X.src,t:0},n=()=>{je===W&&(Oe(),D&&D(null))};return X.onended=X.onerror=n,X.onloadedmetadata=()=>{I>0&&(X.currentTime=I)},
W.t=setInterval(()=>{je===W&&(X.currentTime>=le-.02&&X.currentTime>I?n():D&&D(X.currentTime))},40),X.play().catch(n),sa(),W}async function ie(o){let I=await x.trozos(o.id);if(!I.length&&o.n>0&&(await new Promise(z=>setTimeout(
z,400)),I=await x.trozos(o.id),!I.length))throw new Error("no se pudo leer");let le=[],m=[],D=[],O=[];for(let z of I){O.push(le.length);for(let N=0;N<z.tam.length;N++)le.push(z.tam[N]),m.push(z.pico[N]),D.push(z.fuerza[N])}
let X=ni(o.tramos.map(([z,N])=>[Math.min(z,le.length),Math.min(N,le.length)]));!X.length&&le.length&&(X=o.tramos=[[0,le.length]]);let r=z=>[].concat(...X.map(([N,F])=>z.slice(N,F))),g=-1,W=null,n=null;async function*b(z,N){
let F=Math.max(0,O.findIndex((P,V)=>z<(V+1<O.length?O[V+1]:le.length)));for(let P=z;P<N;P++){for(;F+1<O.length&&P>=O[F+1];)F++;if(g!==F){W=new Uint8Array(await I[F].b.arrayBuffer()),n=[0];for(let ue of I[F].tam)n.push(n[n.
length-1]+ue);g=F}let V=P-O[F];yield W.subarray(n[V],n[V+1])}}function k(z){let N=[];for(let[F,P]of z)I.forEach((V,ue)=>{let Me=Math.max(F,O[ue]),he=Math.min(P,O[ue]+V.tam.length);if(he<=Me)return;let Ne=0,we=0;for(let Xe=0;Xe<
he-O[ue];Xe++)Xe<Me-O[ue]&&(Ne+=V.tam[Xe]),we+=V.tam[Xe];N.push(V.b.slice(Ne,we))});return N}return{p:o,tam:le,tramos:X,pico:r(m),fuerza:r(D),cuadros:b,partes:k,seg:at(o.f,o.hz)}}let $e=o=>({titulo:o.titulo||oe(o),artista:o.
tipo==="programa"&&S.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Se(o,I,le){
let{f:m,hz:D,desc:O}=o.p;if(m==="m4a")return Gn({hz:D,desc:O,tam:[].concat(...I.map(([r,g])=>o.tam.slice(r,g))),partes:o.partes(I),d:le});let X=[];for(let[r,g]of I)for await(let W of o.cuadros(r,g))X.push(W.slice());return Qn(
{hz:D,desc:O,cuadros:X,d:le})}async function G(o,I,le,m,D){let O=Wn(o.tramos,I,le),X=$e(o.p),{f:r,hz:g,desc:W}=o.p;if(Math.abs(m)<1.2)return Se(o,O,X);let n=await ei({f:r,hz:g,desc:W,tramos:O,gana:Math.pow(10,m/20),cuadros:o.
cuadros,alir:D});return r==="m4a"?Gn({hz:g,desc:n.desc||W,tam:n.tam,partes:n.datos,d:X}):Qn({hz:g,desc:n.desc||W,cuadros:n.datos,d:X})}let oe=o=>{let I=new Date(o.creada),le=I.toLocaleDateString("es-US",{day:"numeric",month:"\
long"});return o.tipo==="jingle"?"Jingle del "+le+", "+I.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):S.titulo&&S.titulo.trim()||"Programa del "+le},Q=null,Te=0,De=0,Re=0,Ae=new Map,
aa=null,na=0;a("ficha").addEventListener("click",o=>{Date.now()-na<450&&(na=Date.now(),o.stopPropagation(),o.preventDefault())},!0);async function ma(o){o.tipo||(o.tipo=Wt(o.tramos)*at(o.f,o.hz)<=ti?"jingle":"programa");
let I;try{I=await ie(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(Q=I,aa=null,!Q.pico.length){Q=null,e.contarle("Esa graba\
ción está vacía."),await x.borrar(o.id),Ce();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&(o.mano=!0),Re=0,o.corte?[Te,De]=o.corte:J(),a("f-nombre").value=o.titulo||oe(o),a("fic\
ha").hidden=!1,na=Date.now(),e.tapar(!0),e.atras.abrir(K),a("f-cuerpo").scrollTop=0,re(),requestAnimationFrame(ke),a("f-x").focus({preventScroll:!0})}let J=()=>{[Te,De]=Q.p.silencio?Ko(Q.pico,Q.seg):[0,Q.pico.length]},ge=()=>{
if(!Q.p.pareja)return 0;let o=$n(Q.fuerza,Q.seg,Te,De);return o<-60?0:Math.max(-12,Math.min(18,Mr-o))};function K(){if(!a("ficha").hidden){if(Oe(),Q){Q.p.titulo=a("f-nombre").value.trim();let o=Ae.get(Q.p.id);(!o||o.mal)&&
x.pieza(Q.p).catch(()=>{})}Q=null,aa=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(K)}}function re(){if(!Q)return;let o=Q.p,I=Ae.get(o.id),le=(De-Te)*Q.seg;T(a("f-dura")," de "+Qt(le)),T(a("f-va"),Qt(Math.max(0,Re-
Te)*Q.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").hidden=o.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),
a("ficha").querySelectorAll("[data-tipo]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.tipo===o.tipo))),a("f-oye").innerHTML=je?i.pausa:i.play;let m=Q.pico.length;[["f-de",Te],["f-a",De]].forEach(([r,g])=>{
let W=a(r);W.style.left=g/m*100+"%",W.setAttribute("aria-valuemin",0),W.setAttribute("aria-valuemax",Math.round(m*Q.seg)),W.setAttribute("aria-valuenow",Math.round(g*Q.seg)),W.setAttribute("aria-valuetext",Qt(g*Q.seg))}),
a("f-aqui").style.left=Math.max(Te,Re)/m*100+"%";let D=!!I&&!I.mal;a("f-cuerpo").dataset.ocupada=String(D);let O=a("f-guarda");O.disabled=D,T(O,D?"Guardando…":I?"Intentar otra vez":"Guardar en la radio");let X=a("f-dic\
e");X.hidden=!I,I&&(T(X,I.t),X.dataset.tono=I.mal?"mal":""),a("f-prog").hidden=!D,D&&(a("f-prog").firstChild.style.transform=`scaleX(${I.n||0})`)}function ke(){if(!Q)return;let o=a("f-pinta"),I=o.clientWidth,le=o.clientHeight,
m=Math.min(window.devicePixelRatio||1,2),D=o.getContext("2d");o.width=I*m,o.height=le*m,D.setTransform(m,0,0,m,0,0);let O=Q.pico.length,X=Math.max(1,Math.floor(I/4)),r=O/X;for(let g=0;g<X;g++){let W=0;for(let k=Math.floor(
g*r);k<Math.max(Math.floor(g*r)+1,Math.floor((g+1)*r))&&k<O;k++)Q.pico[k]>W&&(W=Q.pico[k]);let n=Math.max(2,Math.pow(Math.max(0,(Fn(W)+48)/48),1.3)*(le-8)),b=(g+.5)*r;D.fillStyle=b>=Te&&b<=De?"#ffb347":"rgba(251,238,214,\
.2)",D.fillRect(g*4+.5,(le-n)/2,3,n)}}let s=()=>{Q.p.corte=[Te,De],Re=Math.max(Te,Math.min(De,Re)),re(),ke()};function _(o,I){let le=Math.max(1,Math.round(.4/Q.seg));I=Math.round(Math.max(0,Math.min(Q.pico.length,I))),o===
"f-de"?Te=Math.min(I,De-le):De=Math.max(I,Te+le),Te=Math.max(0,Te),Oe(),s()}["f-de","f-a"].forEach(o=>{let I=a(o);I.addEventListener("pointerdown",le=>{if(!Q||le.button)return;le.preventDefault(),I.focus({preventScroll:!0});
try{I.setPointerCapture(le.pointerId)}catch{}let m=a("f-onda").getBoundingClientRect(),D=X=>_(o,(X.clientX-m.left)/m.width*Q.pico.length),O=()=>{I.removeEventListener("pointermove",D)};I.addEventListener("pointermove",D),
I.addEventListener("pointerup",O,{once:!0}),I.addEventListener("pointercancel",O,{once:!0})}),I.addEventListener("keydown",le=>{let m={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[le.key];!Q||!m||(le.preventDefault(),
_(o,(o==="f-de"?Te:De)+m/Q.seg))})}),a("f-onda").addEventListener("click",o=>{if(!Q||o.target.closest(".cb-tope"))return;let I=a("f-onda").getBoundingClientRect();Re=Math.max(Te,Math.min(De,(o.clientX-I.left)/I.width*Q.pico.
length));let le=!!je;Oe(),re(),le&&U()});async function U(){if(!Q)return;if(je){Oe(),re();return}let o=Q;aa||(aa=await Se(o,o.tramos,{})),Q===o&&((Re<Te||Re>=De-2)&&(Re=Te),Ze(aa,Re*o.seg,De*o.seg,ge(),I=>{Q===o&&(Re=I==
null?Te:I/o.seg,re())}),re())}a("f-oye").onclick=U,a("f-desde").onclick=()=>Q&&_("f-de",Re),a("f-hasta").onclick=()=>Q&&_("f-a",Re),a("f-silen").onchange=o=>{Q.p.silencio=o.target.checked,Oe(),J(),s(),o.target.checked&&(Q.
p.corte=null)},a("f-pareja").onchange=o=>{Q.p.pareja=o.target.checked,Oe(),re()},a("f-suena").onchange=o=>{Q.p.suena=o.target.checked},a("f-mano").onchange=o=>{Q.p.mano=o.target.checked},a("ficha").querySelectorAll("[dat\
a-tipo]").forEach(o=>{o.onclick=()=>{let I=a("f-nombre"),le=oe(Q.p);Q.p.tipo=o.dataset.tipo,(!I.value.trim()||I.value===le)&&(I.value=oe(Q.p)),re()}}),a("f-nombre").oninput=o=>{Q&&(Q.p.titulo=o.target.value.trim())},a("f\
-x").onclick=()=>K(),window.addEventListener("resize",()=>{Q&&ke()}),a("f-guarda").onclick=()=>{Q.p.titulo=a("f-nombre").value.trim()||oe(Q.p),ye(Q,Te,De,ge())},a("f-baja").onclick=async()=>{let o=Q,I=ge(),le=Te,m=De;Q.p.
titulo=a("f-nombre").value.trim()||oe(Q.p),T(a("f-baja"),"Preparando…");try{let D=await G(o,le,m,I),O=document.createElement("a");O.href=URL.createObjectURL(D),O.download=o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+
(o.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(O),O.click(),O.remove(),setTimeout(()=>URL.revokeObjectURL(O.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}T(a("f-baja"),"Descarg\
ar")};let E=(o,I)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),Q&&Q.p.id===o.id){let le=x;K(),await le.borrar(o.
id)}else await x.borrar(o.id);await Ce(),I&&I()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>E(Q.p),a("f-otra").onclick=()=>E(Q.p,()=>{ca("grabar"),Z()});async function ye(o,I,le,m){let D=o.p;if(Ae.has(
D.id)&&!Ae.get(D.id).mal)return;let O={t:"Preparando el sonido…",n:0,mal:!1};Ae.set(D.id,O),x.pieza(D).catch(()=>{}),Oe();let X="",r=(g,W)=>{O.t=g,O.n=W,Q&&Q.p.id===D.id&&re(),e.programas().pintar()};r(O.t,0);try{O.blob||
(O.blob=await G(o,I,le,m,k=>r("Preparando el sonido… "+Math.round(k*100)+" %",k*.3)));let g=e.programas(),W=(le-I)*o.seg,n=await g.subir({blob:O.blob,tipo:D.tipo,titulo:D.titulo,artista:$e(D).artista,creada:D.creada,ext:D.
f,segundos:W,alir:(k,z)=>r(z||"Subiendo a la radio… "+Math.round(k*100)+" %",.3+k*.7)});e.guardada({creada:D.creada,id:n.id,s:W}),D.tipo==="jingle"&&(D.suena&&await g.entreCanciones(n,!0).catch(()=>{X=" Falta ponerlo e\
ntre canciones: toca «Suena entre canciones»."}),D.mano&&e.mesa().ponerSep({id:n.id,t:D.titulo,a:"Tuyo",s:Math.round(W),k:""}));let b=Q&&Q.p.id===D.id;b&&K(),await x.borrar(D.id),Ae.delete(D.id),await Ce(),g.guardado(n,
D,b&&!e.yo().aire,X)}catch(g){O.mal=!0,r(g&&g.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo est\
á sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),g&&g.cerrada&&e.programas().entrar()}}let Pe=0;async function Ce(){let o=await x.piezas(),
I=Date.now(),le=!1;for(let m of o)if(m.estado==="graba"&&!(u&&u.p.id===m.id)){if(I-m.late<2e4){clearTimeout(Pe),Pe=setTimeout(Ce,21e3);continue}m.estado="lista",m.cortada=le=!0,await x.pieza(m).catch(()=>{})}return le&&e.
contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),p=o.filter(m=>m.estado==="lista").sort((m,D)=>D.creada-m.creada),e.programas().pintar(),sa(),p}function ca(o){
v=o,document.getElementById("cb").dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(I=>I.setAttribute("aria-pressed",String(I.dataset.para===o))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-p\
ara]").forEach(o=>{o.onclick=()=>ca(o.dataset.para)});function sa(){let o=u,I=a("g-pausa");if(I.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.lista,!o)return;let le=String(o.pausa);I.dataset.cerrado!==le&&(I.dataset.cerrado=
le,I.firstChild.innerHTML=o.pausa?i.punto:i.pausa),T(I.querySelector("b"),o.pausa?"Seguir":"Grabando"),T(I.querySelector("small"),o.pausa?"Llevas "+Qt(Math.floor(j())):"Toca para pausar"),I.disabled=o.pausa&&!o.lista,a("\
g-dev").hidden=!o.quitado.length;let m=a("g-oir");m.dataset.va!==String(!!je)&&(m.dataset.va=String(!!je),m.innerHTML=(je?i.pausa:i.play)+(je?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>la(),a("g-dev").onclick=me,
a("pausa").querySelectorAll("[data-quita]").forEach(o=>{o.onclick=()=>Le(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=u;if(!o||!o.lista)return;if(je){Oe();return}let I=await ie(o.p),le=I.pico.length,m=Math.
max(0,le-Math.round(8/I.seg)),D=await Se(I,Wn(I.tramos,m,le),{});u===o&&o.pausa&&Ze(D,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&j()>Ar){let o=u;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo\
.",!0),ne().then(()=>{u===o&&Ie(o)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),x.pieza(Object.assign({},u.p)).catch(()=>{}))},1e3),Ce(),sa();let la=()=>u&&u.pausa?pe():ne();return{empezar:Z,terminar:ee,
alternar:la,sale:Ve,vuelve:Ge,corte:Ye,refrescar:Ce,dura:j,abrir:o=>{let I=p.find(le=>le.id===o);I&&ma(I)},borrar:E,para:()=>v,elegir:ca,graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[
...Ae.values()].some(o=>!o.mal),tecla:o=>o.key!=="Escape"||a("ficha").hidden?!1:(K(),!0),piezas:()=>p.map(o=>({id:o.id,t:o.titulo||oe(o),creada:o.creada,s:(o.corte?o.corte[1]-o.corte[0]:Wt(o.tramos))*at(o.f,o.hz),cortada:!!o.
cortada,trabajo:Ae.get(o.id)||null})),pintar:sa,_:()=>({para:v,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:Q&&{a:Te,b:De,n:Q.pico.length,gana:ge(),volumen:$n(Q.fuerza,
Q.seg,Te,De)},piezas:p.length,sinDisco:x.sinDisco()})}}var ci=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var dn=40,Dt=48e3,Jn=24e3,pi={codec:"opus",sampleRate:Dt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:dn*1e3}},ui=null,mi=()=>ui||(ui=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(pi),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Dt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),bi=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},hi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},un=256;function vi(e,a){let i=e/a;if(i===1)return v=>v;let S=Math.min(1,a/e)*.9,l=Math.ceil(10/S),x=new Float32Array(2*l*(un+1));for(let v=0;v<=un;v++)for(let d=0;d<2*l;d++){let p=d-
l+1-v/un,A=Math.PI*S*p;x[v*2*l+d]=Math.abs(p)<l?S*(A?Math.sin(A)/A:1)*(.5+.5*Math.cos(Math.PI*p/l)):0}let T=new Float32Array(l-1),u=l-1;return v=>{let d=new Float32Array(T.length+v.length);d.set(T),d.set(v,T.length);let p=new Float32Array(
Math.max(0,Math.ceil((d.length-l-u)/i)));for(let Z=0;Z<p.length;Z++){let L=u+Z*i,B=Math.floor(L),Ee=Math.round((L-B)*un)*2*l,de=B-l+1,ce=0;for(let $=0;$<2*l;$++)ce+=d[de+$]*x[Ee+$];p[Z]=ce}let A=u+p.length*i,h=Math.floor(
A)-l+1;return T=d.slice(h),u=A-h,p}}var gi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),Lr=[-1,-1,-1,-1,2,4,6,8];function yi(e,a){let i=gi[e.i],S=(i>>3)+(a&4?i:0)+(a&2?i>>1:0)+(a&1?i>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-S:S))),e.i=Math.max(0,Math.min(88,e.i+Lr[a&7]))}function qr(e,a){let i=new Uint8Array(3+Math.ceil(e.length/2));new DataView(i.buffer).setInt16(0,a.v,!0),i[2]=a.i;for(let S=0;S<e.length;S++){
let l=gi[a.i],x=Math.max(-32768,Math.min(32767,Math.round(e[S]*32767)))-a.v,T=0;x<0&&(T=8,x=-x),x>=l&&(T|=4,x-=l),x>=l>>1&&(T|=2,x-=l>>1),x>=l>>2&&(T|=1),yi(a,T),i[3+(S>>1)]|=S&1?T<<4:T}return i}function zr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},i=new Float32Array((e.length-3)*2);for(let S=0;S<i.length;S++){let l=e[3+(S>>1)];yi(a,S&1?l>>4:l&15),i[S]=a.v/32768}return i}var di=null,fi=null,wi=e=>(fi!==
e&&(fi=e,di=e.audioWorklet.addModule(URL.createObjectURL(new Blob([ci],{type:"text/javascript"})))),di);async function Ei(e,a,i){await wi(e);let S=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),l={v:0,i:0},x=!1,T=!1,u=null,v=!1,d=0,p=null,A=new Float32Array(0),h=()=>{p=vi(e.sampleRate,T&&!v?Dt:Jn),A=new Float32Array(0)};return S.port.onmessage=({data:Z})=>{if(!x||!p)return;let L=T&&!v,B=(L?Dt:Jn)*dn/1e3,
Ee=p(Z),de=new Float32Array(A.length+Ee.length);de.set(A),de.set(Ee,A.length);let ce=0;for(;ce+B<=de.length;ce+=B){let $=de.slice(ce,ce+B);if(!L){i({opus:!1,datos:qr($,l)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:y=>{let w=new Uint8Array(y.byteLength);y.copyTo(w),x&&i({opus:!0,datos:w})},error:()=>{v=!0,h()}}),u.configure(pi));let ae=new AudioData({format:"f32-planar",sampleRate:Dt,numberOfFrames:B,numberOfChannels:1,timestamp:d+=
dn*1e3,data:$});u.encode(ae),ae.close()}A=de.slice(ce)},a.connect(S),S.connect(e.destination),{pon(Z,L){Z===x&&L===T||(T=L,x=Z,Z&&h(),S.port.postMessage(Z))},quita(){x=!1,S.port.onmessage=null;try{a.disconnect(S)}catch{}
S.disconnect(),u&&u.state!=="closed"&&u.close()}}}async function Si(e,a){await wi(e);let i=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),S={},l=null,x=0;i.connect(a);let T=(u,v)=>{let d=(S[v]||
(S[v]=vi(v,e.sampleRate)))(u);i.port.postMessage(d,[d.buffer])};return{llega(u){if(!u.opus)return T(zr(u.datos),Jn);typeof AudioDecoder=="function"&&((!l||l.state!=="configured")&&(l=new AudioDecoder({output:v=>{let d=new Float32Array(
v.numberOfFrames),p=v.sampleRate;v.copyTo(d,{planeIndex:0,format:"f32-planar"}),v.close(),T(d,p)},error:()=>{}}),l.configure({codec:"opus",sampleRate:Dt,numberOfChannels:1})),l.decode(new EncodedAudioChunk({type:"key",timestamp:x+=
dn*1e3,data:u.datos})))},quita(){i.disconnect(),l&&l.state!=="closed"&&l.close()}}}var xr={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},Dr=1500,_r=12e3;function Pr(e,a){let i=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!i)return e;let S=i[1],
l=new RegExp("a=fmtp:"+S+" ([^\\r\\n]*)"),x=l.exec(e),T={};(x&&x[1]||"").split(";").forEach(v=>{let[d,p]=v.trim().split("=");d&&(T[d]=p)}),Object.assign(T,a);let u="a=fmtp:"+S+" "+Object.keys(T).map(v=>v+"="+T[v]).join("\
;");return x?e.replace(l,u):e.replace(new RegExp("(a=rtpmap:"+S+" [^\\r\\n]*)"),`$1\r
`+u)}var Rr={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Ti(e){let a=new Map,i=null,S=null,l=!1,x=0,T=0,u=0,v=!0,d=0,p=!1,A=!1,h=null,Z="",L=0,B=Array.from(crypto.getRandomValues(new Uint8Array(8)),s=>s.toString(
16).padStart(2,"0")).join(""),Ee=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",de=s=>{S&&S.readyState===1&&S.send(JSON.stringify(s))},ce=(s,_)=>de({t:"r",a:s,r:_}),$=()=>[...a.values()].filter(s=>s.dentro);function ae(s){
s&&i&&s.codigo===i.codigo&&S||(i=s,p=!1,y(),s&&w(),e.cambio())}function y(){clearTimeout(u);let s=S;if(S=null,l=!1,s){s.onclose=s.onmessage=null;try{s.close()}catch{}}}async function w(s){if(clearTimeout(u),!i||(d=await mi(),
!i||S))return;let _;try{_=new WebSocket(Ee())}catch{return j()}S=_,_.binaryType="arraybuffer",T=Date.now(),_.onopen=()=>de({t:"hola",soy:"cabina",codigo:i.codigo,llave:i.llave,equipo:B,toma:!!s,dentro:$().map(U=>U.id)}),
_.onmessage=({data:U})=>{if(T=Date.now(),S!==_||U===".")return;if(typeof U!="string"){ma(new Uint8Array(U));return}let E;try{E=JSON.parse(U)}catch{return}ne(E)},_.onclose=U=>{S===_&&(S=null,l=!1,!p&&i&&j(U.code===1012?250:
0),e.cambio())}}let j=s=>{clearTimeout(u),u=setTimeout(w,s||Math.min(15e3,500*Math.pow(1.8,x++)))};function ne(s){if(s.t==="hola")l=!0,x=0,v=s.pagina,ee(!0),Le="",$().forEach(_=>{_.dicho=""}),e.cambio();else if(s.t==="ge\
nte")Ie(s.gente);else if(s.t==="salio")je(s.id,"se fue");else if(s.t==="pagina")v=s.si;else if(s.t==="r"){let _=a.get(s.de);_&&Ae(_,s.r||{})}else s.t==="no"&&(s.porque==="hay-otra"||s.porque==="otra"?(p=!0,s.porque==="ot\
ra"&&[...a.keys()].forEach(_=>je(_,""))):(i=null,e.vencida()),e.cambio())}let pe=null,Le="",me=()=>$().length>0||e.yo().fase!=="lista";function ee(s){let _=me();(s||_!==pe)&&(pe=_,de({t:"ocupada",si:_}))}function Ie(s){let _=new Set(
s.map(U=>U.id));s.forEach(U=>{let E=a.get(U.id),ye=!E;E||(E={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,E)),Object.assign(E,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!E.dentro?Ge(E):ye&&e.llego(E)}),a.forEach(U=>{_.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function Ve(s){let _=a.get(s);if(!(!_||_.dentro)){if($().length>=4){e.lleno();return}de({t:"deja",id:s}),Ge(_),e.cambio()}}function Ge(s){s.dentro=!0,s.sin=Date.now(),e.motor(),Oe(s),ee(),e.anota("invit\
ado",{id:s.id,n:s.nombre,si:!0}),!s.pc&&(Q(s),J())}function Ye(s){de({t:"saca",id:s}),je(s,"")}function je(s,_){let U=a.get(s);if(U){if(a.delete(s),G(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("i\
nvitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,_&&e.seFue(U);let E=U.son;E&&(E.suave(E.vol,0,.05),setTimeout(()=>{[E.entra,E.grave,E.pareja,E.vol,E.puerta,E.fuera,E.mezcla,E.limite].forEach(ye=>{
try{ye.disconnect()}catch{}}),a.forEach(ye=>{if(ye.son)try{E.vol.disconnect(ye.son.mezcla)}catch{}}),na(U);try{e.nodos().maestro.disconnect(E.fuera)}catch{}try{e.nodos().intimo.disconnect(E.mezcla)}catch{}E.velo&&(E.velo.
srcObject=null)},300))}!$().length&&A&&e.solo(),ee(),J(),e.cambio()}}function Oe(s){if(s.son)return;let _=e.nodos(),{ctx:U}=_,E=s.son={entra:_.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:_.G(
s.vol/100),puerta:_.G(0),fuera:_.G(1),mezcla:_.G(1),limite:_.limitador(),mide:U.createAnalyser(),porPagina:_.G(1),porDirecto:_.G(1),suave:(ye,Pe,Ce=.03)=>ye.gain.setTargetAtTime(Pe,U.currentTime,Ce)};E.grave.type="highpa\
ss",E.grave.frequency.value=80,E.pareja.threshold.value=-26,E.pareja.knee.value=14,E.pareja.ratio.value=3,E.pareja.attack.value=.005,E.pareja.release.value=.25,E.mide.fftSize=1024,E.porDirecto.connect(E.entra),E.porPagina.
connect(E.entra),E.entra.connect(E.grave),E.grave.connect(E.pareja),E.pareja.connect(E.vol),E.vol.connect(E.mide),E.vol.connect(E.puerta),E.puerta.connect(_.bus),E.vol.connect(_.casa),_.maestro.connect(E.fuera),E.fuera.connect(
E.mezcla),_.intimo.connect(E.mezcla),E.mezcla.connect(E.limite),a.forEach(ye=>{ye!==s&&ye.son&&ye.dentro&&(E.vol.connect(ye.son.mezcla),ye.son.vol.connect(E.mezcla))}),E.sale=U.createMediaStreamDestination(),E.limite.connect(
E.sale),Ze()}function Ze(){let s=e.nodos(),_=e.yo();s&&($().forEach(U=>{let E=U.son;E&&(E.suave(E.puerta,U.aire&&!A?1:0,.015),E.suave(E.fuera,A?.3:1,.2))}),s.intimo.gain.setTargetAtTime(A||_.fase==="lista"&&_.mudo?1:0,s.
ctx.currentTime,.015),s.musica.gain.setTargetAtTime(A?.3:1,s.ctx.currentTime,.2))}function ie(s){A!==s&&(A=s,Ze(),e.anota("privado",{si:s}),J(),e.cambio())}function $e(s,_){let U=a.get(s);!U||U.aire===_||(U.aire=_,Ze(),e.
anota("invitado-mic",{id:s,n:U.nombre,si:_}),J(),e.cambio())}function Se(s,_){let U=a.get(s);U&&(U.vol=_,U.son&&U.son.suave(U.son.vol,_/100))}function G(s){let _=s.pc;if(s.pc=null,s.directo=!1,clearTimeout(s.reloj),_){_.
onconnectionstatechange=_.ontrack=_.onicecandidate=null;try{_.close()}catch{}}if(s.src){try{s.src.disconnect()}catch{}s.src=null}s.cuadros=null,oe(s)}function oe(s){let _=s.camara&&s.cuadros||null;s.imagen!==_&&(s.imagen=
_,e.cambio())}function Q(s){if(G(s),!s.dentro||!l)return;let _=s.intentos=s.intentos%9e3+1,U=s.son,E;try{E=new RTCPeerConnection(xr)}catch{return}s.pc=E,s.intento=_,s.espera=[],s.lista=!1,s.naciste=Date.now(),E.onicecandidate=
Ce=>{Ce.candidate&&s.pc===E&&ce(s.id,{k:"camino",n:_,c:Ce.candidate.toJSON()})},E.ontrack=({track:Ce})=>{let ca=new MediaStream([Ce]);if(Ce.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=ca,
U.velo.play().catch(()=>{}),s.src)try{s.src.disconnect()}catch{}s.src=e.nodos().ctx.createMediaStreamSource(ca),s.src.connect(U.porDirecto)}else s.cuadros=ca,oe(s)},E.onconnectionstatechange=()=>{if(s.pc!==E)return;let Ce=E.
connectionState;Ce==="connected"?(clearTimeout(s.reloj),s.falla=0,Re(s,!0)):Ce==="disconnected"?(Re(s,!1),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===E&&E.connectionState!=="connected"&&Q(s)},2500)):Ce==="failed"&&
(Re(s,!1),Te(s))};let ye=E.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),Pe=E.addTransceiver("video",{direction:"sendrecv"});s.video=Pe.sender,h&&Pe.sender.replaceTrack(
h.getVideoTracks()[0]).catch(()=>{}),E.createOffer().then(Ce=>E.setLocalDescription(Ce)).then(()=>{s.pc===E&&ce(s.id,{k:"oferta",n:_,sdp:Pr(E.localDescription.sdp,Rr)})}).catch(()=>Te(s)),De(ye.sender,128e3,"high"),De(Pe.
sender,45e4,"low"),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===E&&E.connectionState!=="connected"&&Te(s)},_r)}function Te(s){clearTimeout(s.reloj),s.falla=(s.falla||0)+1,s.reloj=setTimeout(()=>{a.get(s.id)===s&&
s.dentro&&!s.directo&&Q(s)},Math.min(6e4,1e3*Math.pow(2,s.falla)))}async function De(s,_,U){try{let E=s.getParameters();(!E.encodings||!E.encodings.length)&&(E.encodings=[{}]),Object.assign(E.encodings[0],{maxBitrate:_,priority:U,
networkPriority:U}),await s.setParameters(E)}catch{}}function Re(s,_){s.directo!==_&&(s.sin=Date.now()),s.directo=_;let U=s.son;U&&U.suave(U.porPagina,_?0:1,.04),aa(s),e.cambio()}function Ae(s,_){if(_.k==="respuesta"&&s.
pc&&_.n===s.intento&&s.pc.signalingState==="have-local-offer"){let U=s.pc;U.setRemoteDescription({type:"answer",sdp:String(_.sdp)}).then(()=>{s.lista=!0,s.espera.splice(0).forEach(E=>U.addIceCandidate(E).catch(()=>{}))}).
catch(()=>Te(s))}else if(_.k==="camino"&&s.pc&&_.n===s.intento)s.lista?s.pc.addIceCandidate(_.c).catch(()=>{}):s.espera.length<60&&s.espera.push(_.c);else if(_.k==="otra")s.dentro&&Date.now()-(s.naciste||0)>2e3&&Q(s);else if(_.
k==="soy")s.mic=_.mic!==!1,s.mano=!!_.mano,s.camara=!!_.camara,oe(s),s.dicho="";else if(_.k==="mic")s.mic=!!_.si;else if(_.k==="mano")s.mano=!!_.si,s.mano&&e.mano(s);else if(_.k==="camara")s.camara=!!_.si,oe(s);else if(_.
k==="pantalla")s.pantalla=!!_.si;else return;e.cambio()}function aa(s){let _=s.dentro&&!s.directo&&Date.now()-s.sin>Dr&&l&&v&&s.r>0&&d>0;s.porPagina=_,_&&!s.toma&&(s.toma=1,Ei(e.nodos().ctx,s.son.limite,({opus:U,datos:E})=>{
S&&S.readyState===1&&S.bufferedAmount<12e3&&S.send(bi({opus:U,n:s.n,cuenta:s.cuenta=(s.cuenta||0)+1,datos:E}))}).then(U=>{s.toma=U,aa(s)},()=>{s.toma=null})),s.toma&&s.toma.pon&&s.toma.pon(!!_,d===2&&s.r===2)}function na(s){
s.toma&&s.toma.quita&&s.toma.quita(),s.suelta&&s.suelta.quita&&s.suelta.quita(),s.toma=s.suelta=null}function ma(s){let _=hi(s);if(!_)return;let U=null;a.forEach(E=>{E.n===_.n&&E.dentro&&(U=E)}),!(!U||!U.son)&&(U.trozos=
(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(_):(U.suelta=1,Si(e.nodos().ctx,U.son.porPagina).then(E=>{U.suelta=E},()=>{U.suelta=null})))}function J(){if(!l)return;let s=e.yo(),_=$(),U=s.fase===
"aire"||s.fase==="volviendo"?"aire":s.fase==="graba"?"graba":"lista";_.forEach(E=>{let ye={k:"estado",r:d,fase:U,pausa:!!s.pausa,pronto:s.pronto||"",corte:s.fase==="volviendo",privado:A&&U!=="lista",titulo:s.titulo,tu:E.
aire&&!A,yo:{nombre:s.habla||"",micro:!!s.flujo&&(!s.mudo||A||U==="lista"),camara:!!h},gente:_.filter(Ce=>Ce!==E).map(Ce=>({id:Ce.id,nombre:Ce.nombre,micro:Ce.mic&&Ce.aire}))},Pe=JSON.stringify(ye);Pe!==E.dicho&&(E.dicho=
Pe,ce(E.id,Object.assign(ye,{hace:s.hace})))})}let ge=new Float32Array(1024);function K(){let s=Date.now(),_=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(ge);let E=0;for(let Pe of ge)
E+=Pe*Pe;U.db=10*Math.log10(E/ge.length+1e-10),U.db>-40&&(s-U.habla<500&&(U.hablo+=Math.min(200,s-U.habla)),U.habla=s),s-U.habla<900&&U.aire&&!A&&(_=!0)}),s-L>220&&a.size){L=s;let U=e.yo(),E=$().filter(Pe=>s-Pe.habla<350).
map(Pe=>Pe.id);U.nivel>-40&&(!U.mudo||A||U.fase==="lista")&&E.push("yo");let ye=E.join();ye!==Z&&(Z=ye,$().forEach(Pe=>ce(Pe.id,{k:"hablan",l:E.filter(Ce=>Ce!==Pe.id)})),e.hablan(E))}return _}setInterval(()=>{if(S&&S.readyState===
1)if(Date.now()-T>24e3)try{S.close()}catch{}else Date.now()-T>9e3&&S.send(".");a.size&&(ee(),J(),Ze(),a.forEach(s=>{s.dentro&&(aa(s),s.ausente&&!s.directo&&Date.now()-s.ausente>45e3?je(s.id,"se cortó"):!s.pc&&!s.reloj&&
l&&Q(s),s.directo&&s.pc&&Date.now()-(s.midio||0)>3e3&&(s.midio=Date.now(),re(s)))}))},500);function re(s){s.pc.getStats().then(_=>{let U=0,E=0;_.forEach(ye=>{if(ye.type==="candidate-pair"&&ye.nominated&&ye.currentRoundTripTime&&
(U=ye.currentRoundTripTime/2),ye.type==="inbound-rtp"&&ye.kind==="audio"&&ye.jitterBufferEmittedCount&&(E=ye.jitterBufferDelay/ye.jitterBufferEmittedCount),ye.type==="inbound-rtp"&&ye.kind==="audio"){let Pe=ye.packetsLost||
0,Ce=(ye.packetsReceived||0)+Pe;s.cuentas&&Ce>s.cuentas.t&&(s.pierde=(Pe-s.cuentas.p)/(Ce-s.cuentas.t)),s.cuentas={p:Pe,t:Ce}}}),s.ms=Math.round((U+E)*1e3)}).catch(()=>{})}async function ke(s){return s?(h=await navigator.
mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),h.getVideoTracks()[0].onended=()=>ke(!1)):(h&&h.getTracks().forEach(_=>_.stop()),h=null),$().forEach(
_=>{_.video&&_.video.replaceTrack(h?h.getVideoTracks()[0]:null).catch(()=>{})}),J(),e.cambio(),!0}return{pon:ae,deja:Ve,saca:Ye,aire:$e,volumen:Se,ponPrivado:ie,ponCamara:ke,medir:K,traer:()=>{p=!1,y(),w(!0),e.cambio()},
baja:s=>{let _=a.get(s);_&&(_.mano=!1,ce(s,{k:"mano",si:!1}),e.cambio())},recado:(s,_)=>(s?[s]:$().map(U=>U.id)).forEach(U=>ce(U,{k:"recado",x:_})),cambio:()=>{Ze(),J(),ee()},cuentas:()=>{$().forEach(s=>{e.anota("invitad\
o-habla",{id:s.id,n:s.nombre,s:Math.round(s.hablo/1e3)}),s.hablo=0})},empieza:()=>{$().forEach(s=>{s.hablo=0,e.anota("invitado",{id:s.id,n:s.nombre,si:!0}),s.aire||e.anota("invitado-mic",{id:s.id,n:s.nombre,si:!1})}),A&&
e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:$,privado:()=>A,camara:()=>h,invitacion:()=>i,estado:()=>({puesta:l,otra:p,pagina:v,misabe:d}),_:()=>({puesta:l,otra:p,pagina:v,misabe:d,privado:A,equipo:B,gente:[
...a.values()].map(s=>({id:s.id,n:s.n,nombre:s.nombre,r:s.r,dentro:s.dentro,directo:s.directo,porPagina:!!s.porPagina,trozos:s.trozos||0,db:Math.round(s.db),ms:s.ms,aire:s.aire,mic:s.mic,mano:s.mano,imagen:!!s.imagen,estado:s.
pc&&s.pc.connectionState}))})}}var Or=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Nr=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Ir=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],fn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,Br=fn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),Vr=fn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),Ur=fn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),Hr=fn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),Mi=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${Hr}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${Vr}<span>Que te vean</\
span></button></div>
      </section>`,ki=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${Br}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Ci=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,ji=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${Ir.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Ai=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Li(e){let{$:a,I:i,hoja:S,cerrarHoja:l,tapar:x,atras:T,motor:u}=e,v=(G,oe)=>{G.textContent!==oe&&(G.textContent=oe)},d="",p=!1,
A=null,h=!1,Z=new Set,L=Ti({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>j(!1),cambio:()=>Ye(),hablan:G=>$e(G),llego:G=>{e.timbre(),!e.yo().flujo&&!L.dentro().length&&u(),Ye()},lleno:()=>e.contarle("Ya \
hay cuatro invitados. Saca a uno para que entre otro."),seFue:G=>e.contarle(G.nombre+" salió del programa.",!0),mano:G=>{e.timbre(),e.contarle(G.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus i\
nvitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),B=()=>e.correo("invitacion",{ver:!0},6e4).then(G=>{G&&G.codigo&&L.pon(G)},()=>{});async function Ee(G){if(!p){p=!0,de("Preparando tu enlace…");try{L.
pon(await e.correo("invitacion",G?{cambiar:!0}:{},9e3)),p=!1,de(),G&&e.hizo("invito","Cambió el enlace de los invitados")}catch(oe){p=!1,de(oe&&oe.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del\
 ministerio en «Mensajes».":oe&&oe.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",oe&&/sesion|no/.
test(oe.motivo)?"sesion":"red")}}}function de(G,oe){let Q=L.invitacion(),Te=!!Q&&!G,De=a("invita-e"),Re=a("invita-c"),Ae=a("invita-o"),aa=a("invita-n"),na=a("invita-w");De.dataset.tono=oe?"mal":Te?"bien":"";let ma=G||(Te?
Q.enlace.replace(/^https?:\/\//,""):"");if(De.textContent!==ma&&(De.textContent=ma,Te)){let re=ma.indexOf("/")+1;De.textContent=ma.slice(0,re),De.append(document.createElement("wbr"),ma.slice(re))}if(Re.disabled=!Te&&!oe,
na.hidden=!Te,a("invita-b").dataset.uno=String(!Te),v(Re,oe==="sesion"?"Ir a «Mensajes»":oe?"Intentar otra vez":"Copiar el enlace"),Re.dataset.falla=oe||"",Ae.hidden=!Te||!navigator.share,aa.hidden=!Te,!Te)return;let J="\
Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+Q.enlace;na.href="https://wa.me/?text="+encodeURIComponent(J),na.onclick=()=>e.hizo("invito","Mandó el enlace para \
un invitado"),Ae.onclick=()=>navigator.share({text:J}).catch(()=>{});let ge=new Date(Q.vence);aa.textContent="Sirve hasta el "+Or[ge.getDay()]+" "+ge.getDate()+" de "+Nr[ge.getMonth()]+". ";let K=document.createElement("\
button");K.type="button",K.className="cb-enlace",K.textContent="Cambiar el enlace",K.onclick=ce,aa.append(K)}let ce=()=>S("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que \
están contigo se quedan.</p>",[["Dejarlo así",l],["Sí, cambiarlo",()=>{l(),Ee(!0)},"fuerte"]]);function $(){a("invita").hidden&&(a("invita").hidden=!1,x(!0),T.abrir(ae),de(),a("invita-x").focus({preventScroll:!0}),L.invitacion()?
L.invitacion().vence-Date.now()<864e5&&!L.dentro().length&&Ee(!0):Ee())}function ae(){a("invita").hidden||(a("invita").hidden=!0,T.cerrar(ae),x(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=$,a("invita-x").
onclick=ae,a("invita-c").onclick=async()=>{let G=a("invita-c"),oe=G.dataset.falla;if(oe==="sesion"){ae(),e.aMensajes();return}if(oe){Ee();return}let Q=L.invitacion().enlace,Te=!0;try{await navigator.clipboard.writeText(Q)}catch{
let Re=document.createElement("textarea");Re.value=Q,Re.style.cssText="position:fixed;opacity:0",a("invita").append(Re),Re.select();try{Te=document.execCommand("copy")}catch{Te=!1}Re.remove()}v(G,Te?"Copiado":"No se pudo\
 copiar"),Te&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>v(G,"Copiar el enlace"),1800)};let y=()=>L.gente().filter(G=>!G.dentro&&!Z.has(G.id));function w(G){u();let oe=L.gente().find(Te=>Te.id===
G);if(!oe)return;L.deja(G);let Q=e.yo();Q.flujo?(e.ecoDe(),h?e.contarle(oe.nombre+" ya está contigo.",!0):(h=!0,e.contarle((Q.fase==="aire"||Q.fase==="graba"?oe.nombre+" ya está en el programa.":oe.nombre+" ya está con\
tigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(oe.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let G=y()[0];G&&w(G.id)},a("\
llega-no").onclick=()=>{let G=y()[0];G&&(Z.add(G.id),Ye(),e.contarle(G.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function j(G){if(G!==L.privado())if(G)A=e.yo().mudo,L.ponPrivado(!0),e.silenciar(
!0);else{let oe=A;A=null,L.ponPrivado(!1),e.silenciar(!!oe)}}a("inv-priv").onclick=()=>j(!L.privado()),a("secreto-no").onclick=()=>j(!1),a("inv-cam").onclick=async()=>{let G=a("inv-cam");G.disabled=!0;try{await L.ponCamara(
!L.camara())}catch(oe){e.contarle(oe&&/NotAllowed|Security/.test(oe.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}G.disabled=!1,Ye()};function ne(G){
d=G,a("uno").hidden=!1,x(!0),T.abrir(pe),ee(),a("uno-x").focus({preventScroll:!0})}function pe(){a("uno").hidden||(d="",a("uno").hidden=!0,T.cerrar(pe),x(!1))}let Le=G=>{let oe=e.yo(),Q=oe.fase==="aire"||oe.fase==="volvi\
endo"||oe.fase==="graba";return{va:Q,graba:oe.fase==="graba",sale:Q&&G.aire&&!L.privado()}};function me(G){let oe=Le(G);return!G.directo&&!G.porPagina?"Conectando el sonido…":!G.pantalla&&G.aparato==="telefono"?"Salió \
de la página un momento":G.mic?G.aire?L.privado()?"Solo lo oyes tú":oe.sale?oe.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":oe.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono \
cerrado"}function ee(){if(!d)return;let G=L.gente().find(Ae=>Ae.id===d);if(!G||!G.dentro){pe();return}v(a("uno-i"),Ie(G.nombre)),v(a("uno-t"),G.nombre);let oe=G.directo?G.pierde>.06?"Su internet está fallando: puede oírs\
e cortado.":G.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La conexión va bien.":G.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";v(a("uno-d"),me(G)+". "+oe);let Q=a("uno-v");
document.activeElement!==Q&&(Q.value=G.vol);let Te=a("uno-m"),De=G.aire?"Cerrar su micrófono":"Abrir su micrófono",Re=G.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Te.dataset.t!==De){Te.dataset.t=De,Te.textContent=
De;let Ae=document.createElement("small");Ae.textContent=Re,Te.append(Ae)}Te.setAttribute("aria-pressed",String(!G.aire))}a("uno-x").onclick=pe,a("uno-v").oninput=G=>L.volumen(d,Number(G.target.value)),a("uno-m").onclick=
()=>{let G=L.gente().find(oe=>oe.id===d);G&&L.aire(d,!G.aire),ee()},a("uno-a").onclick=G=>{let oe=G.target.closest("button");if(!oe||oe.dataset.si)return;let Q=oe.textContent;L.recado(d,Q),oe.dataset.si="true",oe.textContent=
"Enviado",setTimeout(()=>{oe.textContent=Q,delete oe.dataset.si},1600)},a("uno-s").onclick=()=>{let G=d,oe=L.gente().find(Q=>Q.id===G);oe&&(pe(),S("¿Sacar del programa?","<p></p>",[["Dejarlo",l],["Sí, sacar",()=>{l(),L.
saca(G)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerrar la conversación a "+oe.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Ie=G=>(Array.from((G||"").trim())[0]||"·").toUpperCase(),
Ve=new Map,Ge=0,Ye=()=>{if(Ge)return;Ge=1;let G=()=>{Ge&&(Ge=0,Oe())};document.hidden||requestAnimationFrame(G),setTimeout(G,document.hidden?30:250)};function je(G){let oe=document.createElement("li");oe.innerHTML=`<butt\
on type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${Ur}</em><\
button type="button" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Q,Te,De,Re]=oe.children,[Ae,
aa]=Re.children;return Q.onclick=()=>{G.dentro&&ne(G.id)},Te.onclick=()=>L.baja(G.id),De.onclick=()=>L.aire(G.id,!G.aire),Ae.onclick=()=>w(G.id),aa.onclick=()=>L.saca(G.id),{li:oe,cuerpo:Q,mano:Te,mic:De,espera:Re,video:Q.
children[1],cara:Q.children[0],b:Q.querySelector("b"),s:Q.querySelector("small")}}function Oe(){let G=L.gente(),oe=e.yo(),Q=oe.fase==="aire"||oe.fase==="volviendo"||oe.fase==="graba",Te=L.dentro(),De=L.estado(),Re=L.privado();
Z.forEach(K=>{G.some(re=>re.id===K)||Z.delete(K)}),a("inv").hidden=!G.length,e.cb.dataset.invitados=String(Te.length);let Ae=a("inv-l");Ae.dataset.n=String(G.length),Ve.forEach((K,re)=>{G.some(ke=>ke.id===re)||(K.li.remove(),
Ve.delete(re))}),G.sort((K,re)=>re.dentro-K.dentro||K.n-re.n).forEach((K,re)=>{let ke=Ve.get(K.id);ke||(ke=je(K),Ve.set(K.id,ke)),Ae.children[re]!==ke.li&&Ae.insertBefore(ke.li,Ae.children[re]||null),v(ke.b,K.nombre),v(ke.
cara,Ie(K.nombre)),v(ke.s,K.dentro?me(K):"Quiere entrar"),ke.li.dataset.dentro=String(K.dentro),ke.li.dataset.sale=String(K.dentro&&Le(K).sale),ke.li.dataset.mal=String(K.dentro&&(!K.directo&&!K.porPagina||K.directo&&K.pierde>
.06)),ke.espera.hidden=K.dentro,ke.mic.hidden=!K.dentro,ke.mano.hidden=!K.mano;let s=String(K.aire);ke.mic.dataset.si!==s&&(ke.mic.dataset.si=s,ke.mic.innerHTML=K.aire?i.mic:i.micno),ke.mic.setAttribute("aria-label",(K.aire?
"Cerrar el micrófono de ":"Abrir el micrófono de ")+K.nombre),ke.cuerpo.setAttribute("aria-label",K.nombre+". "+ke.s.textContent),ke.cuerpo.disabled=!K.dentro;let _=K.dentro&&K.imagen;ke.li.dataset.video=String(!!_),ke.
video.hidden=!_,ke.cara.hidden=!!_,ke.video.srcObject!==(_||null)&&(ke.video.srcObject=_||null,_&&ke.video.play().catch(()=>{}))});let aa=a("inv-priv");aa.hidden=!Q||!Te.length||Re,a("inv-cam").hidden=!Te.length,a("inv-c\
am").setAttribute("aria-pressed",String(!!L.camara())),v(a("inv-cam").querySelector("span"),L.camara()?"Apagar tu cámara":"Que te vean");let na=y(),ma=a("llega");ma.hidden=!na.length||De.otra,na.length&&v(ma.firstChild,
na.length>1?na[0].nombre+" y "+(na.length-1)+" más quieren entrar":na[0].nombre+" quiere entrar"),a("secreto").hidden=!Re,Re&&v(a("secreto").firstChild,oe.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"S\
olo entre ustedes: los oyentes no los oyen");let J=a("a-inv-t"),ge=L.invitacion();v(J,De.otra?"Te esperan en tu otra Cabina abierta":Te.length?"Está contigo "+Ai(Te.map(K=>K.nombre)):ge?"Tu enlace está listo. Nadie ha l\
legado todavía":"Hablan juntos, cada uno desde donde esté"),ee(),e.pintar(),De.otra&&!Ze&&a("invita").hidden&&ie()}let Ze=!1;function ie(){Ze=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&S("Tus invitados están en\
 otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",l],["Traerlos aquí",()=>{l(),Ze=!1,L.traer()},"fuerte"]])}let $e=G=>{Ve.forEach((Q,Te)=>Q.
li.toggleAttribute("data-habla",G.includes(Te)));let oe=L.dentro().filter(Q=>G.includes(Q.id)).map(Q=>Q.nombre);e.hablan(oe)},Se=G=>G.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(ae(),!0):(pe(),!0);return["un\
o","invita"].forEach(G=>a(G).addEventListener("click",oe=>{oe.target===a(G)&&(G==="uno"?pe:ae)()})),Ye(),{mira:B,medir:L.medir,cambio:()=>{L.cambio(),Ye()},empieza:()=>{Z.clear(),L.empieza()},cuentas:L.cuentas,privado:L.
privado,secreto:j,tecla:Se,dentro:L.dentro,esperan:y,acompanan:()=>!L.privado()&&L.dentro().some(G=>G.aire&&Date.now()-G.habla<6e3),nombres:()=>Ai(L.dentro().filter(G=>G.aire).map(G=>G.nombre)),abierta:()=>!a("invita").hidden||
!a("uno").hidden,abrir:$,juntos:L,_:()=>Object.assign(L._(),{invitacion:!!L.invitacion(),esperan:y().length})}}var Yn={hechos:4e3,oyentes:2e3,minutos:720},qi=7*864e5;function Fr(){let e={programas:new Map,hechos:new Map},a=null,i=()=>a||(a=new Promise((l,x)=>{let T=indexedDB.open("af-diario",1);T.onerror=()=>x(T.error),T.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>T.result.createObjectStore(u,{keyPath:"clave"}))},T.onsuccess=()=>{let u=T.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},l(u)}}).catch(l=>{throw a=null,l})),
S=async(l,x,T)=>{let u=await i();return new Promise((v,d)=>{let p=u.transaction([l],x),A=T(p.objectStore(l));p.oncomplete=()=>v(A&&A.result),p.onabort=p.onerror=()=>d(p.error)})};return{pon:(l,x)=>S(l,"readwrite",T=>T.put(
x)).catch(()=>{e[l].set(x.clave,x)}),quita:(l,x)=>(e[l].delete(x),S(l,"readwrite",T=>T.delete(x)).catch(()=>{})),todos:async l=>{let x=[];try{x=await S(l,"readonly",T=>T.getAll())}catch{}return x.concat([...e[l].values()])}}}
var zi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),Xa=e=>String(e||"").slice(0,160);function xi(e){let a=Fr(),i=null,S=null,l=0,x=0,T=0,u=0,v="",d=!1,p=()=>Date.now()-
i.empezo;function A(w,j){!i||i.hechos.length>=Yn.hechos||i.hechos.push(j?[p(),w,j]:[p(),w])}let h=w=>({clave:w.clave,tipo:w.tipo,titulo:w.titulo,habla:w.habla,empezo:w.empezo,termino:w.termino,hechos:w.hechos,oyentes:w.oyentes,
minutos:Array.from(w.minutos,j=>(j||[0,0,0]).map(ne=>Math.min(60,Math.round(ne)))),aparato:w.aparato,grabacion:w.grabacion}),Z=()=>{i&&(x=Date.now(),i.late=x,a.pon("programas",i))};async function L(w){T=Date.now();try{return await e.
correo("programa",h(w)),w.enviado=w.termino?w.termino:0,w.falla=0,!0}catch(j){return j&&j.motivo==="no"&&(w.falla=(w.falla||0)+1),!1}}function B(w,j){i={clave:zi(),tipo:j,titulo:Xa(w.titulo),habla:Xa(w.habla),empezo:w.desde||
Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},S={mic:!0,cancion:"",fondo:"",efecto:"",titulo:i.titulo+"|"+i.habla,caida:0,fuera:0,
pausa:!1},v="",l=Date.now(),u=T=0,A("sale"),e.empieza(),Z()}function Ee(){let w=i;if(e.cuentas(),de(Object.assign(e.mira(),{cancion:null,fondo:null,fase:w.tipo==="vivo"?"aire":"graba",pausa:!1})),A("termina",v?{porque:Xa(
v)}:null),w.termino=Date.now(),i=null,w.late=w.termino,w.termino-w.empezo<3e3){a.quita("programas",w.clave);return}a.pon("programas",w),L(w).then(()=>a.pon("programas",w))}function de(w){let j=S,ne=Date.now(),pe=w.flujo&&
!w.mudo;pe!==j.mic&&(j.mic=pe,A("mic",{si:pe}));let Le=w.cancion,me=Le?(Le.id||"")+"|"+Le.t:"";if(me!==j.cancion&&(j.cancion&&!me&&A("cancion-fin"),j.cancion=me,Le)){let Ve={t:Xa(Le.t)};Le.a&&(Ve.a=Xa(Le.a)),Le.id&&!Le.f&&
(Ve.id=String(Le.id).slice(0,40)),Le.s&&(Ve.s=Math.round(Le.s)),A("cancion",Ve)}let ee=w.fondo?w.fondo.n:"";ee!==j.fondo&&(j.fondo=ee,ee?A("fondo",{t:Xa(ee)}):A("fondo-fin")),w.efecto!==j.efecto&&(j.efecto=w.efecto,A("vo\
z",w.efecto?{t:Xa(w.efecto)}:{}));let Ie=Xa(w.titulo)+"|"+Xa(w.habla);if(Ie!==j.titulo&&(j.titulo=Ie,i.titulo=Xa(w.titulo),i.habla=Xa(w.habla),A("titulo",{t:i.titulo,h:i.habla})),w.fase==="volviendo"&&!j.caida)j.caida=ne,
j.cedio=w.cedida,A(w.cedida?"cede":"corte");else if(w.fase==="aire"&&j.caida){let Ve=Math.round((ne-j.caida)/1e3);j.caida=0,j.cedio?A("retoma"):A("vuelve",{s:Ve})}w.fuera&&!j.fuera?(j.fuera=ne,A("fuera")):!w.fuera&&j.fuera&&
(A("dentro",{s:Math.round((ne-j.fuera)/1e3)}),j.fuera=0),w.pausa!==j.pausa&&(j.pausa=w.pausa,A(w.pausa?"pausa":"sigue"))}function ce(){let w=Date.now(),j=e.mira(),ne=j.fase==="aire"||j.fase==="volviendo";if(!i)if(j.fase===
"aire"||j.fase==="graba")B(j,j.fase==="graba"?"grabado":"vivo");else return;if(i.tipo==="vivo"?!ne:j.fase!=="graba"){Ee();return}de(j);let pe=Math.min(3e3,w-l)/1e3,Le=Math.floor(p()/6e4);if(l=w,Le>=0&&Le<Yn.minutos&&!j.pausa&&
j.fase!=="volviendo"){let me=i.minutos[Le]||(i.minutos[Le]=[0,0,0]);j.habla1&&(me[0]+=pe),j.suena&&(me[1]+=pe),j.ellos&&(me[2]+=pe)}i.tipo==="vivo"&&j.oyentes!=null&&w-u>3e4&&i.oyentes.length<Yn.oyentes&&(u=w,i.oyentes.push(
[p(),j.oyentes])),w-x>5e3&&Z(),w-T>(T?6e4:4e3)&&p()>4e3&&L(i)}let $=0;function ae(w,j,ne){a.pon("hechos",{clave:zi(),cuando:Date.now(),que:w,texto:Xa(j),datos:ne||{}}),clearTimeout($),$=setTimeout(y,2500)}async function y(){
if(!d){d=!0;try{let w=await a.todos("hechos");for(let j=0;j<w.length;j+=100){let ne=w.slice(j,j+100);try{await e.correo("hechos",{hechos:ne})}catch(pe){if(!pe||pe.motivo!=="no"||Date.now()-ne[0].cuando<qi)break}for(let pe of ne)
await a.quita("hechos",pe.clave)}for(let j of await a.todos("programas")){if(i&&j.clave===i.clave)continue;if(!j.termino){if(Date.now()-j.late<12e4)continue;if(j.termino=j.late,j.hechos.push([j.termino-j.empezo,"termina",
{porque:"Se cerró la página"}]),j.termino-j.empezo<3e3){await a.quita("programas",j.clave);continue}await a.pon("programas",j)}if(j.enviado){Date.now()-j.termino>qi&&await a.quita("programas",j.clave);continue}if(j.falla>
4)continue;let ne=await L(j);if(await a.pon("programas",j),!ne)break}}finally{d=!1}}}return setTimeout(y,15e3),setInterval(y,5*6e4),window.addEventListener("online",()=>setTimeout(y,4e3)),window.addEventListener("pagehid\
e",Z),{tic:ce,anota:A,hizo:ae,porque:w=>{v=w},clave:()=>i?i.clave:"",async guardada({creada:w,id:j,s:ne}){let pe=(await a.todos("programas")).filter(Le=>Le.tipo==="grabado"&&Math.abs(Le.empezo-w)<2e4).sort((Le,me)=>Math.
abs(Le.empezo-w)-Math.abs(me.empezo-w))[0];pe&&(pe.grabacion={id:j,s:Math.round(ne)},await L(pe),await a.pon("programas",pe))},_:()=>({programa:i&&h(i),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:y})}}var $r="11_Musica_subida",Gr=15,Qr=["lun","mar","mié","jue","vie","sáb","dom"],Wr=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Xn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,pn={salta:Xn('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:Xn('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:Xn('<path d="M9 5l7 7\
-7 7"/>')},_i=e=>`
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${pn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button><button type="but\
ton" class="cb-suave" id="cb-emi-sube">${pn.sube}Subir música</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,Pi=e=>`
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
  </div></div>`,Di=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Zn=e=>new Promise(a=>setTimeout(a,e)),ut=e=>e===1?"1 canción":e+" canciones",Jr=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let i=Math.floor(Math.random()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e};function Ri(e){let{$:a,I:i,hoja:S,cerrarHoja:l,tapar:x,atras:T,pide:u,limpiarTitulo:v}=e,d=(c,q)=>{c.textContent!==q&&(c.textContent=q)},p=(c,q,H)=>{
let te=document.createElement(c);return q&&(te.className=q),H!=null&&(te.textContent=H),c==="button"&&(te.type="button"),te},A=(c,q,H)=>{let te=p("button",H||"cb-suave",c);return te.onclick=q,te},h="nada",Z=[],L=[],B=null,
Ee=!1,de=0,ce=null,$=0,ae=0,y=!1,w=c=>{let q=v(c&&(c.title||c.text)||""),H=v(c&&c.artist||"");return{t:q||H||"Sin nombre",a:q?H:""}},j=c=>Object.assign(w(c.song),{id:(/queue\/(\d+)/.exec(c.links&&c.links.self||"")||[])[1],
va:!!c.sent_to_autodj,s:Number(c.duration)||0,en:Number(c.played_at)||0,de:c.playlist||"",pedida:!!c.is_request}),ne=c=>String(c.description||"").startsWith(wt),pe=()=>L.filter(c=>!ne(c)&&c.source!=="remote_url");async function Le(c){
if(h==="cargando")return;let q=h;h!=="lista"&&(h="cargando",ra());try{let[H,te,ve]=await Promise.all([u("queue"),c||!L.length?u("playlists"):null,u("status").catch(()=>null)]);Z=Ha(H).map(j),te&&(L=Ha(te)),Ee=!!ve&&ve.backendRunning===
!1,h="lista",ae=Date.now()}catch(H){h=H.cerrada?"cerrada":q==="lista"?"lista":"error"}ra()}async function me(c){return B&&!c||(B=Ha(await u("files")).filter(q=>q.id&&q.path).map(q=>{let H=w(q);return{id:q.id,path:q.path,
t:H.t,a:H.a,s:Number(q.length)||0,l:(q.playlists||[]).map(te=>te.id),deCarpeta:(q.playlists||[]).filter(te=>te.folder).map(te=>te.id),q:Di([q.title,q.artist,q.album].join(" "))}}).sort((q,H)=>q.t.localeCompare(H.t,"es"))),
B}let ee=(c,q)=>(ke()&&!m?_:m?W:Ge)(c,q);async function Ie(c){if(y)return!1;y=!0;let q=!1;ra();try{let H=await c();q=!0,H&&ee(H)}catch(H){H.cerrada?(e.entrar(),ee("Entra al panel de la radio y vuelve a intentar.",!0)):ee(
H.mia?H.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return y=!1,await Le(!0),setTimeout(()=>{we()||Le()},9e3),q}let Ve=c=>Object.assign(new Error(c),
{mia:!0});function Ge(c,q){if(window.innerWidth<900||!e.seVe()){e.contarle(c,!q);return}ce={t:c,mal:q},clearTimeout($),$=setTimeout(()=>{ce=null,ra()},12e3),ra()}let Ye=async c=>{let q=await u("files/batch",{method:"PUT",
json:c});if(q&&q.success===!1)throw new Error((q.errors||[]).join(" "));return q},je=()=>{let c=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":c&&c.live&&c.live.is_live?c.live.streamer_name||"otra per\
sona":""},Oe=()=>{let c=e.np();return c&&c.now_playing?Object.assign(w(c.now_playing.song),{de:c.now_playing.playlist||"",en:c.now_playing.played_at||0,s:c.now_playing.duration||0}):null},Ze=()=>{let c=Z.find(H=>H.va),q=Oe();
return c?"«"+c.t+"»":q&&!je()?"«"+q.t+"»":""};function ie(c){return Ie(async()=>{let q=je();return await Ye({do:"queue",files:[c.path]}),e.hizo("cola","Puso «"+c.t+"» para que siguiera en la radio",{t:c.t}),q==="yo"?
"«"+c.t+"» suena cuando termines tu programa.":q?"«"+c.t+"» suena cuando termine el programa en vivo.":"«"+c.t+"» suena después de "+(Ze()||"la que está sonando")+"."})}function $e(c){let q=Oe();S("¿Ponerla ya?",
"<p></p>",[["No",l],["Sí, ponerla ya",()=>{l(),Ie(async()=>(await Ye({do:"immediate",files:[c.path]}),e.hizo("puso","Puso «"+c.t+"» en la radio al momento",{t:c.t}),"«"+c.t+"» entra en unos segundos."))},"fuerte"]]),
a("hoja-c").firstChild.textContent=(q?"Se corta «"+q.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+c.t+"»."}function Se(){let c=Oe();S("¿Saltar esta canción?","<p></p>",
[["Dejarla",l],["Sí, saltarla",()=>{l(),Ie(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",c?"Saltó «"+c.t+"»":"Saltó la canción que sonaba",c?{t:c.t}:{}),"Listo: en unos segundos empieza la que si\
gue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(c?" «"+c.t+"»":"")+" para todos los oyentes y empieza "+(Z[0]?"«"+Z[0].t+"».":"la que sigue.")}let G=c=>Ie(async()=>(await u("queue/"+c.id,{method:"\
DELETE"}),e.hizo("quito","Quitó «"+c.t+"» de lo que venía en la radio",{t:c.t}),"«"+c.t+"» ya no viene.")),oe=(c,q)=>Ie(async()=>{let H=(await me()).filter(qe=>qe.l.includes(c.id));if(!H.length)throw Ve("Esa lista \
todavía no tiene canciones.");let te=c.order==="sequential"?H.slice().sort((qe,se)=>qe.path.localeCompare(se.path)):Jr(H),ve=[],Be=0;if(c.order==="sequential"){let qe=Ha(await u("playlist/"+c.id+"/queue").catch(()=>[])).
map(se=>H.find(Ke=>Ke.id===(se.id||se.media&&se.media.id))).filter(Boolean);qe.length&&(te=qe)}for(let qe of te){if(ve.length>=Gr||Be>=q*60)break;ve.length&&Be+qe.s>q*60+420||(ve.push(qe),Be+=qe.s)}await Ye({do:"queue",files:ve.
map(qe=>qe.path).reverse()}),e.hizo("cola","Puso «"+c.name+"» por "+gt(Be)+" en la radio",{lista:c.name,n:ve.length});let xe=je();return"«"+c.name+"» suena "+gt(Be)+" ("+ut(ve.length)+"), "+(xe?"cuando termine el pro\
grama en vivo.":"después de "+(Ze()||"la que está sonando")+".")}),Q=c=>zt(c%100===59?(c+41)%2400:c),Te=c=>qt(Math.floor(c/60)%24,c%60),De=c=>{let q=(c.days||[]).map(Number).sort(),H=q.join("");return(!q.length||q.length===
7?"todos los días":H==="12345"?"de lunes a viernes":H==="67"?"sábados y domingos":Qa(q.map(te=>(q.length>2?Qr:et)[te-1])))+", "+zt(c.start_time)+" a "+Q(c.end_time)},Re=c=>{let q=c.schedule_items||[],H={once_per_x_songs:"\
cada "+ut(c.play_per_songs||0),once_per_x_minutes:"cada "+c.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[c.type];return[H,q.length?De(q[0])+(q.length>1?" y "+(q.length-1)+" más":""):H?"":"todo el día"].
filter(Boolean).join(" · ")};function Ae(c,q){let H=c.filter(xe=>xe.is_enabled&&!xe.is_jingle&&Number(xe.num_songs)&&/^(default|once_per_hour)$/.test(xe.type||"default")),te=[];if(H.some(xe=>(xe.type||"default")==="defa\
ult"&&!(xe.schedule_items||[]).length))return[];H.forEach(xe=>(xe.schedule_items||[]).forEach(qe=>{let se=ct(qe.start_time),Ke=ct(qe.end_time);pt(qe,q)&&te.push(Ke>se?[se,Ke+1]:[se,1440]),Ke<=se&&pt(qe,q-1)&&te.push([0,Ke+
1])}));let ve=[],Be=0;return te.sort((xe,qe)=>xe[0]-qe[0]).forEach(([xe,qe])=>{xe-Be>3&&ve.push([Be,xe]),Be=Math.max(Be,qe)}),1440-Be>3&&ve.push([Be,1440]),ve}let aa=c=>c.some(([q,H])=>H-q>1435)?"en todo el día":Qa(c.slice(
0,4).map(([q,H])=>"de "+Te(q)+" a "+Te(H)));function na(c,q,H){let te=ft(Ba(e.zona()).d),ve=L.filter(xe=>xe!==c||q).map(xe=>xe===c?{...c,...q}:xe),Be=[];for(let xe=0;xe<8&&!Be.length;xe++){let qe=Ae(L,te+xe);Be=Ae(ve,te+
xe).filter(([se,Ke])=>!qe.some(([ya,Ue])=>ya<=se&&Ue>=Ke))}return Be.length?new Promise(xe=>{S("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{l(),xe(H())}],["Dejarla como está",()=>{l(),xe(!1)},"fu\
erte"]]),a("hoja-c").firstChild.textContent=Ga("Con ese cambio no suena nada "+aa(Be))}):H()}let ma=(c,q)=>{let H=()=>Ie(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{is_enabled:q}}),e.hizo("lista",(q?"Encendió":
"Apagó")+" la lista «"+c.name+"»",{lista:c.name,si:q}),q?"«"+c.name+"» ya entra en la radio.":"«"+c.name+"» ya no suena."));if(q&&!Number(c.num_songs)){ee("Primero agrégale canciones.",!0);return}q?H():na(c,{is_enabled:!1},
H)},J=c=>{let q=p("button","cb-emi-sw");return q.setAttribute("role","switch"),q.setAttribute("aria-checked",String(!!c.is_enabled)),q.setAttribute("aria-label","«"+c.name+"» encendida"),q.append(p("i")),q.disabled=y,q.
onclick=()=>ma(c,!c.is_enabled),q},ge=0,K=null,re=60,ke=()=>!a("el").hidden,s=()=>L.find(c=>c.id===ge);function _(c,q){let H=a("el-dice");d(H,c),H.dataset.tono=q?"mal":"bien"}function U(c){ge=c,K=null,re=60,_(""),a("el").
hidden=!1,x(!0),T.abrir(E),a("el-c").scrollTop=0,Ce(),a("el-x").focus({preventScroll:!0}),me().then(Ce,()=>{})}function E(){a("el").hidden||(a("el").hidden=!0,ge=0,F(),x(!1),T.cerrar(E),ra())}let ye=(c,q,H)=>na(c,{schedule_items:q},
()=>Ie(async()=>{let te={schedule_items:q.map(Be=>({...Be,start_date:Be.start_date||null,end_date:Be.end_date||null,days:(Be.days||[]).map(Number)}))};if(q.length||(te.backend_options=(c.backend_options||[]).filter(Be=>Be!==
"interrupt")),await u("playlist/"+c.id,{method:"PUT",json:te}),((await u("playlist/"+c.id)).schedule_items||[]).length!==q.length)throw Ve("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+c.name+"»: "+(q.length?Qa(q.map(De)):"todo el día"),{lista:c.name}),H}));async function Pe(c,q,H){let te=new Map;q.filter(ve=>!ve.deCarpeta.includes(c.id)).forEach(ve=>{let Be=ve.l.filter(qe=>qe!==
c.id&&!ve.deCarpeta.includes(qe)).concat(H?[c.id]:[]),xe=Be.sort().join();te.has(xe)||te.set(xe,{q:Be,f:[]}),te.get(xe).f.push(ve)});for(let{q:ve,f:Be}of te.values())await Ye({do:"playlist",files:Be.map(xe=>xe.path),playlists:ve}),
Be.forEach(xe=>{xe.l=ve.concat(xe.deCarpeta.filter(qe=>!ve.includes(qe)))})}function Ce(){let c=s();if(!c||a("el").hidden){!c&&ke()&&E();return}let q=a("el-c"),H=q.scrollTop,te=c.schedule_items||[];d(a("el-t"),c.name),q.
textContent="";let ve=p("p","cb-el-a");ve.append(p("span","",c.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),J(c)),q.append(ve);let Be=p("div","cb-el-s");Be.append(p("h3","","Ponerla ahora por un rato"));
let xe=p("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([be,_e])=>{let ze=A(_e,()=>oe(c,be));ze.disabled=y||!Number(c.num_songs),xe.append(ze)}),Be.append(xe),c.is_jingle||q.append(Be);let qe=p("div","cb-el\
-s");if(qe.append(p("h3","","Cuándo suena")),c.type!=="default")qe.append(p("p","cb-nota",Ga("Suena "+Re(c))));else{let be=p("div","cb-tres cb-dos-t");if([["Todo el día",()=>{te.length?S("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",l],["Sí",()=>{l(),K=null,ye(c,[],"Ahora suena todo el día.")},"fuerte"]]):(K=null,Ce())},!te.length&&!K],["A ciertas horas",()=>{te.length||(K=K||ca(),
Ce())},!!te.length||!!K]].forEach(([_e,ze,Je])=>{let ua=A(_e,ze,"");ua.setAttribute("aria-pressed",String(Je)),be.append(ua)}),qe.append(be),te.length){let _e=p("ul","cb-el-h");te.forEach((ze,Je)=>{let ua=p("li"),ba=p("b\
utton","cb-redondo");ba.innerHTML=i.quitar,ba.setAttribute("aria-label","Quitar "+De(ze)),ba.disabled=y,ba.onclick=()=>{te.length===1?S("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apa\
garla.</p>",[["Dejarla",l],["Que suene todo el día",()=>{l(),ye(c,[],"Ahora suena todo el día.")}]]):ye(c,te.filter((Na,za)=>za!==Je),"Listo: ya no suena a esa hora.")};let ka=De(ze);ua.append(p("span","",ka.charAt(0).
toUpperCase()+ka.slice(1)),ba),_e.append(ua)}),qe.append(_e)}K?qe.append(sa(c,te)):te.length&&qe.append(A("Agregar otras horas",()=>{K=ca(),Ce()}))}q.append(qe);let se=B?B.filter(be=>be.l.includes(c.id)):null,Ke=p("div",
"cb-el-s");Ke.append(p("h3","","Canciones"+(se?" ("+se.length+")":"")));let ya=p("div","cb-dos"),Ue=A("",()=>n(c)),ea=A("",()=>Me(c.id));Ue.innerHTML=i.mas+"Agregar",ea.innerHTML=pn.sube+"Subir de mi equipo",ya.append(Ue,
ea),Ke.append(ya);let ta=p("ul","cb-el-m");se?se.length?se.slice(0,re).forEach(be=>{let _e=p("button","cb-redondo");_e.innerHTML=i.quitar,_e.setAttribute("aria-label","Quitar «"+be.t+"» de la lista"),_e.disabled=y||be.
deCarpeta.includes(c.id),_e.onclick=()=>Ie(async()=>(await Pe(c,[be],!1),e.hizo("quito","Quitó «"+be.t+"» de la lista «"+c.name+"»",{t:be.t,lista:c.name}),"«"+be.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),ta.append(k(be,_e))}):ta.append(p("li","cb-vacio","Todavía no tiene canciones.")):ta.append(p("li","cb-vacio","Trayendo sus canciones…")),Ke.append(ta),se&&se.length>re&&Ke.append(A("Ver más",()=>{re+=100,Ce()})),
q.append(Ke);let f=p("p","cb-el-f"),M=A("Cambiar el nombre",()=>o(c),"cb-enlace"),Y=A("Borrar la lista",()=>le(c),"cb-enlace");f.append(M,Y),q.append(f),q.scrollTop=H}let ca=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function sa(c,q){let H=p("div","cb-el-n"),te=p("div","cb-dias");te.setAttribute("role","group"),te.setAttribute("aria-label","Qué días"),et.forEach((ea,ta)=>{let f=A(ea.slice(0,2).replace(/^./,M=>M.toUpperCase()),()=>{
K.d=K.d.includes(ta+1)?K.d.filter(M=>M!==ta+1):K.d.concat([ta+1]),f.setAttribute("aria-pressed",String(K.d.includes(ta+1))),Ue()},"");f.setAttribute("aria-pressed",String(K.d.includes(ta+1))),f.setAttribute("aria-label",
ea),te.append(f)});let ve=p("div","cb-dos"),Be=(ea,ta)=>{let f=p("label","",ea),M=p("input");return M.type="time",M.value=K[ta],M.oninput=M.onchange=()=>{K[ta]=M.value,Ue()},f.append(M),f};ve.append(Be("Empieza","de"),Be(
"Termina","a"));let xe=ea=>{let[ta,f]=String(ea||"").split(":").map(Number);return isNaN(ta)||isNaN(f)?null:ta*100+f},qe=()=>({start_time:xe(K.de),end_time:xe(K.a),start_date:null,end_date:null,days:K.d.length===7?[]:K.d.
slice().sort()}),se=p("p","cb-frase"),Ke=p("div","cb-dos"),ya=A("Guardar",()=>{let ea=qe();ye(c,q.concat([ea]),Ga("Listo: suena "+De(ea))).then(ta=>{ta&&(K=null,Ce())})},"cb-fuerte"),Ue=()=>{let ea=qe(),ta=K.d.length?ea.
start_time==null||ea.end_time==null?"Elige las dos horas.":ea.start_time===ea.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";d(se,ta||Ga("Suena "+De(ea)+(ea.end_time<ea.start_time?" del día si\
guiente":""))+" Si a esa hora ya suena otra, se turnan."),se.dataset.tono=ta?"ojo":"",ya.disabled=y||!!ta};return Ke.append(A("Cancelar",()=>{K=null,Ce()}),ya),H.append(te,ve,se,Ke),Ue(),H}function la(c,q,H){S(c,'<label>\
Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",l],["Guardar",()=>{let ve=a("nuevo").value.trim();ve&&(l(),H(ve))},"fuerte"]]);let te=a("nuevo");te.value=q,te.focus({preventScroll:!0})}
let o=c=>la("Cambiar el nombre",c.name,q=>Ie(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{name:q}}),e.hizo("lista","La lista «"+c.name+"» ahora se llama «"+q+"»",{lista:q}),"Ahora se llama «"+q+"»."))),I=()=>la(
"Crear una lista","",c=>Ie(async()=>{let q=await u("playlists",{method:"POST",json:{name:c,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,
avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+c+"»",{lista:c}),await Le(!0);let H=L.find(te=>q&&te.id===q.id)||L.filter(te=>te.name===c).pop();return H&&U(H.id),"«"+c+"»\
 está creada y apagada. Agrégale canciones y enciéndela."})),le=c=>{S("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{l(),na(
c,null,()=>Ie(async()=>(await u("playlist/"+c.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+c.name+"»",{lista:c.name}),B=null,E(),"La lista «"+c.name+"» se borró.")))}],["No borrarla",l,"fuerte"]]),a("hoj\
a-c").firstChild.textContent="Se borra «"+c.name+"»"+(Number(c.num_songs)?", con "+ut(Number(c.num_songs)):"")+" y sus horas."},m=!1,D=0,O="",X=0,r=new Set,g=80;function W(c,q){let H=a("eb-dice");d(H,c),H.dataset.tono=
q?"mal":"bien"}function n(c){m=!0,D=c?c.id:0,O="",X=0,r.clear(),g=80,a("eb-q").value="",d(a("eb-t"),c?"Agregar a «"+c.name+"»":"Poner otra"),W(""),a("eb").hidden=!1,x(!0),T.abrir(b),z(),a("eb-l").scrollTop=0,(e.movil?a(
"eb-x"):a("eb-q")).focus({preventScroll:!0}),me(!c).then(z,q=>{q.cerrada?(b(),e.entrar()):W("No se pudieron traer las canciones. Revisa el internet.",!0)})}function b(){a("eb").hidden||(a("eb").hidden=!0,m=!1,F(),x(!1),T.
cerrar(b))}function k(c,...q){let H=p("li"),te=p("button","cb-redondo cb-oir"),ve=N&&N.id===c.id,Be=p("span","cb-emi-c");return te.innerHTML=ve?i.pausa:i.play,ve&&te.classList.add("on"),te.setAttribute("aria-label",(ve?"\
Parar «":"Oír solo tú «")+c.t+"»"),te.onclick=()=>P(c),Be.append(p("b","",c.t),p("small","",[c.a,jt(c.s)].filter(Boolean).join(" · "))),H.append(te,Be,...q),H}function z(){if(!m)return;let c=a("eb-l"),q=a("eb-g"),H=c.
scrollTop;if(q.textContent=c.textContent="",!B){c.append(p("li","cb-vacio","Trayendo las canciones de la radio…"));return}let te=L.find(se=>se.id===D),ve=se=>B.filter(Ke=>Ke.l.includes(se)).length;[["","Todas",B.length]].
concat(pe().filter(se=>se.id!==D).map(se=>[se.id,se.name,ve(se.id)]).filter(se=>se[2])).forEach(([se,Ke,ya])=>{let Ue=A(Ke+" "+ya,()=>{O=se,g=80,c.scrollTop=0,z()},"");Ue.setAttribute("aria-pressed",String(O===se)),q.append(
Ue)});let Be=Di(a("eb-q").value).split(/\s+/).filter(Boolean),xe=B.filter(se=>(!O||se.l.includes(O))&&Be.every(Ke=>se.q.includes(Ke)));if(xe.slice(0,g).forEach(se=>{if(te){let ta=se.l.includes(te.id),f=r.has(se.id),M=p("\
button","cb-redondo cb-emi-mar");M.innerHTML=ta||f?i.bien:i.mas,M.disabled=ta,M.setAttribute("aria-pressed",String(ta||f)),M.setAttribute("aria-label",ta?"Ya está en la lista":(f?"Quitar":"Agregar")+" «"+se.t+"»"),M.onclick=
()=>{f?r.delete(se.id):r.add(se.id),z()},c.append(k(se,M));return}let Ke=X===se.id,ya=k(se),Ue=ya.children[1],ea=A("",()=>{X=Ke?0:se.id,z()},"cb-emi-c");if(ea.append(...Ue.childNodes),ea.setAttribute("aria-expanded",String(
Ke)),Ue.replaceWith(ea),c.append(ya),Ke){let ta=p("div","cb-emi-o"),f=A("Que siga",()=>ie(se),"cb-fuerte"),M=A("Ponerla ya",()=>$e(se));f.disabled=M.disabled=y,ta.append(f),je()||ta.append(M),ya.append(ta),ya.dataset.elegida=
"true"}}),xe.length>g){let se=p("li");se.append(A("Ver más",()=>{g+=100,z()})),c.append(se)}xe.length||c.append(p("li","cb-vacio","No hay ninguna con ese nombre.")),c.scrollTop=H;let qe=r.size;d(a("eb-ok"),te&&qe?"Agreg\
ar "+qe:"Listo"),te?W(qe?"":"Toca el + de las que quieras."):a("eb-dice").textContent||W("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{g=80,a("eb-l").scrollTop=0,z()},a("eb-x").onclick=b,a("eb-ok").onclick=
()=>{let c=L.find(H=>H.id===D),q=[...r].map(H=>B.find(te=>te.id===H)).filter(Boolean);b(),c&&q.length&&Ie(async()=>(await Pe(c,q,!0),e.hizo("lista","Agregó "+ut(q.length)+" a la lista «"+c.name+"»",{lista:c.name,n:q.length}),
q.length===1?"«"+q[0].t+"» ya está en la lista.":"Se agregaron "+ut(q.length)+"."))};let N=null;function F(){let c=N;if(c){N=null,c.a.pause();try{c.g.disconnect()}catch{}c.a.removeAttribute("src"),z(),Ce()}}function P(c){
let q=N&&N.id===c.id;if(F(),q)return;let H=e.motor(),te=new Audio,ve=H.createGain();H.createMediaElementSource(te).connect(ve),ve.connect(e.casa()),te.src="/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",te.onended=
te.onerror=()=>{N&&N.a===te&&F()},N={id:c.id,a:te,g:ve},te.play().catch(()=>{}),z(),Ce()}let V=0;function ue(c,q){let H=new Map;return c&&q.filter(te=>te.l.includes(c.id)).forEach(te=>{let ve=te.path.split("/").slice(0,-1).
join("/");ve&&H.set(ve,(H.get(ve)||0)+1)}),[...H].sort((te,ve)=>ve[1]-te[1]).map(te=>te[0])[0]||$r}function Me(c){V=c||0,a("emi-file").value="",a("emi-file").click()}let he=()=>{let c=pe().filter(te=>!te.is_jingle);S("Su\
bir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",l],["Elegir las canciones",()=>{let te=Number(a("aqui").value)||0;l(),Me(te)},"fue\
rte"]]);let q=a("aqui");c.forEach(te=>{let ve=p("option","",te.name);ve.value=te.id,q.append(ve)});let H=p("option","","Ninguna por ahora");H.value=0,q.append(H)};a("emi-file").onchange=()=>{let c=[...a("emi-file").files],
q=c.filter(te=>(/^audio\//.test(te.type)||Wr.test(te.name))&&te.size<314572800),H=L.find(te=>te.id===V);if(c.length){if(!q.length){ee("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);return}Ie(async()=>{
let te=ue(H,await me()),ve=Object.assign([],{nombres:new Set}),Be=[];for(let[qe,se]of q.entries()){let Ke=q.length>1?" ("+(qe+1)+" de "+q.length+")":"",ya=se.name.lastIndexOf("."),Ue=se.name.slice(0,ya).normalize("NFC").
replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",ea=se.name.slice(ya).toLowerCase(),ta="Subiendo «"+Ue.slice(0,60)+"»"+Ke,f=Ft(Ue)+ea;for(let M=2;B.some(Y=>Y.path===te+"/"+f)||ve.nombres.has(f);M++)f=Ft(Ue)+"-"+
M+ea;ve.nombres.add(f),ee(ta+"…");try{await e.enviar(se,te,f,(_e,ze)=>ee(ze||ta+"… "+Math.round(_e*100)+" %"));let M=null;for(let _e=0;_e<6&&!M;_e++)_e&&await Zn(700*_e),M=await e.buscar(te,f);if(!M)throw new Error("\
no aparece");let Y=String(M.media.title||""),be=Ue.split(/\s+[-–]\s+/);(!Y||Ft(Y.replace(/\.\w{2,5}$/,""))===f.slice(0,-ea.length))&&await u("file/"+M.media.id,{method:"PUT",json:be.length>1?{title:be.slice(1).join(" -\
 "),artist:be[0]}:{title:Ue}}).catch(()=>{}),ve.push(M.media.id)}catch(M){if(M.cerrada)throw M;Be.push(se.name)}}if(!ve.length)throw Ve("No se pudo subir. Revisa el internet e intenta otra vez.");let xe=(await me(!0)).filter(
qe=>ve.includes(qe.id));return H&&await Pe(H,xe,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ut(ve.length)+(H?" a la lista «"+H.name+"»":""),{n:ve.length,lista:H?H.name:""}),(ve.length===1?"«"+(xe[0]?xe[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+ut(ve.length))+(H?", en «"+H.name+"».":".")+(Be.length?" No se pudo con "+ut(Be.length)+".":"")})}};function Ne(){if(e.yo().fase!=="lista"){S("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",l,"fuerte"]]);return}let c=je();S("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(c?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",l],["Sí, reiniciarla",()=>{l(),Ie(async()=>{Ge("Reiniciando la rad\
io…"),await u("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Zn(4e3);for(let q=0;q<12;q++){let H=await u("status").catch(()=>null);if(H&&H.backendRunning&&H.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await Zn(2500)}throw Ve("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let we=()=>!a("el").hidden||!a("eb").hidden,Xe=c=>{let q=Ba(e.zona(),new Date(
c*1e3));return qt(Math.floor(q.m/60),q.m%60)};function oa(){let c=Oe(),q=je(),H=Date.now()/1e3;d(a("emi-t"),q==="yo"?"Tú, en vivo":c?c.t:"Mirando qué suena…"),d(a("emi-a"),q==="yo"?"La programación espera a que termi\
nes":c?[c.a,q?"en vivo":c.de?"de «"+c.de+"»":""].filter(Boolean).join(" · "):"");let te=c&&!q?c.s:0,ve=te?Math.max(0,Math.min(te,H-c.en)):0,Be=a("emi-pr");Be.parentNode.hidden=!te,Be.style.transform=`scaleX(${te?ve/te:
0})`,d(a("emi-r1"),te?jt(ve):""),d(a("emi-r2"),te?jt(te):""),a("emi-r1").parentNode.hidden=!te;let xe=a("emi-vivo");xe.hidden=!q,q&&d(xe,q==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+q+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!q;let qe=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!qe,d(a("emi-n"),qe===
1?"1 oyente":qe+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=y||h!=="lista"}function ra(){let c=a("emi-dice"),q=a("p-radio");if(q.dataset.e=h==="cargando"&&L.length?"lista":h,c.textContent="",h==="cerrada"){
c.append(p("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let H=p("a","cb-fuerte","Entrar al panel");H.href="/login",H.target="_blank",H.rel="noopener",c.append(H,A(
"Ya entré",()=>{h="nada",Le(!0)}))}else if(h==="error")c.append(p("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),A("Intentar otra vez",()=>{h="nada",Le(!0)}));else if(h==="cargando"&&!L.length)c.append(
p("p","cb-aviso","Mirando cómo está la radio…"));else if(ce){let H=p("p","cb-aviso",ce.t);H.dataset.tono=ce.mal?"mal":"bien",c.append(H)}else if(Ee){let H=p("p","cb-aviso","La radio está apagada: no suena.");H.dataset.
tono="mal",c.append(H,A("Encenderla",Ne,"cb-fuerte"))}oa(),(h==="lista"||L.length)&&(Pa(),xa(),qa()),Ce(),z()}function Pa(){let c=a("emi-cola");if(c.textContent="",!Z.length){c.append(p("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let q=je();Z.forEach(H=>{let te=p("li"),ve=p("span","cb-emi-c");if(ve.append(p("b","",H.t),p("small","",[H.a,H.de?"«"+H.de+"»":H.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),te.append(p("time","",H.va?"Enseguida":H.en&&!q?Xe(H.en):"Después"),ve),!H.va&&H.id){let Be=p("button","cb-redondo");Be.innerHTML=i.quitar,Be.disabled=y,Be.setAttribute("aria-label","Quitar «"+H.t+"»"),
Be.onclick=()=>G(H),te.append(Be)}c.append(te)})}function xa(){let c=Ba(e.zona()),q=a("emi-dias"),H=a("emi-prog");if(q.dataset.de!==c.d+de){q.dataset.de=c.d+de,q.textContent="";for(let Ue=0;Ue<7;Ue++){let ea=tt(c.d,Ue),ta=A(
Ue===0?"Hoy":Ue===1?"Mañana":et[yt(ea)-1].replace(/^./,f=>f.toUpperCase()),()=>{de=Ue,xa()},"");ta.setAttribute("aria-pressed",String(Ue===de)),q.append(ta)}}let te=ft(c.d)+de,ve=[];L.filter(Ue=>Ue.is_enabled&&!Ue.is_jingle&&
Number(Ue.num_songs)).forEach(Ue=>(Ue.schedule_items||[]).forEach(ea=>{let ta=ct(ea.start_time),f=ct(ea.end_time);pt(ea,te)&&ve.push({l:Ue,p:ta,q:f,x:ea}),f<ta&&f>0&&pt(ea,te-1)&&ve.push({l:Ue,p:0,q:f,x:ea,sigue:!0})})),
ve.sort((Ue,ea)=>Ue.p-ea.p||Ue.q-ea.q),H.textContent="";let Be=ve.length;if(de===0)for(let Ue=ve.length-1;Ue>=0;Ue--)ve[Ue].q>ve[Ue].p&&c.m>=ve[Ue].q+1&&ve.splice(Ue,1);ve.forEach(({l:Ue,p:ea,q:ta,x:f,sigue:M})=>{let Y=ne(
Ue),be=de===0&&c.m>=ea&&(c.m<ta||ta<ea),_e=A("",()=>Y?e.misProgramas():U(Ue.id),"cb-emi-p"),ze=p("span","cb-emi-c");ze.append(p("b","",Ue.name),p("small","",(Y?"Tu programa":M?"Sigue desde anoche, hasta las "+Q(on(ta)):"\
Hasta las "+Q(f.end_time))+(be?" · ahora":""))),_e.append(p("time","",M?"12:00 a. m.":zt(f.start_time)),ze),_e.insertAdjacentHTML("beforeend",pn.ve);let Je=p("li");be&&(Je.dataset.ya="true"),Je.append(_e),H.append(Je)}),
ve.length||H.append(p("li","cb-vacio",Be?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let xe=pe().filter(Ue=>Ue.is_enabled&&Number(Ue.num_songs)&&!(Ue.schedule_items||[]).length),qe=xe.
filter(Ue=>Ue.type==="default"&&!Ue.is_jingle).map(Ue=>"«"+Ue.name+"»"),se=xe.filter(Ue=>Ue.type!=="default"||Ue.is_jingle).map(Ue=>"«"+Ue.name+"» "+Re(Ue)),Ke=Ae(L,te),ya=a("emi-resto");ya.dataset.tono=Ke.length?"oj\
o":"",d(ya,[Ke.length?Ga("No hay ninguna lista "+aa(Ke))+" La radio se queda en silencio.":qe.length?(Be?"El resto del día ":"Todo el día ")+(qe.length>1?"se mezclan ":"suena ")+Qa(qe)+".":"",se.length?Ga((Ke.length||qe.
length?"También ":"Entre canciones ")+(se.length>1?"suenan ":"suena ")+Qa(se)):""].filter(Boolean).join(" "))}function qa(){let c=a("emi-l");c.textContent="",pe().sort((q,H)=>Number(H.is_enabled)-Number(q.is_enabled)||q.
name.localeCompare(H.name,"es")).forEach(q=>{let H=p("li"),te=A("",()=>U(q.id),"cb-emi-n"),ve=Re(q);te.append(p("b","",q.name),p("small","",[ut(Number(q.num_songs)||0),q.total_length?gt(q.total_length):"",q.is_enabled?ve:
"apagada"].filter(Boolean).join(" · "))),H.dataset.si=String(!!q.is_enabled),H.append(te,J(q)),c.append(H)})}a("emi-salta").onclick=Se,a("emi-pon").onclick=()=>n(),a("emi-nueva").onclick=I,a("emi-sube").onclick=he,a("em\
i-reinicia").onclick=Ne,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=E,["el","eb"].forEach(c=>a(c).addEventListener("click",q=>{q.target===a(c)&&(c==="el"?E:b)()})),setInterval(()=>{document.
hidden||!e.seVe()||(oa(),Date.now()-ae>12e3&&h==="lista"&&!y&&!we()&&(ae=Date.now(),Le(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&h==="cerrada"&&e.seVe()&&(h="nada",Le(!0))});
let ga=c=>Math.floor(Date.parse(c)/1e3)||null,Ra=c=>new Date(c*1e3).toISOString();async function Va(c,q){if(c==="historial")return Ha(await u("history?start="+encodeURIComponent(Ra(Number(q.desde)||0))+"&end="+encodeURIComponent(
Ra(Number(q.hasta)||Date.now()/1e3)))).map(H=>Object.assign(w(H.song),{cuando:H.played_at,dura:H.duration||0,lista:H.playlist||"",locutor:H.streamer||"",antes:H.listeners_start||0,despues:H.listeners_end||0}));if(c==="tr\
ansmisiones"){let[H,te]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),ve=new Map(Ha(te).map(Be=>[String(Be.path).split("/").pop(),Be]));return Ha(H).map(Be=>{
let xe=ga(Be.timestampStart),qe=Be.recording&&ve.get(Be.recording.path.split("/").pop()),se=qe&&!/^stream[\s_]+\d/i.test(qe.title||"")?w(qe):null;return{id:Be.id,desde:xe,hasta:Be.timestampEnd?ga(Be.timestampEnd):null,t:se?
se.t:"",a:se?se.a:"",s:Be.streamer&&Be.streamer.display_name||"",archivo:qe?qe.id:null,programa:null}})}if(c==="oir"&&Number(q.archivo))return e.oirPrograma(Number(q.archivo));throw Object.assign(new Error("no"),{motivo:"\
no"})}return{abrir:()=>{de=0,h!=="lista"||Date.now()-ae>4e3?Le(!0):ra()},trae:Va,abierta:we,tecla:c=>c.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(E(),!0):(b(),!0),_:()=>({e:h,cola:Z,listas:L.map(c=>({id:c.id,n:c.
name,si:c.is_enabled,h:(c.schedule_items||[]).length,c:c.num_songs,o:c.backend_options})),todas:B?B.length:0,aviso:ce,ocupado:y,una:ge})}}var _t="audio/webm;codecs=opus",Oi=[1e3,2e3,4e3,8e3,15e3],Yr=600*1e3,Ni=1600,Xr=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,fa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},Ii=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),i=Math.floor(e/60)%60,S=e%60;return(a?a+":":"")+String(i).padStart(2,"0")+":"+String(S).padStart(2,"0")},Zr=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Kr=(e,a)=>`
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${a.shortcode}" aria-label="Volver a la radio">${fa.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espaci\
o="reportes">Reportes</button></nav>
    <div class="cb-marca">${e}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${oi(fa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Mi(fa)}${Vo(fa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${fa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${fa.atras}</button>${ki(
fa)}${ho(fa)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${xn}${Ci}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${ii(fa)}${Mo(fa)}
        <div class="cb-mando">${Dn}${ri}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${fa.mic}Micrófono</button>
          <button type="button" data-ver="musica">${fa.nota}Música</button>
          <button type="button" data-ver="sonidos">${fa.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${fa.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${fa.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${fa.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${fa.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${fa.
hojita}Guion</button></div>
${ko(fa)}
${$o()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${fa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${fa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Co(fa)}
${No(fa)}
${Go()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${fa.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${fa.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${fa.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${fa.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
    <div class="cb-espacio">${_i(fa)}
${Qo()}
    </div>
  </div>
${jo(fa)}${vo(fa)}${si(fa)}${ji(fa)}${Pi(fa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,es=e=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
</dd></dl>`]});function Bi({CFG:e,letras:a,donde:i,limpiarTitulo:S,movil:l}){let x=document.getElementById("webdj-original");x&&(x.hidden=!0);let T=document.getElementById("footer");T&&(T.hidden=!0);let u=document.createElement(
"div");u.innerHTML=Kr(a,e).trim(),i.insertAdjacentElement("afterbegin",u.firstChild);let v=document.getElementById("cb"),d=t=>document.getElementById("cb-"+t),p={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{p=Object.assign(p,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in p&&(l?p.microfono=p.mic:p.mic&&p.vol>130&&(p.vol=100),delete p.mic);let A=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(p))}catch{}},h="lista",Z=!1,L=!1,B=!1,Ee=0,de=0,ce=null,$=null,ae=null,y=!1,w=0,j=0,ne=0,pe=0,Le=0,me=!1,ee=null,Ie=null,Ve=!1,Ge=null,Ye=null,je=null,Oe=null,Ze=!1,ie=-99,$e="",Se=null,G,oe,Q,
Te,De,Re,Ae,aa,na,ma,J,ge,K,re=null,ke=null,s=!1,_=!1,U,E=p.microfono||"",ye=0,Pe=0,Ce=!1,ca=!1,sa="",la=0,o=new Set,I=new Float32Array(1024);function le(){if(!Se){Se=new(window.AudioContext||window.webkitAudioContext);let t=ia=>{
let pa=Se.createGain();return pa.gain.value=ia,pa},C=()=>{let ia=Se.createDynamicsCompressor();return ia.threshold.value=-3,ia.knee.value=0,ia.ratio.value=20,ia.attack.value=.002,ia.release.value=.2,ia};G=t(1),oe=t(1),Q=
t(0),Te=C(),De=Se.createMediaStreamDestination();try{De.channelCount=2}catch{}G.connect(oe),oe.connect(Te),Te.connect(De),Re=t(p.vol/100),ma=t(1),Ae=Se.createBiquadFilter(),Ae.type="highpass",Ae.frequency.value=80,aa=Se.
createDynamicsCompressor(),aa.threshold.value=-26,aa.knee.value=14,aa.ratio.value=3,aa.attack.value=.005,aa.release.value=.25,J=Se.createAnalyser(),J.fftSize=1024,K=Se.createAnalyser(),K.fftSize=256,K.smoothingTimeConstant=
.72,Re.connect(J),Re.connect(K);let R=ha.conectar({ctx:Se,G:t,maestro:G});na=R.entra,R.sale.connect(ma),ma.connect(G);let fe=$=Ca.conectar({ctx:Se,voz:R.oreja,G:t,limitador:C});R.sonidos.connect(fe),R.oreja.connect(Q);let Fe=t(
1);Fe.connect(fe),Oe={ctx:Se,bus:oe,casa:fe,maestro:G,intimo:Q,musica:Fe,G:t,limitador:C},m(),ge=Se.createAnalyser(),ge.fftSize=512,Te.connect(ge),va.conectar({ctx:Se,maestro:G,casa:Fe,G:t});let Qe=Se.createConstantSource();
Qe.offset.value=0,Qe.connect(G),Qe.start(),setTimeout(ha.son.preparar,l?600:1500)}return Se.state!=="running"&&Se.resume().catch(()=>{}),Se}function m(){if(Se){try{Re.disconnect(Ae)}catch{}try{Re.disconnect(na)}catch{}Ae.
disconnect(),aa.disconnect(),p.modo==="mesa"?Re.connect(na):(Re.connect(Ae),Ae.connect(aa),aa.connect(na))}}let D=()=>(p.modo!=="mesa"||Ea.dentro().length>0)&&!Ca.sinEco(),O=(t,C,R=.02)=>{Se&&t.gain.setTargetAtTime(C,Se.
currentTime,R)};async function X(t){if(s)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return La("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;
s=!0,le(),Aa(),!Ce&&!t&&La("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let C=setTimeout(()=>{s=!1,Aa(),La("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, \
ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),R=p.modo!=="mesa",fe={echoCancellation:D(),noiseSuppression:R,autoGainControl:R,channelCount:{ideal:R?1:2}};await k();let Fe=z();Fe?fe.deviceId={exact:Fe.
id}:E&&(fe.deviceId={exact:E});try{let Qe;try{Qe=await navigator.mediaDevices.getUserMedia({audio:fe})}catch(Ma){if(!fe.deviceId||!/NotFound|Overconstrained/.test(Ma.name))throw Ma;E="",delete fe.deviceId,Qe=await navigator.
mediaDevices.getUserMedia({audio:fe})}!l&&!fe.deviceId&&(await k(),Fe=z(),Fe&&W(Qe.getAudioTracks()[0].label)!==Fe.n&&(Qe.getTracks().forEach(Ma=>Ma.stop()),Qe=await navigator.mediaDevices.getUserMedia({audio:Object.assign(
fe,{deviceId:{exact:Fe.id}})})));let ia=F();return r(),re=Qe,ke=Se.createMediaStreamSource(Qe),ke.connect(Re),U=Se.createAnalyser(),U.fftSize=1024,ke.connect(U),ye=Date.now(),Pe=0,Qe.getAudioTracks()[0].addEventListener(
"ended",()=>{re===Qe&&(r(),Ca.cerrado(),La("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Aa(),h==="graba"&&!y&&Ta.corte(),h!=="lista"&&g())}),Ne=Date.now(),he=-99,ia!==F()&&(_=!1),await N(),!0}catch(Qe){
let ia=Qe&&Qe.name;return La(ia==="NotAllowedError"||ia==="SecurityError"?l?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está\
 bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":ia==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":ia==="NotReadableError"?"O\
tro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(C),s=!1,Aa()}}function r(){if(ke){try{ke.disconnect()}catch{}
ke=null}if(re){let t=re;re=null,t.getTracks().forEach(C=>C.stop())}}function g(){setTimeout(()=>{!re&&h!=="lista"&&X().then(t=>{t||g()})},2500)}let W=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),n=[],b=0;async function k(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}Ca.leer(t),t=t.filter(R=>R.kind==="audioinput"&&R.label);let C=t.
find(R=>R.deviceId==="default");n=t.filter(R=>R.deviceId&&!/^(default|communications)$/.test(R.deviceId)).map(R=>({id:R.deviceId,n:W(R.label),raro:Xr.test(R.label),equipo:!!C&&C.label.endsWith(R.label)})),n.sort((R,fe)=>R.
raro-fe.raro||fe.equipo-R.equipo)}let z=()=>n.find(t=>t.id===E)||(l?null:n[0])||null;async function N(){if(await k(),!n.length)return;let t=d("cual");t.textContent="";let C=(fe,Fe)=>{let Qe=document.createElement("option");
Qe.value=fe,Qe.textContent=Fe,t.appendChild(Qe)};l&&C("","El de este equipo"),n.forEach(fe=>C(fe.id,fe.n+(fe.equipo?" (el de este equipo)":fe.raro?" · programa, no micrófono":"")));let R=re&&!l&&n.find(fe=>fe.n===F());
t.value=(R||z()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{Ca.antes(),clearTimeout(b),b=setTimeout(async()=>{await k(),await N(),
Ca.cambio()},250)});let F=()=>re?W(re.getAudioTracks()[0].label):"",P=!1,V=(t,C)=>{sa=t,P=!!C,la=Date.now()+7e3,La(t,"ojo")};async function ue(){if(Ce||l||h!=="lista")return;Ce=!0;let t=F(),C=E;o.add(t),La(`«${t}» no da\
 sonido. Pruebo otro micrófono…`,"ojo");let R=new Set([t]);for(let{id:fe,n:Fe}of n.slice())if(!(R.has(Fe)||!re||h!=="lista")&&(R.add(Fe),E=fe,!!await X())){for(let Qe=0;Qe<14&&!Pe;Qe++)await new Promise(ia=>setTimeout(
ia,100));if(Pe){Ce=!1,V(`«${t}» no da sonido, así que puse «${Fe}». Habla para probarlo.`),Ca.abierto();return}o.add(Fe)}re&&h==="lista"&&(E=C,await X()),Ce=!1,ca=!0}let Me=0,he=-99,Ne=0,we=0,Xe=0,oa=0,ra=0,Pa=()=>{
J.getFloatTimeDomainData(I);let t=0,C=0;for(let R of I){t+=R*R;let fe=Math.abs(R);fe>C&&(C=fe)}return C>.985&&(we=Date.now()),10*Math.log10(t/I.length+1e-10)};function xa(t){if(re){U.getFloatTimeDomainData(I);for(let C of I)
if(C>1e-5||C<-1e-5){!Pe&&p.microfono!==E&&(p.microfono=E,A()),Pe=t;return}}}setInterval(()=>{if(!Se)return;let t=Date.now();h!=="lista"&&Se.state!=="running"&&t-Me>1200&&(Me=t,Ca.revisar(),Se.resume().catch(()=>{}),La("E\
l sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let C=h==="graba",R=C&&Ta.enPausa(),fe=Ze=Ea.medir(),Fe=Ea.privado(),Qe=h==="lista"?"":Ea.nombres(),ia=[h,y,!!re,R].join();if(ia!==$e&&($e=ia,Ea.cambio()),fe&&
!ae&&it.habla(),!re){ie=-99,va.nivelar(fe),ha.son.nivelar(fe),rt.voz(!1),v.style.setProperty("--n",0),C&&!s&&La(R?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","\
ojo");return}let pa=ie=Pa();xa(t);let Ma=t-Math.max(Pe,ye);C&&l&&!y&&!R&&!s&&Pe&&Ma>2e3&&Ta.corte(),!Pe&&Ma>1500&&!ca&&!Ce&&!l&&h==="lista"&&ue(),he=Math.max(he-1.1,pa),pa>-52&&(Ne=t),pa>-38&&(Xe=t,_=!0);let _a=!y&&t-Xe<
900;_a&&!ae&&it.habla(),va.nivelar(_a||fe),ha.son.nivelar(_a||fe),rt.voz(!y&&pa>-38),Ca.vigilar(t),v.style.setProperty("--n",Math.max(0,Math.min(1,(pa+58)/46)).toFixed(2));let Ia=String(y&&h!=="lista"&&t-Xe<700);v.dataset.
habla!==Ia&&(v.dataset.habla=Ia);let Ka=y&&h==="aire"&&H<.01&&!va.cancion()&&!va.separador()&&!ha.son.suenan();Ka||(ra=t),!(qe||s||Ce||t-oa<700)&&(oa=t,R?La("En pausa: no se está grabando nada.","ojo"):y?La(t<la&&P?sa:Fe?
C?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Qe?"Tu micrófono está cerrado. Se oye a "+Qe+(va.cancion()?" y la música.":"."):va.cancion()?"Micrófono cerrado: sol\
o se oye la música.":ha.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":Ka?"Micrófono cerrado y sin música: la radio está en silencio.":C?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyen\
tes no te escuchan.",t-ra>4e3&&!Qe&&!Fe?"mal":"ojo"):Ma>2500&&!(l&&Pe)?La(Pe?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono\
 tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<la&&(P||!_)?La(sa,"ojo"):t-Ne>3500?La(h==="lista"?"Habla para probarlo: todavía no te oigo. Si y\
a estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-we<1800?La("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):he<-34?La("Se oye baj\
ito. Acércate o sube el volumen del micrófono.","ojo"):h==="volviendo"?La("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):La(h==="aire"?"Te están oyendo bien.":C?"Se está grabando bien.":Ta.
para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let qa=d("fuego"),ga=qa.getContext("2d"),Ra=new Uint8Array(128),Va=window.matchMedia&&matchMedia(
"(prefers-reduced-motion: reduce)").matches,c=0,q=0,H=0,te=d("nivel"),ve=new Float32Array(72);function Be(){let t=qa.clientWidth||260,C=Math.min(window.devicePixelRatio||1,2);c=t,qa.width=qa.height=Math.round(t*C),ga.setTransform(
C,0,0,C,0,0)}function xe(t){if(requestAnimationFrame(xe),document.hidden||t-q<32)return;q=t,(!c||qa.clientWidth!==c)&&Be();let C=c/2,R=c*.315,fe=!!(Se&&re),Fe=h==="aire";fe&&K.getByteFrequencyData(Ra),ga.clearRect(0,0,c,
c),ga.lineCap="round";for(let Qe=0;Qe<72;Qe++){let ia=Math.abs((Qe+36)%72-36)/36,pa=fe?Math.pow(Ra[2+Math.floor(ia*58)]/255,1.5):0,Ma=Va?.05:.05+.035*Math.sin(t/700+Qe*.7);ve[Qe]+=(Math.max(pa,Ma)-ve[Qe])*.38;let _a=Qe/72*
Math.PI*2+Math.PI/2,Ia=3+ve[Qe]*c*.15,Ka=Math.cos(_a),st=Math.sin(_a);ga.strokeStyle=y?"rgba(180,160,200,.35)":`hsla(${8+ve[Qe]*42},100%,${46+ve[Qe]*24}%,${fe?.95:.4})`,ga.lineWidth=c*.0135,ga.beginPath(),ga.moveTo(C+Ka*
R,C+st*R),ga.lineTo(C+Ka*(R+Ia),C+st*(R+Ia)),ga.stroke()}if(Se){ge.getFloatTimeDomainData(I);let Qe=0;for(let ia=0;ia<512;ia++){let pa=Math.abs(I[ia]);pa>Qe&&(Qe=pa)}H=Math.max(Qe,H*.9),te.style.transform=`scaleX(${Math.
min(1,Math.pow(H,.6)).toFixed(3)})`}if(Fe||h==="graba"&&!Ta.enPausa()){let Qe=.5+.5*Math.sin(t/420);ga.strokeStyle=`rgba(${Fe?"255,70,20":"251,238,214"},${.25+Qe*.35})`,ga.lineWidth=2,ga.beginPath(),ga.arc(C,C,R-5,0,7),ga.
stroke()}}requestAnimationFrame(xe);let qe=null,se=null,Ke=t=>v.querySelectorAll("[data-grabarme]").forEach(C=>ja(C,t));function ya(){if(qe||h!=="lista")return;if(se){se.pause(),se=null,Aa();return}if(!re||!window.MediaRecorder)
return;let t=MediaRecorder.isTypeSupported(_t)?_t:"",C=new MediaRecorder(De.stream,t?{mimeType:t}:{}),R=[];qe=C;let fe=6,Fe=()=>{Ke(fe?"Habla ahora… "+fe:"Un momento…"),La("Grabando tu prueba. Solo la oyes tú.","bie\
n"),fe-- >0?setTimeout(Fe,1e3):C.stop()};C.ondataavailable=Qe=>{Qe.data.size&&R.push(Qe.data)},C.onstop=()=>{qe=null;let Qe=URL.createObjectURL(new Blob(R,{type:C.mimeType})),ia=new Audio(Qe);se=ia,Ca.por(ia),ia.onended=
ia.onpause=()=>{URL.revokeObjectURL(Qe),se===ia&&(se=null),Aa()},ia.play().catch(()=>{se=null,Aa()}),Aa()},C.start(),Fe()}let Ue=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",
ea=(t,C)=>JSON.stringify({type:"hello",data:{mime:_t,user:t.u,password:t.p,audio:{channels:2,bitrate:C}}});function ta(t,C){let R=String(t&&t.reason||"");return/auth/i.test(R)?{clave:!0,t:"La emisora no aceptó esa clave.\
 Recuerda: la de locutor no es la del panel."}:/hello/i.test(R)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(R)?{t:"Ya hay alguien al aire. Espera a que termine y vuel\
ve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:C?"La emisora cortó la conexión"+(R?" («"+R+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve\
 a intentar."}}let f=()=>{let t=d("usuario").value.trim(),C=d("clave").value;return t&&C?{u:t,p:C}:null};function M(){let t=f();if(!t)return Mt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let C=d(
"comprobar");return C.disabled=!0,C.textContent="Comprobando…",Mt(""),new Promise(R=>{let fe=!1,Fe=!1,Qe=0,ia=(Ma,_a,Ia)=>{Fe||(Fe=!0,clearTimeout(Qe),C.disabled=!1,C.textContent="Comprobar la clave",Ve=Ma,Mt(_a,Ia),Ma&&
Y(t),Aa(),R(Ma))},pa;try{pa=new WebSocket(Ue(),"webcast")}catch{ia(!1,"No se pudo llegar a la emisora.","mal");return}Qe=setTimeout(()=>{try{pa.close()}catch{}ia(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),
pa.onopen=()=>{fe=!0,pa.send(ea(t,128)),setTimeout(()=>{pa.readyState===1&&(ia(!0,"Clave correcta. No salió nada al aire.","bien"),pa.close(1e3))},Ni)},pa.onclose=Ma=>{let _a=ta(Ma,fe);ia(!1,_a.t,"mal")}})}function Y(t){
if(p.usuario=t.u,A(),Ve=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}
async function be(){if(h==="graba")return Ta.terminar();if(h==="lista"&&Ta.para()==="grabar")return Ta.empezar();if(h!=="lista")return We();if($a(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(_t))return $a(/iPhone|iPad/.
test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(le(),!d("titulo").value.trim())return $a(
"Ponle nombre a tu programa.","titulo");if(!f())return $a("Falta tu clave de locutor.",d("usuario").value.trim()?"clave":"usuario");it.sostener();let t=C=>(it.soltar(),$a(C));if(!re){if(!await X())return t("Primero hay q\
ue abrir el micrófono.");Ca.abierto()}if(se&&se.pause(),Ge&&Ge.live&&Ge.live.is_live&&(await Tt(),Ge&&Ge.live&&Ge.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar\
.");Za(L),_||y?ua():ze()}function _e(){Za(!1),L&&re&&(r(),Ca.cerrado())}function ze(t=ua,C="Salir así"){let R=0,fe=Fe=>()=>{clearInterval(R),Ja(),Fe()};ht("Di unas palabras","<p>Todavía no entra tu voz por el micrófono.\
 En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",fe(()=>$a("Elige otro micrófono y habla para probarlo.","cual"))],[C,fe(t)]]),R=setInterval(()=>{d("hoja").hidden?
clearInterval(R):_&&fe(t)()},150)}let Je=0;function ua(){let t=y?5:3;h="conectando",va.cerrar(),Ua("mic"),Aa(),window.scrollTo(0,0);let C=()=>ht("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${t+1}</p><p>${y?"<\
b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(y?[["Abrir mi micrófono",()=>{L=!1,Za(!1),C()}]]:[]).concat([["To\
davía no",()=>{clearTimeout(Je),it.soltar(),h="lista",_e(),Ja(),Aa()}]]));C();let R=()=>{let fe=d("cuenta");if(fe&&(fe.textContent=t),t-- >0){Je=setTimeout(R,1e3);return}Bt=d("mic"),Ja(),Ie=f(),w=0,j=0,ne=0,Le=0,me=!1,ba()};
R()}function ba(){clearTimeout(pe),pe=0;let t=Number(p.kbps)||128,C={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};ee=C,Aa();try{C.ws=new WebSocket(Ue(),"webcast")}catch{return Na(C,null)}let R=setTimeout(()=>{if(!C.abierto){
try{C.ws.close()}catch{}Na(C,null)}},12e3);C.ws.onopen=()=>{if(clearTimeout(R),C.abierto=!0,ee!==C){C.ws.close(1e3);return}C.ws.send(ea(Ie,t)),C.rec=new MediaRecorder(De.stream,{mimeType:_t,audioBitsPerSecond:t*1e3}),C.rec.
ondataavailable=fe=>{fe.data.size&&C.ws.readyState===1&&C.ws.send(fe.data)},C.rec.start(1e3),setTimeout(()=>{ee===C&&C.ws.readyState===1&&ka(C)},Ni)},C.ws.onclose=fe=>{clearTimeout(R),Na(C,fe)}}function ka(t){t.seguro=!0;
let C=h==="volviendo";if(h="aire",ne=0,w||(w=Date.now()),Y(Ie),Mt(""),St(),!C){Fi(),Ot(),p.emisiones=[{en:Date.now(),t:p.titulo,h:p.habla}].concat(p.emisiones||[]).slice(0,80),A();try{history.pushState({afCabina:1},"")}catch{}}
mn(),va.alDia(),Aa(),setTimeout(Tt,4e3),ha.son.alistarFondo()}function Na(t,C){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}if(ee!==t||(ee=null,Z))return;let R=ta(C,t.abierto);if(!w||
R.clave){da(!!w?R.t:""),R.clave&&(Ve=!1,Mt(R.t,"mal")),$a(R.t,R.clave?"clave":"");return}if(ae&&(ae.cayo=!0),h="volviendo",me=!1,ne||(ne=Date.now(),j=0),Date.now()-ne>Yr&&!ae){da("Se perdió la conexión y no se pudo volve\
r.");return}pe=setTimeout(ba,Oi[Math.min(j++,Oi.length-1)]),Aa()}window.addEventListener("online",()=>{h==="volviendo"&&!ee&&!Z&&(clearTimeout(pe),ba())});function za(){clearTimeout(pe),pe=0;let t=ee;if(ee=null,Z=!0,ne=0,
h="volviendo",me=!1,t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}Aa()}function He(){Z=!1,j=0,Za(!0),ba()}function We(){if(h==="conectando"){da("");return}ht("¿Termina\
r la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ja],["Sí, terminar",()=>{Ja(),O(oe,0,.25),setTimeout(()=>{da("fin"),O(oe,1)},900)},"fuerte"]])}function da(t){dt.porque(t==="fin"?
"":t),Ea.privado()&&Ea.secreto(!1),clearTimeout(pe),clearTimeout(Je),pe=0;let C=w?(Date.now()-w)/1e3:0,R=ee;if(ee=null,Ie=null,C&&p.emisiones&&p.emisiones[0]&&(p.emisiones[0].fin=Date.now(),A()),R){if(R.fin=!0,R.rec&&R.rec.
state!=="inactive")try{R.rec.stop()}catch{}try{R.ws.close(1e3)}catch{}}Z=!1,it.soltar(),h="lista",w=0,C&&(L=!1),_e(),C&&(va.callar(),ha.acabo()),Ye&&(Ye.release().catch(()=>{}),Ye=null);let fe=$i();try{history.state&&history.
state.afCabina&&history.back()}catch{}Aa(),Tt(),C&&fe.then(Fe=>{je=Fe,ht(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su programación.":t}${C>15?" Lo \
que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Ii(C)}</dd>${Le?`<dt>Máximo de oyentes</dt><dd>${Le}</dd>`:""}${Fe?`<dt>Tu copia</dt><dd>${Zr(Fe.peso)}</dd>`:""}</\
dl>`,(Fe?[["Descargar la copia",()=>{let Qe=document.createElement("a");Qe.href=Fe.url,Qe.download=Fe.nombre,document.body.appendChild(Qe),Qe.click(),Qe.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Ja(),Wa.abrir()}],
["Listo",Ja,"fuerte"]]))})}let Da=null,Pt="",Fa=0,Rt=t=>{Pt=t.title+"|"+t.artist,Fa=0,ee&&ee.ws&&ee.ws.readyState===1&&ee.ws.send(JSON.stringify({type:"metadata",data:t}))};function St(){let t=d("titulo").value.trim(),C=d(
"habla").value.trim();p.titulo=t,p.habla=C,A(),Da={title:t||"En vivo",artist:C||e.station},Rt(Da)}function bt(){if(h!=="aire"||!Da)return;let t=p.anuncia!==!1&&y&&va.cancion(),C=t?{title:t.t,artist:t.f?e.station:t.a||e.station}:
Da;C.title+"|"+C.artist===Pt?Fa=0:Fa?Date.now()-Fa>1400&&Rt(C):Fa=Date.now()}function Ot(){let t=d("titulo").value.trim(),C=d("habla").value.trim();t&&(p.recientes=[{t,h:C}].concat((p.recientes||[]).filter(R=>R.t!==t)).slice(
0,5),A(),Jt())}function Jt(){let t=d("recientes"),C=(p.recientes||[]).filter(R=>R.t!==d("titulo").value.trim());t.textContent="",t.hidden=!C.length||h!=="lista",C.forEach(R=>{let fe=document.createElement("button");fe.type=
"button",fe.textContent=R.t,fe.onclick=()=>{d("titulo").value=R.t,d("habla").value=R.h||"",p.titulo=R.t,p.habla=R.h||"",A(),Jt()},t.appendChild(fe)})}let Yt=null;function Fi(){if(p.copia)try{let t=new MediaRecorder(De.stream,
{mimeType:_t,audioBitsPerSecond:128e3}),C=[];t.ondataavailable=R=>{R.data.size&&C.push(R.data)},t.start(5e3),Yt={r:t,partes:C,t:d("titulo").value.trim(),d:new Date}}catch{Yt=null}}function $i(){let t=Yt;return Yt=null,t?
(je&&(URL.revokeObjectURL(je.url),je=null),new Promise(C=>{let R=()=>{let fe=new Blob(t.partes,{type:"audio/webm"}),Fe=t.d,Qe=ia=>String(ia).padStart(2,"0");C(fe.size?{url:URL.createObjectURL(fe),peso:fe.size,nombre:(t.t||
"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Fe.getFullYear()+"-"+Qe(Fe.getMonth()+1)+"-"+Qe(Fe.getDate())+" "+Qe(Fe.getHours())+"."+Qe(Fe.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")R();else{t.r.onstop=
R;try{t.r.stop()}catch{R()}}})):Promise.resolve(null)}let ao=0,to=0;function Tt(){return clearTimeout(ao),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{Ge=t,to=
Date.now();let C=t.listeners&&t.listeners.current||0,R=!!(t.live&&t.live.is_live);h==="aire"&&(Le=Math.max(Le,C),R&&(me=!0)),d("oyentes").innerHTML=fa.gente+" "+C+(C===1?" oyente":" oyentes"),d("oyentes").hidden=!1,Xt()}).
catch(()=>{Ge=null,Xt()}).then(()=>{ao=setTimeout(Tt,h==="aire"&&!me?4e3:12e3)})}function Xt(){let t=Ge&&Ge.now_playing&&Ge.now_playing.song,C=d("suena");if(h==="graba")C.textContent="La radio sigue con lo suyo: esto no \
sale al aire.";else if(h==="aire")C.textContent=me?l?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(h===
"volviendo")C.textContent=Z?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(h==="conectando")C.textContent="Entrando a la emisora…";else if(!Ge)C.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Ge.live&&Ge.live.is_live)C.textContent="Ahora mismo hay alguien al aire: "+(S(t&&t.title)||"programa en v\
ivo");else{let R=Math.round((Ge.now_playing&&Ge.now_playing.remaining||0)-(Date.now()-to)/1e3);ja(C,"En la radio suena "+(S(t&&t.title)||"la programación")+(R>0?" · le quedan "+Math.floor(R/60)+":"+String(R%60).padStart(
2,"0"):""))}}async function mn(){try{navigator.wakeLock&&h!=="lista"&&!Ye&&(Ye=await navigator.wakeLock.request("screen"),Ye.addEventListener("release",()=>{Ye=null}))}catch{}}document.addEventListener("visibilitychange",
()=>{if(h==="graba"&&Ta[document.hidden?"sale":"vuelve"](),document.hidden){(h==="aire"||h==="volviendo")&&Se&&(ae={en:Date.now(),reloj:Se.currentTime,cayo:!1},it.sale());return}let t=ae;ae=null,mn(),Se&&Se.state!=="runn\
ing"&&Se.resume().catch(()=>{}),h==="lista"?Tt():t&&Qi(t)});let Gi=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function Qi(t){let C=(Date.now()-t.en)/1e3,R=it.vuelve()||{canciones:[],
nada:0},fe=C-(Se.currentTime-t.reloj),Fe=R.canciones,Qe="la radio siguió con su programación.";if(re&&!y&&setTimeout(()=>{h!=="lista"&&re&&!document.hidden&&Date.now()-Pe>1200&&X(!0)},1300),R.cedida){It("Volviste al ai\
re"+(ha.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Qe+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){It((h==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la cone\
xión un momento y "+Qe,!0);return}if(fe>7){It("Sigues al aire. Tu teléfono detuvo la Cabina "+Gi(fe)+" y en ese rato "+Qe,!0);return}C<3||!l&&!Fe.length&&!R.fondo&&!t.cerro||It("Sigues al aire. "+(Fe.length?"Mientras n\
o estabas siguió tu música: «"+Fe[Fe.length-1]+"».":R.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(y?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("befo\
reunload",t=>{(h==="aire"||h==="volviendo"||h==="graba"||Ta.subiendo()||Ea.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener("popstate",()=>{if(!(va.atras()||no.atras())&&(h==="aire"||h===
"volviendo")){try{history.pushState({afCabina:1},"")}catch{}We()}});let no=Jo(),bn=t=>document.documentElement.classList.toggle("cb-tapado",t||!d("hoja").hidden||va.abierta()||Ta.abierta()||Wa.abierta()||Ea.abierta()||At.
abierta()),hn=(t,C)=>dt.anota(t,C),va=Lo({anota:hn,$:d,I:fa,CFG:e,O:p,recordar:A,motor:le,limpiarTitulo:S,movil:l,tapar:bn,ver:t=>Ua(t),alAire:()=>h!=="lista",hablaLuego:()=>B&&Sn(),sinFonos:()=>h!=="lista"&&!!re&&!y&&!Ca.
oye(),sinMusica:()=>Zi(),empieza:()=>ha.son.pararFondo()}),vn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},Ca=Uo({$:d,O:p,recordar:A,motor:le,suave:O,hoja:ht,cerrarHoja:Ja,abrirMic:X,avisar:t=>V(t,!0),pintar:()=>Aa(),
yo:()=>({fase:h,mudo:y,flujo:re,crudo:U,senal:Pe,mics:n,ocupado:!!qe||s||Ce})}),ha=Io({anota:hn,$:d,O:p,recordar:A,motor:le,movil:l,mesa:()=>va,pintar:()=>Aa(),yo:()=>({aire:h!=="lista",graba:h==="graba",abierto:!!re,oye:Ca.
oye()})}),it=Ho({movil:l,foto:e.logo,mirar:()=>{xa(Date.now()),Ze=Ea.medir()},mesa:()=>va,son:()=>ha.son,sinPrueba:()=>ha.dejarPrueba(),ceder:za,retomar:He,yo:()=>({aire:h==="aire"||h==="volviendo",mudo:y,voz:!!re&&!y&&Se.
state==="running"&&Date.now()-Pe<(document.hidden?400:700)||Ea.acompanan(),suena:!!va.cancion()||!!va.separador()||ha.son.suenan()>0,cancion:va.cancion()})}),oo=window.AF_WEB||e.webOrigin,rt=Wo({$:d,web:oo,ver:t=>Ua(t),seVe:t=>(window.
innerWidth<900||wn()?v.dataset.vista:t==="guion"?v.dataset.centro:v.dataset.derecha)===t,sinLeer:Wi,pantalla:t=>{v.dataset.pantalla=String(t),Kt()},trae:(t,C)=>At.trae(t,C),yo:()=>{let t=va.cancion(),C=va.queda();return{
alAire:h==="aire"||h==="volviendo",desde:w||null,microfono:re?y?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&C?Math.round(C):null}}});function Wi(t){gn=t,v.querySelectorAll(".cb-cuantos").forEach(C=>{C.hidden=
!t,ja(C,t>99?"99+":String(t))}),d("ver-mens").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),lo()}let gn=0,Zt={$:d,I:fa,CFG:e,O:p,recordar:A,motor:le,movil:l,limpiarTitulo:S,hoja:ht,cerrarHoja:Ja,tapar:bn,
atras:no,faltar:t=>$a(t),contarle:(t,C)=>It(t,!!C),pintar:()=>Aa(),mesa:()=>va,efectos:()=>ha,audifonos:Ca,casa:()=>$},Wa=wo(Object.assign({hizo:(...t)=>dt.hizo(...t),grabadora:()=>Ta,zona:()=>Ge&&Ge.station&&Ge.station.
timezone||"America/Chicago",aire:()=>h!=="lista"&&h!=="graba",grabar:()=>{Ua("mic"),Ta.elegir("grabar"),window.scrollTo(0,0)}},Zt)),io=!1,Ta=li(Object.assign({pronto:t=>{io=t,Ea.cambio()},guardada:t=>dt.guardada(t),programas:()=>Wa,
abrirMic:t=>X(t),voz:t=>Za(t),habla:()=>{L=!1},despierta:()=>mn(),esperarVoz:t=>ze(t,"Grabar así"),nodo:()=>Te,chorro:()=>De.stream,yo:()=>({aire:h==="aire"||h==="volviendo",mudo:y,callado:L,flujo:re,oida:_,conSenal:Pe}),
fase:t=>{t==="lista"&&Ea.privado()&&Ea.secreto(!1),h=t,oa=0,t==="graba"&&Ua("mic"),Ea.cambio()},suelta:()=>{L=!1,_e(),Ye&&(Ye.release().catch(()=>{}),Ye=null)}},Zt)),Ea=Li(Object.assign({cb:v,web:oo,correo:(...t)=>rt.correo(
...t),nodos:()=>Oe,anota:hn,hizo:(...t)=>dt.hizo(...t),silenciar:t=>Za(t),aMensajes:()=>Ua("mensajes"),yo:()=>({fase:h,mudo:y,flujo:re,pausa:h==="graba"&&Ta.enPausa(),pronto:h==="conectando"?"aire":io?"graba":"",titulo:p.
titulo||"",habla:(p.habla||"").trim(),nivel:ie,hace:h==="graba"?Math.round(Ta.dura()*1e3):w?Date.now()-w:null}),ecoDe:()=>{if(!re||s||!D())return;re.getAudioTracks()[0].getSettings().echoCancellation===!1&&X(!0)},timbre:()=>{
vn([90,60,90]),!(!Se||Se.state!=="running"||h!=="lista"&&!Ca.oye())&&[[784,0],[1047,.16]].forEach(([t,C])=>{let R=Se.createOscillator(),fe=Se.createGain(),Fe=Se.currentTime+C;R.frequency.value=t,fe.gain.setValueAtTime(0,
Fe),fe.gain.linearRampToValueAtTime(.16,Fe+.015),fe.gain.exponentialRampToValueAtTime(.001,Fe+.5),R.connect(fe),fe.connect($),R.start(Fe),R.stop(Fe+.55)})},hablan:t=>d("inv-on").toggleAttribute("data-habla",t.length>0)},
Zt)),dt=xi({movil:l,correo:(...t)=>rt.correo(...t),empieza:()=>Ea.empieza(),cuentas:()=>Ea.cuentas(),mira:()=>({fase:h,desde:w,cedida:Z,flujo:!!re,mudo:y,pausa:h==="graba"&&Ta.enPausa(),fuera:!!ae,cancion:va.cancion(),fondo:ha.
son.fondo(),efecto:ha.activa()==="natural"?"":ha.nombre(),titulo:Da&&h!=="graba"?Da.title:p.titulo,habla:p.habla,habla1:!!re&&!y&&Date.now()-Xe<900,suena:!!va.cancion()||!!ha.son.fondo(),ellos:Ze,oyentes:Ge&&Ge.listeners?
Ge.listeners.current||0:null})}),At=Ri(Object.assign({pide:Wa.pide,enviar:Wa.enviar,buscar:Wa.buscar,entrar:Wa.entrar,misProgramas:t=>Wa.abrir(t),oirPrograma:Wa.oirlo,aReportes:()=>Ua("reportes"),hizo:(...t)=>dt.hizo(...t),
zona:()=>Ge&&Ge.station&&Ge.station.timezone||"America/Chicago",np:()=>Ge,yo:()=>({fase:h}),seVe:()=>v.dataset.vista==="radio"},Zt)),ja=(t,C)=>{t.textContent!==C&&(t.textContent=C)};function La(t,C){let R=d("dice");ja(R,
t),R.dataset.tono=C||""}function Mt(t,C){let R=d("entrada-dice");R.hidden=!t,ja(R,t),R.dataset.tono=C||""}let Ji={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},ro={efectos:"sonidos",voz:"son\
idos",separadores:"sonidos",programa:"mic"},yn="efectos";function Ua(t){t==="sonidos"?t=yn:ro[t]==="sonidos"&&(yn=t);let C=ro[t]||t;t==="guion"||t==="musica"?Nt("centro",t):(t==="mensajes"||C==="sonidos")&&Nt("derecha",t===
"mensajes"?t:"sonidos"),v.dataset.vista!==t&&(v.dataset.vista=t,v.querySelectorAll("[data-ver]").forEach(R=>{R.dataset.ver===C?R.setAttribute("aria-current","page"):R.removeAttribute("aria-current")}),window.innerWidth<900&&
window.scrollTo(0,0)),v.querySelectorAll(".cb-lados button").forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.lado===yn))),v.querySelectorAll("[data-espacio]").forEach(R=>{R.dataset.espacio===(wn()?t:"mic")?R.setAttribute(
"aria-current","page"):R.removeAttribute("aria-current")}),t==="separadores"&&va.precargar(),t==="efectos"&&(le(),ha.son.preparar()),t==="radio"&&At.abrir(),En()}function Nt(t,C){v.dataset[t]=C,v.querySelectorAll("[data-"+
t+"]").forEach(R=>{R!==v&&R.setAttribute("aria-pressed",String(R.dataset[t]===C))}),En()}function wn(){return v.dataset.vista==="radio"||v.dataset.vista==="reportes"}let En=()=>{rt.mostrar(window.innerWidth<900||wn()?[v.
dataset.vista]:[v.dataset.centro,v.dataset.derecha]),Kt()};function Kt(){let t=window.visualViewport,C=window.innerHeight,R=window.innerWidth<900&&!!t&&t.scale<1.1&&C-t.height>130&&["guion","mensajes","reportes"].includes(
v.dataset.vista);v.dataset.teclado=String(R);let fe=R?t.offsetTop:v.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,Fe=R?C-t.offsetTop-t.height:C-v.querySelector(".cb-mando").parentNode.getBoundingClientRect().
top;v.style.setProperty("--arriba",Math.round(v.dataset.pantalla==="true"&&!R?0:fe)+"px"),v.style.setProperty("--abajo",Math.round(Math.max(0,Fe))+"px")}function $a(t,C){let R=d("falta");if(R.hidden=!t,R.dataset.bien="fa\
lse",ja(R,t),C){Ua(Ji[C]);let fe=d(C);fe.scrollIntoView({block:"center",behavior:Va?"auto":"smooth"}),setTimeout(()=>fe.focus({preventScroll:!0}),Va?0:350)}}let so=0;function It(t,C){$a(t),d("falta").dataset.bien=String(
C),clearTimeout(so),so=setTimeout(()=>{d("falta").textContent===t&&$a("")},C?8e3:25e3)}let Bt=null;function ht(t,C,R){d("hoja").hidden&&(Bt=document.activeElement),d("hoja-t").textContent=t,d("hoja-c").innerHTML=C;let fe=d(
"hoja-b");fe.textContent="",(R||[["Entendido",Ja,"fuerte"]]).forEach(([Fe,Qe,ia])=>{let pa=document.createElement("button");pa.type="button",pa.textContent=Fe,pa.className=ia==="fuerte"?"cb-fuerte":"cb-suave",pa.onclick=
Qe,fe.appendChild(pa)}),d("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),fe.lastChild.focus({preventScroll:!0})}function Ja(){d("hoja").hidden=!0,bn(!1),Bt&&Bt.focus&&Bt.focus({preventScroll:!0})}function Aa(){
let t=h==="aire",C=t||h==="volviendo",R=h==="graba",fe=R&&Ta.enPausa(),Fe=Ta.para()==="grabar";v.dataset.fase=h,v.dataset.pausa=String(fe),d("para").hidden=h!=="lista",v.dataset.mic=re?y?"mudo":"abierto":"cerrado",document.
documentElement.classList.toggle("cb-vivo",C),ja(d("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:fe?"En pausa":"Grabando"}[h]),d("reloj").hidden=!C&&!R;let Qe=d("mi\
c");Qe.querySelector(".cb-i").innerHTML=(re?y:L)?fa.micno:fa.mic;let ia=s?"Abriendo…":re?C||R?y?"Hablar":"Silenciar":"Cerrar":L||R?"Abrir micrófono":"Probar micrófono";ja(Qe.querySelector("b"),ia),d("prueba").hidden=
!re||h!=="lista"||Fe,d("listos").hidden=h!=="lista"||Fe,ja(d("m-donde"),C?"Sale al aire":R?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),d("m-donde").classList.toggle("cb-sale",C||R),qe||Ke(se?"Parar la pru\
eba":"Grabar 6 segundos y oírme");let pa=d("aire");pa.classList.toggle("cb-fin",h!=="lista"),ja(pa.querySelector("b"),h==="lista"?Fe?"Empezar a grabar":"Salir al aire":h==="conectando"?"Cancelar":"Terminar"),ja(pa.querySelector(
"small"),h==="lista"?Fe?"No sale al aire":"Te escucharán en toda la radio":h==="conectando"?"Todavía no te oyen":R?"Para oírla y guardarla":"La radio sigue con su programación"),d("cambiar").hidden=!t,d("p-entrada").
hidden=C,d("entrada-bien").hidden=!Ve,["kbps","copia"].forEach(Ia=>{d(Ia).disabled=C}),v.querySelectorAll("[data-modo]").forEach(Ia=>Ia.setAttribute("aria-pressed",String(Ia.dataset.modo===p.modo))),Jt(),Xt(),Ca.pintar(),
ha.pintar(),Vt(),lo();let Ma=d("titulo").value.trim(),_a=d("habla").value.trim();ja(d("a-prog"),Ma?[Ma,_a].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),rt.estado()}let lo=()=>{let t=Ea.esperan(),C=(t.length?
t[0].nombre+" quiere entrar · ":"")+(gn?"("+gn+") ":"")+(h==="aire"||h==="volviendo"?"● AL AIRE · Cabina":h==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==C&&(document.title=
C)};function Vt(){let t=Xi(),C=t!=null&&t<=10;if(C){if(de||(de=Date.now(),vn([60,80,60])),t<=3.6&&Ki(t),Ee&&Date.now()>=Ee){co();return}}else de&&(de=0,uo());v.querySelectorAll("[data-abre]").forEach(Oa=>{Oa.hidden=!C,C&&
ja(Oa.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let R=h==="graba",fe=h==="aire"||h==="volviendo"||R,Fe=va.queda(),Qe=y&&(Fe>0||!!va.cancion());v.querySelectorAll("[data-llave]").forEach(Oa=>{Oa.hidden=
!fe;let vt=String(y);Oa.dataset.cerrado!==vt&&(Oa.dataset.cerrado=vt,Oa.firstChild.innerHTML=y?fa.micno:fa.mic);let fo=Ea.privado();ja(Oa.querySelector("b"),fo?"Hablan en privado":y?"Micrófono cerrado":R?"Tu voz se grab\
a":"Te oyen"),ja(Oa.querySelector("small"),fo?"Toca para volver al programa":y?"Toca para hablar":"Toca para silenciar tu voz")});let ia=d("alfin"),pa=d("voz-on"),Ma=ha.activa();if(pa.hidden=Ma==="natural"||Ma==="locutor",
ia.hidden=!fe||!y||C||!(Qe||B),ia.setAttribute("aria-pressed",String(B)),ja(ia,(B?"Hablas al terminar":"Hablar al terminar")+(pa.hidden?" la canción":"")+(B&&Fe?" · "+Math.floor(Fe/60)+":"+String(Math.floor(Fe%60)).padStart(
2,"0"):"")),!pa.hidden){let Oa=ha.nombre(),vt=/^voz/i.test(Oa)?Oa:"Voz: "+Oa;pa.dataset.t!==vt&&(pa.dataset.t=vt,pa.innerHTML=vt+fa.quitar,pa.setAttribute("aria-label",vt+". Quitar el efecto"))}let _a=d("son-on"),Ia=ha.son.
fondo();if(_a.hidden=!Ia&&!ha.son.largo(),!_a.hidden){let Oa=Ia?"Fondo: "+Ia.n:"Parar sonidos";_a.dataset.t!==Oa&&(_a.dataset.t=Oa,_a.innerHTML=Oa+fa.quitar,_a.setAttribute("aria-label",Ia?Oa+". Quitar":Oa))}let Ka=d("in\
v-on"),st=Ea.dentro();Ka.hidden=!st.length||v.dataset.vista==="mic"||window.innerWidth>=900,Ka.hidden||(ja(Ka.firstChild,Array.from(st[0].nombre)[0].toUpperCase()),ja(Ka.lastChild,st.length>1?st[0].nombre+" y "+(st.length-
1)+" más":st[0].nombre));let er=+!d("llega").hidden+ +!d("secreto").hidden;d("chips").hidden=ia.hidden&&pa.hidden&&_a.hidden&&Ka.hidden,v.dataset.extra=er?"3":String(Math.min(2,(C?2:+!d("chips").hidden)+ +!d("mini").hidden))}
setInterval(()=>{dt.tic(),Vt(),rt.estado();let t=new Date;if(ja(d("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),bt(),h==="lista"&&(Xt(),Yi()),w||h==="graba"){
let fe=Ii(w?(Date.now()-w)/1e3:Ta.dura());ja(d("reloj"),fe),ja(d("vivito"),fe),w||Ta.pintar()}let C=d("senal"),R=ee&&ee.ws?ee.ws.bufferedAmount:0;if(C.hidden=h!=="aire",h==="aire"){let fe=R>p.kbps*125*4;ja(C,fe?"Internet\
 lento: puede cortarse":"Conexión buena"),C.dataset.tono=fe?"mal":"bien"}},500);function Yi(){let t=!!d("clave").value;try{t=t||d("clave").matches(":-webkit-autofill")}catch{}let C={mic:!!re&&_||L,titulo:!!d("titulo").value.
trim(),clave:Ve||t&&!!d("usuario").value.trim()};v.querySelectorAll("[data-ir]").forEach(R=>{let fe=String(C[R.dataset.ir]);R.dataset.si!==fe&&(R.dataset.si=fe,R.setAttribute("aria-label",R.textContent+(C[R.dataset.ir]?"\
: listo":": falta")))})}function Za(t){!t&&Ea.privado()&&(Ea.secreto(!1),!y)||(B=!1,Ee=de=0,uo(),y=t,Se&&O(ma,t?0:1,.012),oa=0,va.alDia(),Aa())}let Sn=()=>!document.hidden||Ca.oye(),Xi=()=>{if(!B||!y||!Sn())return null;if(Ee)
return Math.max(0,(Ee-Date.now())/1e3);let t=va.queda();return t>0?t:null};function co(){Za(!1),V(h==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),vn([220])}function Zi(){
if(B){if(!Sn()){B=!1,ae&&(ae.cerro=!0),Vt();return}de&&Date.now()-de>3500?co():(Ee=Date.now()+5e3,de=de||Date.now(),Vt())}}function uo(){if(ce){try{ce.disconnect()}catch{}ce=null}}function Ki(t){ce||!$||!Ca.oye()||(ce=Se.
createGain(),ce.gain.value=.14,ce.connect($),[3,2,1].forEach(C=>{let R=Se.currentTime+t-C;if(R<Se.currentTime)return;let fe=Se.createOscillator(),Fe=Se.createGain();fe.frequency.value=C>1?880:1320,Fe.gain.setValueAtTime(
0,R),Fe.gain.linearRampToValueAtTime(1,R+.01),Fe.gain.exponentialRampToValueAtTime(.001,R+.16),fe.connect(Fe),Fe.connect(ce),fe.start(R),fe.stop(R+.18)}))}v.querySelectorAll("[data-abre-ya]").forEach(t=>{t.onclick=()=>Za(
!1)}),v.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{Za(!0),V("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Tn=()=>{re?Za(!y):d("mic").click()};if(v.querySelectorAll("[data-llave]").forEach(
t=>{t.onclick=Tn}),d("inv-on").onclick=()=>Ua("mic"),v.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>Ua(t.dataset.espacio)}),d("alfin").onclick=()=>{B=!B,va.alDia(),Vt()},d("voz-on").onclick=()=>ha.quitar(),
d("son-on").onclick=()=>{ha.son.largo()&&!ha.son.fondo()?ha.son.pararTodo():ha.son.pararFondo()},d("e-probar").onclick=()=>ya(),d("mic").onclick=async()=>{if(!re){await X()&&(L=!1,h==="graba"&&Za(!1),Aa(),La("Habla para \
probar: el fuego se mueve con tu voz.","bien"),Ca.abierto());return}if(h==="lista"){r(),Ca.cerrado(),L=!0,La("Micrófono cerrado: si sales así, no te oyen."),Aa();return}Tn()},d("aire").onclick=be,d("grabarme").onclick=
ya,d("entrada").addEventListener("submit",t=>{t.preventDefault(),M()}),d("ver").onclick=t=>{let C=d("clave"),R=C.type==="password";C.type=R?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(R)),t.currentTarget.
setAttribute("aria-label",R?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>d(t).addEventListener("input",()=>{Ve=!1,d("entrada-bien").hidden=!0,Mt(t==="usuario"&&/@/.test(d("usuario").value)?"Ese \
parece el usuario del panel. Aquí va el de locutor.":"","ojo"),$a("")})),d("titulo").addEventListener("input",()=>{p.titulo=d("titulo").value,A(),$a(""),Jt()}),d("habla").addEventListener("input",()=>{p.habla=d("habla").
value,A()}),d("cambiar").onclick=()=>{St(),Ot(),p.emisiones&&p.emisiones[0]&&(Object.assign(p.emisiones[0],{t:p.titulo,h:p.habla}),A());let t=d("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar l\
o que ven los oyentes"},1800)},d("cual").onchange=t=>{E=t.target.value,la=0,ca=o.has(t.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),re&&X()},v.querySelectorAll(
"[data-modo]").forEach(t=>{t.onclick=()=>{p.modo=t.dataset.modo,A(),m(),Aa(),re&&X()}}),d("vol").oninput=t=>{p.vol=Number(t.target.value),A(),Se&&O(Re,p.vol/100)},d("kbps").onchange=t=>{p.kbps=Number(t.target.value),A()},
d("copia").onchange=t=>{p.copia=t.target.checked,A()},d("anuncia").onchange=t=>{p.anuncia=t.target.checked,A()},v.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>Ua(t.dataset.ver)}),v.querySelectorAll(".cb-lados\
 button").forEach(t=>{t.onclick=()=>Ua(t.dataset.lado)}),["centro","derecha"].forEach(t=>v.querySelectorAll(".cb-pest [data-"+t+"]").forEach(C=>{C.onclick=()=>Nt(t,C.dataset[t])})),v.querySelector(".cb-alto a").addEventListener(
"click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(v.dataset.vista)&&(t.preventDefault(),Ua("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Kt);t.observe(v.querySelector(".cb-barra")),t.
observe(v.querySelector(".cb-alto"))}window.addEventListener("resize",En),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Kt)),v.querySelectorAll("[data-ir]").forEach(t=>{t.
onclick=()=>{t.dataset.ir==="mic"?(Ua("mic"),re||d("mic").click()):$a("",t.dataset.ir)}}),v.addEventListener("click",t=>{let C=t.target.closest("[data-hoja]");if(C){let[R,fe]=es(e)[C.dataset.hoja];ht(R,fe)}else t.target.
id==="cb-hoja"&&h!=="conectando"&&Ja()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!d("hoja").hidden&&h!=="conectando"){Ja();return}if(d("hoja").hidden&&(Ta.tecla(t)||Wa.tecla(t)||Ea.tecla(t)||At.tecla(
t))||Ta.abierta()||Wa.abierta()||Ea.abierta()||At.abierta())return;let C=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",R=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!C&&d(
"hoja").hidden;if((t.key==="m"||t.key==="M")&&R&&!t.repeat&&re&&h!=="lista"){Tn();return}if((t.key==="p"||t.key==="P")&&R&&!t.repeat&&h==="graba"){Ta.alternar();return}if((t.key==="e"||t.key==="E")&&R&&re){ha.tecla(!0);return}
if(t.shiftKey&&R&&!t.repeat&&!va.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),ha.son.favorito(Number(t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&d("hoja").hidden&&(va.abierta()||!C)&&va.tecla(
t)||va.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&d("hoja").hidden&&Ca.alternar()}),document.addEventListener("keyup",t=>{
(t.key==="e"||t.key==="E")&&ha.tecla(!1)}),window.addEventListener("blur",()=>ha.tecla(!1)),N(),d("titulo").value=p.titulo||"",d("habla").value=p.habla||"",d("vol").value=p.vol,d("kbps").value=String(p.kbps),d("copia").checked=
p.copia!==!1,d("anuncia").checked=p.anuncia!==!1,p.usuario&&(d("usuario").value=p.usuario,d("usuario").autocomplete="username",d("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==
e.officialHost&&/sslip\.io$/.test(location.hostname)&&La("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo"),Nt("centro","musica"),Nt("derecha","sonidos"),Aa(),Tt(),setTimeout(()=>{rt.abrir(
"mensajes"),Ea.mira()},1200),window.__afCabina={fase:()=>h,mudo:()=>y,confirmada:()=>me,nivel:()=>he,sale:()=>H,mesa:()=>va._(),efectos:()=>ha._(),parar:()=>ha.son.pararTodo(.1),audifonos:()=>Ca._(),ausencia:()=>it._(),marcos:()=>rt.
_(),grabadora:()=>Ta._(),programas:()=>Wa._(),invitados:()=>Ea._(),diario:()=>dt._(),radio:()=>At._(),opciones:()=>Object.assign({},p)}}var Kn="af:escribenos",eo="af:escribenos:mas";var Vi=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],as="Escribe tu respuesta",ts={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},Ui='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',ns='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',os='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',is='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',rs=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${is}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${Vi.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${Ui}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${os}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function Hi(e){let a=document.documentElement,i={},S=J=>{try{return localStorage.getItem(J)||i[J]||""}catch{return i[J]||""}},l=(J,ge)=>{i[J]=ge;try{ge?localStorage.setItem(J,ge):localStorage.removeItem(J)}catch{}},
x=S(Kn),T={};try{T=JSON.parse(S(eo)||"{}")||{}}catch{}let u=J=>{Object.assign(T,J),l(eo,JSON.stringify(T))},v=null,d=!1,p="saludo",A={},h=new Map,Z=0,L=new Set,B=0,Ee=!1,de=!1,ce=600,$=!0,ae={},y=!1,w=null,j=J=>v.querySelector(
J),ne=()=>window.innerWidth<760;function pe(J,ge,K){let re=new AbortController,ke=setTimeout(()=>re.abort(),15e3),s={};return x&&(s["X-Conversacion"]=x),ge&&(s["Content-Type"]="application/json"),fetch(e.api+(K||""),{method:J,
mode:"cors",credentials:"omit",cache:"no-store",headers:s,body:ge?JSON.stringify(ge):void 0,signal:re.signal}).then(_=>(_.status===204?Promise.resolve({}):_.json().catch(()=>({}))).then(U=>{if(!_.ok){let E=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw E.suyo=!0,E}return U})).finally(()=>clearTimeout(ke))}let Le=()=>{let J=0;return h.forEach(ge=>{J=Math.max(J,ge.id)}),J},me=()=>{let J=0;return h.forEach(ge=>{!ge.mio&&
ge.id>(T.visto||0)&&J++}),J};function ee(J,ge){ge&&(h=new Map);let K=me();if((J.mensajes||[]).forEach(re=>h.set(re.id,re)),Z=J.vistoHasta||0,L=new Set(J.atendidos||[]),J.maximo&&(ce=J.maximo),$=J.abierto!==!1,v){j(".af-c\
-saludo").textContent=J.saludo||"";let re=j(".af-c-preg"),ke=re.hidden?"":re.querySelector("span").textContent;re.hidden=!J.pregunta||!$,re.querySelector("span").textContent=J.pregunta||"",!J.pregunta&&p==="opinion"&&Se(
"saludo"),J.pregunta&&J.pregunta!==ke&&d&&Oe(),!T.nombre&&J.nombre&&u({nombre:J.nombre,lugar:J.lugar||""}),Ze()}me()>K&&!d&&e.aviso("Te contestaron en la radio"),ie()}function Ie(J){if(clearTimeout(B),Ee||document.hidden)
return Ve();Ee=!0;let ge=Le();pe("GET",null,!J&&ge?"?desde="+ge:"").then(K=>{ee(K,J),d&&Ye("")},K=>{d&&J&&!h.size&&Ye(navigator.onLine===!1?"Este equipo está sin internet.":K.suyo?K.message:"No se pudo abrir la conversa\
ción. Seguimos intentando.")}).then(()=>{Ee=!1,Ve()})}function Ve(){if(clearTimeout(B),document.hidden)return;let J=d?6e3:x&&Date.now()-(T.escribio||0)<108e5?3e4:0;J&&(B=setTimeout(Ie,J))}let Ge=J=>{let ge=new Date(J),K=ge.
toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return ge.toDateString()===new Date().toDateString()?K:ge.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+K},Ye=J=>{let ge=j(".af-c-mal");ge.hidden=
!J,ge.textContent=J||""},je=()=>{let J=j(".af-c-lista");return J.scrollHeight-J.scrollTop-J.clientHeight<60},Oe=()=>{let J=j(".af-c-lista");J.scrollTop=J.scrollHeight};function Ze(){let J=je(),ge=j(".af-c-mens"),K=[...h.
values()].sort((ke,s)=>ke.id-s.id),re=JSON.stringify([K.map(ke=>ke.id),Z,[...L],ae]);if(j(".af-c-fuera").hidden=!K.length,j(".af-c-pie").hidden=!$,ge.dataset.huella!==re){ge.dataset.huella=re,ge.textContent="";for(let ke of K){
let s=document.createElement("div"),_=document.createElement("p"),U=document.createElement("small");if(s.className="af-c-m "+(ke.mio?"mio":"suyo"),_.textContent=ke.texto,U.textContent=ke.mio?[ts[ke.tipo]||"",Ge(ke.cuando),
L.has(ke.id)?"Atendido":ke.id<=Z?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Ge(ke.cuando),s.append(_,U),ge.append(s),ae[ke.id]){let E=document.createElement("p");E.className="af-c-urge",/988/.test(ae[ke.
id])?E.innerHTML=Ui:E.textContent=ae[ke.id],ge.append(E)}}J&&Oe()}}function ie(){let J=document.getElementById("af-escribe"),ge=d?0:me();if(!J)return;J.classList.toggle("af-nuevo",!!ge);let K=J.querySelector("small"),re=ge?
"Te contestaron. Toca para leer":"Saluda o pide oración";K.textContent!==re&&(K.textContent=re)}function $e(){let J=document.getElementById("af-envivo"),ge=a.classList.contains("af-envivo")&&J&&!J.hidden?[J.querySelector(
"b"),J.querySelector("span")].map(ke=>ke?ke.textContent.trim():"").filter(Boolean).join(" · "):"",K=ge?"En vivo: "+ge:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",re=document.getElementById("af-c-sub");re.
textContent!==K&&(re.textContent=K),v.classList.toggle("af-c-suena",e.sonando())}function Se(J){p=J,v.querySelectorAll("[data-tipo]").forEach(K=>K.setAttribute("aria-pressed",String(K.dataset.tipo===J)));let ge=Vi.find(K=>K[0]===
J);j("textarea").placeholder=ge?ge[2]:as,j(".af-c-pie > .af-c-urge").hidden=J!=="oracion",j("select").value=A[J]||(J==="oracion"?"no":"nombre"),j(".af-c-preg").classList.toggle("on",J==="opinion"),je()&&requestAnimationFrame(
Oe)}function G(){let J=T.sabe&&!y;j(".af-c-quien").hidden=!!J,j(".af-c-soy").hidden=!J,j(".af-c-soy span").textContent=[T.nombre,T.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",j(".af-c-soy button").textContent=
T.nombre?"Cambiar":"Poner mi nombre",j("[name=nombre]").value=T.nombre||"",j("[name=lugar]").value=T.lugar||""}function oe(){let J=j("textarea");J.style.height="auto",J.style.height=Math.min(J.scrollHeight,132)+"px";let ge=J.
value.length,K=j(".af-c-van");K.hidden=ge<ce-100,K.textContent=ge>ce?"Te pasaste por "+(ge-ce)+" letras.":"Te quedan "+(ce-ge)+" letras.",K.classList.toggle("mucho",ge>ce)}function Q(){let J=window.visualViewport;if(!J||
!d)return;let ge=ne()&&window.innerHeight-J.height>130&&J.scale<1.1;v.classList.toggle("af-c-teclado",ge),v.style.setProperty("--abajo",ge?Math.max(0,window.innerHeight-J.height-J.offsetTop)+"px":"0px"),v.style.setProperty(
"--alto",ge?Math.round(J.height-6)+"px":""),ge&&Oe()}function Te(){let J=j("textarea"),ge=J.value.trim();if(de)return;if(!ge){Ye("Escribe algo primero."),J.focus();return}if(ge.length>ce)return;if(!x){let ke=crypto.getRandomValues(
new Uint8Array(32));x=btoa(String.fromCharCode(...ke)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),l(Kn,x)}let K=j("[name=nombre]").value.trim(),re=j("[name=lugar]").value.trim();de=!0,v.classList.add("af-c-m\
anda"),Ye(""),pe("POST",{texto:ge,tipo:p,nombre:K,lugar:re,lectura:j("select").value,web:j(".af-c-web").value}).then(ke=>{ke.mensaje&&(h.set(ke.mensaje.id,Object.assign({mio:!0,tipo:p,texto:ge,cuando:new Date().toISOString()},
ke.mensaje)),ke.ayuda&&(ae[ke.mensaje.id]=ke.ayuda)),J.value="",u({escribio:Date.now(),nombre:K,lugar:re,sabe:!0}),y=!1,G(),oe(),p==="opinion"&&Se("saludo"),Ze(),Oe()},ke=>Ye(ke.suyo?ke.message:navigator.onLine===!1?"Est\
e equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{de=!1,v.classList.remove("af-c-manda"),Ve()})}function De(J){let ge=j(".af-c-fuera");if(J===
"pide"){ge.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',Oe();return}let K=()=>{ge.innerHTML='<button type="butt\
on" data-borra="pide">Borrar mi conversación</button>'};if(J==="no")return K();pe("DELETE").then(()=>{x="",l(Kn,""),T={},l(eo,""),h=new Map,ae={},K(),G(),Ze(),ie(),e.aviso("Tu conversación se borró")},re=>{K(),Ye(re.suyo?
re.message:"No se pudo borrar. Prueba otra vez.")})}function Re(){let J=document.createElement("div");J.innerHTML=rs,v=J.firstElementChild,document.body.append(v);let ge=document.createElement("div");ge.id="af-c-sombra",
ge.onclick=aa,v.before(ge),v.addEventListener("click",K=>{let re=K.target.closest("button");re&&(re.classList.contains("af-c-x")?aa():re.classList.contains("af-c-radio")?(e.tocar(),setTimeout($e,300)):re.dataset.tipo?(Se(
re.dataset.tipo),ne()||j("textarea").focus()):re.dataset.borra?De(re.dataset.borra):re.parentNode.classList.contains("af-c-preg")?(Se("opinion"),j("textarea").focus()):re.parentNode.classList.contains("af-c-soy")&&(y=!0,
G(),j("[name=nombre]").focus()))}),j("form").addEventListener("submit",K=>{K.preventDefault(),Te()}),j("textarea").addEventListener("input",()=>{oe(),Ye("")}),j("textarea").addEventListener("keydown",K=>{K.key==="Enter"&&
!K.shiftKey&&!K.isComposing&&!ne()&&(K.preventDefault(),Te())}),j("select").addEventListener("change",()=>{A[p]=j("select").value}),v.addEventListener("keydown",K=>{K.key==="Escape"&&(K.stopPropagation(),aa())}),window.visualViewport&&
["resize","scroll"].forEach(K=>window.visualViewport.addEventListener(K,Q)),Se("saludo"),G()}function Ae(){if(d)return;v||Re(),w=document.activeElement,d=!0;let J=document.getElementById("af-toast");J&&J.classList.remove(
"show"),v.hidden=!1,a.classList.add("af-chat-abierto"),$e(),Ze(),Oe(),ie(),Q(),ne()?v.querySelector(".af-c-x").focus({preventScroll:!0}):j("textarea").focus(),na(),Ie(!0)}function aa(){d&&(na(),d=!1,v.hidden=!0,a.classList.
remove("af-chat-abierto"),ie(),Ve(),w&&w.focus&&w.focus({preventScroll:!0}))}function na(){let J=Le();J>(T.visto||0)&&u({visto:J})}function ma(){if(document.getElementById("af-escribe"))return;let J=document.querySelector(
".public-page .radio-control-play-button");if(!J)return;let ge=document.createElement("button");ge.id="af-escribe",ge.type="button",ge.innerHTML=ns+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i ar\
ia-hidden="true"></i>',ge.onclick=Ae,J.after(ge),ie()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(B);return}(d||x&&Date.now()-(T.escribio||0)<108e5)&&Ie()}),setInterval(()=>{
d&&($e(),na())},1e3),x&&Ie(!0),{poner:ma,abrir:Ae,cerrar:aa,abierta:()=>d,ocupado:()=>d||!!(v&&j("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var r="";try{var g=location.ancestorOrigins;g&&g.length&&(r=g[0])}catch{}if(!r)try{r=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(r)?r:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(r){r.preventDefault(),window.__afInstallPrompt=
r;var g=document.getElementById("af-cta-install");g&&g.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),S=/[?&]afforce=1/.test(location.search),l=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);l&&document.documentElement.classList.add("af-account");var x="Vol\
vemos en un momento";l||(function(){var r=window.vueComponent;function g(W){return typeof W!="function"?W:function(n,b){try{b.locale="es_ES",b.localeShort="es",b.localeWithDashes="es-US";var k=b.componentProps&&b.componentProps.
player;k&&!k.offlineText&&(k.offlineText=x)}catch{}return W.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return r},set:function(W){r=g(W)}}),r&&(window.vueComponent=
r)}catch{}})();var T=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=T&&/[?&]original=1/.test(location.search),v=T&&!u,d=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),p=!l&&/^(embed|history|embed-requests)$/.test(d),A=!l&&/^(podcasts?|ondemand)(\/|$)/.test(d);if(p?document.documentElement.classList.add("af-widget"):A?document.documentElement.classList.add("af-segunda"):!l&&!T&&
document.documentElement.classList.add("af-radio"),d==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(v){document.documentElement.classList.add("af-cabina");var h=function(){var r=document.
getElementById("webdj");return r&&(r.id="webdj-original",r.hidden=!0),!!r};if(!h()){var Z=new MutationObserver(function(){h()&&Z.disconnect()});Z.observe(document.documentElement,{childList:!0,subtree:!0})}}var L=(function(){
try{return window.self!==window.top}catch{return!0}})();L&&document.documentElement.classList.add("af-embedded");var B=!L&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);B&&document.documentElement.classList.add("af-standalone");var Ee=!1;if(L){window.addEventListener("message",function(r){if(!(r.source!==window.parent||r.origin!==e.webOrigin)){var g=r.data;g&&g.af==="web"&&g.tipo===
"hola"&&(Ee=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function de(r){if(!Ee)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:r},e.webOrigin),!0}catch{return!1}}
function ce(r){try{window.open(r,"_blank","noopener")}catch{}}(function(){var r=document.querySelector('meta[name="theme-color"]');r||(r=document.createElement("meta"),r.name="theme-color",document.head.appendChild(r)),r.
content=e.themeColor,l||(document.title=T?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var $=(function(){var r,g,W,n,b=0,k=!1,z=0,N=0,F,P,V,ue,Me,he=[],Ne=0,we=.75,Xe=.75,oa=12,ra=new Float32Array(
oa*3),Pa=1e3/30,xa=!1,qa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ga=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+oa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+oa+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function Ra(xe,qe){var se=g.createShader(xe);return g.shaderSource(se,qe),g.compileShader(se),g.getShaderParameter(se,g.COMPILE_STATUS)?se:(console.warn("[af13]",g.getShaderInfoLog(se)),null)}function Va(){var xe=Ra(g.
VERTEX_SHADER,qa),qe=Ra(g.FRAGMENT_SHADER,ga);if(!xe||!qe||(W=g.createProgram(),g.attachShader(W,xe),g.attachShader(W,qe),g.linkProgram(W),!g.getProgramParameter(W,g.LINK_STATUS)))return!1;g.useProgram(W);var se=g.createBuffer();
g.bindBuffer(g.ARRAY_BUFFER,se),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);var Ke=g.getAttribLocation(W,"p");return g.enableVertexAttribArray(Ke),g.vertexAttribPointer(Ke,2,g.FLOAT,
!1,0,0),F=g.getUniformLocation(W,"uTime"),P=g.getUniformLocation(W,"uTrail"),V=g.getUniformLocation(W,"uAspect"),ue=g.getUniformLocation(W,"uBoost"),n=g.createTexture(),g.bindTexture(g.TEXTURE_2D,n),g.texImage2D(g.TEXTURE_2D,
0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,mo()),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),
g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.uniform1i(g.getUniformLocation(W,"uMask"),0),g.enable(g.BLEND),g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA),!0}function c(xe){if(Me=xe,r=document.createElement(
"canvas"),r.id="af-firetext-canvas",g=r.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!g||!Va())return g=null,!1;xe.appendChild(r),q(),window.addEventListener("resize",q,{passive:!0}),r.addEventListener(
"webglcontextlost",function(se){se.preventDefault(),xa=!0,ve(),Me.classList.remove("af-arde")}),r.addEventListener("webglcontextrestored",function(){xa=!1,Va()&&(q(),a?Be():document.hidden||te())});function qe(se,Ke){var ya=Me.
getBoundingClientRect(),Ue=(se-ya.left)/ya.width,ea=1-(Ke-ya.top)/ya.height;Ue<-.1||Ue>1.1||ea<-.1||ea>1.1||(he.unshift({x:Ue,y:ea,s:1}),he.length>oa&&(he.length=oa),Ne=performance.now())}return window.addEventListener("\
pointermove",function(se){qe(se.clientX,se.clientY)},{passive:!0}),window.addEventListener("touchmove",function(se){var Ke=se.touches[0];Ke&&qe(Ke.clientX,Ke.clientY)},{passive:!0}),!0}function q(){if(r){var xe=Math.min(
window.devicePixelRatio||1,i?3:2),qe=r.clientWidth||700,se=r.clientHeight||350;r.width=Math.round(qe*xe),r.height=Math.round(se*xe),g.viewport(0,0,r.width,r.height),V&&(g.useProgram(W),g.uniform1f(V,qe/se))}}function H(xe){
if(k&&(S?b=setTimeout(function(){H(performance.now())},50):b=requestAnimationFrame(H),!(!S&&xe-N<Pa))){N=xe,z||(z=xe);var qe=(xe-z)/1e3;we+=(Xe-we)*.06,xe-Ne>2200&&(he.unshift({x:.5+.38*Math.sin(qe*.5),y:.62+.18*Math.sin(
qe*.33+1.7),s:.6}),he.length>oa&&(he.length=oa));for(var se=0;se<oa;se++){var Ke=he[se];Ke?(Ke.s*=.945,ra[se*3]=Ke.x,ra[se*3+1]=Ke.y,ra[se*3+2]=Ke.s):ra[se*3+2]=0}g.uniform1f(F,qe),g.uniform1f(ue,we),g.uniform3fv(P,ra),g.
drawArrays(g.TRIANGLE_STRIP,0,4),Me.classList.add("af-arde")}}function te(){k||!g||xa||(k=!0,N=0,S?b=setTimeout(function(){H(performance.now())},30):b=requestAnimationFrame(H))}function ve(){S||(k=!1,b&&(cancelAnimationFrame(
b),clearTimeout(b)),b=0)}function Be(){!g||xa||(g.uniform1f(F,6),g.uniform1f(ue,.9),ra[0]=.5,ra[1]=.6,ra[2]=.9,g.uniform3fv(P,ra),g.drawArrays(g.TRIANGLE_STRIP,0,4),Me.classList.add("af-arde"))}return{mount:function(xe){
xe.setAttribute("role","img"),xe.setAttribute("aria-label","Avivando el Fuego"),xe.innerHTML=An("grande");var qe=!1;try{qe=c(xe)}catch{}qe&&(a?Be():te())},play:function(){a||te()},pause:ve,setIntensity:function(xe){Xe=.55+
Math.max(0,Math.min(1,xe))*.75}}})(),ae=(function(){var r=28,g=[],W,n=0,b=!1,k=0;function z(F){W=document.createElement("div"),W.id="af-viz";for(var P=0;P<r;P++){var V=document.createElement("span");V.className="af-viz-b\
ar",W.appendChild(V),g.push(V)}F.appendChild(W)}function N(){if(b){var F=0;k+=.06;for(var P=0;P<r;P++){var V=.45+.4*Math.sin(k+P*.5)*Math.sin(k*.7+P);V=.15+Math.abs(V)*.85,g[P].style.transform="scaleY("+V.toFixed(3)+")",
F+=V}$.setIntensity(F/r||0),S?n=setTimeout(N,90):n=requestAnimationFrame(N)}}return{mount:function(F){z(F)},play:function(){b||(b=!0,N())},pause:function(){S||(b=!1,n&&(cancelAnimationFrame(n),clearTimeout(n)),n=0)}}})();
function y(r){var g=document.createElement("div");return g.innerHTML=r.trim(),g.firstChild}var w='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\
 aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',j='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" st\
roke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',ne='<svg viewBox="0 0 24 24" fill="no\
ne" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',pe='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"\
/><circle cx="18" cy="13.5" r="1"/></svg>',Le='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.\
2 3a7 7 0 0 0 9.8 9.8z"/></svg>',me='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="\
af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+pe+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel=\
"noopener">'+w+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+j+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+ne+"<span>Instalar app</span></button></div></header>",ee='\
<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3\
><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Ie='<div id="af-inst" class="af\
-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en t\
u pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pa\
ne" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Aña\
dir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añad\
ir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</stro\
ng> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ve='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="1\
5">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></di\
v><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Ge='<div id="af-toast" role="status" aria-live="polite"></div>',Ye='<section id="af-games" role="dialog" aria-modal="true" \
aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></\
b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+w+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="\
af-games-frame"></div></section>',je=(function(){var r=[1e3,2e3,4e3,8e3,15e3,3e4],g=12e3,W=15e3,n=2e4,b="/listen/"+e.shortcode+"/",k="/hls/"+e.shortcode+"/",z={normal:[["mp3",b+"radio.mp3"],["hls",k+"aac_hifi.m3u8"],["aa\
c",b+"ligero.aac"]],ligero:[["aac",b+"ligero.aac"],["hls",k+"aac_lofi.m3u8"],["mp3",b+"radio.mp3"]]},N=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,F={},P=0;(function(){try{var He=JSON.
parse(localStorage.getItem("af:senal")||"null");He&&He.ua===navigator.userAgent&&He.no.forEach(function(We){F[We]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(F.mp3=2)})();var V=null,ue=!1,Me="idle",he=0,Ne=0,we=0,
Xe=0,oa=0,ra=0,Pa=0,xa=-1,qa=0,ga=Va(),Ra=[];function Va(){try{var He=localStorage.getItem("af:calidad");if(He==="normal"||He==="ligero")return He}catch{}var We=navigator.connection;return We&&(We.saveData||/(^|-)(2g|3g)$/.
test(String(We.effectiveType||"")))?"ligero":"normal"}function c(){for(var He=[],We=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),da=0;da<We.length;da++)We[da]&&
He.indexOf(We[da])<0&&He.push(We[da]);return He}function q(){for(var He=z[ga],We=0;We<He.length;We++)if(!F[He[We][0]])return He[We];return F={},He[0]}function H(He){if(ue){F[q()[0]]=He;for(var We=0,da=z[ga];We<da.length;We++)
if(!F[da[We][0]]){se();return}M()}}function te(){var He=c(),We=q(),da=He[Ne%He.length]+We[1];return We[0]==="hls"?da:da+"?af="+Date.now()}function ve(He){Me!==He&&(Me=He,Be())}function Be(){for(var He=0;He<Ra.length;He++)
try{Ra[He](Me)}catch{}}function xe(){return r[Math.min(Math.max(he,1)-1,r.length-1)]}function qe(){return V||(V=new Audio,V.preload="none",V.setAttribute("playsinline",""),V.addEventListener("playing",Ke),V.addEventListener(
"timeupdate",Ue),V.addEventListener("waiting",ta),V.addEventListener("stalled",ta),V.addEventListener("progress",function(){!P&&V.readyState===0&&(P=setTimeout(function(){V.readyState===0&&H(2)},N))}),V.addEventListener(
"error",function(){V.getAttribute("src")&&(ue&&q()[0]==="hls"?H(1):M())}),V.addEventListener("ended",function(){M()}),V.addEventListener("pause",Y),ua(),V)}function se(){if(clearTimeout(we),clearTimeout(Xe),clearTimeout(
P),we=P=0,!!ue){if(qe(),navigator.onLine===!1){ve("offline");return}ve(he?"reconnecting":"connecting"),qa=Date.now()+1500;try{V.pause()}catch{}V.src=te(),Pa=Date.now(),xa=-1;var He=null;try{He=V.play()}catch{}He&&He.catch&&
He.catch(function(We){if(ue){var da=We&&We.name;if(da!=="AbortError"){if(da==="NotAllowedError"){ve("tap");return}M()}}}),Xe=setTimeout(M,W),f()}}function Ke(){clearTimeout(Xe),Pa=Date.now(),ve("playing"),ya(),clearTimeout(
oa),he&&(oa=setTimeout(function(){he=0,Be()},n))}function ya(){var He=[];for(var We in F)F[We]===2&&He.push(We);try{He.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:He}))}catch{}}function Ue(){
var He=V.currentTime;He!==xa&&(xa=He,Pa=Date.now(),ue&&(Me==="buffering"||Me==="reconnecting"||Me==="connecting")&&!V.paused&&ve("playing"))}var ea=0;function ta(){ea||!ue||Me!=="playing"||V.readyState>2||(ea=setTimeout(
function(){ea=0,ue&&Me==="playing"&&V.readyState<3&&ve("buffering")},450))}function f(){clearInterval(ra),ra=setInterval(function(){if(!ue){clearInterval(ra),ra=0;return}(Me==="playing"||Me==="buffering")&&Date.now()-Pa>
g&&M()},2e3)}function M(){if(ue&&!(Me==="reconnecting"&&we)){clearTimeout(Xe),clearTimeout(oa),clearTimeout(P);for(var He in F)F[He]===1&&delete F[He];if(he++,Ne++,navigator.onLine===!1){ve("offline");return}ve("reconnec\
ting"),we=setTimeout(se,xe())}}function Y(){!ue||Date.now()<qa||Me==="reconnecting"&&we||(clearTimeout(Xe),he++,ve("reconnecting"),we=setTimeout(se,he<=1?1500:xe()))}function be(){ue=!0,he=0,Ne=0,qe(),se(),Ze.manejar(),Ze.
actualizar()}function _e(){if(ue=!1,clearTimeout(we),clearTimeout(Xe),clearTimeout(oa),clearTimeout(P),clearInterval(ra),we=Xe=oa=ra=0,V){qa=Date.now()+1500;try{V.pause()}catch{}V.removeAttribute("src");try{V.load()}catch{}}
ve(V?"paused":"idle")}function ze(){ue&&Me!=="tap"?_e():be()}function Je(He){if(!(He!=="normal"&&He!=="ligero")){try{localStorage.setItem("af:calidad",He)}catch{}He!==ga&&(ga=He,Ne=0,ue&&(he=0,se()),Be())}}function ua(){
if(V){var He=document.querySelector('.radio-control-volume-slider input[type="range"]');if(He){var We=Number(He.value)/(Number(He.max)||100);isFinite(We)&&(V.volume=Math.max(0,Math.min(1,We)))}var da=document.querySelector(
".radio-control-volume button");if(da){var Da=String(da.getAttribute("aria-label")||da.getAttribute("title")||"").toLowerCase();V.muted=!!Da&&!/^(silenciar|mute)/.test(Da)}}}function ba(He){var We=He.closest&&He.closest(
".dropdown");if(We){var da=We.querySelector(".dropdown-toggle"),Da=We.querySelector(".dropdown-menu");da&&(da.classList.remove("show"),da.setAttribute("aria-expanded","false")),Da&&Da.classList.remove("show")}}var ka={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Na(){var He=document.documentElement,We=ue&&
Me!=="tap";He.classList.toggle("af-sonando",We),He.classList.toggle("af-ocupado",We&&Me!=="playing");var da=document.querySelector(".radio-control-play-button");if(da){var Da=We?"Pausar la radio":"Escuchar la radio",Pt=We?
Me==="playing"?"Detener":Me==="offline"?"Sin internet":Me==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";da.getAttribute("data-af")!==Pt&&da.setAttribute("data-af",Pt),da.getAttribute("aria-label")!==Da&&(da.
setAttribute("aria-label",Da),da.setAttribute("title",Da))}var Fa=document.getElementById("af-estado"),Rt=document.querySelector(".radio-controls");if(!Fa&&Rt&&(Fa=y('<p id="af-estado" role="status" aria-live="polite" hi\
dden></p>'),Rt.insertAdjacentElement("afterend",Fa)),Fa){var St=ue?Me==="reconnecting"?he>2?"Se cortó la señal · reconectando sola (intento "+he+")…":"Se cortó la señal · volviendo a conectar…":ka[Me]||"":"";Fa.
textContent!==St&&(Fa.textContent=St),Fa.hidden=!St}var bt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(bt&&bt.firstChild&&bt.firstChild.nodeType===3){var Ot=ga==="ligero"?"Ahorra datos":"Ca\
lidad normal";bt.firstChild.nodeValue!==Ot&&(bt.firstChild.nodeValue=Ot)}}function za(){document.addEventListener("click",function(We){var da=We.target;if(!(!da||!da.closest)){if(da.closest(".radio-control-play-button")){
We.preventDefault(),We.stopImmediatePropagation(),ze();return}var Da=da.closest(".radio-control-select-stream .dropdown-item");if(Da){We.preventDefault(),We.stopImmediatePropagation(),Je(/ahorra|ligero|64\s?kbps|\.aac/i.
test(Da.textContent||"")?"ligero":"normal"),ba(Da),Na();return}da.closest(".radio-control-volume button")&&setTimeout(ua,0)}},!0),document.addEventListener("input",function(We){We.target&&We.target.closest&&We.target.closest(
".radio-control-volume-slider")&&ua()},!0),window.addEventListener("online",function(){ue&&Me!=="playing"&&(he=Math.max(he,1),se())}),window.addEventListener("offline",function(){ue&&Me!=="playing"&&(clearTimeout(we),we=
0,ve("offline"))});function He(){document.hidden||!ue||(Me==="reconnecting"||Me==="offline"||V&&V.paused&&Me!=="tap"||(Me==="playing"||Me==="buffering")&&Date.now()-Pa>g)&&(he=Math.max(he,1),se())}document.addEventListener(
"visibilitychange",He),window.addEventListener("pageshow",He),window.addEventListener("focus",He),Ra.push(function(){Na(),Ze.actualizar()})}return{instalar:za,play:be,pause:_e,toggle:ze,pintar:Na,ponerCalidad:Je,estado:function(){
return Me},sonando:function(){return ue&&Me!=="tap"},calidad:function(){return ga},_audio:function(){return V},_intento:function(){return he},_forma:function(){return q()[0]}}})();function Oe(r){return String(r||"").replace(
/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ze=(function(){var r="mediaSession"in navigator?navigator.mediaSession:null,g="",W=null,n=0;function b(){if(!r)return;function F(P,V){try{r.setActionHandler(P,V)}catch{}}
F("play",function(){je.play()}),F("pause",function(){je.pause()}),F("stop",function(){je.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(P){F(P,null)})}function k(){var F=Te();
return W&&(!F.title||W.at>Date.now()-3e4)&&(F={title:W.title||F.title,artist:W.artist||F.artist,art:W.art||F.art}),F}function z(){if(r){var F=k(),P=Oe(F.title)||e.station,V=Oe(F.artist)||(F.title?e.station:e.tagline),ue=F.
art||e.logo,Me=P+"|"+V+"|"+ue,he=r.metadata,Ne=!!he&&he.title===P&&he.artist===V&&!!he.artwork&&he.artwork.length===6;if((Me!==g||!Ne)&&typeof window.MediaMetadata=="function")try{r.metadata=new window.MediaMetadata({title:P,
artist:V,album:e.station,artwork:[96,128,192,256,384,512].map(function(we){return{src:ue,sizes:we+"x"+we}})}),g=Me}catch{}try{r.playbackState=je.sonando()?"playing":je.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
n),je.sonando()&&(n=setTimeout(N,2e4))}}function N(){!window.fetch||!je.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(F){return F.json()}).then(function(F){var P=F&&F.now_playing&&F.now_playing.
song;P&&(W={title:P.title||P.text||"",artist:P.artist||"",art:P.art||"",at:Date.now()})}).catch(function(){}).then(z)}return{manejar:b,actualizar:z,consultar:N}})();!l&&!T&&je.instalar(),window.__afRadio=je;function ie(){
var r=navigator.userAgent;return/iPhone|iPad|iPod/i.test(r)?"ios":/Android/i.test(r)?"android":"desktop"}var $e='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Se=(function(){var r=0;function g(F){var P=String(F.title||F.name||"").trim();return F.
type==="streamer"?/@/.test(P)||!P?"Programa en vivo":P:/^pr[eé]dicas programadas/i.test(P)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(P)?"Adoración y ministración":/^alabanza y coros/i.test(P)?"A\
labanza y coros":P}function W(F){return new Date(F).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function n(F){var P=new Date(F),V=new Date,ue=new Date(Date.now()+
864e5);return P.toDateString()===V.toDateString()?"Hoy":P.toDateString()===ue.toDateString()?"Mañana":P.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Me){return Me.toUpperCase()})}function b(F){var P=[];
return F.slice().sort(function(V,ue){return V.start_timestamp-ue.start_timestamp}).forEach(function(V){var ue=V.start_timestamp*1e3,Me=Math.ceil(V.end_timestamp/300)*3e5,he=g(V),Ne=P[P.length-1];if(Ne&&Ne.n===he&&ue<=Ne.
f+6e4){Ne.f=Math.max(Ne.f,Me);return}P.push({n:he,a:ue,f:Me,vivo:V.type==="streamer"})}),P}function k(F){var P=document.getElementById("af-prog-lista"),V=Date.now(),ue="";P&&(P.textContent="",b(F).filter(function(Me){return Me.
f>V}).forEach(function(Me){var he=Me.a<=V+6e4,Ne=he?"Ahora":n(Me.a);if(Ne!==ue){var we=document.createElement("li");we.className="af-dia",we.textContent=Ne,P.appendChild(we),ue=Ne}var Xe=document.createElement("li"),oa=document.
createElement("b"),ra=document.createElement("span");if(Xe.className="af-bloque"+(he?" on":"")+(Me.vivo?" vivo":""),oa.textContent=Me.n,ra.textContent=(he?"Hasta las ":W(Me.a)+" a ")+W(Me.f),Xe.appendChild(oa),Xe.appendChild(
ra),he){var Pa=document.createElement("i");Pa.style.width=Math.min(100,Math.max(3,(V-Me.a)/(Me.f-Me.a)*100))+"%",Xe.appendChild(Pa)}P.appendChild(Xe)}),P.children.length||z("Música cristiana las 24 horas."))}function z(F){
var P=document.getElementById("af-prog-lista");if(P){P.textContent="";var V=document.createElement("li");V.className="af-dia",V.textContent=F,P.appendChild(V)}}function N(){Ae("af-prog"),!(Date.now()-r<6e4)&&(r||z("Busca\
ndo la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(F){return F.ok?F.json():Promise.reject()}).then(function(F){r=Date.now(),k(F)}).catch(function(){r=0,z("No\
 se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:N}})(),G='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cer\
rar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',oe=null;function Q(){if(!(l||u||document.getElementById("af-hero"))){var r=document.
querySelector("main")||document.querySelector(".public-page")||document.body;if(p){Re(),setInterval(function(){je.pintar(),Ze.actualizar()},1500);return}if(v){Bi({CFG:e,letras:An("chico"),donde:r,limpiarTitulo:Oe,movil:i});
return}r.insertAdjacentElement("afterbegin",y(me)),document.body.appendChild(y(G)),A&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.
appendChild(y(ee)),document.body.appendChild(y(Ie)),document.body.appendChild(y(Ve)),document.body.appendChild(y(Ge)),L||document.body.appendChild(y(Ye)),$.mount(document.getElementById("af-firetext")),ae.mount(document.
getElementById("af-viz-mount")),a||ae.play();var g=ie(),W=document.querySelector('.af-tab[data-tab="'+g+'"]'),n=document.querySelector('.af-pane[data-pane="'+g+'"]');if(W&&W.classList.add("active"),n&&n.classList.add("ac\
tive"),oe=Hi({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ke,sonando:function(){return je.sonando()},tocar:function(){je.toggle()}}),ma(),Re(),X(),!L&&location.hash==="#juegos"&&location.hostname===e.officialHost){
try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}J.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}oe.abrir()}
if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Se.abrir()}if(!L&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+
location.search)}catch{}B||Ae("af-inst")}}}function Te(){function r(n){var b=document.querySelector(n);return b?(b.innerText||"").trim():""}var g=document.querySelector("img.album_art"),W=r(".now-playing-title");return W===
x&&(W=""),{title:W,artist:r(".now-playing-artist"),art:g?g.src:""}}function De(){var r=Te();document.getElementById("af-np-art").src=r.art||"",document.getElementById("af-np-title").textContent=r.title||"—",document.getElementById(
"af-np-artist").textContent=r.artist||""}function Re(){Ze.manejar(),Ze.actualizar(),je.pintar()}function Ae(r){var g=document.getElementById(r);g&&(r==="af-np"&&(De(),window.__afNPT&&clearInterval(window.__afNPT),window.
__afNPT=setInterval(De,1500)),g.classList.add("show"),document.body.style.overflow="hidden")}function aa(r){var g=document.getElementById(r);g&&(g.classList.remove("show"),document.body.style.overflow="",r==="af-np"&&window.
__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function na(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),
Ae("af-inst")}function ma(){document.addEventListener("click",function(r){var g=r.target.closest&&r.target.closest("a.album-art");if(g){r.preventDefault(),Ae("af-np");return}if(r.target.closest&&r.target.closest("#af-cta\
-install")){if(r.preventDefault(),L){ce(e.radioUrl+"#instalar");return}na();return}if(r.target.closest&&r.target.closest("#af-cta-share")){r.preventDefault(),_();return}if(r.target.closest&&r.target.closest("#af-cta-game\
s")){if(r.preventDefault(),de(e.webGames))return;if(L){ce(e.radioUrl+"#juegos");return}J.open();return}if(r.target.closest&&r.target.closest("#af-cta-ministry")&&de(e.webMinistry)){r.preventDefault();return}if(r.target.closest&&
r.target.closest("#af-games-x")){r.preventDefault(),J.close(!0);return}if(r.target.closest&&r.target.closest("#af-games-play")){r.preventDefault();var W=document.querySelector(".radio-control-play-button");W&&W.click(),setTimeout(
J.sync,250);return}if(r.target.closest&&r.target.closest("#af-prog-chip")){r.preventDefault(),Se.abrir();return}if(r.target.closest&&r.target.closest("#af-timer-chip")){r.preventDefault();var n=document.getElementById("a\
f-timer-cancel");n&&(n.hidden=!Ce.end),Ae("af-timer");return}var b=r.target.closest&&r.target.closest(".af-opt");if(b){D(parseInt(b.getAttribute("data-min"),10));return}if(r.target.closest&&r.target.closest("#af-timer-ca\
ncel")){O(!1);return}var k=r.target.getAttribute&&r.target.getAttribute("data-close");if(k){aa(k);return}if(r.target.classList&&r.target.classList.contains("af-overlay")){aa(r.target.id);return}var z=r.target.getAttribute&&
r.target.getAttribute("data-tab");if(z){document.querySelectorAll(".af-tab").forEach(function(F){F.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(F){F.classList.remove("active")}),r.target.
classList.add("active");var N=document.querySelector('.af-pane[data-pane="'+z+'"]');N&&N.classList.add("active")}}),document.addEventListener("keydown",function(r){r.key==="Escape"&&(aa("af-np"),aa("af-inst"),aa("af-time\
r"))})}var J=(function(){var r=null,g=!1,W=0;function n(){if(r){var z=ca(),N=document.getElementById("af-games-play");N&&(N.classList.toggle("on",z),N.setAttribute("aria-label",z?"Pausar la radio":"Seguir la radio"));var F=Te(),
P=document.getElementById("af-games-np");P&&(P.querySelector("span").textContent=z?"La radio sigue sonando":"La radio está en pausa",P.querySelector("b").textContent=F.title?F.title+(F.artist?" · "+F.artist:""):"")}}function b(){
if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(r=r||document.getElementById("af-games"),!(!r||g)){var z=document.getElementById("af-games-frame");if(!z.firstChild){var N=document.createElement(
"iframe");N.src=e.gamesUrl,N.title="Juegos del ministerio",N.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),N.setAttribute("allowfullscreen",""),z.appendChild(N)}r.hidden=!1,g=!0,
document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}n(),clearInterval(W),W=setInterval(n,2e3)}}function k(z){if(!(!r||!g)&&(r.hidden=!0,g=!1,document.documentElement.classList.
remove("af-games-open"),clearInterval(W),W=0,z))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){g&&k(!1)}),{open:b,close:k,sync:n}})(),ge=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function K(){for(var r=document.querySelectorAll(".radio-control-select-stream"),g=0;g<r.length;g++)for(var W=document.createTreeWalker(
r[g],NodeFilter.SHOW_TEXT,null),n;n=W.nextNode();){var b=(n.nodeValue||"").trim();if(b){for(var k=0;k<ge.length;k++)if(ge[k][0].test(b)){b!==ge[k][1]&&(n.nodeValue=ge[k][1]);break}}}}var re=0;function ke(r){var g=document.
getElementById("af-toast");g&&(g.textContent=r,g.classList.add("show"),clearTimeout(re),re=setTimeout(function(){g.classList.remove("show")},3400))}function s(){var r=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ke("Enlace copiado: "+r)},function(){ke("Comparte: "+r)}):ke("Comparte: "+r)}function _(){var r={title:e.station,text:"Escucha "+e.station+
" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(r).catch(function(g){(!g||g.name!=="AbortError")&&s()});return}s()}function U(){oe&&oe.poner();var r=document.querySelector(".public-page .car\
d .card-body.buttons");if(r){document.getElementById("af-next")||(r.insertAdjacentElement("afterbegin",y('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),E="",ye()),document.getElementById("af-timer-chi\
p")||(r.appendChild(y('<button id="af-timer-chip" type="button">'+Le+"<span>Temporizador</span></button>")),le()),document.getElementById("af-prog-chip")||r.appendChild(y('<button id="af-prog-chip" type="button">'+$e+"<s\
pan>Programación</span></button>"));var g=r.querySelector('a:not([href$=".pls"]) span');g&&g.textContent!=="Historial"&&(g.textContent="Historial")}}var E="";function ye(){document.hidden||!window.fetch||fetch("/api/now\
playing/"+e.shortcode,{cache:"no-store"}).then(function(r){return r.json()}).then(function(r){Pe.poner(r);var g=r&&!(r.live&&r.live.is_live)&&r.playing_next&&r.playing_next.song,W=document.getElementById("af-next");if(W){
var n=g?g.title?g.title+(g.artist?" · "+g.artist:""):g.text||"":"";n&&n!==E&&(W.querySelector("b").textContent=n,E=n),W.hidden=!n}}).catch(function(){})}var Pe=(function(){var r="";function g(W){var n=W&&W.live&&W.live.
is_live,b=n&&W.now_playing&&W.now_playing.song||{},k=n&&!/@/.test(W.live.streamer_name||"")?Oe(W.live.streamer_name):"",z=n?Oe(b.title):"",N=n?Oe(b.artist):"";(/^en vivo\b/i.test(z)||z===e.station)&&(z="");var F=n?"v|"+k+
"|"+z+"|"+N:"";if(F!==r){r=F,document.documentElement.classList.toggle("af-envivo",!!n);var P=document.querySelector("#af-live b"),V=document.getElementById("af-envivo"),ue=document.querySelector(".af-np-live b");if(P&&(P.
textContent=n?"EN VIVO AHORA":"AL AIRE · 24/7"),ue&&(ue.textContent=n?"EN VIVO AHORA":"AL AIRE"),V&&(V.textContent="",V.hidden=!n,n)){var Me=document.createElement("b");Me.textContent=z||"Estamos en vivo",V.appendChild(
Me);var he=N||k;if(he){var Ne=document.createElement("span");Ne.textContent="con "+he,V.appendChild(Ne)}}document.title=n?"● En vivo: "+(z||k||N||e.station):e.title}}return{poner:g}})();(function(){if(l||T||!window.fetch)
return;var r=Date.now(),g=!1;function W(){return!je.sonando()&&!(oe&&oe.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function n(){g&&W()&&!document.
hidden&&(g=!1,location.reload())}function b(k){if(!document.hidden){if(g){n();return}Date.now()-r<k||(r=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(z){return z.ok?z.text():""}).then(
function(z){var N=/__afVersion\s*=\s*["']([^"']+)["']/.exec(z);N&&N[1]!==window.__afVersion&&(g=!0,n())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){b(20*6e4)}),window.addEventListener(
"pageshow",function(k){b(k.persisted?6e4:20*6e4)}),window.__afMirarVersion=b})();var Ce={end:0,iv:0};function ca(){return je.sonando()}function sa(){for(var r=document.querySelectorAll("audio"),g=0;g<r.length;g++){var W=r[g];
if(W.getAttribute("src")){var n=!W.paused;try{W.pause()}catch{}W.removeAttribute("src");try{W.load()}catch{}n&&!je.sonando()&&je.play()}}}function la(){je.sonando()&&je.pause()}function o(r){return(r<10?"0":"")+r}function I(r){
return r<60?r+" min":Math.floor(r/60)+" h"+(r%60?" "+r%60:"")}function le(){var r=document.getElementById("af-timer-chip");if(r){var g=r.querySelector("span"),W=Ce.end-Date.now();if(!Ce.end||W<=0){g.textContent="Temporiz\
ador",r.classList.remove("on"),r.setAttribute("aria-label","Temporizador para apagar la radio");return}var n=Math.floor(W/6e4),b=Math.floor(W%6e4/1e3);g.textContent="Se apaga en "+n+":"+o(b),r.classList.add("on"),r.setAttribute(
"aria-label","La radio se apaga en "+(n+1)+" minutos. Toca para cambiarlo")}}function m(){if(Ce.end&&Date.now()>=Ce.end){O(!0),la(),ke("La radio se apagó. ¡Que descanses!");return}le()}function D(r){r&&(Ce.end=Date.now()+
r*6e4,clearInterval(Ce.iv),Ce.iv=setInterval(m,1e3),le(),aa("af-timer"),ke("La radio se apagará en "+I(r)+"."))}function O(r){Ce.end=0,clearInterval(Ce.iv),Ce.iv=0,le(),r||(aa("af-timer"),ke("Temporizador quitado."))}function X(){
K(),U();var r=!1,g=new MutationObserver(function(){r||(r=!0,setTimeout(function(){r=!1,K(),U(),sa(),je.pintar(),Ze.actualizar()},60))});g.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,
characterData:!0}),setInterval(ye,3e4),window.addEventListener("pageshow",m),window.addEventListener("focus",m)}document.addEventListener("visibilitychange",function(){l||T||(document.hidden?($.pause(),ae.pause()):($.play(),
a||ae.play(),ye(),m()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Q):Q()})();})();