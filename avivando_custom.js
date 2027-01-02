/* AVIVANDO EL FUEGO · Radio · v36 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var mo=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function bo(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let i of mo)a.save(),a.translate(
i.x,i.y),a.scale(i.e,i.e),a.fill(new Path2D(i.d)),a.restore();return e}function An(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+mo.map(i=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+i.x+" "+i.y+") scale("+i.e+')" d="'+i.d+'"/>').join("")+"</svg>"}var St="Programado desde la Cabina",Mn=St+" (sin terminar)",Vt="10_Programas",tr={programa:Vt+"/Grabados",jingle:Vt+"/Jingles"},en=1572864,Ka=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],ho=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],nr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],vo=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,go=e=>`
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
  </div></div>`,ut=e=>String(e).padStart(2,"0"),Ha=e=>Array.isArray(e)?e:e&&e.rows||[],Cn=e=>new Promise(a=>setTimeout(a,e)),Ht=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",xt=(e,a)=>(e%12||12)+":"+ut(a)+(e<12?" a. m.":" p. m."),Dt=e=>xt(Math.floor(e/100),e%100),dt=e=>Math.floor(e/100)*60+e%100,on=e=>Math.floor(e/60)*100+e%60,wt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",qt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+ut(e%60)),Ga=e=>e.replace(/\.?$/,"."),Qa=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var or=(e,a,i)=>e+"-"+ut(a)+"-"+ut(i),zt=e=>{let[a,i,E]=e.split("-").map(Number);return new Date(Date.UTC(a,i-1,E))},nt=(e,a)=>{let i=zt(e);return i.setUTCDate(i.getUTCDate()+a),or(i.getUTCFullYear(),i.getUTCMonth()+1,i.
getUTCDate())},Et=e=>(zt(e).getUTCDay()+6)%7+1,an=(e,a)=>e===a?"hoy":e===nt(a,1)?"mañana":"el "+Ka[Et(e)-1]+" "+tn(e,a),tn=(e,a)=>{let[i,E,l]=e.split("-").map(Number);return l+" de "+ho[E-1]+(a&&Math.abs(zt(a)-zt(e))>26e9?
" de "+i:"")};function Ia(e,a=new Date){let i={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
E=>{i[E.type]=E.value})}catch{return Ia("",a)}return{d:i.year+"-"+i.month+"-"+i.day,m:Number(i.hour)%24*60+Number(i.minute)}}var nn=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function jn(e){let a=nn.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+ho[Number(a[2])-1]+", "+xt(Number(a[4]),Number(a[5])):""}function yo(e,a){let i=dt(e.start_time),E=a.m<i?a.d:nt(a.d,1);e.start_date&&e.start_date>E&&(E=e.start_date);for(let l=0;l<
8;l++,E=nt(E,1)){if(e.end_date&&E>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Et(E)))return{d:E,m:i}}return null}var Ja=e=>!!e.start_date&&e.start_date===e.end_date;function jt(e,a){let i=Dt(
e.start_time),E=(e.days||[]).map(Number).sort();if(Ja(e)){let l=an(e.start_date,a).replace(/^el /,"");return l.charAt(0).toUpperCase()+l.slice(1)+", "+i}return(!E.length||E.length===7?"Cada día":E.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Qa(E.map(l=>Ka[l-1])))+", "+i}var bt=e=>Math.round(zt(e)/864e5),wo=e=>new Date(e*864e5).toISOString().slice(0,10),rn=e=>(e+3)%7+1,Ut=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],ht=(e,a)=>(!e.
start_date||a>=bt(e.start_date))&&(!e.end_date||a<=bt(e.end_date))&&Ut(e).includes(rn(a));function Lt(e,a,i,E,l){let z=dt(e.start_time),S=dt(i.start_time),u=Math.max(1,a/60-2),v=Math.max(1,E/60-2),d=bt(l.d),p=new Set;for(let T=d-
1;T<d+400;T++)if(ht(e,T))for(let b=-1;b<2;b++){let K=b*1440+S-z;(K>=0?K<u:-K<v)&&ht(i,T+b)&&((T-d)*1440+z>l.m||(T+b-d)*1440+S>l.m)&&p.add(T)}return[...p]}function kn(e,a,i,E){if(!a.length)return[e];if(Ja(e))return[];if(!Ja(
i)){let z=a.map(rn),S=Ut(e).filter(u=>!z.includes(u));return S.length?[{...e,days:S}]:[]}let l=[e];for(let z of a){let S=l.pop(),u=wo(z);if(l.push({...S,end_date:nt(u,-1)}),S.end_date&&S.end_date<=u)break;l.push({...S,id:void 0,
start_date:nt(u,1)})}return l=l.filter(z=>yo(z,E)),l.length&&(l[0].id=e.id),l}function Eo(e){let{$:a,I:i,O:E,recordar:l}=e,z="/api/station/"+e.CFG.shortcode+"/",S=(n,h)=>{n.textContent!==h&&(n.textContent=h)},u=(n,h,C)=>{
let q=document.createElement(n);return h&&(q.className=h),C!=null&&(q.textContent=C),n==="button"&&(q.type="button"),q},v="nada",d=[],p=[],T="",b="",K="",k=null,V=null,Ee=0,pe=40;async function de(){let n=await fetch("/p\
rofile",{credentials:"same-origin"}),h=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await n.text());if(!h)throw Object.assign(new Error("sesión"),{cerrada:!0});return K=h[1]}async function G(n,h={},C){let q={Accept:"applicat\
ion/json"},I=!!h.method,$=h.cuerpo;h.json&&(q["Content-Type"]="application/json",$=JSON.stringify(h.json)),I&&(q["X-API-CSRF"]=K||await de());let _=await fetch(z+n,{method:h.method||"GET",headers:q,body:$,cache:"no-store"});
if(_.status===401||_.status===403){if(I&&!C)return K="",G(n,h,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!_.ok){let U=await _.json().catch(()=>null);throw Object.assign(new Error(U&&(U.formatted_message||
U.message)||String(_.status)),{estado:_.status})}return h.crudo?_:_.status===204?null:_.json().catch(()=>null)}async function te(n,h,C,q){let I=Math.max(1,Math.ceil(n.size/en)),$="cabina-"+Date.now().toString(36)+"-"+n.size,
_=1,U=0,fe=0;for(;_<=I;){let Me=n.slice((_-1)*en,Math.min(n.size,_*en)),he=new FormData,Ie={currentDirectory:h,flowChunkNumber:_,flowChunkSize:en,flowCurrentChunkSize:Me.size,flowTotalSize:n.size,flowTotalChunks:I,flowIdentifier:$,
flowFilename:C,flowRelativePath:C};Object.keys(Ie).forEach(we=>he.append(we,Ie[we])),he.append("file_data",Me,C);try{let we=await G("files/upload",{method:"POST",cuerpo:he,crudo:!0});if(_===I){if(we.status===204){if(++fe>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});_=1;continue}let Xe=await we.json().catch(()=>null);if(!Xe||Xe.success===!1)throw Object.assign(new Error(Xe&&Xe.message||"la radio no lo aceptó"),{fijo:!0})}q(
_++/I),U=0}catch(we){if(we.cerrada||we.fijo||navigator.onLine!==!1&&++U>5)throw we;if(navigator.onLine===!1){q((_-1)/I,"Sin internet: sigo en cuanto vuelva…");let Xe=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Xe>9e5)throw we;await Cn(1e3)}}else await Cn(1200*U)}}}let j=async(n,h)=>Ha(await G("files/list?currentDirectory="+encodeURIComponent(n)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(C=>String(C.path).
split("/").pop()===h&&C.media&&C.media.id);async function N({blob:n,tipo:h,titulo:C,artista:q,creada:I,ext:$,segundos:_,alir:U}){let fe=new Date(I),Me=""+fe.getFullYear()+ut(fe.getMonth()+1)+ut(fe.getDate())+"-"+ut(fe.getHours())+
ut(fe.getMinutes())+ut(fe.getSeconds())+"_"+Ht(C)+"."+$,he=tr[h];await te(n,he,Me,U),U(1,"Comprobando que llegó entera…");let Ie=null;for(let we=0;we<7&&!Ie;we++)we&&await Cn(900*we),Ie=await j(he,Me).catch(Xe=>{if(Xe.
cerrada)throw Xe;return null});if(!Ie)throw new Error("no aparece en la radio");if(Ie.size&&Math.abs(Ie.size-n.size)>4096&&Math.abs((Ie.media.length||0)-_)>3)throw new Error("llegó incompleta");return Ie.media.title!==C&&
await G("file/"+Ie.media.id,{method:"PUT",json:q?{title:C,artist:q}:{title:C}}).catch(()=>{}),v="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(h==="jingle"?"el jingle":"la grabación")+" «"+C+"»",{t:C,
s:Math.round(_)}),{id:Ie.media.id,t:C,s:_,tipo:h,listas:[]}}let y=n=>n.description===St,P=(n,h)=>!n.end_date||n.end_date>=h,re=()=>Ia(e.zona()).d,Ce=n=>(E.emisiones||[]).find(h=>n>h.en-24e4&&n<Math.max(h.en+24e4,h.fin||0));
function oe(n,h){let C=[],q=new Map,I=_=>!_||!_.title||nn.test(_.title),$=(_,U)=>{let fe=I(_)&&U&&Ce(U);return I(_)?fe&&fe.t?fe.t+(U-fe.en>24e4?" (sigue)":""):"":_.title};return Ha(h).forEach(_=>{let U=_.recording,fe=Date.
parse(_.timestampStart),Me=_.timestampEnd?Date.parse(_.timestampEnd):0,he=Me?(Me-fe)/1e3:0;if(!U){(!Me||Date.now()-Me<6e5)&&C.push({k:"b"+_.id,tipo:"vivo",t:Me?"Tu programa de hace un momento":"En vivo ahora",en:fe,s:he,
espera:Me?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let Ie=z+"streamer/"+_.streamer.id+"/broadcast/"+_.id;q.set(U.path.split("/").pop(),C.push({k:"b"+_.id,tipo:"\
vivo",en:fe,s:he,b:_.id,dj:_.streamer.id,peso:U.size,listas:[],t:$(null,fe),toca:Ie+"/download",ruta:U.path})-1)}),Ha(n).forEach(_=>{let U=String(_.path||""),fe=U.split("/");if(fe[0].toLowerCase()!==Vt.toLowerCase())return;
let Me=fe[fe.length-1],he=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(Me),Ie=/^jingles$/i.test(fe[1])?"jingle":/^en_vivo$/i.test(fe[1])?"vivo":"programa",we=q.get(Me),Xe=we==null?null:C[we],oa=Xe||{k:"m"+_.id,tipo:Ie,en:he?
new Date(+he[1],he[2]-1,+he[3],+he[4],+he[5]).getTime():(_.uploaded_at||_.mtime||0)*1e3};Xe||C.push(oa),Object.assign(oa,{id:_.id,s:_.length||oa.s||0,ruta:U,a:_.artist||"",crudo:oa.tipo==="vivo"&&I(_),t:$(_,oa.en)||oa.t,
toca:z+"file/"+_.id+"/play",listas:(_.playlists||[]).filter(ra=>!ra.folder).map(ra=>ra.id),deCarpeta:(_.playlists||[]).filter(ra=>ra.folder).map(ra=>ra.id)})}),C.forEach(_=>{let U=Ia(e.zona(),new Date(_.en));_.dia=U.d,_.
min=U.m,_.t||(_.t=_.tipo==="vivo"?"En vivo del "+tn(U.d,re()):"Grabación del "+tn(U.d,re()),_.sinNombre=!0)}),C.sort((_,U)=>U.en-_.en)}async function ee(){for(let n of d.slice()){let h=n.id&&n.crudo&&Ce(n.en);if(!(!h||!h.
t)){n.crudo=!1;try{await G("file/"+n.id,{method:"PUT",json:{title:n.t,artist:h.h||e.CFG.station}}),h.ok=1,l()}catch{}}}}let xe=n=>p.filter(h=>h.is_enabled&&y(h)&&(n.listas||[]).includes(h.id)),Ge=()=>p.find(n=>n.is_enabled&&
n.is_jingle&&/separador|jingle/i.test(n.name))||p.find(n=>n.is_enabled&&n.is_jingle);async function Be(n){if(v==="cargando")return V;let h=v;return v="cargando",(!n||h!=="lista")&&r(),V=(async()=>{try{let[C,q,I]=await Promise.
all([G("files?searchPhrase="+Vt),G("streamers/broadcasts?per_page=200"),G("playlists")]);p=Ha(I),d=oe(C,q),v="lista",Le(),ee()}catch(C){v=n&&h==="lista"&&!C.cerrada?"lista":C.cerrada?"cerrada":"error"}r()})(),V}function Ye(n){
let h=Ia(e.zona()),C=[];return xe(n).forEach(q=>(q.schedule_items||[]).filter(I=>P(I,h.d)).forEach(I=>{let $=jt(I,h.d),_=!Ja(I)&&C.find(U=>U.l===q&&U.t===$);_?_.xs.push(I):C.push({l:q,t:$,xs:[I],no:""})})),C.forEach(q=>{
let I=q.xs[0],$=[],_=Math.max(...q.xs.map(U=>U.start_date?bt(U.start_date):0));if(!Ja(I))for(let U=bt(h.d)+(h.m>=dt(I.start_time)?1:0);U<_&&$.length<3;U++)Ut(I).includes(rn(U))&&!q.xs.some(fe=>ht(fe,U))&&$.push(an(wo(U),
h.d));$.length&&(q.no=", menos "+Qa($))}),C}function Le(){if(Ne)return;let n=nt(re(),-1);p.filter(h=>h.description===Mn||y(h)&&(h.num_songs===0||Array.isArray(h.schedule_items)&&h.schedule_items.every(C=>C.end_date&&C.end_date<
n))).forEach(h=>{p=p.filter(C=>C!==h),G("playlist/"+h.id,{method:"DELETE"}).catch(()=>{})})}let Ne=0,Ze=(n,h)=>({name:n,description:Mn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,
include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:h}),se=n=>n.map(({id:h,start_time:C,end_time:q,start_date:I,end_date:$,days:_})=>({...h?{id:h}:
{},start_time:C,end_time:q,start_date:I||null,end_date:$||null,days:(_||[]).map(Number),loop_once:!1}));async function $e(n,h){Ne++;try{if(!n.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y \
vuelve a intentar.");if(n.sinNombre||n.crudo){let _=Ce(n.en);await G("file/"+n.id,{method:"PUT",json:{title:n.t,artist:n.a&&!nn.test(n.a)?n.a:_&&_.h||e.CFG.station}}),n.sinNombre=n.crudo=!1}let C=xe(n)[0],q=Ia(e.zona());
if(C){let _=await G("playlist/"+C.id),U=(_.schedule_items||[]).flatMap(fe=>kn(fe,Lt(fe,n.s,h,n.s,q),h,q)).concat([h]);await G("playlist/"+C.id,{method:"PUT",json:{schedule_items:se(U),backend_options:["interrupt","single\
_track"],is_enabled:!0}}),await Se(C.id,U.length);return}let I=await G("playlists",{method:"POST",json:Ze(n.t,se([h]))}),$=I&&(I.id||I.data&&I.data.id);if(!$){let _=Ha(await G("playlists")).filter(U=>U.description===Mn&&
U.name===n.t&&!Number(U.num_songs)).pop();$=_&&_.id}if(!$)throw new Error("La radio no creó el horario.");try{await Se($,1),await G("file/"+n.id,{method:"PUT",json:{playlists:n.listas.concat([$])}}),await G("playlist/"+
$,{method:"PUT",json:{is_enabled:!0,description:St}});let _=await Se($,1);if(!_.is_enabled||!Number(_.num_songs))throw new Error("La radio no guardó el horario.")}catch(_){throw await G("playlist/"+$,{method:"DELETE"}).
catch(()=>{}),_}}finally{Ne--}}async function Se(n,h){let C=await G("playlist/"+n);if((C.schedule_items||[]).length<h)throw new Error("La radio no guardó la hora.");return C}async function Q(n,h){Ne++;try{let C=await G(
"playlist/"+n.id),q=h(C.schedule_items||[]);q.length?await G("playlist/"+n.id,{method:"PUT",json:{schedule_items:se(q)}}):await G("playlist/"+n.id,{method:"DELETE"})}catch(C){if(C.estado!==404)throw C}finally{Ne--}}async function ie(n,h){
let C=Ge()||await G("playlists").then(I=>(p=Ha(I),Ge()));if(!C)throw new Error("No encuentro la lista de separadores.");let q=(n.listas||[]).filter(I=>I!==C.id);h&&q.push(C.id),await G("file/"+n.id,{method:"PUT",json:{playlists:q}}),
n.listas=q}let W=null,Te="semana",_e=[6],Oe=!1,Ae=null;function aa(n){W=n;let h=Ia(e.zona());Ae=null,Oe=!1,Te="semana",_e=[Et(h.d)],a("ponle-f").min=h.d,a("ponle-f").value=nt(h.d,1),a("ponle-h").value||(a("ponle-h").value=
"19:00"),a("ponle-nl").hidden=!n.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=n.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(na),Y(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus(
{preventScroll:!0})}function na(){a("ponle").hidden||(a("ponle").hidden=!0,W=null,e.tapar(!1),e.atras.cerrar(na))}function ma(){let[n,h]=(a("ponle-h").value||"").split(":").map(Number),C=a("ponle-f").value;if(isNaN(n)||isNaN(
h))return{falta:"Elige la hora."};if(Te==="vez"&&!C)return{falta:"Elige el día."};if(Te==="semana"&&!_e.length)return{falta:"Elige al menos un día de la semana."};let q=Ia(e.zona()),I=n*60+h,$=Math.min(1435,Math.max(5,
Math.ceil((W.s/60+1)/5)*5)),_={start_time:on(I),end_time:on((I+$)%1440),start_date:null,end_date:null,days:Te==="semana"?_e.slice().sort():[]};if(Te==="vez"){if(C<q.d||C===q.d&&I<=q.m)return{falta:"Esa hora ya pasó. Elig\
e otra."};_.start_date=_.end_date=C}else(q.m-I+1440)%1440<=$&&(_.start_date=q.m>=I?nt(q.d,1):q.d);return{x:_}}function Y(){if(!W)return;let n=re(),h=a("ponle-ya"),C=Ye(W);S(a("ponle-n"),"«"+W.t+"» · "+wt(W.s)),h.textContent=
"",h.hidden=!C.length,C.forEach(he=>{let Ie=u("li"),we=u("button","cb-redondo"),Xe=he.xs.map(oa=>oa.id);we.innerHTML=i.quitar,we.setAttribute("aria-label","Quitar "+he.t),we.disabled=Oe,we.onclick=()=>ke(async()=>(await Q(
he.l,oa=>oa.filter(ra=>!Xe.includes(ra.id))),e.hizo("quito","Quitó una hora de «"+W.t+"»: "+he.t,{t:W.t}),"Listo: ya no sale a esa hora.")),Ie.append(u("span","",he.t+he.no),we),h.appendChild(Ie)}),a("ponle").querySelectorAll(
"[data-cada]").forEach(he=>he.setAttribute("aria-pressed",String(he.dataset.cada===Te))),a("ponle-fl").hidden=Te!=="vez",a("ponle-d").hidden=Te!=="semana",a("ponle-d").querySelectorAll("button").forEach(he=>he.setAttribute(
"aria-pressed",String(_e.includes(Number(he.dataset.d)))));let q=ma(),I=a("ponle-dice"),$=a("ponle-si");if($.disabled=Oe||!!q.falta,S($,Oe?"Guardando…":Ae?q.x&&Ja(q.x)&&!Ja(Ae[0].y[0])?"Cambiar ese día":"Cambiarlo por\
 este":C.length?"Agregar esta hora":"Programar"),Oe)return;if(Ae){S(I,ae(q.x)),I.dataset.tono="ojo";return}if(I.dataset.tono=q.falta?"ojo":"",q.falta){S(I,q.falta);return}let _=Ia(e.zona()),U=yo(q.x,_),fe=new Date().getTimezoneOffset()!==
le()?", hora de la radio":"",Me=Te==="vez"?an(q.x.start_date,_.d):Te==="dia"?"todos los días":q.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Qa(q.x.days.map(he=>Ka[he-1]));S(I,Ga("Sale "+Me+" a las "+Dt(q.x.start_time)+
fe)+(Te!=="vez"&&U?" La próxima: "+an(U.d,_.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function ge(n,h){let C=Ia(e.zona()),q=[];for(let I of p){if(!I.is_enabled||!y(I)||(n.listas||[]).includes(I.
id))continue;let $=(d.find(U=>(U.listas||[]).includes(I.id))||{}).s||Number(I.total_length)||3600,_=(I.schedule_items||[]).filter(U=>P(U,C.d)&&Lt(U,$,h,n.s,C).length);_.length&&q.push({l:I,s:$,y:_})}return q}function ae(n){
let h=Ia(e.zona()),C=fe=>fe.replace(/^./,Me=>Me.toLowerCase()),q="«"+Ae[0].l.name+"»",{s:I,y:$}=Ae[0];if(Ae.length>1)return"A esa hora ya salen "+Qa(Ae.map(fe=>"«"+fe.l.name+"»"))+". Si lo cambias, "+(Ja(n)?"ese día \
sale este en su lugar.":"este ocupa su lugar.");if(Ja($[0]))return q+" ya está para "+Ga(C(jt($[0],h.d)))+" Si lo cambias, no sale.";if(Ja(n))return"A esa hora ya sale "+q+". Si lo cambias, ese día sale este y después "+
q+" sigue como siempre.";let _=[...new Set($.flatMap(fe=>Lt(fe,I,n,W.s,h).map(rn)))].sort(),U=Ae[0].l.schedule_items.some(fe=>P(fe,h.d)&&kn(fe,Lt(fe,I,n,W.s,h),n,h).length);return"A esa hora ya sale "+q+", "+Ga(C(jt($[0],
h.d)))+" Si lo cambias, "+(U?"ya no sale a esa hora"+(_.length>6?"":" los "+Qa(_.map(fe=>Ka[fe-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function le(){let n=new Date,h=Ia(e.zona(),n),C=zt(h.d).getTime()+h.m*6e4;return Math.
round((Math.floor(n/6e4)*6e4-C)/6e4)}async function ke(n){Oe=!0,Y();let h="",C=!1;try{h=await n()}catch(I){C=!0,I.cerrada?(ca(),h="Entra al panel de la radio y vuelve a intentar."):h=/^(La radio|No encuentro)/.test(I.message)?
I.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let q=W&&W.k;return await Be(!0),Oe=!1,Ae=null,q&&(W=d.find(I=>I.k===q)||W),Y(),W&&(S(a("ponle-dice"),h),a("ponle-dice").dataset.tono=C?"\
mal":"bien"),!C}function s(){let n=ma();if(n.falta||!W)return;let h=W,C=n.x,q=Ia(e.zona()),I=xe(h).flatMap(fe=>fe.schedule_items||[]).filter(fe=>P(fe,q.d)&&Lt(fe,h.s,C,h.s,q).length),$=I.length>0&&(Ja(C)||Ut(C).every(fe=>I.
some(Me=>!Ja(Me)&&Ut(Me).includes(fe))));if(!Ae){let fe=ge(h,C);if(fe.length){Ae=fe,Y();return}if($){S(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let _=Ae||[],U=a("pon\
le-nn").value.trim();h.sinNombre&&U&&(h.t=U),ke(async()=>{$||await $e(h,C);for(let{l:fe,s:Me}of _)await Q(fe,he=>he.flatMap(Ie=>kn(Ie,Lt(Ie,Me,C,h.s,q),C,q)));return e.hizo("programo","Programó «"+h.t+"»: "+jt(C,re()),
{t:h.t}),Ga("Listo. "+jt(C,re()))}).then(fe=>{fe&&(na(),je(Ga("«"+h.t+"» quedó programado: "+jt(C,re()).replace(/^./,Me=>Me.toLowerCase()))))})}Ka.forEach((n,h)=>{let C=u("button","",n.slice(0,2).replace(/^./,q=>q.toUpperCase()));
C.dataset.d=h+1,C.setAttribute("aria-label",n),C.onclick=()=>{_e=_e.includes(h+1)?_e.filter(q=>q!==h+1):_e.concat([h+1]),Ae=null,Y()},a("ponle-d").appendChild(C)}),a("ponle").querySelectorAll("[data-cada]").forEach(n=>{n.
onclick=()=>{Te=n.dataset.cada,Ae=null,Y()}}),["ponle-f","ponle-h"].forEach(n=>{a(n).oninput=a(n).onchange=()=>{Ae=null,Y()}}),a("ponle-no").onclick=na,a("ponle-si").onclick=s,a("ponle").addEventListener("click",n=>{n.target.
id==="cb-ponle"&&na()});let D=null;function H(){let n=D;if(n){D=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect()}catch{}n.a.removeAttribute("src"),r()}}function w(n){if(D&&D.k===n.k){D.a.paused?D.a.play().catch(()=>{}):
D.a.pause(),r();return}H();let h=e.motor(),C=new Audio,q=h.createGain();h.createMediaElementSource(C).connect(q),q.connect(e.casa()),C.src=n.toca;let I=D={k:n.k,a:C,g:q,t:0,s:n.s};C.onended=H,C.onplay=C.onpause=()=>{D===
I&&r()},C.onerror=()=>{D===I&&(H(),G("playlists").then(()=>je("No se pudo oír «"+n.t+"». Intenta otra vez.",!0),$=>{$.cerrada&&(v="cerrada",r())}))},I.t=setInterval(Re,250),C.play().catch(()=>{}),r()}let ye=!1,Re=()=>{
if(!D)return;let n=a("mis-l").querySelector(".cb-mi-oye");if(!n)return;let h=isFinite(D.a.duration)&&D.a.duration?D.a.duration:D.s||1;ye||(n.querySelector("input").value=Math.round(D.a.currentTime/h*1e3)),S(n.querySelector(
"small"),qt(D.a.currentTime)+" de "+qt(h))};function je(n,h){k={t:n,mal:h},clearTimeout(Ee),Ee=setTimeout(()=>{k=null,r()},9e3),r(),a("mis").hidden&&e.contarle(n,!h)}function ca(){e.hoja("Entra al panel de la radio","<p>\
Tu sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","n\
oopener"),e.cerrarHoja()},"fuerte"]])}function sa(n){n&&(b=n,T=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(la),a("mis-x").focus({preventScroll:!0})),pe=40,e.grabadora().refrescar(),Be(v==="lista"&&
!n),n&&v!=="lista"&&(a("mis-l").scrollTop=0)}function la(){a("mis").hidden||(H(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(la))}let o=(n,h,C)=>{let q=u("button",C||"cb-suave",n);return q.onclick=h,q},B=n=>[n.sinNombre?
"":n.tipo==="vivo"?"En vivo":n.tipo==="jingle"?"Jingle":"Grabado",(n.dia===re()?"hoy, ":n.sinNombre?Ka[Et(n.dia)-1]+", ":Ka[Et(n.dia)-1]+" "+tn(n.dia,re())+", ")+xt(Math.floor(n.min/60),n.min%60),n.s?wt(n.s):""].filter(Boolean).
join(" · ");function ue(n){let h=u("li"),C=u("div","cb-mi"),q=D&&D.k===n.k,I=u("button","cb-mi-t");if(h.dataset.k=n.k,h.dataset.tipo=n.tipo,I.append(u("b","",n.t),u("small","",B(n))),n.espera)return h.classList.add("cb-\
espera"),I.append(u("small","",n.espera)),I.disabled=!0,C.append(I),h.append(C),h;let $=u("button","cb-redondo cb-oir"),_=u("button","cb-redondo cb-mi-m"),U=b===n.k,fe=()=>{b=U?"":n.k,r()};if($.innerHTML=q&&!D.a.paused?i.
pausa:i.play,$.setAttribute("aria-label",(q&&!D.a.paused?"Pausar «":"Oír «")+n.t+"»"),$.onclick=()=>w(n),I.setAttribute("aria-expanded",String(U)),I.onclick=fe,_.innerHTML=i.puntos,_.setAttribute("aria-label","Más op\
ciones de «"+n.t+"»"),_.setAttribute("aria-expanded",String(U)),_.onclick=fe,C.append($,I,_),h.append(C),q){let he=u("div","cb-mi-oye"),Ie=u("input");Ie.type="range",Ie.min=0,Ie.max=1e3,Ie.value=0,Ie.setAttribute("aria\
-label","Por dónde va"),Ie.oninput=()=>{ye=!0},Ie.onchange=()=>{ye=!1;let we=D&&isFinite(D.a.duration)?D.a.duration:n.s;D&&(D.a.currentTime=Ie.value/1e3*we)},he.append(Ie,u("small","","0:00")),h.append(he)}let Me=u("div",
"cb-mi-f");if(n.tipo==="jingle"){let he=Ge(),Ie=!!he&&(n.listas.includes(he.id)||(n.deCarpeta||[]).includes(he.id)),we=o("Suena entre canciones",()=>x(we,async()=>(await ie(n,!Ie),e.hizo("lista","«"+n.t+"» "+(Ie?"ya no\
 suena":"suena")+" entre canciones",{t:n.t}),Ie?"«"+n.t+"» ya no suena entre canciones.":"«"+n.t+"» va a sonar entre canciones."))),Xe=e.mesa().tieneSep(n.id),oa=o("En mis separadores",()=>{if(Xe)e.mesa().quitarSep(n.
id);else if(!e.mesa().ponerSep({id:n.id,t:n.t,a:"Tuyo",s:Math.round(n.s),k:""})){je("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}r()});we.setAttribute("aria-pressed",String(Ie)),oa.setAttribute(
"aria-pressed",String(Xe)),Me.append(we,oa)}else{let he=Ye(n),Ie=o("",()=>aa(n));Ie.innerHTML=i.hora,Ie.append(u("span","",he.length?Qa(he.slice(0,2).map((we,Xe)=>Xe?we.t.toLowerCase():we.t))+(he.length>2?" y más":""):"\
Programar")),Ie.setAttribute("aria-label",he.length?"Cambiar el horario de «"+n.t+"»":"Programar «"+n.t+"»"),Ie.setAttribute("aria-pressed",String(!!he.length)),Me.append(Ie)}if(h.append(Me),U){let he=u("div","cb-mi-\
mas"),Ie=n.id?{id:n.id,t:n.t,a:n.a&&!nn.test(n.a)?n.a:n.tipo==="vivo"?"En vivo":"",s:n.s}:null;Ie&&he.append(o("Cambiar el nombre",()=>O(n)),o("Poner en mi fila",()=>{e.mesa().meter(Ie),je("«"+n.t+"» está en tu fila de \
música.")}));let we=u("a","cb-suave","Descargar");we.href=n.toca,we.download=n.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(n.ruta.split(".").pop()||"mp3"),he.append(we,o("Borrar",()=>Z(n))),h.append(he)}return h}function m(n){
let h=u("li","cb-local"),C=u("div","cb-mi"),q=u("button","cb-mi-t"),I=n.trabajo;if(q.append(u("b","",n.t),u("small","",I?I.t:"Solo en este equipo · "+wt(n.s)+(n.cortada?" · se cerró la página mientras grababas":""))),
q.onclick=()=>e.grabadora().abrir(n.id),C.append(q,o(I&&!I.mal?"Ver":"Abrir",q.onclick,"cb-fuerte")),h.append(C),I&&!I.mal){let $=u("i","cb-progreso"),_=u("b");_.style.transform=`scaleX(${I.n||0})`,$.append(_),h.append($)}
return h}async function x(n,h){n.disabled=!0;try{let C=await h();await Be(!0),je(C)}catch(C){n.disabled=!1,C.cerrada?ca():je("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function O(n){e.hoja("Cambiar el nombr\
e",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let C=a("nuevo").value.
trim();C&&(e.cerrarHoja(),x({},async()=>{await G("file/"+n.id,{method:"PUT",json:{title:C}});for(let q of xe(n))await G("playlist/"+q.id,{method:"PUT",json:{name:C}});return e.mesa().renombrar(n.id,C),"Ahora se llama «"+
C+"»."}))},"fuerte"]]);let h=a("nuevo");h.value=n.t,h.focus({preventScroll:!0}),h.select(),h.onkeydown=C=>{C.key==="Enter"&&a("hoja-b").lastChild.click()}}function Z(n){let h=Ye(n),C=u("p","","Se borra de la radio y no \
se puede recuperar."+(h.length?Ga(" También deja de salir: "+Qa(h.map(q=>q.t.toLowerCase()))):""));e.hoja("¿Borrar «"+n.t+"»?",C.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),D&&D.k===n.k&&H(),x({},async()=>{for(let q of xe(
n))await G("playlist/"+q.id,{method:"DELETE"});return n.id&&await G("file/"+n.id,{method:"DELETE"}),n.b&&await G("streamer/"+n.dj+"/broadcast/"+n.b,{method:"DELETE"}),n.id&&e.mesa().olvidar(n.id),e.hizo("borro","Borró «"+
n.t+"» de la radio",{t:n.t}),b="","«"+n.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function r(){let n=e.grabadora()?e.grabadora().piezas():[],h=a("a-mis-t"),C=n.find(we=>we.trabajo&&!we.trabajo.mal);if(S(
h,C?C.trabajo.t:n.length?n.length===1?"Tienes una grabación sin guardar":"Tienes "+n.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=C?"sube":
String(!!n.length),a("mis").hidden)return;let q=a("mis-l"),I=a("mis-f"),$=a("mis-dice"),_=q.scrollTop,U=v==="lista"||v==="cargando"&&d.length,fe=document.activeElement&&q.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),$.textContent="",k){let we=u("p","cb-aviso",k.t);we.dataset.tono=k.mal?"mal":"bien",$.append(we)}if(!U)
if($.append(u("p","",v==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":v==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"\
Trayendo tus programas de la radio…")),v==="cerrada"){let we=u("a","cb-fuerte","Entrar al panel");we.href="/login",we.target="_blank",we.rel="noopener",$.append(we,o("Ya entré",()=>Be()))}else v==="error"&&$.append(o(
"Intentar otra vez",()=>Be()));let Me=we=>Ye(we).length>0||we.tipo==="jingle"&&Ge()&&(we.listas||[]).includes(Ge().id),he=(we,Xe)=>!Xe||(Xe==="hora"?Me(we):we.tipo===Xe),Ie=U?d.filter(we=>he(we,T)):[];if(I.textContent="",
I.hidden=!U||!d.length,nr.forEach(([we,Xe])=>{let oa=d.filter(_a=>he(_a,we)).length;if(we&&!oa&&T!==we)return;let ra=o(Xe+" "+oa,()=>{T=we,pe=40,q.scrollTop=0,r()},"");ra.setAttribute("aria-pressed",String(T===we)),I.append(
ra)}),q.textContent="",T||n.forEach(we=>q.append(m(we))),Ie.slice(0,pe).forEach(we=>q.append(ue(we))),Ie.length>pe){let we=u("li");we.append(o("Ver más",()=>{pe+=40,r()})),q.append(we)}if(U&&!Ie.length&&!n.length&&q.append(
u("li","cb-vacio",T?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),S(a("mis-cuenta"),U?"Están en la radio, en la carpeta «"+Vt+
"»":""),q.scrollTop=_,Re(),fe){let we=[...q.children].find(oa=>oa.dataset.k===fe[0]),Xe=we&&[...we.querySelectorAll("button")].find(oa=>oa.className===fe[1]);Xe&&Xe.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-\
mis").onclick=()=>sa(),a("mis-x").onclick=la,a("mis").addEventListener("click",n=>{n.target.id==="cb-mis"&&la()}),a("mis-graba").onclick=()=>{la(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&
!a("mis").hidden&&v==="cerrada"&&Be()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&v==="lista"&&d.some(n=>n.espera)&&a("ponle").hidden&&!D&&Be(!0)},2e4),setTimeout(()=>{(E.emisiones||[]).some(n=>n.t&&!n.ok&&Date.
now()-n.en>9e5&&Date.now()-n.en<3*864e5)&&v==="nada"&&Be(!0)},8e3);function g(n,h,C,q){let I="«"+h.titulo+"» quedó guardado en la radio."+(q||"");C?(sa("m"+n.id),Be().then(()=>je(I,!!q))):(e.contarle(I,!q),a("mis").hidden||
Be(!0))}async function J(n){sa(),v!=="lista"&&(v==="cargando"?await V:await Be());let h=d.find(q=>q.id===n);if(!h)throw Object.assign(new Error("no"),{motivo:"no"});b=h.k,w(h);let C=[...a("mis-l").children].find(q=>q.dataset.
k===h.k);return C&&C.scrollIntoView({block:"center"}),!0}return{abrir:sa,cerrar:la,pide:G,enviar:te,buscar:j,oirlo:J,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:N,entreCanciones:ie,guardado:g,entrar:ca,pintar:r,
tecla:n=>n.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(la(),!0):(na(),!0),_:()=>({estado:v,items:d.map(n=>({k:n.k,tipo:n.tipo,t:n.t,id:n.id||null,s:Math.round(n.s),horas:xe(n).length})),filtro:T,oye:D?D.k:""})}}var Ln=1.4,So=3,Ft=12,Tt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),To=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
qn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ir=e=>e.charAt(0).toUpperCase()+e.slice(1),rr=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Ao=e=>ir(rr.reduce((a,[i,E])=>a.replace(i,E),e)),Mo=e=>e+(e===1?" canción":" canciones"),zn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],sr=e=>{let a=zn.find(([i])=>i.test(e));
return a?a[1]:e},xn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Dn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Co=e=>`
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
    </section>`,jo=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Lo=e=>`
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
  </div></div>`;function qo(e){let{$:a,I:i,CFG:E,O:l,recordar:z,motor:S,limpiarTitulo:u,movil:v}=e,d="/api/station/"+E.shortcode+"/",p=f=>f.f?f.u||(f.u=URL.createObjectURL(f.f)):d+"file/"+f.id+"/play",T=(f,M,X)=>{let be=document.
createElement(f);return M&&(be.className=M),X!=null&&(be.textContent=X),f==="button"&&(be.type="button"),be},b=(f,M)=>{f.textContent!==M&&(f.textContent=M)},K=null,k,V,Ee,pe,de,G,te,j=null,N=!1,y=!1,P=1,re=0,Ce=0,oe=(l.fila||
[]).slice(),ee=oe.length?0:-1,xe=(f,M)=>(f==null?M:f)/100,Ge=(f,M,X)=>{let be=K.currentTime,Pe=f.gain,ze=Pe.value;Pe.cancelScheduledValues(be),Pe.setValueAtTime(ze,be),Pe.linearRampToValueAtTime(M,be+X)};function Be(f){K=
f.ctx,k=f.G(xe(l.volMus,60)),V=f.G(1),Ee=f.G(xe(l.volSep,80)),k.connect(V),[V,Ee].forEach(X=>{X.connect(f.maestro),X.connect(f.casa)});let M=(X,be)=>{let Pe=new Audio,ze=f.G(be);Pe.preload="auto",K.createMediaElementSource(
Pe).connect(ze),ze.connect(X);try{Pe.load()}catch{}return{a:Pe,g:ze,m:null,src:"",t:0,espera:!1}};pe=M(k,0),de=M(k,0),G=M(Ee,1),te=M(f.casa,1),[pe,de].forEach(X=>{X.a.addEventListener("timeupdate",()=>{X===j&&!X.a.loop&&
!X.a.paused&&!N&&Ye()&&X.a.duration>20&&X.a.duration-X.a.currentTime<Ln+.8&&Ne(ee+1)}),X.a.addEventListener("ended",()=>{X===j&&ie()}),X.a.addEventListener("error",()=>{X===j&&X.src&&X.m&&W(X)}),["playing","pause","waiti\
ng"].forEach(be=>X.a.addEventListener(be,()=>{X===j&&(X.espera=be==="waiting",la())}))}),G.a.addEventListener("ended",()=>{re=0,r()}),G.a.addEventListener("error",()=>{!re||!G.src||(re=0,r(),Xe())}),te.a.addEventListener(
"ended",()=>Ue())}let Ye=()=>l.sola!==!1&&!!oe[ee+1]&&!e.hablaLuego(),Le=()=>!!(j&&j.m&&!j.a.paused&&!j.a.ended);function Ne(f){let M=oe[f];if(!M)return;S(),Ue(),e.empieza();let X=j===pe?de:pe,be=j,Pe=Le();clearTimeout(X.
t),N=y=!1,be&&(clearTimeout(be.t),Ge(be.g,0,Pe?Ln:.04),be.t=setTimeout(()=>{be.a.pause(),be.m=null,$e()},Pe?Ln*1e3+80:60)),j=X,ee=f,X.m=M,X.espera=!0;let ze=p(M);X.src!==ze||X.a.error?(X.src=ze,X.a.src=ze):X.a.currentTime>
.2&&(X.a.currentTime=0),X.a.loop=Ze(),Ge(X.g,1,Pe?.5:.05);let Je=X.a.play();Je&&Je.catch(()=>{X===j&&la()}),o(),be||setTimeout($e,1500)}let Ze=()=>!!l.repite&&!e.hablaLuego();function se(){j&&(j.a.loop=Ze()),la()}function $e(){
if(!K||!j)return;let f=j===pe?de:pe,M=oe[ee+1];if(!M||!f.a.paused)return;let X=p(M);f.src!==X&&(f.src=X,f.a.src=X)}function Se(){if(Le()&&!N){let f=j;clearTimeout(f.t),Ge(f.g,0,.12),f.t=setTimeout(()=>f.a.pause(),140);return}
if(j&&j.m&&j.m===oe[ee]&&!j.a.ended&&!j.a.error){S(),e.empieza(),clearTimeout(j.t),N=!1,Ge(j.g,1,.15);let f=j.a.play();f&&f.catch(()=>{}),la();return}Ne(Math.max(ee,0))}function Q(){if(!Le()||N)return;let f=j;N=!0,clearTimeout(
f.t),Ge(f.g,0,So),f.t=setTimeout(()=>{f.a.pause(),f.m=null,N=!1,oe[ee+1]&&ee++,o(),e.sinMusica()},So*1e3+60),la()}function ie(){if(Ye()){Ne(ee+1);return}j.m=null,oe[ee+1]?ee++:y=!0,o(),e.sinMusica()}function W(f){let M=f.
m;if(f.m=null,f.src="",Te="«"+M.t+"» no se pudo tocar.",_e=Date.now()+6e3,M.id&&Xe(),o(),e.hablaLuego()){e.sinMusica();return}l.sola!==!1&&oe[ee+1]&&h.e!=="cerrada"&&setTimeout(()=>{!Le()&&oe[ee+1]&&Ne(ee+1)},900)}let Te="",
_e=0;function Oe(){if(Ue(),Le()){clearTimeout(j.t),N=!1,Ge(j.g,0,.2);let f=j;f.t=setTimeout(()=>f.a.pause(),230)}re&&(re=0,G.a.pause(),r())}let Ae=!1,aa=!1;function na(f){if(aa=f,!K)return;let M=Math.min(f&&l.baja!==!1?.18:
1,re?.3:1,Ae?.3:1);M!==P&&(V.gain.setTargetAtTime(M,K.currentTime,M<P?Ae?.03:.09:.5),P=M);let X=xe(l.volSep,80)*(f&&l.baja!==!1?.5:1);X!==ma&&(Ee.gain.setTargetAtTime(X,K.currentTime,.1),ma=X)}let ma=-1,Y=f=>{Ae!==f&&(Ae=
f,na(aa))};function ge(){if(!Le()||N)return;let f=j;N=!0,clearTimeout(f.t),Ge(f.g,0,1.3),f.t=setTimeout(()=>{f.a.pause(),N=!1,la(),e.sinMusica()},1360),la()}function ae(){if(!Le()||N)return!1;let f=j,M=f.a,X=performance.
now(),be=1500;N=!0,clearTimeout(f.t);let Pe=ba=>{M.preservesPitch=M.webkitPreservesPitch=M.mozPreservesPitch=ba};Pe(!1);let ze=K.currentTime,Je=f.g.gain;Je.cancelScheduledValues(ze),Je.setValueAtTime(Je.value,ze),Je.setValueAtTime(
1,ze+be/1e3-.35),Je.linearRampToValueAtTime(0,ze+be/1e3);let ua=setInterval(()=>{let ba=(performance.now()-X)/be;if(ba<1&&j===f&&N){try{M.playbackRate=Math.max(.07,Math.pow(1-ba,1.25))}catch{}return}clearInterval(ua);try{
M.playbackRate=1}catch{}Pe(!0),!(ba<1)&&(M.pause(),f.m=null,N=!1,oe[ee+1]&&ee++,o(),e.sinMusica())},16);return la(),!0}function le(){let f=oe[ee];return Le()&&!N?f:!f||y||f.id&&h.e==="cerrada"?null:(Se(),f)}let ke=()=>{oe[ee+
1]&&Ne(ee+1)},s=()=>{l.fila=oe.filter(f=>f.id).slice(0,80).map(({id:f,t:M,a:X,s:be,art:Pe})=>({id:f,t:M,a:X,s:be,art:Pe})),z()};function D(f){oe.push(f),ee<0?ee=0:y&&!Le()&&(ee=oe.length-1,y=!1),s(),$e(),o()}function H(f){
for(let M of f){if(M.type&&!/^(audio|video)\//.test(M.type))continue;let X={f:M,t:u(M.name.replace(/\.[^.]+$/,""))||M.name,a:"De este equipo",s:0},be=new Audio;be.preload="metadata",be.onloadedmetadata=()=>{isFinite(be.duration)&&
(X.s=be.duration,o()),be.removeAttribute("src")},be.src=p(X),D(X)}}function w(f){let M=oe[f];if(M){if(j&&j.m===M){let X=j;clearTimeout(X.t),N=!1,Ge(X.g,0,.3),X.m=null,X.t=setTimeout(()=>{X.a.pause(),Le()||e.sinMusica()},
320)}oe.splice(f,1),M.u&&setTimeout(()=>URL.revokeObjectURL(M.u),800),(f<ee||ee>=oe.length)&&(ee=oe.length?Math.max(ee-1,0):-1),s(),o()}}function ye(f,M){if(M<0||M>=oe.length||M===f)return;let X=oe[ee],[be]=oe.splice(f,1);
oe.splice(M,0,be),ee=oe.indexOf(X),s(),$e(),sa()}let Re=f=>ye(f,f<ee?ee:ee+1),je=!1;function ca(f,M,X){if(f.button)return;f.preventDefault();let be=f.currentTarget,Pe=[...a("lista").children],ze=Pe.length>1?Math.abs(Pe[1].
offsetTop-Pe[0].offsetTop):M.offsetHeight,Je=f.clientY,ua=X;je=!0;try{be.setPointerCapture(f.pointerId)}catch{}M.classList.add("cb-lleva");let ba=Oa=>{let za=Oa.clientY-Je;M.style.transform=`translateY(${za}px)`,ua=Math.
max(0,Math.min(Pe.length-1,X+Math.round(za/ze))),Pe.forEach((He,We)=>{He!==M&&(He.style.transform=We>X&&We<=ua?`translateY(${-ze}px)`:We<X&&We>=ua?`translateY(${ze}px)`:"")})},Ca=()=>{be.removeEventListener("pointermove",
ba),je=!1,ua!==X?ye(X,ua):sa()};be.addEventListener("pointermove",ba),be.addEventListener("pointerup",Ca,{once:!0}),be.addEventListener("pointercancel",Ca,{once:!0})}function sa(){if(je)return;let f=a("lista");f.textContent=
"",oe.forEach((X,be)=>{let Pe=T("li",be===ee?"on":be<ee?"ya":""),ze=T("button","cb-mango"),Je=T("button","cb-cancion"),ua=T("button","cb-x"),ba=T("span"),Ca=be===ee?"Ahora":be===ee+1?"Sigue":"";ze.innerHTML=i.mango,ze.setAttribute(
"aria-label","Mover «"+X.t+"»: arrastra, o usa las flechas"),ze.onpointerdown=za=>ca(za,Pe,be),ze.onkeydown=za=>{let He=za.key==="ArrowUp"?-1:za.key==="ArrowDown"?1:0;if(!He)return;za.preventDefault(),ye(be,be+He);let We=f.
children[Math.max(0,Math.min(oe.length-1,be+He))];We&&We.firstChild.focus()};let Oa=T("small","",[X.a,X.s?Tt(X.s):""].filter(Boolean).join(" · "));if(Ca&&Oa.prepend(T("em","",Ca)),ba.append(T("b","",X.t),Oa),Je.append(ba),
Je.setAttribute("aria-label","Tocar ya «"+X.t+"»"),Je.onclick=()=>Ne(be),ua.innerHTML=i.quitar,ua.setAttribute("aria-label","Quitar «"+X.t+"» de la fila"),ua.onclick=()=>w(be),Pe.append(ze,Je),!Ca&&oe.length>2){let za=T(
"button","cb-luego-b","Que siga");za.setAttribute("aria-label","Que «"+X.t+"» sea la que sigue"),za.onclick=()=>Re(be),Pe.append(za)}Pe.append(ua),f.appendChild(Pe)});let M=oe.reduce((X,be)=>X+(be.s||0),0);a("m-cabeza").
hidden=!oe.length,b(a("m-total"),Mo(oe.length)+(M?" · "+To(M):""))}function la(){let f=oe[ee],M=Le(),X=oe[ee+1];if(a("mini").hidden=!f||!(M||e.alAire()),a("plato").hidden=!f,a("m-vacia").hidden=!!f,!f)return;b(a("m-que"),
f.t),b(a("m-quien"),Date.now()<_e?Te:M&&j.espera?"Cargando…":N?"Bajando…":f.a||"De la radio");let be=a("m-foto"),Pe=f.art||"/static/img/generic_song.jpg";be.dataset.de!==Pe&&(be.dataset.de=Pe,be.src=Pe);let ze=a("m-p\
lay"),Je=M&&!N;ze.dataset.va!==String(Je)&&(ze.dataset.va=String(Je),ze.firstChild.innerHTML=Je?i.pausa:i.play,b(ze.lastChild,Je?"Pausa":"Tocar")),a("m-sigue").disabled=!oe[ee+1],a("m-parar").disabled=!Je,a("m-repite").setAttribute(
"aria-pressed",String(!!l.repite));let ua=e.hablaLuego()?"Al terminar se abre tu micrófono":l.repite?"Se repite hasta que la pares":X?l.sola===!1?"Al terminar se detiene. Después: "+X.t:"Sigue: "+X.t:"No hay otra despu\
és";b(a("m-luego"),ua);let ba=a("mini-play");ba.dataset.va!==String(Je)&&(ba.dataset.va=String(Je),ba.innerHTML=Je?i.pausa:i.play,ba.setAttribute("aria-label",Je?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!X,b(a("mini-que"),f.t),ue=ua,x()}let o=()=>{sa(),la()},B=!1,ue="",m=()=>Le()&&isFinite(j.a.duration)?Math.max(0,j.a.duration-j.a.currentTime):0;function x(){let f=oe[ee];if(f){let M=j&&j.m===f?j.a:null,X=M&&isFinite(M.duration)&&
M.duration?M.duration:f.s||0,be=M?M.currentTime:0,Pe=a("m-avance");B||(Pe.value=X?Math.round(be/X*1e3):0,b(a("m-va"),Tt(be)),b(a("m-falta"),"-"+Tt(X-be))),Pe.disabled=!M,b(a("mini-luego"),(Le()?"Quedan "+Tt(X-be):"En pau\
sa")+" · "+ue),a("m-falta").dataset.tono=Le()&&!l.repite&&X-be<20?"ojo":""}if(re){let M=a("pads").querySelector("[aria-pressed=true]"),X=G.a;M&&X.duration&&(M.querySelector("i").style.transform=`scaleX(${X.currentTime/X.
duration})`,b(M.querySelector("small"),"Quedan "+Math.ceil(X.duration-X.currentTime)+" s"))}}setInterval(x,250);let O=new Map,Z=()=>(l.sep||[]).slice(0,Ft);function r(){let f=a("pads"),M=Z();f.textContent="",M.forEach((X,be)=>{
let Pe=T("button","cb-pad");Pe.dataset.k=X.k||"",Pe.setAttribute("aria-pressed",String(re===X.id)),Pe.append(T("i"),T("b","",X.t),T("small","",[X.a,X.s?Math.round(X.s)+" s":""].filter(Boolean).join(" · "))),be<9&&!v&&Pe.
append(T("kbd","",String(be+1))),Pe.onclick=()=>g(X),f.appendChild(Pe)}),a("s-volumen").hidden=!M.length,b(a("s-nota"),M.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":h.e==="cerrada"?"Ent\
ra al panel en este navegador para traer los separadores de la radio.":h.e==="lista"?"Elige los que quieras tener a mano.":h.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separ\
adores de la radio…")}function g(f){if(S(),clearTimeout(G.t),re===f.id){re=0,Ge(G.g,0,.25),G.t=setTimeout(()=>G.a.pause(),270),r();return}e.anota("separador",{t:f.t}),re=f.id,G.g.gain.cancelScheduledValues(0),G.g.gain.
value=1,G.src=O.get(f.id)||p(f),G.a.src=G.src;let M=G.a.play();M&&M.catch(()=>{}),r(),setTimeout(n,400)}let J=!1;async function n(){if(!(J||h.e!=="lista")){J=!0;for(let f of Z())if(!O.has(f.id))try{let M=await fetch(p(f));
M.ok&&O.set(f.id,URL.createObjectURL(await M.blob()))}catch{}J=!1}}let h={e:"nada",todas:[],grupos:[],p:null},C=async f=>{let M=await fetch(d+f,{headers:{Accept:"application/json"}});if(M.status===401||M.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!M.ok)throw new Error(String(M.status));return M.json()},q=f=>{let M=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(f||"");if(!M)return{t:u(f)||"Separador",a:"",k:""};let X=qn(M[2]);return{
t:Ao(M[3]),a:Ao(M[1]),k:/fuego/.test(X)?"fuego":/adorac/.test(X)?"adoracion":/alabanza/.test(X)?"alabanza":""}};function I(){return h.e==="cargando"||h.e==="lista"?h.p:(h.e="cargando",ce(),h.p=Promise.all([C("files"),C("\
playlists").catch(()=>[])]).then(([f,M])=>{let X=new Set(M.filter(ze=>ze.is_enabled&&ze.description!==St).map(ze=>ze.id)),be=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});h.todas=(Array.isArray(f)?f:f.rows||[]).
map(ze=>{let Je=[...new Set((ze.playlists||[]).filter(He=>!X.size||X.has(He.id)).map(He=>sr(He.name)).concat(/^10_programas\//i.test(ze.path||"")?["Mis grabaciones"]:[]))],ua=/^10_programas\//i.test(ze.path||""),ba=ua&&(jn(
ze.title)||ze.title),Ca=Je.includes("Separadores")?q(ze.title):null,Oa=ba||(Ca?Ca.t:u(ze.title))||String(ze.path||"").split("/").pop().replace(/\.[^.]+$/,""),za=ba?jn(ze.title)?"En vivo":ze.artist||"Tuyo":Ca?Ca.a:u(ze.artist)||
"";return{id:ze.id,t:Oa,a:za,s:ze.length||0,art:ze.art?String(ze.art).replace(/^https?:\/\/[^/]+/,""):"",g:Je,k:Ca?Ca.k:"",n:Ca?ze.artist||"":Oa,q:qn([Oa,za,ze.title,ze.artist,ze.album].concat(Je).join(" "))}}).sort((ze,Je)=>be.
compare(ze.n,Je.n));let Pe=new Map;h.todas.forEach(ze=>ze.g.forEach(Je=>Pe.set(Je,(Pe.get(Je)||0)+1))),h.grupos=zn.map(ze=>ze[1]).filter(ze=>Pe.has(ze)).concat([...Pe.keys()].filter(ze=>!zn.some(Je=>Je[1]===ze))).map(ze=>[
ze,Pe.get(ze)]),h.e="lista",l.sep||(l.sep=h.todas.filter(ze=>ze.g.includes("Separadores")).slice(0,8).map(ra),z())}).catch(f=>{h.e=f.cerrada?"cerrada":"error"}).then(()=>{ce(),r()}))}let $=f=>D({id:f.id,t:f.t,a:f.a,s:f.s}),
_=f=>Z().some(M=>M.id===f),U=()=>Z().length<Ft,fe=f=>{l.sep=Z().filter(M=>M.id!==f),z(),r()};function Me(f){return!l.sep&&h.e!=="error"&&h.e!=="cerrada"?(Promise.resolve(I()).then(()=>{l.sep=l.sep||[],Me(f)}),!0):_(f.id)?
!0:U()?(l.sep=Z().concat([ra(f)]),z(),r(),n(),!0):!1}let he=()=>{h.e==="lista"&&(h.e="nada",I())};function Ie(f,M){[...oe,...Z()].forEach(X=>{X.id===f&&(X.t=M)}),s(),o(),r(),he()}function we(f){fe(f);for(let M=oe.length-
1;M>=0;M--)oe[M].id===f&&w(M);he()}function Xe(){C("playlists").catch(f=>{f.cerrada&&(h.e="cerrada",r(),e.alAire()||c("fila"))})}let oa=()=>{(h.e==="cerrada"||h.e==="error")&&(h.e="nada",I())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&h.e==="cerrada"&&oa()});let ra=({id:f,t:M,a:X,s:be,k:Pe})=>({id:f,t:M,a:X,s:be,k:Pe}),_a=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},xa="fila",qa="",ga="",Pa=80,Ua=null;function c(f){xa=f,qa=f==="sep"?"Separadores":"",ga="",Pa=80,a("busca").value="",a("bib").hidden&&(Ua=_a()?document.activeElement:null),b(a("bib-t"),f==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}oa(),I(),ce(),a(v?"bib-x":"busca").focus({preventScroll:!0})}let L=0;function F(f){if(!a(
"bib").hidden&&(Ue(),a("bib").hidden=!0,e.tapar(!1),Ua?Ua.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!f))try{history.state&&history.state.afBib&&(L++,history.back())}catch{}}let ne=()=>L?
(L--,!0):a("bib").hidden?!1:(F(!0),!0),ve=f=>xa==="sep"?Z().some(M=>M.id===f.id):oe.some(M=>M.id===f.id);function Ve(f,M){let X=ve(M);f.classList.toggle("on",X);let be=f.querySelector(".cb-signo");be.innerHTML=X?i.bien:i.
mas,f.querySelector(".cb-cancion").setAttribute("aria-label",(xa==="sep"?X?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+M.t+"»")}function De(f){let M=T("li"),X=T("button","cb-redondo cb-oir"),be=T("button","cb-cancion"),
Pe=T("span");return M.dataset.id=f.id,X.innerHTML=Ce===f.id?i.pausa:i.play,X.setAttribute("aria-label","Oír antes «"+f.t+"», solo tú"),X.onclick=()=>ya(f),Pe.append(T("b","",f.t),T("small","",[f.a,Tt(f.s)].filter(Boolean).
join(" · "))),be.append(Pe,T("i","cb-signo")),be.onclick=()=>{if(xa==="fila")D({id:f.id,t:f.t,a:f.a,s:f.s,art:f.art});else if(ve(f))l.sep=Z().filter(ze=>ze.id!==f.id),z(),r();else if(Z().length>=Ft){b(a("bib-cuenta"),`C\
aben ${Ft}: quita uno para poner otro.`);return}else l.sep=Z().concat([ra(f)]),z(),r(),n();Ve(M,f),qe()},M.append(X,be),Ve(M,f),M}function qe(){let f=oe.length,M=oe.reduce((X,be)=>X+(be.s||0),0);b(a("bib-cuenta"),h.e!=="\
lista"?"":xa==="sep"?Z().length+" de "+Ft+" a mano":f?"En tu fila: "+Mo(f)+" · "+To(M):"Toca una canción para agregarla")}function ce(){if(a("bib").hidden)return;let f=a("canciones"),M=a("bib-dice"),X=a("grupos"),be=h.
e==="lista";if(f.textContent="",M.textContent="",X.textContent="",a("busca").disabled=!be,qe(),!be){let Je=T("p","",h.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":h.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(M.appendChild(Je),h.e==="cerrada"){
let ua=T("a","cb-fuerte","Entrar al panel");ua.href="/login",ua.target="_blank",ua.rel="noopener",M.appendChild(ua)}if(h.e!=="cargando"){let ua=T("button","cb-suave",h.e==="cerrada"?"Ya entré":"Intentar otra vez");ua.onclick=
()=>{oa()},M.appendChild(ua)}return}[["",h.todas.length]].concat(h.grupos).forEach(([Je,ua])=>{let ba=T("button","",(Je||"Todas")+" "+ua);ba.setAttribute("aria-pressed",String(Je===qa)),ba.onclick=()=>{qa=Je,Pa=80,ce(),f.
scrollTop=0},X.appendChild(ba)});let Pe=qn(ga).split(/\s+/).filter(Boolean),ze=h.todas.filter(Je=>(!qa||Je.g.includes(qa))&&Pe.every(ua=>Je.q.includes(ua)));ze.length||M.appendChild(T("p","",ga?`No encuentro «${ga}»${qa?
" en "+qa:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),ze.slice(0,Pa).forEach(Je=>f.appendChild(De(Je))),f.dataset.hay=String(ze.length>Pa)}a("canciones").addEventListener("scroll",f=>{let M=f.currentTarget;
if(M.dataset.hay==="true"&&M.scrollTop+M.clientHeight>M.scrollHeight-500){let X=M.scrollTop;Pa+=80,ce(),M.scrollTop=X}},{passive:!0});function Ke(){a("canciones").querySelectorAll("li").forEach(f=>{let M=Number(f.dataset.
id)===Ce;f.firstChild.innerHTML=M?i.pausa:i.play,f.firstChild.classList.toggle("on",M)})}function ya(f){if(S(),Ce===f.id){Ue();return}Ce=f.id,te.src=p(f),te.a.src=te.src;let M=te.a.play();M&&M.catch(()=>{}),Ke(),b(a("bib\
-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+f.t+"». Esto no sale al aire.")}function Ue(){Ce&&(Ce=0,te.a.pause(),Ke(),qe())}a("m-vol").value=l.volMus==null?60:l.volMus,
a("s-vol").value=l.volSep==null?80:l.volSep,a("m-baja").checked=l.baja!==!1,a("m-sola").checked=l.sola!==!1,a("m-play").onclick=Se,a("m-sigue").onclick=()=>Ne(ee+1),a("m-parar").onclick=Q,a("m-repite").onclick=()=>{l.repite=
!l.repite,z(),se()},a("mini-play").onclick=Se,a("mini-otra").onclick=()=>Ne(ee+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=f=>{l.volMus=Number(f.target.value),z(),K&&k.gain.setTargetAtTime(l.volMus/100,
K.currentTime,.03)},a("s-vol").oninput=f=>{l.volSep=Number(f.target.value),z()},a("m-baja").onchange=f=>{l.baja=f.target.checked,z()},a("m-sola").onchange=f=>{l.sola=f.target.checked,z(),la()},a("m-avance").oninput=f=>{let M=j&&
j.a;if(!M||!isFinite(M.duration))return;B=!0;let X=Number(f.target.value)/1e3*M.duration;b(a("m-va"),Tt(X)),b(a("m-falta"),"-"+Tt(M.duration-X))},a("m-avance").onchange=f=>{let M=j&&j.a;B=!1,M&&isFinite(M.duration)&&(M.currentTime=
Math.min(Number(f.target.value)/1e3*M.duration,M.duration-1))},a("m-vaciar").onclick=()=>{let f=Le()?j.m:null;for(let M=oe.length-1;M>=0;M--)oe[M]!==f&&w(M);f||(ee=-1,o())},a("m-radio").onclick=()=>c("fila"),a("s-elige").
onclick=()=>c("sep"),a("archivos").onchange=f=>{H(f.target.files),f.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>F(),a("bib").addEventListener("click",f=>{f.target.id==="cb-bib"&&F()});let ea=0;a("busca").
oninput=f=>{clearTimeout(ea);let M=f.target.value.trim();ea=setTimeout(()=>{ga=M,Pa=80,ce(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=f=>{f.key==="Enter"&&f.target.blur()},a("m-foto").onerror=f=>{let M=f.target;
M.src.indexOf("generic_song")<0&&(M.src="/static/img/generic_song.jpg")};function ta(f){if(!a("bib").hidden)return f.key==="Escape"?(F(),!0):!1;if(f.key===" "&&oe.length&&!_a())return f.preventDefault(),document.activeElement&&
document.activeElement.blur(),Se(),!0;let M=/^[1-9]$/.test(f.key)?Z()[Number(f.key)-1]:null;return M?(g(M),!0):!1}return o(),r(),setTimeout(I,700),{conectar:Be,nivelar:na,agachar:Y,hacerSitio:ge,frenar:ae,seguirla:le,otra:ke,
alternar:Se,callar:Oe,alDia:se,queda:m,precargar:n,tecla:ta,atras:ne,cerrar:F,abierta:()=>!a("bib").hidden,meter:$,ponerSep:Me,quitarSep:fe,tieneSep:_,hayHueco:U,refrescar:he,renombrar:Ie,olvidar:we,cancion:()=>Le()&&!N?
j.m:null,separador:()=>re,_:()=>({lista:oe.map(f=>f.t),i:ee,suena:Le(),bib:h.e,todas:h.todas.length,va:j?j.a.currentTime:0,nivel:P,guardados:O.size,plato:j===pe?"A":j===de?"B":""})}}var Do="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",$t=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],_o=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],zo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},lr=[["platillo","Platillo","",{}]],xo=([e,a,i,E],l)=>Object.assign({id:e,
n:a,d:i,g:l},l==="fondos"?{fondo:!0}:{},E),sn=Object.keys(zo).flatMap(e=>zo[e].map(a=>xo(a,e))).concat(lr.map(e=>xo(e,"")));var Pn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',cr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',_n=12,ur=30*1048576,Po=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Pn}Favoritos</button>${$t.map(([a,i,E])=>`<button type="button" \
data-grupo="${a}" data-k="${E}" aria-pressed="false">${i}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Pn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${cr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Ro(e){let{$:a,O:i,recordar:E,motor:l,movil:z}=e,
S=window.AF_SONIDOS||Do,u=null,v,d,p,T,b,K=!1,k="",V=!1,Ee=[],pe=null,de=0,G=new Map,te=new Map,j=new Set,N=new Map,y=new Set,P=()=>i.favs||_o,re=new Map(sn.map(m=>[m.id,m])),Ce=m=>re.get(m)||Ee.find(x=>x.id===m),oe=(m,x,O)=>{
let Z=u.currentTime,r=m.gain,g=r.value;r.cancelScheduledValues(Z),r.setValueAtTime(g,Z),r.linearRampToValueAtTime(x,Z+O)},ee=m=>Math.pow(m/80,1.5),xe=()=>ee(i.volSon==null?80:i.volSon),Ge=()=>.55*ee(i.volFon==null?80:i.volFon);
function Be(m,x){u=m.ctx,v=m.G,b=x,d=v(xe()),p=v(Ge()),T=v(1),d.connect(b),p.connect(T),T.connect(b);let O=v(1);return d.connect(O),T.connect(O),O}let Ye=m=>new Promise((x,O)=>{let Z=u.decodeAudioData(m,x,O);Z&&Z.then&&Z.
then(x,O)});async function Le(m){if(m.mio)return m.blob.arrayBuffer();let x=S+(m.archivo||m.id)+".mp3",O=null;try{O=await caches.open("af-sonidos");let r=await O.match(x);if(r)return r.arrayBuffer()}catch{}let Z=await fetch(
x,{credentials:"omit"});if(!Z.ok)throw new Error(String(Z.status));return O&&O.put(x,Z.clone()).catch(()=>{}),Z.arrayBuffer()}function Ne(m){if(G.has(m)){let Z=G.get(m);return G.delete(m),G.set(m,Z),Promise.resolve(Z)}if(te.
has(m))return te.get(m);let x=Ce(m),O=Le(x).then(Ye).then(Z=>{te.delete(m),y.delete(m),G.set(m,Z);let r=z?26:70;if(x.fondo)for(let g of G.keys())g!==m&&Ce(g)&&Ce(g).fondo&&!N.has(g)&&G.delete(g);for(let g of G.keys()){if(G.
size<=r)break;!N.has(g)&&!P().includes(g)&&G.delete(g)}return Z},Z=>{throw te.delete(m),Z});return te.set(m,O),O}let Ze=0;function se(){if(!u||Ze)return;let m=P().concat(Y().map(x=>x.id),z?[]:sn.map(x=>x.id)).find(x=>{let O=Ce(
x);return O&&!O.fondo&&!G.has(x)&&!y.has(x)});m&&(Ze=1,Ne(m).catch(()=>{y.add(m)}).then(()=>{Ze=0,setTimeout(se,30)}))}async function $e(m){let x=Ce(m);if(x){if(l(),N.has(m)){x.remate&&!N.get(m).cae?W(m):ie(m);return}if(j.
delete(m)){w(m);return}if(x.frena&&e.frenar&&!K&&e.frenar()){ye(m,1.5);return}if(!G.has(m)){j.add(m),y.delete(m),w(m);let O=Date.now();try{await Ne(m)}catch{let r=j.delete(m);y.add(m),w(m),r&&H("«"+x.n+"» no se pudo baj\
ar. Revisa tu internet y tócalo otra vez.","mal");return}if(!j.delete(m))return;if(Date.now()-O>(x.fondo?9e3:2500)){w(m),H("«"+x.n+"» ya está listo. Tócalo otra vez.");return}}Se(x,G.get(m)),x.remate&&Ne(x.remate).catch(
()=>{})}}function Se(m,x){!K&&!m.fondo&&e.anota("sonido",{t:m.n,g:m.mio?"Los míos":($t.find(g=>g[0]===m.g)||[])[1]});let O=u.createBufferSource(),Z=v(m.fondo?0:m.gana||1),r={n:O,g:Z,s:m,t:0};if(O.buffer=x,O.connect(Z),Z.
connect(m.fondo?p:d),m.vuelta||m.fondo){let[g,J]=m.vuelta||[0,x.duration];O.loop=!0,O.loopStart=g,O.loopEnd=J}if(m.fondo){for(let[g,J]of N)J.s.fondo&&ie(g,1.4);K||(e.calla(),i.ultFon=m.id,E()),oe(Z,m.gana||1,.9),O.start(
0,m.vuelta?m.vuelta[0]:0)}else O.start(),O.loop||(r.t=setTimeout(()=>Q(m.id,r),x.duration*1e3),r.cola=setTimeout(()=>{r.cae=!0,_e()},Math.max(150,(x.duration-Math.min(1.2,x.duration*.3))*1e3)));N.set(m.id,r),r.desde=Date.
now(),r.dura=O.loop?0:x.duration,_e(),w(m.id),e.pintar()}let Q=(m,x)=>{if(N.get(m)===x){N.delete(m);try{x.g.disconnect()}catch{}_e(),w(m),e.pintar()}};function ie(m,x){let O=N.get(m);if(!O)return;clearTimeout(O.t),clearTimeout(
O.cola);let Z=x||(O.s.fondo?1.6:.16);oe(O.g,0,Z),N.delete(m),setTimeout(()=>{try{O.n.stop(),O.g.disconnect()}catch{}},Z*1e3+60),_e(),w(m),e.pintar()}function W(m){let x=Ce(m).remate;ie(m,.12),Ne(x).then(O=>Se(Object.assign(
{},Ce(x),{id:m}),O)).catch(()=>{})}let Te=m=>{j.clear();for(let x of[...N.keys()])ie(x,m);le()},_e=()=>e.agachar(!K&&[...N.values()].some(m=>!m.s.fondo&&!m.cae));function Oe(m){if(!u)return;let x=(m?.42:1)*([...N.values()].
some(O=>!O.s.fondo&&!O.cae)?.5:1);x!==pe&&(T.gain.setTargetAtTime(x,u.currentTime,pe==null||x<pe?.12:.6),pe=x)}let Ae=()=>{for(let m of N.values())if(m.s.fondo)return m.s;return null},aa=()=>Ce(i.ultFon)&&Ce(i.ultFon).fondo?
i.ultFon:"fondo-oracion";async function na(){if(!Ae()){let m=aa(),x=await Ne(m);Ae()||Se(Ce(m),x)}return Ae()}let ma=m=>{let x=Ae();x&&ie(x.id,m||1.6)};function Y(){return k==="favoritos"?P().map(Ce).filter(Boolean):k===
"mios"?Ee:sn.filter(m=>m.g===k)}let ge=m=>m.mio?"mio":($t.find(x=>x[0]===m.g)||[])[2],ae=m=>j.has(m.id)?"Cargando…":y.has(m.id)?"No se pudo bajar":N.has(m.id)&&m.remate&&!N.get(m.id).cae?"Toca: platillo":N.has(m.id)&&m.
fondo?"Sonando":m.d||"";function le(){let m=a("sonidos"),x=Y(),O=P();m.textContent="",m.dataset.elige=String(V),x.forEach((r,g)=>{let J=document.createElement("button"),n=(C,q)=>{let I=document.createElement(C);return q&&
(I.textContent=q),J.append(I),I};J.type="button",J.className="cb-pad",J.dataset.sonido=r.id,J.dataset.k=ge(r),r.fondo&&(J.dataset.fondo=""),n("i"),n("b",r.n),n("small");let h=n("em");if(h.innerHTML=Pn,h.hidden=!O.includes(
r.id)||k==="favoritos",k==="favoritos"&&!z&&g<9&&!V&&n("kbd","⇧"+(g+1)),J.onclick=()=>V?je(r.id):$e(r.id),m.append(J),V&&r.mio){let C=document.createElement("div");C.className="cb-mio",C.innerHTML='<input type="text" m\
axlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[q,I]=C.querySelectorAll("input");q.value=
r.n,I.checked=!!r.fondo,q.onchange=()=>{r.n=q.value.trim()||r.n,sa(r)},I.onchange=()=>{ie(r.id),r.fondo=I.checked,sa(r)},C.lastChild.onclick=()=>la(r),m.append(C)}w(r.id)});let Z=k==="mios"&&!Ee.length?"Aquí van los tuyo\
s: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":k==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":V?"Toca los que quieras te\
ner a mano. Hasta "+_n+".":k==="favoritos"&&!x.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(s),D(Z),a("son-elige").setAttribute("aria-pressed",String(V)),a("son-elige").lastChild.textContent=
V?"Listo":k==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.grupo===k)))}let ke="",s=0,D=m=>{ke=m;let x=a("son-nota");
x.dataset.tono="",x.textContent=m,x.hidden=!m},H=(m,x)=>{let O=a("son-nota");O.hidden=!1,O.dataset.tono=x||"",O.textContent=m,clearTimeout(s),s=setTimeout(()=>D(ke),6e3)};function w(m){let x=a("sonidos").querySelector('[\
data-sonido="'+m+'"]'),O=Ce(m);if(!x||!O)return;let Z=N.get(m),r=x.firstChild;if(x.setAttribute("aria-pressed",String(!!Z)),x.toggleAttribute("data-espera",j.has(m)),x.toggleAttribute("data-sigue",!!Z&&!Z.dura),x.querySelector(
"small").textContent=ae(O),r.style.transition="none",r.style.transform="",Z&&Z.dura){let g=(Date.now()-Z.desde)/1e3;r.style.transform=`scaleX(${Math.min(1,g/Z.dura)})`,r.offsetWidth,r.style.transition="transform "+Math.max(
0,Z.dura-g)+"s linear",r.style.transform="scaleX(1)"}}let ye=(m,x)=>{let O=a("sonidos").querySelector('[data-sonido="'+m+'"]');O&&(O.setAttribute("aria-pressed","true"),setTimeout(()=>w(m),x*1e3))},Re=m=>{k=m,i.grupoSon=
m,E(),le(),se()};function je(m){let x=P().slice(),O=x.indexOf(m);if(O>=0)x.splice(O,1);else if(x.length>=_n){H("Ya tienes "+_n+". Quita uno para poner otro.","ojo");return}else x.push(m);i.favs=x,E();let Z=a("sonidos").scrollTop;
le(),a("sonidos").scrollTop=Z}let ca=(m,x)=>new Promise((O,Z)=>{let r=indexedDB.open("af-cabina",1);r.onupgradeneeded=()=>r.result.createObjectStore("sonidos",{keyPath:"id"}),r.onerror=()=>Z(r.error),r.onsuccess=()=>{let g=r.
result,J=g.transaction("sonidos",m),n=x(J.objectStore("sonidos"));J.oncomplete=()=>{g.close(),O(n&&n.result)},J.onabort=J.onerror=()=>{g.close(),Z(J.error)}}}),sa=({id:m,n:x,d:O,fondo:Z,gana:r,blob:g,cuando:J})=>ca("read\
write",n=>n.put({id:m,n:x,d:O,fondo:Z,gana:r,blob:g,cuando:J,mio:!0})).catch(()=>H("No se pudo guardar en este equipo.","mal"));async function la(m){ie(m.id),Ee=Ee.filter(x=>x!==m),G.delete(m.id),i.favs&&(i.favs=i.favs.filter(
x=>x!==m.id),E()),le(),await ca("readwrite",x=>x.delete(m.id)).catch(()=>{})}function o(m){let x=m.getChannelData(0),O=m.numberOfChannels>1?m.getChannelData(1):x,Z=Math.round(m.sampleRate*.4),r=0,g=0;for(let J=0;J<x.length;J+=
Z>>1){let n=0,h=Math.min(x.length,J+Z);for(let C=J;C<h;C++){let q=x[C],I=O[C];n+=q*q+I*I;let $=Math.max(Math.abs(q),Math.abs(I));$>g&&(g=$)}r=Math.max(r,n/(2*Z))}return Math.min(6,.26/(Math.sqrt(r)+1e-6),1.3/(g+1e-6))}async function B(m){
l();let x=0,O=null;for(let Z of m){if(Z.size>ur){H("«"+Z.name+"» pesa demasiado: hasta 30 MB.","mal");continue}H("Preparando «"+Z.name+"»…");try{let r=await Ye(await Z.arrayBuffer()),g="mio-"+Date.now().toString(36)+
x,J=(Z.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);O={id:g,n:J.charAt(0).toUpperCase()+J.slice(1),d:r.duration<60?Math.max(1,Math.round(r.duration))+" s":Math.round(
r.duration/60)+" min",fondo:r.duration>45,gana:o(r),blob:Z,cuando:Date.now(),mio:!0},await sa(O),Ee.push(O),G.set(g,r),x++}catch{H("«"+Z.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}x&&(k="\
mios",i.grupoSon=k,E(),le(),ue(),H(x===1?"«"+O.n+"» quedó en «Míos».":x+" sonidos quedaron en «Míos»."))}ca("readonly",m=>m.getAll()).then(m=>{Ee=(m||[]).sort((x,O)=>x.cuando-O.cuando),le()}).catch(()=>{});function ue(){
let m=a("son-g"),x=m.querySelector("[aria-pressed=true]");x&&m.scrollTo({left:x.offsetLeft-m.offsetLeft-(m.clientWidth-x.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(m=>{
m.onclick=()=>{Re(m.dataset.grupo),ue()}}),a("son-elige").onclick=()=>{V=!V,le()},a("son-mas").querySelector("input").onchange=m=>{let x=[...m.target.files];m.target.value="",x.length&&B(x)},a("e-vol").value=i.volSon==null?
80:i.volSon,a("e-vol").oninput=m=>{i.volSon=Number(m.target.value),E(),u&&d.gain.setTargetAtTime(xe(),u.currentTime,.03)},a("e-fon").value=i.volFon==null?80:i.volFon,a("e-fon").oninput=m=>{i.volFon=Number(m.target.value),
E(),u&&p.gain.setTargetAtTime(Ge(),u.currentTime,.03)},k=["favoritos",...$t.map(m=>m[0])].includes(i.grupoSon)?i.grupoSon:"favoritos",le(),{conectar:Be,preparar:se,tocar:$e,parar:ie,pararTodo:Te,pararFondo:ma,nivelar:Oe,
fondo:Ae,acompana:na,alistarFondo:()=>Ne(aa()).catch(()=>{}),suenan:()=>N.size,largo:()=>[...N.values()].some(m=>!m.dura||m.dura>2.5),probar:m=>{K=m,Te(.05)},favorito:m=>{let x=P()[m];x&&$e(x)},_:()=>({vivos:[...N.keys()],
hechos:G.size,pide:[...j],fallo:[...y],grupo:k,favs:P(),mios:Ee.map(m=>({id:m.id,n:m.n,gana:m.gana,fondo:m.fondo})),fondo:(Ae()||{}).id||"",volumen:d?d.gain.value:0,baja:T?T.gain.value:1})}}var No=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],dr=["Suave","Normal","Fuerte"],Io=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Po(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${No.map(([a,i,E])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${i}</b><small>${E}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${dr.map((a,i)=>`<button type="button" data-fuerza="${i}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,fr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Rn=new WeakMap;async function Oo(e){if(!Rn.has(e)){let a=URL.createObjectURL(new Blob([fr],{type:"text/javas\
cript"}));Rn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Rn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function pr(e,a){let i=Math.
round(a*e.sampleRate),E=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let z=E.getChannelData(l),S=0;for(let u=0;u<i;u++){let v=u/i,d=.5*Math.pow(1-v,1.5)+.05;S+=(Math.random()*2-1-S)*d,z[u]=S/Math.sqrt(d)*Math.pow(
10,-3*v)*Math.min(1,u/500)}}return E}function mr(e){let a=e.sampleRate*3,i=e.createBuffer(1,a,e.sampleRate),E=i.getChannelData(0);for(let l=0;l<a;l++)E[l]=(Math.random()*2-1)*.1;for(let l=0;l<46;l++){let z=Math.floor(Math.
random()*(a-300)),S=Math.pow(Math.random(),3)*1.6+.25;for(let u=0;u<120;u++)E[z+u]+=(Math.random()*2-1)*S*Math.exp(-u/16)}return i}var br=e=>{let a=new Float32Array(1025);for(let i=0;i<1025;i++)a[i]=Math.tanh(e*(i/512-1))/
Math.tanh(e);return a};function hr(e,a,i,E){let l=k=>{let V=e.createGain();return V.gain.value=k,V},z=l(1),S=l(1),u=[],v=(k,V,Ee,pe)=>{let de=e.createBiquadFilter();return de.type=k,de.frequency.value=V,Ee!=null&&(de.Q.value=
Ee),pe!=null&&(de.gain.value=pe),de},d=(...k)=>{k.reduce((V,Ee)=>(V.connect(Ee),Ee))},p=(k,V)=>{let Ee=e.createDynamicsCompressor();return Ee.threshold.value=k,Ee.knee.value=10,Ee.ratio.value=V,Ee.attack.value=.004,Ee.release.
value=.16,Ee},T=k=>{let V=e.createWaveShaper();return V.curve=br(k),V.oversample="2x",V},b=!1,K=.06;if(a==="locutor")d(z,v("lowshelf",160,null,[3,5,7][i]),v("peaking",390,1,[-2,-3,-4][i]),v("peaking",3300,.9,[2.5,4,5.5][i]),
v("highshelf",9500,null,[1,2,3][i]),p(-30,4),l([.8,.72,.64][i]),S);else if(a==="templo"){b=!0,K=3.2;let k=e.createDelay(.1),V=e.createConvolver();k.delayTime.value=.022,V.buffer=pr(e,3),d(z,k,v("highpass",220),v("lowpass",
5200),V,l([.45,.85,1.5][i]),S)}else if(a==="eco"){b=!0,K=4;let k=e.createDelay(1),V=l([.3,.42,.55][i]),Ee=v("lowpass",3200),pe=v("highpass",240);k.delayTime.value=.33,d(z,Ee,pe,k,l([.34,.5,.68][i]),S),k.connect(V),V.connect(
Ee)}else if(a==="telefono")d(z,v("highpass",430),v("highpass",430),v("lowpass",3e3),v("lowpass",3e3),v("peaking",1700,1,5),p(-26,6),l([1.4,2.2,3.4][i]),T([1.2,2,3.2][i]),l([.66,.39,.26][i]),S);else if(a==="antigua"){let k=e.
createDelay(.05),V=e.createOscillator(),Ee=l(5e-4),pe=e.createBufferSource(),de=l([.1,.17,.28][i]),G=v("highpass",520);k.delayTime.value=.008,V.frequency.value=.9,V.connect(Ee),Ee.connect(k.delayTime),V.start(),pe.buffer=
mr(e),pe.loop=!0,pe.start(),d(z,p(-28,5),l([1.8,2.8,4.4][i]),T([1.6,2.6,4][i]),k,G,v("highpass",520),v("lowpass",2500),v("lowpass",2500),v("peaking",1150,1.1,4),l([.56,.4,.31][i]),S),pe.connect(de),de.connect(G),u.push(V,
pe)}else a==="profunda"&&(E.parameters.get("r").value=[.87,.8,.73][i],d(z,E,v("lowshelf",170,null,3),v("peaking",2600,.8,3),l(.8),S),K=.08);return{e:z,s:S,seco:b,cola:K,quitar:()=>{u.forEach(k=>{try{k.stop()}catch{}});try{
S.disconnect(),a==="profunda"&&E.disconnect()}catch{}}}}function Bo({anota:e,$:a,O:i,recordar:E,motor:l,pintar:z,yo:S,movil:u,mesa:v}){let d=null,p,T,b,K,k,V=!1,Ee=0,pe=!1,de={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},G={id:"natural",rama:null,grave:null},te=()=>V?G:de,j=Ro({$:a,O:i,recordar:E,motor:l,movil:u,pintar:z,agachar:se=>v().agachar(se),frenar:()=>v().frenar(),calla:()=>v().hacerSitio(),anota:e}),N=(se,$e)=>a("p-v\
oz").querySelectorAll(se).forEach($e),y=se=>{let $e=(i.fuerza||{})[se];return $e==null?1:$e},P=(se,$e,Se)=>{let Q=d.currentTime,ie=se.gain,W=ie.value;ie.cancelScheduledValues(Q),ie.setValueAtTime(W,Q),ie.linearRampToValueAtTime(
$e,Q+Se)};function re(se){d=se.ctx,p=se.G,T=p(1),de.seco=p(1),de.sale=p(1),b=p(1),K=p(1),k=p(1),G.seco=p(1),G.sale=p(0),T.connect(de.seco),de.seco.connect(de.sale),de.sale.connect(K),K.connect(k),G.seco.connect(G.sale),G.
sale.connect(k),b.connect(se.maestro);let $e=j.conectar(se,b);return d.audioWorklet?Oo(d).then(Se=>{de.grave=Se,de.id==="profunda"&&oe(de)}).catch(Ce):Ce(),de.id!=="natural"&&oe(de),{entra:T,sale:de.sale,oreja:k,sonidos:$e}}
let Ce=()=>{pe=!0,N("[data-voz=profunda]",se=>{se.hidden=!0}),te().id==="profunda"&&ee("natural")};function oe(se){if(!d)return;let $e=se.rama;if(se.rama=null,$e)try{P($e.e,0,.03),$e.seco||P($e.s,0,.03),setTimeout(()=>{(!se.
rama||se.rama.id!=="profunda"||$e.id!=="profunda")&&$e.quitar();try{T.disconnect($e.e)}catch{}},$e.cola*1e3+60)}catch{}if(se.id!=="natural"&&(se.id!=="profunda"||se.grave)){if($e&&$e.id==="profunda"&&se.id==="profunda"){
se.rama=$e,se.grave.parameters.get("r").value=[.87,.8,.73][y(se.id)],P($e.e,1,.03),P($e.s,1,.03);return}se.rama=hr(d,se.id,y(se.id),se.grave),se.rama.id=se.id,se.rama.e.gain.value=0,T.connect(se.rama.e),se.rama.s.connect(
se.sale),P(se.rama.e,1,.03)}P(se.seco,!se.rama||se.rama.seco?1:0,.03)}function ee(se){let $e=te();se===$e.id||se==="profunda"&&pe||($e.id=se,V||(i.voz=se,E()),oe($e),Ne(),z())}function xe(se){if(se!==V){if(l(),clearTimeout(
Ee),j.probar(se),V=se,se)G.id=de.id,T.connect(G.seco),!G.grave&&!pe&&Oo(d).then($e=>{G.grave=$e,V&&G.id==="profunda"&&oe(G)}).catch(()=>{}),oe(G),P(b,0,.01);else{G.id="natural",oe(G);try{T.disconnect(G.seco)}catch{}Ee=setTimeout(
()=>P(b,1,.03),260)}P(G.sale,se?1:0,.04),P(K,se?0:1,.04),Ne(),z()}}let Ge=()=>{let se=G.id;xe(!1),ee(se)};function Be(se,$e){let Se=0,Q=0,ie="",W=!1,Te=0,_e=0;se.addEventListener("pointerdown",Ae=>{Ae.button||(l(),ie=te().
id,W=!1,Q=performance.now(),Te=Ae.clientX,_e=Ae.clientY,clearTimeout(Se),Se=setTimeout(()=>{W=!0,ee($e)},Ae.pointerType==="mouse"?0:80))});let Oe=Ae=>{if(!Q)return;clearTimeout(Se);let aa=performance.now()-Q>450;Q=0,Ae.type===
"pointercancel"?W&&ee(ie):ee(aa?ie:ie===$e?"natural":$e)};se.addEventListener("pointermove",Ae=>{Q&&performance.now()-Q<350&&Math.hypot(Ae.clientX-Te,Ae.clientY-_e)>14&&Oe({type:"pointercancel"})}),se.addEventListener("p\
ointerup",Oe),se.addEventListener("pointercancel",Oe),se.addEventListener("contextmenu",Ae=>Ae.preventDefault()),se.addEventListener("click",Ae=>{Ae.detail===0&&(l(),ee(te().id===$e?"natural":$e))})}let Ye="";function Le(se){
if(se){if(Ye)return;Ye=te().id==="eco"?"natural":te().id,l(),ee("eco")}else Ye&&(ee(Ye),Ye="")}function Ne(){let se=S(),$e=te();N("[data-voz]",Ae=>Ae.setAttribute("aria-pressed",String(Ae.dataset.voz===$e.id))),a("fuerza").
hidden=$e.id==="natural",N("[data-fuerza]",Ae=>Ae.setAttribute("aria-pressed",String(Number(Ae.dataset.fuerza)===y($e.id))));let Se=a("e-prueba"),Q=a("e-sacar"),ie=V?se.oye?"Probando: solo tú lo oyes":"Probando. Enciend\
e «Oírme en mis audífonos»":se.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",W=se.graba?"Ponerlo":"Sacar al aire",Te=W+": "+Ze(G.id);Se.hidden=!se.aire,Se.firstChild.checked=V,Se.dataset.si=
String(V),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(V),Se.querySelector("small").textContent!==ie&&(Se.querySelector("small").textContent=ie),Q.hidden=!V||G.id===de.id,Q.setAttribute("aria-label",Te),
Q.textContent!==W&&(Q.textContent=W);let _e="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(se.aire||se.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Oe=a("e-dice");Oe.textContent!==
_e&&(Oe.textContent=_e),a("e-probar").hidden=se.aire||!se.abierto}N("[data-voz]",se=>{se.dataset.voz==="natural"?se.onclick=()=>ee("natural"):Be(se,se.dataset.voz)}),N("[data-fuerza]",se=>{se.onclick=()=>{i.fuerza=Object.
assign({},i.fuerza,{[te().id]:Number(se.dataset.fuerza)}),E(),oe(te()),Ne()}}),a("e-prueba").firstChild.onchange=se=>xe(se.target.checked),a("e-sacar").onclick=Ge;function Ze(se){return(No.find($e=>$e[0]===se)||[])[1]}return Ne(),
{conectar:re,son:j,dejarPrueba:()=>{V&&xe(!1)},tecla:Le,pintar:Ne,voz:ee,activa:()=>de.id,nombre:()=>Ze(de.id),quitar:()=>{xe(!1),ee("natural")},acabo:()=>{xe(!1),j.pararTodo(.3),de.id!=="locutor"&&ee("natural")},_:()=>({
activa:te().id,enAire:de.id,prueba:V,nivel:y(te().id),son:j._(),grave:!!de.grave,aire:b?b.gain.value:1})}}var vr=[1875,2344,2812],On=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,gr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Vo=e=>new Promise(a=>setTimeout(a,e)),Uo=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function yr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),i=a?a[1]:e,E=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+i:(On.test(i)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(i)?"Parlantes":i)+(E?" · "+E:"")}function Ho({$:e,O:a,recordar:i,motor:E,suave:l,hoja:z,cerrarHoja:S,avisar:u,pintar:v,abrirMic:d,yo:p}){let T=null,b=null,K=null,k=null,V=!1,Ee=!1,pe=!1,de="",G="",te="",j=0,N=[],y=()=>a.
volOido==null?100:a.volOido,P=(w,ye)=>{w.textContent!==ye&&(w.textContent=ye)};function re(w){T=w.ctx,b=w.G(1),K=w.G(0),k=w.G(y()/100);let ye=w.limitador();return w.voz.connect(K),K.connect(b),b.connect(ye),ye.connect(k),
k.connect(T.destination),Ge(),b}function Ce(w){w=w.filter(Re=>Re.kind==="audiooutput"&&Re.label);let ye=w.find(Re=>Re.deviceId==="default");N=w.filter(Re=>Re.deviceId&&!/^(default|communications)$/.test(Re.deviceId)).map(
Re=>({id:Re.deviceId,t:Re.label,n:yr(Re.label),base:!!ye&&ye.label.endsWith(Re.label)})),Ge()}let oe=()=>N.find(w=>w.id===a.salida)||N.find(w=>w.base)||{id:"",t:"",n:""},ee=()=>N.length>1&&!!(T&&T.setSinkId),xe=()=>[a.salida||
""].concat(p().mics.map(w=>w.id),N.map(w=>w.id)).join("|");async function Ge(){if(!T||!T.setSinkId)return;let w=N.some(ye=>ye.id===a.salida)?a.salida:"";if(T.sinkId!==w){try{await T.setSinkId(w)}catch{if(w)try{await T.setSinkId(
"")}catch{}}T.state!=="running"&&T.resume().catch(()=>{})}}let Be=w=>{w.setSinkId&&N.some(ye=>ye.id===a.salida)&&w.setSinkId(a.salida).catch(()=>{})};function Ye(w,ye){let Re=(ca,sa)=>{let la=document.createElement("opti\
on");la.value=ca,la.textContent=sa,w.appendChild(la)},je=N.find(ca=>ca.base);Re("",je?je.n+" (la de este equipo)":"La de este equipo"),N.forEach(ca=>{ca!==je&&Re(ca.id,ca.n)}),w.value=N.some(ca=>ca.id===a.salida&&ca!==je)?
a.salida:"",w.onchange=async()=>{a.salida=w.value,i(),de="",V&&l(K,0,.005),await Ge(),ye()}}let Le=()=>{let w=p().flujo;return!!w&&w.getAudioTracks()[0].getSettings().echoCancellation===!0},Ne=()=>Ee||V||!!a.oirme&&!pe,Ze=()=>{
p().flujo&&a.modo!=="mesa"&&!Le()&&!Ne()&&d(!0)};async function se(w){if(Ee||p().ocupado)return;if(V){a.oirme=!1,i(),Se();return}a.oirme=!0,i(),Ee=!0,pe=!1,E(),v();let ye="";try{if((!p().flujo||Le())&&!await d(!!p().flujo))
return;ye=p().fase==="lista"?await Q():de===xe()||On.test(oe().t)?"bien":"aire"}finally{Ee=!1,v()}ye==="bien"?$e():ye==="bocina"?(pe=!0,Ze(),w?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):ie("bocina")):
ye==="aire"?ie("aire"):w||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function $e(){p().flujo&&(V=!0,pe=!1,de=xe(),na=Ae=ae=ge=0,Oe.length=0,l(K,1,.04),v(),setTimeout(
v,1600))}function Se(){V=!1,K&&l(K,0,.008),v(),p().fase==="lista"&&Ze()}async function Q(){for(let ue=0;ue<12&&!p().senal;ue++)await Vo(100);if(!p().senal)return"sordo";let w=p().crudo,ye=new Float32Array(w.frequencyBinCount),
Re=T.sampleRate/w.fftSize,je=vr.map(ue=>Math.round(ue/Re)),ca=T.currentTime+.14,sa=[];w.smoothingTimeConstant=0,je.forEach((ue,m)=>{let x=T.createOscillator(),O=T.createGain(),Z=ca+m*.17;x.frequency.value=ue*Re,O.gain.setValueAtTime(
0,Z),O.gain.linearRampToValueAtTime(.13,Z+.012),O.gain.setValueAtTime(.13,Z+.09),O.gain.exponentialRampToValueAtTime(4e-4,Z+.27),x.connect(O),O.connect(T.destination),x.start(Z),x.stop(Z+.3)});for(let ue=performance.now()+
1250;performance.now()<ue;await Vo(15))w.getFloatFrequencyData(ye),sa.push({t:T.currentTime,nota:je.map(m=>Math.max(ye[m-1],ye[m],ye[m+1])),lado:je.map(m=>Math.max(ye[m-5],ye[m+5]))});if(sa.length<20)return"sordo";let la=ue=>ue.
sort((m,x)=>m-x)[ue.length>>1],o=a.fuga&&a.fuga.con===xe()?Math.min(-40,a.fuga.db+8):-66,B=0;j=-99;for(let ue=0;ue<.6;ue+=.015){let m=je.map((x,O)=>{let Z=ca+O*.17+ue,r=sa.filter(n=>n.t>=Z+.02&&n.t<=Z+.1),g=sa.filter(n=>n.
t>=Z-.075&&n.t<=Z-.01);if(!r.length||!g.length)return 0;let J=la(r.map(n=>n.nota[O]));return J>o&&J-la(r.map(n=>n.lado[O]))>8&&J-la(g.map(n=>n.nota[O]))>8?J:0}).filter(Boolean);m.length>B&&(B=m.length,j=Math.min(...m),te=
B+" de 3, "+Math.round(j)+" dB, "+Math.round(ue*1e3)+" ms")}return B||(te="ninguno"),B>1?"bocina":"bien"}function ie(w){let ye=()=>{S(),a.oirme=!1,i()},Re=()=>{S(),V&&(V=!1,l(K,0,.008)),se()},je=()=>{S(),pe=!1,Le()?d(!0).
then($e):$e()},[ca,sa,la]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra ve\
z.</p>",[["Ahora no",ye],["Sí, son audífonos",()=>{a.fuga={con:xe(),db:Math.round(j)},i(),je()}],["Probar otra vez",Re,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",p().fase==="graba"?"<p>Estás grabando. Si tu v\
oz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{ye(),Ze()}],["Sí, oírme",je,"fuerte"]]],nada:["Si no te \
oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(p().fase==="lista"?"<li>Toca «Probar»: suenan\
 tres toques suaves.</li>":"")+"</ul>",p().fase==="lista"?[["Cerrar",S],["Probar",Re,"fuerte"]]:[["Entendido",S,"fuerte"]]]}[w];z(ca,sa+(ee()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-\
nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),la),e("salida")&&Ye(e("salida"),()=>{(w!=="aire"||On.test(oe().t))&&Re()})}function W(){G||(G=xe()),V&&l(K,0,.005)}function Te(){let w=G!==
xe();if(G="",Ge(),!w){V&&l(K,1,.05);return}let ye=V;V=!1,de="",pe=!1,v(),p().fase==="lista"?a.oirme&&p().flujo&&setTimeout(()=>{!V&&a.oirme&&se(!0)},700):ye&&(u("Cambiaron tus audífonos. Cuando los tengas puestos, toca «\
Oírme»."),pe=!0,Ze())}let _e=new Float32Array(512),Oe=[],Ae=0,aa=0,na=0,ma=0,Y=0,ge=0,ae=0;function le(w){if(!V){Oe.length=0;return}let ye=p().crudo;ye.smoothingTimeConstant=0,ye.getFloatFrequencyData(_e);let Re=8,je=1e-12,
ca=0;for(let o=8;o<420;o++)je+=Math.pow(10,_e[o]/10),_e[o]>_e[Re]&&(Re=o);let sa=10*Math.log10(je);if(na){if(w-na>150&&(Y=Math.min(Y,sa)),w-na<560)return;if(na=0,Oe.length=0,Ae=-30,Y>ma-10){ge=w+Math.min(9e4,4e3*Math.pow(
3,ae++)),l(K,1,.05);return}V=!1,pe=!0,de="",v(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ze();return}Oe.push(sa),Oe.length>12&&Oe.shift(),ma=Oe.reduce((o,B)=>o+B,0)/Oe.length;for(let o=Re-
2;o<=Re+2;o++)ca+=Math.pow(10,_e[o]/10);Ae=_e[Re]>-34&&ca>.8*je&&Math.abs(Re-aa)<2?Ae+1:Math.min(Ae,0),aa=Re;let la=w>ge&&Oe.length===12&&ma>-42&&Math.max(...Oe)-Math.min(...Oe)<8;(Ae>=4||la)&&(la||(ma=sa),na=w,Y=0,l(K,0,
.004))}let ke=()=>gr.test(oe().t)||!!T&&(T.baseLatency||0)+(T.outputLatency||0)>.15;function s(){let w=e("oirme"),ye=p();w.setAttribute("aria-checked",String(V)),w.dataset.prueba=String(Ee),P(w.querySelector("b"),Ee?"Un \
momento…":V?"Te estás oyendo":"Oírme en mis audífonos"),P(w.querySelector("small"),Ee?ye.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":V?ye.mudo?ye.fase==="graba"?"Solo tú: tu voz no se graba":
"Solo tú: los oyentes no te escuchan":ke()?"Sin cable te llega un poco tarde":ye.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!V&&y()===100,
e("oido-no").hidden=!V}e("oirme").onclick=()=>se(),e("oido-no").onclick=()=>ie("nada"),e("voido").value=y(),e("voido").oninput=w=>{a.volOido=Number(w.target.value),i(),k&&l(k,a.volOido/100,.03)};let D=null,H=null;return{
conectar:re,leer:Ce,por:Be,oye:()=>V,sinEco:Ne,alternar:se,antes:W,cambio:Te,vigilar:le,pintar:s,revisar:Ge,abierto:()=>{a.oirme&&!V&&p().fase==="lista"&&se(!0)},cerrado:()=>{V=!1,K&&l(K,0,.008)},_:()=>{b&&!D&&(D=T.createAnalyser(),
D.fftSize=2048,k.connect(D),H=new Float32Array(2048));let w=0;if(D){D.getFloatTimeDomainData(H);for(let ye of H)w=Math.max(w,Math.abs(ye))}return{si:V,probando:Ee,bocina:pe,eco:Le(),oye:w,medida:te,sale:oe().n,salidas:N.
map(ye=>ye.n)}}}}function wr(){let a=new DataView(new ArrayBuffer(160044)),i=(E,l)=>{for(let z=0;z<l.length;z++)a.setUint8(E+z,l.charCodeAt(z))};i(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),i(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),i(36,"data"),a.setUint32(40,8e4*2,!0);for(let E=0;E<8e4;E++)a.setInt16(44+E*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Fo(e){let a=null,i=!1,E=null,l=0,z=0,S=0,u=null,v="",d=!1;function p(){a||(a=new Audio(URL.createObjectURL(wr())),a.loop=!0,a.addEventListener("pause",()=>{
i&&setTimeout(()=>{i&&a.paused&&a.play().catch(()=>{})},250)})),i=!0,a.play().catch(()=>{}),b()}function T(){i=!1,a&&a.pause(),k(),u=null,d=!1,v="";let te=navigator.mediaSession;if(te)try{te.metadata=null,te.playbackState=
"none",["play","pause","nexttrack"].forEach(j=>te.setActionHandler(j,null))}catch{}}function b(){let te=navigator.mediaSession;if(!te||!i)return;let j=e.yo(),N=j.cancion?"Suena «"+j.cancion.t+"»":j.mudo?"Micrófono cerr\
ado":"Tu micrófono está abierto";if(N!==v){v=N;try{te.metadata=new MediaMetadata({title:"Estás al aire",artist:N,album:"Avivando el Fuego Radio",artwork:[{src:j.cancion&&j.cancion.art||e.foto}]}),te.playbackState="pla\
ying",te.setActionHandler("play",()=>e.mesa().alternar()),te.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),te.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function K(){try{let te=URL.
createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),j=new Worker(te);j.onmessage=Ee,E=()=>{j.terminate(),URL.revokeObjectURL(te)}}catch{let j=setInterval(Ee,200);E=()=>clearInterval(
j)}}let k=()=>{E&&(E(),E=null)};function V(){u={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},l=0,S=Date.now(),d=!1,E||K()}function Ee(){let te=Date.now(),j=e.yo();if(!u||!j.aire){k();return}e.mirar(),b();
let N=Math.min(te-S,2e3);if(S=te,!u.cedida){if(j.suena||j.voz){l=0,u.fondoEn&&!j.voz&&e.son().fondo()&&te-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=N,l=l||te,te-l>(e.
movil?100:1500)&&te>z&&pe(te)}}function pe(te){z=te+4e3,e.sinPrueba();let j=u.canciones.length<40&&e.mesa().seguirla();if(j){u.canciones[u.canciones.length-1]!==j.t&&u.canciones.push(j.t),z=te+1500;return}let N=u;e.son().
acompana().then(y=>{u!==N||!y||(u.fondo=y.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===N&&!u.cedida&&e.yo().aire&&(u.cedida=!0,e.ceder())})}function de(){k();let te=u;if(u=null,!te)return null;if(te.cedida){let j=()=>{d=
!!e.son().fondo(),e.retomar()};e.son().acompana().then(j,j)}else d=!!te.fondo&&!!e.son().fondo();return te}function G(){d&&(d=!1,e.son().pararFondo(5))}return{sostener:p,soltar:T,rotular:b,sale:V,vuelve:de,habla:G,_:()=>({
puesto:i,suena:!!a&&!a.paused,r:u,sueltaFondo:d,dicho:v})}}var $o={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Nn=["guion","mensajes","reportes"],In=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${$o[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,Go=()=>In("guion","Abriendo tu guion…"),Qo=()=>In("mensajes","Abr\
iendo los mensajes…"),Wo=()=>In("reportes","Abriendo tus reportes…");function Jo(e){let{$:a}=e,i={guion:null,mensajes:null,reportes:null},E=!1,l=!1,z=0,S=0,u=0,v="",d=0,p={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function T(N){let y=i[N];if(y&&!y.fallo)return;let P=a("p-"+N),re=P.querySelector(".cb-marco-dice");y&&y.f.remove();let Ce=document.createElement("iframe"),oe=i[N]={f:Ce,hola:!1,fallo:!1,t:0};Ce.title=$o[N],
Ce.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Ce.src=e.web+"/cabina/"+N+"?incrustado=cabina",re.hidden=!1,re.firstChild.textContent="Abriendo "+p[N]+"…",re.lastChild.hidden=!0;let ee=()=>{oe.
hola||i[N]!==oe||(oe.fallo=!0,re.hidden=!1,re.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+p[N]+".",re.lastChild.hidden=!1)};oe.t=setTimeout(()=>{oe.cargo||ee()},15e3),
Ce.onload=()=>{fetch(Ce.src,{mode:"no-cors",credentials:"omit"}).then(()=>{oe.cargo=!0,oe.fallo=!1,re.hidden=!0,N==="mensajes"&&setTimeout(()=>{i[N]===oe&&!oe.hola&&(oe.sinHola=!0,pe())},2500)},()=>{clearTimeout(oe.t),ee()})},
P.append(Ce)}function b(N,y){T(N);let P=i[N];P.hola=P.cargo=!1,P.f.src=e.web+"/cabina/"+N+y+"?incrustado=cabina"}let K=(N,y)=>{let P=i[N];if(P&&(P.hola||y.tipo==="guarda"))try{P.f.contentWindow.postMessage(Object.assign(
{af:"cabina"},y),e.web)}catch{}};window.addEventListener("message",N=>{if(N.origin!==e.web||!N.data)return;let y=N.data.af,P=i[y];if(!P||N.source!==P.f.contentWindow)return;let re=N.data;if(re.tipo==="hola")P.hola=!0,P.fallo=
!1,clearTimeout(P.t),a("p-"+y).querySelector(".cb-marco-dice").hidden=!0,K(y,{tipo:"hola"}),K(y,de()),K(y,{tipo:"visible",si:e.seVe(y)}),y==="mensajes"&&pe();else if(y==="mensajes"&&re.tipo==="guardado"){let Ce=k.get(re.
id);if(!Ce)return;k.delete(re.id),clearTimeout(Ce.t),re.ok?Ce.si(re.datos):Ce.no({motivo:re.motivo||"no"})}else y==="reportes"&&re.tipo==="pide"?e.trae(String(re.que||""),re.datos||{}).then(Ce=>K(y,{tipo:"trae",id:re.id,
ok:!0,datos:Ce}),Ce=>K(y,{tipo:"trae",id:re.id,ok:!1,motivo:Ce&&Ce.cerrada?"cerrada":Ce&&Ce.motivo||(navigator.onLine===!1?"red":"no")})):y==="guion"&&re.tipo==="voz"?(E=!!re.quiero,E&&K(y,{tipo:"voz",hablando:l})):y==="\
guion"&&re.tipo==="pantalla"?e.pantalla(!!re.completa):y==="mensajes"&&re.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(re.cuantos)||0))):y==="mensajes"&&re.tipo==="ir"&&re.parte==="guion"&&(T("guion"),e.ver(
"guion"))}),Nn.forEach(N=>{a("p-"+N).querySelector("[data-otra-vez]").onclick=()=>T(N)});let k=new Map,V=0;function Ee(N,y,P){return T("mensajes"),new Promise((re,Ce)=>{let oe=++V,ee={si:re,no:Ce,que:N,datos:y,ida:!1};k.
set(oe,ee),pe(),ee.t=setTimeout(()=>{k.delete(oe);let xe=i.mensajes;Ce({motivo:xe&&xe.cargo&&!xe.hola?"sesion":"red"})},P||25e3)})}function pe(){let N=i.mensajes;N&&(N.hola||N.sinHola)&&k.forEach((y,P)=>{y.ida||(y.ida=!0,
K("mensajes",{tipo:"guarda",id:P,que:y.que,datos:y.datos}))})}let de=()=>Object.assign({tipo:"estado"},e.yo());function G(){if(!i.guion&&!i.mensajes&&!i.reportes)return;let N=e.yo(),y=[N.alAire,N.desde,N.microfono,N.cancion].
join("|"),P=Date.now();if(y===v&&!(N.cancion&&P-d>5e3))return;v=y,d=P;let re=de();Nn.forEach(Ce=>K(Ce,re))}function te(N){if(!E)return;let y=Date.now();N?(z=z||y,S=y):l||(z=0);let P=l;!l&&z&&y-z>=150?l=!0:l&&y-S>=700&&(l=
!1,z=0),(l!==P||l&&y-u>1e3)&&(u=y,K("guion",{tipo:"voz",hablando:l}))}function j(N){for(let y of Nn){let P=N.includes(y),re=a("p-"+y);P&&T(y),re.dataset.si!==String(P)&&(re.dataset.si=String(P),re.setAttribute("aria-hidd\
en",String(!P)),K(y,{tipo:"visible",si:P}))}}return{abrir:T,irA:b,mostrar:j,estado:G,voz:te,correo:Ee,sesion:()=>{let N=i.mensajes;return!!(N&&N.hola)},_:()=>({guion:!!i.guion,mensajes:!!i.mensajes,reportes:!!(i.reportes&&
i.reportes.hola),cartas:k.size,holaG:!!(i.guion&&i.guion.hola),holaM:!!(i.mensajes&&i.mensajes.hola),habla:l,quiereVoz:E})}}function Yo(){let e=[],a=!1,i=0,E=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(l){e.push(l),E()},cerrar(l){let z=e.lastIndexOf(l);z<0||(e.splice(z,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let S=!1;try{S=history.state&&history.state.af}catch{}S&&(i++,setTimeout(()=>{i=0},700),history.back())},0))},atras(){if(i)return i--,!0;if(!e.length)return a=!1,!1;a=!1;let l=e.pop();return l()===!1&&e.push(l),e.length&&
E(),!0},hay:()=>e.length}}var cn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},et=(e,a)=>e==="ogg"?.02:cn[e].cuadro/a;async function Vn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(Ko(a,e))).supported)return a}catch{}return null}var Ko=(e,a)=>({codec:cn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:cn[e].
kbps*1e3});function Un(e,a,i,E){let l=0,z=new AudioEncoder({error:E,output:(S,u)=>{let v=u&&u.decoderConfig&&u.decoderConfig.description,d=new Uint8Array(S.byteLength);S.copyTo(d),i(d,v?new Uint8Array(v.buffer?v.buffer.slice(
v.byteOffset,v.byteOffset+v.byteLength):v.slice(0)):null)}});return z.configure(Ko(e,a)),{poner(S){let u=S.length/2,v=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
l/a*1e6),data:S});l+=u,z.encode(v),v.close()},cola:()=>z.encodeQueueSize,turno:()=>new Promise(S=>{z.addEventListener("dequeue",S,{once:!0}),setTimeout(S,400)}),acabar:()=>z.flush().then(()=>{try{z.close()}catch{}}),cerrar:()=>{
try{z.close()}catch{}}}}function Xo(e){let a=Math.tan(Math.PI*1681.974450955533/e),i=.7071752369554196,E=Math.pow(10,3.999843853973347/20),l=Math.pow(E,.4996667741545416),z=1+a/i+a*a,S=[(E+l*a/i+a*a)/z,2*(a*a-E)/z,(E-l*a/
i+a*a)/z,2*(a*a-1)/z,(1-a/i+a*a)/z];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,v=1+a/u+a*a,d=[1,-2,1,2*(a*a-1)/v,(1-a/u+a*a)/v],p=new Float64Array(4);return T=>{let b=S[0]*T+p[0];return p[0]=S[1]*T-S[3]*
b+p[1],p[1]=S[2]*T-S[4]*b,T=b,b=d[0]*T+p[2],p[2]=d[1]*T-d[3]*b+p[3],p[3]=d[2]*T-d[4]*b,b}}function Hn(e,a){let i=Xo(a),E=Xo(a),l=et(e,a)*a,z=0,S=0,u=0,v=l,d=0,p={pico:[],fuerza:[],ahora:0,poner(T){let b=T.length/2;for(let K=0;K<
b;K++){let k=T[K],V=T[b+K],Ee=Math.max(k<0?-k:k,V<0?-V:V);Ee>z&&(z=Ee);let pe=i(k),de=E(V);S+=pe*pe+de*de,u++,d++,d>=v&&(p.pico.push(Er(z)),p.fuerza.push(S/u),p.ahora=z,z=S=u=0,v+=l)}}};return p}var Er=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Fn=e=>e?(e-255)/3:-90;function $n(e,a,i=0,E=e.length){let l=Math.max(1,Math.round(.4/a)),z=Math.max(1,Math.round(.1/a)),S=[],u=b=>-.691+10*Math.log10(b||1e-12);if(E-i<l){
let b=0;for(let K=i;K<E;K++)b+=e[K];return u(b/Math.max(1,E-i))}for(let b=i;b+l<=E;b+=z){let K=0;for(let k=0;k<l;k++)K+=e[b+k];S.push(K/l)}let v=b=>b.reduce((K,k)=>K+k,0)/b.length,d=S.filter(b=>u(b)>-70);if(!d.length)return-90;
let p=u(v(d))-10,T=d.filter(b=>u(b)>p);return u(v(T.length?T:d))}function ei(e,a){let i=0;for(let u of e)u>i&&(i=u);if(Fn(i)<-50)return[0,e.length];let E=Math.max(117,i-114),l=u=>e[u]>E&&(e[u+1]>E||e[u-1]>E),z=0,S=e.length-
1;for(;z<S&&!l(z);)z++;for(;S>z&&!l(S);)S--;return[Math.max(0,z-Math.round(.12/a)),Math.min(e.length,S+1+Math.round(.35/a))]}function Sr(e,a){let i=Math.round(e*.005),E=1-Math.exp(-1/(e*.12)),l=new Float32Array(i),z=new Float32Array(
i),S=new Float32Array(i).fill(1),u=new Float32Array(i).fill(1),v=0,d=i,p=1,T=1,b=-1,K=0;return(k,V,Ee,pe,de,G)=>{for(let te=0;te<Ee;te++){let j=Math.max(Math.abs(k[te]),Math.abs(V[te])),N=j>a?a/j:1;if(u[v]=N,N<=T)T=N,b=K+
i;else if(K>=b){T=1;for(let P=0;P<i;P++)u[P]<T&&(T=u[P]);b=T<1?K+1:K+i}p=T<p?T:p+(T-p)*E,d+=p-S[v],S[v]=p;let y=d/i;pe[G+te]=l[v]*y,de[G+te]=z[v]*y,l[v]=k[te],z[v]=V[te],v=(v+1)%i,K++}}}async function ai({f:e,hz:a,desc:i,
tramos:E,gana:l,cuadros:z,alir:S,sigue:u}){e==="ogg"&&(a=48e3);let v=Math.round(et(e,a)*a),d=et(e,a)*1e6,p=Math.round(a*.005),T=Math.round(a*.008),b=Sr(a,.89),K={datos:[],tam:[],desc:i},k=[],V=0,Ee=0,pe=[],de=null,G=0,te=p,
j=0,N=0,y=0;for(let[ee,xe]of E){let Ge=Math.min(ee,2);k.push({d:(V+Ge)*v,h:(V+Ge+xe-ee)*v}),V+=Ge+xe-ee,Ee+=(xe-ee)*v}let P=ee=>{de=de||ee},re=Un(e,a,(ee,xe)=>{K.tam.push(ee.length),pe.push(ee),xe&&(K.desc=xe),e==="m4a"&&
pe.length>1500&&(K.datos.push(new Blob(pe)),pe=[])},P),Ce=(ee,xe,Ge)=>{let Be=new Float32Array(Ge),Ye=new Float32Array(Ge);b(ee,xe,Ge,Be,Ye,0);let Le=Math.min(te,Ge),Ne=Math.min(Ge-Le,Ee-G);if(te-=Le,Ne<=0)return;let Ze=new Float32Array(
Ne*2);Ze.set(Be.subarray(Le,Le+Ne)),Ze.set(Ye.subarray(Le,Le+Ne),Ne),G+=Ne,re.poner(Ze)},oe=new AudioDecoder({error:P,output:ee=>{try{let xe=ee.numberOfFrames,Ge=Math.round(ee.timestamp*a/1e6),Be=new Float32Array(xe),Ye=new Float32Array(
xe);for(ee.copyTo(Be,{planeIndex:0,format:"f32-planar"}),ee.copyTo(Ye,{planeIndex:ee.numberOfChannels>1?1:0,format:"f32-planar"});j<k.length&&k[j].h<=Ge;)j++;for(let Le=j;Le<k.length&&k[Le].d<Ge+xe;Le++){let Ne=k[Le],Ze=Math.
max(0,Ne.d-Ge),se=Math.min(xe,Ne.h-Ge),$e=Ne.h-Ne.d;if(!(se<=Ze)){for(let Se=Ze;Se<se;Se++){let Q=Ge+Se-Ne.d,ie=Q<T||$e-Q<=T?Math.min(1,(Q+1)/T,($e-Q)/T)*l:l;Be[Se]*=ie,Ye[Se]*=ie}Ce(Be.subarray(Ze,se),Ye.subarray(Ze,se),
se-Ze)}}}catch(xe){P(xe)}finally{ee.close()}}});oe.configure({codec:cn[e].codec,sampleRate:a,numberOfChannels:2,...i?{description:i}:{}});for(let[ee,xe]of E)for await(let Ge of z(ee-Math.min(ee,2),xe)){if(de||u&&!u())break;
for(oe.decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(y*d),duration:Math.round(d),data:Ge})),y++,oe.decodeQueueSize>40&&await new Promise(Be=>{oe.addEventListener("dequeue",Be,{once:!0}),setTimeout(Be,400)});re.
cola()>40&&!de;)await re.turno();S&&performance.now()-N>120&&(N=performance.now(),S(y/V),await new Promise(Be=>setTimeout(Be)))}if(!de)try{await oe.flush()}catch(ee){P(ee)}try{oe.close()}catch{}if(de||u&&!u())throw re.cerrar(),
de||new Error("parado");for(;G<Ee;)Ce(new Float32Array(1024),new Float32Array(1024),1024);if(await re.acabar(),de)throw de;return K.datos=K.datos.concat(pe),K}var it=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),ti=e=>new TextEncoder().
encode(e),ot=(...e)=>Uint8Array.from(e),_t=(...e)=>{let a=new Uint8Array(e.length*2),i=new DataView(a.buffer);return e.forEach((E,l)=>i.setUint16(l*2,E)),a},Sa=(...e)=>Bn(e),Bn=e=>{let a=new Uint8Array(e.length*4),i=new DataView(
a.buffer);for(let E=0;E<e.length;E++)i.setUint32(E*4,e[E]);return a},vt=(...e)=>{let a=new Uint8Array(e.reduce((E,l)=>E+l.length,0)),i=0;for(let E of e)a.set(E,i),i+=E.length;return a},wa=(e,...a)=>{let i=vt(...a);return vt(
Sa(i.length+8),it(e),i)},Zo=[65536,0,0,0,65536,0,0,0,1073741824],ln=48;function Gn({hz:e,desc:a,tam:i,partes:E,d:l={}}){let z=i.length,S=z*1024/e,u=Math.round(S*1e3),v=i.reduce((te,j)=>te+j,0),d=Math.round(v*8/Math.max(S,
.1)),p=(te,j)=>vt(ot(te,128,128,128,j.length),j),T=wa("esds",Sa(0),p(3,vt(_t(1),ot(0),p(4,vt(ot(64,21,0,0,0),Sa(Math.round(d*1.3),d),p(5,a))),p(6,ot(2))))),b=Math.ceil(z/ln),K=z%ln,k=[];b-(K?1:0)>0&&k.push(1,ln,1),K&&k.push(
b,K,1);let V=(te,j)=>j?wa(te,wa("data",Sa(1,0),ti(j))):ot(),Ee=wa("udta",wa("meta",Sa(0),wa("hdlr",Sa(0,0),it("mdirappl"),Sa(0,0),ot(0)),wa("ilst",V("©nam",l.titulo),V("©ART",l.artista),V("©alb",l.album),V("©day",l.fecha)))),
pe=te=>{let j=new Array(b),N=te;for(let y=0,P=0;y<b;y++){j[y]=N;for(let re=0;re<ln&&P<z;re++)N+=i[P++]}return wa("moov",wa("mvhd",Sa(0,0,0,1e3,u,65536),_t(256,0),Sa(0,0,...Zo,0,0,0,0,0,0,2)),wa("trak",wa("tkhd",Sa(7,0,0,
1,0,u,0,0),_t(0,0,256,0),Sa(...Zo,0,0)),wa("mdia",wa("mdhd",Sa(0,0,0,e,z*1024),_t(21956,0)),wa("hdlr",Sa(0,0),it("soun"),Sa(0,0,0),it("Sonido\0")),wa("minf",wa("smhd",Sa(0,0)),wa("dinf",wa("dref",Sa(0,1),wa("url ",Sa(1)))),
wa("stbl",wa("stsd",Sa(0,1),wa("mp4a",ot(0,0,0,0,0,0),_t(1),Sa(0,0),_t(2,16,0,0),Sa(e*65536),T)),wa("stts",Sa(0,1,z,1024)),wa("stsc",Sa(0,k.length/3,...k)),wa("stsz",Sa(0,0,z),Bn(i)),wa("stco",Sa(0,b),Bn(j)))))),Ee)},de=wa(
"ftyp",it("M4A "),Sa(0),it("M4A mp42isom")),G=de.length+pe(0).length+8;return new Blob([de,pe(G),Sa(v+8),it("mdat"),...E],{type:"audio/mp4"})}var Tr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let i=a<<24;for(let E=0;E<
8;E++)i=i&2147483648?i<<1^79764919:i<<1;e[a]=i>>>0}return e})();function Qn({hz:e,desc:a,cuadros:i,d:E={}}){let l=(Date.now()&2147483647)>>>0,z=[],S=0,u=(V,Ee,pe)=>{let de=[];for(let y of pe){let P=y.length;for(;P>=255;)
de.push(255),P-=255;de.push(P)}let G=new Uint8Array(27+de.length+pe.reduce((y,P)=>y+P.length,0)),te=new DataView(G.buffer);G.set(it("OggS")),G[5]=V,te.setUint32(6,Ee>>>0,!0),te.setUint32(10,Math.floor(Ee/4294967296),!0),
te.setUint32(14,l,!0),te.setUint32(18,S++,!0),G[26]=de.length,G.set(de,27);let j=27+de.length;for(let y of pe)G.set(y,j),j+=y.length;let N=0;for(let y=0;y<G.length;y++)N=(N<<8^Tr[(N>>>24^G[y])&255])>>>0;te.setUint32(22,N,
!0),z.push(G)},v=V=>ot(V&255,V>>8&255,V>>16&255,V>>24&255),d=a&&a.length>=19?a[10]|a[11]<<8:312,p=V=>{let Ee=ti(V);return vt(v(Ee.length),Ee)},T=[["TITLE",E.titulo],["ARTIST",E.artista],["ALBUM",E.album],["DATE",E.fecha]].
filter(V=>V[1]).map(V=>p(V[0]+"="+V[1]));u(2,0,[vt(it("OpusHead"),ot(1,2,d&255,d>>8),v(e),ot(0,0,0))]),u(0,0,[vt(it("OpusTags"),p("Cabina"),v(T.length),...T)]);let b=[],K=0,k=0;return i.forEach((V,Ee)=>{let pe=Math.floor(
V.length/255)+1;(K+pe>250||b.length>=50)&&(u(0,k*960,b),b=[],K=0),b.push(V),K+=pe,k++,Ee===i.length-1&&u(4,k*960,b)}),new Blob(z,{type:"audio/ogg"})}var Ar=3,ni=90,Mr=3*3600,Cr=-14,kr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,ii=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,ri=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,si='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',li=e=>`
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
  </div></div>`;function jr(){let e={piezas:new Map,trozos:new Map},a=null,i=!1,E=()=>a||(a=new Promise((S,u)=>{let v=indexedDB.open("af-grabaciones",1);v.onerror=()=>u(v.error),v.onblocked=()=>u(new Error("ocupada")),v.
onupgradeneeded=()=>{v.result.createObjectStore("piezas",{keyPath:"id"}),v.result.createObjectStore("trozos",{keyPath:["id","k"]})},v.onsuccess=()=>{let d=v.result;d.onclose=()=>{a=null},d.onversionchange=()=>{d.close(),
a=null},S(d)}}).catch(S=>{throw a=null,S})),l=async(S,u,v)=>{let d=await E();return new Promise((p,T)=>{let b=d.transaction(S,u),K=v(b);b.oncomplete=()=>p(K&&K.result),b.onabort=b.onerror=()=>T(b.error||new Error("no se \
guardó"))})},z=S=>IDBKeyRange.bound([S,0],[S,1e9]);return{sinDisco:()=>i,pieza:S=>(i?Promise.resolve(e.piezas.set(S.id,S)):l(["piezas"],"readwrite",u=>u.objectStore("piezas").put(S))).catch(u=>{throw i=!0,e.piezas.set(S.
id,S),u}),trozo:(S,u)=>i?(e.trozos.set(S.id+":"+S.k,S),Promise.resolve()):l(["piezas","trozos"],"readwrite",v=>(v.objectStore("trozos").put(S),v.objectStore("piezas").put(u))),enMemoria(S){e.trozos.set(S.id+":"+S.k,S)},async piezas(){
let S=[];try{S=await l(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return S.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(S){let u=[];try{u=await l(["trozos"],"readonly",
d=>d.objectStore("trozos").getAll(z(S)))}catch{}let v=[...e.trozos.values()].filter(d=>d.id===S&&!u.some(p=>p.k===d.k));return u.concat(v).sort((d,p)=>d.k-p.k)},async borrar(S){e.piezas.delete(S),[...e.trozos.keys()].forEach(
u=>{u.indexOf(S+":")===0&&e.trozos.delete(u)});try{await l(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(z(S)),u.objectStore("piezas").delete(S)))}catch{}}}}var Gt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),i=Math.floor(e/60)%60;return(a?a+":"+String(i).padStart(2,"0"):i)+":"+String(e%60).padStart(2,"0")},Qt=e=>e.reduce((a,[i,E])=>a+E-i,0);function Wn(e,a,i){let E=[],l=0;for(let[z,S]of e){let u=Math.max(a-l,0),
v=Math.min(i-l,S-z);v>u&&E.push([z+u,z+v]),l+=S-z}return E}var oi=e=>e.reduce((a,[i,E])=>{let l=a[a.length-1];return E>i&&(l&&l[1]===i?l[1]=E:a.push([i,E])),a},[]);function ci(e){let{$:a,I:i,O:E,recordar:l}=e,z=jr(),S=(o,B)=>{
o.textContent!==B&&(o.textContent=B)},u=null,v="vivo",d=null,p=[],T=new WeakSet,b=!1;async function K(){if(!(b||u)){b=!0;try{await k()}finally{b=!1}}}async function k(){e.faltar("");let o=await V();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let B=e.yo();if(!B.flujo&&!B.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?Ee(o):e.esperarVoz(
()=>Ee(o))}async function V(){let o=e.motor(),B=await Vn(o.sampleRate);if(B)return{ctx:o,f:B,hz:o.sampleRate};let ue=await Vn(48e3);if(!ue)return null;try{return d=d||new AudioContext({sampleRate:48e3}),{ctx:d,f:ue,hz:48e3,
puente:!0}}catch{return null}}function Ee(o){let B=3,ue=0;e.mesa().cerrar();let m=()=>{clearTimeout(ue),e.pronto(!1),e.cerrarHoja()},x=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(x?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(x?[["Abri\
r mi micrófono",()=>{m(),e.habla(),K()}]]:[]).concat([["Todavía no",m]]));let O=()=>{if(a("hoja").hidden){e.pronto(!1);return}let Z=a("cuenta");Z&&(Z.textContent=B),B-- >0?ue=setTimeout(O,1e3):(m(),pe(o))};O()}async function pe({
ctx:o,f:B,hz:ue,puente:m}){let x=new Date;e.faltar(""),e.motor(),m&&o.resume().catch(()=>{});try{if(!T.has(o)){let Z=URL.createObjectURL(new Blob([kr],{type:"text/javascript"}));await o.audioWorklet.addModule(Z),URL.revokeObjectURL(
Z),T.add(o)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let O=u={p:{id:"g"+x.getTime().toString(36),creada:x.getTime(),late:Date.now(),estado:"graba",
f:B,hz:ue,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};O.mide=Hn(B,ue),O.cada=Math.round(Ar/et(B,ue)),G(O),O.nodo=
new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),O.nodo.port.onmessage=Z=>{if(Z.data==="fin"){O.fin&&O.fin();return}if(!O.
cerrado){O.mide.poner(Z.data);try{O.com.poner(Z.data)}catch(r){te(O,r)}}},O.nada=o.createGain(),O.nada.gain.value=0,O.de=m?o.createMediaStreamSource(e.chorro()):e.nodo(),O.de.connect(O.nodo),O.nodo.connect(O.nada),O.nada.
connect(o.destination),e.fase("graba"),O.nodo.port.postMessage(1),e.atras.abrir(de),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),z.pieza(O.p).catch(()=>j(O)),e.despierta(),e.pintar()}
let de=()=>(ee(),!1),G=o=>{o.com=Un(o.p.f,o.p.hz,(B,ue)=>{ue&&!o.p.desc&&(o.p.desc=ue),o.tam.push(B.length),o.buf.push(B),o.buf.length>=o.cada&&N(o)},B=>te(o,B))};function te(o,B){o.mal||u!==o||(o.mal=String(B&&B.message||
B),P().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function j(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigu\
e, pero no cierres la página hasta guardarla en la radio."))}function N(o){let B=o.buf.length;if(!B)return o.cola;for(;o.mide.pico.length<o.van+B;)o.mide.pico.push(0),o.mide.fuerza.push(0);let ue=o.van,m={id:o.p.id,k:o.
k++,d:ue,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice(ue,ue+B)),pico:Uint8Array.from(o.mide.pico.slice(ue,ue+B)),fuerza:Float32Array.from(o.mide.fuerza.slice(ue,ue+B))};o.buf=[],o.van+=B,o.p.n=o.van,o.p.late=Date.now(),
o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let x=Object.assign({},o.p,{tramos:o.p.tramos.map(O=>O.slice())});return o.cola=o.cola.then(()=>z.trozo(m,x)).catch(()=>{z.enMemoria(m),j(o)}),o.cola}let y=()=>{if(!u)return 0;
let o=u.p.tramos,B=u.pausa?0:u.mide.pico.length-o[o.length-1][1];return(Qt(o)+Math.max(0,B))*et(u.p.f,u.p.hz)};async function P(){let o=u;if(o){if(o.pausa){for(;u===o&&!o.lista;)await new Promise(B=>setTimeout(B,40));return}
o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),sa(),await new Promise(B=>{o.fin=B,o.nodo.port.postMessage(0),setTimeout(B,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}
o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),N(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=oi(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,
o.lista=!0,sa(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function re(){let o=u;if(!o||!o.pausa||!o.lista)return;Ne(),e.faltar("");let B=e.yo();if(!B.mudo&&(!B.flujo||Date.now()-
B.conSenal>1500)&&!await e.abrirMic(!0))return u!==o?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(u!==o)return;let ue=o.tam.
length,m=o.mide=Hn(o.p.f,o.p.hz);m.pico=new Array(ue).fill(0),m.fuerza=new Array(ue).fill(0),G(o),o.p.tramos.push([ue,ue]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),sa()}function Ce(o){let B=u;if(!B||!B.lista)return;Ne();let ue=Math.round(o/et(B.p.f,B.p.hz)),m=B.p.tramos,x=Qt(m);B.quitado.push(m),B.p.tramos=
Wn(m,0,Math.max(0,x-ue)),B.p.tramos.length||(B.p.tramos=[[0,0]]),z.pieza(Object.assign({},B.p)).catch(()=>{}),sa(),e.pintar()}function oe(){let o=u;!o||!o.quitado.length||(Ne(),o.p.tramos=o.quitado.pop(),z.pieza(Object.assign(
{},o.p)).catch(()=>{}),sa(),e.pintar())}async function ee(){let o=u;if(!o||(await P(),u!==o))return;let B=y();if(B>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Gt(B)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),re()}],["Sí, terminar",()=>{e.cerrarHoja(),xe(o)},"fuerte"]]);return}xe(o)}async function xe(o){Ne(),u=null,e.atras.cerrar(de);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.
disconnect()}catch{}o.com.cerrar();let B=Qt(o.p.tramos)*et(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),sa(),B<.5){await z.borrar(o.p.id),e.contarle("No quedó nada grabado.");
return}o.p.estado="lista",o.p.tipo=B<=ni?"jingle":"programa",await z.pieza(o.p).catch(()=>{}),await je(),ma(o.p)}function Ge(){!u||u.pausa||!e.movil||(u.sola=!0,P())}function Be(){!u||!u.sola||(u.sola=!1,e.contarle("La g\
rabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function Ye(){!u||u.pausa||(P(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo \
y toca «Seguir grabando»."))}let Le=null;function Ne(){let o=Le;if(o){Le=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),sa()}}function Ze(o,B,ue,m,x){Ne();let O=e.
motor(),Z=new Audio(URL.createObjectURL(o)),r=O.createGain(),g=O.createDynamicsCompressor();g.threshold.value=-2,g.knee.value=0,g.ratio.value=20,g.attack.value=.002,g.release.value=.1,r.gain.value=Math.pow(10,(m||0)/20),
O.createMediaElementSource(Z).connect(r),r.connect(g),g.connect(e.casa());let J=Le={a:Z,g:r,l:g,u:Z.src,t:0},n=()=>{Le===J&&(Ne(),x&&x(null))};return Z.onended=Z.onerror=n,Z.onloadedmetadata=()=>{B>0&&(Z.currentTime=B)},
J.t=setInterval(()=>{Le===J&&(Z.currentTime>=ue-.02&&Z.currentTime>B?n():x&&x(Z.currentTime))},40),Z.play().catch(n),sa(),J}async function se(o){let B=await z.trozos(o.id);if(!B.length&&o.n>0&&(await new Promise(q=>setTimeout(
q,400)),B=await z.trozos(o.id),!B.length))throw new Error("no se pudo leer");let ue=[],m=[],x=[],O=[];for(let q of B){O.push(ue.length);for(let I=0;I<q.tam.length;I++)ue.push(q.tam[I]),m.push(q.pico[I]),x.push(q.fuerza[I])}
let Z=oi(o.tramos.map(([q,I])=>[Math.min(q,ue.length),Math.min(I,ue.length)]));!Z.length&&ue.length&&(Z=o.tramos=[[0,ue.length]]);let r=q=>[].concat(...Z.map(([I,$])=>q.slice(I,$))),g=-1,J=null,n=null;async function*h(q,I){
let $=Math.max(0,O.findIndex((_,U)=>q<(U+1<O.length?O[U+1]:ue.length)));for(let _=q;_<I;_++){for(;$+1<O.length&&_>=O[$+1];)$++;if(g!==$){J=new Uint8Array(await B[$].b.arrayBuffer()),n=[0];for(let fe of B[$].tam)n.push(n[n.
length-1]+fe);g=$}let U=_-O[$];yield J.subarray(n[U],n[U+1])}}function C(q){let I=[];for(let[$,_]of q)B.forEach((U,fe)=>{let Me=Math.max($,O[fe]),he=Math.min(_,O[fe]+U.tam.length);if(he<=Me)return;let Ie=0,we=0;for(let Xe=0;Xe<
he-O[fe];Xe++)Xe<Me-O[fe]&&(Ie+=U.tam[Xe]),we+=U.tam[Xe];I.push(U.b.slice(Ie,we))});return I}return{p:o,tam:ue,tramos:Z,pico:r(m),fuerza:r(x),cuadros:h,partes:C,seg:et(o.f,o.hz)}}let $e=o=>({titulo:o.titulo||ie(o),artista:o.
tipo==="programa"&&E.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Se(o,B,ue){
let{f:m,hz:x,desc:O}=o.p;if(m==="m4a")return Gn({hz:x,desc:O,tam:[].concat(...B.map(([r,g])=>o.tam.slice(r,g))),partes:o.partes(B),d:ue});let Z=[];for(let[r,g]of B)for await(let J of o.cuadros(r,g))Z.push(J.slice());return Qn(
{hz:x,desc:O,cuadros:Z,d:ue})}async function Q(o,B,ue,m,x){let O=Wn(o.tramos,B,ue),Z=$e(o.p),{f:r,hz:g,desc:J}=o.p;if(Math.abs(m)<1.2)return Se(o,O,Z);let n=await ai({f:r,hz:g,desc:J,tramos:O,gana:Math.pow(10,m/20),cuadros:o.
cuadros,alir:x});return r==="m4a"?Gn({hz:g,desc:n.desc||J,tam:n.tam,partes:n.datos,d:Z}):Qn({hz:g,desc:n.desc||J,cuadros:n.datos,d:Z})}let ie=o=>{let B=new Date(o.creada),ue=B.toLocaleDateString("es-US",{day:"numeric",month:"\
long"});return o.tipo==="jingle"?"Jingle del "+ue+", "+B.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):E.titulo&&E.titulo.trim()||"Programa del "+ue},W=null,Te=0,_e=0,Oe=0,Ae=new Map,
aa=null,na=0;a("ficha").addEventListener("click",o=>{Date.now()-na<450&&(na=Date.now(),o.stopPropagation(),o.preventDefault())},!0);async function ma(o){o.tipo||(o.tipo=Qt(o.tramos)*et(o.f,o.hz)<=ni?"jingle":"programa");
let B;try{B=await se(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(W=B,aa=null,!W.pico.length){W=null,e.contarle("Esa graba\
ción está vacía."),await z.borrar(o.id),je();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&(o.mano=!0),Oe=0,o.corte?[Te,_e]=o.corte:Y(),a("f-nombre").value=o.titulo||ie(o),a("fic\
ha").hidden=!1,na=Date.now(),e.tapar(!0),e.atras.abrir(ae),a("f-cuerpo").scrollTop=0,le(),requestAnimationFrame(ke),a("f-x").focus({preventScroll:!0})}let Y=()=>{[Te,_e]=W.p.silencio?ei(W.pico,W.seg):[0,W.pico.length]},ge=()=>{
if(!W.p.pareja)return 0;let o=$n(W.fuerza,W.seg,Te,_e);return o<-60?0:Math.max(-12,Math.min(18,Cr-o))};function ae(){if(!a("ficha").hidden){if(Ne(),W){W.p.titulo=a("f-nombre").value.trim();let o=Ae.get(W.p.id);(!o||o.mal)&&
z.pieza(W.p).catch(()=>{})}W=null,aa=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(ae)}}function le(){if(!W)return;let o=W.p,B=Ae.get(o.id),ue=(_e-Te)*W.seg;S(a("f-dura")," de "+Gt(ue)),S(a("f-va"),Gt(Math.max(0,Oe-
Te)*W.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").hidden=o.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),
a("ficha").querySelectorAll("[data-tipo]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.tipo===o.tipo))),a("f-oye").innerHTML=Le?i.pausa:i.play;let m=W.pico.length;[["f-de",Te],["f-a",_e]].forEach(([r,g])=>{
let J=a(r);J.style.left=g/m*100+"%",J.setAttribute("aria-valuemin",0),J.setAttribute("aria-valuemax",Math.round(m*W.seg)),J.setAttribute("aria-valuenow",Math.round(g*W.seg)),J.setAttribute("aria-valuetext",Gt(g*W.seg))}),
a("f-aqui").style.left=Math.max(Te,Oe)/m*100+"%";let x=!!B&&!B.mal;a("f-cuerpo").dataset.ocupada=String(x);let O=a("f-guarda");O.disabled=x,S(O,x?"Guardando…":B?"Intentar otra vez":"Guardar en la radio");let Z=a("f-dic\
e");Z.hidden=!B,B&&(S(Z,B.t),Z.dataset.tono=B.mal?"mal":""),a("f-prog").hidden=!x,x&&(a("f-prog").firstChild.style.transform=`scaleX(${B.n||0})`)}function ke(){if(!W)return;let o=a("f-pinta"),B=o.clientWidth,ue=o.clientHeight,
m=Math.min(window.devicePixelRatio||1,2),x=o.getContext("2d");o.width=B*m,o.height=ue*m,x.setTransform(m,0,0,m,0,0);let O=W.pico.length,Z=Math.max(1,Math.floor(B/4)),r=O/Z;for(let g=0;g<Z;g++){let J=0;for(let C=Math.floor(
g*r);C<Math.max(Math.floor(g*r)+1,Math.floor((g+1)*r))&&C<O;C++)W.pico[C]>J&&(J=W.pico[C]);let n=Math.max(2,Math.pow(Math.max(0,(Fn(J)+48)/48),1.3)*(ue-8)),h=(g+.5)*r;x.fillStyle=h>=Te&&h<=_e?"#ffb347":"rgba(251,238,214,\
.2)",x.fillRect(g*4+.5,(ue-n)/2,3,n)}}let s=()=>{W.p.corte=[Te,_e],Oe=Math.max(Te,Math.min(_e,Oe)),le(),ke()};function D(o,B){let ue=Math.max(1,Math.round(.4/W.seg));B=Math.round(Math.max(0,Math.min(W.pico.length,B))),o===
"f-de"?Te=Math.min(B,_e-ue):_e=Math.max(B,Te+ue),Te=Math.max(0,Te),Ne(),s()}["f-de","f-a"].forEach(o=>{let B=a(o);B.addEventListener("pointerdown",ue=>{if(!W||ue.button)return;ue.preventDefault(),B.focus({preventScroll:!0});
try{B.setPointerCapture(ue.pointerId)}catch{}let m=a("f-onda").getBoundingClientRect(),x=Z=>D(o,(Z.clientX-m.left)/m.width*W.pico.length),O=()=>{B.removeEventListener("pointermove",x)};B.addEventListener("pointermove",x),
B.addEventListener("pointerup",O,{once:!0}),B.addEventListener("pointercancel",O,{once:!0})}),B.addEventListener("keydown",ue=>{let m={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[ue.key];!W||!m||(ue.preventDefault(),
D(o,(o==="f-de"?Te:_e)+m/W.seg))})}),a("f-onda").addEventListener("click",o=>{if(!W||o.target.closest(".cb-tope"))return;let B=a("f-onda").getBoundingClientRect();Oe=Math.max(Te,Math.min(_e,(o.clientX-B.left)/B.width*W.pico.
length));let ue=!!Le;Ne(),le(),ue&&H()});async function H(){if(!W)return;if(Le){Ne(),le();return}let o=W;aa||(aa=await Se(o,o.tramos,{})),W===o&&((Oe<Te||Oe>=_e-2)&&(Oe=Te),Ze(aa,Oe*o.seg,_e*o.seg,ge(),B=>{W===o&&(Oe=B==
null?Te:B/o.seg,le())}),le())}a("f-oye").onclick=H,a("f-desde").onclick=()=>W&&D("f-de",Oe),a("f-hasta").onclick=()=>W&&D("f-a",Oe),a("f-silen").onchange=o=>{W.p.silencio=o.target.checked,Ne(),Y(),s(),o.target.checked&&(W.
p.corte=null)},a("f-pareja").onchange=o=>{W.p.pareja=o.target.checked,Ne(),le()},a("f-suena").onchange=o=>{W.p.suena=o.target.checked},a("f-mano").onchange=o=>{W.p.mano=o.target.checked},a("ficha").querySelectorAll("[dat\
a-tipo]").forEach(o=>{o.onclick=()=>{let B=a("f-nombre"),ue=ie(W.p);W.p.tipo=o.dataset.tipo,(!B.value.trim()||B.value===ue)&&(B.value=ie(W.p)),le()}}),a("f-nombre").oninput=o=>{W&&(W.p.titulo=o.target.value.trim())},a("f\
-x").onclick=()=>ae(),window.addEventListener("resize",()=>{W&&ke()}),a("f-guarda").onclick=()=>{W.p.titulo=a("f-nombre").value.trim()||ie(W.p),ye(W,Te,_e,ge())},a("f-baja").onclick=async()=>{let o=W,B=ge(),ue=Te,m=_e;W.
p.titulo=a("f-nombre").value.trim()||ie(W.p),S(a("f-baja"),"Preparando…");try{let x=await Q(o,ue,m,B),O=document.createElement("a");O.href=URL.createObjectURL(x),O.download=o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+
(o.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(O),O.click(),O.remove(),setTimeout(()=>URL.revokeObjectURL(O.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}S(a("f-baja"),"Descarg\
ar")};let w=(o,B)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),W&&W.p.id===o.id){let ue=z;ae(),await ue.borrar(o.
id)}else await z.borrar(o.id);await je(),B&&B()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>w(W.p),a("f-otra").onclick=()=>w(W.p,()=>{ca("grabar"),K()});async function ye(o,B,ue,m){let x=o.p;if(Ae.has(
x.id)&&!Ae.get(x.id).mal)return;let O={t:"Preparando el sonido…",n:0,mal:!1};Ae.set(x.id,O),z.pieza(x).catch(()=>{}),Ne();let Z="",r=(g,J)=>{O.t=g,O.n=J,W&&W.p.id===x.id&&le(),e.programas().pintar()};r(O.t,0);try{O.blob||
(O.blob=await Q(o,B,ue,m,C=>r("Preparando el sonido… "+Math.round(C*100)+" %",C*.3)));let g=e.programas(),J=(ue-B)*o.seg,n=await g.subir({blob:O.blob,tipo:x.tipo,titulo:x.titulo,artista:$e(x).artista,creada:x.creada,ext:x.
f,segundos:J,alir:(C,q)=>r(q||"Subiendo a la radio… "+Math.round(C*100)+" %",.3+C*.7)});e.guardada({creada:x.creada,id:n.id,s:J}),x.tipo==="jingle"&&(x.suena&&await g.entreCanciones(n,!0).catch(()=>{Z=" Falta ponerlo e\
ntre canciones: toca «Suena entre canciones»."}),x.mano&&e.mesa().ponerSep({id:n.id,t:x.titulo,a:"Tuyo",s:Math.round(J),k:""}));let h=W&&W.p.id===x.id;h&&ae(),await z.borrar(x.id),Ae.delete(x.id),await je(),g.guardado(
n,x,h&&!e.yo().aire,Z)}catch(g){O.mal=!0,r(g&&g.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo e\
stá sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),g&&g.cerrada&&e.programas().entrar()}}let Re=0;async function je(){let o=await z.
piezas(),B=Date.now(),ue=!1;for(let m of o)if(m.estado==="graba"&&!(u&&u.p.id===m.id)){if(B-m.late<2e4){clearTimeout(Re),Re=setTimeout(je,21e3);continue}m.estado="lista",m.cortada=ue=!0,await z.pieza(m).catch(()=>{})}return ue&&
e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),p=o.filter(m=>m.estado==="lista").sort((m,x)=>x.creada-m.creada),e.programas().pintar(),sa(),p}function ca(o){
v=o,document.getElementById("cb").dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(B=>B.setAttribute("aria-pressed",String(B.dataset.para===o))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-p\
ara]").forEach(o=>{o.onclick=()=>ca(o.dataset.para)});function sa(){let o=u,B=a("g-pausa");if(B.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.lista,!o)return;let ue=String(o.pausa);B.dataset.cerrado!==ue&&(B.dataset.cerrado=
ue,B.firstChild.innerHTML=o.pausa?i.punto:i.pausa),S(B.querySelector("b"),o.pausa?"Seguir":"Grabando"),S(B.querySelector("small"),o.pausa?"Llevas "+Gt(Math.floor(y())):"Toca para pausar"),B.disabled=o.pausa&&!o.lista,a("\
g-dev").hidden=!o.quitado.length;let m=a("g-oir");m.dataset.va!==String(!!Le)&&(m.dataset.va=String(!!Le),m.innerHTML=(Le?i.pausa:i.play)+(Le?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>la(),a("g-dev").onclick=oe,
a("pausa").querySelectorAll("[data-quita]").forEach(o=>{o.onclick=()=>Ce(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=u;if(!o||!o.lista)return;if(Le){Ne();return}let B=await se(o.p),ue=B.pico.length,m=Math.
max(0,ue-Math.round(8/B.seg)),x=await Se(B,Wn(B.tramos,m,ue),{});u===o&&o.pausa&&Ze(x,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&y()>Mr){let o=u;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo\
.",!0),P().then(()=>{u===o&&xe(o)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),z.pieza(Object.assign({},u.p)).catch(()=>{}))},1e3),je(),sa();let la=()=>u&&u.pausa?re():P();return{empezar:K,terminar:ee,
alternar:la,sale:Ge,vuelve:Be,corte:Ye,refrescar:je,dura:y,abrir:o=>{let B=p.find(ue=>ue.id===o);B&&ma(B)},borrar:w,para:()=>v,elegir:ca,graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[
...Ae.values()].some(o=>!o.mal),tecla:o=>o.key!=="Escape"||a("ficha").hidden?!1:(ae(),!0),piezas:()=>p.map(o=>({id:o.id,t:o.titulo||ie(o),creada:o.creada,s:(o.corte?o.corte[1]-o.corte[0]:Qt(o.tramos))*et(o.f,o.hz),cortada:!!o.
cortada,trabajo:Ae.get(o.id)||null})),pintar:sa,_:()=>({para:v,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:W&&{a:Te,b:_e,n:W.pico.length,gana:ge(),volumen:$n(W.fuerza,
W.seg,Te,_e)},piezas:p.length,sinDisco:z.sinDisco()})}}var ui=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var dn=40,Pt=48e3,Jn=24e3,mi={codec:"opus",sampleRate:Pt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:dn*1e3}},di=null,bi=()=>di||(di=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(mi),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Pt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),hi=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},vi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},un=256;function gi(e,a){let i=e/a;if(i===1)return v=>v;let E=Math.min(1,a/e)*.9,l=Math.ceil(10/E),z=new Float32Array(2*l*(un+1));for(let v=0;v<=un;v++)for(let d=0;d<2*l;d++){let p=d-
l+1-v/un,T=Math.PI*E*p;z[v*2*l+d]=Math.abs(p)<l?E*(T?Math.sin(T)/T:1)*(.5+.5*Math.cos(Math.PI*p/l)):0}let S=new Float32Array(l-1),u=l-1;return v=>{let d=new Float32Array(S.length+v.length);d.set(S),d.set(v,S.length);let p=new Float32Array(
Math.max(0,Math.ceil((d.length-l-u)/i)));for(let K=0;K<p.length;K++){let k=u+K*i,V=Math.floor(k),Ee=Math.round((k-V)*un)*2*l,pe=V-l+1,de=0;for(let G=0;G<2*l;G++)de+=d[pe+G]*z[Ee+G];p[K]=de}let T=u+p.length*i,b=Math.floor(
T)-l+1;return S=d.slice(b),u=T-b,p}}var yi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),qr=[-1,-1,-1,-1,2,4,6,8];function wi(e,a){let i=yi[e.i],E=(i>>3)+(a&4?i:0)+(a&2?i>>1:0)+(a&1?i>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-E:E))),e.i=Math.max(0,Math.min(88,e.i+qr[a&7]))}function zr(e,a){let i=new Uint8Array(3+Math.ceil(e.length/2));new DataView(i.buffer).setInt16(0,a.v,!0),i[2]=a.i;for(let E=0;E<e.length;E++){
let l=yi[a.i],z=Math.max(-32768,Math.min(32767,Math.round(e[E]*32767)))-a.v,S=0;z<0&&(S=8,z=-z),z>=l&&(S|=4,z-=l),z>=l>>1&&(S|=2,z-=l>>1),z>=l>>2&&(S|=1),wi(a,S),i[3+(E>>1)]|=E&1?S<<4:S}return i}function xr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},i=new Float32Array((e.length-3)*2);for(let E=0;E<i.length;E++){let l=e[3+(E>>1)];wi(a,E&1?l>>4:l&15),i[E]=a.v/32768}return i}var fi=null,pi=null,Ei=e=>(pi!==
e&&(pi=e,fi=e.audioWorklet.addModule(URL.createObjectURL(new Blob([ui],{type:"text/javascript"})))),fi);async function Si(e,a,i){await Ei(e);let E=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),l={v:0,i:0},z=!1,S=!1,u=null,v=!1,d=0,p=null,T=new Float32Array(0),b=()=>{p=gi(e.sampleRate,S&&!v?Pt:Jn),T=new Float32Array(0)};return E.port.onmessage=({data:K})=>{if(!z||!p)return;let k=S&&!v,V=(k?Pt:Jn)*dn/1e3,
Ee=p(K),pe=new Float32Array(T.length+Ee.length);pe.set(T),pe.set(Ee,T.length);let de=0;for(;de+V<=pe.length;de+=V){let G=pe.slice(de,de+V);if(!k){i({opus:!1,datos:zr(G,l)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:j=>{let N=new Uint8Array(j.byteLength);j.copyTo(N),z&&i({opus:!0,datos:N})},error:()=>{v=!0,b()}}),u.configure(mi));let te=new AudioData({format:"f32-planar",sampleRate:Pt,numberOfFrames:V,numberOfChannels:1,timestamp:d+=
dn*1e3,data:G});u.encode(te),te.close()}T=pe.slice(de)},a.connect(E),E.connect(e.destination),{pon(K,k){K===z&&k===S||(S=k,z=K,K&&b(),E.port.postMessage(K))},quita(){z=!1,E.port.onmessage=null;try{a.disconnect(E)}catch{}
E.disconnect(),u&&u.state!=="closed"&&u.close()}}}async function Ti(e,a){await Ei(e);let i=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),E={},l=null,z=0;i.connect(a);let S=(u,v)=>{let d=(E[v]||
(E[v]=gi(v,e.sampleRate)))(u);i.port.postMessage(d,[d.buffer])};return{llega(u){if(!u.opus)return S(xr(u.datos),Jn);typeof AudioDecoder=="function"&&((!l||l.state!=="configured")&&(l=new AudioDecoder({output:v=>{let d=new Float32Array(
v.numberOfFrames),p=v.sampleRate;v.copyTo(d,{planeIndex:0,format:"f32-planar"}),v.close(),S(d,p)},error:()=>{}}),l.configure({codec:"opus",sampleRate:Pt,numberOfChannels:1})),l.decode(new EncodedAudioChunk({type:"key",timestamp:z+=
dn*1e3,data:u.datos})))},quita(){i.disconnect(),l&&l.state!=="closed"&&l.close()}}}var Dr={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},_r=1500,Pr=12e3;function Rr(e,a){let i=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!i)return e;let E=i[1],
l=new RegExp("a=fmtp:"+E+" ([^\\r\\n]*)"),z=l.exec(e),S={};(z&&z[1]||"").split(";").forEach(v=>{let[d,p]=v.trim().split("=");d&&(S[d]=p)}),Object.assign(S,a);let u="a=fmtp:"+E+" "+Object.keys(S).map(v=>v+"="+S[v]).join("\
;");return z?e.replace(l,u):e.replace(new RegExp("(a=rtpmap:"+E+" [^\\r\\n]*)"),`$1\r
`+u)}var Or={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Ai(e){let a=new Map,i=null,E=null,l=!1,z=0,S=0,u=0,v=!0,d=0,p=!1,T=!1,b=null,K="",k=0,V=Array.from(crypto.getRandomValues(new Uint8Array(8)),s=>s.toString(
16).padStart(2,"0")).join(""),Ee=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",pe=s=>{E&&E.readyState===1&&E.send(JSON.stringify(s))},de=(s,D)=>pe({t:"r",a:s,r:D}),G=()=>[...a.values()].filter(s=>s.dentro);function te(s){
s&&i&&s.codigo===i.codigo&&E||(i=s,p=!1,j(),s&&N(),e.cambio())}function j(){clearTimeout(u);let s=E;if(E=null,l=!1,s){s.onclose=s.onmessage=null;try{s.close()}catch{}}}async function N(s){if(clearTimeout(u),!i||(d=await bi(),
!i||E))return;let D;try{D=new WebSocket(Ee())}catch{return y()}E=D,D.binaryType="arraybuffer",S=Date.now(),D.onopen=()=>pe({t:"hola",soy:"cabina",codigo:i.codigo,llave:i.llave,equipo:V,toma:!!s,dentro:G().map(H=>H.id)}),
D.onmessage=({data:H})=>{if(S=Date.now(),E!==D||H===".")return;if(typeof H!="string"){ma(new Uint8Array(H));return}let w;try{w=JSON.parse(H)}catch{return}P(w)},D.onclose=H=>{E===D&&(E=null,l=!1,!p&&i&&y(H.code===1012?250:
0),e.cambio())}}let y=s=>{clearTimeout(u),u=setTimeout(N,s||Math.min(15e3,500*Math.pow(1.8,z++)))};function P(s){if(s.t==="hola")l=!0,z=0,v=s.pagina,ee(!0),Ce="",G().forEach(D=>{D.dicho=""}),e.cambio();else if(s.t==="gen\
te")xe(s.gente);else if(s.t==="salio")Le(s.id,"se fue");else if(s.t==="pagina")v=s.si;else if(s.t==="r"){let D=a.get(s.de);D&&Ae(D,s.r||{})}else s.t==="no"&&(s.porque==="hay-otra"||s.porque==="otra"?(p=!0,s.porque==="otr\
a"&&[...a.keys()].forEach(D=>Le(D,""))):(i=null,e.vencida()),e.cambio())}let re=null,Ce="",oe=()=>G().length>0||e.yo().fase!=="lista";function ee(s){let D=oe();(s||D!==re)&&(re=D,pe({t:"ocupada",si:D}))}function xe(s){let D=new Set(
s.map(H=>H.id));s.forEach(H=>{let w=a.get(H.id),ye=!w;w||(w={id:H.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:H.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(H.id,w)),Object.assign(w,{n:H.n,nombre:H.nombre,aparato:H.aparato,r:H.r,ausente:0}),H.dentro&&!w.dentro?Be(w):ye&&e.llego(w)}),a.forEach(H=>{D.has(H.id)||(H.dentro?H.ausente||(H.ausente=Date.now()):a.delete(H.
id))}),e.cambio()}function Ge(s){let D=a.get(s);if(!(!D||D.dentro)){if(G().length>=4){e.lleno();return}pe({t:"deja",id:s}),Be(D),e.cambio()}}function Be(s){s.dentro=!0,s.sin=Date.now(),e.motor(),Ne(s),ee(),e.anota("invit\
ado",{id:s.id,n:s.nombre,si:!0}),!s.pc&&(W(s),Y())}function Ye(s){pe({t:"saca",id:s}),Le(s,"")}function Le(s,D){let H=a.get(s);if(H){if(a.delete(s),Q(H),H.dentro){e.anota("invitado",{id:H.id,n:H.nombre,si:!1}),e.anota("i\
nvitado-habla",{id:H.id,n:H.nombre,s:Math.round(H.hablo/1e3)}),H.dentro=!1,D&&e.seFue(H);let w=H.son;w&&(w.suave(w.vol,0,.05),setTimeout(()=>{[w.entra,w.grave,w.pareja,w.vol,w.puerta,w.fuera,w.mezcla,w.limite].forEach(ye=>{
try{ye.disconnect()}catch{}}),a.forEach(ye=>{if(ye.son)try{w.vol.disconnect(ye.son.mezcla)}catch{}}),na(H);try{e.nodos().maestro.disconnect(w.fuera)}catch{}try{e.nodos().intimo.disconnect(w.mezcla)}catch{}w.velo&&(w.velo.
srcObject=null)},300))}!G().length&&T&&e.solo(),ee(),Y(),e.cambio()}}function Ne(s){if(s.son)return;let D=e.nodos(),{ctx:H}=D,w=s.son={entra:D.G(1),grave:H.createBiquadFilter(),pareja:H.createDynamicsCompressor(),vol:D.G(
s.vol/100),puerta:D.G(0),fuera:D.G(1),mezcla:D.G(1),limite:D.limitador(),mide:H.createAnalyser(),porPagina:D.G(1),porDirecto:D.G(1),suave:(ye,Re,je=.03)=>ye.gain.setTargetAtTime(Re,H.currentTime,je)};w.grave.type="highpa\
ss",w.grave.frequency.value=80,w.pareja.threshold.value=-26,w.pareja.knee.value=14,w.pareja.ratio.value=3,w.pareja.attack.value=.005,w.pareja.release.value=.25,w.mide.fftSize=1024,w.porDirecto.connect(w.entra),w.porPagina.
connect(w.entra),w.entra.connect(w.grave),w.grave.connect(w.pareja),w.pareja.connect(w.vol),w.vol.connect(w.mide),w.vol.connect(w.puerta),w.puerta.connect(D.bus),w.vol.connect(D.casa),D.maestro.connect(w.fuera),w.fuera.connect(
w.mezcla),D.intimo.connect(w.mezcla),w.mezcla.connect(w.limite),a.forEach(ye=>{ye!==s&&ye.son&&ye.dentro&&(w.vol.connect(ye.son.mezcla),ye.son.vol.connect(w.mezcla))}),w.sale=H.createMediaStreamDestination(),w.limite.connect(
w.sale),Ze()}function Ze(){let s=e.nodos(),D=e.yo();s&&(G().forEach(H=>{let w=H.son;w&&(w.suave(w.puerta,H.aire&&!T?1:0,.015),w.suave(w.fuera,T?.3:1,.2))}),s.intimo.gain.setTargetAtTime(T||D.fase==="lista"&&D.mudo?1:0,s.
ctx.currentTime,.015),s.musica.gain.setTargetAtTime(T?.3:1,s.ctx.currentTime,.2))}function se(s){T!==s&&(T=s,Ze(),e.anota("privado",{si:s}),Y(),e.cambio())}function $e(s,D){let H=a.get(s);!H||H.aire===D||(H.aire=D,Ze(),e.
anota("invitado-mic",{id:s,n:H.nombre,si:D}),Y(),e.cambio())}function Se(s,D){let H=a.get(s);H&&(H.vol=D,H.son&&H.son.suave(H.son.vol,D/100))}function Q(s){let D=s.pc;if(s.pc=null,s.directo=!1,clearTimeout(s.reloj),D){D.
onconnectionstatechange=D.ontrack=D.onicecandidate=null;try{D.close()}catch{}}if(s.src){try{s.src.disconnect()}catch{}s.src=null}s.cuadros=null,ie(s)}function ie(s){let D=s.camara&&s.cuadros||null;s.imagen!==D&&(s.imagen=
D,e.cambio())}function W(s){if(Q(s),!s.dentro||!l)return;let D=s.intentos=s.intentos%9e3+1,H=s.son,w;try{w=new RTCPeerConnection(Dr)}catch{return}s.pc=w,s.intento=D,s.espera=[],s.lista=!1,s.naciste=Date.now(),w.onicecandidate=
je=>{je.candidate&&s.pc===w&&de(s.id,{k:"camino",n:D,c:je.candidate.toJSON()})},w.ontrack=({track:je})=>{let ca=new MediaStream([je]);if(je.kind==="audio"){if(H.velo||(H.velo=new Audio,H.velo.muted=!0),H.velo.srcObject=ca,
H.velo.play().catch(()=>{}),s.src)try{s.src.disconnect()}catch{}s.src=e.nodos().ctx.createMediaStreamSource(ca),s.src.connect(H.porDirecto)}else s.cuadros=ca,ie(s)},w.onconnectionstatechange=()=>{if(s.pc!==w)return;let je=w.
connectionState;je==="connected"?(clearTimeout(s.reloj),s.falla=0,Oe(s,!0)):je==="disconnected"?(Oe(s,!1),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===w&&w.connectionState!=="connected"&&W(s)},2500)):je==="failed"&&
(Oe(s,!1),Te(s))};let ye=w.addTransceiver(H.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[H.sale.stream]}),Re=w.addTransceiver("video",{direction:"sendrecv"});s.video=Re.sender,b&&Re.sender.replaceTrack(
b.getVideoTracks()[0]).catch(()=>{}),w.createOffer().then(je=>w.setLocalDescription(je)).then(()=>{s.pc===w&&de(s.id,{k:"oferta",n:D,sdp:Rr(w.localDescription.sdp,Or)})}).catch(()=>Te(s)),_e(ye.sender,128e3,"high"),_e(Re.
sender,45e4,"low"),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===w&&w.connectionState!=="connected"&&Te(s)},Pr)}function Te(s){clearTimeout(s.reloj),s.falla=(s.falla||0)+1,s.reloj=setTimeout(()=>{a.get(s.id)===s&&
s.dentro&&!s.directo&&W(s)},Math.min(6e4,1e3*Math.pow(2,s.falla)))}async function _e(s,D,H){try{let w=s.getParameters();(!w.encodings||!w.encodings.length)&&(w.encodings=[{}]),Object.assign(w.encodings[0],{maxBitrate:D,priority:H,
networkPriority:H}),await s.setParameters(w)}catch{}}function Oe(s,D){s.directo!==D&&(s.sin=Date.now()),s.directo=D;let H=s.son;H&&H.suave(H.porPagina,D?0:1,.04),aa(s),e.cambio()}function Ae(s,D){if(D.k==="respuesta"&&s.
pc&&D.n===s.intento&&s.pc.signalingState==="have-local-offer"){let H=s.pc;H.setRemoteDescription({type:"answer",sdp:String(D.sdp)}).then(()=>{s.lista=!0,s.espera.splice(0).forEach(w=>H.addIceCandidate(w).catch(()=>{}))}).
catch(()=>Te(s))}else if(D.k==="camino"&&s.pc&&D.n===s.intento)s.lista?s.pc.addIceCandidate(D.c).catch(()=>{}):s.espera.length<60&&s.espera.push(D.c);else if(D.k==="otra")s.dentro&&Date.now()-(s.naciste||0)>2e3&&W(s);else if(D.
k==="soy")s.mic=D.mic!==!1,s.mano=!!D.mano,s.camara=!!D.camara,ie(s),s.dicho="";else if(D.k==="mic")s.mic=!!D.si;else if(D.k==="mano")s.mano=!!D.si,s.mano&&e.mano(s);else if(D.k==="camara")s.camara=!!D.si,ie(s);else if(D.
k==="pantalla")s.pantalla=!!D.si;else return;e.cambio()}function aa(s){let D=s.dentro&&!s.directo&&Date.now()-s.sin>_r&&l&&v&&s.r>0&&d>0;s.porPagina=D,D&&!s.toma&&(s.toma=1,Si(e.nodos().ctx,s.son.limite,({opus:H,datos:w})=>{
E&&E.readyState===1&&E.bufferedAmount<12e3&&E.send(hi({opus:H,n:s.n,cuenta:s.cuenta=(s.cuenta||0)+1,datos:w}))}).then(H=>{s.toma=H,aa(s)},()=>{s.toma=null})),s.toma&&s.toma.pon&&s.toma.pon(!!D,d===2&&s.r===2)}function na(s){
s.toma&&s.toma.quita&&s.toma.quita(),s.suelta&&s.suelta.quita&&s.suelta.quita(),s.toma=s.suelta=null}function ma(s){let D=vi(s);if(!D)return;let H=null;a.forEach(w=>{w.n===D.n&&w.dentro&&(H=w)}),!(!H||!H.son)&&(H.trozos=
(H.trozos||0)+1,H.trozoEn=Date.now(),H.suelta?H.suelta.llega&&H.suelta.llega(D):(H.suelta=1,Ti(e.nodos().ctx,H.son.porPagina).then(w=>{H.suelta=w},()=>{H.suelta=null})))}function Y(){if(!l)return;let s=e.yo(),D=G(),H=s.fase===
"aire"||s.fase==="volviendo"?"aire":s.fase==="graba"?"graba":"lista";D.forEach(w=>{let ye={k:"estado",r:d,fase:H,pausa:!!s.pausa,pronto:s.pronto||"",corte:s.fase==="volviendo",privado:T&&H!=="lista",titulo:s.titulo,tu:w.
aire&&!T,yo:{nombre:s.habla||"",micro:!!s.flujo&&(!s.mudo||T||H==="lista"),camara:!!b},gente:D.filter(je=>je!==w).map(je=>({id:je.id,nombre:je.nombre,micro:je.mic&&je.aire}))},Re=JSON.stringify(ye);Re!==w.dicho&&(w.dicho=
Re,de(w.id,Object.assign(ye,{hace:s.hace})))})}let ge=new Float32Array(1024);function ae(){let s=Date.now(),D=!1;if(a.forEach(H=>{if(!H.dentro||!H.son)return;H.son.mide.getFloatTimeDomainData(ge);let w=0;for(let Re of ge)
w+=Re*Re;H.db=10*Math.log10(w/ge.length+1e-10),H.db>-40&&(s-H.habla<500&&(H.hablo+=Math.min(200,s-H.habla)),H.habla=s),s-H.habla<900&&H.aire&&!T&&(D=!0)}),s-k>220&&a.size){k=s;let H=e.yo(),w=G().filter(Re=>s-Re.habla<350).
map(Re=>Re.id);H.nivel>-40&&(!H.mudo||T||H.fase==="lista")&&w.push("yo");let ye=w.join();ye!==K&&(K=ye,G().forEach(Re=>de(Re.id,{k:"hablan",l:w.filter(je=>je!==Re.id)})),e.hablan(w))}return D}setInterval(()=>{if(E&&E.readyState===
1)if(Date.now()-S>24e3)try{E.close()}catch{}else Date.now()-S>9e3&&E.send(".");a.size&&(ee(),Y(),Ze(),a.forEach(s=>{s.dentro&&(aa(s),s.ausente&&!s.directo&&Date.now()-s.ausente>45e3?Le(s.id,"se cortó"):!s.pc&&!s.reloj&&
l&&W(s),s.directo&&s.pc&&Date.now()-(s.midio||0)>3e3&&(s.midio=Date.now(),le(s)))}))},500);function le(s){s.pc.getStats().then(D=>{let H=0,w=0;D.forEach(ye=>{if(ye.type==="candidate-pair"&&ye.nominated&&ye.currentRoundTripTime&&
(H=ye.currentRoundTripTime/2),ye.type==="inbound-rtp"&&ye.kind==="audio"&&ye.jitterBufferEmittedCount&&(w=ye.jitterBufferDelay/ye.jitterBufferEmittedCount),ye.type==="inbound-rtp"&&ye.kind==="audio"){let Re=ye.packetsLost||
0,je=(ye.packetsReceived||0)+Re;s.cuentas&&je>s.cuentas.t&&(s.pierde=(Re-s.cuentas.p)/(je-s.cuentas.t)),s.cuentas={p:Re,t:je}}}),s.ms=Math.round((H+w)*1e3)}).catch(()=>{})}async function ke(s){return s?(b=await navigator.
mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),b.getVideoTracks()[0].onended=()=>ke(!1)):(b&&b.getTracks().forEach(D=>D.stop()),b=null),G().forEach(
D=>{D.video&&D.video.replaceTrack(b?b.getVideoTracks()[0]:null).catch(()=>{})}),Y(),e.cambio(),!0}return{pon:te,deja:Ge,saca:Ye,aire:$e,volumen:Se,ponPrivado:se,ponCamara:ke,medir:ae,traer:()=>{p=!1,j(),N(!0),e.cambio()},
baja:s=>{let D=a.get(s);D&&(D.mano=!1,de(s,{k:"mano",si:!1}),e.cambio())},recado:(s,D)=>(s?[s]:G().map(H=>H.id)).forEach(H=>de(H,{k:"recado",x:D})),cambio:()=>{Ze(),Y(),ee()},cuentas:()=>{G().forEach(s=>{e.anota("invitad\
o-habla",{id:s.id,n:s.nombre,s:Math.round(s.hablo/1e3)}),s.hablo=0})},empieza:()=>{G().forEach(s=>{s.hablo=0,e.anota("invitado",{id:s.id,n:s.nombre,si:!0}),s.aire||e.anota("invitado-mic",{id:s.id,n:s.nombre,si:!1})}),T&&
e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:G,privado:()=>T,camara:()=>b,invitacion:()=>i,estado:()=>({puesta:l,otra:p,pagina:v,misabe:d}),_:()=>({puesta:l,otra:p,pagina:v,misabe:d,privado:T,equipo:V,gente:[
...a.values()].map(s=>({id:s.id,n:s.n,nombre:s.nombre,r:s.r,dentro:s.dentro,directo:s.directo,porPagina:!!s.porPagina,trozos:s.trozos||0,db:Math.round(s.db),ms:s.ms,aire:s.aire,mic:s.mic,mano:s.mano,imagen:!!s.imagen,estado:s.
pc&&s.pc.connectionState}))})}}var Nr=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Ir=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Br=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],fn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,Vr=fn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),Ur=fn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),Hr=fn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),Fr=fn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),Ci=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${Fr}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${Ur}<span>Que te vean</\
span></button></div>
      </section>`,ki=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${Vr}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,ji=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Li=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${Br.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Mi=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function qi(e){let{$:a,I:i,hoja:E,cerrarHoja:l,tapar:z,atras:S,motor:u}=e,v=(Q,ie)=>{Q.textContent!==ie&&(Q.textContent=ie)},d="",p=!1,
T=null,b=!1,K=new Set,k=Ai({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>y(!1),cambio:()=>Ye(),hablan:Q=>$e(Q),llego:Q=>{e.timbre(),!e.yo().flujo&&!k.dentro().length&&u(),Ye()},lleno:()=>e.contarle("Ya \
hay cuatro invitados. Saca a uno para que entre otro."),seFue:Q=>e.contarle(Q.nombre+" salió del programa.",!0),mano:Q=>{e.timbre(),e.contarle(Q.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus i\
nvitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),V=()=>e.correo("invitacion",{ver:!0},6e4).then(Q=>{Q&&Q.codigo&&k.pon(Q)},()=>{});async function Ee(Q){if(!p){p=!0,pe("Preparando tu enlace…");try{k.
pon(await e.correo("invitacion",Q?{cambiar:!0}:{},9e3)),p=!1,pe(),Q&&e.hizo("invito","Cambió el enlace de los invitados")}catch(ie){p=!1,pe(ie&&ie.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del\
 ministerio en «Mensajes».":ie&&ie.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",ie&&/sesion|no/.
test(ie.motivo)?"sesion":"red")}}}function pe(Q,ie){let W=k.invitacion(),Te=!!W&&!Q,_e=a("invita-e"),Oe=a("invita-c"),Ae=a("invita-o"),aa=a("invita-n"),na=a("invita-w");_e.dataset.tono=ie?"mal":Te?"bien":"";let ma=Q||(Te?
W.enlace.replace(/^https?:\/\//,""):"");if(_e.textContent!==ma&&(_e.textContent=ma,Te)){let le=ma.indexOf("/")+1;_e.textContent=ma.slice(0,le),_e.append(document.createElement("wbr"),ma.slice(le))}if(Oe.disabled=!Te&&!ie,
na.hidden=!Te,a("invita-b").dataset.uno=String(!Te),v(Oe,ie==="sesion"?"Ir a «Mensajes»":ie?"Intentar otra vez":"Copiar el enlace"),Oe.dataset.falla=ie||"",Ae.hidden=!Te||!navigator.share,aa.hidden=!Te,!Te)return;let Y="\
Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+W.enlace;na.href="https://wa.me/?text="+encodeURIComponent(Y),na.onclick=()=>e.hizo("invito","Mandó el enlace para \
un invitado"),Ae.onclick=()=>navigator.share({text:Y}).catch(()=>{});let ge=new Date(W.vence);aa.textContent="Sirve hasta el "+Nr[ge.getDay()]+" "+ge.getDate()+" de "+Ir[ge.getMonth()]+". ";let ae=document.createElement(
"button");ae.type="button",ae.className="cb-enlace",ae.textContent="Cambiar el enlace",ae.onclick=de,aa.append(ae)}let de=()=>E("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Lo\
s que están contigo se quedan.</p>",[["Dejarlo así",l],["Sí, cambiarlo",()=>{l(),Ee(!0)},"fuerte"]]);function G(){a("invita").hidden&&(a("invita").hidden=!1,z(!0),S.abrir(te),pe(),a("invita-x").focus({preventScroll:!0}),
k.invitacion()?k.invitacion().vence-Date.now()<864e5&&!k.dentro().length&&Ee(!0):Ee())}function te(){a("invita").hidden||(a("invita").hidden=!0,S.cerrar(te),z(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=
G,a("invita-x").onclick=te,a("invita-c").onclick=async()=>{let Q=a("invita-c"),ie=Q.dataset.falla;if(ie==="sesion"){te(),e.aMensajes();return}if(ie){Ee();return}let W=k.invitacion().enlace,Te=!0;try{await navigator.clipboard.
writeText(W)}catch{let Oe=document.createElement("textarea");Oe.value=W,Oe.style.cssText="position:fixed;opacity:0",a("invita").append(Oe),Oe.select();try{Te=document.execCommand("copy")}catch{Te=!1}Oe.remove()}v(Q,Te?"C\
opiado":"No se pudo copiar"),Te&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>v(Q,"Copiar el enlace"),1800)};let j=()=>k.gente().filter(Q=>!Q.dentro&&!K.has(Q.id));function N(Q){u();let ie=k.gente().
find(Te=>Te.id===Q);if(!ie)return;k.deja(Q);let W=e.yo();W.flujo?(e.ecoDe(),b?e.contarle(ie.nombre+" ya está contigo.",!0):(b=!0,e.contarle((W.fase==="aire"||W.fase==="graba"?ie.nombre+" ya está en el programa.":ie.nombre+
" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(ie.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let Q=j()[0];Q&&
N(Q.id)},a("llega-no").onclick=()=>{let Q=j()[0];Q&&(K.add(Q.id),Ye(),e.contarle(Q.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function y(Q){if(Q!==k.privado())if(Q)T=e.yo().mudo,k.ponPrivado(
!0),e.silenciar(!0);else{let ie=T;T=null,k.ponPrivado(!1),e.silenciar(!!ie)}}a("inv-priv").onclick=()=>y(!k.privado()),a("secreto-no").onclick=()=>y(!1),a("inv-cam").onclick=async()=>{let Q=a("inv-cam");Q.disabled=!0;try{
await k.ponCamara(!k.camara())}catch(ie){e.contarle(ie&&/NotAllowed|Security/.test(ie.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}Q.disabled=
!1,Ye()};function P(Q){d=Q,a("uno").hidden=!1,z(!0),S.abrir(re),ee(),a("uno-x").focus({preventScroll:!0})}function re(){a("uno").hidden||(d="",a("uno").hidden=!0,S.cerrar(re),z(!1))}let Ce=Q=>{let ie=e.yo(),W=ie.fase==="\
aire"||ie.fase==="volviendo"||ie.fase==="graba";return{va:W,graba:ie.fase==="graba",sale:W&&Q.aire&&!k.privado()}};function oe(Q){let ie=Ce(Q);return!Q.directo&&!Q.porPagina?"Conectando el sonido…":!Q.pantalla&&Q.aparato===
"telefono"?"Salió de la página un momento":Q.mic?Q.aire?k.privado()?"Solo lo oyes tú":ie.sale?ie.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":ie.va?"Cerrado: no sale":"Su micrófono está cerrado":"\
Tiene su micrófono cerrado"}function ee(){if(!d)return;let Q=k.gente().find(Ae=>Ae.id===d);if(!Q||!Q.dentro){re();return}v(a("uno-i"),xe(Q.nombre)),v(a("uno-t"),Q.nombre);let ie=Q.directo?Q.pierde>.06?"Su internet está \
fallando: puede oírse cortado.":Q.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La conexión va bien.":Q.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";v(a("uno-d"),oe(Q)+". "+
ie);let W=a("uno-v");document.activeElement!==W&&(W.value=Q.vol);let Te=a("uno-m"),_e=Q.aire?"Cerrar su micrófono":"Abrir su micrófono",Oe=Q.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Te.dataset.t!==_e){Te.dataset.
t=_e,Te.textContent=_e;let Ae=document.createElement("small");Ae.textContent=Oe,Te.append(Ae)}Te.setAttribute("aria-pressed",String(!Q.aire))}a("uno-x").onclick=re,a("uno-v").oninput=Q=>k.volumen(d,Number(Q.target.value)),
a("uno-m").onclick=()=>{let Q=k.gente().find(ie=>ie.id===d);Q&&k.aire(d,!Q.aire),ee()},a("uno-a").onclick=Q=>{let ie=Q.target.closest("button");if(!ie||ie.dataset.si)return;let W=ie.textContent;k.recado(d,W),ie.dataset.si=
"true",ie.textContent="Enviado",setTimeout(()=>{ie.textContent=W,delete ie.dataset.si},1600)},a("uno-s").onclick=()=>{let Q=d,ie=k.gente().find(W=>W.id===Q);ie&&(re(),E("¿Sacar del programa?","<p></p>",[["Dejarlo",l],["\
Sí, sacar",()=>{l(),k.saca(Q)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerrar la conversación a "+ie.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let xe=Q=>(Array.from((Q||"").trim())[0]||
"·").toUpperCase(),Ge=new Map,Be=0,Ye=()=>{if(Be)return;Be=1;let Q=()=>{Be&&(Be=0,Ne())};document.hidden||requestAnimationFrame(Q),setTimeout(Q,document.hidden?30:250)};function Le(Q){let ie=document.createElement("li");
ie.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la p\
alabra">${Hr}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[W,Te,_e,
Oe]=ie.children,[Ae,aa]=Oe.children;return W.onclick=()=>{Q.dentro&&P(Q.id)},Te.onclick=()=>k.baja(Q.id),_e.onclick=()=>k.aire(Q.id,!Q.aire),Ae.onclick=()=>N(Q.id),aa.onclick=()=>k.saca(Q.id),{li:ie,cuerpo:W,mano:Te,mic:_e,
espera:Oe,video:W.children[1],cara:W.children[0],b:W.querySelector("b"),s:W.querySelector("small")}}function Ne(){let Q=k.gente(),ie=e.yo(),W=ie.fase==="aire"||ie.fase==="volviendo"||ie.fase==="graba",Te=k.dentro(),_e=k.
estado(),Oe=k.privado();K.forEach(ae=>{Q.some(le=>le.id===ae)||K.delete(ae)}),a("inv").hidden=!Q.length,e.cb.dataset.invitados=String(Te.length);let Ae=a("inv-l");Ae.dataset.n=String(Q.length),Ge.forEach((ae,le)=>{Q.some(
ke=>ke.id===le)||(ae.li.remove(),Ge.delete(le))}),Q.sort((ae,le)=>le.dentro-ae.dentro||ae.n-le.n).forEach((ae,le)=>{let ke=Ge.get(ae.id);ke||(ke=Le(ae),Ge.set(ae.id,ke)),Ae.children[le]!==ke.li&&Ae.insertBefore(ke.li,Ae.
children[le]||null),v(ke.b,ae.nombre),v(ke.cara,xe(ae.nombre)),v(ke.s,ae.dentro?oe(ae):"Quiere entrar"),ke.li.dataset.dentro=String(ae.dentro),ke.li.dataset.sale=String(ae.dentro&&Ce(ae).sale),ke.li.dataset.mal=String(ae.
dentro&&(!ae.directo&&!ae.porPagina||ae.directo&&ae.pierde>.06)),ke.espera.hidden=ae.dentro,ke.mic.hidden=!ae.dentro,ke.mano.hidden=!ae.mano;let s=String(ae.aire);ke.mic.dataset.si!==s&&(ke.mic.dataset.si=s,ke.mic.innerHTML=
ae.aire?i.mic:i.micno),ke.mic.setAttribute("aria-label",(ae.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+ae.nombre),ke.cuerpo.setAttribute("aria-label",ae.nombre+". "+ke.s.textContent),ke.cuerpo.disabled=!ae.
dentro;let D=ae.dentro&&ae.imagen;ke.li.dataset.video=String(!!D),ke.video.hidden=!D,ke.cara.hidden=!!D,ke.video.srcObject!==(D||null)&&(ke.video.srcObject=D||null,D&&ke.video.play().catch(()=>{}))});let aa=a("inv-priv");
aa.hidden=!W||!Te.length||Oe,a("inv-cam").hidden=!Te.length,a("inv-cam").setAttribute("aria-pressed",String(!!k.camara())),v(a("inv-cam").querySelector("span"),k.camara()?"Apagar tu cámara":"Que te vean");let na=j(),ma=a(
"llega");ma.hidden=!na.length||_e.otra,na.length&&v(ma.firstChild,na.length>1?na[0].nombre+" y "+(na.length-1)+" más quieren entrar":na[0].nombre+" quiere entrar"),a("secreto").hidden=!Oe,Oe&&v(a("secreto").firstChild,ie.
fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes: los oyentes no los oyen");let Y=a("a-inv-t"),ge=k.invitacion();v(Y,_e.otra?"Te esperan en tu otra Cabina abierta":Te.length?"Está contigo\
 "+Mi(Te.map(ae=>ae.nombre)):ge?"Tu enlace está listo. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),ee(),e.pintar(),_e.otra&&!Ze&&a("invita").hidden&&se()}let Ze=!1;function se(){Ze=!0,!(e.yo().
fase!=="lista"||!document.hasFocus())&&E("Tus invitados están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",l],["Traerlos aquí",
()=>{l(),Ze=!1,k.traer()},"fuerte"]])}let $e=Q=>{Ge.forEach((W,Te)=>W.li.toggleAttribute("data-habla",Q.includes(Te)));let ie=k.dentro().filter(W=>Q.includes(W.id)).map(W=>W.nombre);e.hablan(ie)},Se=Q=>Q.key!=="Escape"?!1:
a("uno").hidden?a("invita").hidden?!1:(te(),!0):(re(),!0);return["uno","invita"].forEach(Q=>a(Q).addEventListener("click",ie=>{ie.target===a(Q)&&(Q==="uno"?re:te)()})),Ye(),{mira:V,medir:k.medir,cambio:()=>{k.cambio(),Ye()},
empieza:()=>{K.clear(),k.empieza()},cuentas:k.cuentas,privado:k.privado,secreto:y,tecla:Se,dentro:k.dentro,esperan:j,acompanan:()=>!k.privado()&&k.dentro().some(Q=>Q.aire&&Date.now()-Q.habla<6e3),nombres:()=>Mi(k.dentro().
filter(Q=>Q.aire).map(Q=>Q.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:G,juntos:k,_:()=>Object.assign(k._(),{invitacion:!!k.invitacion(),esperan:j().length})}}var Yn={hechos:4e3,oyentes:2e3,minutos:720},zi=7*864e5;function $r(){let e={programas:new Map,hechos:new Map},a=null,i=()=>a||(a=new Promise((l,z)=>{let S=indexedDB.open("af-diario",1);S.onerror=()=>z(S.error),S.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>S.result.createObjectStore(u,{keyPath:"clave"}))},S.onsuccess=()=>{let u=S.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},l(u)}}).catch(l=>{throw a=null,l})),
E=async(l,z,S)=>{let u=await i();return new Promise((v,d)=>{let p=u.transaction([l],z),T=S(p.objectStore(l));p.oncomplete=()=>v(T&&T.result),p.onabort=p.onerror=()=>d(p.error)})};return{pon:(l,z)=>E(l,"readwrite",S=>S.put(
z)).catch(()=>{e[l].set(z.clave,z)}),quita:(l,z)=>(e[l].delete(z),E(l,"readwrite",S=>S.delete(z)).catch(()=>{})),todos:async l=>{let z=[];try{z=await E(l,"readonly",S=>S.getAll())}catch{}return z.concat([...e[l].values()])}}}
var xi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),Ya=e=>String(e||"").slice(0,160);function Di(e){let a=$r(),i=null,E=null,l=0,z=0,S=0,u=0,v="",d=!1,p=null,T=()=>Date.
now()-i.empezo;function b(y,P){!i||i.hechos.length>=Yn.hechos||i.hechos.push(P?[T(),y,P]:[T(),y])}let K=y=>({clave:y.clave,tipo:y.tipo,titulo:y.titulo,habla:y.habla,empezo:y.empezo,termino:y.termino,hechos:y.hechos,oyentes:y.
oyentes,minutos:Array.from(y.minutos,P=>(P||[0,0,0]).map(re=>Math.min(60,Math.round(re)))),aparato:y.aparato,grabacion:y.grabacion}),k=()=>{i&&(z=Date.now(),i.late=z,a.pon("programas",i))};async function V(y){S=Date.now();
try{return await e.correo("programa",K(y)),y.enviado=y.termino?y.termino:0,y.falla=0,!0}catch(P){return P&&P.motivo==="no"&&(y.falla=(y.falla||0)+1),!1}}function Ee(y,P){i={clave:xi(),tipo:P,titulo:Ya(y.titulo),habla:Ya(
y.habla),empezo:y.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},E={mic:!0,cancion:"",fondo:"",efecto:"",titulo:i.titulo+
"|"+i.habla,caida:0,fuera:0,pausa:!1},v="",l=Date.now(),u=S=0,b("sale"),e.empieza(),k()}function pe(){let y=i;if(e.cuentas(),de(Object.assign(e.mira(),{cancion:null,fondo:null,fase:y.tipo==="vivo"?"aire":"graba",pausa:!1})),
b("termina",v?{porque:Ya(v)}:null),y.termino=Date.now(),i=null,y.late=y.termino,y.termino-y.empezo<3e3){a.quita("programas",y.clave);return}a.pon("programas",y),p={clave:y.clave,ida:V(y).then(P=>(a.pon("programas",y),P))}}
function de(y){let P=E,re=Date.now(),Ce=y.flujo&&!y.mudo;Ce!==P.mic&&(P.mic=Ce,b("mic",{si:Ce}));let oe=y.cancion,ee=oe?(oe.id||"")+"|"+oe.t:"";if(ee!==P.cancion&&(P.cancion&&!ee&&b("cancion-fin"),P.cancion=ee,oe)){let Be={
t:Ya(oe.t)};oe.a&&(Be.a=Ya(oe.a)),oe.id&&!oe.f&&(Be.id=String(oe.id).slice(0,40)),oe.s&&(Be.s=Math.round(oe.s)),b("cancion",Be)}let xe=y.fondo?y.fondo.n:"";xe!==P.fondo&&(P.fondo=xe,xe?b("fondo",{t:Ya(xe)}):b("fondo-fin")),
y.efecto!==P.efecto&&(P.efecto=y.efecto,b("voz",y.efecto?{t:Ya(y.efecto)}:{}));let Ge=Ya(y.titulo)+"|"+Ya(y.habla);if(Ge!==P.titulo&&(P.titulo=Ge,i.titulo=Ya(y.titulo),i.habla=Ya(y.habla),b("titulo",{t:i.titulo,h:i.habla})),
y.fase==="volviendo"&&!P.caida)P.caida=re,P.cedio=y.cedida,b(y.cedida?"cede":"corte");else if(y.fase==="aire"&&P.caida){let Be=Math.round((re-P.caida)/1e3);P.caida=0,P.cedio?b("retoma"):b("vuelve",{s:Be})}y.fuera&&!P.fuera?
(P.fuera=re,b("fuera")):!y.fuera&&P.fuera&&(b("dentro",{s:Math.round((re-P.fuera)/1e3)}),P.fuera=0),y.pausa!==P.pausa&&(P.pausa=y.pausa,b(y.pausa?"pausa":"sigue"))}function G(){let y=Date.now(),P=e.mira(),re=P.fase==="ai\
re"||P.fase==="volviendo";if(!i)if(P.fase==="aire"||P.fase==="graba")Ee(P,P.fase==="graba"?"grabado":"vivo");else return;if(i.tipo==="vivo"?!re:P.fase!=="graba"){pe();return}de(P);let Ce=Math.min(3e3,y-l)/1e3,oe=Math.floor(
T()/6e4);if(l=y,oe>=0&&oe<Yn.minutos&&!P.pausa&&P.fase!=="volviendo"){let xe=i.minutos[oe]||(i.minutos[oe]=[0,0,0]);P.habla1&&(xe[0]+=Ce),P.suena&&(xe[1]+=Ce),P.ellos&&(xe[2]+=Ce)}let ee=i.oyentes[i.oyentes.length-1];i.tipo===
"vivo"&&P.oyentes!=null&&y-u>(ee&&ee[1]!==P.oyentes?3e3:3e4)&&i.oyentes.length<Yn.oyentes&&(u=y,i.oyentes.push([T(),P.oyentes])),y-z>5e3&&k(),y-S>(S?6e4:4e3)&&T()>4e3&&V(i)}let te=0;function j(y,P,re){a.pon("hechos",{clave:xi(),
cuando:Date.now(),que:y,texto:Ya(P),datos:re||{}}),clearTimeout(te),te=setTimeout(N,2500)}async function N(){if(!d){d=!0;try{let y=await a.todos("hechos");for(let P=0;P<y.length;P+=100){let re=y.slice(P,P+100);try{await e.
correo("hechos",{hechos:re})}catch(Ce){if(!Ce||Ce.motivo!=="no"||Date.now()-re[0].cuando<zi)break}for(let Ce of re)await a.quita("hechos",Ce.clave)}for(let P of await a.todos("programas")){if(i&&P.clave===i.clave)continue;
if(!P.termino){if(Date.now()-P.late<12e4)continue;if(P.termino=P.late,P.hechos.push([P.termino-P.empezo,"termina",{porque:"Se cerró la página"}]),P.termino-P.empezo<3e3){await a.quita("programas",P.clave);continue}await a.
pon("programas",P)}if(P.enviado){Date.now()-P.termino>zi&&await a.quita("programas",P.clave);continue}if(P.falla>4)continue;let re=await V(P);if(await a.pon("programas",P),!re)break}}finally{d=!1}}}return setTimeout(N,15e3),
setInterval(N,5*6e4),window.addEventListener("online",()=>setTimeout(N,4e3)),window.addEventListener("pagehide",k),{tic:G,anota:b,hizo:j,async reporte(){G();let y=p;return y&&await Promise.race([y.ida,new Promise(P=>setTimeout(
P,7e3))])?y.clave:""},porque:y=>{v=y},clave:()=>i?i.clave:"",async guardada({creada:y,id:P,s:re}){let Ce=(await a.todos("programas")).filter(oe=>oe.tipo==="grabado"&&Math.abs(oe.empezo-y)<2e4).sort((oe,ee)=>Math.abs(oe.empezo-
y)-Math.abs(ee.empezo-y))[0];Ce&&(Ce.grabacion={id:P,s:Math.round(re)},await V(Ce),await a.pon("programas",Ce))},_:()=>({programa:i&&K(i),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:N})}}var Gr="11_Musica_subida",Qr=15,Wr=["lun","mar","mié","jue","vie","sáb","dom"],Jr=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Xn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,pn={salta:Xn('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:Xn('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:Xn('<path d="M9 5l7 7\
-7 7"/>')},Pi=e=>`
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
    </section>`,Ri=e=>`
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
  </div></div>`,_i=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Zn=e=>new Promise(a=>setTimeout(a,e)),ft=e=>e===1?"1 canción":e+" canciones",Yr=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let i=Math.floor(Math.random()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e};function Oi(e){let{$:a,I:i,hoja:E,cerrarHoja:l,tapar:z,atras:S,pide:u,limpiarTitulo:v}=e,d=(c,L)=>{c.textContent!==L&&(c.textContent=L)},p=(c,L,F)=>{
let ne=document.createElement(c);return L&&(ne.className=L),F!=null&&(ne.textContent=F),c==="button"&&(ne.type="button"),ne},T=(c,L,F)=>{let ne=p("button",F||"cb-suave",c);return ne.onclick=L,ne},b="nada",K=[],k=[],V=null,
Ee=!1,pe=0,de=null,G=0,te=0,j=!1,N=c=>{let L=v(c&&(c.title||c.text)||""),F=v(c&&c.artist||"");return{t:L||F||"Sin nombre",a:L?F:""}},y=c=>Object.assign(N(c.song),{id:(/queue\/(\d+)/.exec(c.links&&c.links.self||"")||[])[1],
va:!!c.sent_to_autodj,s:Number(c.duration)||0,en:Number(c.played_at)||0,de:c.playlist||"",pedida:!!c.is_request}),P=c=>String(c.description||"").startsWith(St),re=()=>k.filter(c=>!P(c)&&c.source!=="remote_url");async function Ce(c){
if(b==="cargando")return;let L=b;b!=="lista"&&(b="cargando",ra());try{let[F,ne,ve]=await Promise.all([u("queue"),c||!k.length?u("playlists"):null,u("status").catch(()=>null)]);K=Ha(F).map(y),ne&&(k=Ha(ne)),Ee=!!ve&&ve.backendRunning===
!1,b="lista",te=Date.now()}catch(F){b=F.cerrada?"cerrada":L==="lista"?"lista":"error"}ra()}async function oe(c){return V&&!c||(V=Ha(await u("files")).filter(L=>L.id&&L.path).map(L=>{let F=N(L);return{id:L.id,path:L.path,
t:F.t,a:F.a,s:Number(L.length)||0,l:(L.playlists||[]).map(ne=>ne.id),deCarpeta:(L.playlists||[]).filter(ne=>ne.folder).map(ne=>ne.id),q:_i([L.title,L.artist,L.album].join(" "))}}).sort((L,F)=>L.t.localeCompare(F.t,"es"))),
V}let ee=(c,L)=>(ke()&&!m?D:m?J:Be)(c,L);async function xe(c){if(j)return!1;j=!0;let L=!1;ra();try{let F=await c();L=!0,F&&ee(F)}catch(F){F.cerrada?(e.entrar(),ee("Entra al panel de la radio y vuelve a intentar.",!0)):ee(
F.mia?F.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return j=!1,await Ce(!0),setTimeout(()=>{we()||Ce()},9e3),L}let Ge=c=>Object.assign(new Error(c),
{mia:!0});function Be(c,L){if(window.innerWidth<900||!e.seVe()){e.contarle(c,!L);return}de={t:c,mal:L},clearTimeout(G),G=setTimeout(()=>{de=null,ra()},12e3),ra()}let Ye=async c=>{let L=await u("files/batch",{method:"PUT",
json:c});if(L&&L.success===!1)throw new Error((L.errors||[]).join(" "));return L},Le=()=>{let c=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":c&&c.live&&c.live.is_live?c.live.streamer_name||"otra per\
sona":""},Ne=()=>{let c=e.np();return c&&c.now_playing?Object.assign(N(c.now_playing.song),{de:c.now_playing.playlist||"",en:c.now_playing.played_at||0,s:c.now_playing.duration||0}):null},Ze=()=>{let c=K.find(F=>F.va),L=Ne();
return c?"«"+c.t+"»":L&&!Le()?"«"+L.t+"»":""};function se(c){return xe(async()=>{let L=Le();return await Ye({do:"queue",files:[c.path]}),e.hizo("cola","Puso «"+c.t+"» para que siguiera en la radio",{t:c.t}),L==="yo"?
"«"+c.t+"» suena cuando termines tu programa.":L?"«"+c.t+"» suena cuando termine el programa en vivo.":"«"+c.t+"» suena después de "+(Ze()||"la que está sonando")+"."})}function $e(c){let L=Ne();E("¿Ponerla ya?",
"<p></p>",[["No",l],["Sí, ponerla ya",()=>{l(),xe(async()=>(await Ye({do:"immediate",files:[c.path]}),e.hizo("puso","Puso «"+c.t+"» en la radio al momento",{t:c.t}),"«"+c.t+"» entra en unos segundos."))},"fuerte"]]),
a("hoja-c").firstChild.textContent=(L?"Se corta «"+L.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+c.t+"»."}function Se(){let c=Ne();E("¿Saltar esta canción?","<p></p>",
[["Dejarla",l],["Sí, saltarla",()=>{l(),xe(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",c?"Saltó «"+c.t+"»":"Saltó la canción que sonaba",c?{t:c.t}:{}),"Listo: en unos segundos empieza la que si\
gue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(c?" «"+c.t+"»":"")+" para todos los oyentes y empieza "+(K[0]?"«"+K[0].t+"».":"la que sigue.")}let Q=c=>xe(async()=>(await u("queue/"+c.id,{method:"\
DELETE"}),e.hizo("quito","Quitó «"+c.t+"» de lo que venía en la radio",{t:c.t}),"«"+c.t+"» ya no viene.")),ie=(c,L)=>xe(async()=>{let F=(await oe()).filter(qe=>qe.l.includes(c.id));if(!F.length)throw Ge("Esa lista \
todavía no tiene canciones.");let ne=c.order==="sequential"?F.slice().sort((qe,ce)=>qe.path.localeCompare(ce.path)):Yr(F),ve=[],Ve=0;if(c.order==="sequential"){let qe=Ha(await u("playlist/"+c.id+"/queue").catch(()=>[])).
map(ce=>F.find(Ke=>Ke.id===(ce.id||ce.media&&ce.media.id))).filter(Boolean);qe.length&&(ne=qe)}for(let qe of ne){if(ve.length>=Qr||Ve>=L*60)break;ve.length&&Ve+qe.s>L*60+420||(ve.push(qe),Ve+=qe.s)}await Ye({do:"queue",files:ve.
map(qe=>qe.path).reverse()}),e.hizo("cola","Puso «"+c.name+"» por "+wt(Ve)+" en la radio",{lista:c.name,n:ve.length});let De=Le();return"«"+c.name+"» suena "+wt(Ve)+" ("+ft(ve.length)+"), "+(De?"cuando termine el pro\
grama en vivo.":"después de "+(Ze()||"la que está sonando")+".")}),W=c=>Dt(c%100===59?(c+41)%2400:c),Te=c=>xt(Math.floor(c/60)%24,c%60),_e=c=>{let L=(c.days||[]).map(Number).sort(),F=L.join("");return(!L.length||L.length===
7?"todos los días":F==="12345"?"de lunes a viernes":F==="67"?"sábados y domingos":Qa(L.map(ne=>(L.length>2?Wr:Ka)[ne-1])))+", "+Dt(c.start_time)+" a "+W(c.end_time)},Oe=c=>{let L=c.schedule_items||[],F={once_per_x_songs:"\
cada "+ft(c.play_per_songs||0),once_per_x_minutes:"cada "+c.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[c.type];return[F,L.length?_e(L[0])+(L.length>1?" y "+(L.length-1)+" más":""):F?"":"todo el día"].
filter(Boolean).join(" · ")};function Ae(c,L){let F=c.filter(De=>De.is_enabled&&!De.is_jingle&&Number(De.num_songs)&&/^(default|once_per_hour)$/.test(De.type||"default")),ne=[];if(F.some(De=>(De.type||"default")==="defa\
ult"&&!(De.schedule_items||[]).length))return[];F.forEach(De=>(De.schedule_items||[]).forEach(qe=>{let ce=dt(qe.start_time),Ke=dt(qe.end_time);ht(qe,L)&&ne.push(Ke>ce?[ce,Ke+1]:[ce,1440]),Ke<=ce&&ht(qe,L-1)&&ne.push([0,Ke+
1])}));let ve=[],Ve=0;return ne.sort((De,qe)=>De[0]-qe[0]).forEach(([De,qe])=>{De-Ve>3&&ve.push([Ve,De]),Ve=Math.max(Ve,qe)}),1440-Ve>3&&ve.push([Ve,1440]),ve}let aa=c=>c.some(([L,F])=>F-L>1435)?"en todo el día":Qa(c.slice(
0,4).map(([L,F])=>"de "+Te(L)+" a "+Te(F)));function na(c,L,F){let ne=bt(Ia(e.zona()).d),ve=k.filter(De=>De!==c||L).map(De=>De===c?{...c,...L}:De),Ve=[];for(let De=0;De<8&&!Ve.length;De++){let qe=Ae(k,ne+De);Ve=Ae(ve,ne+
De).filter(([ce,Ke])=>!qe.some(([ya,Ue])=>ya<=ce&&Ue>=Ke))}return Ve.length?new Promise(De=>{E("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{l(),De(F())}],["Dejarla como está",()=>{l(),De(!1)},"fu\
erte"]]),a("hoja-c").firstChild.textContent=Ga("Con ese cambio no suena nada "+aa(Ve))}):F()}let ma=(c,L)=>{let F=()=>xe(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{is_enabled:L}}),e.hizo("lista",(L?"Encendió":
"Apagó")+" la lista «"+c.name+"»",{lista:c.name,si:L}),L?"«"+c.name+"» ya entra en la radio.":"«"+c.name+"» ya no suena."));if(L&&!Number(c.num_songs)){ee("Primero agrégale canciones.",!0);return}L?F():na(c,{is_enabled:!1},
F)},Y=c=>{let L=p("button","cb-emi-sw");return L.setAttribute("role","switch"),L.setAttribute("aria-checked",String(!!c.is_enabled)),L.setAttribute("aria-label","«"+c.name+"» encendida"),L.append(p("i")),L.disabled=j,L.
onclick=()=>ma(c,!c.is_enabled),L},ge=0,ae=null,le=60,ke=()=>!a("el").hidden,s=()=>k.find(c=>c.id===ge);function D(c,L){let F=a("el-dice");d(F,c),F.dataset.tono=L?"mal":"bien"}function H(c){ge=c,ae=null,le=60,D(""),a("el").
hidden=!1,z(!0),S.abrir(w),a("el-c").scrollTop=0,je(),a("el-x").focus({preventScroll:!0}),oe().then(je,()=>{})}function w(){a("el").hidden||(a("el").hidden=!0,ge=0,$(),z(!1),S.cerrar(w),ra())}let ye=(c,L,F)=>na(c,{schedule_items:L},
()=>xe(async()=>{let ne={schedule_items:L.map(Ve=>({...Ve,start_date:Ve.start_date||null,end_date:Ve.end_date||null,days:(Ve.days||[]).map(Number)}))};if(L.length||(ne.backend_options=(c.backend_options||[]).filter(Ve=>Ve!==
"interrupt")),await u("playlist/"+c.id,{method:"PUT",json:ne}),((await u("playlist/"+c.id)).schedule_items||[]).length!==L.length)throw Ge("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+c.name+"»: "+(L.length?Qa(L.map(_e)):"todo el día"),{lista:c.name}),F}));async function Re(c,L,F){let ne=new Map;L.filter(ve=>!ve.deCarpeta.includes(c.id)).forEach(ve=>{let Ve=ve.l.filter(qe=>qe!==
c.id&&!ve.deCarpeta.includes(qe)).concat(F?[c.id]:[]),De=Ve.sort().join();ne.has(De)||ne.set(De,{q:Ve,f:[]}),ne.get(De).f.push(ve)});for(let{q:ve,f:Ve}of ne.values())await Ye({do:"playlist",files:Ve.map(De=>De.path),playlists:ve}),
Ve.forEach(De=>{De.l=ve.concat(De.deCarpeta.filter(qe=>!ve.includes(qe)))})}function je(){let c=s();if(!c||a("el").hidden){!c&&ke()&&w();return}let L=a("el-c"),F=L.scrollTop,ne=c.schedule_items||[];d(a("el-t"),c.name),L.
textContent="";let ve=p("p","cb-el-a");ve.append(p("span","",c.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),Y(c)),L.append(ve);let Ve=p("div","cb-el-s");Ve.append(p("h3","","Ponerla ahora por un rato"));
let De=p("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([be,Pe])=>{let ze=T(Pe,()=>ie(c,be));ze.disabled=j||!Number(c.num_songs),De.append(ze)}),Ve.append(De),c.is_jingle||L.append(Ve);let qe=p("div","cb-el\
-s");if(qe.append(p("h3","","Cuándo suena")),c.type!=="default")qe.append(p("p","cb-nota",Ga("Suena "+Oe(c))));else{let be=p("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ne.length?E("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",l],["Sí",()=>{l(),ae=null,ye(c,[],"Ahora suena todo el día.")},"fuerte"]]):(ae=null,je())},!ne.length&&!ae],["A ciertas horas",()=>{ne.length||(ae=ae||
ca(),je())},!!ne.length||!!ae]].forEach(([Pe,ze,Je])=>{let ua=T(Pe,ze,"");ua.setAttribute("aria-pressed",String(Je)),be.append(ua)}),qe.append(be),ne.length){let Pe=p("ul","cb-el-h");ne.forEach((ze,Je)=>{let ua=p("li"),ba=p(
"button","cb-redondo");ba.innerHTML=i.quitar,ba.setAttribute("aria-label","Quitar "+_e(ze)),ba.disabled=j,ba.onclick=()=>{ne.length===1?E("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes a\
pagarla.</p>",[["Dejarla",l],["Que suene todo el día",()=>{l(),ye(c,[],"Ahora suena todo el día.")}]]):ye(c,ne.filter((Oa,za)=>za!==Je),"Listo: ya no suena a esa hora.")};let Ca=_e(ze);ua.append(p("span","",Ca.charAt(0).
toUpperCase()+Ca.slice(1)),ba),Pe.append(ua)}),qe.append(Pe)}ae?qe.append(sa(c,ne)):ne.length&&qe.append(T("Agregar otras horas",()=>{ae=ca(),je()}))}L.append(qe);let ce=V?V.filter(be=>be.l.includes(c.id)):null,Ke=p("div",
"cb-el-s");Ke.append(p("h3","","Canciones"+(ce?" ("+ce.length+")":"")));let ya=p("div","cb-dos"),Ue=T("",()=>n(c)),ea=T("",()=>Me(c.id));Ue.innerHTML=i.mas+"Agregar",ea.innerHTML=pn.sube+"Subir de mi equipo",ya.append(Ue,
ea),Ke.append(ya);let ta=p("ul","cb-el-m");ce?ce.length?ce.slice(0,le).forEach(be=>{let Pe=p("button","cb-redondo");Pe.innerHTML=i.quitar,Pe.setAttribute("aria-label","Quitar «"+be.t+"» de la lista"),Pe.disabled=j||be.
deCarpeta.includes(c.id),Pe.onclick=()=>xe(async()=>(await Re(c,[be],!1),e.hizo("quito","Quitó «"+be.t+"» de la lista «"+c.name+"»",{t:be.t,lista:c.name}),"«"+be.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),ta.append(C(be,Pe))}):ta.append(p("li","cb-vacio","Todavía no tiene canciones.")):ta.append(p("li","cb-vacio","Trayendo sus canciones…")),Ke.append(ta),ce&&ce.length>le&&Ke.append(T("Ver más",()=>{le+=100,je()})),
L.append(Ke);let f=p("p","cb-el-f"),M=T("Cambiar el nombre",()=>o(c),"cb-enlace"),X=T("Borrar la lista",()=>ue(c),"cb-enlace");f.append(M,X),L.append(f),L.scrollTop=F}let ca=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function sa(c,L){let F=p("div","cb-el-n"),ne=p("div","cb-dias");ne.setAttribute("role","group"),ne.setAttribute("aria-label","Qué días"),Ka.forEach((ea,ta)=>{let f=T(ea.slice(0,2).replace(/^./,M=>M.toUpperCase()),()=>{
ae.d=ae.d.includes(ta+1)?ae.d.filter(M=>M!==ta+1):ae.d.concat([ta+1]),f.setAttribute("aria-pressed",String(ae.d.includes(ta+1))),Ue()},"");f.setAttribute("aria-pressed",String(ae.d.includes(ta+1))),f.setAttribute("aria-l\
abel",ea),ne.append(f)});let ve=p("div","cb-dos"),Ve=(ea,ta)=>{let f=p("label","",ea),M=p("input");return M.type="time",M.value=ae[ta],M.oninput=M.onchange=()=>{ae[ta]=M.value,Ue()},f.append(M),f};ve.append(Ve("Empieza",
"de"),Ve("Termina","a"));let De=ea=>{let[ta,f]=String(ea||"").split(":").map(Number);return isNaN(ta)||isNaN(f)?null:ta*100+f},qe=()=>({start_time:De(ae.de),end_time:De(ae.a),start_date:null,end_date:null,days:ae.d.length===
7?[]:ae.d.slice().sort()}),ce=p("p","cb-frase"),Ke=p("div","cb-dos"),ya=T("Guardar",()=>{let ea=qe();ye(c,L.concat([ea]),Ga("Listo: suena "+_e(ea))).then(ta=>{ta&&(ae=null,je())})},"cb-fuerte"),Ue=()=>{let ea=qe(),ta=ae.
d.length?ea.start_time==null||ea.end_time==null?"Elige las dos horas.":ea.start_time===ea.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";d(ce,ta||Ga("Suena "+_e(ea)+(ea.end_time<ea.start_time?
" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),ce.dataset.tono=ta?"ojo":"",ya.disabled=j||!!ta};return Ke.append(T("Cancelar",()=>{ae=null,je()}),ya),F.append(ne,ve,ce,Ke),Ue(),F}function la(c,L,F){
E(c,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",l],["Guardar",()=>{let ve=a("nuevo").value.trim();ve&&(l(),F(ve))},"fuerte"]]);let ne=a("nuevo");ne.value=L,ne.focus(
{preventScroll:!0})}let o=c=>la("Cambiar el nombre",c.name,L=>xe(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{name:L}}),e.hizo("lista","La lista «"+c.name+"» ahora se llama «"+L+"»",{lista:L}),"Ahora se lla\
ma «"+L+"»."))),B=()=>la("Crear una lista","",c=>xe(async()=>{let L=await u("playlists",{method:"POST",json:{name:c,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,
include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+c+"»",{lista:c}),await Ce(!0);let F=k.find(ne=>L&&ne.id===L.id)||k.filter(ne=>ne.name===c).pop();return F&&
H(F.id),"«"+c+"» está creada y apagada. Agrégale canciones y enciéndela."})),ue=c=>{E("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, bor\
rarla",()=>{l(),na(c,null,()=>xe(async()=>(await u("playlist/"+c.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+c.name+"»",{lista:c.name}),V=null,w(),"La lista «"+c.name+"» se borró.")))}],["No borrarla",l,
"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+c.name+"»"+(Number(c.num_songs)?", con "+ft(Number(c.num_songs)):"")+" y sus horas."},m=!1,x=0,O="",Z=0,r=new Set,g=80;function J(c,L){let F=a("eb-dice");d(F,
c),F.dataset.tono=L?"mal":"bien"}function n(c){m=!0,x=c?c.id:0,O="",Z=0,r.clear(),g=80,a("eb-q").value="",d(a("eb-t"),c?"Agregar a «"+c.name+"»":"Poner otra"),J(""),a("eb").hidden=!1,z(!0),S.abrir(h),q(),a("eb-l").scrollTop=
0,(e.movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),oe(!c).then(q,L=>{L.cerrada?(h(),e.entrar()):J("No se pudieron traer las canciones. Revisa el internet.",!0)})}function h(){a("eb").hidden||(a("eb").hidden=!0,m=!1,
$(),z(!1),S.cerrar(h))}function C(c,...L){let F=p("li"),ne=p("button","cb-redondo cb-oir"),ve=I&&I.id===c.id,Ve=p("span","cb-emi-c");return ne.innerHTML=ve?i.pausa:i.play,ve&&ne.classList.add("on"),ne.setAttribute("aria-\
label",(ve?"Parar «":"Oír solo tú «")+c.t+"»"),ne.onclick=()=>_(c),Ve.append(p("b","",c.t),p("small","",[c.a,qt(c.s)].filter(Boolean).join(" · "))),F.append(ne,Ve,...L),F}function q(){if(!m)return;let c=a("eb-l"),L=a(
"eb-g"),F=c.scrollTop;if(L.textContent=c.textContent="",!V){c.append(p("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ne=k.find(ce=>ce.id===x),ve=ce=>V.filter(Ke=>Ke.l.includes(ce)).length;[["","Tod\
as",V.length]].concat(re().filter(ce=>ce.id!==x).map(ce=>[ce.id,ce.name,ve(ce.id)]).filter(ce=>ce[2])).forEach(([ce,Ke,ya])=>{let Ue=T(Ke+" "+ya,()=>{O=ce,g=80,c.scrollTop=0,q()},"");Ue.setAttribute("aria-pressed",String(
O===ce)),L.append(Ue)});let Ve=_i(a("eb-q").value).split(/\s+/).filter(Boolean),De=V.filter(ce=>(!O||ce.l.includes(O))&&Ve.every(Ke=>ce.q.includes(Ke)));if(De.slice(0,g).forEach(ce=>{if(ne){let ta=ce.l.includes(ne.id),f=r.
has(ce.id),M=p("button","cb-redondo cb-emi-mar");M.innerHTML=ta||f?i.bien:i.mas,M.disabled=ta,M.setAttribute("aria-pressed",String(ta||f)),M.setAttribute("aria-label",ta?"Ya está en la lista":(f?"Quitar":"Agregar")+" «"+
ce.t+"»"),M.onclick=()=>{f?r.delete(ce.id):r.add(ce.id),q()},c.append(C(ce,M));return}let Ke=Z===ce.id,ya=C(ce),Ue=ya.children[1],ea=T("",()=>{Z=Ke?0:ce.id,q()},"cb-emi-c");if(ea.append(...Ue.childNodes),ea.setAttribute(
"aria-expanded",String(Ke)),Ue.replaceWith(ea),c.append(ya),Ke){let ta=p("div","cb-emi-o"),f=T("Que siga",()=>se(ce),"cb-fuerte"),M=T("Ponerla ya",()=>$e(ce));f.disabled=M.disabled=j,ta.append(f),Le()||ta.append(M),ya.append(
ta),ya.dataset.elegida="true"}}),De.length>g){let ce=p("li");ce.append(T("Ver más",()=>{g+=100,q()})),c.append(ce)}De.length||c.append(p("li","cb-vacio","No hay ninguna con ese nombre.")),c.scrollTop=F;let qe=r.size;d(a(
"eb-ok"),ne&&qe?"Agregar "+qe:"Listo"),ne?J(qe?"":"Toca el + de las que quieras."):a("eb-dice").textContent||J("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{g=80,a("eb-l").scrollTop=0,q()},a("eb-x").onclick=
h,a("eb-ok").onclick=()=>{let c=k.find(F=>F.id===x),L=[...r].map(F=>V.find(ne=>ne.id===F)).filter(Boolean);h(),c&&L.length&&xe(async()=>(await Re(c,L,!0),e.hizo("lista","Agregó "+ft(L.length)+" a la lista «"+c.name+"»",
{lista:c.name,n:L.length}),L.length===1?"«"+L[0].t+"» ya está en la lista.":"Se agregaron "+ft(L.length)+"."))};let I=null;function $(){let c=I;if(c){I=null,c.a.pause();try{c.g.disconnect()}catch{}c.a.removeAttribute(
"src"),q(),je()}}function _(c){let L=I&&I.id===c.id;if($(),L)return;let F=e.motor(),ne=new Audio,ve=F.createGain();F.createMediaElementSource(ne).connect(ve),ve.connect(e.casa()),ne.src="/api/station/"+e.CFG.shortcode+"/\
file/"+c.id+"/play",ne.onended=ne.onerror=()=>{I&&I.a===ne&&$()},I={id:c.id,a:ne,g:ve},ne.play().catch(()=>{}),q(),je()}let U=0;function fe(c,L){let F=new Map;return c&&L.filter(ne=>ne.l.includes(c.id)).forEach(ne=>{let ve=ne.
path.split("/").slice(0,-1).join("/");ve&&F.set(ve,(F.get(ve)||0)+1)}),[...F].sort((ne,ve)=>ve[1]-ne[1]).map(ne=>ne[0])[0]||Gr}function Me(c){U=c||0,a("emi-file").value="",a("emi-file").click()}let he=()=>{let c=re().filter(
ne=>!ne.is_jingle);E("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",l],["Elegir las canciones",()=>{let ne=Number(a("aqui").value)||
0;l(),Me(ne)},"fuerte"]]);let L=a("aqui");c.forEach(ne=>{let ve=p("option","",ne.name);ve.value=ne.id,L.append(ve)});let F=p("option","","Ninguna por ahora");F.value=0,L.append(F)};a("emi-file").onchange=()=>{let c=[...a(
"emi-file").files],L=c.filter(ne=>(/^audio\//.test(ne.type)||Jr.test(ne.name))&&ne.size<314572800),F=k.find(ne=>ne.id===U);if(c.length){if(!L.length){ee("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);
return}xe(async()=>{let ne=fe(F,await oe()),ve=Object.assign([],{nombres:new Set}),Ve=[];for(let[qe,ce]of L.entries()){let Ke=L.length>1?" ("+(qe+1)+" de "+L.length+")":"",ya=ce.name.lastIndexOf("."),Ue=ce.name.slice(0,ya).
normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",ea=ce.name.slice(ya).toLowerCase(),ta="Subiendo «"+Ue.slice(0,60)+"»"+Ke,f=Ht(Ue)+ea;for(let M=2;V.some(X=>X.path===ne+"/"+f)||ve.nombres.has(f);M++)
f=Ht(Ue)+"-"+M+ea;ve.nombres.add(f),ee(ta+"…");try{await e.enviar(ce,ne,f,(Pe,ze)=>ee(ze||ta+"… "+Math.round(Pe*100)+" %"));let M=null;for(let Pe=0;Pe<6&&!M;Pe++)Pe&&await Zn(700*Pe),M=await e.buscar(ne,f);if(!M)throw new Error(
"no aparece");let X=String(M.media.title||""),be=Ue.split(/\s+[-–]\s+/);(!X||Ht(X.replace(/\.\w{2,5}$/,""))===f.slice(0,-ea.length))&&await u("file/"+M.media.id,{method:"PUT",json:be.length>1?{title:be.slice(1).join(" \
- "),artist:be[0]}:{title:Ue}}).catch(()=>{}),ve.push(M.media.id)}catch(M){if(M.cerrada)throw M;Ve.push(ce.name)}}if(!ve.length)throw Ge("No se pudo subir. Revisa el internet e intenta otra vez.");let De=(await oe(!0)).filter(
qe=>ve.includes(qe.id));return F&&await Re(F,De,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ft(ve.length)+(F?" a la lista «"+F.name+"»":""),{n:ve.length,lista:F?F.name:""}),(ve.length===1?"«"+(De[0]?De[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+ft(ve.length))+(F?", en «"+F.name+"».":".")+(Ve.length?" No se pudo con "+ft(Ve.length)+".":"")})}};function Ie(){if(e.yo().fase!=="lista"){E("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",l,"fuerte"]]);return}let c=Le();E("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(c?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",l],["Sí, reiniciarla",()=>{l(),xe(async()=>{Be("Reiniciando la rad\
io…"),await u("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Zn(4e3);for(let L=0;L<12;L++){let F=await u("status").catch(()=>null);if(F&&F.backendRunning&&F.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await Zn(2500)}throw Ge("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let we=()=>!a("el").hidden||!a("eb").hidden,Xe=c=>{let L=Ia(e.zona(),new Date(
c*1e3));return xt(Math.floor(L.m/60),L.m%60)};function oa(){let c=Ne(),L=Le(),F=Date.now()/1e3;d(a("emi-t"),L==="yo"?"Tú, en vivo":c?c.t:"Mirando qué suena…"),d(a("emi-a"),L==="yo"?"La programación espera a que termi\
nes":c?[c.a,L?"en vivo":c.de?"de «"+c.de+"»":""].filter(Boolean).join(" · "):"");let ne=c&&!L?c.s:0,ve=ne?Math.max(0,Math.min(ne,F-c.en)):0,Ve=a("emi-pr");Ve.parentNode.hidden=!ne,Ve.style.transform=`scaleX(${ne?ve/ne:
0})`,d(a("emi-r1"),ne?qt(ve):""),d(a("emi-r2"),ne?qt(ne):""),a("emi-r1").parentNode.hidden=!ne;let De=a("emi-vivo");De.hidden=!L,L&&d(De,L==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+L+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!L;let qe=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!qe,d(a("emi-n"),qe===
1?"1 oyente":qe+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=j||b!=="lista"}function ra(){let c=a("emi-dice"),L=a("p-radio");if(L.dataset.e=b==="cargando"&&k.length?"lista":b,c.textContent="",b==="cerrada"){
c.append(p("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let F=p("a","cb-fuerte","Entrar al panel");F.href="/login",F.target="_blank",F.rel="noopener",c.append(F,T(
"Ya entré",()=>{b="nada",Ce(!0)}))}else if(b==="error")c.append(p("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),T("Intentar otra vez",()=>{b="nada",Ce(!0)}));else if(b==="cargando"&&!k.length)c.append(
p("p","cb-aviso","Mirando cómo está la radio…"));else if(de){let F=p("p","cb-aviso",de.t);F.dataset.tono=de.mal?"mal":"bien",c.append(F)}else if(Ee){let F=p("p","cb-aviso","La radio está apagada: no suena.");F.dataset.
tono="mal",c.append(F,T("Encenderla",Ie,"cb-fuerte"))}oa(),(b==="lista"||k.length)&&(_a(),xa(),qa()),je(),q()}function _a(){let c=a("emi-cola");if(c.textContent="",!K.length){c.append(p("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let L=Le();K.forEach(F=>{let ne=p("li"),ve=p("span","cb-emi-c");if(ve.append(p("b","",F.t),p("small","",[F.a,F.de?"«"+F.de+"»":F.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),ne.append(p("time","",F.va?"Enseguida":F.en&&!L?Xe(F.en):"Después"),ve),!F.va&&F.id){let Ve=p("button","cb-redondo");Ve.innerHTML=i.quitar,Ve.disabled=j,Ve.setAttribute("aria-label","Quitar «"+F.t+"»"),
Ve.onclick=()=>Q(F),ne.append(Ve)}c.append(ne)})}function xa(){let c=Ia(e.zona()),L=a("emi-dias"),F=a("emi-prog");if(L.dataset.de!==c.d+pe){L.dataset.de=c.d+pe,L.textContent="";for(let Ue=0;Ue<7;Ue++){let ea=nt(c.d,Ue),ta=T(
Ue===0?"Hoy":Ue===1?"Mañana":Ka[Et(ea)-1].replace(/^./,f=>f.toUpperCase()),()=>{pe=Ue,xa()},"");ta.setAttribute("aria-pressed",String(Ue===pe)),L.append(ta)}}let ne=bt(c.d)+pe,ve=[];k.filter(Ue=>Ue.is_enabled&&!Ue.is_jingle&&
Number(Ue.num_songs)).forEach(Ue=>(Ue.schedule_items||[]).forEach(ea=>{let ta=dt(ea.start_time),f=dt(ea.end_time);ht(ea,ne)&&ve.push({l:Ue,p:ta,q:f,x:ea}),f<ta&&f>0&&ht(ea,ne-1)&&ve.push({l:Ue,p:0,q:f,x:ea,sigue:!0})})),
ve.sort((Ue,ea)=>Ue.p-ea.p||Ue.q-ea.q),F.textContent="";let Ve=ve.length;if(pe===0)for(let Ue=ve.length-1;Ue>=0;Ue--)ve[Ue].q>ve[Ue].p&&c.m>=ve[Ue].q+1&&ve.splice(Ue,1);ve.forEach(({l:Ue,p:ea,q:ta,x:f,sigue:M})=>{let X=P(
Ue),be=pe===0&&c.m>=ea&&(c.m<ta||ta<ea),Pe=T("",()=>X?e.misProgramas():H(Ue.id),"cb-emi-p"),ze=p("span","cb-emi-c");ze.append(p("b","",Ue.name),p("small","",(X?"Tu programa":M?"Sigue desde anoche, hasta las "+W(on(ta)):"\
Hasta las "+W(f.end_time))+(be?" · ahora":""))),Pe.append(p("time","",M?"12:00 a. m.":Dt(f.start_time)),ze),Pe.insertAdjacentHTML("beforeend",pn.ve);let Je=p("li");be&&(Je.dataset.ya="true"),Je.append(Pe),F.append(Je)}),
ve.length||F.append(p("li","cb-vacio",Ve?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let De=re().filter(Ue=>Ue.is_enabled&&Number(Ue.num_songs)&&!(Ue.schedule_items||[]).length),qe=De.
filter(Ue=>Ue.type==="default"&&!Ue.is_jingle).map(Ue=>"«"+Ue.name+"»"),ce=De.filter(Ue=>Ue.type!=="default"||Ue.is_jingle).map(Ue=>"«"+Ue.name+"» "+Oe(Ue)),Ke=Ae(k,ne),ya=a("emi-resto");ya.dataset.tono=Ke.length?"oj\
o":"",d(ya,[Ke.length?Ga("No hay ninguna lista "+aa(Ke))+" La radio se queda en silencio.":qe.length?(Ve?"El resto del día ":"Todo el día ")+(qe.length>1?"se mezclan ":"suena ")+Qa(qe)+".":"",ce.length?Ga((Ke.length||qe.
length?"También ":"Entre canciones ")+(ce.length>1?"suenan ":"suena ")+Qa(ce)):""].filter(Boolean).join(" "))}function qa(){let c=a("emi-l");c.textContent="",re().sort((L,F)=>Number(F.is_enabled)-Number(L.is_enabled)||L.
name.localeCompare(F.name,"es")).forEach(L=>{let F=p("li"),ne=T("",()=>H(L.id),"cb-emi-n"),ve=Oe(L);ne.append(p("b","",L.name),p("small","",[ft(Number(L.num_songs)||0),L.total_length?wt(L.total_length):"",L.is_enabled?ve:
"apagada"].filter(Boolean).join(" · "))),F.dataset.si=String(!!L.is_enabled),F.append(ne,Y(L)),c.append(F)})}a("emi-salta").onclick=Se,a("emi-pon").onclick=()=>n(),a("emi-nueva").onclick=B,a("emi-sube").onclick=he,a("em\
i-reinicia").onclick=Ie,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=w,["el","eb"].forEach(c=>a(c).addEventListener("click",L=>{L.target===a(c)&&(c==="el"?w:h)()})),setInterval(()=>{document.
hidden||!e.seVe()||(oa(),Date.now()-te>12e3&&b==="lista"&&!j&&!we()&&(te=Date.now(),Ce(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&b==="cerrada"&&e.seVe()&&(b="nada",Ce(!0))});
let ga=c=>Math.floor(Date.parse(c)/1e3)||null,Pa=c=>new Date(c*1e3).toISOString();async function Ua(c,L){if(c==="historial")return Ha(await u("history?start="+encodeURIComponent(Pa(Number(L.desde)||0))+"&end="+encodeURIComponent(
Pa(Number(L.hasta)||Date.now()/1e3)))).map(F=>Object.assign(N(F.song),{cuando:F.played_at,dura:F.duration||0,lista:F.playlist||"",locutor:F.streamer||"",antes:F.listeners_start||0,despues:F.listeners_end||0}));if(c==="tr\
ansmisiones"){let[F,ne]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),ve=new Map(Ha(ne).map(Ve=>[String(Ve.path).split("/").pop(),Ve]));return Ha(F).map(Ve=>{
let De=ga(Ve.timestampStart),qe=Ve.recording&&ve.get(Ve.recording.path.split("/").pop()),ce=qe&&!/^stream[\s_]+\d/i.test(qe.title||"")?N(qe):null;return{id:Ve.id,desde:De,hasta:Ve.timestampEnd?ga(Ve.timestampEnd):null,t:ce?
ce.t:"",a:ce?ce.a:"",s:Ve.streamer&&Ve.streamer.display_name||"",archivo:qe?qe.id:null,programa:null}})}if(c==="oir"&&Number(L.archivo))return e.oirPrograma(Number(L.archivo));throw Object.assign(new Error("no"),{motivo:"\
no"})}return{abrir:()=>{pe=0,b!=="lista"||Date.now()-te>4e3?Ce(!0):ra()},trae:Ua,abierta:we,tecla:c=>c.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(w(),!0):(h(),!0),_:()=>({e:b,cola:K,listas:k.map(c=>({id:c.id,n:c.
name,si:c.is_enabled,h:(c.schedule_items||[]).length,c:c.num_songs,o:c.backend_options})),todas:V?V.length:0,aviso:de,ocupado:j,una:ge})}}var Rt="audio/webm;codecs=opus",Ni=[1e3,2e3,4e3,8e3,15e3],Xr=600*1e3,Ii=1600,Zr=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,fa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},Bi=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),i=Math.floor(e/60)%60,E=e%60;return(a?a+":":"")+String(i).padStart(2,"0")+":"+String(E).padStart(2,"0")},Kr=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",es=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${ii(fa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Ci(fa)}${Uo(fa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${fa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${fa.atras}</button>${ki(
fa)}${vo(fa)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${xn}${ji}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${ri(fa)}${Co(fa)}
        <div class="cb-mando">${Dn}${si}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${Go()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${fa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${fa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${jo(fa)}
${Io(fa)}
${Qo()}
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
    <div class="cb-espacio">${Pi(fa)}
${Wo()}
    </div>
  </div>
${Lo(fa)}${go(fa)}${li(fa)}${Li(fa)}${Ri(fa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,as=e=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
</dd></dl>`]});function Vi({CFG:e,letras:a,donde:i,limpiarTitulo:E,movil:l}){let z=document.getElementById("webdj-original");z&&(z.hidden=!0);let S=document.getElementById("footer");S&&(S.hidden=!0);let u=document.createElement(
"div");u.innerHTML=es(a,e).trim(),i.insertAdjacentElement("afterbegin",u.firstChild);let v=document.getElementById("cb"),d=t=>document.getElementById("cb-"+t),p={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{p=Object.assign(p,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in p&&(l?p.microfono=p.mic:p.mic&&p.vol>130&&(p.vol=100),delete p.mic);let T=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(p))}catch{}},b="lista",K=!1,k=!1,V=!1,Ee=0,pe=0,de=null,G=null,te=null,j=!1,N=0,y=0,P=0,re=0,Ce=0,oe=!1,ee=null,xe=null,Ge=!1,Be=null,Ye=null,Le=null,Ne=null,Ze=!1,se=-99,$e="",Se=null,Q,ie,W,Te,
_e,Oe,Ae,aa,na,ma,Y,ge,ae,le=null,ke=null,s=!1,D=!1,H,w=p.microfono||"",ye=0,Re=0,je=!1,ca=!1,sa="",la=0,o=new Set,B=new Float32Array(1024);function ue(){if(!Se){Se=new(window.AudioContext||window.webkitAudioContext);let t=ia=>{
let pa=Se.createGain();return pa.gain.value=ia,pa},A=()=>{let ia=Se.createDynamicsCompressor();return ia.threshold.value=-3,ia.knee.value=0,ia.ratio.value=20,ia.attack.value=.002,ia.release.value=.2,ia};Q=t(1),ie=t(1),W=
t(0),Te=A(),_e=Se.createMediaStreamDestination();try{_e.channelCount=2}catch{}Q.connect(ie),ie.connect(Te),Te.connect(_e),Oe=t(p.vol/100),ma=t(1),Ae=Se.createBiquadFilter(),Ae.type="highpass",Ae.frequency.value=80,aa=Se.
createDynamicsCompressor(),aa.threshold.value=-26,aa.knee.value=14,aa.ratio.value=3,aa.attack.value=.005,aa.release.value=.25,Y=Se.createAnalyser(),Y.fftSize=1024,ae=Se.createAnalyser(),ae.fftSize=256,ae.smoothingTimeConstant=
.72,Oe.connect(Y),Oe.connect(ae);let R=ha.conectar({ctx:Se,G:t,maestro:Q});na=R.entra,R.sale.connect(ma),ma.connect(Q);let me=G=ka.conectar({ctx:Se,voz:R.oreja,G:t,limitador:A});R.sonidos.connect(me),R.oreja.connect(W);let Fe=t(
1);Fe.connect(me),Ne={ctx:Se,bus:ie,casa:me,maestro:Q,intimo:W,musica:Fe,G:t,limitador:A},m(),ge=Se.createAnalyser(),ge.fftSize=512,Te.connect(ge),va.conectar({ctx:Se,maestro:Q,casa:Fe,G:t});let Qe=Se.createConstantSource();
Qe.offset.value=0,Qe.connect(Q),Qe.start(),setTimeout(ha.son.preparar,l?600:1500)}return Se.state!=="running"&&Se.resume().catch(()=>{}),Se}function m(){if(Se){try{Oe.disconnect(Ae)}catch{}try{Oe.disconnect(na)}catch{}Ae.
disconnect(),aa.disconnect(),p.modo==="mesa"?Oe.connect(na):(Oe.connect(Ae),Ae.connect(aa),aa.connect(na))}}let x=()=>(p.modo!=="mesa"||Ea.dentro().length>0)&&!ka.sinEco(),O=(t,A,R=.02)=>{Se&&t.gain.setTargetAtTime(A,Se.
currentTime,R)};async function Z(t){if(s)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return La("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;
s=!0,ue(),Aa(),!je&&!t&&La("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let A=setTimeout(()=>{s=!1,Aa(),La("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, \
ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),R=p.modo!=="mesa",me={echoCancellation:x(),noiseSuppression:R,autoGainControl:R,channelCount:{ideal:R?1:2}};await C();let Fe=q();Fe?me.deviceId={exact:Fe.
id}:w&&(me.deviceId={exact:w});try{let Qe;try{Qe=await navigator.mediaDevices.getUserMedia({audio:me})}catch(Ma){if(!me.deviceId||!/NotFound|Overconstrained/.test(Ma.name))throw Ma;w="",delete me.deviceId,Qe=await navigator.
mediaDevices.getUserMedia({audio:me})}!l&&!me.deviceId&&(await C(),Fe=q(),Fe&&J(Qe.getAudioTracks()[0].label)!==Fe.n&&(Qe.getTracks().forEach(Ma=>Ma.stop()),Qe=await navigator.mediaDevices.getUserMedia({audio:Object.assign(
me,{deviceId:{exact:Fe.id}})})));let ia=$();return r(),le=Qe,ke=Se.createMediaStreamSource(Qe),ke.connect(Oe),H=Se.createAnalyser(),H.fftSize=1024,ke.connect(H),ye=Date.now(),Re=0,Qe.getAudioTracks()[0].addEventListener(
"ended",()=>{le===Qe&&(r(),ka.cerrado(),La("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Aa(),b==="graba"&&!j&&Ta.corte(),b!=="lista"&&g())}),Ie=Date.now(),he=-99,ia!==$()&&(D=!1),await I(),!0}catch(Qe){
let ia=Qe&&Qe.name;return La(ia==="NotAllowedError"||ia==="SecurityError"?l?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está\
 bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":ia==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":ia==="NotReadableError"?"O\
tro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(A),s=!1,Aa()}}function r(){if(ke){try{ke.disconnect()}catch{}
ke=null}if(le){let t=le;le=null,t.getTracks().forEach(A=>A.stop())}}function g(){setTimeout(()=>{!le&&b!=="lista"&&Z().then(t=>{t||g()})},2500)}let J=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),n=[],h=0;async function C(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}ka.leer(t),t=t.filter(R=>R.kind==="audioinput"&&R.label);let A=t.
find(R=>R.deviceId==="default");n=t.filter(R=>R.deviceId&&!/^(default|communications)$/.test(R.deviceId)).map(R=>({id:R.deviceId,n:J(R.label),raro:Zr.test(R.label),equipo:!!A&&A.label.endsWith(R.label)})),n.sort((R,me)=>R.
raro-me.raro||me.equipo-R.equipo)}let q=()=>n.find(t=>t.id===w)||(l?null:n[0])||null;async function I(){if(await C(),!n.length)return;let t=d("cual");t.textContent="";let A=(me,Fe)=>{let Qe=document.createElement("option");
Qe.value=me,Qe.textContent=Fe,t.appendChild(Qe)};l&&A("","El de este equipo"),n.forEach(me=>A(me.id,me.n+(me.equipo?" (el de este equipo)":me.raro?" · programa, no micrófono":"")));let R=le&&!l&&n.find(me=>me.n===$());
t.value=(R||q()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{ka.antes(),clearTimeout(h),h=setTimeout(async()=>{await C(),await I(),
ka.cambio()},250)});let $=()=>le?J(le.getAudioTracks()[0].label):"",_=!1,U=(t,A)=>{sa=t,_=!!A,la=Date.now()+7e3,La(t,"ojo")};async function fe(){if(je||l||b!=="lista")return;je=!0;let t=$(),A=w;o.add(t),La(`«${t}» no da\
 sonido. Pruebo otro micrófono…`,"ojo");let R=new Set([t]);for(let{id:me,n:Fe}of n.slice())if(!(R.has(Fe)||!le||b!=="lista")&&(R.add(Fe),w=me,!!await Z())){for(let Qe=0;Qe<14&&!Re;Qe++)await new Promise(ia=>setTimeout(
ia,100));if(Re){je=!1,U(`«${t}» no da sonido, así que puse «${Fe}». Habla para probarlo.`),ka.abierto();return}o.add(Fe)}le&&b==="lista"&&(w=A,await Z()),je=!1,ca=!0}let Me=0,he=-99,Ie=0,we=0,Xe=0,oa=0,ra=0,_a=()=>{
Y.getFloatTimeDomainData(B);let t=0,A=0;for(let R of B){t+=R*R;let me=Math.abs(R);me>A&&(A=me)}return A>.985&&(we=Date.now()),10*Math.log10(t/B.length+1e-10)};function xa(t){if(le){H.getFloatTimeDomainData(B);for(let A of B)
if(A>1e-5||A<-1e-5){!Re&&p.microfono!==w&&(p.microfono=w,T()),Re=t;return}}}setInterval(()=>{if(!Se)return;let t=Date.now();b!=="lista"&&Se.state!=="running"&&t-Me>1200&&(Me=t,ka.revisar(),Se.resume().catch(()=>{}),La("E\
l sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let A=b==="graba",R=A&&Ta.enPausa(),me=Ze=Ea.medir(),Fe=Ea.privado(),Qe=b==="lista"?"":Ea.nombres(),ia=[b,j,!!le,R].join();if(ia!==$e&&($e=ia,Ea.cambio()),me&&
!te&&st.habla(),!le){se=-99,va.nivelar(me),ha.son.nivelar(me),tt.voz(!1),v.style.setProperty("--n",0),A&&!s&&La(R?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","\
ojo");return}let pa=se=_a();xa(t);let Ma=t-Math.max(Re,ye);A&&l&&!j&&!R&&!s&&Re&&Ma>2e3&&Ta.corte(),!Re&&Ma>1500&&!ca&&!je&&!l&&b==="lista"&&fe(),he=Math.max(he-1.1,pa),pa>-52&&(Ie=t),pa>-38&&(Xe=t,D=!0);let Da=!j&&t-Xe<
900;Da&&!te&&st.habla(),va.nivelar(Da||me),ha.son.nivelar(Da||me),tt.voz(!j&&pa>-38),ka.vigilar(t),v.style.setProperty("--n",Math.max(0,Math.min(1,(pa+58)/46)).toFixed(2));let Na=String(j&&b!=="lista"&&t-Xe<700);v.dataset.
habla!==Na&&(v.dataset.habla=Na);let Za=j&&b==="aire"&&F<.01&&!va.cancion()&&!va.separador()&&!ha.son.suenan();Za||(ra=t),!(qe||s||je||t-oa<700)&&(oa=t,R?La("En pausa: no se está grabando nada.","ojo"):j?La(t<la&&_?sa:Fe?
A?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Qe?"Tu micrófono está cerrado. Se oye a "+Qe+(va.cancion()?" y la música.":"."):va.cancion()?"Micrófono cerrado: sol\
o se oye la música.":ha.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":Za?"Micrófono cerrado y sin música: la radio está en silencio.":A?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyen\
tes no te escuchan.",t-ra>4e3&&!Qe&&!Fe?"mal":"ojo"):Ma>2500&&!(l&&Re)?La(Re?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono\
 tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<la&&(_||!D)?La(sa,"ojo"):t-Ie>3500?La(b==="lista"?"Habla para probarlo: todavía no te oigo. Si y\
a estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-we<1800?La("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):he<-34?La("Se oye baj\
ito. Acércate o sube el volumen del micrófono.","ojo"):b==="volviendo"?La("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):La(b==="aire"?"Te están oyendo bien.":A?"Se está grabando bien.":Ta.
para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let qa=d("fuego"),ga=qa.getContext("2d"),Pa=new Uint8Array(128),Ua=window.matchMedia&&matchMedia(
"(prefers-reduced-motion: reduce)").matches,c=0,L=0,F=0,ne=d("nivel"),ve=new Float32Array(72);function Ve(){let t=qa.clientWidth||260,A=Math.min(window.devicePixelRatio||1,2);c=t,qa.width=qa.height=Math.round(t*A),ga.setTransform(
A,0,0,A,0,0)}function De(t){if(requestAnimationFrame(De),document.hidden||t-L<32)return;L=t,(!c||qa.clientWidth!==c)&&Ve();let A=c/2,R=c*.315,me=!!(Se&&le),Fe=b==="aire";me&&ae.getByteFrequencyData(Pa),ga.clearRect(0,0,c,
c),ga.lineCap="round";for(let Qe=0;Qe<72;Qe++){let ia=Math.abs((Qe+36)%72-36)/36,pa=me?Math.pow(Pa[2+Math.floor(ia*58)]/255,1.5):0,Ma=Ua?.05:.05+.035*Math.sin(t/700+Qe*.7);ve[Qe]+=(Math.max(pa,Ma)-ve[Qe])*.38;let Da=Qe/72*
Math.PI*2+Math.PI/2,Na=3+ve[Qe]*c*.15,Za=Math.cos(Da),ct=Math.sin(Da);ga.strokeStyle=j?"rgba(180,160,200,.35)":`hsla(${8+ve[Qe]*42},100%,${46+ve[Qe]*24}%,${me?.95:.4})`,ga.lineWidth=c*.0135,ga.beginPath(),ga.moveTo(A+Za*
R,A+ct*R),ga.lineTo(A+Za*(R+Na),A+ct*(R+Na)),ga.stroke()}if(Se){ge.getFloatTimeDomainData(B);let Qe=0;for(let ia=0;ia<512;ia++){let pa=Math.abs(B[ia]);pa>Qe&&(Qe=pa)}F=Math.max(Qe,F*.9),ne.style.transform=`scaleX(${Math.
min(1,Math.pow(F,.6)).toFixed(3)})`}if(Fe||b==="graba"&&!Ta.enPausa()){let Qe=.5+.5*Math.sin(t/420);ga.strokeStyle=`rgba(${Fe?"255,70,20":"251,238,214"},${.25+Qe*.35})`,ga.lineWidth=2,ga.beginPath(),ga.arc(A,A,R-5,0,7),ga.
stroke()}}requestAnimationFrame(De);let qe=null,ce=null,Ke=t=>v.querySelectorAll("[data-grabarme]").forEach(A=>ja(A,t));function ya(){if(qe||b!=="lista")return;if(ce){ce.pause(),ce=null,Aa();return}if(!le||!window.MediaRecorder)
return;let t=MediaRecorder.isTypeSupported(Rt)?Rt:"",A=new MediaRecorder(_e.stream,t?{mimeType:t}:{}),R=[];qe=A;let me=6,Fe=()=>{Ke(me?"Habla ahora… "+me:"Un momento…"),La("Grabando tu prueba. Solo la oyes tú.","bie\
n"),me-- >0?setTimeout(Fe,1e3):A.stop()};A.ondataavailable=Qe=>{Qe.data.size&&R.push(Qe.data)},A.onstop=()=>{qe=null;let Qe=URL.createObjectURL(new Blob(R,{type:A.mimeType})),ia=new Audio(Qe);ce=ia,ka.por(ia),ia.onended=
ia.onpause=()=>{URL.revokeObjectURL(Qe),ce===ia&&(ce=null),Aa()},ia.play().catch(()=>{ce=null,Aa()}),Aa()},A.start(),Fe()}let Ue=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",
ea=(t,A)=>JSON.stringify({type:"hello",data:{mime:Rt,user:t.u,password:t.p,audio:{channels:2,bitrate:A}}});function ta(t,A){let R=String(t&&t.reason||"");return/auth/i.test(R)?{clave:!0,t:"La emisora no aceptó esa clave.\
 Recuerda: la de locutor no es la del panel."}:/hello/i.test(R)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(R)?{t:"Ya hay alguien al aire. Espera a que termine y vuel\
ve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:A?"La emisora cortó la conexión"+(R?" («"+R+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve\
 a intentar."}}let f=()=>{let t=d("usuario").value.trim(),A=d("clave").value;return t&&A?{u:t,p:A}:null};function M(){let t=f();if(!t)return kt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let A=d(
"comprobar");return A.disabled=!0,A.textContent="Comprobando…",kt(""),new Promise(R=>{let me=!1,Fe=!1,Qe=0,ia=(Ma,Da,Na)=>{Fe||(Fe=!0,clearTimeout(Qe),A.disabled=!1,A.textContent="Comprobar la clave",Ge=Ma,kt(Da,Na),Ma&&
X(t),Aa(),R(Ma))},pa;try{pa=new WebSocket(Ue(),"webcast")}catch{ia(!1,"No se pudo llegar a la emisora.","mal");return}Qe=setTimeout(()=>{try{pa.close()}catch{}ia(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),
pa.onopen=()=>{me=!0,pa.send(ea(t,128)),setTimeout(()=>{pa.readyState===1&&(ia(!0,"Clave correcta. No salió nada al aire.","bien"),pa.close(1e3))},Ii)},pa.onclose=Ma=>{let Da=ta(Ma,me);ia(!1,Da.t,"mal")}})}function X(t){
if(p.usuario=t.u,T(),Ge=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}
async function be(){if(b==="graba")return Ta.terminar();if(b==="lista"&&Ta.para()==="grabar")return Ta.empezar();if(b!=="lista")return We();if(Fa(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Rt))return Fa(/iPhone|iPad/.
test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(ue(),!d("titulo").value.trim())return Fa(
"Ponle nombre a tu programa.","titulo");if(!f())return Fa("Falta tu clave de locutor.",d("usuario").value.trim()?"clave":"usuario");st.sostener();let t=A=>(st.soltar(),Fa(A));if(!le){if(!await Z())return t("Primero hay q\
ue abrir el micrófono.");ka.abierto()}if(ce&&ce.pause(),Be&&Be.live&&Be.live.is_live&&(await Mt(),Be&&Be.live&&Be.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar\
.");Xa(k),D||j?ua():ze()}function Pe(){Xa(!1),k&&le&&(r(),ka.cerrado())}function ze(t=ua,A="Salir así"){let R=0,me=Fe=>()=>{clearInterval(R),$a(),Fe()};gt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono.\
 En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",me(()=>Fa("Elige otro micrófono y habla para probarlo.","cual"))],[A,me(t)]]),R=setInterval(()=>{d("hoja").hidden?
clearInterval(R):D&&me(t)()},150)}let Je=0;function ua(){let t=j?5:3;b="conectando",va.cerrar(),Va("mic"),Aa(),window.scrollTo(0,0);let A=()=>gt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${t+1}</p><p>${j?"<\
b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(j?[["Abrir mi micrófono",()=>{k=!1,Xa(!1),A()}]]:[]).concat([["To\
davía no",()=>{clearTimeout(Je),st.soltar(),b="lista",Pe(),$a(),Aa()}]]));A();let R=()=>{let me=d("cuenta");if(me&&(me.textContent=t),t-- >0){Je=setTimeout(R,1e3);return}It=d("mic"),$a(),xe=f(),N=0,y=0,P=0,Ce=0,oe=!1,ba()};
R()}function ba(){clearTimeout(re),re=0;let t=Number(p.kbps)||128,A={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};ee=A,Aa();try{A.ws=new WebSocket(Ue(),"webcast")}catch{return Oa(A,null)}let R=setTimeout(()=>{if(!A.abierto){
try{A.ws.close()}catch{}Oa(A,null)}},12e3);A.ws.onopen=()=>{if(clearTimeout(R),A.abierto=!0,ee!==A){A.ws.close(1e3);return}A.ws.send(ea(xe,t)),A.rec=new MediaRecorder(_e.stream,{mimeType:Rt,audioBitsPerSecond:t*1e3}),A.rec.
ondataavailable=me=>{me.data.size&&A.ws.readyState===1&&A.ws.send(me.data)},A.rec.start(1e3),setTimeout(()=>{ee===A&&A.ws.readyState===1&&Ca(A)},Ii)},A.ws.onclose=me=>{clearTimeout(R),Oa(A,me)}}function Ca(t){t.seguro=!0;
let A=b==="volviendo";if(b="aire",P=0,N||(N=Date.now()),X(xe),kt(""),mt(),!A){$i(),ao(),p.emisiones=[{en:Date.now(),t:p.titulo,h:p.habla}].concat(p.emisiones||[]).slice(0,80),T();try{history.pushState({afCabina:1},"")}catch{}}
mn(),va.alDia(),Aa(),setTimeout(Mt,4e3),ha.son.alistarFondo()}function Oa(t,A){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}if(ee!==t||(ee=null,K))return;let R=ta(A,t.abierto);if(!N||
R.clave){da(!!N?R.t:""),R.clave&&(Ge=!1,kt(R.t,"mal")),Fa(R.t,R.clave?"clave":"");return}if(te&&(te.cayo=!0),b="volviendo",oe=!1,P||(P=Date.now(),y=0),Date.now()-P>Xr&&!te){da("Se perdió la conexión y no se pudo volver.");
return}re=setTimeout(ba,Ni[Math.min(y++,Ni.length-1)]),Aa()}window.addEventListener("online",()=>{b==="volviendo"&&!ee&&!K&&(clearTimeout(re),ba())});function za(){clearTimeout(re),re=0;let t=ee;if(ee=null,K=!0,P=0,b="vo\
lviendo",oe=!1,t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}Aa()}function He(){K=!1,y=0,Xa(!0),ba()}function We(){if(b==="conectando"){da("");return}gt("¿Terminar la \
transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",$a],["Sí, terminar",()=>{$a(),O(ie,0,.25),setTimeout(()=>{da("fin"),O(ie,1)},900)},"fuerte"]])}function da(t){lt.porque(t==="fin"?"":t),
Ea.privado()&&Ea.secreto(!1),clearTimeout(re),clearTimeout(Je),re=0;let A=N?(Date.now()-N)/1e3:0,R=ee;if(ee=null,xe=null,A&&p.emisiones&&p.emisiones[0]&&(p.emisiones[0].fin=Date.now(),T()),R){if(R.fin=!0,R.rec&&R.rec.state!==
"inactive")try{R.rec.stop()}catch{}try{R.ws.close(1e3)}catch{}}K=!1,st.soltar(),b="lista",N=0,A&&(k=!1),Pe(),A&&(va.callar(),ha.acabo()),Ye&&(Ye.release().catch(()=>{}),Ye=null);let me=Gi();try{history.state&&history.state.
afCabina&&history.back()}catch{}Aa(),Mt(),A&&me.then(Fe=>{Le=Fe,gt(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su programación.":t}${A>15?" Lo que sa\
lió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Bi(A)}</dd>${Ce?`<dt>Máximo de oyentes</dt><dd>${Ce}</dd>`:""}${Fe?`<dt>Tu copia</dt><dd>${Kr(Fe.peso)}</dd>`:""}</dl>`,(Fe?
[["Descargar la copia",()=>{let Qe=document.createElement("a");Qe.href=Fe.url,Qe.download=Fe.nombre,document.body.appendChild(Qe),Qe.click(),Qe.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{$a(),Wa.abrir()}]],
A>15?[["Ver el reporte",Ba]]:[],[["Listo",$a,"fuerte"]]))})}function Ba(){$a();let t=lt.reporte();Va("reportes"),t.then(A=>{A&&v.dataset.vista==="reportes"&&tt.irA("reportes","/"+A)})}let rt=null,at="",pt=0,At=t=>{at=t.title+
"|"+t.artist,pt=0,ee&&ee.ws&&ee.ws.readyState===1&&ee.ws.send(JSON.stringify({type:"metadata",data:t}))};function mt(){let t=d("titulo").value.trim(),A=d("habla").value.trim();p.titulo=t,p.habla=A,T(),rt={title:t||"En vi\
vo",artist:A||e.station},At(rt)}function Wt(){if(b!=="aire"||!rt)return;let t=p.anuncia!==!1&&j&&va.cancion(),A=t?{title:t.t,artist:t.f?e.station:t.a||e.station}:rt;A.title+"|"+A.artist===at?pt=0:pt?Date.now()-pt>1400&&At(
A):pt=Date.now()}function ao(){let t=d("titulo").value.trim(),A=d("habla").value.trim();t&&(p.recientes=[{t,h:A}].concat((p.recientes||[]).filter(R=>R.t!==t)).slice(0,5),T(),Jt())}function Jt(){let t=d("recientes"),A=(p.
recientes||[]).filter(R=>R.t!==d("titulo").value.trim());t.textContent="",t.hidden=!A.length||b!=="lista",A.forEach(R=>{let me=document.createElement("button");me.type="button",me.textContent=R.t,me.onclick=()=>{d("titul\
o").value=R.t,d("habla").value=R.h||"",p.titulo=R.t,p.habla=R.h||"",T(),Jt()},t.appendChild(me)})}let Yt=null;function $i(){if(p.copia)try{let t=new MediaRecorder(_e.stream,{mimeType:Rt,audioBitsPerSecond:128e3}),A=[];t.
ondataavailable=R=>{R.data.size&&A.push(R.data)},t.start(5e3),Yt={r:t,partes:A,t:d("titulo").value.trim(),d:new Date}}catch{Yt=null}}function Gi(){let t=Yt;return Yt=null,t?(Le&&(URL.revokeObjectURL(Le.url),Le=null),new Promise(
A=>{let R=()=>{let me=new Blob(t.partes,{type:"audio/webm"}),Fe=t.d,Qe=ia=>String(ia).padStart(2,"0");A(me.size?{url:URL.createObjectURL(me),peso:me.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+
Fe.getFullYear()+"-"+Qe(Fe.getMonth()+1)+"-"+Qe(Fe.getDate())+" "+Qe(Fe.getHours())+"."+Qe(Fe.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")R();else{t.r.onstop=R;try{t.r.stop()}catch{R()}}})):Promise.resolve(null)}
let to=0,no=0;function Mt(){return clearTimeout(to),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{Be=t,no=Date.now();let A=t.listeners&&t.listeners.current||0,R=!!(t.
live&&t.live.is_live);b==="aire"&&(Ce=Math.max(Ce,A),R&&(oe=!0)),d("oyentes").innerHTML=fa.gente+" "+A+(A===1?" oyente":" oyentes"),d("oyentes").hidden=!1,Xt()}).catch(()=>{Be=null,Xt()}).then(()=>{to=setTimeout(Mt,b==="\
aire"&&!oe?4e3:12e3)})}function Xt(){let t=Be&&Be.now_playing&&Be.now_playing.song,A=d("suena");if(b==="graba")A.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(b==="aire")A.textContent=oe?l?"Está\
s en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(b==="volviendo")A.textContent=K?"Suena la programaci\
ón. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(b==="conectando")A.textContent="Entrando a la emisora…";else if(!Be)A.textContent=navigator.onLine===!1?"Este equipo está si\
n internet.":"No se pudo consultar la emisora. Reintentando…";else if(Be.live&&Be.live.is_live)A.textContent="Ahora mismo hay alguien al aire: "+(E(t&&t.title)||"programa en vivo");else{let R=Math.round((Be.now_playing&&
Be.now_playing.remaining||0)-(Date.now()-no)/1e3);ja(A,"En la radio suena "+(E(t&&t.title)||"la programación")+(R>0?" · le quedan "+Math.floor(R/60)+":"+String(R%60).padStart(2,"0"):""))}}async function mn(){try{navigator.
wakeLock&&b!=="lista"&&!Ye&&(Ye=await navigator.wakeLock.request("screen"),Ye.addEventListener("release",()=>{Ye=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(b==="graba"&&Ta[document.hidden?"sale":
"vuelve"](),document.hidden){(b==="aire"||b==="volviendo")&&Se&&(te={en:Date.now(),reloj:Se.currentTime,cayo:!1},st.sale());return}let t=te;te=null,mn(),Se&&Se.state!=="running"&&Se.resume().catch(()=>{}),b==="lista"?Mt():
t&&Wi(t)});let Qi=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function Wi(t){let A=(Date.now()-t.en)/1e3,R=st.vuelve()||{canciones:[],nada:0},me=A-(Se.currentTime-t.reloj),Fe=R.canciones,
Qe="la radio siguió con su programación.";if(le&&!j&&setTimeout(()=>{b!=="lista"&&le&&!document.hidden&&Date.now()-Re>1200&&Z(!0)},1300),R.cedida){Nt("Volviste al aire"+(ha.son.fondo()?" con un fondo suave":"")+". Mien\
tras no estabas, "+Qe+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){Nt((b==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Qe,!0);return}if(me>7){Nt("Sigue\
s al aire. Tu teléfono detuvo la Cabina "+Qi(me)+" y en ese rato "+Qe,!0);return}A<3||!l&&!Fe.length&&!R.fondo&&!t.cerro||Nt("Sigues al aire. "+(Fe.length?"Mientras no estabas siguió tu música: «"+Fe[Fe.length-1]+"».":
R.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(j?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",t=>{(b==="aire"||b==="volviendo"||b==="graba"||
Ta.subiendo()||Ea.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener("popstate",()=>{if(!(va.atras()||oo.atras())&&(b==="aire"||b==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}
We()}});let oo=Yo(),bn=t=>document.documentElement.classList.toggle("cb-tapado",t||!d("hoja").hidden||va.abierta()||Ta.abierta()||Wa.abierta()||Ea.abierta()||Ct.abierta()),hn=(t,A)=>lt.anota(t,A),va=qo({anota:hn,$:d,I:fa,
CFG:e,O:p,recordar:T,motor:ue,limpiarTitulo:E,movil:l,tapar:bn,ver:t=>Va(t),alAire:()=>b!=="lista",hablaLuego:()=>V&&Sn(),sinFonos:()=>b!=="lista"&&!!le&&!j&&!ka.oye(),sinMusica:()=>Ki(),empieza:()=>ha.son.pararFondo()}),
vn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},ka=Ho({$:d,O:p,recordar:T,motor:ue,suave:O,hoja:gt,cerrarHoja:$a,abrirMic:Z,avisar:t=>U(t,!0),pintar:()=>Aa(),yo:()=>({fase:b,mudo:j,flujo:le,crudo:H,senal:Re,mics:n,
ocupado:!!qe||s||je})}),ha=Bo({anota:hn,$:d,O:p,recordar:T,motor:ue,movil:l,mesa:()=>va,pintar:()=>Aa(),yo:()=>({aire:b!=="lista",graba:b==="graba",abierto:!!le,oye:ka.oye()})}),st=Fo({movil:l,foto:e.logo,mirar:()=>{xa(Date.
now()),Ze=Ea.medir()},mesa:()=>va,son:()=>ha.son,sinPrueba:()=>ha.dejarPrueba(),ceder:za,retomar:He,yo:()=>({aire:b==="aire"||b==="volviendo",mudo:j,voz:!!le&&!j&&Se.state==="running"&&Date.now()-Re<(document.hidden?400:
700)||Ea.acompanan(),suena:!!va.cancion()||!!va.separador()||ha.son.suenan()>0,cancion:va.cancion()})}),io=window.AF_WEB||e.webOrigin,tt=Jo({$:d,web:io,ver:t=>Va(t),seVe:t=>(window.innerWidth<900||wn()?v.dataset.vista:t===
"guion"?v.dataset.centro:v.dataset.derecha)===t,sinLeer:Ji,pantalla:t=>{v.dataset.pantalla=String(t),Kt()},trae:(t,A)=>Ct.trae(t,A),yo:()=>{let t=va.cancion(),A=va.queda();return{alAire:b==="aire"||b==="volviendo",desde:N||
null,microfono:le?j?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&A?Math.round(A):null}}});function Ji(t){gn=t,v.querySelectorAll(".cb-cuantos").forEach(A=>{A.hidden=!t,ja(A,t>99?"99+":String(t))}),d("ver-me\
ns").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),co()}let gn=0,Zt={$:d,I:fa,CFG:e,O:p,recordar:T,motor:ue,movil:l,limpiarTitulo:E,hoja:gt,cerrarHoja:$a,tapar:bn,atras:oo,faltar:t=>Fa(t),contarle:(t,A)=>Nt(
t,!!A),pintar:()=>Aa(),mesa:()=>va,efectos:()=>ha,audifonos:ka,casa:()=>G},Wa=Eo(Object.assign({hizo:(...t)=>lt.hizo(...t),grabadora:()=>Ta,zona:()=>Be&&Be.station&&Be.station.timezone||"America/Chicago",aire:()=>b!=="li\
sta"&&b!=="graba",grabar:()=>{Va("mic"),Ta.elegir("grabar"),window.scrollTo(0,0)}},Zt)),ro=!1,Ta=ci(Object.assign({pronto:t=>{ro=t,Ea.cambio()},guardada:t=>lt.guardada(t),programas:()=>Wa,abrirMic:t=>Z(t),voz:t=>Xa(t),habla:()=>{
k=!1},despierta:()=>mn(),esperarVoz:t=>ze(t,"Grabar así"),nodo:()=>Te,chorro:()=>_e.stream,yo:()=>({aire:b==="aire"||b==="volviendo",mudo:j,callado:k,flujo:le,oida:D,conSenal:Re}),fase:t=>{t==="lista"&&Ea.privado()&&Ea.
secreto(!1),b=t,oa=0,t==="graba"&&Va("mic"),Ea.cambio()},suelta:()=>{k=!1,Pe(),Ye&&(Ye.release().catch(()=>{}),Ye=null)}},Zt)),Ea=qi(Object.assign({cb:v,web:io,correo:(...t)=>tt.correo(...t),nodos:()=>Ne,anota:hn,hizo:(...t)=>lt.
hizo(...t),silenciar:t=>Xa(t),aMensajes:()=>Va("mensajes"),yo:()=>({fase:b,mudo:j,flujo:le,pausa:b==="graba"&&Ta.enPausa(),pronto:b==="conectando"?"aire":ro?"graba":"",titulo:p.titulo||"",habla:(p.habla||"").trim(),nivel:se,
hace:b==="graba"?Math.round(Ta.dura()*1e3):N?Date.now()-N:null}),ecoDe:()=>{if(!le||s||!x())return;le.getAudioTracks()[0].getSettings().echoCancellation===!1&&Z(!0)},timbre:()=>{vn([90,60,90]),!(!Se||Se.state!=="running"||
b!=="lista"&&!ka.oye())&&[[784,0],[1047,.16]].forEach(([t,A])=>{let R=Se.createOscillator(),me=Se.createGain(),Fe=Se.currentTime+A;R.frequency.value=t,me.gain.setValueAtTime(0,Fe),me.gain.linearRampToValueAtTime(.16,Fe+.015),
me.gain.exponentialRampToValueAtTime(.001,Fe+.5),R.connect(me),me.connect(G),R.start(Fe),R.stop(Fe+.55)})},hablan:t=>d("inv-on").toggleAttribute("data-habla",t.length>0)},Zt)),lt=Di({movil:l,correo:(...t)=>tt.correo(...t),
empieza:()=>Ea.empieza(),cuentas:()=>Ea.cuentas(),mira:()=>({fase:b,desde:N,cedida:K,flujo:!!le,mudo:j,pausa:b==="graba"&&Ta.enPausa(),fuera:!!te,cancion:va.cancion(),fondo:ha.son.fondo(),efecto:ha.activa()==="natural"?"":
ha.nombre(),titulo:rt&&b!=="graba"?rt.title:p.titulo,habla:p.habla,habla1:!!le&&!j&&Date.now()-Xe<900,suena:!!va.cancion()||!!ha.son.fondo(),ellos:Ze,oyentes:Be&&Be.listeners?Be.listeners.current||0:null})}),Ct=Oi(Object.
assign({pide:Wa.pide,enviar:Wa.enviar,buscar:Wa.buscar,entrar:Wa.entrar,misProgramas:t=>Wa.abrir(t),oirPrograma:Wa.oirlo,aReportes:()=>Va("reportes"),hizo:(...t)=>lt.hizo(...t),zona:()=>Be&&Be.station&&Be.station.timezone||
"America/Chicago",np:()=>Be,yo:()=>({fase:b}),seVe:()=>v.dataset.vista==="radio"},Zt)),ja=(t,A)=>{t.textContent!==A&&(t.textContent=A)};function La(t,A){let R=d("dice");ja(R,t),R.dataset.tono=A||""}function kt(t,A){let R=d(
"entrada-dice");R.hidden=!t,ja(R,t),R.dataset.tono=A||""}let Yi={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},so={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},yn="e\
fectos";function Va(t){t==="sonidos"?t=yn:so[t]==="sonidos"&&(yn=t);let A=so[t]||t;t==="guion"||t==="musica"?Ot("centro",t):(t==="mensajes"||A==="sonidos")&&Ot("derecha",t==="mensajes"?t:"sonidos"),v.dataset.vista!==t&&(v.
dataset.vista=t,v.querySelectorAll("[data-ver]").forEach(R=>{R.dataset.ver===A?R.setAttribute("aria-current","page"):R.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),v.querySelectorAll(".c\
b-lados button").forEach(R=>R.setAttribute("aria-pressed",String(R.dataset.lado===yn))),v.querySelectorAll("[data-espacio]").forEach(R=>{R.dataset.espacio===(wn()?t:"mic")?R.setAttribute("aria-current","page"):R.removeAttribute(
"aria-current")}),t==="separadores"&&va.precargar(),t==="efectos"&&(ue(),ha.son.preparar()),t==="radio"&&Ct.abrir(),En()}function Ot(t,A){v.dataset[t]=A,v.querySelectorAll("[data-"+t+"]").forEach(R=>{R!==v&&R.setAttribute(
"aria-pressed",String(R.dataset[t]===A))}),En()}function wn(){return v.dataset.vista==="radio"||v.dataset.vista==="reportes"}let En=()=>{tt.mostrar(window.innerWidth<900||wn()?[v.dataset.vista]:[v.dataset.centro,v.dataset.
derecha]),Kt()};function Kt(){let t=window.visualViewport,A=window.innerHeight,R=window.innerWidth<900&&!!t&&t.scale<1.1&&A-t.height>130&&["guion","mensajes","reportes"].includes(v.dataset.vista);v.dataset.teclado=String(
R);let me=R?t.offsetTop:v.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,Fe=R?A-t.offsetTop-t.height:A-v.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;v.style.setProperty("--a\
rriba",Math.round(v.dataset.pantalla==="true"&&!R?0:me)+"px"),v.style.setProperty("--abajo",Math.round(Math.max(0,Fe))+"px")}function Fa(t,A){let R=d("falta");if(R.hidden=!t,R.dataset.bien="false",ja(R,t),A){Va(Yi[A]);let me=d(
A);me.scrollIntoView({block:"center",behavior:Ua?"auto":"smooth"}),setTimeout(()=>me.focus({preventScroll:!0}),Ua?0:350)}}let lo=0;function Nt(t,A){Fa(t),d("falta").dataset.bien=String(A),clearTimeout(lo),lo=setTimeout(()=>{
d("falta").textContent===t&&Fa("")},A?8e3:25e3)}let It=null;function gt(t,A,R){d("hoja").hidden&&(It=document.activeElement),d("hoja-t").textContent=t,d("hoja-c").innerHTML=A;let me=d("hoja-b");me.textContent="",(R||[["E\
ntendido",$a,"fuerte"]]).forEach(([Fe,Qe,ia])=>{let pa=document.createElement("button");pa.type="button",pa.textContent=Fe,pa.className=ia==="fuerte"?"cb-fuerte":"cb-suave",pa.onclick=Qe,me.appendChild(pa)}),d("hoja").hidden=
!1,document.documentElement.classList.add("cb-tapado"),me.lastChild.focus({preventScroll:!0})}function $a(){d("hoja").hidden=!0,bn(!1),It&&It.focus&&It.focus({preventScroll:!0})}function Aa(){let t=b==="aire",A=t||b==="v\
olviendo",R=b==="graba",me=R&&Ta.enPausa(),Fe=Ta.para()==="grabar";v.dataset.fase=b,v.dataset.pausa=String(me),d("para").hidden=b!=="lista",v.dataset.mic=le?j?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",A),ja(d("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:me?"En pausa":"Grabando"}[b]),d("reloj").hidden=!A&&!R;let Qe=d("mic");Qe.querySelector(".cb-\
i").innerHTML=(le?j:k)?fa.micno:fa.mic;let ia=s?"Abriendo…":le?A||R?j?"Hablar":"Silenciar":"Cerrar":k||R?"Abrir micrófono":"Probar micrófono";ja(Qe.querySelector("b"),ia),d("prueba").hidden=!le||b!=="lista"||Fe,d("li\
stos").hidden=b!=="lista"||Fe,ja(d("m-donde"),A?"Sale al aire":R?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),d("m-donde").classList.toggle("cb-sale",A||R),qe||Ke(ce?"Parar la prueba":"Grabar 6 segundos y \
oírme");let pa=d("aire");pa.classList.toggle("cb-fin",b!=="lista"),ja(pa.querySelector("b"),b==="lista"?Fe?"Empezar a grabar":"Salir al aire":b==="conectando"?"Cancelar":"Terminar"),ja(pa.querySelector("small"),b==="lis\
ta"?Fe?"No sale al aire":"Te escucharán en toda la radio":b==="conectando"?"Todavía no te oyen":R?"Para oírla y guardarla":"La radio sigue con su programación"),d("cambiar").hidden=!t,d("p-entrada").hidden=A,d("entra\
da-bien").hidden=!Ge,["kbps","copia"].forEach(Na=>{d(Na).disabled=A}),v.querySelectorAll("[data-modo]").forEach(Na=>Na.setAttribute("aria-pressed",String(Na.dataset.modo===p.modo))),Jt(),Xt(),ka.pintar(),ha.pintar(),Bt(),
co();let Ma=d("titulo").value.trim(),Da=d("habla").value.trim();ja(d("a-prog"),Ma?[Ma,Da].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),tt.estado()}let co=()=>{let t=Ea.esperan(),A=(t.length?t[0].nombre+
" quiere entrar · ":"")+(gn?"("+gn+") ":"")+(b==="aire"||b==="volviendo"?"● AL AIRE · Cabina":b==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==A&&(document.title=A)};function Bt(){
let t=Zi(),A=t!=null&&t<=10;if(A){if(pe||(pe=Date.now(),vn([60,80,60])),t<=3.6&&er(t),Ee&&Date.now()>=Ee){uo();return}}else pe&&(pe=0,fo());v.querySelectorAll("[data-abre]").forEach(Ra=>{Ra.hidden=!A,A&&ja(Ra.firstChild,
"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let R=b==="graba",me=b==="aire"||b==="volviendo"||R,Fe=va.queda(),Qe=j&&(Fe>0||!!va.cancion());v.querySelectorAll("[data-llave]").forEach(Ra=>{Ra.hidden=!me;let yt=String(
j);Ra.dataset.cerrado!==yt&&(Ra.dataset.cerrado=yt,Ra.firstChild.innerHTML=j?fa.micno:fa.mic);let po=Ea.privado();ja(Ra.querySelector("b"),po?"Hablan en privado":j?"Micrófono cerrado":R?"Tu voz se graba":"Te oyen"),ja(Ra.
querySelector("small"),po?"Toca para volver al programa":j?"Toca para hablar":"Toca para silenciar tu voz")});let ia=d("alfin"),pa=d("voz-on"),Ma=ha.activa();if(pa.hidden=Ma==="natural"||Ma==="locutor",ia.hidden=!me||!j||
A||!(Qe||V),ia.setAttribute("aria-pressed",String(V)),ja(ia,(V?"Hablas al terminar":"Hablar al terminar")+(pa.hidden?" la canción":"")+(V&&Fe?" · "+Math.floor(Fe/60)+":"+String(Math.floor(Fe%60)).padStart(2,"0"):"")),!pa.
hidden){let Ra=ha.nombre(),yt=/^voz/i.test(Ra)?Ra:"Voz: "+Ra;pa.dataset.t!==yt&&(pa.dataset.t=yt,pa.innerHTML=yt+fa.quitar,pa.setAttribute("aria-label",yt+". Quitar el efecto"))}let Da=d("son-on"),Na=ha.son.fondo();if(Da.
hidden=!Na&&!ha.son.largo(),!Da.hidden){let Ra=Na?"Fondo: "+Na.n:"Parar sonidos";Da.dataset.t!==Ra&&(Da.dataset.t=Ra,Da.innerHTML=Ra+fa.quitar,Da.setAttribute("aria-label",Na?Ra+". Quitar":Ra))}let Za=d("inv-on"),ct=Ea.dentro();
Za.hidden=!ct.length||v.dataset.vista==="mic"||window.innerWidth>=900,Za.hidden||(ja(Za.firstChild,Array.from(ct[0].nombre)[0].toUpperCase()),ja(Za.lastChild,ct.length>1?ct[0].nombre+" y "+(ct.length-1)+" más":ct[0].nombre));
let ar=+!d("llega").hidden+ +!d("secreto").hidden;d("chips").hidden=ia.hidden&&pa.hidden&&Da.hidden&&Za.hidden,v.dataset.extra=ar?"3":String(Math.min(2,(A?2:+!d("chips").hidden)+ +!d("mini").hidden))}setInterval(()=>{lt.
tic(),Bt(),tt.estado();let t=new Date;if(ja(d("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),Wt(),b==="lista"&&(Xt(),Xi()),N||b==="graba"){let me=Bi(N?(Date.
now()-N)/1e3:Ta.dura());ja(d("reloj"),me),ja(d("vivito"),me),N||Ta.pintar()}let A=d("senal"),R=ee&&ee.ws?ee.ws.bufferedAmount:0;if(A.hidden=b!=="aire",b==="aire"){let me=R>p.kbps*125*4;ja(A,me?"Internet lento: puede cort\
arse":"Conexión buena"),A.dataset.tono=me?"mal":"bien"}},500);function Xi(){let t=!!d("clave").value;try{t=t||d("clave").matches(":-webkit-autofill")}catch{}let A={mic:!!le&&D||k,titulo:!!d("titulo").value.trim(),clave:Ge||
t&&!!d("usuario").value.trim()};v.querySelectorAll("[data-ir]").forEach(R=>{let me=String(A[R.dataset.ir]);R.dataset.si!==me&&(R.dataset.si=me,R.setAttribute("aria-label",R.textContent+(A[R.dataset.ir]?": listo":": falta")))})}
function Xa(t){!t&&Ea.privado()&&(Ea.secreto(!1),!j)||(V=!1,Ee=pe=0,fo(),j=t,Se&&O(ma,t?0:1,.012),oa=0,va.alDia(),Aa())}let Sn=()=>!document.hidden||ka.oye(),Zi=()=>{if(!V||!j||!Sn())return null;if(Ee)return Math.max(0,(Ee-
Date.now())/1e3);let t=va.queda();return t>0?t:null};function uo(){Xa(!1),U(b==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),vn([220])}function Ki(){if(V){if(!Sn()){
V=!1,te&&(te.cerro=!0),Bt();return}pe&&Date.now()-pe>3500?uo():(Ee=Date.now()+5e3,pe=pe||Date.now(),Bt())}}function fo(){if(de){try{de.disconnect()}catch{}de=null}}function er(t){de||!G||!ka.oye()||(de=Se.createGain(),de.
gain.value=.14,de.connect(G),[3,2,1].forEach(A=>{let R=Se.currentTime+t-A;if(R<Se.currentTime)return;let me=Se.createOscillator(),Fe=Se.createGain();me.frequency.value=A>1?880:1320,Fe.gain.setValueAtTime(0,R),Fe.gain.linearRampToValueAtTime(
1,R+.01),Fe.gain.exponentialRampToValueAtTime(.001,R+.16),me.connect(Fe),Fe.connect(de),me.start(R),me.stop(R+.18)}))}v.querySelectorAll("[data-abre-ya]").forEach(t=>{t.onclick=()=>Xa(!1)}),v.querySelectorAll("[data-abre\
-no]").forEach(t=>{t.onclick=()=>{Xa(!0),U("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Tn=()=>{le?Xa(!j):d("mic").click()};if(v.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=Tn}),d("inv-on").
onclick=()=>Va("mic"),v.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>Va(t.dataset.espacio)}),d("alfin").onclick=()=>{V=!V,va.alDia(),Bt()},d("voz-on").onclick=()=>ha.quitar(),d("son-on").onclick=()=>{ha.son.
largo()&&!ha.son.fondo()?ha.son.pararTodo():ha.son.pararFondo()},d("e-probar").onclick=()=>ya(),d("mic").onclick=async()=>{if(!le){await Z()&&(k=!1,b==="graba"&&Xa(!1),Aa(),La("Habla para probar: el fuego se mueve con tu\
 voz.","bien"),ka.abierto());return}if(b==="lista"){r(),ka.cerrado(),k=!0,La("Micrófono cerrado: si sales así, no te oyen."),Aa();return}Tn()},d("aire").onclick=be,d("grabarme").onclick=ya,d("entrada").addEventListener(
"submit",t=>{t.preventDefault(),M()}),d("ver").onclick=t=>{let A=d("clave"),R=A.type==="password";A.type=R?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(R)),t.currentTarget.setAttribute("aria-label",
R?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>d(t).addEventListener("input",()=>{Ge=!1,d("entrada-bien").hidden=!0,kt(t==="usuario"&&/@/.test(d("usuario").value)?"Ese parece el usuario del pane\
l. Aquí va el de locutor.":"","ojo"),Fa("")})),d("titulo").addEventListener("input",()=>{p.titulo=d("titulo").value,T(),Fa(""),Jt()}),d("habla").addEventListener("input",()=>{p.habla=d("habla").value,T()}),d("cambiar").
onclick=()=>{mt(),ao(),p.emisiones&&p.emisiones[0]&&(Object.assign(p.emisiones[0],{t:p.titulo,h:p.habla}),T());let t=d("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},
d("cual").onchange=t=>{w=t.target.value,la=0,ca=o.has(t.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),le&&Z()},v.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=
()=>{p.modo=t.dataset.modo,T(),m(),Aa(),le&&Z()}}),d("vol").oninput=t=>{p.vol=Number(t.target.value),T(),Se&&O(Oe,p.vol/100)},d("kbps").onchange=t=>{p.kbps=Number(t.target.value),T()},d("copia").onchange=t=>{p.copia=t.target.
checked,T()},d("anuncia").onchange=t=>{p.anuncia=t.target.checked,T()},v.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>Va(t.dataset.ver)}),v.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>Va(t.
dataset.lado)}),["centro","derecha"].forEach(t=>v.querySelectorAll(".cb-pest [data-"+t+"]").forEach(A=>{A.onclick=()=>Ot(t,A.dataset[t])})),v.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&
["programa","radio","reportes"].includes(v.dataset.vista)&&(t.preventDefault(),Va("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Kt);t.observe(v.querySelector(".cb-barra")),t.observe(v.querySelector(".cb-alto"))}
window.addEventListener("resize",En),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Kt)),v.querySelectorAll("[data-ir]").forEach(t=>{t.onclick=()=>{t.dataset.ir==="mic"?(Va(
"mic"),le||d("mic").click()):Fa("",t.dataset.ir)}}),v.addEventListener("click",t=>{let A=t.target.closest("[data-hoja]");if(A){let[R,me]=as(e)[A.dataset.hoja];gt(R,me)}else t.target.id==="cb-hoja"&&b!=="conectando"&&$a()}),
document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!d("hoja").hidden&&b!=="conectando"){$a();return}if(d("hoja").hidden&&(Ta.tecla(t)||Wa.tecla(t)||Ea.tecla(t)||Ct.tecla(t))||Ta.abierta()||Wa.abierta()||Ea.abierta()||
Ct.abierta())return;let A=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",R=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!A&&d("hoja").hidden;if((t.key==="m"||t.key==="M")&&
R&&!t.repeat&&le&&b!=="lista"){Tn();return}if((t.key==="p"||t.key==="P")&&R&&!t.repeat&&b==="graba"){Ta.alternar();return}if((t.key==="e"||t.key==="E")&&R&&le){ha.tecla(!0);return}if(t.shiftKey&&R&&!t.repeat&&!va.abierta()&&
/^Digit[1-9]$/.test(t.code)){t.preventDefault(),ha.son.favorito(Number(t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&d("hoja").hidden&&(va.abierta()||!A)&&va.tecla(t)||va.abierta()||(t.key==="o"||t.key===
"O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&d("hoja").hidden&&ka.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&ha.tecla(!1)}),
window.addEventListener("blur",()=>ha.tecla(!1)),I(),d("titulo").value=p.titulo||"",d("habla").value=p.habla||"",d("vol").value=p.vol,d("kbps").value=String(p.kbps),d("copia").checked=p.copia!==!1,d("anuncia").checked=p.
anuncia!==!1,p.usuario&&(d("usuario").value=p.usuario,d("usuario").autocomplete="username",d("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.
test(location.hostname)&&La("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo"),Ot("centro","musica"),Ot("derecha","sonidos"),Aa(),Mt(),setTimeout(()=>{tt.abrir("mensajes"),Ea.mira()},1200),
window.__afCabina={fase:()=>b,mudo:()=>j,confirmada:()=>oe,nivel:()=>he,sale:()=>F,mesa:()=>va._(),efectos:()=>ha._(),parar:()=>ha.son.pararTodo(.1),audifonos:()=>ka._(),ausencia:()=>st._(),marcos:()=>tt._(),grabadora:()=>Ta.
_(),programas:()=>Wa._(),invitados:()=>Ea._(),diario:()=>lt._(),radio:()=>Ct._(),opciones:()=>Object.assign({},p)}}var Kn="af:escribenos",eo="af:escribenos:mas";var Ui=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],ts="Escribe tu respuesta",ns={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},Hi='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',os='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',is='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',rs='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',ss=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${rs}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${Ui.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${Hi}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${is}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function Fi(e){let a=document.documentElement,i={},E=Y=>{try{return localStorage.getItem(Y)||i[Y]||""}catch{return i[Y]||""}},l=(Y,ge)=>{i[Y]=ge;try{ge?localStorage.setItem(Y,ge):localStorage.removeItem(Y)}catch{}},
z=E(Kn),S={};try{S=JSON.parse(E(eo)||"{}")||{}}catch{}let u=Y=>{Object.assign(S,Y),l(eo,JSON.stringify(S))},v=null,d=!1,p="saludo",T={},b=new Map,K=0,k=new Set,V=0,Ee=!1,pe=!1,de=600,G=!0,te={},j=!1,N=null,y=Y=>v.querySelector(
Y),P=()=>window.innerWidth<760;function re(Y,ge,ae){let le=new AbortController,ke=setTimeout(()=>le.abort(),15e3),s={};return z&&(s["X-Conversacion"]=z),ge&&(s["Content-Type"]="application/json"),fetch(e.api+(ae||""),{method:Y,
mode:"cors",credentials:"omit",cache:"no-store",headers:s,body:ge?JSON.stringify(ge):void 0,signal:le.signal}).then(D=>(D.status===204?Promise.resolve({}):D.json().catch(()=>({}))).then(H=>{if(!D.ok){let w=new Error(H.message||
"No se pudo. Prueba otra vez en un momento.");throw w.suyo=!0,w}return H})).finally(()=>clearTimeout(ke))}let Ce=()=>{let Y=0;return b.forEach(ge=>{Y=Math.max(Y,ge.id)}),Y},oe=()=>{let Y=0;return b.forEach(ge=>{!ge.mio&&
ge.id>(S.visto||0)&&Y++}),Y};function ee(Y,ge){ge&&(b=new Map);let ae=oe();if((Y.mensajes||[]).forEach(le=>b.set(le.id,le)),K=Y.vistoHasta||0,k=new Set(Y.atendidos||[]),Y.maximo&&(de=Y.maximo),G=Y.abierto!==!1,v){y(".af-\
c-saludo").textContent=Y.saludo||"";let le=y(".af-c-preg"),ke=le.hidden?"":le.querySelector("span").textContent;le.hidden=!Y.pregunta||!G,le.querySelector("span").textContent=Y.pregunta||"",!Y.pregunta&&p==="opinion"&&Se(
"saludo"),Y.pregunta&&Y.pregunta!==ke&&d&&Ne(),!S.nombre&&Y.nombre&&u({nombre:Y.nombre,lugar:Y.lugar||""}),Ze()}oe()>ae&&!d&&e.aviso("Te contestaron en la radio"),se()}function xe(Y){if(clearTimeout(V),Ee||document.hidden)
return Ge();Ee=!0;let ge=Ce();re("GET",null,!Y&&ge?"?desde="+ge:"").then(ae=>{ee(ae,Y),d&&Ye("")},ae=>{d&&Y&&!b.size&&Ye(navigator.onLine===!1?"Este equipo está sin internet.":ae.suyo?ae.message:"No se pudo abrir la con\
versación. Seguimos intentando.")}).then(()=>{Ee=!1,Ge()})}function Ge(){if(clearTimeout(V),document.hidden)return;let Y=d?6e3:z&&Date.now()-(S.escribio||0)<108e5?3e4:0;Y&&(V=setTimeout(xe,Y))}let Be=Y=>{let ge=new Date(
Y),ae=ge.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return ge.toDateString()===new Date().toDateString()?ae:ge.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+ae},Ye=Y=>{let ge=y(".af-c-\
mal");ge.hidden=!Y,ge.textContent=Y||""},Le=()=>{let Y=y(".af-c-lista");return Y.scrollHeight-Y.scrollTop-Y.clientHeight<60},Ne=()=>{let Y=y(".af-c-lista");Y.scrollTop=Y.scrollHeight};function Ze(){let Y=Le(),ge=y(".af-c\
-mens"),ae=[...b.values()].sort((ke,s)=>ke.id-s.id),le=JSON.stringify([ae.map(ke=>ke.id),K,[...k],te]);if(y(".af-c-fuera").hidden=!ae.length,y(".af-c-pie").hidden=!G,ge.dataset.huella!==le){ge.dataset.huella=le,ge.textContent=
"";for(let ke of ae){let s=document.createElement("div"),D=document.createElement("p"),H=document.createElement("small");if(s.className="af-c-m "+(ke.mio?"mio":"suyo"),D.textContent=ke.texto,H.textContent=ke.mio?[ns[ke.tipo]||
"",Be(ke.cuando),k.has(ke.id)?"Atendido":ke.id<=K?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Be(ke.cuando),s.append(D,H),ge.append(s),te[ke.id]){let w=document.createElement("p");w.className="af-c-urg\
e",/988/.test(te[ke.id])?w.innerHTML=Hi:w.textContent=te[ke.id],ge.append(w)}}Y&&Ne()}}function se(){let Y=document.getElementById("af-escribe"),ge=d?0:oe();if(!Y)return;Y.classList.toggle("af-nuevo",!!ge);let ae=Y.querySelector(
"small"),le=ge?"Te contestaron. Toca para leer":"Saluda o pide oración";ae.textContent!==le&&(ae.textContent=le)}function $e(){let Y=document.getElementById("af-envivo"),ge=a.classList.contains("af-envivo")&&Y&&!Y.hidden?
[Y.querySelector("b"),Y.querySelector("span")].map(ke=>ke?ke.textContent.trim():"").filter(Boolean).join(" · "):"",ae=ge?"En vivo: "+ge:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",le=document.getElementById(
"af-c-sub");le.textContent!==ae&&(le.textContent=ae),v.classList.toggle("af-c-suena",e.sonando())}function Se(Y){p=Y,v.querySelectorAll("[data-tipo]").forEach(ae=>ae.setAttribute("aria-pressed",String(ae.dataset.tipo===Y)));
let ge=Ui.find(ae=>ae[0]===Y);y("textarea").placeholder=ge?ge[2]:ts,y(".af-c-pie > .af-c-urge").hidden=Y!=="oracion",y("select").value=T[Y]||(Y==="oracion"?"no":"nombre"),y(".af-c-preg").classList.toggle("on",Y==="opinio\
n"),Le()&&requestAnimationFrame(Ne)}function Q(){let Y=S.sabe&&!j;y(".af-c-quien").hidden=!!Y,y(".af-c-soy").hidden=!Y,y(".af-c-soy span").textContent=[S.nombre,S.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",
y(".af-c-soy button").textContent=S.nombre?"Cambiar":"Poner mi nombre",y("[name=nombre]").value=S.nombre||"",y("[name=lugar]").value=S.lugar||""}function ie(){let Y=y("textarea");Y.style.height="auto",Y.style.height=Math.
min(Y.scrollHeight,132)+"px";let ge=Y.value.length,ae=y(".af-c-van");ae.hidden=ge<de-100,ae.textContent=ge>de?"Te pasaste por "+(ge-de)+" letras.":"Te quedan "+(de-ge)+" letras.",ae.classList.toggle("mucho",ge>de)}function W(){
let Y=window.visualViewport;if(!Y||!d)return;let ge=P()&&window.innerHeight-Y.height>130&&Y.scale<1.1;v.classList.toggle("af-c-teclado",ge),v.style.setProperty("--abajo",ge?Math.max(0,window.innerHeight-Y.height-Y.offsetTop)+
"px":"0px"),v.style.setProperty("--alto",ge?Math.round(Y.height-6)+"px":""),ge&&Ne()}function Te(){let Y=y("textarea"),ge=Y.value.trim();if(pe)return;if(!ge){Ye("Escribe algo primero."),Y.focus();return}if(ge.length>de)return;
if(!z){let ke=crypto.getRandomValues(new Uint8Array(32));z=btoa(String.fromCharCode(...ke)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),l(Kn,z)}let ae=y("[name=nombre]").value.trim(),le=y("[name=lugar]").value.
trim();pe=!0,v.classList.add("af-c-manda"),Ye(""),re("POST",{texto:ge,tipo:p,nombre:ae,lugar:le,lectura:y("select").value,web:y(".af-c-web").value}).then(ke=>{ke.mensaje&&(b.set(ke.mensaje.id,Object.assign({mio:!0,tipo:p,
texto:ge,cuando:new Date().toISOString()},ke.mensaje)),ke.ayuda&&(te[ke.mensaje.id]=ke.ayuda)),Y.value="",u({escribio:Date.now(),nombre:ae,lugar:le,sabe:!0}),j=!1,Q(),ie(),p==="opinion"&&Se("saludo"),Ze(),Ne()},ke=>Ye(ke.
suyo?ke.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{pe=!1,v.classList.remove("af-c-manda"),Ge()})}
function _e(Y){let ge=y(".af-c-fuera");if(Y==="pide"){ge.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',Ne();return}
let ae=()=>{ge.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(Y==="no")return ae();re("DELETE").then(()=>{z="",l(Kn,""),S={},l(eo,""),b=new Map,te={},ae(),Q(),Ze(),se(),e.aviso("\
Tu conversación se borró")},le=>{ae(),Ye(le.suyo?le.message:"No se pudo borrar. Prueba otra vez.")})}function Oe(){let Y=document.createElement("div");Y.innerHTML=ss,v=Y.firstElementChild,document.body.append(v);let ge=document.
createElement("div");ge.id="af-c-sombra",ge.onclick=aa,v.before(ge),v.addEventListener("click",ae=>{let le=ae.target.closest("button");le&&(le.classList.contains("af-c-x")?aa():le.classList.contains("af-c-radio")?(e.tocar(),
setTimeout($e,300)):le.dataset.tipo?(Se(le.dataset.tipo),P()||y("textarea").focus()):le.dataset.borra?_e(le.dataset.borra):le.parentNode.classList.contains("af-c-preg")?(Se("opinion"),y("textarea").focus()):le.parentNode.
classList.contains("af-c-soy")&&(j=!0,Q(),y("[name=nombre]").focus()))}),y("form").addEventListener("submit",ae=>{ae.preventDefault(),Te()}),y("textarea").addEventListener("input",()=>{ie(),Ye("")}),y("textarea").addEventListener(
"keydown",ae=>{ae.key==="Enter"&&!ae.shiftKey&&!ae.isComposing&&!P()&&(ae.preventDefault(),Te())}),y("select").addEventListener("change",()=>{T[p]=y("select").value}),v.addEventListener("keydown",ae=>{ae.key==="Escape"&&
(ae.stopPropagation(),aa())}),window.visualViewport&&["resize","scroll"].forEach(ae=>window.visualViewport.addEventListener(ae,W)),Se("saludo"),Q()}function Ae(){if(d)return;v||Oe(),N=document.activeElement,d=!0;let Y=document.
getElementById("af-toast");Y&&Y.classList.remove("show"),v.hidden=!1,a.classList.add("af-chat-abierto"),$e(),Ze(),Ne(),se(),W(),P()?v.querySelector(".af-c-x").focus({preventScroll:!0}):y("textarea").focus(),na(),xe(!0)}function aa(){
d&&(na(),d=!1,v.hidden=!0,a.classList.remove("af-chat-abierto"),se(),Ge(),N&&N.focus&&N.focus({preventScroll:!0}))}function na(){let Y=Ce();Y>(S.visto||0)&&u({visto:Y})}function ma(){if(document.getElementById("af-escrib\
e"))return;let Y=document.querySelector(".public-page .radio-control-play-button");if(!Y)return;let ge=document.createElement("button");ge.id="af-escribe",ge.type="button",ge.innerHTML=os+'<span><b>Escríbenos</b><small>S\
aluda o pide oración</small></span><i aria-hidden="true"></i>',ge.onclick=Ae,Y.after(ge),se()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(V);return}(d||z&&Date.now()-(S.escribio||
0)<108e5)&&xe()}),setInterval(()=>{d&&($e(),na())},1e3),z&&xe(!0),{poner:ma,abrir:Ae,cerrar:aa,abierta:()=>d,ocupado:()=>d||!!(v&&y("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var r="";try{var g=location.ancestorOrigins;g&&g.length&&(r=g[0])}catch{}if(!r)try{r=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(r)?r:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(r){r.preventDefault(),window.__afInstallPrompt=
r;var g=document.getElementById("af-cta-install");g&&g.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),E=/[?&]afforce=1/.test(location.search),l=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);l&&document.documentElement.classList.add("af-account");var z="Vol\
vemos en un momento";l||(function(){var r=window.vueComponent;function g(J){return typeof J!="function"?J:function(n,h){try{h.locale="es_ES",h.localeShort="es",h.localeWithDashes="es-US";var C=h.componentProps&&h.componentProps.
player;C&&!C.offlineText&&(C.offlineText=z)}catch{}return J.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return r},set:function(J){r=g(J)}}),r&&(window.vueComponent=
r)}catch{}})();var S=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=S&&/[?&]original=1/.test(location.search),v=S&&!u,d=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),p=!l&&/^(embed|history|embed-requests)$/.test(d),T=!l&&/^(podcasts?|ondemand)(\/|$)/.test(d);if(p?document.documentElement.classList.add("af-widget"):T?document.documentElement.classList.add("af-segunda"):!l&&!S&&
document.documentElement.classList.add("af-radio"),d==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(v){document.documentElement.classList.add("af-cabina");var b=function(){var r=document.
getElementById("webdj");return r&&(r.id="webdj-original",r.hidden=!0),!!r};if(!b()){var K=new MutationObserver(function(){b()&&K.disconnect()});K.observe(document.documentElement,{childList:!0,subtree:!0})}}var k=(function(){
try{return window.self!==window.top}catch{return!0}})();k&&document.documentElement.classList.add("af-embedded");var V=!k&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);V&&document.documentElement.classList.add("af-standalone");var Ee=!1;if(k){window.addEventListener("message",function(r){if(!(r.source!==window.parent||r.origin!==e.webOrigin)){var g=r.data;g&&g.af==="web"&&g.tipo===
"hola"&&(Ee=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function pe(r){if(!Ee)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:r},e.webOrigin),!0}catch{return!1}}
function de(r){try{window.open(r,"_blank","noopener")}catch{}}(function(){var r=document.querySelector('meta[name="theme-color"]');r||(r=document.createElement("meta"),r.name="theme-color",document.head.appendChild(r)),r.
content=e.themeColor,l||(document.title=S?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var G=(function(){var r,g,J,n,h=0,C=!1,q=0,I=0,$,_,U,fe,Me,he=[],Ie=0,we=.75,Xe=.75,oa=12,ra=new Float32Array(
oa*3),_a=1e3/30,xa=!1,qa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ga=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+oa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+oa+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function Pa(De,qe){var ce=g.createShader(De);return g.shaderSource(ce,qe),g.compileShader(ce),g.getShaderParameter(ce,g.COMPILE_STATUS)?ce:(console.warn("[af13]",g.getShaderInfoLog(ce)),null)}function Ua(){var De=Pa(g.
VERTEX_SHADER,qa),qe=Pa(g.FRAGMENT_SHADER,ga);if(!De||!qe||(J=g.createProgram(),g.attachShader(J,De),g.attachShader(J,qe),g.linkProgram(J),!g.getProgramParameter(J,g.LINK_STATUS)))return!1;g.useProgram(J);var ce=g.createBuffer();
g.bindBuffer(g.ARRAY_BUFFER,ce),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);var Ke=g.getAttribLocation(J,"p");return g.enableVertexAttribArray(Ke),g.vertexAttribPointer(Ke,2,g.FLOAT,
!1,0,0),$=g.getUniformLocation(J,"uTime"),_=g.getUniformLocation(J,"uTrail"),U=g.getUniformLocation(J,"uAspect"),fe=g.getUniformLocation(J,"uBoost"),n=g.createTexture(),g.bindTexture(g.TEXTURE_2D,n),g.texImage2D(g.TEXTURE_2D,
0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,bo()),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),
g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.uniform1i(g.getUniformLocation(J,"uMask"),0),g.enable(g.BLEND),g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA),!0}function c(De){if(Me=De,r=document.createElement(
"canvas"),r.id="af-firetext-canvas",g=r.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!g||!Ua())return g=null,!1;De.appendChild(r),L(),window.addEventListener("resize",L,{passive:!0}),r.addEventListener(
"webglcontextlost",function(ce){ce.preventDefault(),xa=!0,ve(),Me.classList.remove("af-arde")}),r.addEventListener("webglcontextrestored",function(){xa=!1,Ua()&&(L(),a?Ve():document.hidden||ne())});function qe(ce,Ke){var ya=Me.
getBoundingClientRect(),Ue=(ce-ya.left)/ya.width,ea=1-(Ke-ya.top)/ya.height;Ue<-.1||Ue>1.1||ea<-.1||ea>1.1||(he.unshift({x:Ue,y:ea,s:1}),he.length>oa&&(he.length=oa),Ie=performance.now())}return window.addEventListener("\
pointermove",function(ce){qe(ce.clientX,ce.clientY)},{passive:!0}),window.addEventListener("touchmove",function(ce){var Ke=ce.touches[0];Ke&&qe(Ke.clientX,Ke.clientY)},{passive:!0}),!0}function L(){if(r){var De=Math.min(
window.devicePixelRatio||1,i?3:2),qe=r.clientWidth||700,ce=r.clientHeight||350;r.width=Math.round(qe*De),r.height=Math.round(ce*De),g.viewport(0,0,r.width,r.height),U&&(g.useProgram(J),g.uniform1f(U,qe/ce))}}function F(De){
if(C&&(E?h=setTimeout(function(){F(performance.now())},50):h=requestAnimationFrame(F),!(!E&&De-I<_a))){I=De,q||(q=De);var qe=(De-q)/1e3;we+=(Xe-we)*.06,De-Ie>2200&&(he.unshift({x:.5+.38*Math.sin(qe*.5),y:.62+.18*Math.sin(
qe*.33+1.7),s:.6}),he.length>oa&&(he.length=oa));for(var ce=0;ce<oa;ce++){var Ke=he[ce];Ke?(Ke.s*=.945,ra[ce*3]=Ke.x,ra[ce*3+1]=Ke.y,ra[ce*3+2]=Ke.s):ra[ce*3+2]=0}g.uniform1f($,qe),g.uniform1f(fe,we),g.uniform3fv(_,ra),g.
drawArrays(g.TRIANGLE_STRIP,0,4),Me.classList.add("af-arde")}}function ne(){C||!g||xa||(C=!0,I=0,E?h=setTimeout(function(){F(performance.now())},30):h=requestAnimationFrame(F))}function ve(){E||(C=!1,h&&(cancelAnimationFrame(
h),clearTimeout(h)),h=0)}function Ve(){!g||xa||(g.uniform1f($,6),g.uniform1f(fe,.9),ra[0]=.5,ra[1]=.6,ra[2]=.9,g.uniform3fv(_,ra),g.drawArrays(g.TRIANGLE_STRIP,0,4),Me.classList.add("af-arde"))}return{mount:function(De){
De.setAttribute("role","img"),De.setAttribute("aria-label","Avivando el Fuego"),De.innerHTML=An("grande");var qe=!1;try{qe=c(De)}catch{}qe&&(a?Ve():ne())},play:function(){a||ne()},pause:ve,setIntensity:function(De){Xe=.55+
Math.max(0,Math.min(1,De))*.75}}})(),te=(function(){var r=28,g=[],J,n=0,h=!1,C=0;function q($){J=document.createElement("div"),J.id="af-viz";for(var _=0;_<r;_++){var U=document.createElement("span");U.className="af-viz-b\
ar",J.appendChild(U),g.push(U)}$.appendChild(J)}function I(){if(h){var $=0;C+=.06;for(var _=0;_<r;_++){var U=.45+.4*Math.sin(C+_*.5)*Math.sin(C*.7+_);U=.15+Math.abs(U)*.85,g[_].style.transform="scaleY("+U.toFixed(3)+")",
$+=U}G.setIntensity($/r||0),E?n=setTimeout(I,90):n=requestAnimationFrame(I)}}return{mount:function($){q($)},play:function(){h||(h=!0,I())},pause:function(){E||(h=!1,n&&(cancelAnimationFrame(n),clearTimeout(n)),n=0)}}})();
function j(r){var g=document.createElement("div");return g.innerHTML=r.trim(),g.firstChild}var N='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\
 aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',y='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" st\
roke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',P='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',re='<svg viewBox="0 0 24 24" fill="none\
" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/\
><circle cx="18" cy="13.5" r="1"/></svg>',Ce='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2\
 3a7 7 0 0 0 9.8 9.8z"/></svg>',oe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="a\
f-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+re+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="\
noopener">'+N+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+y+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+P+"<span>Instalar app</span></button></div></header>",ee='\
<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3\
><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',xe='<div id="af-inst" class="af\
-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en t\
u pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pa\
ne" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Aña\
dir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añad\
ir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</stro\
ng> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ge='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="1\
5">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></di\
v><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Be='<div id="af-toast" role="status" aria-live="polite"></div>',Ye='<section id="af-games" role="dialog" aria-modal="true" \
aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></\
b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+N+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="\
af-games-frame"></div></section>',Le=(function(){var r=[1e3,2e3,4e3,8e3,15e3,3e4],g=12e3,J=15e3,n=2e4,h="/listen/"+e.shortcode+"/",C="/hls/"+e.shortcode+"/",q={normal:[["mp3",h+"radio.mp3"],["hls",C+"aac_hifi.m3u8"],["aa\
c",h+"ligero.aac"]],ligero:[["aac",h+"ligero.aac"],["hls",C+"aac_lofi.m3u8"],["mp3",h+"radio.mp3"]]},I=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,$={},_=0;(function(){try{var He=JSON.
parse(localStorage.getItem("af:senal")||"null");He&&He.ua===navigator.userAgent&&He.no.forEach(function(We){$[We]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&($.mp3=2)})();var U=null,fe=!1,Me="idle",he=0,Ie=0,we=0,
Xe=0,oa=0,ra=0,_a=0,xa=-1,qa=0,ga=Ua(),Pa=[];function Ua(){try{var He=localStorage.getItem("af:calidad");if(He==="normal"||He==="ligero")return He}catch{}var We=navigator.connection;return We&&(We.saveData||/(^|-)(2g|3g)$/.
test(String(We.effectiveType||"")))?"ligero":"normal"}function c(){for(var He=[],We=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),da=0;da<We.length;da++)We[da]&&
He.indexOf(We[da])<0&&He.push(We[da]);return He}function L(){for(var He=q[ga],We=0;We<He.length;We++)if(!$[He[We][0]])return He[We];return $={},He[0]}function F(He){if(fe){$[L()[0]]=He;for(var We=0,da=q[ga];We<da.length;We++)
if(!$[da[We][0]]){ce();return}M()}}function ne(){var He=c(),We=L(),da=He[Ie%He.length]+We[1];return We[0]==="hls"?da:da+"?af="+Date.now()}function ve(He){Me!==He&&(Me=He,Ve())}function Ve(){for(var He=0;He<Pa.length;He++)
try{Pa[He](Me)}catch{}}function De(){return r[Math.min(Math.max(he,1)-1,r.length-1)]}function qe(){return U||(U=new Audio,U.preload="none",U.setAttribute("playsinline",""),U.addEventListener("playing",Ke),U.addEventListener(
"timeupdate",Ue),U.addEventListener("waiting",ta),U.addEventListener("stalled",ta),U.addEventListener("progress",function(){!_&&U.readyState===0&&(_=setTimeout(function(){U.readyState===0&&F(2)},I))}),U.addEventListener(
"error",function(){U.getAttribute("src")&&(fe&&L()[0]==="hls"?F(1):M())}),U.addEventListener("ended",function(){M()}),U.addEventListener("pause",X),ua(),U)}function ce(){if(clearTimeout(we),clearTimeout(Xe),clearTimeout(
_),we=_=0,!!fe){if(qe(),navigator.onLine===!1){ve("offline");return}ve(he?"reconnecting":"connecting"),qa=Date.now()+1500;try{U.pause()}catch{}U.src=ne(),_a=Date.now(),xa=-1;var He=null;try{He=U.play()}catch{}He&&He.catch&&
He.catch(function(We){if(fe){var da=We&&We.name;if(da!=="AbortError"){if(da==="NotAllowedError"){ve("tap");return}M()}}}),Xe=setTimeout(M,J),f()}}function Ke(){clearTimeout(Xe),_a=Date.now(),ve("playing"),ya(),clearTimeout(
oa),he&&(oa=setTimeout(function(){he=0,Ve()},n))}function ya(){var He=[];for(var We in $)$[We]===2&&He.push(We);try{He.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:He}))}catch{}}function Ue(){
var He=U.currentTime;He!==xa&&(xa=He,_a=Date.now(),fe&&(Me==="buffering"||Me==="reconnecting"||Me==="connecting")&&!U.paused&&ve("playing"))}var ea=0;function ta(){ea||!fe||Me!=="playing"||U.readyState>2||(ea=setTimeout(
function(){ea=0,fe&&Me==="playing"&&U.readyState<3&&ve("buffering")},450))}function f(){clearInterval(ra),ra=setInterval(function(){if(!fe){clearInterval(ra),ra=0;return}(Me==="playing"||Me==="buffering")&&Date.now()-_a>
g&&M()},2e3)}function M(){if(fe&&!(Me==="reconnecting"&&we)){clearTimeout(Xe),clearTimeout(oa),clearTimeout(_);for(var He in $)$[He]===1&&delete $[He];if(he++,Ie++,navigator.onLine===!1){ve("offline");return}ve("reconnec\
ting"),we=setTimeout(ce,De())}}function X(){!fe||Date.now()<qa||Me==="reconnecting"&&we||(clearTimeout(Xe),he++,ve("reconnecting"),we=setTimeout(ce,he<=1?1500:De()))}function be(){fe=!0,he=0,Ie=0,qe(),ce(),Ze.manejar(),Ze.
actualizar()}function Pe(){if(fe=!1,clearTimeout(we),clearTimeout(Xe),clearTimeout(oa),clearTimeout(_),clearInterval(ra),we=Xe=oa=ra=0,U){qa=Date.now()+1500;try{U.pause()}catch{}U.removeAttribute("src");try{U.load()}catch{}}
ve(U?"paused":"idle")}function ze(){fe&&Me!=="tap"?Pe():be()}function Je(He){if(!(He!=="normal"&&He!=="ligero")){try{localStorage.setItem("af:calidad",He)}catch{}He!==ga&&(ga=He,Ie=0,fe&&(he=0,ce()),Ve())}}function ua(){
if(U){var He=document.querySelector('.radio-control-volume-slider input[type="range"]');if(He){var We=Number(He.value)/(Number(He.max)||100);isFinite(We)&&(U.volume=Math.max(0,Math.min(1,We)))}var da=document.querySelector(
".radio-control-volume button");if(da){var Ba=String(da.getAttribute("aria-label")||da.getAttribute("title")||"").toLowerCase();U.muted=!!Ba&&!/^(silenciar|mute)/.test(Ba)}}}function ba(He){var We=He.closest&&He.closest(
".dropdown");if(We){var da=We.querySelector(".dropdown-toggle"),Ba=We.querySelector(".dropdown-menu");da&&(da.classList.remove("show"),da.setAttribute("aria-expanded","false")),Ba&&Ba.classList.remove("show")}}var Ca={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Oa(){var He=document.documentElement,We=fe&&
Me!=="tap";He.classList.toggle("af-sonando",We),He.classList.toggle("af-ocupado",We&&Me!=="playing");var da=document.querySelector(".radio-control-play-button");if(da){var Ba=We?"Pausar la radio":"Escuchar la radio",rt=We?
Me==="playing"?"Detener":Me==="offline"?"Sin internet":Me==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";da.getAttribute("data-af")!==rt&&da.setAttribute("data-af",rt),da.getAttribute("aria-label")!==Ba&&(da.
setAttribute("aria-label",Ba),da.setAttribute("title",Ba))}var at=document.getElementById("af-estado"),pt=document.querySelector(".radio-controls");if(!at&&pt&&(at=j('<p id="af-estado" role="status" aria-live="polite" hi\
dden></p>'),pt.insertAdjacentElement("afterend",at)),at){var At=fe?Me==="reconnecting"?he>2?"Se cortó la señal · reconectando sola (intento "+he+")…":"Se cortó la señal · volviendo a conectar…":Ca[Me]||"":"";at.
textContent!==At&&(at.textContent=At),at.hidden=!At}var mt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(mt&&mt.firstChild&&mt.firstChild.nodeType===3){var Wt=ga==="ligero"?"Ahorra datos":"Ca\
lidad normal";mt.firstChild.nodeValue!==Wt&&(mt.firstChild.nodeValue=Wt)}}function za(){document.addEventListener("click",function(We){var da=We.target;if(!(!da||!da.closest)){if(da.closest(".radio-control-play-button")){
We.preventDefault(),We.stopImmediatePropagation(),ze();return}var Ba=da.closest(".radio-control-select-stream .dropdown-item");if(Ba){We.preventDefault(),We.stopImmediatePropagation(),Je(/ahorra|ligero|64\s?kbps|\.aac/i.
test(Ba.textContent||"")?"ligero":"normal"),ba(Ba),Oa();return}da.closest(".radio-control-volume button")&&setTimeout(ua,0)}},!0),document.addEventListener("input",function(We){We.target&&We.target.closest&&We.target.closest(
".radio-control-volume-slider")&&ua()},!0),window.addEventListener("online",function(){fe&&Me!=="playing"&&(he=Math.max(he,1),ce())}),window.addEventListener("offline",function(){fe&&Me!=="playing"&&(clearTimeout(we),we=
0,ve("offline"))});function He(){document.hidden||!fe||(Me==="reconnecting"||Me==="offline"||U&&U.paused&&Me!=="tap"||(Me==="playing"||Me==="buffering")&&Date.now()-_a>g)&&(he=Math.max(he,1),ce())}document.addEventListener(
"visibilitychange",He),window.addEventListener("pageshow",He),window.addEventListener("focus",He),Pa.push(function(){Oa(),Ze.actualizar()})}return{instalar:za,play:be,pause:Pe,toggle:ze,pintar:Oa,ponerCalidad:Je,estado:function(){
return Me},sonando:function(){return fe&&Me!=="tap"},calidad:function(){return ga},_audio:function(){return U},_intento:function(){return he},_forma:function(){return L()[0]}}})();function Ne(r){return String(r||"").replace(
/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ze=(function(){var r="mediaSession"in navigator?navigator.mediaSession:null,g="",J=null,n=0;function h(){if(!r)return;function $(_,U){try{r.setActionHandler(_,U)}catch{}}
$("play",function(){Le.play()}),$("pause",function(){Le.pause()}),$("stop",function(){Le.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(_){$(_,null)})}function C(){var $=Te();
return J&&(!$.title||J.at>Date.now()-3e4)&&($={title:J.title||$.title,artist:J.artist||$.artist,art:J.art||$.art}),$}function q(){if(r){var $=C(),_=Ne($.title)||e.station,U=Ne($.artist)||($.title?e.station:e.tagline),fe=$.
art||e.logo,Me=_+"|"+U+"|"+fe,he=r.metadata,Ie=!!he&&he.title===_&&he.artist===U&&!!he.artwork&&he.artwork.length===6;if((Me!==g||!Ie)&&typeof window.MediaMetadata=="function")try{r.metadata=new window.MediaMetadata({title:_,
artist:U,album:e.station,artwork:[96,128,192,256,384,512].map(function(we){return{src:fe,sizes:we+"x"+we}})}),g=Me}catch{}try{r.playbackState=Le.sonando()?"playing":Le.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
n),Le.sonando()&&(n=setTimeout(I,2e4))}}function I(){!window.fetch||!Le.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function($){return $.json()}).then(function($){var _=$&&$.now_playing&&$.now_playing.
song;_&&(J={title:_.title||_.text||"",artist:_.artist||"",art:_.art||"",at:Date.now()})}).catch(function(){}).then(q)}return{manejar:h,actualizar:q,consultar:I}})();!l&&!S&&Le.instalar(),window.__afRadio=Le;function se(){
var r=navigator.userAgent;return/iPhone|iPad|iPod/i.test(r)?"ios":/Android/i.test(r)?"android":"desktop"}var $e='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Se=(function(){var r=0;function g($){var _=String($.title||$.name||"").trim();return $.
type==="streamer"?/@/.test(_)||!_?"Programa en vivo":_:/^pr[eé]dicas programadas/i.test(_)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(_)?"Adoración y ministración":/^alabanza y coros/i.test(_)?"A\
labanza y coros":_}function J($){return new Date($).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function n($){var _=new Date($),U=new Date,fe=new Date(Date.now()+
864e5);return _.toDateString()===U.toDateString()?"Hoy":_.toDateString()===fe.toDateString()?"Mañana":_.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Me){return Me.toUpperCase()})}function h($){var _=[];
return $.slice().sort(function(U,fe){return U.start_timestamp-fe.start_timestamp}).forEach(function(U){var fe=U.start_timestamp*1e3,Me=Math.ceil(U.end_timestamp/300)*3e5,he=g(U),Ie=_[_.length-1];if(Ie&&Ie.n===he&&fe<=Ie.
f+6e4){Ie.f=Math.max(Ie.f,Me);return}_.push({n:he,a:fe,f:Me,vivo:U.type==="streamer"})}),_}function C($){var _=document.getElementById("af-prog-lista"),U=Date.now(),fe="";_&&(_.textContent="",h($).filter(function(Me){return Me.
f>U}).forEach(function(Me){var he=Me.a<=U+6e4,Ie=he?"Ahora":n(Me.a);if(Ie!==fe){var we=document.createElement("li");we.className="af-dia",we.textContent=Ie,_.appendChild(we),fe=Ie}var Xe=document.createElement("li"),oa=document.
createElement("b"),ra=document.createElement("span");if(Xe.className="af-bloque"+(he?" on":"")+(Me.vivo?" vivo":""),oa.textContent=Me.n,ra.textContent=(he?"Hasta las ":J(Me.a)+" a ")+J(Me.f),Xe.appendChild(oa),Xe.appendChild(
ra),he){var _a=document.createElement("i");_a.style.width=Math.min(100,Math.max(3,(U-Me.a)/(Me.f-Me.a)*100))+"%",Xe.appendChild(_a)}_.appendChild(Xe)}),_.children.length||q("Música cristiana las 24 horas."))}function q($){
var _=document.getElementById("af-prog-lista");if(_){_.textContent="";var U=document.createElement("li");U.className="af-dia",U.textContent=$,_.appendChild(U)}}function I(){Ae("af-prog"),!(Date.now()-r<6e4)&&(r||q("Busca\
ndo la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function($){return $.ok?$.json():Promise.reject()}).then(function($){r=Date.now(),C($)}).catch(function(){r=0,q("No\
 se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:I}})(),Q='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cer\
rar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',ie=null;function W(){if(!(l||u||document.getElementById("af-hero"))){var r=document.
querySelector("main")||document.querySelector(".public-page")||document.body;if(p){Oe(),setInterval(function(){Le.pintar(),Ze.actualizar()},1500);return}if(v){Vi({CFG:e,letras:An("chico"),donde:r,limpiarTitulo:Ne,movil:i});
return}r.insertAdjacentElement("afterbegin",j(oe)),document.body.appendChild(j(Q)),T&&document.getElementById("af-hero").appendChild(j('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.
appendChild(j(ee)),document.body.appendChild(j(xe)),document.body.appendChild(j(Ge)),document.body.appendChild(j(Be)),k||document.body.appendChild(j(Ye)),G.mount(document.getElementById("af-firetext")),te.mount(document.
getElementById("af-viz-mount")),a||te.play();var g=se(),J=document.querySelector('.af-tab[data-tab="'+g+'"]'),n=document.querySelector('.af-pane[data-pane="'+g+'"]');if(J&&J.classList.add("active"),n&&n.classList.add("ac\
tive"),ie=Fi({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ke,sonando:function(){return Le.sonando()},tocar:function(){Le.toggle()}}),ma(),Oe(),Z(),!k&&location.hash==="#juegos"&&location.hostname===e.officialHost){
try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Y.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}ie.abrir()}
if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Se.abrir()}if(!k&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+
location.search)}catch{}V||Ae("af-inst")}}}function Te(){function r(n){var h=document.querySelector(n);return h?(h.innerText||"").trim():""}var g=document.querySelector("img.album_art"),J=r(".now-playing-title");return J===
z&&(J=""),{title:J,artist:r(".now-playing-artist"),art:g?g.src:""}}function _e(){var r=Te();document.getElementById("af-np-art").src=r.art||"",document.getElementById("af-np-title").textContent=r.title||"—",document.getElementById(
"af-np-artist").textContent=r.artist||""}function Oe(){Ze.manejar(),Ze.actualizar(),Le.pintar()}function Ae(r){var g=document.getElementById(r);g&&(r==="af-np"&&(_e(),window.__afNPT&&clearInterval(window.__afNPT),window.
__afNPT=setInterval(_e,1500)),g.classList.add("show"),document.body.style.overflow="hidden")}function aa(r){var g=document.getElementById(r);g&&(g.classList.remove("show"),document.body.style.overflow="",r==="af-np"&&window.
__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function na(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),
Ae("af-inst")}function ma(){document.addEventListener("click",function(r){var g=r.target.closest&&r.target.closest("a.album-art");if(g){r.preventDefault(),Ae("af-np");return}if(r.target.closest&&r.target.closest("#af-cta\
-install")){if(r.preventDefault(),k){de(e.radioUrl+"#instalar");return}na();return}if(r.target.closest&&r.target.closest("#af-cta-share")){r.preventDefault(),D();return}if(r.target.closest&&r.target.closest("#af-cta-game\
s")){if(r.preventDefault(),pe(e.webGames))return;if(k){de(e.radioUrl+"#juegos");return}Y.open();return}if(r.target.closest&&r.target.closest("#af-cta-ministry")&&pe(e.webMinistry)){r.preventDefault();return}if(r.target.closest&&
r.target.closest("#af-games-x")){r.preventDefault(),Y.close(!0);return}if(r.target.closest&&r.target.closest("#af-games-play")){r.preventDefault();var J=document.querySelector(".radio-control-play-button");J&&J.click(),setTimeout(
Y.sync,250);return}if(r.target.closest&&r.target.closest("#af-prog-chip")){r.preventDefault(),Se.abrir();return}if(r.target.closest&&r.target.closest("#af-timer-chip")){r.preventDefault();var n=document.getElementById("a\
f-timer-cancel");n&&(n.hidden=!je.end),Ae("af-timer");return}var h=r.target.closest&&r.target.closest(".af-opt");if(h){x(parseInt(h.getAttribute("data-min"),10));return}if(r.target.closest&&r.target.closest("#af-timer-ca\
ncel")){O(!1);return}var C=r.target.getAttribute&&r.target.getAttribute("data-close");if(C){aa(C);return}if(r.target.classList&&r.target.classList.contains("af-overlay")){aa(r.target.id);return}var q=r.target.getAttribute&&
r.target.getAttribute("data-tab");if(q){document.querySelectorAll(".af-tab").forEach(function($){$.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function($){$.classList.remove("active")}),r.target.
classList.add("active");var I=document.querySelector('.af-pane[data-pane="'+q+'"]');I&&I.classList.add("active")}}),document.addEventListener("keydown",function(r){r.key==="Escape"&&(aa("af-np"),aa("af-inst"),aa("af-time\
r"))})}var Y=(function(){var r=null,g=!1,J=0;function n(){if(r){var q=ca(),I=document.getElementById("af-games-play");I&&(I.classList.toggle("on",q),I.setAttribute("aria-label",q?"Pausar la radio":"Seguir la radio"));var $=Te(),
_=document.getElementById("af-games-np");_&&(_.querySelector("span").textContent=q?"La radio sigue sonando":"La radio está en pausa",_.querySelector("b").textContent=$.title?$.title+($.artist?" · "+$.artist:""):"")}}function h(){
if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(r=r||document.getElementById("af-games"),!(!r||g)){var q=document.getElementById("af-games-frame");if(!q.firstChild){var I=document.createElement(
"iframe");I.src=e.gamesUrl,I.title="Juegos del ministerio",I.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),I.setAttribute("allowfullscreen",""),q.appendChild(I)}r.hidden=!1,g=!0,
document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}n(),clearInterval(J),J=setInterval(n,2e3)}}function C(q){if(!(!r||!g)&&(r.hidden=!0,g=!1,document.documentElement.classList.
remove("af-games-open"),clearInterval(J),J=0,q))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){g&&C(!1)}),{open:h,close:C,sync:n}})(),ge=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ae(){for(var r=document.querySelectorAll(".radio-control-select-stream"),g=0;g<r.length;g++)for(var J=document.createTreeWalker(
r[g],NodeFilter.SHOW_TEXT,null),n;n=J.nextNode();){var h=(n.nodeValue||"").trim();if(h){for(var C=0;C<ge.length;C++)if(ge[C][0].test(h)){h!==ge[C][1]&&(n.nodeValue=ge[C][1]);break}}}}var le=0;function ke(r){var g=document.
getElementById("af-toast");g&&(g.textContent=r,g.classList.add("show"),clearTimeout(le),le=setTimeout(function(){g.classList.remove("show")},3400))}function s(){var r=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ke("Enlace copiado: "+r)},function(){ke("Comparte: "+r)}):ke("Comparte: "+r)}function D(){var r={title:e.station,text:"Escucha "+e.station+
" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(r).catch(function(g){(!g||g.name!=="AbortError")&&s()});return}s()}function H(){ie&&ie.poner();var r=document.querySelector(".public-page .car\
d .card-body.buttons");if(r){document.getElementById("af-next")||(r.insertAdjacentElement("afterbegin",j('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),w="",ye()),document.getElementById("af-timer-chi\
p")||(r.appendChild(j('<button id="af-timer-chip" type="button">'+Ce+"<span>Temporizador</span></button>")),ue()),document.getElementById("af-prog-chip")||r.appendChild(j('<button id="af-prog-chip" type="button">'+$e+"<s\
pan>Programación</span></button>"));var g=r.querySelector('a:not([href$=".pls"]) span');g&&g.textContent!=="Historial"&&(g.textContent="Historial")}}var w="";function ye(){document.hidden||!window.fetch||fetch("/api/now\
playing/"+e.shortcode,{cache:"no-store"}).then(function(r){return r.json()}).then(function(r){Re.poner(r);var g=r&&!(r.live&&r.live.is_live)&&r.playing_next&&r.playing_next.song,J=document.getElementById("af-next");if(J){
var n=g?g.title?g.title+(g.artist?" · "+g.artist:""):g.text||"":"";n&&n!==w&&(J.querySelector("b").textContent=n,w=n),J.hidden=!n}}).catch(function(){})}var Re=(function(){var r="";function g(J){var n=J&&J.live&&J.live.
is_live,h=n&&J.now_playing&&J.now_playing.song||{},C=n&&!/@/.test(J.live.streamer_name||"")?Ne(J.live.streamer_name):"",q=n?Ne(h.title):"",I=n?Ne(h.artist):"";(/^en vivo\b/i.test(q)||q===e.station)&&(q="");var $=n?"v|"+C+
"|"+q+"|"+I:"";if($!==r){r=$,document.documentElement.classList.toggle("af-envivo",!!n);var _=document.querySelector("#af-live b"),U=document.getElementById("af-envivo"),fe=document.querySelector(".af-np-live b");if(_&&(_.
textContent=n?"EN VIVO AHORA":"AL AIRE · 24/7"),fe&&(fe.textContent=n?"EN VIVO AHORA":"AL AIRE"),U&&(U.textContent="",U.hidden=!n,n)){var Me=document.createElement("b");Me.textContent=q||"Estamos en vivo",U.appendChild(
Me);var he=I||C;if(he){var Ie=document.createElement("span");Ie.textContent="con "+he,U.appendChild(Ie)}}document.title=n?"● En vivo: "+(q||C||I||e.station):e.title}}return{poner:g}})();(function(){if(l||S||!window.fetch)
return;var r=Date.now(),g=!1;function J(){return!Le.sonando()&&!(ie&&ie.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function n(){g&&J()&&!document.
hidden&&(g=!1,location.reload())}function h(C){if(!document.hidden){if(g){n();return}Date.now()-r<C||(r=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(q){return q.ok?q.text():""}).then(
function(q){var I=/__afVersion\s*=\s*["']([^"']+)["']/.exec(q);I&&I[1]!==window.__afVersion&&(g=!0,n())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){h(20*6e4)}),window.addEventListener(
"pageshow",function(C){h(C.persisted?6e4:20*6e4)}),window.__afMirarVersion=h})();var je={end:0,iv:0};function ca(){return Le.sonando()}function sa(){for(var r=document.querySelectorAll("audio"),g=0;g<r.length;g++){var J=r[g];
if(J.getAttribute("src")){var n=!J.paused;try{J.pause()}catch{}J.removeAttribute("src");try{J.load()}catch{}n&&!Le.sonando()&&Le.play()}}}function la(){Le.sonando()&&Le.pause()}function o(r){return(r<10?"0":"")+r}function B(r){
return r<60?r+" min":Math.floor(r/60)+" h"+(r%60?" "+r%60:"")}function ue(){var r=document.getElementById("af-timer-chip");if(r){var g=r.querySelector("span"),J=je.end-Date.now();if(!je.end||J<=0){g.textContent="Temporiz\
ador",r.classList.remove("on"),r.setAttribute("aria-label","Temporizador para apagar la radio");return}var n=Math.floor(J/6e4),h=Math.floor(J%6e4/1e3);g.textContent="Se apaga en "+n+":"+o(h),r.classList.add("on"),r.setAttribute(
"aria-label","La radio se apaga en "+(n+1)+" minutos. Toca para cambiarlo")}}function m(){if(je.end&&Date.now()>=je.end){O(!0),la(),ke("La radio se apagó. ¡Que descanses!");return}ue()}function x(r){r&&(je.end=Date.now()+
r*6e4,clearInterval(je.iv),je.iv=setInterval(m,1e3),ue(),aa("af-timer"),ke("La radio se apagará en "+B(r)+"."))}function O(r){je.end=0,clearInterval(je.iv),je.iv=0,ue(),r||(aa("af-timer"),ke("Temporizador quitado."))}function Z(){
ae(),H();var r=!1,g=new MutationObserver(function(){r||(r=!0,setTimeout(function(){r=!1,ae(),H(),sa(),Le.pintar(),Ze.actualizar()},60))});g.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,
characterData:!0}),setInterval(ye,3e4),window.addEventListener("pageshow",m),window.addEventListener("focus",m)}document.addEventListener("visibilitychange",function(){l||S||(document.hidden?(G.pause(),te.pause()):(G.play(),
a||te.play(),ye(),m()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",W):W()})();})();