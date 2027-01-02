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
fill="url(#af-g-'+e+')" transform="translate('+i.x+" "+i.y+") scale("+i.e+')" d="'+i.d+'"/>').join("")+"</svg>"}var vt="Programado desde la Cabina",Mn=vt+" (sin terminar)",Vt="10_Programas",ar={programa:Vt+"/Grabados",jingle:Vt+"/Jingles"},en=1572864,Ka=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],bo=["en\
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
  </div></div>`,st=e=>String(e).padStart(2,"0"),Ha=e=>Array.isArray(e)?e:e&&e.rows||[],kn=e=>new Promise(a=>setTimeout(a,e)),Ht=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Ft=(e,a)=>(e%12||12)+":"+st(a)+(e<12?" a. m.":" p. m."),ut=e=>Ft(Math.floor(e/100),e%100),gt=e=>Math.floor(e/100)*60+e%100,on=e=>Math.floor(e/60)*100+e%60,bt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",jt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+st(e%60)),Mt=e=>e.replace(/\.?$/,"."),Ja=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var nr=(e,a,i)=>e+"-"+st(a)+"-"+st(i),Lt=e=>{let[a,i,E]=e.split("-").map(Number);return new Date(Date.UTC(a,i-1,E))},at=(e,a)=>{let i=Lt(e);return i.setUTCDate(i.getUTCDate()+a),nr(i.getUTCFullYear(),i.getUTCMonth()+1,i.
getUTCDate())},ht=e=>(Lt(e).getUTCDay()+6)%7+1,an=(e,a)=>e===a?"hoy":e===at(a,1)?"mañana":"el "+Ka[ht(e)-1]+" "+tn(e,a),tn=(e,a)=>{let[i,E,l]=e.split("-").map(Number);return l+" de "+bo[E-1]+(a&&Math.abs(Lt(a)-Lt(e))>26e9?
" de "+i:"")};function Va(e,a=new Date){let i={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
E=>{i[E.type]=E.value})}catch{return Va("",a)}return{d:i.year+"-"+i.month+"-"+i.day,m:Number(i.hour)%24*60+Number(i.minute)}}var nn=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function jn(e){let a=nn.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+bo[Number(a[2])-1]+", "+Ft(Number(a[4]),Number(a[5])):""}function go(e,a){let i=gt(e.start_time),E=a.m<i?a.d:at(a.d,1);e.start_date&&e.start_date>E&&(E=e.start_date);for(let l=0;l<
8;l++,E=at(E,1)){if(e.end_date&&E>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(ht(E)))return{d:E,m:i}}return null}var Wa=e=>!!e.start_date&&e.start_date===e.end_date;function kt(e,a){let i=ut(
e.start_time),E=(e.days||[]).map(Number).sort();if(Wa(e)){let l=an(e.start_date,a).replace(/^el /,"");return l.charAt(0).toUpperCase()+l.slice(1)+", "+i}return(!E.length||E.length===7?"Cada día":E.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Ja(E.map(l=>Ka[l-1])))+", "+i}var yt=e=>Math.round(Lt(e)/864e5),yo=e=>new Date(e*864e5).toISOString().slice(0,10),rn=e=>(e+3)%7+1,Ut=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],qt=(e,a)=>(!e.
start_date||a>=yt(e.start_date))&&(!e.end_date||a<=yt(e.end_date))&&Ut(e).includes(rn(a));function Ct(e,a,i,E,l){let L=gt(e.start_time),S=gt(i.start_time),c=Math.max(1,a/60-2),h=Math.max(1,E/60-2),u=yt(l.d),f=new Set;for(let A=u-
1;A<u+400;A++)if(qt(e,A))for(let m=-1;m<2;m++){let Z=m*1440+S-L;(Z>=0?Z<c:-Z<h)&&qt(i,A+m)&&((A-u)*1440+L>l.m||(A+m-u)*1440+S>l.m)&&f.add(A)}return[...f]}function Cn(e,a,i,E){if(!a.length)return[e];if(Wa(e))return[];if(!Wa(
i)){let L=a.map(rn),S=Ut(e).filter(c=>!L.includes(c));return S.length?[{...e,days:S}]:[]}let l=[e];for(let L of a){let S=l.pop(),c=yo(L);if(l.push({...S,end_date:at(c,-1)}),S.end_date&&S.end_date<=c)break;l.push({...S,id:void 0,
start_date:at(c,1)})}return l=l.filter(L=>go(L,E)),l.length&&(l[0].id=e.id),l}function wo(e){let{$:a,I:i,O:E,recordar:l}=e,L="/api/station/"+e.CFG.shortcode+"/",S=(n,b)=>{n.textContent!==b&&(n.textContent=b)},c=(n,b,M)=>{
let D=document.createElement(n);return b&&(D.className=b),M!=null&&(D.textContent=M),n==="button"&&(D.type="button"),D},h="nada",u=[],f=[],A="",m="",Z="",j=null,I=null,ve=0,ue=40;async function le(){let n=await fetch("/p\
rofile",{credentials:"same-origin"}),b=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await n.text());if(!b)throw Object.assign(new Error("sesión"),{cerrada:!0});return Z=b[1]}async function $(n,b={},M){let D={Accept:"applicat\
ion/json"},B=!!b.method,W=b.cuerpo;b.json&&(D["Content-Type"]="application/json",W=JSON.stringify(b.json)),B&&(D["X-API-CSRF"]=Z||await le());let _=await fetch(L+n,{method:b.method||"GET",headers:D,body:W,cache:"no-store"});
if(_.status===401||_.status===403){if(B&&!M)return Z="",$(n,b,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!_.ok){let V=await _.json().catch(()=>null);throw Object.assign(new Error(V&&(V.formatted_message||
V.message)||String(_.status)),{estado:_.status})}return b.crudo?_:_.status===204?null:_.json().catch(()=>null)}async function ae(n,b,M,D){let B=Math.max(1,Math.ceil(n.size/en)),W="cabina-"+Date.now().toString(36)+"-"+n.size,
_=1,V=0,ce=0;for(;_<=B;){let Te=n.slice((_-1)*en,Math.min(n.size,_*en)),de=new FormData,Pe={currentDirectory:b,flowChunkNumber:_,flowChunkSize:en,flowCurrentChunkSize:Te.size,flowTotalSize:n.size,flowTotalChunks:B,flowIdentifier:W,
flowFilename:M,flowRelativePath:M};Object.keys(Pe).forEach(he=>de.append(he,Pe[he])),de.append("file_data",Te,M);try{let he=await $("files/upload",{method:"POST",cuerpo:de,crudo:!0});if(_===B){if(he.status===204){if(++ce>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});_=1;continue}let Ze=await he.json().catch(()=>null);if(!Ze||Ze.success===!1)throw Object.assign(new Error(Ze&&Ze.message||"la radio no lo aceptó"),{fijo:!0})}D(
_++/B),V=0}catch(he){if(he.cerrada||he.fijo||navigator.onLine!==!1&&++V>5)throw he;if(navigator.onLine===!1){D((_-1)/B,"Sin internet: sigo en cuanto vuelva…");let Ze=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Ze>9e5)throw he;await kn(1e3)}}else await kn(1200*V)}}}let y=async(n,b)=>Ha(await $("files/list?currentDirectory="+encodeURIComponent(n)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(M=>String(M.path).
split("/").pop()===b&&M.media&&M.media.id);async function w({blob:n,tipo:b,titulo:M,artista:D,creada:B,ext:W,segundos:_,alir:V}){let ce=new Date(B),Te=""+ce.getFullYear()+st(ce.getMonth()+1)+st(ce.getDate())+"-"+st(ce.getHours())+
st(ce.getMinutes())+st(ce.getSeconds())+"_"+Ht(M)+"."+W,de=ar[b];await ae(n,de,Te,V),V(1,"Comprobando que llegó entera…");let Pe=null;for(let he=0;he<7&&!Pe;he++)he&&await kn(900*he),Pe=await y(de,Te).catch(Ze=>{if(Ze.
cerrada)throw Ze;return null});if(!Pe)throw new Error("no aparece en la radio");if(Pe.size&&Math.abs(Pe.size-n.size)>4096&&Math.abs((Pe.media.length||0)-_)>3)throw new Error("llegó incompleta");return Pe.media.title!==M&&
await $("file/"+Pe.media.id,{method:"PUT",json:D?{title:M,artist:D}:{title:M}}).catch(()=>{}),h="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(b==="jingle"?"el jingle":"la grabación")+" «"+M+"»",{t:M,
s:Math.round(_)}),{id:Pe.media.id,t:M,s:_,tipo:b,listas:[]}}let C=n=>n.description===vt,te=(n,b)=>!n.end_date||n.end_date>=b,fe=()=>Va(e.zona()).d,ke=n=>(E.emisiones||[]).find(b=>n>b.en-24e4&&n<Math.max(b.en+24e4,b.fin||
0));function me(n,b){let M=[],D=new Map,B=_=>!_||!_.title||nn.test(_.title),W=(_,V)=>{let ce=B(_)&&V&&ke(V);return B(_)?ce&&ce.t?ce.t+(V-ce.en>24e4?" (sigue)":""):"":_.title};return Ha(b).forEach(_=>{let V=_.recording,ce=Date.
parse(_.timestampStart),Te=_.timestampEnd?Date.parse(_.timestampEnd):0,de=Te?(Te-ce)/1e3:0;if(!V){(!Te||Date.now()-Te<6e5)&&M.push({k:"b"+_.id,tipo:"vivo",t:Te?"Tu programa de hace un momento":"En vivo ahora",en:ce,s:de,
espera:Te?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let Pe=L+"streamer/"+_.streamer.id+"/broadcast/"+_.id;D.set(V.path.split("/").pop(),M.push({k:"b"+_.id,tipo:"\
vivo",en:ce,s:de,b:_.id,dj:_.streamer.id,peso:V.size,listas:[],t:W(null,ce),toca:Pe+"/download",ruta:V.path})-1)}),Ha(n).forEach(_=>{let V=String(_.path||""),ce=V.split("/");if(ce[0].toLowerCase()!==Vt.toLowerCase())return;
let Te=ce[ce.length-1],de=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(Te),Pe=/^jingles$/i.test(ce[1])?"jingle":/^en_vivo$/i.test(ce[1])?"vivo":"programa",he=D.get(Te),Ze=he==null?null:M[he],ra=Ze||{k:"m"+_.id,tipo:Pe,en:de?
new Date(+de[1],de[2]-1,+de[3],+de[4],+de[5]).getTime():(_.uploaded_at||_.mtime||0)*1e3};Ze||M.push(ra),Object.assign(ra,{id:_.id,s:_.length||ra.s||0,ruta:V,a:_.artist||"",crudo:ra.tipo==="vivo"&&B(_),t:W(_,ra.en)||ra.t,
toca:L+"file/"+_.id+"/play",listas:(_.playlists||[]).filter(da=>!da.folder).map(da=>da.id),deCarpeta:(_.playlists||[]).filter(da=>da.folder).map(da=>da.id)})}),M.forEach(_=>{let V=Va(e.zona(),new Date(_.en));_.dia=V.d,_.
min=V.m,_.t||(_.t=_.tipo==="vivo"?"En vivo del "+tn(V.d,fe()):"Grabación del "+tn(V.d,fe()),_.sinNombre=!0)}),M.sort((_,V)=>V.en-_.en)}async function K(){for(let n of u.slice()){let b=n.id&&n.crudo&&ke(n.en);if(!(!b||!b.
t)){n.crudo=!1;try{await $("file/"+n.id,{method:"PUT",json:{title:n.t,artist:b.h||e.CFG.station}}),b.ok=1,l()}catch{}}}}let Re=n=>f.filter(b=>b.is_enabled&&C(b)&&(n.listas||[]).includes(b.id)),Ne=()=>f.find(n=>n.is_enabled&&
n.is_jingle&&/separador|jingle/i.test(n.name))||f.find(n=>n.is_enabled&&n.is_jingle);async function He(n){if(h==="cargando")return I;let b=h;return h="cargando",(!n||b!=="lista")&&r(),I=(async()=>{try{let[M,D,B]=await Promise.
all([$("files?searchPhrase="+Vt),$("streamers/broadcasts?per_page=200"),$("playlists")]);f=Ha(B),u=me(M,D),h="lista",Me(),K()}catch(M){h=n&&b==="lista"&&!M.cerrada?"lista":M.cerrada?"cerrada":"error"}r()})(),I}function Ye(n){
let b=Va(e.zona()),M=[];return Re(n).forEach(D=>(D.schedule_items||[]).filter(B=>te(B,b.d)).forEach(B=>{let W=kt(B,b.d),_=!Wa(B)&&M.find(V=>V.l===D&&V.t===W);_?_.xs.push(B):M.push({l:D,t:W,xs:[B],no:""})})),M.forEach(D=>{
let B=D.xs[0],W=[],_=Math.max(...D.xs.map(V=>V.start_date?yt(V.start_date):0));if(!Wa(B))for(let V=yt(b.d)+(b.m>=gt(B.start_time)?1:0);V<_&&W.length<3;V++)Ut(B).includes(rn(V))&&!D.xs.some(ce=>qt(ce,V))&&W.push(an(yo(V),
b.d));W.length&&(D.no=", menos "+Ja(W))}),M}function Me(){if(ze)return;let n=at(fe(),-1);f.filter(b=>b.description===Mn||C(b)&&(b.num_songs===0||Array.isArray(b.schedule_items)&&b.schedule_items.every(M=>M.end_date&&M.end_date<
n))).forEach(b=>{f=f.filter(M=>M!==b),$("playlist/"+b.id,{method:"DELETE"}).catch(()=>{})})}let ze=0,Ke=(n,b)=>({name:n,description:Mn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,
include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:b}),re=n=>n.map(({id:b,start_time:M,end_time:D,start_date:B,end_date:W,days:_})=>({...b?{id:b}:
{},start_time:M,end_time:D,start_date:B||null,end_date:W||null,days:(_||[]).map(Number),loop_once:!1}));async function Ue(n,b){ze++;try{if(!n.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y \
vuelve a intentar.");if(n.sinNombre||n.crudo){let _=ke(n.en);await $("file/"+n.id,{method:"PUT",json:{title:n.t,artist:n.a&&!nn.test(n.a)?n.a:_&&_.h||e.CFG.station}}),n.sinNombre=n.crudo=!1}let M=Re(n)[0],D=Va(e.zona());
if(M){let _=await $("playlist/"+M.id),V=(_.schedule_items||[]).flatMap(ce=>Cn(ce,Ct(ce,n.s,b,n.s,D),b,D)).concat([b]);await $("playlist/"+M.id,{method:"PUT",json:{schedule_items:re(V),backend_options:["interrupt","single\
_track"],is_enabled:!0}}),await Ee(M.id,V.length);return}let B=await $("playlists",{method:"POST",json:Ke(n.t,re([b]))}),W=B&&(B.id||B.data&&B.data.id);if(!W){let _=Ha(await $("playlists")).filter(V=>V.description===Mn&&
V.name===n.t&&!Number(V.num_songs)).pop();W=_&&_.id}if(!W)throw new Error("La radio no creó el horario.");try{await Ee(W,1),await $("file/"+n.id,{method:"PUT",json:{playlists:n.listas.concat([W])}}),await $("playlist/"+
W,{method:"PUT",json:{is_enabled:!0,description:vt}});let _=await Ee(W,1);if(!_.is_enabled||!Number(_.num_songs))throw new Error("La radio no guardó el horario.")}catch(_){throw await $("playlist/"+W,{method:"DELETE"}).
catch(()=>{}),_}}finally{ze--}}async function Ee(n,b){let M=await $("playlist/"+n);if((M.schedule_items||[]).length<b)throw new Error("La radio no guardó la hora.");return M}async function G(n,b){ze++;try{let M=await $(
"playlist/"+n.id),D=b(M.schedule_items||[]);D.length?await $("playlist/"+n.id,{method:"PUT",json:{schedule_items:re(D)}}):await $("playlist/"+n.id,{method:"DELETE"})}catch(M){if(M.estado!==404)throw M}finally{ze--}}async function ne(n,b){
let M=Ne()||await $("playlists").then(B=>(f=Ha(B),Ne()));if(!M)throw new Error("No encuentro la lista de separadores.");let D=(n.listas||[]).filter(B=>B!==M.id);b&&D.push(M.id),await $("file/"+n.id,{method:"PUT",json:{playlists:D}}),
n.listas=D}let F=null,we="semana",_e=[6],xe=!1,Se=null;function Ie(n){F=n;let b=Va(e.zona());Se=null,xe=!1,we="semana",_e=[ht(b.d)],a("ponle-f").min=b.d,a("ponle-f").value=at(b.d,1),a("ponle-h").value||(a("ponle-h").value=
"19:00"),a("ponle-nl").hidden=!n.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=n.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(na),Y(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus(
{preventScroll:!0})}function na(){a("ponle").hidden||(a("ponle").hidden=!0,F=null,e.tapar(!1),e.atras.cerrar(na))}function ha(){let[n,b]=(a("ponle-h").value||"").split(":").map(Number),M=a("ponle-f").value;if(isNaN(n)||isNaN(
b))return{falta:"Elige la hora."};if(we==="vez"&&!M)return{falta:"Elige el día."};if(we==="semana"&&!_e.length)return{falta:"Elige al menos un día de la semana."};let D=Va(e.zona()),B=n*60+b,W=Math.min(1435,Math.max(5,
Math.ceil((F.s/60+1)/5)*5)),_={start_time:on(B),end_time:on((B+W)%1440),start_date:null,end_date:null,days:we==="semana"?_e.slice().sort():[]};if(we==="vez"){if(M<D.d||M===D.d&&B<=D.m)return{falta:"Esa hora ya pasó. Elig\
e otra."};_.start_date=_.end_date=M}else(D.m-B+1440)%1440<=W&&(_.start_date=D.m>=B?at(D.d,1):D.d);return{x:_}}function Y(){if(!F)return;let n=fe(),b=a("ponle-ya"),M=Ye(F);S(a("ponle-n"),"«"+F.t+"» · "+bt(F.s)),b.textContent=
"",b.hidden=!M.length,M.forEach(de=>{let Pe=c("li"),he=c("button","cb-redondo"),Ze=de.xs.map(ra=>ra.id);he.innerHTML=i.quitar,he.setAttribute("aria-label","Quitar "+de.t),he.disabled=xe,he.onclick=()=>Ae(async()=>(await G(
de.l,ra=>ra.filter(da=>!Ze.includes(da.id))),e.hizo("quito","Quitó una hora de «"+F.t+"»: "+de.t,{t:F.t}),"Listo: ya no sale a esa hora.")),Pe.append(c("span","",de.t+de.no),he),b.appendChild(Pe)}),a("ponle").querySelectorAll(
"[data-cada]").forEach(de=>de.setAttribute("aria-pressed",String(de.dataset.cada===we))),a("ponle-fl").hidden=we!=="vez",a("ponle-d").hidden=we!=="semana",a("ponle-d").querySelectorAll("button").forEach(de=>de.setAttribute(
"aria-pressed",String(_e.includes(Number(de.dataset.d)))));let D=ha(),B=a("ponle-dice"),W=a("ponle-si");if(W.disabled=xe||!!D.falta,S(W,xe?"Guardando…":Se?D.x&&Wa(D.x)&&!Wa(Se[0].y[0])?"Cambiar ese día":"Cambiarlo por\
 este":M.length?"Agregar esta hora":"Programar"),xe)return;if(Se){S(B,se(D.x)),B.dataset.tono="ojo";return}if(B.dataset.tono=D.falta?"ojo":"",D.falta){S(B,D.falta);return}let _=Va(e.zona()),V=go(D.x,_),ce=new Date().getTimezoneOffset()!==
oe()?", hora de la radio":"",Te=we==="vez"?an(D.x.start_date,_.d):we==="dia"?"todos los días":D.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Ja(D.x.days.map(de=>Ka[de-1]));S(B,Mt("Sale "+Te+" a las "+ut(D.x.start_time)+
ce)+(we!=="vez"&&V?" La próxima: "+an(V.d,_.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function ge(n,b){let M=Va(e.zona()),D=[];for(let B of f){if(!B.is_enabled||!C(B)||(n.listas||[]).includes(B.
id))continue;let W=(u.find(V=>(V.listas||[]).includes(B.id))||{}).s||Number(B.total_length)||3600,_=(B.schedule_items||[]).filter(V=>te(V,M.d)&&Ct(V,W,b,n.s,M).length);_.length&&D.push({l:B,s:W,y:_})}return D}function se(n){
let b=Va(e.zona()),M=ce=>ce.replace(/^./,Te=>Te.toLowerCase()),D="«"+Se[0].l.name+"»",{s:B,y:W}=Se[0];if(Se.length>1)return"A esa hora ya salen "+Ja(Se.map(ce=>"«"+ce.l.name+"»"))+". Si lo cambias, "+(Wa(n)?"ese día \
sale este en su lugar.":"este ocupa su lugar.");if(Wa(W[0]))return D+" ya está para "+Mt(M(kt(W[0],b.d)))+" Si lo cambias, no sale.";if(Wa(n))return"A esa hora ya sale "+D+". Si lo cambias, ese día sale este y después "+
D+" sigue como siempre.";let _=[...new Set(W.flatMap(ce=>Ct(ce,B,n,F.s,b).map(rn)))].sort(),V=Se[0].l.schedule_items.some(ce=>te(ce,b.d)&&Cn(ce,Ct(ce,B,n,F.s,b),n,b).length);return"A esa hora ya sale "+D+", "+Mt(M(kt(W[0],
b.d)))+" Si lo cambias, "+(V?"ya no sale a esa hora"+(_.length>6?"":" los "+Ja(_.map(ce=>Ka[ce-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function oe(){let n=new Date,b=Va(e.zona(),n),M=Lt(b.d).getTime()+b.m*6e4;return Math.
round((Math.floor(n/6e4)*6e4-M)/6e4)}async function Ae(n){xe=!0,Y();let b="",M=!1;try{b=await n()}catch(B){M=!0,B.cerrada?(ua(),b="Entra al panel de la radio y vuelve a intentar."):b=/^(La radio|No encuentro)/.test(B.message)?
B.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let D=F&&F.k;return await He(!0),xe=!1,Se=null,D&&(F=u.find(B=>B.k===D)||F),Y(),F&&(S(a("ponle-dice"),b),a("ponle-dice").dataset.tono=M?"\
mal":"bien"),!M}function s(){let n=ha();if(n.falta||!F)return;let b=F,M=n.x,D=Va(e.zona()),B=Re(b).flatMap(ce=>ce.schedule_items||[]).filter(ce=>te(ce,D.d)&&Ct(ce,b.s,M,b.s,D).length),W=B.length>0&&(Wa(M)||Ut(M).every(ce=>B.
some(Te=>!Wa(Te)&&Ut(Te).includes(ce))));if(!Se){let ce=ge(b,M);if(ce.length){Se=ce,Y();return}if(W){S(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let _=Se||[],V=a("pon\
le-nn").value.trim();b.sinNombre&&V&&(b.t=V),Ae(async()=>{W||await Ue(b,M);for(let{l:ce,s:Te}of _)await G(ce,de=>de.flatMap(Pe=>Cn(Pe,Ct(Pe,Te,M,b.s,D),M,D)));return e.hizo("programo","Programó «"+b.t+"»: "+kt(M,fe()),
{t:b.t}),Mt("Listo. "+kt(M,fe()))}).then(ce=>{ce&&(na(),qe(Mt("«"+b.t+"» quedó programado: "+kt(M,fe()).replace(/^./,Te=>Te.toLowerCase()))))})}Ka.forEach((n,b)=>{let M=c("button","",n.slice(0,2).replace(/^./,D=>D.toUpperCase()));
M.dataset.d=b+1,M.setAttribute("aria-label",n),M.onclick=()=>{_e=_e.includes(b+1)?_e.filter(D=>D!==b+1):_e.concat([b+1]),Se=null,Y()},a("ponle-d").appendChild(M)}),a("ponle").querySelectorAll("[data-cada]").forEach(n=>{n.
onclick=()=>{we=n.dataset.cada,Se=null,Y()}}),["ponle-f","ponle-h"].forEach(n=>{a(n).oninput=a(n).onchange=()=>{Se=null,Y()}}),a("ponle-no").onclick=na,a("ponle-si").onclick=s,a("ponle").addEventListener("click",n=>{n.target.
id==="cb-ponle"&&na()});let z=null;function H(){let n=z;if(n){z=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect()}catch{}n.a.removeAttribute("src"),r()}}function T(n){if(z&&z.k===n.k){z.a.paused?z.a.play().catch(()=>{}):
z.a.pause(),r();return}H();let b=e.motor(),M=new Audio,D=b.createGain();b.createMediaElementSource(M).connect(D),D.connect(e.casa()),M.src=n.toca;let B=z={k:n.k,a:M,g:D,t:0,s:n.s};M.onended=H,M.onplay=M.onpause=()=>{z===
B&&r()},M.onerror=()=>{z===B&&(H(),$("playlists").then(()=>qe("No se pudo oír «"+n.t+"». Intenta otra vez.",!0),W=>{W.cerrada&&(h="cerrada",r())}))},B.t=setInterval(De,250),M.play().catch(()=>{}),r()}let ye=!1,De=()=>{
if(!z)return;let n=a("mis-l").querySelector(".cb-mi-oye");if(!n)return;let b=isFinite(z.a.duration)&&z.a.duration?z.a.duration:z.s||1;ye||(n.querySelector("input").value=Math.round(z.a.currentTime/b*1e3)),S(n.querySelector(
"small"),jt(z.a.currentTime)+" de "+jt(b))};function qe(n,b){j={t:n,mal:b},clearTimeout(ve),ve=setTimeout(()=>{j=null,r()},9e3),r(),a("mis").hidden&&e.contarle(n,!b)}function ua(){e.hoja("Entra al panel de la radio","<p>\
Tu sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","n\
oopener"),e.cerrarHoja()},"fuerte"]])}function ia(n){n&&(m=n,A=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(la),a("mis-x").focus({preventScroll:!0})),ue=40,e.grabadora().refrescar(),He(h==="lista"&&
!n),n&&h!=="lista"&&(a("mis-l").scrollTop=0)}function la(){a("mis").hidden||(H(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(la))}let o=(n,b,M)=>{let D=c("button",M||"cb-suave",n);return D.onclick=b,D},O=n=>[n.sinNombre?
"":n.tipo==="vivo"?"En vivo":n.tipo==="jingle"?"Jingle":"Grabado",(n.dia===fe()?"hoy, ":n.sinNombre?Ka[ht(n.dia)-1]+", ":Ka[ht(n.dia)-1]+" "+tn(n.dia,fe())+", ")+Ft(Math.floor(n.min/60),n.min%60),n.s?bt(n.s):""].filter(Boolean).
join(" · ");function ie(n){let b=c("li"),M=c("div","cb-mi"),D=z&&z.k===n.k,B=c("button","cb-mi-t");if(b.dataset.k=n.k,b.dataset.tipo=n.tipo,B.append(c("b","",n.t),c("small","",O(n))),n.espera)return b.classList.add("cb-\
espera"),B.append(c("small","",n.espera)),B.disabled=!0,M.append(B),b.append(M),b;let W=c("button","cb-redondo cb-oir"),_=c("button","cb-redondo cb-mi-m"),V=m===n.k,ce=()=>{m=V?"":n.k,r()};if(W.innerHTML=D&&!z.a.paused?i.
pausa:i.play,W.setAttribute("aria-label",(D&&!z.a.paused?"Pausar «":"Oír «")+n.t+"»"),W.onclick=()=>T(n),B.setAttribute("aria-expanded",String(V)),B.onclick=ce,_.innerHTML=i.puntos,_.setAttribute("aria-label","Más op\
ciones de «"+n.t+"»"),_.setAttribute("aria-expanded",String(V)),_.onclick=ce,M.append(W,B,_),b.append(M),D){let de=c("div","cb-mi-oye"),Pe=c("input");Pe.type="range",Pe.min=0,Pe.max=1e3,Pe.value=0,Pe.setAttribute("aria\
-label","Por dónde va"),Pe.oninput=()=>{ye=!0},Pe.onchange=()=>{ye=!1;let he=z&&isFinite(z.a.duration)?z.a.duration:n.s;z&&(z.a.currentTime=Pe.value/1e3*he)},de.append(Pe,c("small","","0:00")),b.append(de)}let Te=c("div",
"cb-mi-f");if(n.tipo==="jingle"){let de=Ne(),Pe=!!de&&(n.listas.includes(de.id)||(n.deCarpeta||[]).includes(de.id)),he=o("Suena entre canciones",()=>q(he,async()=>(await ne(n,!Pe),e.hizo("lista","«"+n.t+"» "+(Pe?"ya no\
 suena":"suena")+" entre canciones",{t:n.t}),Pe?"«"+n.t+"» ya no suena entre canciones.":"«"+n.t+"» va a sonar entre canciones."))),Ze=e.mesa().tieneSep(n.id),ra=o("En mis separadores",()=>{if(Ze)e.mesa().quitarSep(n.
id);else if(!e.mesa().ponerSep({id:n.id,t:n.t,a:"Tuyo",s:Math.round(n.s),k:""})){qe("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}r()});he.setAttribute("aria-pressed",String(Pe)),ra.setAttribute(
"aria-pressed",String(Ze)),Te.append(he,ra)}else{let de=Ye(n),Pe=o("",()=>Ie(n));Pe.innerHTML=i.hora,Pe.append(c("span","",de.length?Ja(de.slice(0,2).map((he,Ze)=>Ze?he.t.toLowerCase():he.t))+(de.length>2?" y más":""):"\
Programar")),Pe.setAttribute("aria-label",de.length?"Cambiar el horario de «"+n.t+"»":"Programar «"+n.t+"»"),Pe.setAttribute("aria-pressed",String(!!de.length)),Te.append(Pe)}if(b.append(Te),V){let de=c("div","cb-mi-\
mas"),Pe=n.id?{id:n.id,t:n.t,a:n.a&&!nn.test(n.a)?n.a:n.tipo==="vivo"?"En vivo":"",s:n.s}:null;Pe&&de.append(o("Cambiar el nombre",()=>N(n)),o("Poner en mi fila",()=>{e.mesa().meter(Pe),qe("«"+n.t+"» está en tu fila de \
música.")}));let he=c("a","cb-suave","Descargar");he.href=n.toca,he.download=n.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(n.ruta.split(".").pop()||"mp3"),de.append(he,o("Borrar",()=>J(n))),b.append(de)}return b}function p(n){
let b=c("li","cb-local"),M=c("div","cb-mi"),D=c("button","cb-mi-t"),B=n.trabajo;if(D.append(c("b","",n.t),c("small","",B?B.t:"Solo en este equipo · "+bt(n.s)+(n.cortada?" · se cerró la página mientras grababas":""))),
D.onclick=()=>e.grabadora().abrir(n.id),M.append(D,o(B&&!B.mal?"Ver":"Abrir",D.onclick,"cb-fuerte")),b.append(M),B&&!B.mal){let W=c("i","cb-progreso"),_=c("b");_.style.transform=`scaleX(${B.n||0})`,W.append(_),b.append(W)}
return b}async function q(n,b){n.disabled=!0;try{let M=await b();await He(!0),qe(M)}catch(M){n.disabled=!1,M.cerrada?ua():qe("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function N(n){e.hoja("Cambiar el nombr\
e",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let M=a("nuevo").value.
trim();M&&(e.cerrarHoja(),q({},async()=>{await $("file/"+n.id,{method:"PUT",json:{title:M}});for(let D of Re(n))await $("playlist/"+D.id,{method:"PUT",json:{name:M}});return e.mesa().renombrar(n.id,M),"Ahora se llama «"+
M+"»."}))},"fuerte"]]);let b=a("nuevo");b.value=n.t,b.focus({preventScroll:!0}),b.select(),b.onkeydown=M=>{M.key==="Enter"&&a("hoja-b").lastChild.click()}}function J(n){let b=Ye(n),M=c("p","","Se borra de la radio y no \
se puede recuperar."+(b.length?Mt(" También deja de salir: "+Ja(b.map(D=>D.t.toLowerCase()))):""));e.hoja("¿Borrar «"+n.t+"»?",M.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),z&&z.k===n.k&&H(),q({},async()=>{for(let D of Re(
n))await $("playlist/"+D.id,{method:"DELETE"});return n.id&&await $("file/"+n.id,{method:"DELETE"}),n.b&&await $("streamer/"+n.dj+"/broadcast/"+n.b,{method:"DELETE"}),n.id&&e.mesa().olvidar(n.id),e.hizo("borro","Borró «"+
n.t+"» de la radio",{t:n.t}),m="","«"+n.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function r(){let n=e.grabadora()?e.grabadora().piezas():[],b=a("a-mis-t"),M=n.find(he=>he.trabajo&&!he.trabajo.mal);if(S(
b,M?M.trabajo.t:n.length?n.length===1?"Tienes una grabación sin guardar":"Tienes "+n.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=M?"sube":
String(!!n.length),a("mis").hidden)return;let D=a("mis-l"),B=a("mis-f"),W=a("mis-dice"),_=D.scrollTop,V=h==="lista"||h==="cargando"&&u.length,ce=document.activeElement&&D.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),W.textContent="",j){let he=c("p","cb-aviso",j.t);he.dataset.tono=j.mal?"mal":"bien",W.append(he)}if(!V)
if(W.append(c("p","",h==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":h==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"\
Trayendo tus programas de la radio…")),h==="cerrada"){let he=c("a","cb-fuerte","Entrar al panel");he.href="/login",he.target="_blank",he.rel="noopener",W.append(he,o("Ya entré",()=>He()))}else h==="error"&&W.append(o(
"Intentar otra vez",()=>He()));let Te=he=>Ye(he).length>0||he.tipo==="jingle"&&Ne()&&(he.listas||[]).includes(Ne().id),de=(he,Ze)=>!Ze||(Ze==="hora"?Te(he):he.tipo===Ze),Pe=V?u.filter(he=>de(he,A)):[];if(B.textContent="",
B.hidden=!V||!u.length,tr.forEach(([he,Ze])=>{let ra=u.filter(Ra=>de(Ra,he)).length;if(he&&!ra&&A!==he)return;let da=o(Ze+" "+ra,()=>{A=he,ue=40,D.scrollTop=0,r()},"");da.setAttribute("aria-pressed",String(A===he)),B.append(
da)}),D.textContent="",A||n.forEach(he=>D.append(p(he))),Pe.slice(0,ue).forEach(he=>D.append(ie(he))),Pe.length>ue){let he=c("li");he.append(o("Ver más",()=>{ue+=40,r()})),D.append(he)}if(V&&!Pe.length&&!n.length&&D.append(
c("li","cb-vacio",A?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),S(a("mis-cuenta"),V?"Están en la radio, en la carpeta «"+Vt+
"»":""),D.scrollTop=_,De(),ce){let he=[...D.children].find(ra=>ra.dataset.k===ce[0]),Ze=he&&[...he.querySelectorAll("button")].find(ra=>ra.className===ce[1]);Ze&&Ze.focus({preventScroll:!0})}}a("a-mis").onclick=a("para-\
mis").onclick=()=>ia(),a("mis-x").onclick=la,a("mis").addEventListener("click",n=>{n.target.id==="cb-mis"&&la()}),a("mis-graba").onclick=()=>{la(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.hidden&&
!a("mis").hidden&&h==="cerrada"&&He()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&h==="lista"&&u.some(n=>n.espera)&&a("ponle").hidden&&!z&&He(!0)},2e4),setTimeout(()=>{(E.emisiones||[]).some(n=>n.t&&!n.ok&&Date.
now()-n.en>9e5&&Date.now()-n.en<3*864e5)&&h==="nada"&&He(!0)},8e3);function v(n,b,M,D){let B="«"+b.titulo+"» quedó guardado en la radio."+(D||"");M?(ia("m"+n.id),He().then(()=>qe(B,!!D))):(e.contarle(B,!D),a("mis").hidden||
He(!0))}async function Q(n){ia(),h!=="lista"&&(h==="cargando"?await I:await He());let b=u.find(D=>D.id===n);if(!b)throw Object.assign(new Error("no"),{motivo:"no"});m=b.k,T(b);let M=[...a("mis-l").children].find(D=>D.dataset.
k===b.k);return M&&M.scrollIntoView({block:"center"}),!0}return{abrir:ia,cerrar:la,pide:$,enviar:ae,buscar:y,oirlo:Q,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:w,entreCanciones:ne,guardado:v,entrar:ua,pintar:r,
tecla:n=>n.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(la(),!0):(na(),!0),_:()=>({estado:h,items:u.map(n=>({k:n.k,tipo:n.tipo,t:n.t,id:n.id||null,s:Math.round(n.s),horas:Re(n).length})),filtro:A,oye:z?z.k:""})}}var Ln=1.4,Eo=3,$t=12,wt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),So=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
qn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),or=e=>e.charAt(0).toUpperCase()+e.slice(1),ir=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],To=e=>or(ir.reduce((a,[i,E])=>a.replace(i,E),e)),Ao=e=>e+(e===1?" canción":" canciones"),zn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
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
  </div></div>`;function Lo(e){let{$:a,I:i,CFG:E,O:l,recordar:L,motor:S,limpiarTitulo:c,movil:h}=e,u="/api/station/"+E.shortcode+"/",f=g=>g.f?g.u||(g.u=URL.createObjectURL(g.f)):u+"file/"+g.id+"/play",A=(g,R,X)=>{let je=document.
createElement(g);return R&&(je.className=R),X!=null&&(je.textContent=X),g==="button"&&(je.type="button"),je},m=(g,R)=>{g.textContent!==R&&(g.textContent=R)},Z=null,j,I,ve,ue,le,$,ae,y=null,w=!1,C=!1,te=1,fe=0,ke=0,me=(l.
fila||[]).slice(),K=me.length?0:-1,Re=(g,R)=>(g==null?R:g)/100,Ne=(g,R,X)=>{let je=Z.currentTime,Qe=g.gain,Oe=Qe.value;Qe.cancelScheduledValues(je),Qe.setValueAtTime(Oe,je),Qe.linearRampToValueAtTime(R,je+X)};function He(g){
Z=g.ctx,j=g.G(Re(l.volMus,60)),I=g.G(1),ve=g.G(Re(l.volSep,80)),j.connect(I),[I,ve].forEach(X=>{X.connect(g.maestro),X.connect(g.casa)});let R=(X,je)=>{let Qe=new Audio,Oe=g.G(je);Qe.preload="auto",Z.createMediaElementSource(
Qe).connect(Oe),Oe.connect(X);try{Qe.load()}catch{}return{a:Qe,g:Oe,m:null,src:"",t:0,espera:!1}};ue=R(j,0),le=R(j,0),$=R(ve,1),ae=R(g.casa,1),[ue,le].forEach(X=>{X.a.addEventListener("timeupdate",()=>{X===y&&!X.a.loop&&
!X.a.paused&&!w&&Ye()&&X.a.duration>20&&X.a.duration-X.a.currentTime<Ln+.8&&ze(K+1)}),X.a.addEventListener("ended",()=>{X===y&&ne()}),X.a.addEventListener("error",()=>{X===y&&X.src&&X.m&&F(X)}),["playing","pause","waitin\
g"].forEach(je=>X.a.addEventListener(je,()=>{X===y&&(X.espera=je==="waiting",la())}))}),$.a.addEventListener("ended",()=>{fe=0,r()}),$.a.addEventListener("error",()=>{!fe||!$.src||(fe=0,r(),Ze())}),ae.a.addEventListener(
"ended",()=>ka())}let Ye=()=>l.sola!==!1&&!!me[K+1]&&!e.hablaLuego(),Me=()=>!!(y&&y.m&&!y.a.paused&&!y.a.ended);function ze(g){let R=me[g];if(!R)return;S(),ka(),e.empieza();let X=y===ue?le:ue,je=y,Qe=Me();clearTimeout(X.
t),w=C=!1,je&&(clearTimeout(je.t),Ne(je.g,0,Qe?Ln:.04),je.t=setTimeout(()=>{je.a.pause(),je.m=null,Ue()},Qe?Ln*1e3+80:60)),y=X,K=g,X.m=R,X.espera=!0;let Oe=f(R);X.src!==Oe||X.a.error?(X.src=Oe,X.a.src=Oe):X.a.currentTime>
.2&&(X.a.currentTime=0),X.a.loop=Ke(),Ne(X.g,1,Qe?.5:.05);let aa=X.a.play();aa&&aa.catch(()=>{X===y&&la()}),o(),je||setTimeout(Ue,1500)}let Ke=()=>!!l.repite&&!e.hablaLuego();function re(){y&&(y.a.loop=Ke()),la()}function Ue(){
if(!Z||!y)return;let g=y===ue?le:ue,R=me[K+1];if(!R||!g.a.paused)return;let X=f(R);g.src!==X&&(g.src=X,g.a.src=X)}function Ee(){if(Me()&&!w){let g=y;clearTimeout(g.t),Ne(g.g,0,.12),g.t=setTimeout(()=>g.a.pause(),140);return}
if(y&&y.m&&y.m===me[K]&&!y.a.ended&&!y.a.error){S(),e.empieza(),clearTimeout(y.t),w=!1,Ne(y.g,1,.15);let g=y.a.play();g&&g.catch(()=>{}),la();return}ze(Math.max(K,0))}function G(){if(!Me()||w)return;let g=y;w=!0,clearTimeout(
g.t),Ne(g.g,0,Eo),g.t=setTimeout(()=>{g.a.pause(),g.m=null,w=!1,me[K+1]&&K++,o(),e.sinMusica()},Eo*1e3+60),la()}function ne(){if(Ye()){ze(K+1);return}y.m=null,me[K+1]?K++:C=!0,o(),e.sinMusica()}function F(g){let R=g.m;if(g.
m=null,g.src="",we="«"+R.t+"» no se pudo tocar.",_e=Date.now()+6e3,R.id&&Ze(),o(),e.hablaLuego()){e.sinMusica();return}l.sola!==!1&&me[K+1]&&b.e!=="cerrada"&&setTimeout(()=>{!Me()&&me[K+1]&&ze(K+1)},900)}let we="",_e=0;
function xe(){if(ka(),Me()){clearTimeout(y.t),w=!1,Ne(y.g,0,.2);let g=y;g.t=setTimeout(()=>g.a.pause(),230)}fe&&(fe=0,$.a.pause(),r())}let Se=!1,Ie=!1;function na(g){if(Ie=g,!Z)return;let R=Math.min(g&&l.baja!==!1?.18:1,
fe?.3:1,Se?.3:1);R!==te&&(I.gain.setTargetAtTime(R,Z.currentTime,R<te?Se?.03:.09:.5),te=R);let X=Re(l.volSep,80)*(g&&l.baja!==!1?.5:1);X!==ha&&(ve.gain.setTargetAtTime(X,Z.currentTime,.1),ha=X)}let ha=-1,Y=g=>{Se!==g&&(Se=
g,na(Ie))};function ge(){if(!Me()||w)return;let g=y;w=!0,clearTimeout(g.t),Ne(g.g,0,1.3),g.t=setTimeout(()=>{g.a.pause(),w=!1,la(),e.sinMusica()},1360),la()}function se(){if(!Me()||w)return!1;let g=y,R=g.a,X=performance.
now(),je=1500;w=!0,clearTimeout(g.t);let Qe=Ea=>{R.preservesPitch=R.webkitPreservesPitch=R.mozPreservesPitch=Ea};Qe(!1);let Oe=Z.currentTime,aa=g.g.gain;aa.cancelScheduledValues(Oe),aa.setValueAtTime(aa.value,Oe),aa.setValueAtTime(
1,Oe+je/1e3-.35),aa.linearRampToValueAtTime(0,Oe+je/1e3);let ga=setInterval(()=>{let Ea=(performance.now()-X)/je;if(Ea<1&&y===g&&w){try{R.playbackRate=Math.max(.07,Math.pow(1-Ea,1.25))}catch{}return}clearInterval(ga);try{
R.playbackRate=1}catch{}Qe(!0),!(Ea<1)&&(R.pause(),g.m=null,w=!1,me[K+1]&&K++,o(),e.sinMusica())},16);return la(),!0}function oe(){let g=me[K];return Me()&&!w?g:!g||C||g.id&&b.e==="cerrada"?null:(Ee(),g)}let Ae=()=>{me[K+
1]&&ze(K+1)},s=()=>{l.fila=me.filter(g=>g.id).slice(0,80).map(({id:g,t:R,a:X,s:je,art:Qe})=>({id:g,t:R,a:X,s:je,art:Qe})),L()};function z(g){me.push(g),K<0?K=0:C&&!Me()&&(K=me.length-1,C=!1),s(),Ue(),o()}function H(g){for(let R of g){
if(R.type&&!/^(audio|video)\//.test(R.type))continue;let X={f:R,t:c(R.name.replace(/\.[^.]+$/,""))||R.name,a:"De este equipo",s:0},je=new Audio;je.preload="metadata",je.onloadedmetadata=()=>{isFinite(je.duration)&&(X.s=je.
duration,o()),je.removeAttribute("src")},je.src=f(X),z(X)}}function T(g){let R=me[g];if(R){if(y&&y.m===R){let X=y;clearTimeout(X.t),w=!1,Ne(X.g,0,.3),X.m=null,X.t=setTimeout(()=>{X.a.pause(),Me()||e.sinMusica()},320)}me.
splice(g,1),R.u&&setTimeout(()=>URL.revokeObjectURL(R.u),800),(g<K||K>=me.length)&&(K=me.length?Math.max(K-1,0):-1),s(),o()}}function ye(g,R){if(R<0||R>=me.length||R===g)return;let X=me[K],[je]=me.splice(g,1);me.splice(R,
0,je),K=me.indexOf(X),s(),Ue(),ia()}let De=g=>ye(g,g<K?K:K+1),qe=!1;function ua(g,R,X){if(g.button)return;g.preventDefault();let je=g.currentTarget,Qe=[...a("lista").children],Oe=Qe.length>1?Math.abs(Qe[1].offsetTop-Qe[0].
offsetTop):R.offsetHeight,aa=g.clientY,ga=X;qe=!0;try{je.setPointerCapture(g.pointerId)}catch{}R.classList.add("cb-lleva");let Ea=Ia=>{let Oa=Ia.clientY-aa;R.style.transform=`translateY(${Oa}px)`,ga=Math.max(0,Math.min(Qe.
length-1,X+Math.round(Oa/Oe))),Qe.forEach((Be,We)=>{Be!==R&&(Be.style.transform=We>X&&We<=ga?`translateY(${-Oe}px)`:We<X&&We>=ga?`translateY(${Oe}px)`:"")})},Da=()=>{je.removeEventListener("pointermove",Ea),qe=!1,ga!==X?
ye(X,ga):ia()};je.addEventListener("pointermove",Ea),je.addEventListener("pointerup",Da,{once:!0}),je.addEventListener("pointercancel",Da,{once:!0})}function ia(){if(qe)return;let g=a("lista");g.textContent="",me.forEach(
(X,je)=>{let Qe=A("li",je===K?"on":je<K?"ya":""),Oe=A("button","cb-mango"),aa=A("button","cb-cancion"),ga=A("button","cb-x"),Ea=A("span"),Da=je===K?"Ahora":je===K+1?"Sigue":"";Oe.innerHTML=i.mango,Oe.setAttribute("aria-l\
abel","Mover «"+X.t+"»: arrastra, o usa las flechas"),Oe.onpointerdown=Oa=>ua(Oa,Qe,je),Oe.onkeydown=Oa=>{let Be=Oa.key==="ArrowUp"?-1:Oa.key==="ArrowDown"?1:0;if(!Be)return;Oa.preventDefault(),ye(je,je+Be);let We=g.children[Math.
max(0,Math.min(me.length-1,je+Be))];We&&We.firstChild.focus()};let Ia=A("small","",[X.a,X.s?wt(X.s):""].filter(Boolean).join(" · "));if(Da&&Ia.prepend(A("em","",Da)),Ea.append(A("b","",X.t),Ia),aa.append(Ea),aa.setAttribute(
"aria-label","Tocar ya «"+X.t+"»"),aa.onclick=()=>ze(je),ga.innerHTML=i.quitar,ga.setAttribute("aria-label","Quitar «"+X.t+"» de la fila"),ga.onclick=()=>T(je),Qe.append(Oe,aa),!Da&&me.length>2){let Oa=A("button","cb\
-luego-b","Que siga");Oa.setAttribute("aria-label","Que «"+X.t+"» sea la que sigue"),Oa.onclick=()=>De(je),Qe.append(Oa)}Qe.append(ga),g.appendChild(Qe)});let R=me.reduce((X,je)=>X+(je.s||0),0);a("m-cabeza").hidden=!me.
length,m(a("m-total"),Ao(me.length)+(R?" · "+So(R):""))}function la(){let g=me[K],R=Me(),X=me[K+1];if(a("mini").hidden=!g||!(R||e.alAire()),a("plato").hidden=!g,a("m-vacia").hidden=!!g,!g)return;m(a("m-que"),g.t),m(a("m\
-quien"),Date.now()<_e?we:R&&y.espera?"Cargando…":w?"Bajando…":g.a||"De la radio");let je=a("m-foto"),Qe=g.art||"/static/img/generic_song.jpg";je.dataset.de!==Qe&&(je.dataset.de=Qe,je.src=Qe);let Oe=a("m-play"),aa=R&&
!w;Oe.dataset.va!==String(aa)&&(Oe.dataset.va=String(aa),Oe.firstChild.innerHTML=aa?i.pausa:i.play,m(Oe.lastChild,aa?"Pausa":"Tocar")),a("m-sigue").disabled=!me[K+1],a("m-parar").disabled=!aa,a("m-repite").setAttribute("\
aria-pressed",String(!!l.repite));let ga=e.hablaLuego()?"Al terminar se abre tu micrófono":l.repite?"Se repite hasta que la pares":X?l.sola===!1?"Al terminar se detiene. Después: "+X.t:"Sigue: "+X.t:"No hay otra despué\
s";m(a("m-luego"),ga);let Ea=a("mini-play");Ea.dataset.va!==String(aa)&&(Ea.dataset.va=String(aa),Ea.innerHTML=aa?i.pausa:i.play,Ea.setAttribute("aria-label",aa?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!X,m(a("mini-que"),g.t),ie=ga,q()}let o=()=>{ia(),la()},O=!1,ie="",p=()=>Me()&&isFinite(y.a.duration)?Math.max(0,y.a.duration-y.a.currentTime):0;function q(){let g=me[K];if(g){let R=y&&y.m===g?y.a:null,X=R&&isFinite(R.duration)&&
R.duration?R.duration:g.s||0,je=R?R.currentTime:0,Qe=a("m-avance");O||(Qe.value=X?Math.round(je/X*1e3):0,m(a("m-va"),wt(je)),m(a("m-falta"),"-"+wt(X-je))),Qe.disabled=!R,m(a("mini-luego"),(Me()?"Quedan "+wt(X-je):"En pau\
sa")+" · "+ie),a("m-falta").dataset.tono=Me()&&!l.repite&&X-je<20?"ojo":""}if(fe){let R=a("pads").querySelector("[aria-pressed=true]"),X=$.a;R&&X.duration&&(R.querySelector("i").style.transform=`scaleX(${X.currentTime/X.
duration})`,m(R.querySelector("small"),"Quedan "+Math.ceil(X.duration-X.currentTime)+" s"))}}setInterval(q,250);let N=new Map,J=()=>(l.sep||[]).slice(0,$t);function r(){let g=a("pads"),R=J();g.textContent="",R.forEach((X,je)=>{
let Qe=A("button","cb-pad");Qe.dataset.k=X.k||"",Qe.setAttribute("aria-pressed",String(fe===X.id)),Qe.append(A("i"),A("b","",X.t),A("small","",[X.a,X.s?Math.round(X.s)+" s":""].filter(Boolean).join(" · "))),je<9&&!h&&Qe.
append(A("kbd","",String(je+1))),Qe.onclick=()=>v(X),g.appendChild(Qe)}),a("s-volumen").hidden=!R.length,m(a("s-nota"),R.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":b.e==="cerrada"?"Ent\
ra al panel en este navegador para traer los separadores de la radio.":b.e==="lista"?"Elige los que quieras tener a mano.":b.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separ\
adores de la radio…")}function v(g){if(S(),clearTimeout($.t),fe===g.id){fe=0,Ne($.g,0,.25),$.t=setTimeout(()=>$.a.pause(),270),r();return}e.anota("separador",{t:g.t}),fe=g.id,$.g.gain.cancelScheduledValues(0),$.g.gain.
value=1,$.src=N.get(g.id)||f(g),$.a.src=$.src;let R=$.a.play();R&&R.catch(()=>{}),r(),setTimeout(n,400)}let Q=!1;async function n(){if(!(Q||b.e!=="lista")){Q=!0;for(let g of J())if(!N.has(g.id))try{let R=await fetch(f(g));
R.ok&&N.set(g.id,URL.createObjectURL(await R.blob()))}catch{}Q=!1}}let b={e:"nada",todas:[],grupos:[],p:null},M=async g=>{let R=await fetch(u+g,{headers:{Accept:"application/json"}});if(R.status===401||R.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!R.ok)throw new Error(String(R.status));return R.json()},D=g=>{let R=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(g||"");if(!R)return{t:c(g)||"Separador",a:"",k:""};let X=qn(R[2]);return{
t:To(R[3]),a:To(R[1]),k:/fuego/.test(X)?"fuego":/adorac/.test(X)?"adoracion":/alabanza/.test(X)?"alabanza":""}};function B(){return b.e==="cargando"||b.e==="lista"?b.p:(b.e="cargando",Le(),b.p=Promise.all([M("files"),M("\
playlists").catch(()=>[])]).then(([g,R])=>{let X=new Set(R.filter(Oe=>Oe.is_enabled&&Oe.description!==vt).map(Oe=>Oe.id)),je=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});b.todas=(Array.isArray(g)?g:g.rows||[]).
map(Oe=>{let aa=[...new Set((Oe.playlists||[]).filter(Be=>!X.size||X.has(Be.id)).map(Be=>rr(Be.name)).concat(/^10_programas\//i.test(Oe.path||"")?["Mis grabaciones"]:[]))],ga=/^10_programas\//i.test(Oe.path||""),Ea=ga&&(jn(
Oe.title)||Oe.title),Da=aa.includes("Separadores")?D(Oe.title):null,Ia=Ea||(Da?Da.t:c(Oe.title))||String(Oe.path||"").split("/").pop().replace(/\.[^.]+$/,""),Oa=Ea?jn(Oe.title)?"En vivo":Oe.artist||"Tuyo":Da?Da.a:c(Oe.artist)||
"";return{id:Oe.id,t:Ia,a:Oa,s:Oe.length||0,art:Oe.art?String(Oe.art).replace(/^https?:\/\/[^/]+/,""):"",g:aa,k:Da?Da.k:"",n:Da?Oe.artist||"":Ia,q:qn([Ia,Oa,Oe.title,Oe.artist,Oe.album].concat(aa).join(" "))}}).sort((Oe,aa)=>je.
compare(Oe.n,aa.n));let Qe=new Map;b.todas.forEach(Oe=>Oe.g.forEach(aa=>Qe.set(aa,(Qe.get(aa)||0)+1))),b.grupos=zn.map(Oe=>Oe[1]).filter(Oe=>Qe.has(Oe)).concat([...Qe.keys()].filter(Oe=>!zn.some(aa=>aa[1]===Oe))).map(Oe=>[
Oe,Qe.get(Oe)]),b.e="lista",l.sep||(l.sep=b.todas.filter(Oe=>Oe.g.includes("Separadores")).slice(0,8).map(da),L())}).catch(g=>{b.e=g.cerrada?"cerrada":"error"}).then(()=>{Le(),r()}))}let W=g=>z({id:g.id,t:g.t,a:g.a,s:g.s}),
_=g=>J().some(R=>R.id===g),V=()=>J().length<$t,ce=g=>{l.sep=J().filter(R=>R.id!==g),L(),r()};function Te(g){return!l.sep&&b.e!=="error"&&b.e!=="cerrada"?(Promise.resolve(B()).then(()=>{l.sep=l.sep||[],Te(g)}),!0):_(g.id)?
!0:V()?(l.sep=J().concat([da(g)]),L(),r(),n(),!0):!1}let de=()=>{b.e==="lista"&&(b.e="nada",B())};function Pe(g,R){[...me,...J()].forEach(X=>{X.id===g&&(X.t=R)}),s(),o(),r(),de()}function he(g){ce(g);for(let R=me.length-
1;R>=0;R--)me[R].id===g&&T(R);de()}function Ze(){M("playlists").catch(g=>{g.cerrada&&(b.e="cerrada",r(),e.alAire()||Fe("fila"))})}let ra=()=>{(b.e==="cerrada"||b.e==="error")&&(b.e="nada",B())};document.addEventListener(
"visibilitychange",()=>{!document.hidden&&b.e==="cerrada"&&ra()});let da=({id:g,t:R,a:X,s:je,k:Qe})=>({id:g,t:R,a:X,s:je,k:Qe}),Ra=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},d="fila",x="",U="",ee=80,Ce=null;function Fe(g){d=g,x=g==="sep"?"Separadores":"",U="",ee=80,a("busca").value="",a("bib").hidden&&(Ce=Ra()?document.activeElement:null),m(a("bib-t"),g==="sep"?"Elige tus separado\
res":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}ra(),B(),Le(),a(h?"bib-x":"busca").focus({preventScroll:!0})}let ca=0;function Ge(g){if(!a(
"bib").hidden&&(ka(),a("bib").hidden=!0,e.tapar(!1),Ce?Ce.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!g))try{history.state&&history.state.afBib&&(ca++,history.back())}catch{}}let be=()=>ca?
(ca--,!0):a("bib").hidden?!1:(Ge(!0),!0),Xe=g=>d==="sep"?J().some(R=>R.id===g.id):me.some(R=>R.id===g.id);function ba(g,R){let X=Xe(R);g.classList.toggle("on",X);let je=g.querySelector(".cb-signo");je.innerHTML=X?i.bien:
i.mas,g.querySelector(".cb-cancion").setAttribute("aria-label",(d==="sep"?X?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+R.t+"»")}function ea(g){let R=A("li"),X=A("button","cb-redondo cb-oir"),je=A("button","cb-cancion"),
Qe=A("span");return R.dataset.id=g.id,X.innerHTML=ke===g.id?i.pausa:i.play,X.setAttribute("aria-label","Oír antes «"+g.t+"», solo tú"),X.onclick=()=>oa(g),Qe.append(A("b","",g.t),A("small","",[g.a,wt(g.s)].filter(Boolean).
join(" · "))),je.append(Qe,A("i","cb-signo")),je.onclick=()=>{if(d==="fila")z({id:g.id,t:g.t,a:g.a,s:g.s,art:g.art});else if(Xe(g))l.sep=J().filter(Oe=>Oe.id!==g.id),L(),r();else if(J().length>=$t){m(a("bib-cuenta"),`Ca\
ben ${$t}: quita uno para poner otro.`);return}else l.sep=J().concat([da(g)]),L(),r(),n();ba(R,g),Je()},R.append(X,je),ba(R,g),R}function Je(){let g=me.length,R=me.reduce((X,je)=>X+(je.s||0),0);m(a("bib-cuenta"),b.e!=="l\
ista"?"":d==="sep"?J().length+" de "+$t+" a mano":g?"En tu fila: "+Ao(g)+" · "+So(R):"Toca una canción para agregarla")}function Le(){if(a("bib").hidden)return;let g=a("canciones"),R=a("bib-dice"),X=a("grupos"),je=b.e===
"lista";if(g.textContent="",R.textContent="",X.textContent="",a("busca").disabled=!je,Je(),!je){let aa=A("p","",b.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador.\
 La cabina queda abierta: al volver, aparecen aquí.":b.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(R.appendChild(aa),b.e==="cerrada"){let ga=A(
"a","cb-fuerte","Entrar al panel");ga.href="/login",ga.target="_blank",ga.rel="noopener",R.appendChild(ga)}if(b.e!=="cargando"){let ga=A("button","cb-suave",b.e==="cerrada"?"Ya entré":"Intentar otra vez");ga.onclick=()=>{
ra()},R.appendChild(ga)}return}[["",b.todas.length]].concat(b.grupos).forEach(([aa,ga])=>{let Ea=A("button","",(aa||"Todas")+" "+ga);Ea.setAttribute("aria-pressed",String(aa===x)),Ea.onclick=()=>{x=aa,ee=80,Le(),g.scrollTop=
0},X.appendChild(Ea)});let Qe=qn(U).split(/\s+/).filter(Boolean),Oe=b.todas.filter(aa=>(!x||aa.g.includes(x))&&Qe.every(ga=>aa.q.includes(ga)));Oe.length||R.appendChild(A("p","",U?`No encuentro «${U}»${x?" en "+x:""}. \
Prueba con otra palabra.`:"No hay canciones aquí.")),Oe.slice(0,ee).forEach(aa=>g.appendChild(ea(aa))),g.dataset.hay=String(Oe.length>ee)}a("canciones").addEventListener("scroll",g=>{let R=g.currentTarget;if(R.dataset.hay===
"true"&&R.scrollTop+R.clientHeight>R.scrollHeight-500){let X=R.scrollTop;ee+=80,Le(),R.scrollTop=X}},{passive:!0});function ta(){a("canciones").querySelectorAll("li").forEach(g=>{let R=Number(g.dataset.id)===ke;g.firstChild.
innerHTML=R?i.pausa:i.play,g.firstChild.classList.toggle("on",R)})}function oa(g){if(S(),ke===g.id){ka();return}ke=g.id,ae.src=f(g),ae.a.src=ae.src;let R=ae.a.play();R&&R.catch(()=>{}),ta(),m(a("bib-cuenta"),e.sinFonos()?
"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+g.t+"». Esto no sale al aire.")}function ka(){ke&&(ke=0,ae.a.pause(),ta(),Je())}a("m-vol").value=l.volMus==null?60:l.volMus,a("s-vol").value=
l.volSep==null?80:l.volSep,a("m-baja").checked=l.baja!==!1,a("m-sola").checked=l.sola!==!1,a("m-play").onclick=Ee,a("m-sigue").onclick=()=>ze(K+1),a("m-parar").onclick=G,a("m-repite").onclick=()=>{l.repite=!l.repite,L(),
re()},a("mini-play").onclick=Ee,a("mini-otra").onclick=()=>ze(K+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=g=>{l.volMus=Number(g.target.value),L(),Z&&j.gain.setTargetAtTime(l.volMus/100,Z.currentTime,
.03)},a("s-vol").oninput=g=>{l.volSep=Number(g.target.value),L()},a("m-baja").onchange=g=>{l.baja=g.target.checked,L()},a("m-sola").onchange=g=>{l.sola=g.target.checked,L(),la()},a("m-avance").oninput=g=>{let R=y&&y.a;if(!R||
!isFinite(R.duration))return;O=!0;let X=Number(g.target.value)/1e3*R.duration;m(a("m-va"),wt(X)),m(a("m-falta"),"-"+wt(R.duration-X))},a("m-avance").onchange=g=>{let R=y&&y.a;O=!1,R&&isFinite(R.duration)&&(R.currentTime=
Math.min(Number(g.target.value)/1e3*R.duration,R.duration-1))},a("m-vaciar").onclick=()=>{let g=Me()?y.m:null;for(let R=me.length-1;R>=0;R--)me[R]!==g&&T(R);g||(K=-1,o())},a("m-radio").onclick=()=>Fe("fila"),a("s-elige").
onclick=()=>Fe("sep"),a("archivos").onchange=g=>{H(g.target.files),g.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>Ge(),a("bib").addEventListener("click",g=>{g.target.id==="cb-bib"&&Ge()});let va=0;a("bu\
sca").oninput=g=>{clearTimeout(va);let R=g.target.value.trim();va=setTimeout(()=>{U=R,ee=80,Le(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=g=>{g.key==="Enter"&&g.target.blur()},a("m-foto").onerror=g=>{let R=g.
target;R.src.indexOf("generic_song")<0&&(R.src="/static/img/generic_song.jpg")};function Sa(g){if(!a("bib").hidden)return g.key==="Escape"?(Ge(),!0):!1;if(g.key===" "&&me.length&&!Ra())return g.preventDefault(),document.
activeElement&&document.activeElement.blur(),Ee(),!0;let R=/^[1-9]$/.test(g.key)?J()[Number(g.key)-1]:null;return R?(v(R),!0):!1}return o(),r(),setTimeout(B,700),{conectar:He,nivelar:na,agachar:Y,hacerSitio:ge,frenar:se,
seguirla:oe,otra:Ae,alternar:Ee,callar:xe,alDia:re,queda:p,precargar:n,tecla:Sa,atras:be,cerrar:Ge,abierta:()=>!a("bib").hidden,meter:W,ponerSep:Te,quitarSep:ce,tieneSep:_,hayHueco:V,refrescar:de,renombrar:Pe,olvidar:he,
cancion:()=>Me()&&!w?y.m:null,separador:()=>fe,_:()=>({lista:me.map(g=>g.t),i:K,suena:Me(),bib:b.e,todas:b.todas.length,va:y?y.a.currentTime:0,nivel:te,guardados:N.size,plato:y===ue?"A":y===le?"B":""})}}var xo="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Gt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},sr=[["platillo","Platillo","",{}]],zo=([e,a,i,E],l)=>Object.assign({id:e,
n:a,d:i,g:l},l==="fondos"?{fondo:!0}:{},E),sn=Object.keys(qo).flatMap(e=>qo[e].map(a=>zo(a,e))).concat(sr.map(e=>zo(e,"")));var Pn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',lr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',_n=12,cr=30*1048576,_o=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Pn}Favoritos</button>${Gt.map(([a,i,E])=>`<button type="button" \
data-grupo="${a}" data-k="${E}" aria-pressed="false">${i}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Pn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${lr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Po(e){let{$:a,O:i,recordar:E,motor:l,movil:L}=e,
S=window.AF_SONIDOS||xo,c=null,h,u,f,A,m,Z=!1,j="",I=!1,ve=[],ue=null,le=0,$=new Map,ae=new Map,y=new Set,w=new Map,C=new Set,te=()=>i.favs||Do,fe=new Map(sn.map(p=>[p.id,p])),ke=p=>fe.get(p)||ve.find(q=>q.id===p),me=(p,q,N)=>{
let J=c.currentTime,r=p.gain,v=r.value;r.cancelScheduledValues(J),r.setValueAtTime(v,J),r.linearRampToValueAtTime(q,J+N)},K=p=>Math.pow(p/80,1.5),Re=()=>K(i.volSon==null?80:i.volSon),Ne=()=>.55*K(i.volFon==null?80:i.volFon);
function He(p,q){c=p.ctx,h=p.G,m=q,u=h(Re()),f=h(Ne()),A=h(1),u.connect(m),f.connect(A),A.connect(m);let N=h(1);return u.connect(N),A.connect(N),N}let Ye=p=>new Promise((q,N)=>{let J=c.decodeAudioData(p,q,N);J&&J.then&&J.
then(q,N)});async function Me(p){if(p.mio)return p.blob.arrayBuffer();let q=S+(p.archivo||p.id)+".mp3",N=null;try{N=await caches.open("af-sonidos");let r=await N.match(q);if(r)return r.arrayBuffer()}catch{}let J=await fetch(
q,{credentials:"omit"});if(!J.ok)throw new Error(String(J.status));return N&&N.put(q,J.clone()).catch(()=>{}),J.arrayBuffer()}function ze(p){if($.has(p)){let J=$.get(p);return $.delete(p),$.set(p,J),Promise.resolve(J)}if(ae.
has(p))return ae.get(p);let q=ke(p),N=Me(q).then(Ye).then(J=>{ae.delete(p),C.delete(p),$.set(p,J);let r=L?26:70;if(q.fondo)for(let v of $.keys())v!==p&&ke(v)&&ke(v).fondo&&!w.has(v)&&$.delete(v);for(let v of $.keys()){if($.
size<=r)break;!w.has(v)&&!te().includes(v)&&$.delete(v)}return J},J=>{throw ae.delete(p),J});return ae.set(p,N),N}let Ke=0;function re(){if(!c||Ke)return;let p=te().concat(Y().map(q=>q.id),L?[]:sn.map(q=>q.id)).find(q=>{
let N=ke(q);return N&&!N.fondo&&!$.has(q)&&!C.has(q)});p&&(Ke=1,ze(p).catch(()=>{C.add(p)}).then(()=>{Ke=0,setTimeout(re,30)}))}async function Ue(p){let q=ke(p);if(q){if(l(),w.has(p)){q.remate&&!w.get(p).cae?F(p):ne(p);return}
if(y.delete(p)){T(p);return}if(q.frena&&e.frenar&&!Z&&e.frenar()){ye(p,1.5);return}if(!$.has(p)){y.add(p),C.delete(p),T(p);let N=Date.now();try{await ze(p)}catch{let r=y.delete(p);C.add(p),T(p),r&&H("«"+q.n+"» no se pud\
o bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!y.delete(p))return;if(Date.now()-N>(q.fondo?9e3:2500)){T(p),H("«"+q.n+"» ya está listo. Tócalo otra vez.");return}}Ee(q,$.get(p)),q.remate&&ze(q.remate).
catch(()=>{})}}function Ee(p,q){!Z&&!p.fondo&&e.anota("sonido",{t:p.n,g:p.mio?"Los míos":(Gt.find(v=>v[0]===p.g)||[])[1]});let N=c.createBufferSource(),J=h(p.fondo?0:p.gana||1),r={n:N,g:J,s:p,t:0};if(N.buffer=q,N.connect(
J),J.connect(p.fondo?f:u),p.vuelta||p.fondo){let[v,Q]=p.vuelta||[0,q.duration];N.loop=!0,N.loopStart=v,N.loopEnd=Q}if(p.fondo){for(let[v,Q]of w)Q.s.fondo&&ne(v,1.4);Z||(e.calla(),i.ultFon=p.id,E()),me(J,p.gana||1,.9),N.start(
0,p.vuelta?p.vuelta[0]:0)}else N.start(),N.loop||(r.t=setTimeout(()=>G(p.id,r),q.duration*1e3),r.cola=setTimeout(()=>{r.cae=!0,_e()},Math.max(150,(q.duration-Math.min(1.2,q.duration*.3))*1e3)));w.set(p.id,r),r.desde=Date.
now(),r.dura=N.loop?0:q.duration,_e(),T(p.id),e.pintar()}let G=(p,q)=>{if(w.get(p)===q){w.delete(p);try{q.g.disconnect()}catch{}_e(),T(p),e.pintar()}};function ne(p,q){let N=w.get(p);if(!N)return;clearTimeout(N.t),clearTimeout(
N.cola);let J=q||(N.s.fondo?1.6:.16);me(N.g,0,J),w.delete(p),setTimeout(()=>{try{N.n.stop(),N.g.disconnect()}catch{}},J*1e3+60),_e(),T(p),e.pintar()}function F(p){let q=ke(p).remate;ne(p,.12),ze(q).then(N=>Ee(Object.assign(
{},ke(q),{id:p}),N)).catch(()=>{})}let we=p=>{y.clear();for(let q of[...w.keys()])ne(q,p);oe()},_e=()=>e.agachar(!Z&&[...w.values()].some(p=>!p.s.fondo&&!p.cae));function xe(p){if(!c)return;let q=(p?.42:1)*([...w.values()].
some(N=>!N.s.fondo&&!N.cae)?.5:1);q!==ue&&(A.gain.setTargetAtTime(q,c.currentTime,ue==null||q<ue?.12:.6),ue=q)}let Se=()=>{for(let p of w.values())if(p.s.fondo)return p.s;return null},Ie=()=>ke(i.ultFon)&&ke(i.ultFon).fondo?
i.ultFon:"fondo-oracion";async function na(){if(!Se()){let p=Ie(),q=await ze(p);Se()||Ee(ke(p),q)}return Se()}let ha=p=>{let q=Se();q&&ne(q.id,p||1.6)};function Y(){return j==="favoritos"?te().map(ke).filter(Boolean):j===
"mios"?ve:sn.filter(p=>p.g===j)}let ge=p=>p.mio?"mio":(Gt.find(q=>q[0]===p.g)||[])[2],se=p=>y.has(p.id)?"Cargando…":C.has(p.id)?"No se pudo bajar":w.has(p.id)&&p.remate&&!w.get(p.id).cae?"Toca: platillo":w.has(p.id)&&p.
fondo?"Sonando":p.d||"";function oe(){let p=a("sonidos"),q=Y(),N=te();p.textContent="",p.dataset.elige=String(I),q.forEach((r,v)=>{let Q=document.createElement("button"),n=(M,D)=>{let B=document.createElement(M);return D&&
(B.textContent=D),Q.append(B),B};Q.type="button",Q.className="cb-pad",Q.dataset.sonido=r.id,Q.dataset.k=ge(r),r.fondo&&(Q.dataset.fondo=""),n("i"),n("b",r.n),n("small");let b=n("em");if(b.innerHTML=Pn,b.hidden=!N.includes(
r.id)||j==="favoritos",j==="favoritos"&&!L&&v<9&&!I&&n("kbd","⇧"+(v+1)),Q.onclick=()=>I?qe(r.id):Ue(r.id),p.append(Q),I&&r.mio){let M=document.createElement("div");M.className="cb-mio",M.innerHTML='<input type="text" m\
axlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[D,B]=M.querySelectorAll("input");D.value=
r.n,B.checked=!!r.fondo,D.onchange=()=>{r.n=D.value.trim()||r.n,ia(r)},B.onchange=()=>{ne(r.id),r.fondo=B.checked,ia(r)},M.lastChild.onclick=()=>la(r),p.append(M)}T(r.id)});let J=j==="mios"&&!ve.length?"Aquí van los tuyo\
s: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":j==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":I?"Toca los que quieras te\
ner a mano. Hasta "+_n+".":j==="favoritos"&&!q.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(s),z(J),a("son-elige").setAttribute("aria-pressed",String(I)),a("son-elige").lastChild.textContent=
I?"Listo":j==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.grupo===j)))}let Ae="",s=0,z=p=>{Ae=p;let q=a("son-nota");
q.dataset.tono="",q.textContent=p,q.hidden=!p},H=(p,q)=>{let N=a("son-nota");N.hidden=!1,N.dataset.tono=q||"",N.textContent=p,clearTimeout(s),s=setTimeout(()=>z(Ae),6e3)};function T(p){let q=a("sonidos").querySelector('[\
data-sonido="'+p+'"]'),N=ke(p);if(!q||!N)return;let J=w.get(p),r=q.firstChild;if(q.setAttribute("aria-pressed",String(!!J)),q.toggleAttribute("data-espera",y.has(p)),q.toggleAttribute("data-sigue",!!J&&!J.dura),q.querySelector(
"small").textContent=se(N),r.style.transition="none",r.style.transform="",J&&J.dura){let v=(Date.now()-J.desde)/1e3;r.style.transform=`scaleX(${Math.min(1,v/J.dura)})`,r.offsetWidth,r.style.transition="transform "+Math.max(
0,J.dura-v)+"s linear",r.style.transform="scaleX(1)"}}let ye=(p,q)=>{let N=a("sonidos").querySelector('[data-sonido="'+p+'"]');N&&(N.setAttribute("aria-pressed","true"),setTimeout(()=>T(p),q*1e3))},De=p=>{j=p,i.grupoSon=
p,E(),oe(),re()};function qe(p){let q=te().slice(),N=q.indexOf(p);if(N>=0)q.splice(N,1);else if(q.length>=_n){H("Ya tienes "+_n+". Quita uno para poner otro.","ojo");return}else q.push(p);i.favs=q,E();let J=a("sonidos").
scrollTop;oe(),a("sonidos").scrollTop=J}let ua=(p,q)=>new Promise((N,J)=>{let r=indexedDB.open("af-cabina",1);r.onupgradeneeded=()=>r.result.createObjectStore("sonidos",{keyPath:"id"}),r.onerror=()=>J(r.error),r.onsuccess=
()=>{let v=r.result,Q=v.transaction("sonidos",p),n=q(Q.objectStore("sonidos"));Q.oncomplete=()=>{v.close(),N(n&&n.result)},Q.onabort=Q.onerror=()=>{v.close(),J(Q.error)}}}),ia=({id:p,n:q,d:N,fondo:J,gana:r,blob:v,cuando:Q})=>ua(
"readwrite",n=>n.put({id:p,n:q,d:N,fondo:J,gana:r,blob:v,cuando:Q,mio:!0})).catch(()=>H("No se pudo guardar en este equipo.","mal"));async function la(p){ne(p.id),ve=ve.filter(q=>q!==p),$.delete(p.id),i.favs&&(i.favs=i.favs.
filter(q=>q!==p.id),E()),oe(),await ua("readwrite",q=>q.delete(p.id)).catch(()=>{})}function o(p){let q=p.getChannelData(0),N=p.numberOfChannels>1?p.getChannelData(1):q,J=Math.round(p.sampleRate*.4),r=0,v=0;for(let Q=0;Q<
q.length;Q+=J>>1){let n=0,b=Math.min(q.length,Q+J);for(let M=Q;M<b;M++){let D=q[M],B=N[M];n+=D*D+B*B;let W=Math.max(Math.abs(D),Math.abs(B));W>v&&(v=W)}r=Math.max(r,n/(2*J))}return Math.min(6,.26/(Math.sqrt(r)+1e-6),1.3/
(v+1e-6))}async function O(p){l();let q=0,N=null;for(let J of p){if(J.size>cr){H("«"+J.name+"» pesa demasiado: hasta 30 MB.","mal");continue}H("Preparando «"+J.name+"»…");try{let r=await Ye(await J.arrayBuffer()),v="\
mio-"+Date.now().toString(36)+q,Q=(J.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);N={id:v,n:Q.charAt(0).toUpperCase()+Q.slice(1),d:r.duration<60?Math.max(1,Math.round(
r.duration))+" s":Math.round(r.duration/60)+" min",fondo:r.duration>45,gana:o(r),blob:J,cuando:Date.now(),mio:!0},await ia(N),ve.push(N),$.set(v,r),q++}catch{H("«"+J.name+"» no se pudo abrir: no parece un archivo de son\
ido.","mal");return}}q&&(j="mios",i.grupoSon=j,E(),oe(),ie(),H(q===1?"«"+N.n+"» quedó en «Míos».":q+" sonidos quedaron en «Míos»."))}ua("readonly",p=>p.getAll()).then(p=>{ve=(p||[]).sort((q,N)=>q.cuando-N.cuando),
oe()}).catch(()=>{});function ie(){let p=a("son-g"),q=p.querySelector("[aria-pressed=true]");q&&p.scrollTo({left:q.offsetLeft-p.offsetLeft-(p.clientWidth-q.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(p=>{p.onclick=()=>{De(p.dataset.grupo),ie()}}),a("son-elige").onclick=()=>{I=!I,oe()},a("son-mas").querySelector("input").onchange=p=>{let q=[...p.target.files];p.target.value="",q.length&&O(q)},
a("e-vol").value=i.volSon==null?80:i.volSon,a("e-vol").oninput=p=>{i.volSon=Number(p.target.value),E(),c&&u.gain.setTargetAtTime(Re(),c.currentTime,.03)},a("e-fon").value=i.volFon==null?80:i.volFon,a("e-fon").oninput=p=>{
i.volFon=Number(p.target.value),E(),c&&f.gain.setTargetAtTime(Ne(),c.currentTime,.03)},j=["favoritos",...Gt.map(p=>p[0])].includes(i.grupoSon)?i.grupoSon:"favoritos",oe(),{conectar:He,preparar:re,tocar:Ue,parar:ne,pararTodo:we,
pararFondo:ha,nivelar:xe,fondo:Se,acompana:na,alistarFondo:()=>ze(Ie()).catch(()=>{}),suenan:()=>w.size,largo:()=>[...w.values()].some(p=>!p.dura||p.dura>2.5),probar:p=>{Z=p,we(.05)},favorito:p=>{let q=te()[p];q&&Ue(q)},
_:()=>({vivos:[...w.keys()],hechos:$.size,pide:[...y],fallo:[...C],grupo:j,favs:te(),mios:ve.map(p=>({id:p.id,n:p.n,gana:p.gana,fondo:p.fondo})),fondo:(Se()||{}).id||"",volumen:u?u.gain.value:0,baja:A?A.gain.value:1})}}var Oo=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],ur=["Suave","Normal","Fuerte"],No=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${_o(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Oo.map(([a,i,E])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${i}</b><small>${E}</small></button>`).join("")}</div\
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
round(a*e.sampleRate),E=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let L=E.getChannelData(l),S=0;for(let c=0;c<i;c++){let h=c/i,u=.5*Math.pow(1-h,1.5)+.05;S+=(Math.random()*2-1-S)*u,L[c]=S/Math.sqrt(u)*Math.pow(
10,-3*h)*Math.min(1,c/500)}}return E}function pr(e){let a=e.sampleRate*3,i=e.createBuffer(1,a,e.sampleRate),E=i.getChannelData(0);for(let l=0;l<a;l++)E[l]=(Math.random()*2-1)*.1;for(let l=0;l<46;l++){let L=Math.floor(Math.
random()*(a-300)),S=Math.pow(Math.random(),3)*1.6+.25;for(let c=0;c<120;c++)E[L+c]+=(Math.random()*2-1)*S*Math.exp(-c/16)}return i}var mr=e=>{let a=new Float32Array(1025);for(let i=0;i<1025;i++)a[i]=Math.tanh(e*(i/512-1))/
Math.tanh(e);return a};function br(e,a,i,E){let l=j=>{let I=e.createGain();return I.gain.value=j,I},L=l(1),S=l(1),c=[],h=(j,I,ve,ue)=>{let le=e.createBiquadFilter();return le.type=j,le.frequency.value=I,ve!=null&&(le.Q.value=
ve),ue!=null&&(le.gain.value=ue),le},u=(...j)=>{j.reduce((I,ve)=>(I.connect(ve),ve))},f=(j,I)=>{let ve=e.createDynamicsCompressor();return ve.threshold.value=j,ve.knee.value=10,ve.ratio.value=I,ve.attack.value=.004,ve.release.
value=.16,ve},A=j=>{let I=e.createWaveShaper();return I.curve=mr(j),I.oversample="2x",I},m=!1,Z=.06;if(a==="locutor")u(L,h("lowshelf",160,null,[3,5,7][i]),h("peaking",390,1,[-2,-3,-4][i]),h("peaking",3300,.9,[2.5,4,5.5][i]),
h("highshelf",9500,null,[1,2,3][i]),f(-30,4),l([.8,.72,.64][i]),S);else if(a==="templo"){m=!0,Z=3.2;let j=e.createDelay(.1),I=e.createConvolver();j.delayTime.value=.022,I.buffer=fr(e,3),u(L,j,h("highpass",220),h("lowpass",
5200),I,l([.45,.85,1.5][i]),S)}else if(a==="eco"){m=!0,Z=4;let j=e.createDelay(1),I=l([.3,.42,.55][i]),ve=h("lowpass",3200),ue=h("highpass",240);j.delayTime.value=.33,u(L,ve,ue,j,l([.34,.5,.68][i]),S),j.connect(I),I.connect(
ve)}else if(a==="telefono")u(L,h("highpass",430),h("highpass",430),h("lowpass",3e3),h("lowpass",3e3),h("peaking",1700,1,5),f(-26,6),l([1.4,2.2,3.4][i]),A([1.2,2,3.2][i]),l([.66,.39,.26][i]),S);else if(a==="antigua"){let j=e.
createDelay(.05),I=e.createOscillator(),ve=l(5e-4),ue=e.createBufferSource(),le=l([.1,.17,.28][i]),$=h("highpass",520);j.delayTime.value=.008,I.frequency.value=.9,I.connect(ve),ve.connect(j.delayTime),I.start(),ue.buffer=
pr(e),ue.loop=!0,ue.start(),u(L,f(-28,5),l([1.8,2.8,4.4][i]),A([1.6,2.6,4][i]),j,$,h("highpass",520),h("lowpass",2500),h("lowpass",2500),h("peaking",1150,1.1,4),l([.56,.4,.31][i]),S),ue.connect(le),le.connect($),c.push(I,
ue)}else a==="profunda"&&(E.parameters.get("r").value=[.87,.8,.73][i],u(L,E,h("lowshelf",170,null,3),h("peaking",2600,.8,3),l(.8),S),Z=.08);return{e:L,s:S,seco:m,cola:Z,quitar:()=>{c.forEach(j=>{try{j.stop()}catch{}});try{
S.disconnect(),a==="profunda"&&E.disconnect()}catch{}}}}function Io({anota:e,$:a,O:i,recordar:E,motor:l,pintar:L,yo:S,movil:c,mesa:h}){let u=null,f,A,m,Z,j,I=!1,ve=0,ue=!1,le={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},$={id:"natural",rama:null,grave:null},ae=()=>I?$:le,y=Po({$:a,O:i,recordar:E,motor:l,movil:c,pintar:L,agachar:re=>h().agachar(re),frenar:()=>h().frenar(),calla:()=>h().hacerSitio(),anota:e}),w=(re,Ue)=>a("p-v\
oz").querySelectorAll(re).forEach(Ue),C=re=>{let Ue=(i.fuerza||{})[re];return Ue==null?1:Ue},te=(re,Ue,Ee)=>{let G=u.currentTime,ne=re.gain,F=ne.value;ne.cancelScheduledValues(G),ne.setValueAtTime(F,G),ne.linearRampToValueAtTime(
Ue,G+Ee)};function fe(re){u=re.ctx,f=re.G,A=f(1),le.seco=f(1),le.sale=f(1),m=f(1),Z=f(1),j=f(1),$.seco=f(1),$.sale=f(0),A.connect(le.seco),le.seco.connect(le.sale),le.sale.connect(Z),Z.connect(j),$.seco.connect($.sale),$.
sale.connect(j),m.connect(re.maestro);let Ue=y.conectar(re,m);return u.audioWorklet?Ro(u).then(Ee=>{le.grave=Ee,le.id==="profunda"&&me(le)}).catch(ke):ke(),le.id!=="natural"&&me(le),{entra:A,sale:le.sale,oreja:j,sonidos:Ue}}
let ke=()=>{ue=!0,w("[data-voz=profunda]",re=>{re.hidden=!0}),ae().id==="profunda"&&K("natural")};function me(re){if(!u)return;let Ue=re.rama;if(re.rama=null,Ue)try{te(Ue.e,0,.03),Ue.seco||te(Ue.s,0,.03),setTimeout(()=>{
(!re.rama||re.rama.id!=="profunda"||Ue.id!=="profunda")&&Ue.quitar();try{A.disconnect(Ue.e)}catch{}},Ue.cola*1e3+60)}catch{}if(re.id!=="natural"&&(re.id!=="profunda"||re.grave)){if(Ue&&Ue.id==="profunda"&&re.id==="profun\
da"){re.rama=Ue,re.grave.parameters.get("r").value=[.87,.8,.73][C(re.id)],te(Ue.e,1,.03),te(Ue.s,1,.03);return}re.rama=br(u,re.id,C(re.id),re.grave),re.rama.id=re.id,re.rama.e.gain.value=0,A.connect(re.rama.e),re.rama.s.
connect(re.sale),te(re.rama.e,1,.03)}te(re.seco,!re.rama||re.rama.seco?1:0,.03)}function K(re){let Ue=ae();re===Ue.id||re==="profunda"&&ue||(Ue.id=re,I||(i.voz=re,E()),me(Ue),ze(),L())}function Re(re){if(re!==I){if(l(),clearTimeout(
ve),y.probar(re),I=re,re)$.id=le.id,A.connect($.seco),!$.grave&&!ue&&Ro(u).then(Ue=>{$.grave=Ue,I&&$.id==="profunda"&&me($)}).catch(()=>{}),me($),te(m,0,.01);else{$.id="natural",me($);try{A.disconnect($.seco)}catch{}ve=setTimeout(
()=>te(m,1,.03),260)}te($.sale,re?1:0,.04),te(Z,re?0:1,.04),ze(),L()}}let Ne=()=>{let re=$.id;Re(!1),K(re)};function He(re,Ue){let Ee=0,G=0,ne="",F=!1,we=0,_e=0;re.addEventListener("pointerdown",Se=>{Se.button||(l(),ne=ae().
id,F=!1,G=performance.now(),we=Se.clientX,_e=Se.clientY,clearTimeout(Ee),Ee=setTimeout(()=>{F=!0,K(Ue)},Se.pointerType==="mouse"?0:80))});let xe=Se=>{if(!G)return;clearTimeout(Ee);let Ie=performance.now()-G>450;G=0,Se.type===
"pointercancel"?F&&K(ne):K(Ie?ne:ne===Ue?"natural":Ue)};re.addEventListener("pointermove",Se=>{G&&performance.now()-G<350&&Math.hypot(Se.clientX-we,Se.clientY-_e)>14&&xe({type:"pointercancel"})}),re.addEventListener("poi\
nterup",xe),re.addEventListener("pointercancel",xe),re.addEventListener("contextmenu",Se=>Se.preventDefault()),re.addEventListener("click",Se=>{Se.detail===0&&(l(),K(ae().id===Ue?"natural":Ue))})}let Ye="";function Me(re){
if(re){if(Ye)return;Ye=ae().id==="eco"?"natural":ae().id,l(),K("eco")}else Ye&&(K(Ye),Ye="")}function ze(){let re=S(),Ue=ae();w("[data-voz]",Se=>Se.setAttribute("aria-pressed",String(Se.dataset.voz===Ue.id))),a("fuerza").
hidden=Ue.id==="natural",w("[data-fuerza]",Se=>Se.setAttribute("aria-pressed",String(Number(Se.dataset.fuerza)===C(Ue.id))));let Ee=a("e-prueba"),G=a("e-sacar"),ne=I?re.oye?"Probando: solo tú lo oyes":"Probando. Enciend\
e «Oírme en mis audífonos»":re.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",F=re.graba?"Ponerlo":"Sacar al aire",we=F+": "+Ke($.id);Ee.hidden=!re.aire,Ee.firstChild.checked=I,Ee.dataset.si=
String(I),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(I),Ee.querySelector("small").textContent!==ne&&(Ee.querySelector("small").textContent=ne),G.hidden=!I||$.id===le.id,G.setAttribute("aria-label",we),
G.textContent!==F&&(G.textContent=F);let _e="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(re.aire||re.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),xe=a("e-dice");xe.textContent!==
_e&&(xe.textContent=_e),a("e-probar").hidden=re.aire||!re.abierto}w("[data-voz]",re=>{re.dataset.voz==="natural"?re.onclick=()=>K("natural"):He(re,re.dataset.voz)}),w("[data-fuerza]",re=>{re.onclick=()=>{i.fuerza=Object.
assign({},i.fuerza,{[ae().id]:Number(re.dataset.fuerza)}),E(),me(ae()),ze()}}),a("e-prueba").firstChild.onchange=re=>Re(re.target.checked),a("e-sacar").onclick=Ne;function Ke(re){return(Oo.find(Ue=>Ue[0]===re)||[])[1]}return ze(),
{conectar:fe,son:y,dejarPrueba:()=>{I&&Re(!1)},tecla:Me,pintar:ze,voz:K,activa:()=>le.id,nombre:()=>Ke(le.id),quitar:()=>{Re(!1),K("natural")},acabo:()=>{Re(!1),y.pararTodo(.3),le.id!=="locutor"&&K("natural")},_:()=>({activa:ae().
id,enAire:le.id,prueba:I,nivel:C(ae().id),son:y._(),grave:!!le.grave,aire:m?m.gain.value:1})}}var hr=[1875,2344,2812],On=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,vr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Bo=e=>new Promise(a=>setTimeout(a,e)),Vo=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function gr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),i=a?a[1]:e,E=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+i:(On.test(i)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(i)?"Parlantes":i)+(E?" · "+E:"")}function Uo({$:e,O:a,recordar:i,motor:E,suave:l,hoja:L,cerrarHoja:S,avisar:c,pintar:h,abrirMic:u,yo:f}){let A=null,m=null,Z=null,j=null,I=!1,ve=!1,ue=!1,le="",$="",ae="",y=0,w=[],C=()=>a.
volOido==null?100:a.volOido,te=(T,ye)=>{T.textContent!==ye&&(T.textContent=ye)};function fe(T){A=T.ctx,m=T.G(1),Z=T.G(0),j=T.G(C()/100);let ye=T.limitador();return T.voz.connect(Z),Z.connect(m),m.connect(ye),ye.connect(j),
j.connect(A.destination),Ne(),m}function ke(T){T=T.filter(De=>De.kind==="audiooutput"&&De.label);let ye=T.find(De=>De.deviceId==="default");w=T.filter(De=>De.deviceId&&!/^(default|communications)$/.test(De.deviceId)).map(
De=>({id:De.deviceId,t:De.label,n:gr(De.label),base:!!ye&&ye.label.endsWith(De.label)})),Ne()}let me=()=>w.find(T=>T.id===a.salida)||w.find(T=>T.base)||{id:"",t:"",n:""},K=()=>w.length>1&&!!(A&&A.setSinkId),Re=()=>[a.salida||
""].concat(f().mics.map(T=>T.id),w.map(T=>T.id)).join("|");async function Ne(){if(!A||!A.setSinkId)return;let T=w.some(ye=>ye.id===a.salida)?a.salida:"";if(A.sinkId!==T){try{await A.setSinkId(T)}catch{if(T)try{await A.setSinkId(
"")}catch{}}A.state!=="running"&&A.resume().catch(()=>{})}}let He=T=>{T.setSinkId&&w.some(ye=>ye.id===a.salida)&&T.setSinkId(a.salida).catch(()=>{})};function Ye(T,ye){let De=(ua,ia)=>{let la=document.createElement("opti\
on");la.value=ua,la.textContent=ia,T.appendChild(la)},qe=w.find(ua=>ua.base);De("",qe?qe.n+" (la de este equipo)":"La de este equipo"),w.forEach(ua=>{ua!==qe&&De(ua.id,ua.n)}),T.value=w.some(ua=>ua.id===a.salida&&ua!==qe)?
a.salida:"",T.onchange=async()=>{a.salida=T.value,i(),le="",I&&l(Z,0,.005),await Ne(),ye()}}let Me=()=>{let T=f().flujo;return!!T&&T.getAudioTracks()[0].getSettings().echoCancellation===!0},ze=()=>ve||I||!!a.oirme&&!ue,Ke=()=>{
f().flujo&&a.modo!=="mesa"&&!Me()&&!ze()&&u(!0)};async function re(T){if(ve||f().ocupado)return;if(I){a.oirme=!1,i(),Ee();return}a.oirme=!0,i(),ve=!0,ue=!1,E(),h();let ye="";try{if((!f().flujo||Me())&&!await u(!!f().flujo))
return;ye=f().fase==="lista"?await G():le===Re()||On.test(me().t)?"bien":"aire"}finally{ve=!1,h()}ye==="bien"?Ue():ye==="bocina"?(ue=!0,Ke(),T?c("Eso suena por la bocina. Conecta tus audífonos para oírte."):ne("bocina")):
ye==="aire"?ne("aire"):T||c("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Ue(){f().flujo&&(I=!0,ue=!1,le=Re(),na=Se=se=ge=0,xe.length=0,l(Z,1,.04),h(),setTimeout(
h,1600))}function Ee(){I=!1,Z&&l(Z,0,.008),h(),f().fase==="lista"&&Ke()}async function G(){for(let ie=0;ie<12&&!f().senal;ie++)await Bo(100);if(!f().senal)return"sordo";let T=f().crudo,ye=new Float32Array(T.frequencyBinCount),
De=A.sampleRate/T.fftSize,qe=hr.map(ie=>Math.round(ie/De)),ua=A.currentTime+.14,ia=[];T.smoothingTimeConstant=0,qe.forEach((ie,p)=>{let q=A.createOscillator(),N=A.createGain(),J=ua+p*.17;q.frequency.value=ie*De,N.gain.setValueAtTime(
0,J),N.gain.linearRampToValueAtTime(.13,J+.012),N.gain.setValueAtTime(.13,J+.09),N.gain.exponentialRampToValueAtTime(4e-4,J+.27),q.connect(N),N.connect(A.destination),q.start(J),q.stop(J+.3)});for(let ie=performance.now()+
1250;performance.now()<ie;await Bo(15))T.getFloatFrequencyData(ye),ia.push({t:A.currentTime,nota:qe.map(p=>Math.max(ye[p-1],ye[p],ye[p+1])),lado:qe.map(p=>Math.max(ye[p-5],ye[p+5]))});if(ia.length<20)return"sordo";let la=ie=>ie.
sort((p,q)=>p-q)[ie.length>>1],o=a.fuga&&a.fuga.con===Re()?Math.min(-40,a.fuga.db+8):-66,O=0;y=-99;for(let ie=0;ie<.6;ie+=.015){let p=qe.map((q,N)=>{let J=ua+N*.17+ie,r=ia.filter(n=>n.t>=J+.02&&n.t<=J+.1),v=ia.filter(n=>n.
t>=J-.075&&n.t<=J-.01);if(!r.length||!v.length)return 0;let Q=la(r.map(n=>n.nota[N]));return Q>o&&Q-la(r.map(n=>n.lado[N]))>8&&Q-la(v.map(n=>n.nota[N]))>8?Q:0}).filter(Boolean);p.length>O&&(O=p.length,y=Math.min(...p),ae=
O+" de 3, "+Math.round(y)+" dB, "+Math.round(ie*1e3)+" ms")}return O||(ae="ninguno"),O>1?"bocina":"bien"}function ne(T){let ye=()=>{S(),a.oirme=!1,i()},De=()=>{S(),I&&(I=!1,l(Z,0,.008)),re()},qe=()=>{S(),ue=!1,Me()?u(!0).
then(Ue):Ue()},[ua,ia,la]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra ve\
z.</p>",[["Ahora no",ye],["Sí, son audífonos",()=>{a.fuga={con:Re(),db:Math.round(y)},i(),qe()}],["Probar otra vez",De,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",f().fase==="graba"?"<p>Estás grabando. Si tu v\
oz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{ye(),Ke()}],["Sí, oírme",qe,"fuerte"]]],nada:["Si no te \
oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(f().fase==="lista"?"<li>Toca «Probar»: suenan\
 tres toques suaves.</li>":"")+"</ul>",f().fase==="lista"?[["Cerrar",S],["Probar",De,"fuerte"]]:[["Entendido",S,"fuerte"]]]}[T];L(ua,ia+(K()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-n\
ota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),la),e("salida")&&Ye(e("salida"),()=>{(T!=="aire"||On.test(me().t))&&De()})}function F(){$||($=Re()),I&&l(Z,0,.005)}function we(){let T=$!==
Re();if($="",Ne(),!T){I&&l(Z,1,.05);return}let ye=I;I=!1,le="",ue=!1,h(),f().fase==="lista"?a.oirme&&f().flujo&&setTimeout(()=>{!I&&a.oirme&&re(!0)},700):ye&&(c("Cambiaron tus audífonos. Cuando los tengas puestos, toca «\
Oírme»."),ue=!0,Ke())}let _e=new Float32Array(512),xe=[],Se=0,Ie=0,na=0,ha=0,Y=0,ge=0,se=0;function oe(T){if(!I){xe.length=0;return}let ye=f().crudo;ye.smoothingTimeConstant=0,ye.getFloatFrequencyData(_e);let De=8,qe=1e-12,
ua=0;for(let o=8;o<420;o++)qe+=Math.pow(10,_e[o]/10),_e[o]>_e[De]&&(De=o);let ia=10*Math.log10(qe);if(na){if(T-na>150&&(Y=Math.min(Y,ia)),T-na<560)return;if(na=0,xe.length=0,Se=-30,Y>ha-10){ge=T+Math.min(9e4,4e3*Math.pow(
3,se++)),l(Z,1,.05);return}I=!1,ue=!0,le="",h(),c("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ke();return}xe.push(ia),xe.length>12&&xe.shift(),ha=xe.reduce((o,O)=>o+O,0)/xe.length;for(let o=De-
2;o<=De+2;o++)ua+=Math.pow(10,_e[o]/10);Se=_e[De]>-34&&ua>.8*qe&&Math.abs(De-Ie)<2?Se+1:Math.min(Se,0),Ie=De;let la=T>ge&&xe.length===12&&ha>-42&&Math.max(...xe)-Math.min(...xe)<8;(Se>=4||la)&&(la||(ha=ia),na=T,Y=0,l(Z,0,
.004))}let Ae=()=>vr.test(me().t)||!!A&&(A.baseLatency||0)+(A.outputLatency||0)>.15;function s(){let T=e("oirme"),ye=f();T.setAttribute("aria-checked",String(I)),T.dataset.prueba=String(ve),te(T.querySelector("b"),ve?"Un\
 momento…":I?"Te estás oyendo":"Oírme en mis audífonos"),te(T.querySelector("small"),ve?ye.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":I?ye.mudo?ye.fase==="graba"?"Solo tú: tu voz no se gra\
ba":"Solo tú: los oyentes no te escuchan":Ae()?"Sin cable te llega un poco tarde":ye.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!I&&C()===
100,e("oido-no").hidden=!I}e("oirme").onclick=()=>re(),e("oido-no").onclick=()=>ne("nada"),e("voido").value=C(),e("voido").oninput=T=>{a.volOido=Number(T.target.value),i(),j&&l(j,a.volOido/100,.03)};let z=null,H=null;return{
conectar:fe,leer:ke,por:He,oye:()=>I,sinEco:ze,alternar:re,antes:F,cambio:we,vigilar:oe,pintar:s,revisar:Ne,abierto:()=>{a.oirme&&!I&&f().fase==="lista"&&re(!0)},cerrado:()=>{I=!1,Z&&l(Z,0,.008)},_:()=>{m&&!z&&(z=A.createAnalyser(),
z.fftSize=2048,j.connect(z),H=new Float32Array(2048));let T=0;if(z){z.getFloatTimeDomainData(H);for(let ye of H)T=Math.max(T,Math.abs(ye))}return{si:I,probando:ve,bocina:ue,eco:Me(),oye:T,medida:ae,sale:me().n,salidas:w.
map(ye=>ye.n)}}}}function yr(){let a=new DataView(new ArrayBuffer(160044)),i=(E,l)=>{for(let L=0;L<l.length;L++)a.setUint8(E+L,l.charCodeAt(L))};i(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),i(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),i(36,"data"),a.setUint32(40,8e4*2,!0);for(let E=0;E<8e4;E++)a.setInt16(44+E*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Ho(e){let a=null,i=!1,E=null,l=0,L=0,S=0,c=null,h="",u=!1;function f(){a||(a=new Audio(URL.createObjectURL(yr())),a.loop=!0,a.addEventListener("pause",()=>{
i&&setTimeout(()=>{i&&a.paused&&a.play().catch(()=>{})},250)})),i=!0,a.play().catch(()=>{}),m()}function A(){i=!1,a&&a.pause(),j(),c=null,u=!1,h="";let ae=navigator.mediaSession;if(ae)try{ae.metadata=null,ae.playbackState=
"none",["play","pause","nexttrack"].forEach(y=>ae.setActionHandler(y,null))}catch{}}function m(){let ae=navigator.mediaSession;if(!ae||!i)return;let y=e.yo(),w=y.cancion?"Suena «"+y.cancion.t+"»":y.mudo?"Micrófono cerr\
ado":"Tu micrófono está abierto";if(w!==h){h=w;try{ae.metadata=new MediaMetadata({title:"Estás al aire",artist:w,album:"Avivando el Fuego Radio",artwork:[{src:y.cancion&&y.cancion.art||e.foto}]}),ae.playbackState="pla\
ying",ae.setActionHandler("play",()=>e.mesa().alternar()),ae.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),ae.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function Z(){try{let ae=URL.
createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),y=new Worker(ae);y.onmessage=ve,E=()=>{y.terminate(),URL.revokeObjectURL(ae)}}catch{let y=setInterval(ve,200);E=()=>clearInterval(
y)}}let j=()=>{E&&(E(),E=null)};function I(){c={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},l=0,S=Date.now(),u=!1,E||Z()}function ve(){let ae=Date.now(),y=e.yo();if(!c||!y.aire){j();return}e.mirar(),m();
let w=Math.min(ae-S,2e3);if(S=ae,!c.cedida){if(y.suena||y.voz){l=0,c.fondoEn&&!y.voz&&e.son().fondo()&&ae-c.fondoEn>(window.AF_RATO||18e4)&&(c.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}c.nada+=w,l=l||ae,ae-l>(e.
movil?100:1500)&&ae>L&&ue(ae)}}function ue(ae){L=ae+4e3,e.sinPrueba();let y=c.canciones.length<40&&e.mesa().seguirla();if(y){c.canciones[c.canciones.length-1]!==y.t&&c.canciones.push(y.t),L=ae+1500;return}let w=c;e.son().
acompana().then(C=>{c!==w||!C||(c.fondo=C.n,c.fondoEn=c.fondoEn||Date.now())},()=>{c===w&&!c.cedida&&e.yo().aire&&(c.cedida=!0,e.ceder())})}function le(){j();let ae=c;if(c=null,!ae)return null;if(ae.cedida){let y=()=>{u=
!!e.son().fondo(),e.retomar()};e.son().acompana().then(y,y)}else u=!!ae.fondo&&!!e.son().fondo();return ae}function $(){u&&(u=!1,e.son().pararFondo(5))}return{sostener:f,soltar:A,rotular:m,sale:I,vuelve:le,habla:$,_:()=>({
puesto:i,suena:!!a&&!a.paused,r:c,sueltaFondo:u,dicho:h})}}var Fo={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},Nn=["guion","mensajes","reportes"],In=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Fo[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,$o=()=>In("guion","Abriendo tu guion…"),Go=()=>In("mensajes","Abr\
iendo los mensajes…"),Qo=()=>In("reportes","Abriendo tus reportes…");function Wo(e){let{$:a}=e,i={guion:null,mensajes:null,reportes:null},E=!1,l=!1,L=0,S=0,c=0,h="",u=0,f={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function A(y){let w=i[y];if(w&&!w.fallo)return;let C=a("p-"+y),te=C.querySelector(".cb-marco-dice");w&&w.f.remove();let fe=document.createElement("iframe"),ke=i[y]={f:fe,hola:!1,fallo:!1,t:0};fe.title=Fo[y],
fe.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",fe.src=e.web+"/cabina/"+y+"?incrustado=cabina",te.hidden=!1,te.firstChild.textContent="Abriendo "+f[y]+"…",te.lastChild.hidden=!0;let me=()=>{ke.
hola||i[y]!==ke||(ke.fallo=!0,te.hidden=!1,te.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+f[y]+".",te.lastChild.hidden=!1)};ke.t=setTimeout(()=>{ke.cargo||me()},15e3),
fe.onload=()=>{fetch(fe.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ke.cargo=!0,ke.fallo=!1,te.hidden=!0,y==="mensajes"&&setTimeout(()=>{i[y]===ke&&!ke.hola&&(ke.sinHola=!0,ve())},2500)},()=>{clearTimeout(ke.t),me()})},
C.append(fe)}let m=(y,w)=>{let C=i[y];if(C&&(C.hola||w.tipo==="guarda"))try{C.f.contentWindow.postMessage(Object.assign({af:"cabina"},w),e.web)}catch{}};window.addEventListener("message",y=>{if(y.origin!==e.web||!y.data)
return;let w=y.data.af,C=i[w];if(!C||y.source!==C.f.contentWindow)return;let te=y.data;if(te.tipo==="hola")C.hola=!0,C.fallo=!1,clearTimeout(C.t),a("p-"+w).querySelector(".cb-marco-dice").hidden=!0,m(w,{tipo:"hola"}),m(w,
ue()),m(w,{tipo:"visible",si:e.seVe(w)}),w==="mensajes"&&ve();else if(w==="mensajes"&&te.tipo==="guardado"){let fe=Z.get(te.id);if(!fe)return;Z.delete(te.id),clearTimeout(fe.t),te.ok?fe.si(te.datos):fe.no({motivo:te.motivo||
"no"})}else w==="reportes"&&te.tipo==="pide"?e.trae(String(te.que||""),te.datos||{}).then(fe=>m(w,{tipo:"trae",id:te.id,ok:!0,datos:fe}),fe=>m(w,{tipo:"trae",id:te.id,ok:!1,motivo:fe&&fe.cerrada?"cerrada":fe&&fe.motivo||
(navigator.onLine===!1?"red":"no")})):w==="guion"&&te.tipo==="voz"?(E=!!te.quiero,E&&m(w,{tipo:"voz",hablando:l})):w==="guion"&&te.tipo==="pantalla"?e.pantalla(!!te.completa):w==="mensajes"&&te.tipo==="sin-leer"?e.sinLeer(
Math.max(0,Math.min(999,Number(te.cuantos)||0))):w==="mensajes"&&te.tipo==="ir"&&te.parte==="guion"&&(A("guion"),e.ver("guion"))}),Nn.forEach(y=>{a("p-"+y).querySelector("[data-otra-vez]").onclick=()=>A(y)});let Z=new Map,
j=0;function I(y,w,C){return A("mensajes"),new Promise((te,fe)=>{let ke=++j,me={si:te,no:fe,que:y,datos:w,ida:!1};Z.set(ke,me),ve(),me.t=setTimeout(()=>{Z.delete(ke);let K=i.mensajes;fe({motivo:K&&K.cargo&&!K.hola?"sesio\
n":"red"})},C||25e3)})}function ve(){let y=i.mensajes;y&&(y.hola||y.sinHola)&&Z.forEach((w,C)=>{w.ida||(w.ida=!0,m("mensajes",{tipo:"guarda",id:C,que:w.que,datos:w.datos}))})}let ue=()=>Object.assign({tipo:"estado"},e.yo());
function le(){if(!i.guion&&!i.mensajes&&!i.reportes)return;let y=e.yo(),w=[y.alAire,y.desde,y.microfono,y.cancion].join("|"),C=Date.now();if(w===h&&!(y.cancion&&C-u>5e3))return;h=w,u=C;let te=ue();Nn.forEach(fe=>m(fe,te))}
function $(y){if(!E)return;let w=Date.now();y?(L=L||w,S=w):l||(L=0);let C=l;!l&&L&&w-L>=150?l=!0:l&&w-S>=700&&(l=!1,L=0),(l!==C||l&&w-c>1e3)&&(c=w,m("guion",{tipo:"voz",hablando:l}))}function ae(y){for(let w of Nn){let C=y.
includes(w),te=a("p-"+w);C&&A(w),te.dataset.si!==String(C)&&(te.dataset.si=String(C),te.setAttribute("aria-hidden",String(!C)),m(w,{tipo:"visible",si:C}))}}return{abrir:A,mostrar:ae,estado:le,voz:$,correo:I,sesion:()=>{let y=i.
mensajes;return!!(y&&y.hola)},_:()=>({guion:!!i.guion,mensajes:!!i.mensajes,reportes:!!(i.reportes&&i.reportes.hola),cartas:Z.size,holaG:!!(i.guion&&i.guion.hola),holaM:!!(i.mensajes&&i.mensajes.hola),habla:l,quiereVoz:E})}}function Jo(){let e=[],a=!1,i=0,E=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(l){e.push(l),E()},cerrar(l){let L=e.lastIndexOf(l);L<0||(e.splice(L,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let S=!1;try{S=history.state&&history.state.af}catch{}S&&(i++,setTimeout(()=>{i=0},700),history.back())},0))},atras(){if(i)return i--,!0;if(!e.length)return a=!1,!1;a=!1;let l=e.pop();return l()===!1&&e.push(l),e.length&&
E(),!0},hay:()=>e.length}}var cn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},et=(e,a)=>e==="ogg"?.02:cn[e].cuadro/a;async function Vn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(Zo(a,e))).supported)return a}catch{}return null}var Zo=(e,a)=>({codec:cn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:cn[e].
kbps*1e3});function Un(e,a,i,E){let l=0,L=new AudioEncoder({error:E,output:(S,c)=>{let h=c&&c.decoderConfig&&c.decoderConfig.description,u=new Uint8Array(S.byteLength);S.copyTo(u),i(u,h?new Uint8Array(h.buffer?h.buffer.slice(
h.byteOffset,h.byteOffset+h.byteLength):h.slice(0)):null)}});return L.configure(Zo(e,a)),{poner(S){let c=S.length/2,h=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:c,timestamp:Math.round(
l/a*1e6),data:S});l+=c,L.encode(h),h.close()},cola:()=>L.encodeQueueSize,turno:()=>new Promise(S=>{L.addEventListener("dequeue",S,{once:!0}),setTimeout(S,400)}),acabar:()=>L.flush().then(()=>{try{L.close()}catch{}}),cerrar:()=>{
try{L.close()}catch{}}}}function Yo(e){let a=Math.tan(Math.PI*1681.974450955533/e),i=.7071752369554196,E=Math.pow(10,3.999843853973347/20),l=Math.pow(E,.4996667741545416),L=1+a/i+a*a,S=[(E+l*a/i+a*a)/L,2*(a*a-E)/L,(E-l*a/
i+a*a)/L,2*(a*a-1)/L,(1-a/i+a*a)/L];a=Math.tan(Math.PI*38.13547087602444/e);let c=.5003270373238773,h=1+a/c+a*a,u=[1,-2,1,2*(a*a-1)/h,(1-a/c+a*a)/h],f=new Float64Array(4);return A=>{let m=S[0]*A+f[0];return f[0]=S[1]*A-S[3]*
m+f[1],f[1]=S[2]*A-S[4]*m,A=m,m=u[0]*A+f[2],f[2]=u[1]*A-u[3]*m+f[3],f[3]=u[2]*A-u[4]*m,m}}function Hn(e,a){let i=Yo(a),E=Yo(a),l=et(e,a)*a,L=0,S=0,c=0,h=l,u=0,f={pico:[],fuerza:[],ahora:0,poner(A){let m=A.length/2;for(let Z=0;Z<
m;Z++){let j=A[Z],I=A[m+Z],ve=Math.max(j<0?-j:j,I<0?-I:I);ve>L&&(L=ve);let ue=i(j),le=E(I);S+=ue*ue+le*le,c++,u++,u>=h&&(f.pico.push(wr(L)),f.fuerza.push(S/c),f.ahora=L,L=S=c=0,h+=l)}}};return f}var wr=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Fn=e=>e?(e-255)/3:-90;function $n(e,a,i=0,E=e.length){let l=Math.max(1,Math.round(.4/a)),L=Math.max(1,Math.round(.1/a)),S=[],c=m=>-.691+10*Math.log10(m||1e-12);if(E-i<l){
let m=0;for(let Z=i;Z<E;Z++)m+=e[Z];return c(m/Math.max(1,E-i))}for(let m=i;m+l<=E;m+=L){let Z=0;for(let j=0;j<l;j++)Z+=e[m+j];S.push(Z/l)}let h=m=>m.reduce((Z,j)=>Z+j,0)/m.length,u=S.filter(m=>c(m)>-70);if(!u.length)return-90;
let f=c(h(u))-10,A=u.filter(m=>c(m)>f);return c(h(A.length?A:u))}function Ko(e,a){let i=0;for(let c of e)c>i&&(i=c);if(Fn(i)<-50)return[0,e.length];let E=Math.max(117,i-114),l=c=>e[c]>E&&(e[c+1]>E||e[c-1]>E),L=0,S=e.length-
1;for(;L<S&&!l(L);)L++;for(;S>L&&!l(S);)S--;return[Math.max(0,L-Math.round(.12/a)),Math.min(e.length,S+1+Math.round(.35/a))]}function Er(e,a){let i=Math.round(e*.005),E=1-Math.exp(-1/(e*.12)),l=new Float32Array(i),L=new Float32Array(
i),S=new Float32Array(i).fill(1),c=new Float32Array(i).fill(1),h=0,u=i,f=1,A=1,m=-1,Z=0;return(j,I,ve,ue,le,$)=>{for(let ae=0;ae<ve;ae++){let y=Math.max(Math.abs(j[ae]),Math.abs(I[ae])),w=y>a?a/y:1;if(c[h]=w,w<=A)A=w,m=Z+
i;else if(Z>=m){A=1;for(let te=0;te<i;te++)c[te]<A&&(A=c[te]);m=A<1?Z+1:Z+i}f=A<f?A:f+(A-f)*E,u+=f-S[h],S[h]=f;let C=u/i;ue[$+ae]=l[h]*C,le[$+ae]=L[h]*C,l[h]=j[ae],L[h]=I[ae],h=(h+1)%i,Z++}}}async function ei({f:e,hz:a,desc:i,
tramos:E,gana:l,cuadros:L,alir:S,sigue:c}){e==="ogg"&&(a=48e3);let h=Math.round(et(e,a)*a),u=et(e,a)*1e6,f=Math.round(a*.005),A=Math.round(a*.008),m=Er(a,.89),Z={datos:[],tam:[],desc:i},j=[],I=0,ve=0,ue=[],le=null,$=0,ae=f,
y=0,w=0,C=0;for(let[K,Re]of E){let Ne=Math.min(K,2);j.push({d:(I+Ne)*h,h:(I+Ne+Re-K)*h}),I+=Ne+Re-K,ve+=(Re-K)*h}let te=K=>{le=le||K},fe=Un(e,a,(K,Re)=>{Z.tam.push(K.length),ue.push(K),Re&&(Z.desc=Re),e==="m4a"&&ue.length>
1500&&(Z.datos.push(new Blob(ue)),ue=[])},te),ke=(K,Re,Ne)=>{let He=new Float32Array(Ne),Ye=new Float32Array(Ne);m(K,Re,Ne,He,Ye,0);let Me=Math.min(ae,Ne),ze=Math.min(Ne-Me,ve-$);if(ae-=Me,ze<=0)return;let Ke=new Float32Array(
ze*2);Ke.set(He.subarray(Me,Me+ze)),Ke.set(Ye.subarray(Me,Me+ze),ze),$+=ze,fe.poner(Ke)},me=new AudioDecoder({error:te,output:K=>{try{let Re=K.numberOfFrames,Ne=Math.round(K.timestamp*a/1e6),He=new Float32Array(Re),Ye=new Float32Array(
Re);for(K.copyTo(He,{planeIndex:0,format:"f32-planar"}),K.copyTo(Ye,{planeIndex:K.numberOfChannels>1?1:0,format:"f32-planar"});y<j.length&&j[y].h<=Ne;)y++;for(let Me=y;Me<j.length&&j[Me].d<Ne+Re;Me++){let ze=j[Me],Ke=Math.
max(0,ze.d-Ne),re=Math.min(Re,ze.h-Ne),Ue=ze.h-ze.d;if(!(re<=Ke)){for(let Ee=Ke;Ee<re;Ee++){let G=Ne+Ee-ze.d,ne=G<A||Ue-G<=A?Math.min(1,(G+1)/A,(Ue-G)/A)*l:l;He[Ee]*=ne,Ye[Ee]*=ne}ke(He.subarray(Ke,re),Ye.subarray(Ke,re),
re-Ke)}}}catch(Re){te(Re)}finally{K.close()}}});me.configure({codec:cn[e].codec,sampleRate:a,numberOfChannels:2,...i?{description:i}:{}});for(let[K,Re]of E)for await(let Ne of L(K-Math.min(K,2),Re)){if(le||c&&!c())break;
for(me.decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(C*u),duration:Math.round(u),data:Ne})),C++,me.decodeQueueSize>40&&await new Promise(He=>{me.addEventListener("dequeue",He,{once:!0}),setTimeout(He,400)});fe.
cola()>40&&!le;)await fe.turno();S&&performance.now()-w>120&&(w=performance.now(),S(C/I),await new Promise(He=>setTimeout(He)))}if(!le)try{await me.flush()}catch(K){te(K)}try{me.close()}catch{}if(le||c&&!c())throw fe.cerrar(),
le||new Error("parado");for(;$<ve;)ke(new Float32Array(1024),new Float32Array(1024),1024);if(await fe.acabar(),le)throw le;return Z.datos=Z.datos.concat(ue),Z}var nt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),ai=e=>new TextEncoder().
encode(e),tt=(...e)=>Uint8Array.from(e),zt=(...e)=>{let a=new Uint8Array(e.length*2),i=new DataView(a.buffer);return e.forEach((E,l)=>i.setUint16(l*2,E)),a},Ma=(...e)=>Bn(e),Bn=e=>{let a=new Uint8Array(e.length*4),i=new DataView(
a.buffer);for(let E=0;E<e.length;E++)i.setUint32(E*4,e[E]);return a},dt=(...e)=>{let a=new Uint8Array(e.reduce((E,l)=>E+l.length,0)),i=0;for(let E of e)a.set(E,i),i+=E.length;return a},Ta=(e,...a)=>{let i=dt(...a);return dt(
Ma(i.length+8),nt(e),i)},Xo=[65536,0,0,0,65536,0,0,0,1073741824],ln=48;function Gn({hz:e,desc:a,tam:i,partes:E,d:l={}}){let L=i.length,S=L*1024/e,c=Math.round(S*1e3),h=i.reduce((ae,y)=>ae+y,0),u=Math.round(h*8/Math.max(S,
.1)),f=(ae,y)=>dt(tt(ae,128,128,128,y.length),y),A=Ta("esds",Ma(0),f(3,dt(zt(1),tt(0),f(4,dt(tt(64,21,0,0,0),Ma(Math.round(u*1.3),u),f(5,a))),f(6,tt(2))))),m=Math.ceil(L/ln),Z=L%ln,j=[];m-(Z?1:0)>0&&j.push(1,ln,1),Z&&j.push(
m,Z,1);let I=(ae,y)=>y?Ta(ae,Ta("data",Ma(1,0),ai(y))):tt(),ve=Ta("udta",Ta("meta",Ma(0),Ta("hdlr",Ma(0,0),nt("mdirappl"),Ma(0,0),tt(0)),Ta("ilst",I("©nam",l.titulo),I("©ART",l.artista),I("©alb",l.album),I("©day",l.fecha)))),
ue=ae=>{let y=new Array(m),w=ae;for(let C=0,te=0;C<m;C++){y[C]=w;for(let fe=0;fe<ln&&te<L;fe++)w+=i[te++]}return Ta("moov",Ta("mvhd",Ma(0,0,0,1e3,c,65536),zt(256,0),Ma(0,0,...Xo,0,0,0,0,0,0,2)),Ta("trak",Ta("tkhd",Ma(7,0,
0,1,0,c,0,0),zt(0,0,256,0),Ma(...Xo,0,0)),Ta("mdia",Ta("mdhd",Ma(0,0,0,e,L*1024),zt(21956,0)),Ta("hdlr",Ma(0,0),nt("soun"),Ma(0,0,0),nt("Sonido\0")),Ta("minf",Ta("smhd",Ma(0,0)),Ta("dinf",Ta("dref",Ma(0,1),Ta("url ",Ma(1)))),
Ta("stbl",Ta("stsd",Ma(0,1),Ta("mp4a",tt(0,0,0,0,0,0),zt(1),Ma(0,0),zt(2,16,0,0),Ma(e*65536),A)),Ta("stts",Ma(0,1,L,1024)),Ta("stsc",Ma(0,j.length/3,...j)),Ta("stsz",Ma(0,0,L),Bn(i)),Ta("stco",Ma(0,m),Bn(y)))))),ve)},le=Ta(
"ftyp",nt("M4A "),Ma(0),nt("M4A mp42isom")),$=le.length+ue(0).length+8;return new Blob([le,ue($),Ma(h+8),nt("mdat"),...E],{type:"audio/mp4"})}var Sr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let i=a<<24;for(let E=0;E<
8;E++)i=i&2147483648?i<<1^79764919:i<<1;e[a]=i>>>0}return e})();function Qn({hz:e,desc:a,cuadros:i,d:E={}}){let l=(Date.now()&2147483647)>>>0,L=[],S=0,c=(I,ve,ue)=>{let le=[];for(let C of ue){let te=C.length;for(;te>=255;)
le.push(255),te-=255;le.push(te)}let $=new Uint8Array(27+le.length+ue.reduce((C,te)=>C+te.length,0)),ae=new DataView($.buffer);$.set(nt("OggS")),$[5]=I,ae.setUint32(6,ve>>>0,!0),ae.setUint32(10,Math.floor(ve/4294967296),
!0),ae.setUint32(14,l,!0),ae.setUint32(18,S++,!0),$[26]=le.length,$.set(le,27);let y=27+le.length;for(let C of ue)$.set(C,y),y+=C.length;let w=0;for(let C=0;C<$.length;C++)w=(w<<8^Sr[(w>>>24^$[C])&255])>>>0;ae.setUint32(
22,w,!0),L.push($)},h=I=>tt(I&255,I>>8&255,I>>16&255,I>>24&255),u=a&&a.length>=19?a[10]|a[11]<<8:312,f=I=>{let ve=ai(I);return dt(h(ve.length),ve)},A=[["TITLE",E.titulo],["ARTIST",E.artista],["ALBUM",E.album],["DATE",E.fecha]].
filter(I=>I[1]).map(I=>f(I[0]+"="+I[1]));c(2,0,[dt(nt("OpusHead"),tt(1,2,u&255,u>>8),h(e),tt(0,0,0))]),c(0,0,[dt(nt("OpusTags"),f("Cabina"),h(A.length),...A)]);let m=[],Z=0,j=0;return i.forEach((I,ve)=>{let ue=Math.floor(
I.length/255)+1;(Z+ue>250||m.length>=50)&&(c(0,j*960,m),m=[],Z=0),m.push(I),Z+=ue,j++,ve===i.length-1&&c(4,j*960,m)}),new Blob(L,{type:"audio/ogg"})}var Tr=3,ti=90,Ar=3*3600,Mr=-14,kr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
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
  </div></div>`;function Cr(){let e={piezas:new Map,trozos:new Map},a=null,i=!1,E=()=>a||(a=new Promise((S,c)=>{let h=indexedDB.open("af-grabaciones",1);h.onerror=()=>c(h.error),h.onblocked=()=>c(new Error("ocupada")),h.
onupgradeneeded=()=>{h.result.createObjectStore("piezas",{keyPath:"id"}),h.result.createObjectStore("trozos",{keyPath:["id","k"]})},h.onsuccess=()=>{let u=h.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),
a=null},S(u)}}).catch(S=>{throw a=null,S})),l=async(S,c,h)=>{let u=await E();return new Promise((f,A)=>{let m=u.transaction(S,c),Z=h(m);m.oncomplete=()=>f(Z&&Z.result),m.onabort=m.onerror=()=>A(m.error||new Error("no se \
guardó"))})},L=S=>IDBKeyRange.bound([S,0],[S,1e9]);return{sinDisco:()=>i,pieza:S=>(i?Promise.resolve(e.piezas.set(S.id,S)):l(["piezas"],"readwrite",c=>c.objectStore("piezas").put(S))).catch(c=>{throw i=!0,e.piezas.set(S.
id,S),c}),trozo:(S,c)=>i?(e.trozos.set(S.id+":"+S.k,S),Promise.resolve()):l(["piezas","trozos"],"readwrite",h=>(h.objectStore("trozos").put(S),h.objectStore("piezas").put(c))),enMemoria(S){e.trozos.set(S.id+":"+S.k,S)},async piezas(){
let S=[];try{S=await l(["piezas"],"readonly",c=>c.objectStore("piezas").getAll())}catch{}return S.filter(c=>!e.piezas.has(c.id)).concat([...e.piezas.values()])},async trozos(S){let c=[];try{c=await l(["trozos"],"readonly",
u=>u.objectStore("trozos").getAll(L(S)))}catch{}let h=[...e.trozos.values()].filter(u=>u.id===S&&!c.some(f=>f.k===u.k));return c.concat(h).sort((u,f)=>u.k-f.k)},async borrar(S){e.piezas.delete(S),[...e.trozos.keys()].forEach(
c=>{c.indexOf(S+":")===0&&e.trozos.delete(c)});try{await l(["piezas","trozos"],"readwrite",c=>(c.objectStore("trozos").delete(L(S)),c.objectStore("piezas").delete(S)))}catch{}}}}var Qt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),i=Math.floor(e/60)%60;return(a?a+":"+String(i).padStart(2,"0"):i)+":"+String(e%60).padStart(2,"0")},Wt=e=>e.reduce((a,[i,E])=>a+E-i,0);function Wn(e,a,i){let E=[],l=0;for(let[L,S]of e){let c=Math.max(a-l,0),
h=Math.min(i-l,S-L);h>c&&E.push([L+c,L+h]),l+=S-L}return E}var ni=e=>e.reduce((a,[i,E])=>{let l=a[a.length-1];return E>i&&(l&&l[1]===i?l[1]=E:a.push([i,E])),a},[]);function li(e){let{$:a,I:i,O:E,recordar:l}=e,L=Cr(),S=(o,O)=>{
o.textContent!==O&&(o.textContent=O)},c=null,h="vivo",u=null,f=[],A=new WeakSet,m=!1;async function Z(){if(!(m||c)){m=!0;try{await j()}finally{m=!1}}}async function j(){e.faltar("");let o=await I();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let O=e.yo();if(!O.flujo&&!O.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?ve(o):e.esperarVoz(
()=>ve(o))}async function I(){let o=e.motor(),O=await Vn(o.sampleRate);if(O)return{ctx:o,f:O,hz:o.sampleRate};let ie=await Vn(48e3);if(!ie)return null;try{return u=u||new AudioContext({sampleRate:48e3}),{ctx:u,f:ie,hz:48e3,
puente:!0}}catch{return null}}function ve(o){let O=3,ie=0;e.mesa().cerrar();let p=()=>{clearTimeout(ie),e.pronto(!1),e.cerrarHoja()},q=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(q?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(q?[["Abri\
r mi micrófono",()=>{p(),e.habla(),Z()}]]:[]).concat([["Todavía no",p]]));let N=()=>{if(a("hoja").hidden){e.pronto(!1);return}let J=a("cuenta");J&&(J.textContent=O),O-- >0?ie=setTimeout(N,1e3):(p(),ue(o))};N()}async function ue({
ctx:o,f:O,hz:ie,puente:p}){let q=new Date;e.faltar(""),e.motor(),p&&o.resume().catch(()=>{});try{if(!A.has(o)){let J=URL.createObjectURL(new Blob([kr],{type:"text/javascript"}));await o.audioWorklet.addModule(J),URL.revokeObjectURL(
J),A.add(o)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let N=c={p:{id:"g"+q.getTime().toString(36),creada:q.getTime(),late:Date.now(),estado:"graba",
f:O,hz:ie,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};N.mide=Hn(O,ie),N.cada=Math.round(Tr/et(O,ie)),$(N),N.nodo=
new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),N.nodo.port.onmessage=J=>{if(J.data==="fin"){N.fin&&N.fin();return}if(!N.
cerrado){N.mide.poner(J.data);try{N.com.poner(J.data)}catch(r){ae(N,r)}}},N.nada=o.createGain(),N.nada.gain.value=0,N.de=p?o.createMediaStreamSource(e.chorro()):e.nodo(),N.de.connect(N.nodo),N.nodo.connect(N.nada),N.nada.
connect(o.destination),e.fase("graba"),N.nodo.port.postMessage(1),e.atras.abrir(le),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),L.pieza(N.p).catch(()=>y(N)),e.despierta(),e.pintar()}
let le=()=>(K(),!1),$=o=>{o.com=Un(o.p.f,o.p.hz,(O,ie)=>{ie&&!o.p.desc&&(o.p.desc=ie),o.tam.push(O.length),o.buf.push(O),o.buf.length>=o.cada&&w(o)},O=>ae(o,O))};function ae(o,O){o.mal||c!==o||(o.mal=String(O&&O.message||
O),te().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function y(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sig\
ue, pero no cierres la página hasta guardarla en la radio."))}function w(o){let O=o.buf.length;if(!O)return o.cola;for(;o.mide.pico.length<o.van+O;)o.mide.pico.push(0),o.mide.fuerza.push(0);let ie=o.van,p={id:o.p.id,k:o.
k++,d:ie,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice(ie,ie+O)),pico:Uint8Array.from(o.mide.pico.slice(ie,ie+O)),fuerza:Float32Array.from(o.mide.fuerza.slice(ie,ie+O))};o.buf=[],o.van+=O,o.p.n=o.van,o.p.late=Date.now(),
o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let q=Object.assign({},o.p,{tramos:o.p.tramos.map(N=>N.slice())});return o.cola=o.cola.then(()=>L.trozo(p,q)).catch(()=>{L.enMemoria(p),y(o)}),o.cola}let C=()=>{if(!c)return 0;
let o=c.p.tramos,O=c.pausa?0:c.mide.pico.length-o[o.length-1][1];return(Wt(o)+Math.max(0,O))*et(c.p.f,c.p.hz)};async function te(){let o=c;if(o){if(o.pausa){for(;c===o&&!o.lista;)await new Promise(O=>setTimeout(O,40));return}
o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),ia(),await new Promise(O=>{o.fin=O,o.nodo.port.postMessage(0),setTimeout(O,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}
o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),w(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=ni(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,
o.lista=!0,ia(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function fe(){let o=c;if(!o||!o.pausa||!o.lista)return;ze(),e.faltar("");let O=e.yo();if(!O.mudo&&(!O.flujo||Date.now()-
O.conSenal>1500)&&!await e.abrirMic(!0))return c!==o?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(c!==o)return;let ie=o.tam.
length,p=o.mide=Hn(o.p.f,o.p.hz);p.pico=new Array(ie).fill(0),p.fuerza=new Array(ie).fill(0),$(o),o.p.tramos.push([ie,ie]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),ia()}function ke(o){let O=c;if(!O||!O.lista)return;ze();let ie=Math.round(o/et(O.p.f,O.p.hz)),p=O.p.tramos,q=Wt(p);O.quitado.push(p),O.p.tramos=
Wn(p,0,Math.max(0,q-ie)),O.p.tramos.length||(O.p.tramos=[[0,0]]),L.pieza(Object.assign({},O.p)).catch(()=>{}),ia(),e.pintar()}function me(){let o=c;!o||!o.quitado.length||(ze(),o.p.tramos=o.quitado.pop(),L.pieza(Object.assign(
{},o.p)).catch(()=>{}),ia(),e.pintar())}async function K(){let o=c;if(!o||(await te(),c!==o))return;let O=C();if(O>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Qt(O)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),fe()}],["Sí, terminar",()=>{e.cerrarHoja(),Re(o)},"fuerte"]]);return}Re(o)}async function Re(o){ze(),c=null,e.atras.cerrar(le);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.
disconnect()}catch{}o.com.cerrar();let O=Wt(o.p.tramos)*et(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),ia(),O<.5){await L.borrar(o.p.id),e.contarle("No quedó nada grabado.");
return}o.p.estado="lista",o.p.tipo=O<=ti?"jingle":"programa",await L.pieza(o.p).catch(()=>{}),await qe(),ha(o.p)}function Ne(){!c||c.pausa||!e.movil||(c.sola=!0,te())}function He(){!c||!c.sola||(c.sola=!1,e.contarle("La \
grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function Ye(){!c||c.pausa||(te(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísal\
o y toca «Seguir grabando»."))}let Me=null;function ze(){let o=Me;if(o){Me=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),ia()}}function Ke(o,O,ie,p,q){ze();let N=e.
motor(),J=new Audio(URL.createObjectURL(o)),r=N.createGain(),v=N.createDynamicsCompressor();v.threshold.value=-2,v.knee.value=0,v.ratio.value=20,v.attack.value=.002,v.release.value=.1,r.gain.value=Math.pow(10,(p||0)/20),
N.createMediaElementSource(J).connect(r),r.connect(v),v.connect(e.casa());let Q=Me={a:J,g:r,l:v,u:J.src,t:0},n=()=>{Me===Q&&(ze(),q&&q(null))};return J.onended=J.onerror=n,J.onloadedmetadata=()=>{O>0&&(J.currentTime=O)},
Q.t=setInterval(()=>{Me===Q&&(J.currentTime>=ie-.02&&J.currentTime>O?n():q&&q(J.currentTime))},40),J.play().catch(n),ia(),Q}async function re(o){let O=await L.trozos(o.id);if(!O.length&&o.n>0&&(await new Promise(D=>setTimeout(
D,400)),O=await L.trozos(o.id),!O.length))throw new Error("no se pudo leer");let ie=[],p=[],q=[],N=[];for(let D of O){N.push(ie.length);for(let B=0;B<D.tam.length;B++)ie.push(D.tam[B]),p.push(D.pico[B]),q.push(D.fuerza[B])}
let J=ni(o.tramos.map(([D,B])=>[Math.min(D,ie.length),Math.min(B,ie.length)]));!J.length&&ie.length&&(J=o.tramos=[[0,ie.length]]);let r=D=>[].concat(...J.map(([B,W])=>D.slice(B,W))),v=-1,Q=null,n=null;async function*b(D,B){
let W=Math.max(0,N.findIndex((_,V)=>D<(V+1<N.length?N[V+1]:ie.length)));for(let _=D;_<B;_++){for(;W+1<N.length&&_>=N[W+1];)W++;if(v!==W){Q=new Uint8Array(await O[W].b.arrayBuffer()),n=[0];for(let ce of O[W].tam)n.push(n[n.
length-1]+ce);v=W}let V=_-N[W];yield Q.subarray(n[V],n[V+1])}}function M(D){let B=[];for(let[W,_]of D)O.forEach((V,ce)=>{let Te=Math.max(W,N[ce]),de=Math.min(_,N[ce]+V.tam.length);if(de<=Te)return;let Pe=0,he=0;for(let Ze=0;Ze<
de-N[ce];Ze++)Ze<Te-N[ce]&&(Pe+=V.tam[Ze]),he+=V.tam[Ze];B.push(V.b.slice(Pe,he))});return B}return{p:o,tam:ie,tramos:J,pico:r(p),fuerza:r(q),cuadros:b,partes:M,seg:et(o.f,o.hz)}}let Ue=o=>({titulo:o.titulo||ne(o),artista:o.
tipo==="programa"&&E.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Ee(o,O,ie){
let{f:p,hz:q,desc:N}=o.p;if(p==="m4a")return Gn({hz:q,desc:N,tam:[].concat(...O.map(([r,v])=>o.tam.slice(r,v))),partes:o.partes(O),d:ie});let J=[];for(let[r,v]of O)for await(let Q of o.cuadros(r,v))J.push(Q.slice());return Qn(
{hz:q,desc:N,cuadros:J,d:ie})}async function G(o,O,ie,p,q){let N=Wn(o.tramos,O,ie),J=Ue(o.p),{f:r,hz:v,desc:Q}=o.p;if(Math.abs(p)<1.2)return Ee(o,N,J);let n=await ei({f:r,hz:v,desc:Q,tramos:N,gana:Math.pow(10,p/20),cuadros:o.
cuadros,alir:q});return r==="m4a"?Gn({hz:v,desc:n.desc||Q,tam:n.tam,partes:n.datos,d:J}):Qn({hz:v,desc:n.desc||Q,cuadros:n.datos,d:J})}let ne=o=>{let O=new Date(o.creada),ie=O.toLocaleDateString("es-US",{day:"numeric",month:"\
long"});return o.tipo==="jingle"?"Jingle del "+ie+", "+O.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):E.titulo&&E.titulo.trim()||"Programa del "+ie},F=null,we=0,_e=0,xe=0,Se=new Map,
Ie=null,na=0;a("ficha").addEventListener("click",o=>{Date.now()-na<450&&(na=Date.now(),o.stopPropagation(),o.preventDefault())},!0);async function ha(o){o.tipo||(o.tipo=Wt(o.tramos)*et(o.f,o.hz)<=ti?"jingle":"programa");
let O;try{O=await re(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(F=O,Ie=null,!F.pico.length){F=null,e.contarle("Esa graba\
ción está vacía."),await L.borrar(o.id),qe();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&(o.mano=!0),xe=0,o.corte?[we,_e]=o.corte:Y(),a("f-nombre").value=o.titulo||ne(o),a("fic\
ha").hidden=!1,na=Date.now(),e.tapar(!0),e.atras.abrir(se),a("f-cuerpo").scrollTop=0,oe(),requestAnimationFrame(Ae),a("f-x").focus({preventScroll:!0})}let Y=()=>{[we,_e]=F.p.silencio?Ko(F.pico,F.seg):[0,F.pico.length]},ge=()=>{
if(!F.p.pareja)return 0;let o=$n(F.fuerza,F.seg,we,_e);return o<-60?0:Math.max(-12,Math.min(18,Mr-o))};function se(){if(!a("ficha").hidden){if(ze(),F){F.p.titulo=a("f-nombre").value.trim();let o=Se.get(F.p.id);(!o||o.mal)&&
L.pieza(F.p).catch(()=>{})}F=null,Ie=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(se)}}function oe(){if(!F)return;let o=F.p,O=Se.get(o.id),ie=(_e-we)*F.seg;S(a("f-dura")," de "+Qt(ie)),S(a("f-va"),Qt(Math.max(0,xe-
we)*F.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").hidden=o.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),
a("ficha").querySelectorAll("[data-tipo]").forEach(r=>r.setAttribute("aria-pressed",String(r.dataset.tipo===o.tipo))),a("f-oye").innerHTML=Me?i.pausa:i.play;let p=F.pico.length;[["f-de",we],["f-a",_e]].forEach(([r,v])=>{
let Q=a(r);Q.style.left=v/p*100+"%",Q.setAttribute("aria-valuemin",0),Q.setAttribute("aria-valuemax",Math.round(p*F.seg)),Q.setAttribute("aria-valuenow",Math.round(v*F.seg)),Q.setAttribute("aria-valuetext",Qt(v*F.seg))}),
a("f-aqui").style.left=Math.max(we,xe)/p*100+"%";let q=!!O&&!O.mal;a("f-cuerpo").dataset.ocupada=String(q);let N=a("f-guarda");N.disabled=q,S(N,q?"Guardando…":O?"Intentar otra vez":"Guardar en la radio");let J=a("f-dic\
e");J.hidden=!O,O&&(S(J,O.t),J.dataset.tono=O.mal?"mal":""),a("f-prog").hidden=!q,q&&(a("f-prog").firstChild.style.transform=`scaleX(${O.n||0})`)}function Ae(){if(!F)return;let o=a("f-pinta"),O=o.clientWidth,ie=o.clientHeight,
p=Math.min(window.devicePixelRatio||1,2),q=o.getContext("2d");o.width=O*p,o.height=ie*p,q.setTransform(p,0,0,p,0,0);let N=F.pico.length,J=Math.max(1,Math.floor(O/4)),r=N/J;for(let v=0;v<J;v++){let Q=0;for(let M=Math.floor(
v*r);M<Math.max(Math.floor(v*r)+1,Math.floor((v+1)*r))&&M<N;M++)F.pico[M]>Q&&(Q=F.pico[M]);let n=Math.max(2,Math.pow(Math.max(0,(Fn(Q)+48)/48),1.3)*(ie-8)),b=(v+.5)*r;q.fillStyle=b>=we&&b<=_e?"#ffb347":"rgba(251,238,214,\
.2)",q.fillRect(v*4+.5,(ie-n)/2,3,n)}}let s=()=>{F.p.corte=[we,_e],xe=Math.max(we,Math.min(_e,xe)),oe(),Ae()};function z(o,O){let ie=Math.max(1,Math.round(.4/F.seg));O=Math.round(Math.max(0,Math.min(F.pico.length,O))),o===
"f-de"?we=Math.min(O,_e-ie):_e=Math.max(O,we+ie),we=Math.max(0,we),ze(),s()}["f-de","f-a"].forEach(o=>{let O=a(o);O.addEventListener("pointerdown",ie=>{if(!F||ie.button)return;ie.preventDefault(),O.focus({preventScroll:!0});
try{O.setPointerCapture(ie.pointerId)}catch{}let p=a("f-onda").getBoundingClientRect(),q=J=>z(o,(J.clientX-p.left)/p.width*F.pico.length),N=()=>{O.removeEventListener("pointermove",q)};O.addEventListener("pointermove",q),
O.addEventListener("pointerup",N,{once:!0}),O.addEventListener("pointercancel",N,{once:!0})}),O.addEventListener("keydown",ie=>{let p={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[ie.key];!F||!p||(ie.preventDefault(),
z(o,(o==="f-de"?we:_e)+p/F.seg))})}),a("f-onda").addEventListener("click",o=>{if(!F||o.target.closest(".cb-tope"))return;let O=a("f-onda").getBoundingClientRect();xe=Math.max(we,Math.min(_e,(o.clientX-O.left)/O.width*F.pico.
length));let ie=!!Me;ze(),oe(),ie&&H()});async function H(){if(!F)return;if(Me){ze(),oe();return}let o=F;Ie||(Ie=await Ee(o,o.tramos,{})),F===o&&((xe<we||xe>=_e-2)&&(xe=we),Ke(Ie,xe*o.seg,_e*o.seg,ge(),O=>{F===o&&(xe=O==
null?we:O/o.seg,oe())}),oe())}a("f-oye").onclick=H,a("f-desde").onclick=()=>F&&z("f-de",xe),a("f-hasta").onclick=()=>F&&z("f-a",xe),a("f-silen").onchange=o=>{F.p.silencio=o.target.checked,ze(),Y(),s(),o.target.checked&&(F.
p.corte=null)},a("f-pareja").onchange=o=>{F.p.pareja=o.target.checked,ze(),oe()},a("f-suena").onchange=o=>{F.p.suena=o.target.checked},a("f-mano").onchange=o=>{F.p.mano=o.target.checked},a("ficha").querySelectorAll("[dat\
a-tipo]").forEach(o=>{o.onclick=()=>{let O=a("f-nombre"),ie=ne(F.p);F.p.tipo=o.dataset.tipo,(!O.value.trim()||O.value===ie)&&(O.value=ne(F.p)),oe()}}),a("f-nombre").oninput=o=>{F&&(F.p.titulo=o.target.value.trim())},a("f\
-x").onclick=()=>se(),window.addEventListener("resize",()=>{F&&Ae()}),a("f-guarda").onclick=()=>{F.p.titulo=a("f-nombre").value.trim()||ne(F.p),ye(F,we,_e,ge())},a("f-baja").onclick=async()=>{let o=F,O=ge(),ie=we,p=_e;F.
p.titulo=a("f-nombre").value.trim()||ne(F.p),S(a("f-baja"),"Preparando…");try{let q=await G(o,ie,p,O),N=document.createElement("a");N.href=URL.createObjectURL(q),N.download=o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+
(o.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(N),N.click(),N.remove(),setTimeout(()=>URL.revokeObjectURL(N.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}S(a("f-baja"),"Descarg\
ar")};let T=(o,O)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),F&&F.p.id===o.id){let ie=L;se(),await ie.borrar(o.
id)}else await L.borrar(o.id);await qe(),O&&O()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>T(F.p),a("f-otra").onclick=()=>T(F.p,()=>{ua("grabar"),Z()});async function ye(o,O,ie,p){let q=o.p;if(Se.has(
q.id)&&!Se.get(q.id).mal)return;let N={t:"Preparando el sonido…",n:0,mal:!1};Se.set(q.id,N),L.pieza(q).catch(()=>{}),ze();let J="",r=(v,Q)=>{N.t=v,N.n=Q,F&&F.p.id===q.id&&oe(),e.programas().pintar()};r(N.t,0);try{N.blob||
(N.blob=await G(o,O,ie,p,M=>r("Preparando el sonido… "+Math.round(M*100)+" %",M*.3)));let v=e.programas(),Q=(ie-O)*o.seg,n=await v.subir({blob:N.blob,tipo:q.tipo,titulo:q.titulo,artista:Ue(q).artista,creada:q.creada,ext:q.
f,segundos:Q,alir:(M,D)=>r(D||"Subiendo a la radio… "+Math.round(M*100)+" %",.3+M*.7)});e.guardada({creada:q.creada,id:n.id,s:Q}),q.tipo==="jingle"&&(q.suena&&await v.entreCanciones(n,!0).catch(()=>{J=" Falta ponerlo e\
ntre canciones: toca «Suena entre canciones»."}),q.mano&&e.mesa().ponerSep({id:n.id,t:q.titulo,a:"Tuyo",s:Math.round(Q),k:""}));let b=F&&F.p.id===q.id;b&&se(),await L.borrar(q.id),Se.delete(q.id),await qe(),v.guardado(
n,q,b&&!e.yo().aire,J)}catch(v){N.mal=!0,r(v&&v.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo e\
stá sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),v&&v.cerrada&&e.programas().entrar()}}let De=0;async function qe(){let o=await L.
piezas(),O=Date.now(),ie=!1;for(let p of o)if(p.estado==="graba"&&!(c&&c.p.id===p.id)){if(O-p.late<2e4){clearTimeout(De),De=setTimeout(qe,21e3);continue}p.estado="lista",p.cortada=ie=!0,await L.pieza(p).catch(()=>{})}return ie&&
e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),f=o.filter(p=>p.estado==="lista").sort((p,q)=>q.creada-p.creada),e.programas().pintar(),ia(),f}function ua(o){
h=o,document.getElementById("cb").dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(O=>O.setAttribute("aria-pressed",String(O.dataset.para===o))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-p\
ara]").forEach(o=>{o.onclick=()=>ua(o.dataset.para)});function ia(){let o=c,O=a("g-pausa");if(O.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.lista,!o)return;let ie=String(o.pausa);O.dataset.cerrado!==ie&&(O.dataset.cerrado=
ie,O.firstChild.innerHTML=o.pausa?i.punto:i.pausa),S(O.querySelector("b"),o.pausa?"Seguir":"Grabando"),S(O.querySelector("small"),o.pausa?"Llevas "+Qt(Math.floor(C())):"Toca para pausar"),O.disabled=o.pausa&&!o.lista,a("\
g-dev").hidden=!o.quitado.length;let p=a("g-oir");p.dataset.va!==String(!!Me)&&(p.dataset.va=String(!!Me),p.innerHTML=(Me?i.pausa:i.play)+(Me?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>la(),a("g-dev").onclick=me,
a("pausa").querySelectorAll("[data-quita]").forEach(o=>{o.onclick=()=>ke(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=c;if(!o||!o.lista)return;if(Me){ze();return}let O=await re(o.p),ie=O.pico.length,p=Math.
max(0,ie-Math.round(8/O.seg)),q=await Ee(O,Wn(O.tramos,p,ie),{});c===o&&o.pausa&&Ke(q,0,1e9,0)},setInterval(()=>{if(c&&!c.pausa&&C()>Ar){let o=c;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo\
.",!0),te().then(()=>{c===o&&Re(o)})}c&&c.lista&&Date.now()-c.latio>8e3&&(c.latio=c.p.late=Date.now(),L.pieza(Object.assign({},c.p)).catch(()=>{}))},1e3),qe(),ia();let la=()=>c&&c.pausa?fe():te();return{empezar:Z,terminar:K,
alternar:la,sale:Ne,vuelve:He,corte:Ye,refrescar:qe,dura:C,abrir:o=>{let O=f.find(ie=>ie.id===o);O&&ha(O)},borrar:T,para:()=>h,elegir:ua,graba:()=>!!c,enPausa:()=>!!c&&c.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[
...Se.values()].some(o=>!o.mal),tecla:o=>o.key!=="Escape"||a("ficha").hidden?!1:(se(),!0),piezas:()=>f.map(o=>({id:o.id,t:o.titulo||ne(o),creada:o.creada,s:(o.corte?o.corte[1]-o.corte[0]:Wt(o.tramos))*et(o.f,o.hz),cortada:!!o.
cortada,trabajo:Se.get(o.id)||null})),pintar:ia,_:()=>({para:h,va:c&&{f:c.p.f,hz:c.p.hz,n:c.tam.length,pausa:c.pausa,lista:c.lista,tramos:c.p.tramos,mal:c.mal},z:F&&{a:we,b:_e,n:F.pico.length,gana:ge(),volumen:$n(F.fuerza,
F.seg,we,_e)},piezas:f.length,sinDisco:L.sinDisco()})}}var ci=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var dn=40,xt=48e3,Jn=24e3,pi={codec:"opus",sampleRate:xt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:dn*1e3}},ui=null,mi=()=>ui||(ui=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(pi),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:xt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),bi=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},hi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},un=256;function vi(e,a){let i=e/a;if(i===1)return h=>h;let E=Math.min(1,a/e)*.9,l=Math.ceil(10/E),L=new Float32Array(2*l*(un+1));for(let h=0;h<=un;h++)for(let u=0;u<2*l;u++){let f=u-
l+1-h/un,A=Math.PI*E*f;L[h*2*l+u]=Math.abs(f)<l?E*(A?Math.sin(A)/A:1)*(.5+.5*Math.cos(Math.PI*f/l)):0}let S=new Float32Array(l-1),c=l-1;return h=>{let u=new Float32Array(S.length+h.length);u.set(S),u.set(h,S.length);let f=new Float32Array(
Math.max(0,Math.ceil((u.length-l-c)/i)));for(let Z=0;Z<f.length;Z++){let j=c+Z*i,I=Math.floor(j),ve=Math.round((j-I)*un)*2*l,ue=I-l+1,le=0;for(let $=0;$<2*l;$++)le+=u[ue+$]*L[ve+$];f[Z]=le}let A=c+f.length*i,m=Math.floor(
A)-l+1;return S=u.slice(m),c=A-m,f}}var gi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),Lr=[-1,-1,-1,-1,2,4,6,8];function yi(e,a){let i=gi[e.i],E=(i>>3)+(a&4?i:0)+(a&2?i>>1:0)+(a&1?i>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-E:E))),e.i=Math.max(0,Math.min(88,e.i+Lr[a&7]))}function qr(e,a){let i=new Uint8Array(3+Math.ceil(e.length/2));new DataView(i.buffer).setInt16(0,a.v,!0),i[2]=a.i;for(let E=0;E<e.length;E++){
let l=gi[a.i],L=Math.max(-32768,Math.min(32767,Math.round(e[E]*32767)))-a.v,S=0;L<0&&(S=8,L=-L),L>=l&&(S|=4,L-=l),L>=l>>1&&(S|=2,L-=l>>1),L>=l>>2&&(S|=1),yi(a,S),i[3+(E>>1)]|=E&1?S<<4:S}return i}function zr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},i=new Float32Array((e.length-3)*2);for(let E=0;E<i.length;E++){let l=e[3+(E>>1)];yi(a,E&1?l>>4:l&15),i[E]=a.v/32768}return i}var di=null,fi=null,wi=e=>(fi!==
e&&(fi=e,di=e.audioWorklet.addModule(URL.createObjectURL(new Blob([ci],{type:"text/javascript"})))),di);async function Ei(e,a,i){await wi(e);let E=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),l={v:0,i:0},L=!1,S=!1,c=null,h=!1,u=0,f=null,A=new Float32Array(0),m=()=>{f=vi(e.sampleRate,S&&!h?xt:Jn),A=new Float32Array(0)};return E.port.onmessage=({data:Z})=>{if(!L||!f)return;let j=S&&!h,I=(j?xt:Jn)*dn/1e3,
ve=f(Z),ue=new Float32Array(A.length+ve.length);ue.set(A),ue.set(ve,A.length);let le=0;for(;le+I<=ue.length;le+=I){let $=ue.slice(le,le+I);if(!j){i({opus:!1,datos:qr($,l)});continue}(!c||c.state!=="configured")&&(c=new AudioEncoder(
{output:y=>{let w=new Uint8Array(y.byteLength);y.copyTo(w),L&&i({opus:!0,datos:w})},error:()=>{h=!0,m()}}),c.configure(pi));let ae=new AudioData({format:"f32-planar",sampleRate:xt,numberOfFrames:I,numberOfChannels:1,timestamp:u+=
dn*1e3,data:$});c.encode(ae),ae.close()}A=ue.slice(le)},a.connect(E),E.connect(e.destination),{pon(Z,j){Z===L&&j===S||(S=j,L=Z,Z&&m(),E.port.postMessage(Z))},quita(){L=!1,E.port.onmessage=null;try{a.disconnect(E)}catch{}
E.disconnect(),c&&c.state!=="closed"&&c.close()}}}async function Si(e,a){await wi(e);let i=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),E={},l=null,L=0;i.connect(a);let S=(c,h)=>{let u=(E[h]||
(E[h]=vi(h,e.sampleRate)))(c);i.port.postMessage(u,[u.buffer])};return{llega(c){if(!c.opus)return S(zr(c.datos),Jn);typeof AudioDecoder=="function"&&((!l||l.state!=="configured")&&(l=new AudioDecoder({output:h=>{let u=new Float32Array(
h.numberOfFrames),f=h.sampleRate;h.copyTo(u,{planeIndex:0,format:"f32-planar"}),h.close(),S(u,f)},error:()=>{}}),l.configure({codec:"opus",sampleRate:xt,numberOfChannels:1})),l.decode(new EncodedAudioChunk({type:"key",timestamp:L+=
dn*1e3,data:c.datos})))},quita(){i.disconnect(),l&&l.state!=="closed"&&l.close()}}}var xr={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},Dr=1500,_r=12e3;function Pr(e,a){let i=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!i)return e;let E=i[1],
l=new RegExp("a=fmtp:"+E+" ([^\\r\\n]*)"),L=l.exec(e),S={};(L&&L[1]||"").split(";").forEach(h=>{let[u,f]=h.trim().split("=");u&&(S[u]=f)}),Object.assign(S,a);let c="a=fmtp:"+E+" "+Object.keys(S).map(h=>h+"="+S[h]).join("\
;");return L?e.replace(l,c):e.replace(new RegExp("(a=rtpmap:"+E+" [^\\r\\n]*)"),`$1\r
`+c)}var Rr={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Ti(e){let a=new Map,i=null,E=null,l=!1,L=0,S=0,c=0,h=!0,u=0,f=!1,A=!1,m=null,Z="",j=0,I=Array.from(crypto.getRandomValues(new Uint8Array(8)),s=>s.toString(
16).padStart(2,"0")).join(""),ve=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",ue=s=>{E&&E.readyState===1&&E.send(JSON.stringify(s))},le=(s,z)=>ue({t:"r",a:s,r:z}),$=()=>[...a.values()].filter(s=>s.dentro);function ae(s){
s&&i&&s.codigo===i.codigo&&E||(i=s,f=!1,y(),s&&w(),e.cambio())}function y(){clearTimeout(c);let s=E;if(E=null,l=!1,s){s.onclose=s.onmessage=null;try{s.close()}catch{}}}async function w(s){if(clearTimeout(c),!i||(u=await mi(),
!i||E))return;let z;try{z=new WebSocket(ve())}catch{return C()}E=z,z.binaryType="arraybuffer",S=Date.now(),z.onopen=()=>ue({t:"hola",soy:"cabina",codigo:i.codigo,llave:i.llave,equipo:I,toma:!!s,dentro:$().map(H=>H.id)}),
z.onmessage=({data:H})=>{if(S=Date.now(),E!==z||H===".")return;if(typeof H!="string"){ha(new Uint8Array(H));return}let T;try{T=JSON.parse(H)}catch{return}te(T)},z.onclose=H=>{E===z&&(E=null,l=!1,!f&&i&&C(H.code===1012?250:
0),e.cambio())}}let C=s=>{clearTimeout(c),c=setTimeout(w,s||Math.min(15e3,500*Math.pow(1.8,L++)))};function te(s){if(s.t==="hola")l=!0,L=0,h=s.pagina,K(!0),ke="",$().forEach(z=>{z.dicho=""}),e.cambio();else if(s.t==="gen\
te")Re(s.gente);else if(s.t==="salio")Me(s.id,"se fue");else if(s.t==="pagina")h=s.si;else if(s.t==="r"){let z=a.get(s.de);z&&Se(z,s.r||{})}else s.t==="no"&&(s.porque==="hay-otra"||s.porque==="otra"?(f=!0,s.porque==="otr\
a"&&[...a.keys()].forEach(z=>Me(z,""))):(i=null,e.vencida()),e.cambio())}let fe=null,ke="",me=()=>$().length>0||e.yo().fase!=="lista";function K(s){let z=me();(s||z!==fe)&&(fe=z,ue({t:"ocupada",si:z}))}function Re(s){let z=new Set(
s.map(H=>H.id));s.forEach(H=>{let T=a.get(H.id),ye=!T;T||(T={id:H.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:H.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(H.id,T)),Object.assign(T,{n:H.n,nombre:H.nombre,aparato:H.aparato,r:H.r,ausente:0}),H.dentro&&!T.dentro?He(T):ye&&e.llego(T)}),a.forEach(H=>{z.has(H.id)||(H.dentro?H.ausente||(H.ausente=Date.now()):a.delete(H.
id))}),e.cambio()}function Ne(s){let z=a.get(s);if(!(!z||z.dentro)){if($().length>=4){e.lleno();return}ue({t:"deja",id:s}),He(z),e.cambio()}}function He(s){s.dentro=!0,s.sin=Date.now(),e.motor(),ze(s),K(),e.anota("invita\
do",{id:s.id,n:s.nombre,si:!0}),!s.pc&&(F(s),Y())}function Ye(s){ue({t:"saca",id:s}),Me(s,"")}function Me(s,z){let H=a.get(s);if(H){if(a.delete(s),G(H),H.dentro){e.anota("invitado",{id:H.id,n:H.nombre,si:!1}),e.anota("in\
vitado-habla",{id:H.id,n:H.nombre,s:Math.round(H.hablo/1e3)}),H.dentro=!1,z&&e.seFue(H);let T=H.son;T&&(T.suave(T.vol,0,.05),setTimeout(()=>{[T.entra,T.grave,T.pareja,T.vol,T.puerta,T.fuera,T.mezcla,T.limite].forEach(ye=>{
try{ye.disconnect()}catch{}}),a.forEach(ye=>{if(ye.son)try{T.vol.disconnect(ye.son.mezcla)}catch{}}),na(H);try{e.nodos().maestro.disconnect(T.fuera)}catch{}try{e.nodos().intimo.disconnect(T.mezcla)}catch{}T.velo&&(T.velo.
srcObject=null)},300))}!$().length&&A&&e.solo(),K(),Y(),e.cambio()}}function ze(s){if(s.son)return;let z=e.nodos(),{ctx:H}=z,T=s.son={entra:z.G(1),grave:H.createBiquadFilter(),pareja:H.createDynamicsCompressor(),vol:z.G(
s.vol/100),puerta:z.G(0),fuera:z.G(1),mezcla:z.G(1),limite:z.limitador(),mide:H.createAnalyser(),porPagina:z.G(1),porDirecto:z.G(1),suave:(ye,De,qe=.03)=>ye.gain.setTargetAtTime(De,H.currentTime,qe)};T.grave.type="highpa\
ss",T.grave.frequency.value=80,T.pareja.threshold.value=-26,T.pareja.knee.value=14,T.pareja.ratio.value=3,T.pareja.attack.value=.005,T.pareja.release.value=.25,T.mide.fftSize=1024,T.porDirecto.connect(T.entra),T.porPagina.
connect(T.entra),T.entra.connect(T.grave),T.grave.connect(T.pareja),T.pareja.connect(T.vol),T.vol.connect(T.mide),T.vol.connect(T.puerta),T.puerta.connect(z.bus),T.vol.connect(z.casa),z.maestro.connect(T.fuera),T.fuera.connect(
T.mezcla),z.intimo.connect(T.mezcla),T.mezcla.connect(T.limite),a.forEach(ye=>{ye!==s&&ye.son&&ye.dentro&&(T.vol.connect(ye.son.mezcla),ye.son.vol.connect(T.mezcla))}),T.sale=H.createMediaStreamDestination(),T.limite.connect(
T.sale),Ke()}function Ke(){let s=e.nodos(),z=e.yo();s&&($().forEach(H=>{let T=H.son;T&&(T.suave(T.puerta,H.aire&&!A?1:0,.015),T.suave(T.fuera,A?.3:1,.2))}),s.intimo.gain.setTargetAtTime(A||z.fase==="lista"&&z.mudo?1:0,s.
ctx.currentTime,.015),s.musica.gain.setTargetAtTime(A?.3:1,s.ctx.currentTime,.2))}function re(s){A!==s&&(A=s,Ke(),e.anota("privado",{si:s}),Y(),e.cambio())}function Ue(s,z){let H=a.get(s);!H||H.aire===z||(H.aire=z,Ke(),e.
anota("invitado-mic",{id:s,n:H.nombre,si:z}),Y(),e.cambio())}function Ee(s,z){let H=a.get(s);H&&(H.vol=z,H.son&&H.son.suave(H.son.vol,z/100))}function G(s){let z=s.pc;if(s.pc=null,s.directo=!1,clearTimeout(s.reloj),z){z.
onconnectionstatechange=z.ontrack=z.onicecandidate=null;try{z.close()}catch{}}if(s.src){try{s.src.disconnect()}catch{}s.src=null}s.cuadros=null,ne(s)}function ne(s){let z=s.camara&&s.cuadros||null;s.imagen!==z&&(s.imagen=
z,e.cambio())}function F(s){if(G(s),!s.dentro||!l)return;let z=s.intentos=s.intentos%9e3+1,H=s.son,T;try{T=new RTCPeerConnection(xr)}catch{return}s.pc=T,s.intento=z,s.espera=[],s.lista=!1,s.naciste=Date.now(),T.onicecandidate=
qe=>{qe.candidate&&s.pc===T&&le(s.id,{k:"camino",n:z,c:qe.candidate.toJSON()})},T.ontrack=({track:qe})=>{let ua=new MediaStream([qe]);if(qe.kind==="audio"){if(H.velo||(H.velo=new Audio,H.velo.muted=!0),H.velo.srcObject=ua,
H.velo.play().catch(()=>{}),s.src)try{s.src.disconnect()}catch{}s.src=e.nodos().ctx.createMediaStreamSource(ua),s.src.connect(H.porDirecto)}else s.cuadros=ua,ne(s)},T.onconnectionstatechange=()=>{if(s.pc!==T)return;let qe=T.
connectionState;qe==="connected"?(clearTimeout(s.reloj),s.falla=0,xe(s,!0)):qe==="disconnected"?(xe(s,!1),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===T&&T.connectionState!=="connected"&&F(s)},2500)):qe==="failed"&&
(xe(s,!1),we(s))};let ye=T.addTransceiver(H.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[H.sale.stream]}),De=T.addTransceiver("video",{direction:"sendrecv"});s.video=De.sender,m&&De.sender.replaceTrack(
m.getVideoTracks()[0]).catch(()=>{}),T.createOffer().then(qe=>T.setLocalDescription(qe)).then(()=>{s.pc===T&&le(s.id,{k:"oferta",n:z,sdp:Pr(T.localDescription.sdp,Rr)})}).catch(()=>we(s)),_e(ye.sender,128e3,"high"),_e(De.
sender,45e4,"low"),clearTimeout(s.reloj),s.reloj=setTimeout(()=>{s.pc===T&&T.connectionState!=="connected"&&we(s)},_r)}function we(s){clearTimeout(s.reloj),s.falla=(s.falla||0)+1,s.reloj=setTimeout(()=>{a.get(s.id)===s&&
s.dentro&&!s.directo&&F(s)},Math.min(6e4,1e3*Math.pow(2,s.falla)))}async function _e(s,z,H){try{let T=s.getParameters();(!T.encodings||!T.encodings.length)&&(T.encodings=[{}]),Object.assign(T.encodings[0],{maxBitrate:z,priority:H,
networkPriority:H}),await s.setParameters(T)}catch{}}function xe(s,z){s.directo!==z&&(s.sin=Date.now()),s.directo=z;let H=s.son;H&&H.suave(H.porPagina,z?0:1,.04),Ie(s),e.cambio()}function Se(s,z){if(z.k==="respuesta"&&s.
pc&&z.n===s.intento&&s.pc.signalingState==="have-local-offer"){let H=s.pc;H.setRemoteDescription({type:"answer",sdp:String(z.sdp)}).then(()=>{s.lista=!0,s.espera.splice(0).forEach(T=>H.addIceCandidate(T).catch(()=>{}))}).
catch(()=>we(s))}else if(z.k==="camino"&&s.pc&&z.n===s.intento)s.lista?s.pc.addIceCandidate(z.c).catch(()=>{}):s.espera.length<60&&s.espera.push(z.c);else if(z.k==="otra")s.dentro&&Date.now()-(s.naciste||0)>2e3&&F(s);else if(z.
k==="soy")s.mic=z.mic!==!1,s.mano=!!z.mano,s.camara=!!z.camara,ne(s),s.dicho="";else if(z.k==="mic")s.mic=!!z.si;else if(z.k==="mano")s.mano=!!z.si,s.mano&&e.mano(s);else if(z.k==="camara")s.camara=!!z.si,ne(s);else if(z.
k==="pantalla")s.pantalla=!!z.si;else return;e.cambio()}function Ie(s){let z=s.dentro&&!s.directo&&Date.now()-s.sin>Dr&&l&&h&&s.r>0&&u>0;s.porPagina=z,z&&!s.toma&&(s.toma=1,Ei(e.nodos().ctx,s.son.limite,({opus:H,datos:T})=>{
E&&E.readyState===1&&E.bufferedAmount<12e3&&E.send(bi({opus:H,n:s.n,cuenta:s.cuenta=(s.cuenta||0)+1,datos:T}))}).then(H=>{s.toma=H,Ie(s)},()=>{s.toma=null})),s.toma&&s.toma.pon&&s.toma.pon(!!z,u===2&&s.r===2)}function na(s){
s.toma&&s.toma.quita&&s.toma.quita(),s.suelta&&s.suelta.quita&&s.suelta.quita(),s.toma=s.suelta=null}function ha(s){let z=hi(s);if(!z)return;let H=null;a.forEach(T=>{T.n===z.n&&T.dentro&&(H=T)}),!(!H||!H.son)&&(H.trozos=
(H.trozos||0)+1,H.trozoEn=Date.now(),H.suelta?H.suelta.llega&&H.suelta.llega(z):(H.suelta=1,Si(e.nodos().ctx,H.son.porPagina).then(T=>{H.suelta=T},()=>{H.suelta=null})))}function Y(){if(!l)return;let s=e.yo(),z=$(),H=s.fase===
"aire"||s.fase==="volviendo"?"aire":s.fase==="graba"?"graba":"lista";z.forEach(T=>{let ye={k:"estado",r:u,fase:H,pausa:!!s.pausa,pronto:s.pronto||"",corte:s.fase==="volviendo",privado:A&&H!=="lista",titulo:s.titulo,tu:T.
aire&&!A,yo:{nombre:s.habla||"",micro:!!s.flujo&&(!s.mudo||A||H==="lista"),camara:!!m},gente:z.filter(qe=>qe!==T).map(qe=>({id:qe.id,nombre:qe.nombre,micro:qe.mic&&qe.aire}))},De=JSON.stringify(ye);De!==T.dicho&&(T.dicho=
De,le(T.id,Object.assign(ye,{hace:s.hace})))})}let ge=new Float32Array(1024);function se(){let s=Date.now(),z=!1;if(a.forEach(H=>{if(!H.dentro||!H.son)return;H.son.mide.getFloatTimeDomainData(ge);let T=0;for(let De of ge)
T+=De*De;H.db=10*Math.log10(T/ge.length+1e-10),H.db>-40&&(s-H.habla<500&&(H.hablo+=Math.min(200,s-H.habla)),H.habla=s),s-H.habla<900&&H.aire&&!A&&(z=!0)}),s-j>220&&a.size){j=s;let H=e.yo(),T=$().filter(De=>s-De.habla<350).
map(De=>De.id);H.nivel>-40&&(!H.mudo||A||H.fase==="lista")&&T.push("yo");let ye=T.join();ye!==Z&&(Z=ye,$().forEach(De=>le(De.id,{k:"hablan",l:T.filter(qe=>qe!==De.id)})),e.hablan(T))}return z}setInterval(()=>{if(E&&E.readyState===
1)if(Date.now()-S>24e3)try{E.close()}catch{}else Date.now()-S>9e3&&E.send(".");a.size&&(K(),Y(),Ke(),a.forEach(s=>{s.dentro&&(Ie(s),s.ausente&&!s.directo&&Date.now()-s.ausente>45e3?Me(s.id,"se cortó"):!s.pc&&!s.reloj&&l&&
F(s),s.directo&&s.pc&&Date.now()-(s.midio||0)>3e3&&(s.midio=Date.now(),oe(s)))}))},500);function oe(s){s.pc.getStats().then(z=>{let H=0,T=0;z.forEach(ye=>{if(ye.type==="candidate-pair"&&ye.nominated&&ye.currentRoundTripTime&&
(H=ye.currentRoundTripTime/2),ye.type==="inbound-rtp"&&ye.kind==="audio"&&ye.jitterBufferEmittedCount&&(T=ye.jitterBufferDelay/ye.jitterBufferEmittedCount),ye.type==="inbound-rtp"&&ye.kind==="audio"){let De=ye.packetsLost||
0,qe=(ye.packetsReceived||0)+De;s.cuentas&&qe>s.cuentas.t&&(s.pierde=(De-s.cuentas.p)/(qe-s.cuentas.t)),s.cuentas={p:De,t:qe}}}),s.ms=Math.round((H+T)*1e3)}).catch(()=>{})}async function Ae(s){return s?(m=await navigator.
mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),m.getVideoTracks()[0].onended=()=>Ae(!1)):(m&&m.getTracks().forEach(z=>z.stop()),m=null),$().forEach(
z=>{z.video&&z.video.replaceTrack(m?m.getVideoTracks()[0]:null).catch(()=>{})}),Y(),e.cambio(),!0}return{pon:ae,deja:Ne,saca:Ye,aire:Ue,volumen:Ee,ponPrivado:re,ponCamara:Ae,medir:se,traer:()=>{f=!1,y(),w(!0),e.cambio()},
baja:s=>{let z=a.get(s);z&&(z.mano=!1,le(s,{k:"mano",si:!1}),e.cambio())},recado:(s,z)=>(s?[s]:$().map(H=>H.id)).forEach(H=>le(H,{k:"recado",x:z})),cambio:()=>{Ke(),Y(),K()},cuentas:()=>{$().forEach(s=>{e.anota("invitado\
-habla",{id:s.id,n:s.nombre,s:Math.round(s.hablo/1e3)}),s.hablo=0})},empieza:()=>{$().forEach(s=>{s.hablo=0,e.anota("invitado",{id:s.id,n:s.nombre,si:!0}),s.aire||e.anota("invitado-mic",{id:s.id,n:s.nombre,si:!1})}),A&&e.
anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:$,privado:()=>A,camara:()=>m,invitacion:()=>i,estado:()=>({puesta:l,otra:f,pagina:h,misabe:u}),_:()=>({puesta:l,otra:f,pagina:h,misabe:u,privado:A,equipo:I,gente:[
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
  </div></div>`,Ai=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Li(e){let{$:a,I:i,hoja:E,cerrarHoja:l,tapar:L,atras:S,motor:c}=e,h=(G,ne)=>{G.textContent!==ne&&(G.textContent=ne)},u="",f=!1,
A=null,m=!1,Z=new Set,j=Ti({web:e.web,motor:c,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>C(!1),cambio:()=>Ye(),hablan:G=>Ue(G),llego:G=>{e.timbre(),!e.yo().flujo&&!j.dentro().length&&c(),Ye()},lleno:()=>e.contarle("Ya \
hay cuatro invitados. Saca a uno para que entre otro."),seFue:G=>e.contarle(G.nombre+" salió del programa.",!0),mano:G=>{e.timbre(),e.contarle(G.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus i\
nvitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),I=()=>e.correo("invitacion",{ver:!0},6e4).then(G=>{G&&G.codigo&&j.pon(G)},()=>{});async function ve(G){if(!f){f=!0,ue("Preparando tu enlace…");try{j.
pon(await e.correo("invitacion",G?{cambiar:!0}:{},9e3)),f=!1,ue(),G&&e.hizo("invito","Cambió el enlace de los invitados")}catch(ne){f=!1,ue(ne&&ne.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del\
 ministerio en «Mensajes».":ne&&ne.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",ne&&/sesion|no/.
test(ne.motivo)?"sesion":"red")}}}function ue(G,ne){let F=j.invitacion(),we=!!F&&!G,_e=a("invita-e"),xe=a("invita-c"),Se=a("invita-o"),Ie=a("invita-n"),na=a("invita-w");_e.dataset.tono=ne?"mal":we?"bien":"";let ha=G||(we?
F.enlace.replace(/^https?:\/\//,""):"");if(_e.textContent!==ha&&(_e.textContent=ha,we)){let oe=ha.indexOf("/")+1;_e.textContent=ha.slice(0,oe),_e.append(document.createElement("wbr"),ha.slice(oe))}if(xe.disabled=!we&&!ne,
na.hidden=!we,a("invita-b").dataset.uno=String(!we),h(xe,ne==="sesion"?"Ir a «Mensajes»":ne?"Intentar otra vez":"Copiar el enlace"),xe.dataset.falla=ne||"",Se.hidden=!we||!navigator.share,Ie.hidden=!we,!we)return;let Y="\
Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+F.enlace;na.href="https://wa.me/?text="+encodeURIComponent(Y),na.onclick=()=>e.hizo("invito","Mandó el enlace para \
un invitado"),Se.onclick=()=>navigator.share({text:Y}).catch(()=>{});let ge=new Date(F.vence);Ie.textContent="Sirve hasta el "+Or[ge.getDay()]+" "+ge.getDate()+" de "+Nr[ge.getMonth()]+". ";let se=document.createElement(
"button");se.type="button",se.className="cb-enlace",se.textContent="Cambiar el enlace",se.onclick=le,Ie.append(se)}let le=()=>E("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Lo\
s que están contigo se quedan.</p>",[["Dejarlo así",l],["Sí, cambiarlo",()=>{l(),ve(!0)},"fuerte"]]);function $(){a("invita").hidden&&(a("invita").hidden=!1,L(!0),S.abrir(ae),ue(),a("invita-x").focus({preventScroll:!0}),
j.invitacion()?j.invitacion().vence-Date.now()<864e5&&!j.dentro().length&&ve(!0):ve())}function ae(){a("invita").hidden||(a("invita").hidden=!0,S.cerrar(ae),L(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=
$,a("invita-x").onclick=ae,a("invita-c").onclick=async()=>{let G=a("invita-c"),ne=G.dataset.falla;if(ne==="sesion"){ae(),e.aMensajes();return}if(ne){ve();return}let F=j.invitacion().enlace,we=!0;try{await navigator.clipboard.
writeText(F)}catch{let xe=document.createElement("textarea");xe.value=F,xe.style.cssText="position:fixed;opacity:0",a("invita").append(xe),xe.select();try{we=document.execCommand("copy")}catch{we=!1}xe.remove()}h(G,we?"C\
opiado":"No se pudo copiar"),we&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>h(G,"Copiar el enlace"),1800)};let y=()=>j.gente().filter(G=>!G.dentro&&!Z.has(G.id));function w(G){c();let ne=j.gente().
find(we=>we.id===G);if(!ne)return;j.deja(G);let F=e.yo();F.flujo?(e.ecoDe(),m?e.contarle(ne.nombre+" ya está contigo.",!0):(m=!0,e.contarle((F.fase==="aire"||F.fase==="graba"?ne.nombre+" ya está en el programa.":ne.nombre+
" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(ne.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let G=y()[0];G&&
w(G.id)},a("llega-no").onclick=()=>{let G=y()[0];G&&(Z.add(G.id),Ye(),e.contarle(G.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function C(G){if(G!==j.privado())if(G)A=e.yo().mudo,j.ponPrivado(
!0),e.silenciar(!0);else{let ne=A;A=null,j.ponPrivado(!1),e.silenciar(!!ne)}}a("inv-priv").onclick=()=>C(!j.privado()),a("secreto-no").onclick=()=>C(!1),a("inv-cam").onclick=async()=>{let G=a("inv-cam");G.disabled=!0;try{
await j.ponCamara(!j.camara())}catch(ne){e.contarle(ne&&/NotAllowed|Security/.test(ne.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}G.disabled=
!1,Ye()};function te(G){u=G,a("uno").hidden=!1,L(!0),S.abrir(fe),K(),a("uno-x").focus({preventScroll:!0})}function fe(){a("uno").hidden||(u="",a("uno").hidden=!0,S.cerrar(fe),L(!1))}let ke=G=>{let ne=e.yo(),F=ne.fase==="\
aire"||ne.fase==="volviendo"||ne.fase==="graba";return{va:F,graba:ne.fase==="graba",sale:F&&G.aire&&!j.privado()}};function me(G){let ne=ke(G);return!G.directo&&!G.porPagina?"Conectando el sonido…":!G.pantalla&&G.aparato===
"telefono"?"Salió de la página un momento":G.mic?G.aire?j.privado()?"Solo lo oyes tú":ne.sale?ne.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":ne.va?"Cerrado: no sale":"Su micrófono está cerrado":"\
Tiene su micrófono cerrado"}function K(){if(!u)return;let G=j.gente().find(Se=>Se.id===u);if(!G||!G.dentro){fe();return}h(a("uno-i"),Re(G.nombre)),h(a("uno-t"),G.nombre);let ne=G.directo?G.pierde>.06?"Su internet está f\
allando: puede oírse cortado.":G.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La conexión va bien.":G.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";h(a("uno-d"),me(G)+". "+ne);
let F=a("uno-v");document.activeElement!==F&&(F.value=G.vol);let we=a("uno-m"),_e=G.aire?"Cerrar su micrófono":"Abrir su micrófono",xe=G.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(we.dataset.t!==_e){we.dataset.t=_e,
we.textContent=_e;let Se=document.createElement("small");Se.textContent=xe,we.append(Se)}we.setAttribute("aria-pressed",String(!G.aire))}a("uno-x").onclick=fe,a("uno-v").oninput=G=>j.volumen(u,Number(G.target.value)),a("\
uno-m").onclick=()=>{let G=j.gente().find(ne=>ne.id===u);G&&j.aire(u,!G.aire),K()},a("uno-a").onclick=G=>{let ne=G.target.closest("button");if(!ne||ne.dataset.si)return;let F=ne.textContent;j.recado(u,F),ne.dataset.si="t\
rue",ne.textContent="Enviado",setTimeout(()=>{ne.textContent=F,delete ne.dataset.si},1600)},a("uno-s").onclick=()=>{let G=u,ne=j.gente().find(F=>F.id===G);ne&&(fe(),E("¿Sacar del programa?","<p></p>",[["Dejarlo",l],["Sí\
, sacar",()=>{l(),j.saca(G)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerrar la conversación a "+ne.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Re=G=>(Array.from((G||"").trim())[0]||
"·").toUpperCase(),Ne=new Map,He=0,Ye=()=>{if(He)return;He=1;let G=()=>{He&&(He=0,ze())};document.hidden||requestAnimationFrame(G),setTimeout(G,document.hidden?30:250)};function Me(G){let ne=document.createElement("li");
ne.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la p\
alabra">${Ur}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[F,we,_e,
xe]=ne.children,[Se,Ie]=xe.children;return F.onclick=()=>{G.dentro&&te(G.id)},we.onclick=()=>j.baja(G.id),_e.onclick=()=>j.aire(G.id,!G.aire),Se.onclick=()=>w(G.id),Ie.onclick=()=>j.saca(G.id),{li:ne,cuerpo:F,mano:we,mic:_e,
espera:xe,video:F.children[1],cara:F.children[0],b:F.querySelector("b"),s:F.querySelector("small")}}function ze(){let G=j.gente(),ne=e.yo(),F=ne.fase==="aire"||ne.fase==="volviendo"||ne.fase==="graba",we=j.dentro(),_e=j.
estado(),xe=j.privado();Z.forEach(se=>{G.some(oe=>oe.id===se)||Z.delete(se)}),a("inv").hidden=!G.length,e.cb.dataset.invitados=String(we.length);let Se=a("inv-l");Se.dataset.n=String(G.length),Ne.forEach((se,oe)=>{G.some(
Ae=>Ae.id===oe)||(se.li.remove(),Ne.delete(oe))}),G.sort((se,oe)=>oe.dentro-se.dentro||se.n-oe.n).forEach((se,oe)=>{let Ae=Ne.get(se.id);Ae||(Ae=Me(se),Ne.set(se.id,Ae)),Se.children[oe]!==Ae.li&&Se.insertBefore(Ae.li,Se.
children[oe]||null),h(Ae.b,se.nombre),h(Ae.cara,Re(se.nombre)),h(Ae.s,se.dentro?me(se):"Quiere entrar"),Ae.li.dataset.dentro=String(se.dentro),Ae.li.dataset.sale=String(se.dentro&&ke(se).sale),Ae.li.dataset.mal=String(se.
dentro&&(!se.directo&&!se.porPagina||se.directo&&se.pierde>.06)),Ae.espera.hidden=se.dentro,Ae.mic.hidden=!se.dentro,Ae.mano.hidden=!se.mano;let s=String(se.aire);Ae.mic.dataset.si!==s&&(Ae.mic.dataset.si=s,Ae.mic.innerHTML=
se.aire?i.mic:i.micno),Ae.mic.setAttribute("aria-label",(se.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+se.nombre),Ae.cuerpo.setAttribute("aria-label",se.nombre+". "+Ae.s.textContent),Ae.cuerpo.disabled=!se.
dentro;let z=se.dentro&&se.imagen;Ae.li.dataset.video=String(!!z),Ae.video.hidden=!z,Ae.cara.hidden=!!z,Ae.video.srcObject!==(z||null)&&(Ae.video.srcObject=z||null,z&&Ae.video.play().catch(()=>{}))});let Ie=a("inv-priv");
Ie.hidden=!F||!we.length||xe,a("inv-cam").hidden=!we.length,a("inv-cam").setAttribute("aria-pressed",String(!!j.camara())),h(a("inv-cam").querySelector("span"),j.camara()?"Apagar tu cámara":"Que te vean");let na=y(),ha=a(
"llega");ha.hidden=!na.length||_e.otra,na.length&&h(ha.firstChild,na.length>1?na[0].nombre+" y "+(na.length-1)+" más quieren entrar":na[0].nombre+" quiere entrar"),a("secreto").hidden=!xe,xe&&h(a("secreto").firstChild,ne.
fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes: los oyentes no los oyen");let Y=a("a-inv-t"),ge=j.invitacion();h(Y,_e.otra?"Te esperan en tu otra Cabina abierta":we.length?"Está contigo\
 "+Ai(we.map(se=>se.nombre)):ge?"Tu enlace está listo. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),K(),e.pintar(),_e.otra&&!Ke&&a("invita").hidden&&re()}let Ke=!1;function re(){Ke=!0,!(e.yo().
fase!=="lista"||!document.hasFocus())&&E("Tus invitados están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",l],["Traerlos aquí",
()=>{l(),Ke=!1,j.traer()},"fuerte"]])}let Ue=G=>{Ne.forEach((F,we)=>F.li.toggleAttribute("data-habla",G.includes(we)));let ne=j.dentro().filter(F=>G.includes(F.id)).map(F=>F.nombre);e.hablan(ne)},Ee=G=>G.key!=="Escape"?!1:
a("uno").hidden?a("invita").hidden?!1:(ae(),!0):(fe(),!0);return["uno","invita"].forEach(G=>a(G).addEventListener("click",ne=>{ne.target===a(G)&&(G==="uno"?fe:ae)()})),Ye(),{mira:I,medir:j.medir,cambio:()=>{j.cambio(),Ye()},
empieza:()=>{Z.clear(),j.empieza()},cuentas:j.cuentas,privado:j.privado,secreto:C,tecla:Ee,dentro:j.dentro,esperan:y,acompanan:()=>!j.privado()&&j.dentro().some(G=>G.aire&&Date.now()-G.habla<6e3),nombres:()=>Ai(j.dentro().
filter(G=>G.aire).map(G=>G.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:$,juntos:j,_:()=>Object.assign(j._(),{invitacion:!!j.invitacion(),esperan:y().length})}}var Yn={hechos:4e3,oyentes:2e3,minutos:720},qi=7*864e5;function Fr(){let e={programas:new Map,hechos:new Map},a=null,i=()=>a||(a=new Promise((l,L)=>{let S=indexedDB.open("af-diario",1);S.onerror=()=>L(S.error),S.onupgradeneeded=
()=>{["programas","hechos"].forEach(c=>S.result.createObjectStore(c,{keyPath:"clave"}))},S.onsuccess=()=>{let c=S.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),a=null},l(c)}}).catch(l=>{throw a=null,l})),
E=async(l,L,S)=>{let c=await i();return new Promise((h,u)=>{let f=c.transaction([l],L),A=S(f.objectStore(l));f.oncomplete=()=>h(A&&A.result),f.onabort=f.onerror=()=>u(f.error)})};return{pon:(l,L)=>E(l,"readwrite",S=>S.put(
L)).catch(()=>{e[l].set(L.clave,L)}),quita:(l,L)=>(e[l].delete(L),E(l,"readwrite",S=>S.delete(L)).catch(()=>{})),todos:async l=>{let L=[];try{L=await E(l,"readonly",S=>S.getAll())}catch{}return L.concat([...e[l].values()])}}}
var zi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),Ya=e=>String(e||"").slice(0,160);function xi(e){let a=Fr(),i=null,E=null,l=0,L=0,S=0,c=0,h="",u=!1,f=()=>Date.now()-
i.empezo;function A(w,C){!i||i.hechos.length>=Yn.hechos||i.hechos.push(C?[f(),w,C]:[f(),w])}let m=w=>({clave:w.clave,tipo:w.tipo,titulo:w.titulo,habla:w.habla,empezo:w.empezo,termino:w.termino,hechos:w.hechos,oyentes:w.oyentes,
minutos:Array.from(w.minutos,C=>(C||[0,0,0]).map(te=>Math.min(60,Math.round(te)))),aparato:w.aparato,grabacion:w.grabacion}),Z=()=>{i&&(L=Date.now(),i.late=L,a.pon("programas",i))};async function j(w){S=Date.now();try{return await e.
correo("programa",m(w)),w.enviado=w.termino?w.termino:0,w.falla=0,!0}catch(C){return C&&C.motivo==="no"&&(w.falla=(w.falla||0)+1),!1}}function I(w,C){i={clave:zi(),tipo:C,titulo:Ya(w.titulo),habla:Ya(w.habla),empezo:w.desde||
Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},E={mic:!0,cancion:"",fondo:"",efecto:"",titulo:i.titulo+"|"+i.habla,caida:0,fuera:0,
pausa:!1},h="",l=Date.now(),c=S=0,A("sale"),e.empieza(),Z()}function ve(){let w=i;if(e.cuentas(),ue(Object.assign(e.mira(),{cancion:null,fondo:null,fase:w.tipo==="vivo"?"aire":"graba",pausa:!1})),A("termina",h?{porque:Ya(
h)}:null),w.termino=Date.now(),i=null,w.late=w.termino,w.termino-w.empezo<3e3){a.quita("programas",w.clave);return}a.pon("programas",w),j(w).then(()=>a.pon("programas",w))}function ue(w){let C=E,te=Date.now(),fe=w.flujo&&
!w.mudo;fe!==C.mic&&(C.mic=fe,A("mic",{si:fe}));let ke=w.cancion,me=ke?(ke.id||"")+"|"+ke.t:"";if(me!==C.cancion&&(C.cancion&&!me&&A("cancion-fin"),C.cancion=me,ke)){let Ne={t:Ya(ke.t)};ke.a&&(Ne.a=Ya(ke.a)),ke.id&&!ke.f&&
(Ne.id=String(ke.id).slice(0,40)),ke.s&&(Ne.s=Math.round(ke.s)),A("cancion",Ne)}let K=w.fondo?w.fondo.n:"";K!==C.fondo&&(C.fondo=K,K?A("fondo",{t:Ya(K)}):A("fondo-fin")),w.efecto!==C.efecto&&(C.efecto=w.efecto,A("voz",w.
efecto?{t:Ya(w.efecto)}:{}));let Re=Ya(w.titulo)+"|"+Ya(w.habla);if(Re!==C.titulo&&(C.titulo=Re,i.titulo=Ya(w.titulo),i.habla=Ya(w.habla),A("titulo",{t:i.titulo,h:i.habla})),w.fase==="volviendo"&&!C.caida)C.caida=te,C.cedio=
w.cedida,A(w.cedida?"cede":"corte");else if(w.fase==="aire"&&C.caida){let Ne=Math.round((te-C.caida)/1e3);C.caida=0,C.cedio?A("retoma"):A("vuelve",{s:Ne})}w.fuera&&!C.fuera?(C.fuera=te,A("fuera")):!w.fuera&&C.fuera&&(A("\
dentro",{s:Math.round((te-C.fuera)/1e3)}),C.fuera=0),w.pausa!==C.pausa&&(C.pausa=w.pausa,A(w.pausa?"pausa":"sigue"))}function le(){let w=Date.now(),C=e.mira(),te=C.fase==="aire"||C.fase==="volviendo";if(!i)if(C.fase==="a\
ire"||C.fase==="graba")I(C,C.fase==="graba"?"grabado":"vivo");else return;if(i.tipo==="vivo"?!te:C.fase!=="graba"){ve();return}ue(C);let fe=Math.min(3e3,w-l)/1e3,ke=Math.floor(f()/6e4);if(l=w,ke>=0&&ke<Yn.minutos&&!C.pausa&&
C.fase!=="volviendo"){let me=i.minutos[ke]||(i.minutos[ke]=[0,0,0]);C.habla1&&(me[0]+=fe),C.suena&&(me[1]+=fe),C.ellos&&(me[2]+=fe)}i.tipo==="vivo"&&C.oyentes!=null&&w-c>3e4&&i.oyentes.length<Yn.oyentes&&(c=w,i.oyentes.push(
[f(),C.oyentes])),w-L>5e3&&Z(),w-S>(S?6e4:4e3)&&f()>4e3&&j(i)}let $=0;function ae(w,C,te){a.pon("hechos",{clave:zi(),cuando:Date.now(),que:w,texto:Ya(C),datos:te||{}}),clearTimeout($),$=setTimeout(y,2500)}async function y(){
if(!u){u=!0;try{let w=await a.todos("hechos");for(let C=0;C<w.length;C+=100){let te=w.slice(C,C+100);try{await e.correo("hechos",{hechos:te})}catch(fe){if(!fe||fe.motivo!=="no"||Date.now()-te[0].cuando<qi)break}for(let fe of te)
await a.quita("hechos",fe.clave)}for(let C of await a.todos("programas")){if(i&&C.clave===i.clave)continue;if(!C.termino){if(Date.now()-C.late<12e4)continue;if(C.termino=C.late,C.hechos.push([C.termino-C.empezo,"termina",
{porque:"Se cerró la página"}]),C.termino-C.empezo<3e3){await a.quita("programas",C.clave);continue}await a.pon("programas",C)}if(C.enviado){Date.now()-C.termino>qi&&await a.quita("programas",C.clave);continue}if(C.falla>
4)continue;let te=await j(C);if(await a.pon("programas",C),!te)break}}finally{u=!1}}}return setTimeout(y,15e3),setInterval(y,5*6e4),window.addEventListener("online",()=>setTimeout(y,4e3)),window.addEventListener("pagehid\
e",Z),{tic:le,anota:A,hizo:ae,porque:w=>{h=w},clave:()=>i?i.clave:"",async guardada({creada:w,id:C,s:te}){let fe=(await a.todos("programas")).filter(ke=>ke.tipo==="grabado"&&Math.abs(ke.empezo-w)<2e4).sort((ke,me)=>Math.
abs(ke.empezo-w)-Math.abs(me.empezo-w))[0];fe&&(fe.grabacion={id:C,s:Math.round(te)},await j(fe),await a.pon("programas",fe))},_:()=>({programa:i&&m(i),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:y})}}var $r="11_Musica_subida",Gr=15,Qr=["lun","mar","mié","jue","vie","sáb","dom"],Wr=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Xn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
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
  </div></div>`,Di=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Zn=e=>new Promise(a=>setTimeout(a,e)),lt=e=>e===1?"1 canción":e+" canciones",Jr=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let i=Math.floor(Math.random()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e};function Ri(e){let{$:a,I:i,hoja:E,cerrarHoja:l,tapar:L,atras:S,pide:c,limpiarTitulo:h}=e,u=(d,x)=>{d.textContent!==x&&(d.textContent=x)},f=(d,x,U)=>{
let ee=document.createElement(d);return x&&(ee.className=x),U!=null&&(ee.textContent=U),d==="button"&&(ee.type="button"),ee},A=(d,x,U)=>{let ee=f("button",U||"cb-suave",d);return ee.onclick=x,ee},m="nada",Z=[],j=[],I=null,
ve=!1,ue=0,le=null,$=0,ae=0,y=!1,w=d=>{let x=h(d&&(d.title||d.text)||""),U=h(d&&d.artist||"");return{t:x||U||"Sin nombre",a:x?U:""}},C=d=>Object.assign(w(d.song),{id:(/queue\/(\d+)/.exec(d.links&&d.links.self||"")||[])[1],
va:!!d.sent_to_autodj,s:Number(d.duration)||0,en:Number(d.played_at)||0,de:d.playlist||"",pedida:!!d.is_request}),te=d=>String(d.description||"").startsWith(vt),fe=()=>j.filter(d=>!te(d)&&d.source!=="remote_url");async function ke(d){
if(m==="cargando")return;let x=m;m!=="lista"&&(m="cargando",de());try{let[U,ee,Ce]=await Promise.all([c("queue"),d||!j.length?c("playlists"):null,c("status").catch(()=>null)]);Z=Ha(U).map(C),ee&&(j=Ha(ee)),ve=!!Ce&&Ce.backendRunning===
!1,m="lista",ae=Date.now()}catch(U){m=U.cerrada?"cerrada":x==="lista"?"lista":"error"}de()}async function me(d){return I&&!d||(I=Ha(await c("files")).filter(x=>x.id&&x.path).map(x=>{let U=w(x);return{id:x.id,path:x.path,
t:U.t,a:U.a,s:Number(x.length)||0,l:(x.playlists||[]).map(ee=>ee.id),deCarpeta:(x.playlists||[]).filter(ee=>ee.folder).map(ee=>ee.id),q:Di([x.title,x.artist,x.album].join(" "))}}).sort((x,U)=>x.t.localeCompare(U.t,"es"))),
I}let K=(d,x)=>(ha()&&!ia?ge:ia?q:He)(d,x);async function Re(d){if(y)return!1;y=!0;let x=!1;de();try{let U=await d();x=!0,U&&K(U)}catch(U){U.cerrada?(e.entrar(),K("Entra al panel de la radio y vuelve a intentar.",!0)):K(
U.mia?U.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return y=!1,await ke(!0),setTimeout(()=>{V()||ke()},9e3),x}let Ne=d=>Object.assign(new Error(d),
{mia:!0});function He(d,x){if(window.innerWidth<900||!e.seVe()){e.contarle(d,!x);return}le={t:d,mal:x},clearTimeout($),$=setTimeout(()=>{le=null,de()},12e3),de()}let Ye=async d=>{let x=await c("files/batch",{method:"PUT",
json:d});if(x&&x.success===!1)throw new Error((x.errors||[]).join(" "));return x},Me=()=>{let d=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":d&&d.live&&d.live.is_live?d.live.streamer_name||"otra per\
sona":""},ze=()=>{let d=e.np();return d&&d.now_playing?Object.assign(w(d.now_playing.song),{de:d.now_playing.playlist||"",en:d.now_playing.played_at||0,s:d.now_playing.duration||0}):null},Ke=()=>{let d=Z.find(U=>U.va),x=ze();
return d?"«"+d.t+"»":x&&!Me()?"«"+x.t+"»":""};function re(d){return Re(async()=>{let x=Me();return await Ye({do:"queue",files:[d.path]}),e.hizo("cola","Puso «"+d.t+"» para que siguiera en la radio",{t:d.t}),x==="yo"?
"«"+d.t+"» suena cuando termines tu programa.":x?"«"+d.t+"» suena cuando termine el programa en vivo.":"«"+d.t+"» suena después de "+(Ke()||"la que está sonando")+"."})}function Ue(d){let x=ze();E("¿Ponerla ya?",
"<p></p>",[["No",l],["Sí, ponerla ya",()=>{l(),Re(async()=>(await Ye({do:"immediate",files:[d.path]}),e.hizo("puso","Puso «"+d.t+"» en la radio al momento",{t:d.t}),"«"+d.t+"» entra en unos segundos."))},"fuerte"]]),
a("hoja-c").firstChild.textContent=(x?"Se corta «"+x.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+d.t+"»."}function Ee(){let d=ze();E("¿Saltar esta canción?","<p></p>",
[["Dejarla",l],["Sí, saltarla",()=>{l(),Re(async()=>(await c("backend/skip",{method:"POST"}),e.hizo("salto",d?"Saltó «"+d.t+"»":"Saltó la canción que sonaba",d?{t:d.t}:{}),"Listo: en unos segundos empieza la que si\
gue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(d?" «"+d.t+"»":"")+" para todos los oyentes y empieza "+(Z[0]?"«"+Z[0].t+"».":"la que sigue.")}let G=d=>Re(async()=>(await c("queue/"+d.id,{method:"\
DELETE"}),e.hizo("quito","Quitó «"+d.t+"» de lo que venía en la radio",{t:d.t}),"«"+d.t+"» ya no viene.")),ne=(d,x)=>Re(async()=>{let U=(await me()).filter(Ge=>Ge.l.includes(d.id));if(!U.length)throw Ne("Esa lista \
todavía no tiene canciones.");let ee=d.order==="sequential"?U.slice().sort((Ge,be)=>Ge.path.localeCompare(be.path)):Jr(U),Ce=[],Fe=0;if(d.order==="sequential"){let Ge=Ha(await c("playlist/"+d.id+"/queue").catch(()=>[])).
map(be=>U.find(Xe=>Xe.id===(be.id||be.media&&be.media.id))).filter(Boolean);Ge.length&&(ee=Ge)}for(let Ge of ee){if(Ce.length>=Gr||Fe>=x*60)break;Ce.length&&Fe+Ge.s>x*60+420||(Ce.push(Ge),Fe+=Ge.s)}await Ye({do:"queue",files:Ce.
map(Ge=>Ge.path).reverse()}),e.hizo("cola","Puso «"+d.name+"» por "+bt(Fe)+" en la radio",{lista:d.name,n:Ce.length});let ca=Me();return"«"+d.name+"» suena "+bt(Fe)+" ("+lt(Ce.length)+"), "+(ca?"cuando termine el pro\
grama en vivo.":"después de "+(Ke()||"la que está sonando")+".")}),F=d=>{let x=(d.days||[]).map(Number).sort(),U=x.join("");return(!x.length||x.length===7?"todos los días":U==="12345"?"de lunes a viernes":U==="67"?"sá\
bados y domingos":Ja(x.map(ee=>(x.length>2?Qr:Ka)[ee-1])))+", "+ut(d.start_time)+" a "+ut(d.end_time)},we=d=>{let x=d.schedule_items||[],U={once_per_x_songs:"cada "+lt(d.play_per_songs||0),once_per_x_minutes:"cada "+d.play_per_minutes+
" minutos",once_per_hour:"una vez por hora"}[d.type];return[U,x.length?F(x[0])+(x.length>1?" y "+(x.length-1)+" más":""):U?"":"todo el día"].filter(Boolean).join(" · ")},_e=(d,x)=>{let U=()=>Re(async()=>(await c("play\
list/"+d.id,{method:"PUT",json:{is_enabled:x}}),e.hizo("lista",(x?"Encendió":"Apagó")+" la lista «"+d.name+"»",{lista:d.name,si:x}),x?"«"+d.name+"» ya entra en la radio.":"«"+d.name+"» ya no suena.")),ee=fe().filter(
Ce=>Ce.id!==d.id&&Ce.is_enabled&&Ce.type==="default"&&!Ce.is_jingle&&Number(Ce.num_songs)&&!(Ce.schedule_items||[]).length);if(!x&&!ee.length&&d.type==="default"&&!(d.schedule_items||[]).length)return E("La radio se qued\
aría sin música","<p>Es la única lista que suena todo el día. Si la apagas, habrá ratos en silencio.</p>",[["Dejarla encendida",l,"fuerte"],["Apagarla igual",()=>{l(),U()}]]);if(x&&!Number(d.num_songs)){K("Primero a\
grégale canciones.",!0);return}U()},xe=d=>{let x=f("button","cb-emi-sw");return x.setAttribute("role","switch"),x.setAttribute("aria-checked",String(!!d.is_enabled)),x.setAttribute("aria-label","«"+d.name+"» encendida"),
x.append(f("i")),x.disabled=y,x.onclick=()=>_e(d,!d.is_enabled),x},Se=0,Ie=null,na=60,ha=()=>!a("el").hidden,Y=()=>j.find(d=>d.id===Se);function ge(d,x){let U=a("el-dice");u(U,d),U.dataset.tono=x?"mal":"bien"}function se(d){
Se=d,Ie=null,na=60,ge(""),a("el").hidden=!1,L(!0),S.abrir(oe),a("el-c").scrollTop=0,z(),a("el-x").focus({preventScroll:!0}),me().then(z,()=>{})}function oe(){a("el").hidden||(a("el").hidden=!0,Se=0,n(),L(!1),S.cerrar(oe),
de())}let Ae=(d,x,U)=>Re(async()=>{let ee={schedule_items:x.map(Fe=>({...Fe,start_date:Fe.start_date||null,end_date:Fe.end_date||null,days:(Fe.days||[]).map(Number)}))};if(x.length||(ee.backend_options=(d.backend_options||
[]).filter(Fe=>Fe!=="interrupt")),await c("playlist/"+d.id,{method:"PUT",json:ee}),((await c("playlist/"+d.id)).schedule_items||[]).length!==x.length)throw Ne("La radio no guardó las horas. Intenta otra vez.");return e.
hizo("horario","Cambió las horas de «"+d.name+"»: "+(x.length?Ja(x.map(F)):"todo el día"),{lista:d.name}),U});async function s(d,x,U){let ee=new Map;x.filter(Ce=>!Ce.deCarpeta.includes(d.id)).forEach(Ce=>{let Fe=Ce.l.
filter(Ge=>Ge!==d.id&&!Ce.deCarpeta.includes(Ge)).concat(U?[d.id]:[]),ca=Fe.sort().join();ee.has(ca)||ee.set(ca,{q:Fe,f:[]}),ee.get(ca).f.push(Ce)});for(let{q:Ce,f:Fe}of ee.values())await Ye({do:"playlist",files:Fe.map(ca=>ca.
path),playlists:Ce}),Fe.forEach(ca=>{ca.l=Ce.concat(ca.deCarpeta.filter(Ge=>!Ce.includes(Ge)))})}function z(){let d=Y();if(!d||a("el").hidden){!d&&ha()&&oe();return}let x=a("el-c"),U=x.scrollTop,ee=d.schedule_items||[];u(
a("el-t"),d.name),x.textContent="";let Ce=f("p","cb-el-a");Ce.append(f("span","",d.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),xe(d)),x.append(Ce);let Fe=f("div","cb-el-s");Fe.append(f("h3","","Ponerla\
 ahora por un rato"));let ca=f("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([va,Sa])=>{let g=A(Sa,()=>ne(d,va));g.disabled=y||!Number(d.num_songs),ca.append(g)}),Fe.append(ca),d.is_jingle||x.append(Fe);let Ge=f(
"div","cb-el-s");if(Ge.append(f("h3","","Cuándo suena")),d.type!=="default")Ge.append(f("p","cb-nota","Suena "+we(d)+"."));else{let va=f("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ee.length?E("¿Que suene todo el\
 día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",l],["Sí",()=>{l(),Ie=null,Ae(d,[],"Ahora suena todo el día.")},"fuerte"]]):(Ie=null,z())},!ee.length&&!Ie],["A ciertas horas",()=>{ee.length||
(Ie=Ie||H(),z())},!!ee.length||!!Ie]].forEach(([Sa,g,R])=>{let X=A(Sa,g,"");X.setAttribute("aria-pressed",String(R)),va.append(X)}),Ge.append(va),ee.length){let Sa=f("ul","cb-el-h");ee.forEach((g,R)=>{let X=f("li"),je=f(
"button","cb-redondo");je.innerHTML=i.quitar,je.setAttribute("aria-label","Quitar "+F(g)),je.disabled=y,je.onclick=()=>{ee.length===1?E("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apa\
garla.</p>",[["Dejarla",l],["Que suene todo el día",()=>{l(),Ae(d,[],"Ahora suena todo el día.")}]]):Ae(d,ee.filter((Oe,aa)=>aa!==R),"Listo: ya no suena a esa hora.")};let Qe=F(g);X.append(f("span","",Qe.charAt(0).toUpperCase()+
Qe.slice(1)),je),Sa.append(X)}),Ge.append(Sa)}Ie?Ge.append(T(d,ee)):ee.length&&Ge.append(A("Agregar otras horas",()=>{Ie=H(),z()}))}x.append(Ge);let be=I?I.filter(va=>va.l.includes(d.id)):null,Xe=f("div","cb-el-s");Xe.append(
f("h3","","Canciones"+(be?" ("+be.length+")":"")));let ba=f("div","cb-dos"),ea=A("",()=>N(d)),Je=A("",()=>B(d.id));ea.innerHTML=i.mas+"Agregar",Je.innerHTML=pn.sube+"Subir de mi equipo",ba.append(ea,Je),Xe.append(ba);let Le=f(
"ul","cb-el-m");be?be.length?be.slice(0,na).forEach(va=>{let Sa=f("button","cb-redondo");Sa.innerHTML=i.quitar,Sa.setAttribute("aria-label","Quitar «"+va.t+"» de la lista"),Sa.disabled=y||va.deCarpeta.includes(d.id),Sa.
onclick=()=>Re(async()=>(await s(d,[va],!1),e.hizo("quito","Quitó «"+va.t+"» de la lista «"+d.name+"»",{t:va.t,lista:d.name}),"«"+va.t+"» ya no está en esta lista. Sigue guardada en la radio.")),Le.append(r(va,Sa))}):
Le.append(f("li","cb-vacio","Todavía no tiene canciones.")):Le.append(f("li","cb-vacio","Trayendo sus canciones…")),Xe.append(Le),be&&be.length>na&&Xe.append(A("Ver más",()=>{na+=100,z()})),x.append(Xe);let ta=f("p",
"cb-el-f"),oa=A("Cambiar el nombre",()=>De(d),"cb-enlace"),ka=A("Borrar la lista",()=>ua(d),"cb-enlace");ta.append(oa,ka),x.append(ta),x.scrollTop=U}let H=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function T(d,x){let U=f(
"div","cb-el-n"),ee=f("div","cb-dias");ee.setAttribute("role","group"),ee.setAttribute("aria-label","Qué días"),Ka.forEach((Je,Le)=>{let ta=A(Je.slice(0,2).replace(/^./,oa=>oa.toUpperCase()),()=>{Ie.d=Ie.d.includes(Le+
1)?Ie.d.filter(oa=>oa!==Le+1):Ie.d.concat([Le+1]),ta.setAttribute("aria-pressed",String(Ie.d.includes(Le+1))),ea()},"");ta.setAttribute("aria-pressed",String(Ie.d.includes(Le+1))),ta.setAttribute("aria-label",Je),ee.append(
ta)});let Ce=f("div","cb-dos"),Fe=(Je,Le)=>{let ta=f("label","",Je),oa=f("input");return oa.type="time",oa.value=Ie[Le],oa.oninput=oa.onchange=()=>{Ie[Le]=oa.value,ea()},ta.append(oa),ta};Ce.append(Fe("Empieza","de"),Fe(
"Termina","a"));let ca=Je=>{let[Le,ta]=String(Je||"").split(":").map(Number);return isNaN(Le)||isNaN(ta)?null:Le*100+ta},Ge=()=>({start_time:ca(Ie.de),end_time:ca(Ie.a),start_date:null,end_date:null,days:Ie.d.length===7?
[]:Ie.d.slice().sort()}),be=f("p","cb-frase"),Xe=f("div","cb-dos"),ba=A("Guardar",()=>{let Je=Ge();Ae(d,x.concat([Je]),"Listo: suena "+F(Je)+".").then(Le=>{Le&&(Ie=null,z())})},"cb-fuerte"),ea=()=>{let Je=Ge(),Le=Ie.d.length?
Je.start_time==null||Je.end_time==null?"Elige las dos horas.":Je.start_time===Je.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";u(be,Le||"Suena "+F(Je)+(Je.end_time<Je.start_time?" del día sig\
uiente":"")+". En esas horas entra en lugar de la mezcla de siempre."),be.dataset.tono=Le?"ojo":"",ba.disabled=y||!!Le};return Xe.append(A("Cancelar",()=>{Ie=null,z()}),ba),U.append(ee,Ce,be,Xe),ea(),U}function ye(d,x,U){
E(d,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",l],["Guardar",()=>{let Ce=a("nuevo").value.trim();Ce&&(l(),U(Ce))},"fuerte"]]);let ee=a("nuevo");ee.value=x,ee.focus(
{preventScroll:!0})}let De=d=>ye("Cambiar el nombre",d.name,x=>Re(async()=>(await c("playlist/"+d.id,{method:"PUT",json:{name:x}}),e.hizo("lista","La lista «"+d.name+"» ahora se llama «"+x+"»",{lista:x}),"Ahora se ll\
ama «"+x+"»."))),qe=()=>ye("Crear una lista","",d=>Re(async()=>{let x=await c("playlists",{method:"POST",json:{name:d,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,
include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+d+"»",{lista:d}),await ke(!0);let U=j.find(ee=>x&&ee.id===x.id)||j.filter(ee=>ee.name===d).pop();return U&&
se(U.id),"«"+d+"» está creada y apagada. Agrégale canciones y enciéndela."})),ua=d=>{E("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, bo\
rrarla",()=>{l(),Re(async()=>(await c("playlist/"+d.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+d.name+"»",{lista:d.name}),I=null,oe(),"La lista «"+d.name+"» se borró."))}],["No borrarla",l,"fuerte"]]),
a("hoja-c").firstChild.textContent="Se borra «"+d.name+"»"+(Number(d.num_songs)?", con "+lt(Number(d.num_songs)):"")+" y sus horas."},ia=!1,la=0,o="",O=0,ie=new Set,p=80;function q(d,x){let U=a("eb-dice");u(U,d),U.dataset.
tono=x?"mal":"bien"}function N(d){ia=!0,la=d?d.id:0,o="",O=0,ie.clear(),p=80,a("eb-q").value="",u(a("eb-t"),d?"Agregar a «"+d.name+"»":"Poner otra"),q(""),a("eb").hidden=!1,L(!0),S.abrir(J),v(),a("eb-l").scrollTop=0,(e.
movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),me(!d).then(v,x=>{x.cerrada?(J(),e.entrar()):q("No se pudieron traer las canciones. Revisa el internet.",!0)})}function J(){a("eb").hidden||(a("eb").hidden=!0,ia=!1,n(),
L(!1),S.cerrar(J))}function r(d,...x){let U=f("li"),ee=f("button","cb-redondo cb-oir"),Ce=Q&&Q.id===d.id,Fe=f("span","cb-emi-c");return ee.innerHTML=Ce?i.pausa:i.play,Ce&&ee.classList.add("on"),ee.setAttribute("aria-labe\
l",(Ce?"Parar «":"Oír solo tú «")+d.t+"»"),ee.onclick=()=>b(d),Fe.append(f("b","",d.t),f("small","",[d.a,jt(d.s)].filter(Boolean).join(" · "))),U.append(ee,Fe,...x),U}function v(){if(!ia)return;let d=a("eb-l"),x=a(
"eb-g"),U=d.scrollTop;if(x.textContent=d.textContent="",!I){d.append(f("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ee=j.find(be=>be.id===la),Ce=be=>I.filter(Xe=>Xe.l.includes(be)).length;[["","To\
das",I.length]].concat(fe().filter(be=>be.id!==la).map(be=>[be.id,be.name,Ce(be.id)]).filter(be=>be[2])).forEach(([be,Xe,ba])=>{let ea=A(Xe+" "+ba,()=>{o=be,p=80,d.scrollTop=0,v()},"");ea.setAttribute("aria-pressed",String(
o===be)),x.append(ea)});let Fe=Di(a("eb-q").value).split(/\s+/).filter(Boolean),ca=I.filter(be=>(!o||be.l.includes(o))&&Fe.every(Xe=>be.q.includes(Xe)));if(ca.slice(0,p).forEach(be=>{if(ee){let Le=be.l.includes(ee.id),ta=ie.
has(be.id),oa=f("button","cb-redondo cb-emi-mar");oa.innerHTML=Le||ta?i.bien:i.mas,oa.disabled=Le,oa.setAttribute("aria-pressed",String(Le||ta)),oa.setAttribute("aria-label",Le?"Ya está en la lista":(ta?"Quitar":"Agrega\
r")+" «"+be.t+"»"),oa.onclick=()=>{ta?ie.delete(be.id):ie.add(be.id),v()},d.append(r(be,oa));return}let Xe=O===be.id,ba=r(be),ea=ba.children[1],Je=A("",()=>{O=Xe?0:be.id,v()},"cb-emi-c");if(Je.append(...ea.childNodes),
Je.setAttribute("aria-expanded",String(Xe)),ea.replaceWith(Je),d.append(ba),Xe){let Le=f("div","cb-emi-o"),ta=A("Que siga",()=>re(be),"cb-fuerte"),oa=A("Ponerla ya",()=>Ue(be));ta.disabled=oa.disabled=y,Le.append(ta),Me()||
Le.append(oa),ba.append(Le),ba.dataset.abre="true"}}),ca.length>p){let be=f("li");be.append(A("Ver más",()=>{p+=100,v()})),d.append(be)}ca.length||d.append(f("li","cb-vacio","No hay ninguna con ese nombre.")),d.scrollTop=
U;let Ge=ie.size;u(a("eb-ok"),ee&&Ge?"Agregar "+Ge:"Listo"),ee?q(Ge?"":"Toca el + de las que quieras."):a("eb-dice").textContent||q("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{p=80,a("eb-l").scrollTop=0,
v()},a("eb-x").onclick=J,a("eb-ok").onclick=()=>{let d=j.find(U=>U.id===la),x=[...ie].map(U=>I.find(ee=>ee.id===U)).filter(Boolean);J(),d&&x.length&&Re(async()=>(await s(d,x,!0),e.hizo("lista","Agregó "+lt(x.length)+" a\
 la lista «"+d.name+"»",{lista:d.name,n:x.length}),x.length===1?"«"+x[0].t+"» ya está en la lista.":"Se agregaron "+lt(x.length)+"."))};let Q=null;function n(){let d=Q;if(d){Q=null,d.a.pause();try{d.g.disconnect()}catch{}
d.a.removeAttribute("src"),v(),z()}}function b(d){let x=Q&&Q.id===d.id;if(n(),x)return;let U=e.motor(),ee=new Audio,Ce=U.createGain();U.createMediaElementSource(ee).connect(Ce),Ce.connect(e.casa()),ee.src="/api/station/"+
e.CFG.shortcode+"/file/"+d.id+"/play",ee.onended=ee.onerror=()=>{Q&&Q.a===ee&&n()},Q={id:d.id,a:ee,g:Ce},ee.play().catch(()=>{}),v(),z()}let M=0;function D(d,x){let U=new Map;return d&&x.filter(ee=>ee.l.includes(d.id)).forEach(
ee=>{let Ce=ee.path.split("/").slice(0,-1).join("/");Ce&&U.set(Ce,(U.get(Ce)||0)+1)}),[...U].sort((ee,Ce)=>Ce[1]-ee[1]).map(ee=>ee[0])[0]||$r}function B(d){M=d||0,a("emi-file").value="",a("emi-file").click()}let W=()=>{let d=fe().
filter(ee=>!ee.is_jingle);E("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",l],["Elegir las canciones",()=>{let ee=Number(a("aq\
ui").value)||0;l(),B(ee)},"fuerte"]]);let x=a("aqui");d.forEach(ee=>{let Ce=f("option","",ee.name);Ce.value=ee.id,x.append(Ce)});let U=f("option","","Ninguna por ahora");U.value=0,x.append(U)};a("emi-file").onchange=()=>{
let d=[...a("emi-file").files],x=d.filter(ee=>(/^audio\//.test(ee.type)||Wr.test(ee.name))&&ee.size<314572800),U=j.find(ee=>ee.id===M);if(d.length){if(!x.length){K("Eso no es música que la radio pueda tocar. Prueba con u\
n MP3.",!0);return}Re(async()=>{let ee=D(U,await me()),Ce=Object.assign([],{nombres:new Set}),Fe=[];for(let[Ge,be]of x.entries()){let Xe=x.length>1?" ("+(Ge+1)+" de "+x.length+")":"",ba=be.name.lastIndexOf("."),ea=be.name.
slice(0,ba).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",Je=be.name.slice(ba).toLowerCase(),Le="Subiendo «"+ea.slice(0,60)+"»"+Xe,ta=Ht(ea)+Je;for(let oa=2;I.some(ka=>ka.path===ee+"/"+ta)||
Ce.nombres.has(ta);oa++)ta=Ht(ea)+"-"+oa+Je;Ce.nombres.add(ta),K(Le+"…");try{await e.enviar(be,ee,ta,(Sa,g)=>K(g||Le+"… "+Math.round(Sa*100)+" %"));let oa=null;for(let Sa=0;Sa<6&&!oa;Sa++)Sa&&await Zn(700*Sa),oa=await e.
buscar(ee,ta);if(!oa)throw new Error("no aparece");let ka=String(oa.media.title||""),va=ea.split(/\s+[-–]\s+/);(!ka||Ht(ka)===ta.slice(0,-Je.length))&&await c("file/"+oa.media.id,{method:"PUT",json:va.length>1?{title:va.
slice(1).join(" - "),artist:va[0]}:{title:ea}}).catch(()=>{}),Ce.push(oa.media.id)}catch(oa){if(oa.cerrada)throw oa;Fe.push(be.name)}}if(!Ce.length)throw Ne("No se pudo subir. Revisa el internet e intenta otra vez.");let ca=(await me(
!0)).filter(Ge=>Ce.includes(Ge.id));return U&&await s(U,ca,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+lt(Ce.length)+(U?" a la lista «"+U.name+"»":""),{n:Ce.length,lista:U?U.name:""}),(Ce.length===1?"«"+(ca[0]?ca[0].
t:"La canción")+"» ya está en la radio":"Ya están en la radio "+lt(Ce.length))+(U?", en «"+U.name+"».":".")+(Fe.length?" No se pudo con "+lt(Fe.length)+".":"")})}};function _(){if(e.yo().fase!=="lista"){E("Estás al\
 aire","<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",l,"fuerte"]]);return}let d=Me();E("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 2\
0 segundos y vuelve sola con su programación.</p>"+(d?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",l],["Sí, reiniciarla",()=>{l(),Re(async()=>{He("Reiniciando\
 la radio…"),await c("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Zn(4e3);for(let x=0;x<12;x++){let U=await c("status").catch(()=>null);if(U&&U.backendRunning&&U.frontendRunning)return"La ra\
dio ya volvió. Dale unos segundos y debe sonar.";await Zn(2500)}throw Ne("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let V=()=>!a("el").hidden||!a("eb").hidden,ce=d=>{let x=Va(e.zona(),
new Date(d*1e3));return Ft(Math.floor(x.m/60),x.m%60)};function Te(){let d=ze(),x=Me(),U=Date.now()/1e3;u(a("emi-t"),x==="yo"?"Tú, en vivo":d?d.t:"Mirando qué suena…"),u(a("emi-a"),x==="yo"?"La programación espera a \
que termines":d?[d.a,x?"en vivo":d.de?"de «"+d.de+"»":""].filter(Boolean).join(" · "):"");let ee=d&&!x?d.s:0,Ce=ee?Math.max(0,Math.min(ee,U-d.en)):0,Fe=a("emi-pr");Fe.parentNode.hidden=!ee,Fe.style.transform=`scaleX(${ee?
Ce/ee:0})`,u(a("emi-r1"),ee?jt(Ce):""),u(a("emi-r2"),ee?jt(ee):""),a("emi-r1").parentNode.hidden=!ee;let ca=a("emi-vivo");ca.hidden=!x,x&&u(ca,x==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu p\
rograma, usa «Música».":"Está transmitiendo "+x+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!x;let Ge=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Ge,u(a("emi-n"),
Ge===1?"1 oyente":Ge+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=y||m!=="lista"}function de(){let d=a("emi-dice"),x=a("p-radio");if(x.dataset.e=m==="cargando"&&j.length?"lista":m,d.textContent="",m==="cerra\
da"){d.append(f("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let U=f("a","cb-fuerte","Entrar al panel");U.href="/login",U.target="_blank",U.rel="noopener",d.append(
U,A("Ya entré",()=>{m="nada",ke(!0)}))}else if(m==="error")d.append(f("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),A("Intentar otra vez",()=>{m="nada",ke(!0)}));else if(m==="cargando"&&!j.length)
d.append(f("p","cb-aviso","Mirando cómo está la radio…"));else if(le){let U=f("p","cb-aviso",le.t);U.dataset.tono=le.mal?"mal":"bien",d.append(U)}else if(ve){let U=f("p","cb-aviso","La radio está apagada: no suena.");
U.dataset.tono="mal",d.append(U,A("Encenderla",_,"cb-fuerte"))}Te(),(m==="lista"||j.length)&&(Pe(),he(),Ze()),z(),v()}function Pe(){let d=a("emi-cola");if(d.textContent="",!Z.length){d.append(f("li","cb-vacio","La radio \
está eligiendo lo que sigue."));return}let x=Me();Z.forEach(U=>{let ee=f("li"),Ce=f("span","cb-emi-c");if(Ce.append(f("b","",U.t),f("small","",[U.a,U.de?"«"+U.de+"»":U.pedida?"la pidió un oyente":"la pusiste tú"].filter(
Boolean).join(" · "))),ee.append(f("time","",U.va?"Enseguida":U.en&&!x?ce(U.en):"Después"),Ce),!U.va&&U.id){let Fe=f("button","cb-redondo");Fe.innerHTML=i.quitar,Fe.disabled=y,Fe.setAttribute("aria-label","Quitar «"+U.
t+"»"),Fe.onclick=()=>G(U),ee.append(Fe)}d.append(ee)})}function he(){let d=Va(e.zona()),x=a("emi-dias"),U=a("emi-prog");if(x.dataset.de!==d.d+ue){x.dataset.de=d.d+ue,x.textContent="";for(let be=0;be<7;be++){let Xe=at(d.
d,be),ba=A(be===0?"Hoy":be===1?"Mañana":Ka[ht(Xe)-1].replace(/^./,ea=>ea.toUpperCase()),()=>{ue=be,he()},"");ba.setAttribute("aria-pressed",String(be===ue)),x.append(ba)}}let ee=yt(d.d)+ue,Ce=[];j.filter(be=>be.is_enabled&&
!be.is_jingle&&Number(be.num_songs)).forEach(be=>(be.schedule_items||[]).forEach(Xe=>{let ba=gt(Xe.start_time),ea=gt(Xe.end_time);qt(Xe,ee)&&Ce.push({l:be,p:ba,q:ea,x:Xe}),ea<ba&&ea>0&&qt(Xe,ee-1)&&Ce.push({l:be,p:0,q:ea,
x:Xe,sigue:!0})})),Ce.sort((be,Xe)=>be.p-Xe.p||be.q-Xe.q),U.textContent="",Ce.forEach(({l:be,p:Xe,q:ba,x:ea,sigue:Je})=>{let Le=te(be),ta=ue===0&&d.m>=Xe&&(d.m<ba||ba<Xe),oa=A("",()=>Le?e.misProgramas():se(be.id),"cb-emi\
-p"),ka=f("span","cb-emi-c");ka.append(f("b","",be.name),f("small","",(Le?"Tu programa":Je?"Sigue desde anoche, hasta las "+ut(on(ba)):"Hasta las "+ut(ea.end_time))+(ta?" · ahora":""))),oa.append(f("time","",Je?"12:00 a\
. m.":ut(ea.start_time)),ka),oa.insertAdjacentHTML("beforeend",pn.ve);let va=f("li");ta&&(va.dataset.ya="true"),ue===0&&!ta&&ba>Xe&&d.m>=ba&&(va.dataset.paso="true"),va.append(oa),U.append(va)}),Ce.length||U.append(f("li",
"cb-vacio","Ese día no hay nada a una hora fija."));let Fe=fe().filter(be=>be.is_enabled&&Number(be.num_songs)&&!(be.schedule_items||[]).length),ca=Fe.filter(be=>be.type==="default"&&!be.is_jingle).map(be=>"«"+be.name+
"»"),Ge=Fe.filter(be=>be.type!=="default"||be.is_jingle).map(be=>"«"+be.name+"» "+we(be));u(a("emi-resto"),(ca.length?(Ce.length?"El resto del día se mezclan ":"Todo el día se mezclan ")+Ja(ca)+".":"No hay ninguna l\
ista para el resto del día: la radio puede quedarse en silencio.")+(Ge.length?" También suenan "+Ja(Ge)+".":""))}function Ze(){let d=a("emi-l");d.textContent="",fe().sort((x,U)=>Number(U.is_enabled)-Number(x.is_enabled)||
x.name.localeCompare(U.name,"es")).forEach(x=>{let U=f("li"),ee=A("",()=>se(x.id),"cb-emi-n"),Ce=we(x);ee.append(f("b","",x.name),f("small","",[lt(Number(x.num_songs)||0),x.total_length?bt(x.total_length):"",x.is_enabled?
Ce:"apagada"].filter(Boolean).join(" · "))),U.dataset.si=String(!!x.is_enabled),U.append(ee,xe(x)),d.append(U)})}a("emi-salta").onclick=Ee,a("emi-pon").onclick=()=>N(),a("emi-nueva").onclick=qe,a("emi-sube").onclick=W,a(
"emi-reinicia").onclick=_,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=oe,["el","eb"].forEach(d=>a(d).addEventListener("click",x=>{x.target===a(d)&&(d==="el"?oe:J)()})),setInterval(()=>{document.
hidden||!e.seVe()||(Te(),Date.now()-ae>12e3&&m==="lista"&&!y&&!V()&&(ae=Date.now(),ke(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&m==="cerrada"&&e.seVe()&&(m="nada",ke(!0))});
let ra=d=>Math.floor(Date.parse(d)/1e3)||null,da=d=>new Date(d*1e3).toISOString();async function Ra(d,x){if(d==="historial")return Ha(await c("history?start="+encodeURIComponent(da(Number(x.desde)||0))+"&end="+encodeURIComponent(
da(Number(x.hasta)||Date.now()/1e3)))).map(U=>Object.assign(w(U.song),{cuando:U.played_at,dura:U.duration||0,lista:U.playlist||"",locutor:U.streamer||"",antes:U.listeners_start||0,despues:U.listeners_end||0}));if(d==="tr\
ansmisiones"){let[U,ee]=await Promise.all([c("streamers/broadcasts?per_page=300"),c("files?searchPhrase=10_Programas").catch(()=>[])]),Ce=new Map(Ha(ee).map(Fe=>[String(Fe.path).split("/").pop(),Fe]));return Ha(U).map(Fe=>{
let ca=ra(Fe.timestampStart),Ge=Fe.recording&&Ce.get(Fe.recording.path.split("/").pop()),be=Ge&&!/^stream[\s_]+\d/i.test(Ge.title||"")?w(Ge):null;return{id:Fe.id,desde:ca,hasta:Fe.timestampEnd?ra(Fe.timestampEnd):null,t:be?
be.t:"",a:be?be.a:"",s:Fe.streamer&&Fe.streamer.display_name||"",archivo:Ge?Ge.id:null,programa:null}})}if(d==="oir"&&Number(x.archivo))return e.oirPrograma(Number(x.archivo));throw Object.assign(new Error("no"),{motivo:"\
no"})}return{abrir:()=>{ue=0,m!=="lista"||Date.now()-ae>4e3?ke(!0):de()},trae:Ra,abierta:V,tecla:d=>d.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(oe(),!0):(J(),!0),_:()=>({e:m,cola:Z,listas:j.map(d=>({id:d.id,n:d.
name,si:d.is_enabled,h:(d.schedule_items||[]).length,c:d.num_songs,o:d.backend_options})),todas:I?I.length:0,aviso:le,ocupado:y,una:Se})}}var Dt="audio/webm;codecs=opus",Oi=[1e3,2e3,4e3,8e3,15e3],Yr=600*1e3,Ni=1600,Xr=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),i=Math.floor(e/60)%60,E=e%60;return(a?a+":":"")+String(i).padStart(2,"0")+":"+String(E).padStart(2,"0")},Zr=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",Kr=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${oi(pa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Mi(pa)}${Vo(pa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>${ki(
pa)}${ho(pa)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${xn}${Ci}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${ii(pa)}${Mo(pa)}
        <div class="cb-mando">${Dn}${ri}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${ko(pa)}
${$o()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${pa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Co(pa)}
${No(pa)}
${Go()}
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
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
    <div class="cb-espacio">${_i(pa)}
${Qo()}
    </div>
  </div>
${jo(pa)}${vo(pa)}${si(pa)}${ji(pa)}${Pi(pa)}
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
</dd></dl>`]});function Bi({CFG:e,letras:a,donde:i,limpiarTitulo:E,movil:l}){let L=document.getElementById("webdj-original");L&&(L.hidden=!0);let S=document.getElementById("footer");S&&(S.hidden=!0);let c=document.createElement(
"div");c.innerHTML=Kr(a,e).trim(),i.insertAdjacentElement("afterbegin",c.firstChild);let h=document.getElementById("cb"),u=t=>document.getElementById("cb-"+t),f={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{f=Object.assign(f,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in f&&(l?f.microfono=f.mic:f.mic&&f.vol>130&&(f.vol=100),delete f.mic);let A=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(f))}catch{}},m="lista",Z=!1,j=!1,I=!1,ve=0,ue=0,le=null,$=null,ae=null,y=!1,w=0,C=0,te=0,fe=0,ke=0,me=!1,K=null,Re=null,Ne=!1,He=null,Ye=null,Me=null,ze=null,Ke=!1,re=-99,Ue="",Ee=null,G,ne,F,we,
_e,xe,Se,Ie,na,ha,Y,ge,se,oe=null,Ae=null,s=!1,z=!1,H,T=f.microfono||"",ye=0,De=0,qe=!1,ua=!1,ia="",la=0,o=new Set,O=new Float32Array(1024);function ie(){if(!Ee){Ee=new(window.AudioContext||window.webkitAudioContext);let t=sa=>{
let ma=Ee.createGain();return ma.gain.value=sa,ma},k=()=>{let sa=Ee.createDynamicsCompressor();return sa.threshold.value=-3,sa.knee.value=0,sa.ratio.value=20,sa.attack.value=.002,sa.release.value=.2,sa};G=t(1),ne=t(1),F=
t(0),we=k(),_e=Ee.createMediaStreamDestination();try{_e.channelCount=2}catch{}G.connect(ne),ne.connect(we),we.connect(_e),xe=t(f.vol/100),ha=t(1),Se=Ee.createBiquadFilter(),Se.type="highpass",Se.frequency.value=80,Ie=Ee.
createDynamicsCompressor(),Ie.threshold.value=-26,Ie.knee.value=14,Ie.ratio.value=3,Ie.attack.value=.005,Ie.release.value=.25,Y=Ee.createAnalyser(),Y.fftSize=1024,se=Ee.createAnalyser(),se.fftSize=256,se.smoothingTimeConstant=
.72,xe.connect(Y),xe.connect(se);let P=ya.conectar({ctx:Ee,G:t,maestro:G});na=P.entra,P.sale.connect(ha),ha.connect(G);let pe=$=qa.conectar({ctx:Ee,voz:P.oreja,G:t,limitador:k});P.sonidos.connect(pe),P.oreja.connect(F);let Ve=t(
1);Ve.connect(pe),ze={ctx:Ee,bus:ne,casa:pe,maestro:G,intimo:F,musica:Ve,G:t,limitador:k},p(),ge=Ee.createAnalyser(),ge.fftSize=512,we.connect(ge),wa.conectar({ctx:Ee,maestro:G,casa:Ve,G:t});let $e=Ee.createConstantSource();
$e.offset.value=0,$e.connect(G),$e.start(),setTimeout(ya.son.preparar,l?600:1500)}return Ee.state!=="running"&&Ee.resume().catch(()=>{}),Ee}function p(){if(Ee){try{xe.disconnect(Se)}catch{}try{xe.disconnect(na)}catch{}Se.
disconnect(),Ie.disconnect(),f.modo==="mesa"?xe.connect(na):(xe.connect(Se),Se.connect(Ie),Ie.connect(na))}}let q=()=>(f.modo!=="mesa"||Aa.dentro().length>0)&&!qa.sinEco(),N=(t,k,P=.02)=>{Ee&&t.gain.setTargetAtTime(k,Ee.
currentTime,P)};async function J(t){if(s)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;
s=!0,ie(),ja(),!qe&&!t&&xa("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let k=setTimeout(()=>{s=!1,ja(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, \
ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),P=f.modo!=="mesa",pe={echoCancellation:q(),noiseSuppression:P,autoGainControl:P,channelCount:{ideal:P?1:2}};await M();let Ve=D();Ve?pe.deviceId={exact:Ve.
id}:T&&(pe.deviceId={exact:T});try{let $e;try{$e=await navigator.mediaDevices.getUserMedia({audio:pe})}catch(La){if(!pe.deviceId||!/NotFound|Overconstrained/.test(La.name))throw La;T="",delete pe.deviceId,$e=await navigator.
mediaDevices.getUserMedia({audio:pe})}!l&&!pe.deviceId&&(await M(),Ve=D(),Ve&&Q($e.getAudioTracks()[0].label)!==Ve.n&&($e.getTracks().forEach(La=>La.stop()),$e=await navigator.mediaDevices.getUserMedia({audio:Object.assign(
pe,{deviceId:{exact:Ve.id}})})));let sa=W();return r(),oe=$e,Ae=Ee.createMediaStreamSource($e),Ae.connect(xe),H=Ee.createAnalyser(),H.fftSize=1024,Ae.connect(H),ye=Date.now(),De=0,$e.getAudioTracks()[0].addEventListener(
"ended",()=>{oe===$e&&(r(),qa.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),ja(),m==="graba"&&!y&&Ca.corte(),m!=="lista"&&v())}),Pe=Date.now(),de=-99,sa!==W()&&(z=!1),await B(),!0}catch($e){
let sa=$e&&$e.name;return xa(sa==="NotAllowedError"||sa==="SecurityError"?l?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está\
 bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":sa==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":sa==="NotReadableError"?"O\
tro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(k),s=!1,ja()}}function r(){if(Ae){try{Ae.disconnect()}catch{}
Ae=null}if(oe){let t=oe;oe=null,t.getTracks().forEach(k=>k.stop())}}function v(){setTimeout(()=>{!oe&&m!=="lista"&&J().then(t=>{t||v()})},2500)}let Q=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),n=[],b=0;async function M(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}qa.leer(t),t=t.filter(P=>P.kind==="audioinput"&&P.label);let k=t.
find(P=>P.deviceId==="default");n=t.filter(P=>P.deviceId&&!/^(default|communications)$/.test(P.deviceId)).map(P=>({id:P.deviceId,n:Q(P.label),raro:Xr.test(P.label),equipo:!!k&&k.label.endsWith(P.label)})),n.sort((P,pe)=>P.
raro-pe.raro||pe.equipo-P.equipo)}let D=()=>n.find(t=>t.id===T)||(l?null:n[0])||null;async function B(){if(await M(),!n.length)return;let t=u("cual");t.textContent="";let k=(pe,Ve)=>{let $e=document.createElement("option");
$e.value=pe,$e.textContent=Ve,t.appendChild($e)};l&&k("","El de este equipo"),n.forEach(pe=>k(pe.id,pe.n+(pe.equipo?" (el de este equipo)":pe.raro?" · programa, no micrófono":"")));let P=oe&&!l&&n.find(pe=>pe.n===W());
t.value=(P||D()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{qa.antes(),clearTimeout(b),b=setTimeout(async()=>{await M(),await B(),
qa.cambio()},250)});let W=()=>oe?Q(oe.getAudioTracks()[0].label):"",_=!1,V=(t,k)=>{ia=t,_=!!k,la=Date.now()+7e3,xa(t,"ojo")};async function ce(){if(qe||l||m!=="lista")return;qe=!0;let t=W(),k=T;o.add(t),xa(`«${t}» no da\
 sonido. Pruebo otro micrófono…`,"ojo");let P=new Set([t]);for(let{id:pe,n:Ve}of n.slice())if(!(P.has(Ve)||!oe||m!=="lista")&&(P.add(Ve),T=pe,!!await J())){for(let $e=0;$e<14&&!De;$e++)await new Promise(sa=>setTimeout(
sa,100));if(De){qe=!1,V(`«${t}» no da sonido, así que puse «${Ve}». Habla para probarlo.`),qa.abierto();return}o.add(Ve)}oe&&m==="lista"&&(T=k,await J()),qe=!1,ua=!0}let Te=0,de=-99,Pe=0,he=0,Ze=0,ra=0,da=0,Ra=()=>{
Y.getFloatTimeDomainData(O);let t=0,k=0;for(let P of O){t+=P*P;let pe=Math.abs(P);pe>k&&(k=pe)}return k>.985&&(he=Date.now()),10*Math.log10(t/O.length+1e-10)};function d(t){if(oe){H.getFloatTimeDomainData(O);for(let k of O)
if(k>1e-5||k<-1e-5){!De&&f.microfono!==T&&(f.microfono=T,A()),De=t;return}}}setInterval(()=>{if(!Ee)return;let t=Date.now();m!=="lista"&&Ee.state!=="running"&&t-Te>1200&&(Te=t,qa.revisar(),Ee.resume().catch(()=>{}),xa("E\
l sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let k=m==="graba",P=k&&Ca.enPausa(),pe=Ke=Aa.medir(),Ve=Aa.privado(),$e=m==="lista"?"":Aa.nombres(),sa=[m,y,!!oe,P].join();if(sa!==Ue&&(Ue=sa,Aa.cambio()),pe&&
!ae&&ot.habla(),!oe){re=-99,wa.nivelar(pe),ya.son.nivelar(pe),it.voz(!1),h.style.setProperty("--n",0),k&&!s&&xa(P?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","\
ojo");return}let ma=re=Ra();d(t);let La=t-Math.max(De,ye);k&&l&&!y&&!P&&!s&&De&&La>2e3&&Ca.corte(),!De&&La>1500&&!ua&&!qe&&!l&&m==="lista"&&ce(),de=Math.max(de-1.1,ma),ma>-52&&(Pe=t),ma>-38&&(Ze=t,z=!0);let Pa=!y&&t-Ze<900;
Pa&&!ae&&ot.habla(),wa.nivelar(Pa||pe),ya.son.nivelar(Pa||pe),it.voz(!y&&ma>-38),qa.vigilar(t),h.style.setProperty("--n",Math.max(0,Math.min(1,(ma+58)/46)).toFixed(2));let Ba=String(y&&m!=="lista"&&t-Ze<700);h.dataset.habla!==
Ba&&(h.dataset.habla=Ba);let Za=y&&m==="aire"&&Ge<.01&&!wa.cancion()&&!wa.separador()&&!ya.son.suenan();Za||(da=t),!(Je||s||qe||t-ra<700)&&(ra=t,P?xa("En pausa: no se está grabando nada.","ojo"):y?xa(t<la&&_?ia:Ve?k?"Ha\
blan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":$e?"Tu micrófono está cerrado. Se oye a "+$e+(wa.cancion()?" y la música.":"."):wa.cancion()?"Micrófono cerrado: solo se \
oye la música.":ya.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":Za?"Micrófono cerrado y sin música: la radio está en silencio.":k?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes n\
o te escuchan.",t-da>4e3&&!$e&&!Ve?"mal":"ojo"):La>2500&&!(l&&De)?xa(De?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tien\
e un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<la&&(_||!z)?xa(ia,"ojo"):t-Pe>3500?xa(m==="lista"?"Habla para probarlo: todavía no te oigo. Si ya est\
ás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-he<1800?xa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):de<-34?xa("Se oye bajito. \
Acércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?xa("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):xa(m==="aire"?"Te están oyendo bien.":k?"Se está grabando bien.":Ca.para()===
"grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let x=u("fuego"),U=x.getContext("2d"),ee=new Uint8Array(128),Ce=window.matchMedia&&matchMedia("(prefers\
-reduced-motion: reduce)").matches,Fe=0,ca=0,Ge=0,be=u("nivel"),Xe=new Float32Array(72);function ba(){let t=x.clientWidth||260,k=Math.min(window.devicePixelRatio||1,2);Fe=t,x.width=x.height=Math.round(t*k),U.setTransform(
k,0,0,k,0,0)}function ea(t){if(requestAnimationFrame(ea),document.hidden||t-ca<32)return;ca=t,(!Fe||x.clientWidth!==Fe)&&ba();let k=Fe/2,P=Fe*.315,pe=!!(Ee&&oe),Ve=m==="aire";pe&&se.getByteFrequencyData(ee),U.clearRect(0,
0,Fe,Fe),U.lineCap="round";for(let $e=0;$e<72;$e++){let sa=Math.abs(($e+36)%72-36)/36,ma=pe?Math.pow(ee[2+Math.floor(sa*58)]/255,1.5):0,La=Ce?.05:.05+.035*Math.sin(t/700+$e*.7);Xe[$e]+=(Math.max(ma,La)-Xe[$e])*.38;let Pa=$e/
72*Math.PI*2+Math.PI/2,Ba=3+Xe[$e]*Fe*.15,Za=Math.cos(Pa),rt=Math.sin(Pa);U.strokeStyle=y?"rgba(180,160,200,.35)":`hsla(${8+Xe[$e]*42},100%,${46+Xe[$e]*24}%,${pe?.95:.4})`,U.lineWidth=Fe*.0135,U.beginPath(),U.moveTo(k+Za*
P,k+rt*P),U.lineTo(k+Za*(P+Ba),k+rt*(P+Ba)),U.stroke()}if(Ee){ge.getFloatTimeDomainData(O);let $e=0;for(let sa=0;sa<512;sa++){let ma=Math.abs(O[sa]);ma>$e&&($e=ma)}Ge=Math.max($e,Ge*.9),be.style.transform=`scaleX(${Math.
min(1,Math.pow(Ge,.6)).toFixed(3)})`}if(Ve||m==="graba"&&!Ca.enPausa()){let $e=.5+.5*Math.sin(t/420);U.strokeStyle=`rgba(${Ve?"255,70,20":"251,238,214"},${.25+$e*.35})`,U.lineWidth=2,U.beginPath(),U.arc(k,k,P-5,0,7),U.stroke()}}
requestAnimationFrame(ea);let Je=null,Le=null,ta=t=>h.querySelectorAll("[data-grabarme]").forEach(k=>za(k,t));function oa(){if(Je||m!=="lista")return;if(Le){Le.pause(),Le=null,ja();return}if(!oe||!window.MediaRecorder)return;
let t=MediaRecorder.isTypeSupported(Dt)?Dt:"",k=new MediaRecorder(_e.stream,t?{mimeType:t}:{}),P=[];Je=k;let pe=6,Ve=()=>{ta(pe?"Habla ahora… "+pe:"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bien"),pe-- >
0?setTimeout(Ve,1e3):k.stop()};k.ondataavailable=$e=>{$e.data.size&&P.push($e.data)},k.onstop=()=>{Je=null;let $e=URL.createObjectURL(new Blob(P,{type:k.mimeType})),sa=new Audio($e);Le=sa,qa.por(sa),sa.onended=sa.onpause=
()=>{URL.revokeObjectURL($e),Le===sa&&(Le=null),ja()},sa.play().catch(()=>{Le=null,ja()}),ja()},k.start(),Ve()}let ka=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",va=(t,k)=>JSON.
stringify({type:"hello",data:{mime:Dt,user:t.u,password:t.p,audio:{channels:2,bitrate:k}}});function Sa(t,k){let P=String(t&&t.reason||"");return/auth/i.test(P)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la d\
e locutor no es la del panel."}:/hello/i.test(P)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(P)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:
navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:k?"La emisora cortó la conexión"+(P?" («"+P+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let g=()=>{
let t=u("usuario").value.trim(),k=u("clave").value;return t&&k?{u:t,p:k}:null};function R(){let t=g();if(!t)return At("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let k=u("comprobar");return k.disabled=
!0,k.textContent="Comprobando…",At(""),new Promise(P=>{let pe=!1,Ve=!1,$e=0,sa=(La,Pa,Ba)=>{Ve||(Ve=!0,clearTimeout($e),k.disabled=!1,k.textContent="Comprobar la clave",Ne=La,At(Pa,Ba),La&&X(t),ja(),P(La))},ma;try{ma=new WebSocket(
ka(),"webcast")}catch{sa(!1,"No se pudo llegar a la emisora.","mal");return}$e=setTimeout(()=>{try{ma.close()}catch{}sa(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),ma.onopen=()=>{pe=!0,ma.send(va(t,128)),
setTimeout(()=>{ma.readyState===1&&(sa(!0,"Clave correcta. No salió nada al aire.","bien"),ma.close(1e3))},Ni)},ma.onclose=La=>{let Pa=Sa(La,pe);sa(!1,Pa.t,"mal")}})}function X(t){if(f.usuario=t.u,A(),Ne=!0,window.PasswordCredential&&
navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function je(){if(m==="graba")return Ca.terminar();
if(m==="lista"&&Ca.para()==="grabar")return Ca.empezar();if(m!=="lista")return We();if($a(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Dt))return $a(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone neces\
ita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(ie(),!u("titulo").value.trim())return $a("Ponle nombre a tu programa.","titu\
lo");if(!g())return $a("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");ot.sostener();let t=k=>(ot.soltar(),$a(k));if(!oe){if(!await J())return t("Primero hay que abrir el micrófono.");qa.abierto()}
if(Le&&Le.pause(),He&&He.live&&He.live.is_live&&(await St(),He&&He.live&&He.live.is_live))return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Xa(j),z||y?ga():Oe()}function Qe(){
Xa(!1),j&&oe&&(r(),qa.cerrado())}function Oe(t=ga,k="Salir así"){let P=0,pe=Ve=>()=>{clearInterval(P),Qa(),Ve()};pt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Y\
a hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",pe(()=>$a("Elige otro micrófono y habla para probarlo.","cual"))],[k,pe(t)]]),P=setInterval(()=>{u("hoja").hidden?clearInterval(P):z&&pe(t)()},150)}
let aa=0;function ga(){let t=y?5:3;m="conectando",wa.cerrar(),Ua("mic"),ja(),window.scrollTo(0,0);let k=()=>pt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${t+1}</p><p>${y?"<b>Entras con el micrófono cerrado<\
/b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(y?[["Abrir mi micrófono",()=>{j=!1,Xa(!1),k()}]]:[]).concat([["Todavía no",()=>{clearTimeout(aa),ot.
soltar(),m="lista",Qe(),Qa(),ja()}]]));k();let P=()=>{let pe=u("cuenta");if(pe&&(pe.textContent=t),t-- >0){aa=setTimeout(P,1e3);return}It=u("mic"),Qa(),Re=g(),w=0,C=0,te=0,ke=0,me=!1,Ea()};P()}function Ea(){clearTimeout(
fe),fe=0;let t=Number(f.kbps)||128,k={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};K=k,ja();try{k.ws=new WebSocket(ka(),"webcast")}catch{return Ia(k,null)}let P=setTimeout(()=>{if(!k.abierto){try{k.ws.close()}catch{}Ia(
k,null)}},12e3);k.ws.onopen=()=>{if(clearTimeout(P),k.abierto=!0,K!==k){k.ws.close(1e3);return}k.ws.send(va(Re,t)),k.rec=new MediaRecorder(_e.stream,{mimeType:Dt,audioBitsPerSecond:t*1e3}),k.rec.ondataavailable=pe=>{pe.data.
size&&k.ws.readyState===1&&k.ws.send(pe.data)},k.rec.start(1e3),setTimeout(()=>{K===k&&k.ws.readyState===1&&Da(k)},Ni)},k.ws.onclose=pe=>{clearTimeout(P),Ia(k,pe)}}function Da(t){t.seguro=!0;let k=m==="volviendo";if(m="a\
ire",te=0,w||(w=Date.now()),X(Re),At(""),Et(),!k){Fi(),Rt(),f.emisiones=[{en:Date.now(),t:f.titulo,h:f.habla}].concat(f.emisiones||[]).slice(0,80),A();try{history.pushState({afCabina:1},"")}catch{}}mn(),wa.alDia(),ja(),setTimeout(
St,4e3),ya.son.alistarFondo()}function Ia(t,k){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}if(K!==t||(K=null,Z))return;let P=Sa(k,t.abierto);if(!w||P.clave){fa(!!w?P.t:""),P.clave&&
(Ne=!1,At(P.t,"mal")),$a(P.t,P.clave?"clave":"");return}if(ae&&(ae.cayo=!0),m="volviendo",me=!1,te||(te=Date.now(),C=0),Date.now()-te>Yr&&!ae){fa("Se perdió la conexión y no se pudo volver.");return}fe=setTimeout(Ea,Oi[Math.
min(C++,Oi.length-1)]),ja()}window.addEventListener("online",()=>{m==="volviendo"&&!K&&!Z&&(clearTimeout(fe),Ea())});function Oa(){clearTimeout(fe),fe=0;let t=K;if(K=null,Z=!0,te=0,m="volviendo",me=!1,t){if(t.fin=!0,t.rec&&
t.rec.state!=="inactive")try{t.rec.stop()}catch{}try{t.ws.close(1e3)}catch{}}ja()}function Be(){Z=!1,C=0,Xa(!0),Ea()}function We(){if(m==="conectando"){fa("");return}pt("¿Terminar la transmisión?","<p>La radio sigue so\
la con su programación.</p>",[["Seguir al aire",Qa],["Sí, terminar",()=>{Qa(),N(ne,0,.25),setTimeout(()=>{fa("fin"),N(ne,1)},900)},"fuerte"]])}function fa(t){ct.porque(t==="fin"?"":t),Aa.privado()&&Aa.secreto(!1),clearTimeout(
fe),clearTimeout(aa),fe=0;let k=w?(Date.now()-w)/1e3:0,P=K;if(K=null,Re=null,k&&f.emisiones&&f.emisiones[0]&&(f.emisiones[0].fin=Date.now(),A()),P){if(P.fin=!0,P.rec&&P.rec.state!=="inactive")try{P.rec.stop()}catch{}try{
P.ws.close(1e3)}catch{}}Z=!1,ot.soltar(),m="lista",w=0,k&&(j=!1),Qe(),k&&(wa.callar(),ya.acabo()),Ye&&(Ye.release().catch(()=>{}),Ye=null);let pe=$i();try{history.state&&history.state.afCabina&&history.back()}catch{}ja(),
St(),k&&pe.then(Ve=>{Me=Ve,pt(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su programación.":t}${k>15?" Lo que salió al aire queda guardado en «Mis pr\
ogramas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Ii(k)}</dd>${ke?`<dt>Máximo de oyentes</dt><dd>${ke}</dd>`:""}${Ve?`<dt>Tu copia</dt><dd>${Zr(Ve.peso)}</dd>`:""}</dl>`,(Ve?[["Descargar la copia",()=>{let $e=document.
createElement("a");$e.href=Ve.url,$e.download=Ve.nombre,document.body.appendChild($e),$e.click(),$e.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Qa(),Ga.abrir()}],["Listo",Qa,"fuerte"]]))})}let _a=null,_t="",
Fa=0,Pt=t=>{_t=t.title+"|"+t.artist,Fa=0,K&&K.ws&&K.ws.readyState===1&&K.ws.send(JSON.stringify({type:"metadata",data:t}))};function Et(){let t=u("titulo").value.trim(),k=u("habla").value.trim();f.titulo=t,f.habla=k,A(),
_a={title:t||"En vivo",artist:k||e.station},Pt(_a)}function ft(){if(m!=="aire"||!_a)return;let t=f.anuncia!==!1&&y&&wa.cancion(),k=t?{title:t.t,artist:t.f?e.station:t.a||e.station}:_a;k.title+"|"+k.artist===_t?Fa=0:Fa?Date.
now()-Fa>1400&&Pt(k):Fa=Date.now()}function Rt(){let t=u("titulo").value.trim(),k=u("habla").value.trim();t&&(f.recientes=[{t,h:k}].concat((f.recientes||[]).filter(P=>P.t!==t)).slice(0,5),A(),Jt())}function Jt(){let t=u(
"recientes"),k=(f.recientes||[]).filter(P=>P.t!==u("titulo").value.trim());t.textContent="",t.hidden=!k.length||m!=="lista",k.forEach(P=>{let pe=document.createElement("button");pe.type="button",pe.textContent=P.t,pe.onclick=
()=>{u("titulo").value=P.t,u("habla").value=P.h||"",f.titulo=P.t,f.habla=P.h||"",A(),Jt()},t.appendChild(pe)})}let Yt=null;function Fi(){if(f.copia)try{let t=new MediaRecorder(_e.stream,{mimeType:Dt,audioBitsPerSecond:128e3}),
k=[];t.ondataavailable=P=>{P.data.size&&k.push(P.data)},t.start(5e3),Yt={r:t,partes:k,t:u("titulo").value.trim(),d:new Date}}catch{Yt=null}}function $i(){let t=Yt;return Yt=null,t?(Me&&(URL.revokeObjectURL(Me.url),Me=null),
new Promise(k=>{let P=()=>{let pe=new Blob(t.partes,{type:"audio/webm"}),Ve=t.d,$e=sa=>String(sa).padStart(2,"0");k(pe.size?{url:URL.createObjectURL(pe),peso:pe.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").
trim()+" "+Ve.getFullYear()+"-"+$e(Ve.getMonth()+1)+"-"+$e(Ve.getDate())+" "+$e(Ve.getHours())+"."+$e(Ve.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")P();else{t.r.onstop=P;try{t.r.stop()}catch{P()}}})):Promise.
resolve(null)}let ao=0,to=0;function St(){return clearTimeout(ao),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{He=t,to=Date.now();let k=t.listeners&&t.listeners.
current||0,P=!!(t.live&&t.live.is_live);m==="aire"&&(ke=Math.max(ke,k),P&&(me=!0)),u("oyentes").innerHTML=pa.gente+" "+k+(k===1?" oyente":" oyentes"),u("oyentes").hidden=!1,Xt()}).catch(()=>{He=null,Xt()}).then(()=>{ao=setTimeout(
St,m==="aire"&&!me?4e3:12e3)})}function Xt(){let t=He&&He.now_playing&&He.now_playing.song,k=u("suena");if(m==="graba")k.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(m==="aire")k.textContent=me?
l?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(m==="volviendo")k.textContent=Z?"Suena la pr\
ogramación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")k.textContent="Entrando a la emisora…";else if(!He)k.textContent=navigator.onLine===!1?"Este equipo\
 está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(He.live&&He.live.is_live)k.textContent="Ahora mismo hay alguien al aire: "+(E(t&&t.title)||"programa en vivo");else{let P=Math.round((He.now_playing&&
He.now_playing.remaining||0)-(Date.now()-to)/1e3);za(k,"En la radio suena "+(E(t&&t.title)||"la programación")+(P>0?" · le quedan "+Math.floor(P/60)+":"+String(P%60).padStart(2,"0"):""))}}async function mn(){try{navigator.
wakeLock&&m!=="lista"&&!Ye&&(Ye=await navigator.wakeLock.request("screen"),Ye.addEventListener("release",()=>{Ye=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(m==="graba"&&Ca[document.hidden?"sale":
"vuelve"](),document.hidden){(m==="aire"||m==="volviendo")&&Ee&&(ae={en:Date.now(),reloj:Ee.currentTime,cayo:!1},ot.sale());return}let t=ae;ae=null,mn(),Ee&&Ee.state!=="running"&&Ee.resume().catch(()=>{}),m==="lista"?St():
t&&Qi(t)});let Gi=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function Qi(t){let k=(Date.now()-t.en)/1e3,P=ot.vuelve()||{canciones:[],nada:0},pe=k-(Ee.currentTime-t.reloj),Ve=P.canciones,
$e="la radio siguió con su programación.";if(oe&&!y&&setTimeout(()=>{m!=="lista"&&oe&&!document.hidden&&Date.now()-De>1200&&J(!0)},1300),P.cedida){Nt("Volviste al aire"+(ya.son.fondo()?" con un fondo suave":"")+". Mien\
tras no estabas, "+$e+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){Nt((m==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+$e,!0);return}if(pe>7){Nt("Sigue\
s al aire. Tu teléfono detuvo la Cabina "+Gi(pe)+" y en ese rato "+$e,!0);return}k<3||!l&&!Ve.length&&!P.fondo&&!t.cerro||Nt("Sigues al aire. "+(Ve.length?"Mientras no estabas siguió tu música: «"+Ve[Ve.length-1]+"».":
P.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(y?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",t=>{(m==="aire"||m==="volviendo"||m==="graba"||
Ca.subiendo()||Aa.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener("popstate",()=>{if(!(wa.atras()||no.atras())&&(m==="aire"||m==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}
We()}});let no=Jo(),bn=t=>document.documentElement.classList.toggle("cb-tapado",t||!u("hoja").hidden||wa.abierta()||Ca.abierta()||Ga.abierta()||Aa.abierta()||Tt.abierta()),hn=(t,k)=>ct.anota(t,k),wa=Lo({anota:hn,$:u,I:pa,
CFG:e,O:f,recordar:A,motor:ie,limpiarTitulo:E,movil:l,tapar:bn,ver:t=>Ua(t),alAire:()=>m!=="lista",hablaLuego:()=>I&&Sn(),sinFonos:()=>m!=="lista"&&!!oe&&!y&&!qa.oye(),sinMusica:()=>Zi(),empieza:()=>ya.son.pararFondo()}),
vn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},qa=Uo({$:u,O:f,recordar:A,motor:ie,suave:N,hoja:pt,cerrarHoja:Qa,abrirMic:J,avisar:t=>V(t,!0),pintar:()=>ja(),yo:()=>({fase:m,mudo:y,flujo:oe,crudo:H,senal:De,mics:n,
ocupado:!!Je||s||qe})}),ya=Io({anota:hn,$:u,O:f,recordar:A,motor:ie,movil:l,mesa:()=>wa,pintar:()=>ja(),yo:()=>({aire:m!=="lista",graba:m==="graba",abierto:!!oe,oye:qa.oye()})}),ot=Ho({movil:l,foto:e.logo,mirar:()=>{d(Date.
now()),Ke=Aa.medir()},mesa:()=>wa,son:()=>ya.son,sinPrueba:()=>ya.dejarPrueba(),ceder:Oa,retomar:Be,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:y,voz:!!oe&&!y&&Ee.state==="running"&&Date.now()-De<(document.hidden?400:
700)||Aa.acompanan(),suena:!!wa.cancion()||!!wa.separador()||ya.son.suenan()>0,cancion:wa.cancion()})}),oo=window.AF_WEB||e.webOrigin,it=Wo({$:u,web:oo,ver:t=>Ua(t),seVe:t=>(window.innerWidth<900||wn()?h.dataset.vista:t===
"guion"?h.dataset.centro:h.dataset.derecha)===t,sinLeer:Wi,pantalla:t=>{h.dataset.pantalla=String(t),Kt()},trae:(t,k)=>Tt.trae(t,k),yo:()=>{let t=wa.cancion(),k=wa.queda();return{alAire:m==="aire"||m==="volviendo",desde:w||
null,microfono:oe?y?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&k?Math.round(k):null}}});function Wi(t){gn=t,h.querySelectorAll(".cb-cuantos").forEach(k=>{k.hidden=!t,za(k,t>99?"99+":String(t))}),u("ver-me\
ns").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),lo()}let gn=0,Zt={$:u,I:pa,CFG:e,O:f,recordar:A,motor:ie,movil:l,limpiarTitulo:E,hoja:pt,cerrarHoja:Qa,tapar:bn,atras:no,faltar:t=>$a(t),contarle:(t,k)=>Nt(
t,!!k),pintar:()=>ja(),mesa:()=>wa,efectos:()=>ya,audifonos:qa,casa:()=>$},Ga=wo(Object.assign({hizo:(...t)=>ct.hizo(...t),grabadora:()=>Ca,zona:()=>He&&He.station&&He.station.timezone||"America/Chicago",aire:()=>m!=="li\
sta"&&m!=="graba",grabar:()=>{Ua("mic"),Ca.elegir("grabar"),window.scrollTo(0,0)}},Zt)),io=!1,Ca=li(Object.assign({pronto:t=>{io=t,Aa.cambio()},guardada:t=>ct.guardada(t),programas:()=>Ga,abrirMic:t=>J(t),voz:t=>Xa(t),habla:()=>{
j=!1},despierta:()=>mn(),esperarVoz:t=>Oe(t,"Grabar así"),nodo:()=>we,chorro:()=>_e.stream,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:y,callado:j,flujo:oe,oida:z,conSenal:De}),fase:t=>{t==="lista"&&Aa.privado()&&Aa.
secreto(!1),m=t,ra=0,t==="graba"&&Ua("mic"),Aa.cambio()},suelta:()=>{j=!1,Qe(),Ye&&(Ye.release().catch(()=>{}),Ye=null)}},Zt)),Aa=Li(Object.assign({cb:h,web:oo,correo:(...t)=>it.correo(...t),nodos:()=>ze,anota:hn,hizo:(...t)=>ct.
hizo(...t),silenciar:t=>Xa(t),aMensajes:()=>Ua("mensajes"),yo:()=>({fase:m,mudo:y,flujo:oe,pausa:m==="graba"&&Ca.enPausa(),pronto:m==="conectando"?"aire":io?"graba":"",titulo:f.titulo||"",habla:(f.habla||"").trim(),nivel:re,
hace:m==="graba"?Math.round(Ca.dura()*1e3):w?Date.now()-w:null}),ecoDe:()=>{if(!oe||s||!q())return;oe.getAudioTracks()[0].getSettings().echoCancellation===!1&&J(!0)},timbre:()=>{vn([90,60,90]),!(!Ee||Ee.state!=="running"||
m!=="lista"&&!qa.oye())&&[[784,0],[1047,.16]].forEach(([t,k])=>{let P=Ee.createOscillator(),pe=Ee.createGain(),Ve=Ee.currentTime+k;P.frequency.value=t,pe.gain.setValueAtTime(0,Ve),pe.gain.linearRampToValueAtTime(.16,Ve+.015),
pe.gain.exponentialRampToValueAtTime(.001,Ve+.5),P.connect(pe),pe.connect($),P.start(Ve),P.stop(Ve+.55)})},hablan:t=>u("inv-on").toggleAttribute("data-habla",t.length>0)},Zt)),ct=xi({movil:l,correo:(...t)=>it.correo(...t),
empieza:()=>Aa.empieza(),cuentas:()=>Aa.cuentas(),mira:()=>({fase:m,desde:w,cedida:Z,flujo:!!oe,mudo:y,pausa:m==="graba"&&Ca.enPausa(),fuera:!!ae,cancion:wa.cancion(),fondo:ya.son.fondo(),efecto:ya.activa()==="natural"?"":
ya.nombre(),titulo:_a&&m!=="graba"?_a.title:f.titulo,habla:f.habla,habla1:!!oe&&!y&&Date.now()-Ze<900,suena:!!wa.cancion()||!!ya.son.fondo(),ellos:Ke,oyentes:He&&He.listeners?He.listeners.current||0:null})}),Tt=Ri(Object.
assign({pide:Ga.pide,enviar:Ga.enviar,buscar:Ga.buscar,entrar:Ga.entrar,misProgramas:t=>Ga.abrir(t),oirPrograma:Ga.oirlo,aReportes:()=>Ua("reportes"),hizo:(...t)=>ct.hizo(...t),zona:()=>He&&He.station&&He.station.timezone||
"America/Chicago",np:()=>He,yo:()=>({fase:m}),seVe:()=>h.dataset.vista==="radio"},Zt)),za=(t,k)=>{t.textContent!==k&&(t.textContent=k)};function xa(t,k){let P=u("dice");za(P,t),P.dataset.tono=k||""}function At(t,k){let P=u(
"entrada-dice");P.hidden=!t,za(P,t),P.dataset.tono=k||""}let Ji={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},ro={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},yn="e\
fectos";function Ua(t){t==="sonidos"?t=yn:ro[t]==="sonidos"&&(yn=t);let k=ro[t]||t;t==="guion"||t==="musica"?Ot("centro",t):(t==="mensajes"||k==="sonidos")&&Ot("derecha",t==="mensajes"?t:"sonidos"),h.dataset.vista!==t&&(h.
dataset.vista=t,h.querySelectorAll("[data-ver]").forEach(P=>{P.dataset.ver===k?P.setAttribute("aria-current","page"):P.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),h.querySelectorAll(".c\
b-lados button").forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.lado===yn))),h.querySelectorAll("[data-espacio]").forEach(P=>{P.dataset.espacio===(wn()?t:"mic")?P.setAttribute("aria-current","page"):P.removeAttribute(
"aria-current")}),t==="separadores"&&wa.precargar(),t==="efectos"&&(ie(),ya.son.preparar()),t==="radio"&&Tt.abrir(),En()}function Ot(t,k){h.dataset[t]=k,h.querySelectorAll("[data-"+t+"]").forEach(P=>{P!==h&&P.setAttribute(
"aria-pressed",String(P.dataset[t]===k))}),En()}function wn(){return h.dataset.vista==="radio"||h.dataset.vista==="reportes"}let En=()=>{it.mostrar(window.innerWidth<900||wn()?[h.dataset.vista]:[h.dataset.centro,h.dataset.
derecha]),Kt()};function Kt(){let t=window.visualViewport,k=window.innerHeight,P=window.innerWidth<900&&!!t&&t.scale<1.1&&k-t.height>130&&["guion","mensajes","reportes"].includes(h.dataset.vista);h.dataset.teclado=String(
P);let pe=P?t.offsetTop:h.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,Ve=P?k-t.offsetTop-t.height:k-h.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;h.style.setProperty("--a\
rriba",Math.round(h.dataset.pantalla==="true"&&!P?0:pe)+"px"),h.style.setProperty("--abajo",Math.round(Math.max(0,Ve))+"px")}function $a(t,k){let P=u("falta");if(P.hidden=!t,P.dataset.bien="false",za(P,t),k){Ua(Ji[k]);let pe=u(
k);pe.scrollIntoView({block:"center",behavior:Ce?"auto":"smooth"}),setTimeout(()=>pe.focus({preventScroll:!0}),Ce?0:350)}}let so=0;function Nt(t,k){$a(t),u("falta").dataset.bien=String(k),clearTimeout(so),so=setTimeout(()=>{
u("falta").textContent===t&&$a("")},k?8e3:25e3)}let It=null;function pt(t,k,P){u("hoja").hidden&&(It=document.activeElement),u("hoja-t").textContent=t,u("hoja-c").innerHTML=k;let pe=u("hoja-b");pe.textContent="",(P||[["E\
ntendido",Qa,"fuerte"]]).forEach(([Ve,$e,sa])=>{let ma=document.createElement("button");ma.type="button",ma.textContent=Ve,ma.className=sa==="fuerte"?"cb-fuerte":"cb-suave",ma.onclick=$e,pe.appendChild(ma)}),u("hoja").hidden=
!1,document.documentElement.classList.add("cb-tapado"),pe.lastChild.focus({preventScroll:!0})}function Qa(){u("hoja").hidden=!0,bn(!1),It&&It.focus&&It.focus({preventScroll:!0})}function ja(){let t=m==="aire",k=t||m==="v\
olviendo",P=m==="graba",pe=P&&Ca.enPausa(),Ve=Ca.para()==="grabar";h.dataset.fase=m,h.dataset.pausa=String(pe),u("para").hidden=m!=="lista",h.dataset.mic=oe?y?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",k),za(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:pe?"En pausa":"Grabando"}[m]),u("reloj").hidden=!k&&!P;let $e=u("mic");$e.querySelector(".cb-\
i").innerHTML=(oe?y:j)?pa.micno:pa.mic;let sa=s?"Abriendo…":oe?k||P?y?"Hablar":"Silenciar":"Cerrar":j||P?"Abrir micrófono":"Probar micrófono";za($e.querySelector("b"),sa),u("prueba").hidden=!oe||m!=="lista"||Ve,u("li\
stos").hidden=m!=="lista"||Ve,za(u("m-donde"),k?"Sale al aire":P?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",k||P),Je||ta(Le?"Parar la prueba":"Grabar 6 segundos y \
oírme");let ma=u("aire");ma.classList.toggle("cb-fin",m!=="lista"),za(ma.querySelector("b"),m==="lista"?Ve?"Empezar a grabar":"Salir al aire":m==="conectando"?"Cancelar":"Terminar"),za(ma.querySelector("small"),m==="lis\
ta"?Ve?"No sale al aire":"Te escucharán en toda la radio":m==="conectando"?"Todavía no te oyen":P?"Para oírla y guardarla":"La radio sigue con su programación"),u("cambiar").hidden=!t,u("p-entrada").hidden=k,u("entra\
da-bien").hidden=!Ne,["kbps","copia"].forEach(Ba=>{u(Ba).disabled=k}),h.querySelectorAll("[data-modo]").forEach(Ba=>Ba.setAttribute("aria-pressed",String(Ba.dataset.modo===f.modo))),Jt(),Xt(),qa.pintar(),ya.pintar(),Bt(),
lo();let La=u("titulo").value.trim(),Pa=u("habla").value.trim();za(u("a-prog"),La?[La,Pa].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),it.estado()}let lo=()=>{let t=Aa.esperan(),k=(t.length?t[0].nombre+
" quiere entrar · ":"")+(gn?"("+gn+") ":"")+(m==="aire"||m==="volviendo"?"● AL AIRE · Cabina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==k&&(document.title=k)};function Bt(){
let t=Xi(),k=t!=null&&t<=10;if(k){if(ue||(ue=Date.now(),vn([60,80,60])),t<=3.6&&Ki(t),ve&&Date.now()>=ve){co();return}}else ue&&(ue=0,uo());h.querySelectorAll("[data-abre]").forEach(Na=>{Na.hidden=!k,k&&za(Na.firstChild,
"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let P=m==="graba",pe=m==="aire"||m==="volviendo"||P,Ve=wa.queda(),$e=y&&(Ve>0||!!wa.cancion());h.querySelectorAll("[data-llave]").forEach(Na=>{Na.hidden=!pe;let mt=String(
y);Na.dataset.cerrado!==mt&&(Na.dataset.cerrado=mt,Na.firstChild.innerHTML=y?pa.micno:pa.mic);let fo=Aa.privado();za(Na.querySelector("b"),fo?"Hablan en privado":y?"Micrófono cerrado":P?"Tu voz se graba":"Te oyen"),za(Na.
querySelector("small"),fo?"Toca para volver al programa":y?"Toca para hablar":"Toca para silenciar tu voz")});let sa=u("alfin"),ma=u("voz-on"),La=ya.activa();if(ma.hidden=La==="natural"||La==="locutor",sa.hidden=!pe||!y||
k||!($e||I),sa.setAttribute("aria-pressed",String(I)),za(sa,(I?"Hablas al terminar":"Hablar al terminar")+(ma.hidden?" la canción":"")+(I&&Ve?" · "+Math.floor(Ve/60)+":"+String(Math.floor(Ve%60)).padStart(2,"0"):"")),!ma.
hidden){let Na=ya.nombre(),mt=/^voz/i.test(Na)?Na:"Voz: "+Na;ma.dataset.t!==mt&&(ma.dataset.t=mt,ma.innerHTML=mt+pa.quitar,ma.setAttribute("aria-label",mt+". Quitar el efecto"))}let Pa=u("son-on"),Ba=ya.son.fondo();if(Pa.
hidden=!Ba&&!ya.son.largo(),!Pa.hidden){let Na=Ba?"Fondo: "+Ba.n:"Parar sonidos";Pa.dataset.t!==Na&&(Pa.dataset.t=Na,Pa.innerHTML=Na+pa.quitar,Pa.setAttribute("aria-label",Ba?Na+". Quitar":Na))}let Za=u("inv-on"),rt=Aa.dentro();
Za.hidden=!rt.length||h.dataset.vista==="mic"||window.innerWidth>=900,Za.hidden||(za(Za.firstChild,Array.from(rt[0].nombre)[0].toUpperCase()),za(Za.lastChild,rt.length>1?rt[0].nombre+" y "+(rt.length-1)+" más":rt[0].nombre));
let er=+!u("llega").hidden+ +!u("secreto").hidden;u("chips").hidden=sa.hidden&&ma.hidden&&Pa.hidden&&Za.hidden,h.dataset.extra=er?"3":String(Math.min(2,(k?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{ct.
tic(),Bt(),it.estado();let t=new Date;if(za(u("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),ft(),m==="lista"&&(Xt(),Yi()),w||m==="graba"){let pe=Ii(w?(Date.
now()-w)/1e3:Ca.dura());za(u("reloj"),pe),za(u("vivito"),pe),w||Ca.pintar()}let k=u("senal"),P=K&&K.ws?K.ws.bufferedAmount:0;if(k.hidden=m!=="aire",m==="aire"){let pe=P>f.kbps*125*4;za(k,pe?"Internet lento: puede cortars\
e":"Conexión buena"),k.dataset.tono=pe?"mal":"bien"}},500);function Yi(){let t=!!u("clave").value;try{t=t||u("clave").matches(":-webkit-autofill")}catch{}let k={mic:!!oe&&z||j,titulo:!!u("titulo").value.trim(),clave:Ne||
t&&!!u("usuario").value.trim()};h.querySelectorAll("[data-ir]").forEach(P=>{let pe=String(k[P.dataset.ir]);P.dataset.si!==pe&&(P.dataset.si=pe,P.setAttribute("aria-label",P.textContent+(k[P.dataset.ir]?": listo":": falta")))})}
function Xa(t){!t&&Aa.privado()&&(Aa.secreto(!1),!y)||(I=!1,ve=ue=0,uo(),y=t,Ee&&N(ha,t?0:1,.012),ra=0,wa.alDia(),ja())}let Sn=()=>!document.hidden||qa.oye(),Xi=()=>{if(!I||!y||!Sn())return null;if(ve)return Math.max(0,(ve-
Date.now())/1e3);let t=wa.queda();return t>0?t:null};function co(){Xa(!1),V(m==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),vn([220])}function Zi(){if(I){if(!Sn()){
I=!1,ae&&(ae.cerro=!0),Bt();return}ue&&Date.now()-ue>3500?co():(ve=Date.now()+5e3,ue=ue||Date.now(),Bt())}}function uo(){if(le){try{le.disconnect()}catch{}le=null}}function Ki(t){le||!$||!qa.oye()||(le=Ee.createGain(),le.
gain.value=.14,le.connect($),[3,2,1].forEach(k=>{let P=Ee.currentTime+t-k;if(P<Ee.currentTime)return;let pe=Ee.createOscillator(),Ve=Ee.createGain();pe.frequency.value=k>1?880:1320,Ve.gain.setValueAtTime(0,P),Ve.gain.linearRampToValueAtTime(
1,P+.01),Ve.gain.exponentialRampToValueAtTime(.001,P+.16),pe.connect(Ve),Ve.connect(le),pe.start(P),pe.stop(P+.18)}))}h.querySelectorAll("[data-abre-ya]").forEach(t=>{t.onclick=()=>Xa(!1)}),h.querySelectorAll("[data-abre\
-no]").forEach(t=>{t.onclick=()=>{Xa(!0),V("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Tn=()=>{oe?Xa(!y):u("mic").click()};if(h.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=Tn}),u("inv-on").
onclick=()=>Ua("mic"),h.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>Ua(t.dataset.espacio)}),u("alfin").onclick=()=>{I=!I,wa.alDia(),Bt()},u("voz-on").onclick=()=>ya.quitar(),u("son-on").onclick=()=>{ya.son.
largo()&&!ya.son.fondo()?ya.son.pararTodo():ya.son.pararFondo()},u("e-probar").onclick=()=>oa(),u("mic").onclick=async()=>{if(!oe){await J()&&(j=!1,m==="graba"&&Xa(!1),ja(),xa("Habla para probar: el fuego se mueve con tu\
 voz.","bien"),qa.abierto());return}if(m==="lista"){r(),qa.cerrado(),j=!0,xa("Micrófono cerrado: si sales así, no te oyen."),ja();return}Tn()},u("aire").onclick=je,u("grabarme").onclick=oa,u("entrada").addEventListener(
"submit",t=>{t.preventDefault(),R()}),u("ver").onclick=t=>{let k=u("clave"),P=k.type==="password";k.type=P?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(P)),t.currentTarget.setAttribute("aria-label",
P?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(t=>u(t).addEventListener("input",()=>{Ne=!1,u("entrada-bien").hidden=!0,At(t==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del pane\
l. Aquí va el de locutor.":"","ojo"),$a("")})),u("titulo").addEventListener("input",()=>{f.titulo=u("titulo").value,A(),$a(""),Jt()}),u("habla").addEventListener("input",()=>{f.habla=u("habla").value,A()}),u("cambiar").
onclick=()=>{Et(),Rt(),f.emisiones&&f.emisiones[0]&&(Object.assign(f.emisiones[0],{t:f.titulo,h:f.habla}),A());let t=u("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},
u("cual").onchange=t=>{T=t.target.value,la=0,ua=o.has(t.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),oe&&J()},h.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=
()=>{f.modo=t.dataset.modo,A(),p(),ja(),oe&&J()}}),u("vol").oninput=t=>{f.vol=Number(t.target.value),A(),Ee&&N(xe,f.vol/100)},u("kbps").onchange=t=>{f.kbps=Number(t.target.value),A()},u("copia").onchange=t=>{f.copia=t.target.
checked,A()},u("anuncia").onchange=t=>{f.anuncia=t.target.checked,A()},h.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>Ua(t.dataset.ver)}),h.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>Ua(t.
dataset.lado)}),["centro","derecha"].forEach(t=>h.querySelectorAll(".cb-pest [data-"+t+"]").forEach(k=>{k.onclick=()=>Ot(t,k.dataset[t])})),h.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&
["programa","radio","reportes"].includes(h.dataset.vista)&&(t.preventDefault(),Ua("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Kt);t.observe(h.querySelector(".cb-barra")),t.observe(h.querySelector(".cb-alto"))}
window.addEventListener("resize",En),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Kt)),h.querySelectorAll("[data-ir]").forEach(t=>{t.onclick=()=>{t.dataset.ir==="mic"?(Ua(
"mic"),oe||u("mic").click()):$a("",t.dataset.ir)}}),h.addEventListener("click",t=>{let k=t.target.closest("[data-hoja]");if(k){let[P,pe]=es(e)[k.dataset.hoja];pt(P,pe)}else t.target.id==="cb-hoja"&&m!=="conectando"&&Qa()}),
document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!u("hoja").hidden&&m!=="conectando"){Qa();return}if(u("hoja").hidden&&(Ca.tecla(t)||Ga.tecla(t)||Aa.tecla(t)||Tt.tecla(t))||Ca.abierta()||Ga.abierta()||Aa.abierta()||
Tt.abierta())return;let k=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",P=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!k&&u("hoja").hidden;if((t.key==="m"||t.key==="M")&&
P&&!t.repeat&&oe&&m!=="lista"){Tn();return}if((t.key==="p"||t.key==="P")&&P&&!t.repeat&&m==="graba"){Ca.alternar();return}if((t.key==="e"||t.key==="E")&&P&&oe){ya.tecla(!0);return}if(t.shiftKey&&P&&!t.repeat&&!wa.abierta()&&
/^Digit[1-9]$/.test(t.code)){t.preventDefault(),ya.son.favorito(Number(t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&u("hoja").hidden&&(wa.abierta()||!k)&&wa.tecla(t)||wa.abierta()||(t.key==="o"||t.key===
"O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&u("hoja").hidden&&qa.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&ya.tecla(!1)}),
window.addEventListener("blur",()=>ya.tecla(!1)),B(),u("titulo").value=f.titulo||"",u("habla").value=f.habla||"",u("vol").value=f.vol,u("kbps").value=String(f.kbps),u("copia").checked=f.copia!==!1,u("anuncia").checked=f.
anuncia!==!1,f.usuario&&(u("usuario").value=f.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.
test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo"),Ot("centro","musica"),Ot("derecha","sonidos"),ja(),St(),setTimeout(()=>{it.abrir("mensajes"),Aa.mira()},1200),
window.__afCabina={fase:()=>m,mudo:()=>y,confirmada:()=>me,nivel:()=>de,sale:()=>Ge,mesa:()=>wa._(),efectos:()=>ya._(),parar:()=>ya.son.pararTodo(.1),audifonos:()=>qa._(),ausencia:()=>ot._(),marcos:()=>it._(),grabadora:()=>Ca.
_(),programas:()=>Ga._(),invitados:()=>Aa._(),diario:()=>ct._(),radio:()=>Tt._(),opciones:()=>Object.assign({},f)}}var Kn="af:escribenos",eo="af:escribenos:mas";var Vi=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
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
</section>`;function Hi(e){let a=document.documentElement,i={},E=Y=>{try{return localStorage.getItem(Y)||i[Y]||""}catch{return i[Y]||""}},l=(Y,ge)=>{i[Y]=ge;try{ge?localStorage.setItem(Y,ge):localStorage.removeItem(Y)}catch{}},
L=E(Kn),S={};try{S=JSON.parse(E(eo)||"{}")||{}}catch{}let c=Y=>{Object.assign(S,Y),l(eo,JSON.stringify(S))},h=null,u=!1,f="saludo",A={},m=new Map,Z=0,j=new Set,I=0,ve=!1,ue=!1,le=600,$=!0,ae={},y=!1,w=null,C=Y=>h.querySelector(
Y),te=()=>window.innerWidth<760;function fe(Y,ge,se){let oe=new AbortController,Ae=setTimeout(()=>oe.abort(),15e3),s={};return L&&(s["X-Conversacion"]=L),ge&&(s["Content-Type"]="application/json"),fetch(e.api+(se||""),{method:Y,
mode:"cors",credentials:"omit",cache:"no-store",headers:s,body:ge?JSON.stringify(ge):void 0,signal:oe.signal}).then(z=>(z.status===204?Promise.resolve({}):z.json().catch(()=>({}))).then(H=>{if(!z.ok){let T=new Error(H.message||
"No se pudo. Prueba otra vez en un momento.");throw T.suyo=!0,T}return H})).finally(()=>clearTimeout(Ae))}let ke=()=>{let Y=0;return m.forEach(ge=>{Y=Math.max(Y,ge.id)}),Y},me=()=>{let Y=0;return m.forEach(ge=>{!ge.mio&&
ge.id>(S.visto||0)&&Y++}),Y};function K(Y,ge){ge&&(m=new Map);let se=me();if((Y.mensajes||[]).forEach(oe=>m.set(oe.id,oe)),Z=Y.vistoHasta||0,j=new Set(Y.atendidos||[]),Y.maximo&&(le=Y.maximo),$=Y.abierto!==!1,h){C(".af-c\
-saludo").textContent=Y.saludo||"";let oe=C(".af-c-preg"),Ae=oe.hidden?"":oe.querySelector("span").textContent;oe.hidden=!Y.pregunta||!$,oe.querySelector("span").textContent=Y.pregunta||"",!Y.pregunta&&f==="opinion"&&Ee(
"saludo"),Y.pregunta&&Y.pregunta!==Ae&&u&&ze(),!S.nombre&&Y.nombre&&c({nombre:Y.nombre,lugar:Y.lugar||""}),Ke()}me()>se&&!u&&e.aviso("Te contestaron en la radio"),re()}function Re(Y){if(clearTimeout(I),ve||document.hidden)
return Ne();ve=!0;let ge=ke();fe("GET",null,!Y&&ge?"?desde="+ge:"").then(se=>{K(se,Y),u&&Ye("")},se=>{u&&Y&&!m.size&&Ye(navigator.onLine===!1?"Este equipo está sin internet.":se.suyo?se.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{ve=!1,Ne()})}function Ne(){if(clearTimeout(I),document.hidden)return;let Y=u?6e3:L&&Date.now()-(S.escribio||0)<108e5?3e4:0;Y&&(I=setTimeout(Re,Y))}let He=Y=>{let ge=new Date(
Y),se=ge.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return ge.toDateString()===new Date().toDateString()?se:ge.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+se},Ye=Y=>{let ge=C(".af-c-\
mal");ge.hidden=!Y,ge.textContent=Y||""},Me=()=>{let Y=C(".af-c-lista");return Y.scrollHeight-Y.scrollTop-Y.clientHeight<60},ze=()=>{let Y=C(".af-c-lista");Y.scrollTop=Y.scrollHeight};function Ke(){let Y=Me(),ge=C(".af-c\
-mens"),se=[...m.values()].sort((Ae,s)=>Ae.id-s.id),oe=JSON.stringify([se.map(Ae=>Ae.id),Z,[...j],ae]);if(C(".af-c-fuera").hidden=!se.length,C(".af-c-pie").hidden=!$,ge.dataset.huella!==oe){ge.dataset.huella=oe,ge.textContent=
"";for(let Ae of se){let s=document.createElement("div"),z=document.createElement("p"),H=document.createElement("small");if(s.className="af-c-m "+(Ae.mio?"mio":"suyo"),z.textContent=Ae.texto,H.textContent=Ae.mio?[ts[Ae.tipo]||
"",He(Ae.cuando),j.has(Ae.id)?"Atendido":Ae.id<=Z?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+He(Ae.cuando),s.append(z,H),ge.append(s),ae[Ae.id]){let T=document.createElement("p");T.className="af-c-urg\
e",/988/.test(ae[Ae.id])?T.innerHTML=Ui:T.textContent=ae[Ae.id],ge.append(T)}}Y&&ze()}}function re(){let Y=document.getElementById("af-escribe"),ge=u?0:me();if(!Y)return;Y.classList.toggle("af-nuevo",!!ge);let se=Y.querySelector(
"small"),oe=ge?"Te contestaron. Toca para leer":"Saluda o pide oración";se.textContent!==oe&&(se.textContent=oe)}function Ue(){let Y=document.getElementById("af-envivo"),ge=a.classList.contains("af-envivo")&&Y&&!Y.hidden?
[Y.querySelector("b"),Y.querySelector("span")].map(Ae=>Ae?Ae.textContent.trim():"").filter(Boolean).join(" · "):"",se=ge?"En vivo: "+ge:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",oe=document.getElementById(
"af-c-sub");oe.textContent!==se&&(oe.textContent=se),h.classList.toggle("af-c-suena",e.sonando())}function Ee(Y){f=Y,h.querySelectorAll("[data-tipo]").forEach(se=>se.setAttribute("aria-pressed",String(se.dataset.tipo===Y)));
let ge=Vi.find(se=>se[0]===Y);C("textarea").placeholder=ge?ge[2]:as,C(".af-c-pie > .af-c-urge").hidden=Y!=="oracion",C("select").value=A[Y]||(Y==="oracion"?"no":"nombre"),C(".af-c-preg").classList.toggle("on",Y==="opinio\
n"),Me()&&requestAnimationFrame(ze)}function G(){let Y=S.sabe&&!y;C(".af-c-quien").hidden=!!Y,C(".af-c-soy").hidden=!Y,C(".af-c-soy span").textContent=[S.nombre,S.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",
C(".af-c-soy button").textContent=S.nombre?"Cambiar":"Poner mi nombre",C("[name=nombre]").value=S.nombre||"",C("[name=lugar]").value=S.lugar||""}function ne(){let Y=C("textarea");Y.style.height="auto",Y.style.height=Math.
min(Y.scrollHeight,132)+"px";let ge=Y.value.length,se=C(".af-c-van");se.hidden=ge<le-100,se.textContent=ge>le?"Te pasaste por "+(ge-le)+" letras.":"Te quedan "+(le-ge)+" letras.",se.classList.toggle("mucho",ge>le)}function F(){
let Y=window.visualViewport;if(!Y||!u)return;let ge=te()&&window.innerHeight-Y.height>130&&Y.scale<1.1;h.classList.toggle("af-c-teclado",ge),h.style.setProperty("--abajo",ge?Math.max(0,window.innerHeight-Y.height-Y.offsetTop)+
"px":"0px"),h.style.setProperty("--alto",ge?Math.round(Y.height-6)+"px":""),ge&&ze()}function we(){let Y=C("textarea"),ge=Y.value.trim();if(ue)return;if(!ge){Ye("Escribe algo primero."),Y.focus();return}if(ge.length>le)return;
if(!L){let Ae=crypto.getRandomValues(new Uint8Array(32));L=btoa(String.fromCharCode(...Ae)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),l(Kn,L)}let se=C("[name=nombre]").value.trim(),oe=C("[name=lugar]").value.
trim();ue=!0,h.classList.add("af-c-manda"),Ye(""),fe("POST",{texto:ge,tipo:f,nombre:se,lugar:oe,lectura:C("select").value,web:C(".af-c-web").value}).then(Ae=>{Ae.mensaje&&(m.set(Ae.mensaje.id,Object.assign({mio:!0,tipo:f,
texto:ge,cuando:new Date().toISOString()},Ae.mensaje)),Ae.ayuda&&(ae[Ae.mensaje.id]=Ae.ayuda)),Y.value="",c({escribio:Date.now(),nombre:se,lugar:oe,sabe:!0}),y=!1,G(),ne(),f==="opinion"&&Ee("saludo"),Ke(),ze()},Ae=>Ye(Ae.
suyo?Ae.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{ue=!1,h.classList.remove("af-c-manda"),Ne()})}
function _e(Y){let ge=C(".af-c-fuera");if(Y==="pide"){ge.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',ze();return}
let se=()=>{ge.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(Y==="no")return se();fe("DELETE").then(()=>{L="",l(Kn,""),S={},l(eo,""),m=new Map,ae={},se(),G(),Ke(),re(),e.aviso("\
Tu conversación se borró")},oe=>{se(),Ye(oe.suyo?oe.message:"No se pudo borrar. Prueba otra vez.")})}function xe(){let Y=document.createElement("div");Y.innerHTML=rs,h=Y.firstElementChild,document.body.append(h);let ge=document.
createElement("div");ge.id="af-c-sombra",ge.onclick=Ie,h.before(ge),h.addEventListener("click",se=>{let oe=se.target.closest("button");oe&&(oe.classList.contains("af-c-x")?Ie():oe.classList.contains("af-c-radio")?(e.tocar(),
setTimeout(Ue,300)):oe.dataset.tipo?(Ee(oe.dataset.tipo),te()||C("textarea").focus()):oe.dataset.borra?_e(oe.dataset.borra):oe.parentNode.classList.contains("af-c-preg")?(Ee("opinion"),C("textarea").focus()):oe.parentNode.
classList.contains("af-c-soy")&&(y=!0,G(),C("[name=nombre]").focus()))}),C("form").addEventListener("submit",se=>{se.preventDefault(),we()}),C("textarea").addEventListener("input",()=>{ne(),Ye("")}),C("textarea").addEventListener(
"keydown",se=>{se.key==="Enter"&&!se.shiftKey&&!se.isComposing&&!te()&&(se.preventDefault(),we())}),C("select").addEventListener("change",()=>{A[f]=C("select").value}),h.addEventListener("keydown",se=>{se.key==="Escape"&&
(se.stopPropagation(),Ie())}),window.visualViewport&&["resize","scroll"].forEach(se=>window.visualViewport.addEventListener(se,F)),Ee("saludo"),G()}function Se(){if(u)return;h||xe(),w=document.activeElement,u=!0;let Y=document.
getElementById("af-toast");Y&&Y.classList.remove("show"),h.hidden=!1,a.classList.add("af-chat-abierto"),Ue(),Ke(),ze(),re(),F(),te()?h.querySelector(".af-c-x").focus({preventScroll:!0}):C("textarea").focus(),na(),Re(!0)}
function Ie(){u&&(na(),u=!1,h.hidden=!0,a.classList.remove("af-chat-abierto"),re(),Ne(),w&&w.focus&&w.focus({preventScroll:!0}))}function na(){let Y=ke();Y>(S.visto||0)&&c({visto:Y})}function ha(){if(document.getElementById(
"af-escribe"))return;let Y=document.querySelector(".public-page .radio-control-play-button");if(!Y)return;let ge=document.createElement("button");ge.id="af-escribe",ge.type="button",ge.innerHTML=ns+'<span><b>Escríbenos</\
b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',ge.onclick=Se,Y.after(ge),re()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(I);return}(u||L&&Date.now()-
(S.escribio||0)<108e5)&&Re()}),setInterval(()=>{u&&(Ue(),na())},1e3),L&&Re(!0),{poner:ha,abrir:Se,cerrar:Ie,abierta:()=>u,ocupado:()=>u||!!(h&&C("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var r="";try{var v=location.ancestorOrigins;v&&v.length&&(r=v[0])}catch{}if(!r)try{r=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(r)?r:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(r){r.preventDefault(),window.__afInstallPrompt=
r;var v=document.getElementById("af-cta-install");v&&v.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),E=/[?&]afforce=1/.test(location.search),l=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);l&&document.documentElement.classList.add("af-account");var L="Vol\
vemos en un momento";l||(function(){var r=window.vueComponent;function v(Q){return typeof Q!="function"?Q:function(n,b){try{b.locale="es_ES",b.localeShort="es",b.localeWithDashes="es-US";var M=b.componentProps&&b.componentProps.
player;M&&!M.offlineText&&(M.offlineText=L)}catch{}return Q.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return r},set:function(Q){r=v(Q)}}),r&&(window.vueComponent=
r)}catch{}})();var S=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),c=S&&/[?&]original=1/.test(location.search),h=S&&!c,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),f=!l&&/^(embed|history|embed-requests)$/.test(u),A=!l&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(f?document.documentElement.classList.add("af-widget"):A?document.documentElement.classList.add("af-segunda"):!l&&!S&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(h){document.documentElement.classList.add("af-cabina");var m=function(){var r=document.
getElementById("webdj");return r&&(r.id="webdj-original",r.hidden=!0),!!r};if(!m()){var Z=new MutationObserver(function(){m()&&Z.disconnect()});Z.observe(document.documentElement,{childList:!0,subtree:!0})}}var j=(function(){
try{return window.self!==window.top}catch{return!0}})();j&&document.documentElement.classList.add("af-embedded");var I=!j&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);I&&document.documentElement.classList.add("af-standalone");var ve=!1;if(j){window.addEventListener("message",function(r){if(!(r.source!==window.parent||r.origin!==e.webOrigin)){var v=r.data;v&&v.af==="web"&&v.tipo===
"hola"&&(ve=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function ue(r){if(!ve)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:r},e.webOrigin),!0}catch{return!1}}
function le(r){try{window.open(r,"_blank","noopener")}catch{}}(function(){var r=document.querySelector('meta[name="theme-color"]');r||(r=document.createElement("meta"),r.name="theme-color",document.head.appendChild(r)),r.
content=e.themeColor,l||(document.title=S?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var $=(function(){var r,v,Q,n,b=0,M=!1,D=0,B=0,W,_,V,ce,Te,de=[],Pe=0,he=.75,Ze=.75,ra=12,da=new Float32Array(
ra*3),Ra=1e3/30,d=!1,x="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",U=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","unifor\
m float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+ra+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);","\
 float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=\
0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+ra+";i++){vec3 p=uTrail[i];vec2 d=\
(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.4\
4+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick\
*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3\
(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(\
0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(c\
ol,alpha);","}"].join(`
`);function ee(ea,Je){var Le=v.createShader(ea);return v.shaderSource(Le,Je),v.compileShader(Le),v.getShaderParameter(Le,v.COMPILE_STATUS)?Le:(console.warn("[af13]",v.getShaderInfoLog(Le)),null)}function Ce(){var ea=ee(v.
VERTEX_SHADER,x),Je=ee(v.FRAGMENT_SHADER,U);if(!ea||!Je||(Q=v.createProgram(),v.attachShader(Q,ea),v.attachShader(Q,Je),v.linkProgram(Q),!v.getProgramParameter(Q,v.LINK_STATUS)))return!1;v.useProgram(Q);var Le=v.createBuffer();
v.bindBuffer(v.ARRAY_BUFFER,Le),v.bufferData(v.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),v.STATIC_DRAW);var ta=v.getAttribLocation(Q,"p");return v.enableVertexAttribArray(ta),v.vertexAttribPointer(ta,2,v.FLOAT,
!1,0,0),W=v.getUniformLocation(Q,"uTime"),_=v.getUniformLocation(Q,"uTrail"),V=v.getUniformLocation(Q,"uAspect"),ce=v.getUniformLocation(Q,"uBoost"),n=v.createTexture(),v.bindTexture(v.TEXTURE_2D,n),v.texImage2D(v.TEXTURE_2D,
0,v.RGBA,v.RGBA,v.UNSIGNED_BYTE,mo()),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR),
v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.uniform1i(v.getUniformLocation(Q,"uMask"),0),v.enable(v.BLEND),v.blendFunc(v.SRC_ALPHA,v.ONE_MINUS_SRC_ALPHA),!0}function Fe(ea){if(Te=ea,r=document.createElement(
"canvas"),r.id="af-firetext-canvas",v=r.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!v||!Ce())return v=null,!1;ea.appendChild(r),ca(),window.addEventListener("resize",ca,{passive:!0}),r.addEventListener(
"webglcontextlost",function(Le){Le.preventDefault(),d=!0,Xe(),Te.classList.remove("af-arde")}),r.addEventListener("webglcontextrestored",function(){d=!1,Ce()&&(ca(),a?ba():document.hidden||be())});function Je(Le,ta){var oa=Te.
getBoundingClientRect(),ka=(Le-oa.left)/oa.width,va=1-(ta-oa.top)/oa.height;ka<-.1||ka>1.1||va<-.1||va>1.1||(de.unshift({x:ka,y:va,s:1}),de.length>ra&&(de.length=ra),Pe=performance.now())}return window.addEventListener("\
pointermove",function(Le){Je(Le.clientX,Le.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Le){var ta=Le.touches[0];ta&&Je(ta.clientX,ta.clientY)},{passive:!0}),!0}function ca(){if(r){var ea=Math.min(
window.devicePixelRatio||1,i?3:2),Je=r.clientWidth||700,Le=r.clientHeight||350;r.width=Math.round(Je*ea),r.height=Math.round(Le*ea),v.viewport(0,0,r.width,r.height),V&&(v.useProgram(Q),v.uniform1f(V,Je/Le))}}function Ge(ea){
if(M&&(E?b=setTimeout(function(){Ge(performance.now())},50):b=requestAnimationFrame(Ge),!(!E&&ea-B<Ra))){B=ea,D||(D=ea);var Je=(ea-D)/1e3;he+=(Ze-he)*.06,ea-Pe>2200&&(de.unshift({x:.5+.38*Math.sin(Je*.5),y:.62+.18*Math.sin(
Je*.33+1.7),s:.6}),de.length>ra&&(de.length=ra));for(var Le=0;Le<ra;Le++){var ta=de[Le];ta?(ta.s*=.945,da[Le*3]=ta.x,da[Le*3+1]=ta.y,da[Le*3+2]=ta.s):da[Le*3+2]=0}v.uniform1f(W,Je),v.uniform1f(ce,he),v.uniform3fv(_,da),v.
drawArrays(v.TRIANGLE_STRIP,0,4),Te.classList.add("af-arde")}}function be(){M||!v||d||(M=!0,B=0,E?b=setTimeout(function(){Ge(performance.now())},30):b=requestAnimationFrame(Ge))}function Xe(){E||(M=!1,b&&(cancelAnimationFrame(
b),clearTimeout(b)),b=0)}function ba(){!v||d||(v.uniform1f(W,6),v.uniform1f(ce,.9),da[0]=.5,da[1]=.6,da[2]=.9,v.uniform3fv(_,da),v.drawArrays(v.TRIANGLE_STRIP,0,4),Te.classList.add("af-arde"))}return{mount:function(ea){ea.
setAttribute("role","img"),ea.setAttribute("aria-label","Avivando el Fuego"),ea.innerHTML=An("grande");var Je=!1;try{Je=Fe(ea)}catch{}Je&&(a?ba():be())},play:function(){a||be()},pause:Xe,setIntensity:function(ea){Ze=.55+
Math.max(0,Math.min(1,ea))*.75}}})(),ae=(function(){var r=28,v=[],Q,n=0,b=!1,M=0;function D(W){Q=document.createElement("div"),Q.id="af-viz";for(var _=0;_<r;_++){var V=document.createElement("span");V.className="af-viz-b\
ar",Q.appendChild(V),v.push(V)}W.appendChild(Q)}function B(){if(b){var W=0;M+=.06;for(var _=0;_<r;_++){var V=.45+.4*Math.sin(M+_*.5)*Math.sin(M*.7+_);V=.15+Math.abs(V)*.85,v[_].style.transform="scaleY("+V.toFixed(3)+")",
W+=V}$.setIntensity(W/r||0),E?n=setTimeout(B,90):n=requestAnimationFrame(B)}}return{mount:function(W){D(W)},play:function(){b||(b=!0,B())},pause:function(){E||(b=!1,n&&(cancelAnimationFrame(n),clearTimeout(n)),n=0)}}})();
function y(r){var v=document.createElement("div");return v.innerHTML=r.trim(),v.firstChild}var w='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"\
 aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',C='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" st\
roke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',te='<svg viewBox="0 0 24 24" fill="no\
ne" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',fe='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"\
/><circle cx="18" cy="13.5" r="1"/></svg>',ke='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.\
2 3a7 7 0 0 0 9.8 9.8z"/></svg>',me='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="\
af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+fe+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel=\
"noopener">'+w+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+C+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+te+"<span>Instalar app</span></button></div></header>",K='\
<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3\
><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Re='<div id="af-inst" class="af\
-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en t\
u pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pa\
ne" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Aña\
dir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añad\
ir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</stro\
ng> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ne='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="1\
5">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></di\
v><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',He='<div id="af-toast" role="status" aria-live="polite"></div>',Ye='<section id="af-games" role="dialog" aria-modal="true" \
aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></\
b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+w+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="\
af-games-frame"></div></section>',Me=(function(){var r=[1e3,2e3,4e3,8e3,15e3,3e4],v=12e3,Q=15e3,n=2e4,b="/listen/"+e.shortcode+"/",M="/hls/"+e.shortcode+"/",D={normal:[["mp3",b+"radio.mp3"],["hls",M+"aac_hifi.m3u8"],["aa\
c",b+"ligero.aac"]],ligero:[["aac",b+"ligero.aac"],["hls",M+"aac_lofi.m3u8"],["mp3",b+"radio.mp3"]]},B=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,W={},_=0;(function(){try{var Be=JSON.
parse(localStorage.getItem("af:senal")||"null");Be&&Be.ua===navigator.userAgent&&Be.no.forEach(function(We){W[We]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(W.mp3=2)})();var V=null,ce=!1,Te="idle",de=0,Pe=0,he=0,
Ze=0,ra=0,da=0,Ra=0,d=-1,x=0,U=Ce(),ee=[];function Ce(){try{var Be=localStorage.getItem("af:calidad");if(Be==="normal"||Be==="ligero")return Be}catch{}var We=navigator.connection;return We&&(We.saveData||/(^|-)(2g|3g)$/.
test(String(We.effectiveType||"")))?"ligero":"normal"}function Fe(){for(var Be=[],We=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),fa=0;fa<We.length;fa++)We[fa]&&
Be.indexOf(We[fa])<0&&Be.push(We[fa]);return Be}function ca(){for(var Be=D[U],We=0;We<Be.length;We++)if(!W[Be[We][0]])return Be[We];return W={},Be[0]}function Ge(Be){if(ce){W[ca()[0]]=Be;for(var We=0,fa=D[U];We<fa.length;We++)
if(!W[fa[We][0]]){Le();return}R()}}function be(){var Be=Fe(),We=ca(),fa=Be[Pe%Be.length]+We[1];return We[0]==="hls"?fa:fa+"?af="+Date.now()}function Xe(Be){Te!==Be&&(Te=Be,ba())}function ba(){for(var Be=0;Be<ee.length;Be++)
try{ee[Be](Te)}catch{}}function ea(){return r[Math.min(Math.max(de,1)-1,r.length-1)]}function Je(){return V||(V=new Audio,V.preload="none",V.setAttribute("playsinline",""),V.addEventListener("playing",ta),V.addEventListener(
"timeupdate",ka),V.addEventListener("waiting",Sa),V.addEventListener("stalled",Sa),V.addEventListener("progress",function(){!_&&V.readyState===0&&(_=setTimeout(function(){V.readyState===0&&Ge(2)},B))}),V.addEventListener(
"error",function(){V.getAttribute("src")&&(ce&&ca()[0]==="hls"?Ge(1):R())}),V.addEventListener("ended",function(){R()}),V.addEventListener("pause",X),ga(),V)}function Le(){if(clearTimeout(he),clearTimeout(Ze),clearTimeout(
_),he=_=0,!!ce){if(Je(),navigator.onLine===!1){Xe("offline");return}Xe(de?"reconnecting":"connecting"),x=Date.now()+1500;try{V.pause()}catch{}V.src=be(),Ra=Date.now(),d=-1;var Be=null;try{Be=V.play()}catch{}Be&&Be.catch&&
Be.catch(function(We){if(ce){var fa=We&&We.name;if(fa!=="AbortError"){if(fa==="NotAllowedError"){Xe("tap");return}R()}}}),Ze=setTimeout(R,Q),g()}}function ta(){clearTimeout(Ze),Ra=Date.now(),Xe("playing"),oa(),clearTimeout(
ra),de&&(ra=setTimeout(function(){de=0,ba()},n))}function oa(){var Be=[];for(var We in W)W[We]===2&&Be.push(We);try{Be.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:Be}))}catch{}}function ka(){
var Be=V.currentTime;Be!==d&&(d=Be,Ra=Date.now(),ce&&(Te==="buffering"||Te==="reconnecting"||Te==="connecting")&&!V.paused&&Xe("playing"))}var va=0;function Sa(){va||!ce||Te!=="playing"||V.readyState>2||(va=setTimeout(function(){
va=0,ce&&Te==="playing"&&V.readyState<3&&Xe("buffering")},450))}function g(){clearInterval(da),da=setInterval(function(){if(!ce){clearInterval(da),da=0;return}(Te==="playing"||Te==="buffering")&&Date.now()-Ra>v&&R()},2e3)}
function R(){if(ce&&!(Te==="reconnecting"&&he)){clearTimeout(Ze),clearTimeout(ra),clearTimeout(_);for(var Be in W)W[Be]===1&&delete W[Be];if(de++,Pe++,navigator.onLine===!1){Xe("offline");return}Xe("reconnecting"),he=setTimeout(
Le,ea())}}function X(){!ce||Date.now()<x||Te==="reconnecting"&&he||(clearTimeout(Ze),de++,Xe("reconnecting"),he=setTimeout(Le,de<=1?1500:ea()))}function je(){ce=!0,de=0,Pe=0,Je(),Le(),Ke.manejar(),Ke.actualizar()}function Qe(){
if(ce=!1,clearTimeout(he),clearTimeout(Ze),clearTimeout(ra),clearTimeout(_),clearInterval(da),he=Ze=ra=da=0,V){x=Date.now()+1500;try{V.pause()}catch{}V.removeAttribute("src");try{V.load()}catch{}}Xe(V?"paused":"idle")}function Oe(){
ce&&Te!=="tap"?Qe():je()}function aa(Be){if(!(Be!=="normal"&&Be!=="ligero")){try{localStorage.setItem("af:calidad",Be)}catch{}Be!==U&&(U=Be,Pe=0,ce&&(de=0,Le()),ba())}}function ga(){if(V){var Be=document.querySelector('.\
radio-control-volume-slider input[type="range"]');if(Be){var We=Number(Be.value)/(Number(Be.max)||100);isFinite(We)&&(V.volume=Math.max(0,Math.min(1,We)))}var fa=document.querySelector(".radio-control-volume button");if(fa){
var _a=String(fa.getAttribute("aria-label")||fa.getAttribute("title")||"").toLowerCase();V.muted=!!_a&&!/^(silenciar|mute)/.test(_a)}}}function Ea(Be){var We=Be.closest&&Be.closest(".dropdown");if(We){var fa=We.querySelector(
".dropdown-toggle"),_a=We.querySelector(".dropdown-menu");fa&&(fa.classList.remove("show"),fa.setAttribute("aria-expanded","false")),_a&&_a.classList.remove("show")}}var Da={connecting:"Conectando con la radio…",buffering:"\
Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ia(){var Be=document.documentElement,We=ce&&Te!=="tap";Be.classList.toggle("af\
-sonando",We),Be.classList.toggle("af-ocupado",We&&Te!=="playing");var fa=document.querySelector(".radio-control-play-button");if(fa){var _a=We?"Pausar la radio":"Escuchar la radio",_t=We?Te==="playing"?"Detener":Te==="o\
ffline"?"Sin internet":Te==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";fa.getAttribute("data-af")!==_t&&fa.setAttribute("data-af",_t),fa.getAttribute("aria-label")!==_a&&(fa.setAttribute("aria-label",_a),fa.
setAttribute("title",_a))}var Fa=document.getElementById("af-estado"),Pt=document.querySelector(".radio-controls");if(!Fa&&Pt&&(Fa=y('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Pt.insertAdjacentElement(
"afterend",Fa)),Fa){var Et=ce?Te==="reconnecting"?de>2?"Se cortó la señal · reconectando sola (intento "+de+")…":"Se cortó la señal · volviendo a conectar…":Da[Te]||"":"";Fa.textContent!==Et&&(Fa.textContent=Et),
Fa.hidden=!Et}var ft=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(ft&&ft.firstChild&&ft.firstChild.nodeType===3){var Rt=U==="ligero"?"Ahorra datos":"Calidad normal";ft.firstChild.nodeValue!==
Rt&&(ft.firstChild.nodeValue=Rt)}}function Oa(){document.addEventListener("click",function(We){var fa=We.target;if(!(!fa||!fa.closest)){if(fa.closest(".radio-control-play-button")){We.preventDefault(),We.stopImmediatePropagation(),
Oe();return}var _a=fa.closest(".radio-control-select-stream .dropdown-item");if(_a){We.preventDefault(),We.stopImmediatePropagation(),aa(/ahorra|ligero|64\s?kbps|\.aac/i.test(_a.textContent||"")?"ligero":"normal"),Ea(_a),
Ia();return}fa.closest(".radio-control-volume button")&&setTimeout(ga,0)}},!0),document.addEventListener("input",function(We){We.target&&We.target.closest&&We.target.closest(".radio-control-volume-slider")&&ga()},!0),window.
addEventListener("online",function(){ce&&Te!=="playing"&&(de=Math.max(de,1),Le())}),window.addEventListener("offline",function(){ce&&Te!=="playing"&&(clearTimeout(he),he=0,Xe("offline"))});function Be(){document.hidden||
!ce||(Te==="reconnecting"||Te==="offline"||V&&V.paused&&Te!=="tap"||(Te==="playing"||Te==="buffering")&&Date.now()-Ra>v)&&(de=Math.max(de,1),Le())}document.addEventListener("visibilitychange",Be),window.addEventListener(
"pageshow",Be),window.addEventListener("focus",Be),ee.push(function(){Ia(),Ke.actualizar()})}return{instalar:Oa,play:je,pause:Qe,toggle:Oe,pintar:Ia,ponerCalidad:aa,estado:function(){return Te},sonando:function(){return ce&&
Te!=="tap"},calidad:function(){return U},_audio:function(){return V},_intento:function(){return de},_forma:function(){return ca()[0]}}})();function ze(r){return String(r||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ke=(function(){var r="mediaSession"in navigator?navigator.mediaSession:null,v="",Q=null,n=0;function b(){if(!r)return;function W(_,V){
try{r.setActionHandler(_,V)}catch{}}W("play",function(){Me.play()}),W("pause",function(){Me.pause()}),W("stop",function(){Me.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(_){
W(_,null)})}function M(){var W=we();return Q&&(!W.title||Q.at>Date.now()-3e4)&&(W={title:Q.title||W.title,artist:Q.artist||W.artist,art:Q.art||W.art}),W}function D(){if(r){var W=M(),_=ze(W.title)||e.station,V=ze(W.artist)||
(W.title?e.station:e.tagline),ce=W.art||e.logo,Te=_+"|"+V+"|"+ce,de=r.metadata,Pe=!!de&&de.title===_&&de.artist===V&&!!de.artwork&&de.artwork.length===6;if((Te!==v||!Pe)&&typeof window.MediaMetadata=="function")try{r.metadata=
new window.MediaMetadata({title:_,artist:V,album:e.station,artwork:[96,128,192,256,384,512].map(function(he){return{src:ce,sizes:he+"x"+he}})}),v=Te}catch{}try{r.playbackState=Me.sonando()?"playing":Me.estado()==="idle"?
"none":"paused"}catch{}clearTimeout(n),Me.sonando()&&(n=setTimeout(B,2e4))}}function B(){!window.fetch||!Me.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(W){return W.json()}).then(function(W){
var _=W&&W.now_playing&&W.now_playing.song;_&&(Q={title:_.title||_.text||"",artist:_.artist||"",art:_.art||"",at:Date.now()})}).catch(function(){}).then(D)}return{manejar:b,actualizar:D,consultar:B}})();!l&&!S&&Me.instalar(),
window.__afRadio=Me;function re(){var r=navigator.userAgent;return/iPhone|iPad|iPod/i.test(r)?"ios":/Android/i.test(r)?"android":"desktop"}var Ue='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="\
2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Ee=(function(){var r=0;function v(W){var _=String(W.
title||W.name||"").trim();return W.type==="streamer"?/@/.test(_)||!_?"Programa en vivo":_:/^pr[eé]dicas programadas/i.test(_)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(_)?"Adoración y ministración":
/^alabanza y coros/i.test(_)?"Alabanza y coros":_}function Q(W){return new Date(W).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function n(W){var _=new Date(W),V=new Date,
ce=new Date(Date.now()+864e5);return _.toDateString()===V.toDateString()?"Hoy":_.toDateString()===ce.toDateString()?"Mañana":_.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Te){return Te.toUpperCase()})}
function b(W){var _=[];return W.slice().sort(function(V,ce){return V.start_timestamp-ce.start_timestamp}).forEach(function(V){var ce=V.start_timestamp*1e3,Te=Math.ceil(V.end_timestamp/300)*3e5,de=v(V),Pe=_[_.length-1];if(Pe&&
Pe.n===de&&ce<=Pe.f+6e4){Pe.f=Math.max(Pe.f,Te);return}_.push({n:de,a:ce,f:Te,vivo:V.type==="streamer"})}),_}function M(W){var _=document.getElementById("af-prog-lista"),V=Date.now(),ce="";_&&(_.textContent="",b(W).filter(
function(Te){return Te.f>V}).forEach(function(Te){var de=Te.a<=V+6e4,Pe=de?"Ahora":n(Te.a);if(Pe!==ce){var he=document.createElement("li");he.className="af-dia",he.textContent=Pe,_.appendChild(he),ce=Pe}var Ze=document.createElement(
"li"),ra=document.createElement("b"),da=document.createElement("span");if(Ze.className="af-bloque"+(de?" on":"")+(Te.vivo?" vivo":""),ra.textContent=Te.n,da.textContent=(de?"Hasta las ":Q(Te.a)+" a ")+Q(Te.f),Ze.appendChild(
ra),Ze.appendChild(da),de){var Ra=document.createElement("i");Ra.style.width=Math.min(100,Math.max(3,(V-Te.a)/(Te.f-Te.a)*100))+"%",Ze.appendChild(Ra)}_.appendChild(Ze)}),_.children.length||D("Música cristiana las 24 hor\
as."))}function D(W){var _=document.getElementById("af-prog-lista");if(_){_.textContent="";var V=document.createElement("li");V.className="af-dia",V.textContent=W,_.appendChild(V)}}function B(){Se("af-prog"),!(Date.now()-
r<6e4)&&(r||D("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(W){return W.ok?W.json():Promise.reject()}).then(function(W){r=Date.now(),M(W)}).catch(
function(){r=0,D("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:B}})(),G='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-p\
rog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',ne=null;function F(){if(!(l||c||document.getElementById("af-he\
ro"))){var r=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(f){xe(),setInterval(function(){Me.pintar(),Ke.actualizar()},1500);return}if(h){Bi({CFG:e,letras:An("chico"),donde:r,limpiarTitulo:ze,
movil:i});return}r.insertAdjacentElement("afterbegin",y(me)),document.body.appendChild(y(G)),A&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),
document.body.appendChild(y(K)),document.body.appendChild(y(Re)),document.body.appendChild(y(Ne)),document.body.appendChild(y(He)),j||document.body.appendChild(y(Ye)),$.mount(document.getElementById("af-firetext")),ae.mount(
document.getElementById("af-viz-mount")),a||ae.play();var v=re(),Q=document.querySelector('.af-tab[data-tab="'+v+'"]'),n=document.querySelector('.af-pane[data-pane="'+v+'"]');if(Q&&Q.classList.add("active"),n&&n.classList.
add("active"),ne=Hi({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:Ae,sonando:function(){return Me.sonando()},tocar:function(){Me.toggle()}}),ha(),xe(),J(),!j&&location.hash==="#juegos"&&location.hostname===
e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Y.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
ne.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ee.abrir()}if(!j&&location.hash==="#instalar"){try{history.replaceState(history.state,"",
location.pathname+location.search)}catch{}I||Se("af-inst")}}}function we(){function r(n){var b=document.querySelector(n);return b?(b.innerText||"").trim():""}var v=document.querySelector("img.album_art"),Q=r(".now-playin\
g-title");return Q===L&&(Q=""),{title:Q,artist:r(".now-playing-artist"),art:v?v.src:""}}function _e(){var r=we();document.getElementById("af-np-art").src=r.art||"",document.getElementById("af-np-title").textContent=r.title||
"—",document.getElementById("af-np-artist").textContent=r.artist||""}function xe(){Ke.manejar(),Ke.actualizar(),Me.pintar()}function Se(r){var v=document.getElementById(r);v&&(r==="af-np"&&(_e(),window.__afNPT&&clearInterval(
window.__afNPT),window.__afNPT=setInterval(_e,1500)),v.classList.add("show"),document.body.style.overflow="hidden")}function Ie(r){var v=document.getElementById(r);v&&(v.classList.remove("show"),document.body.style.overflow=
"",r==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function na(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=
null})),Se("af-inst")}function ha(){document.addEventListener("click",function(r){var v=r.target.closest&&r.target.closest("a.album-art");if(v){r.preventDefault(),Se("af-np");return}if(r.target.closest&&r.target.closest(
"#af-cta-install")){if(r.preventDefault(),j){le(e.radioUrl+"#instalar");return}na();return}if(r.target.closest&&r.target.closest("#af-cta-share")){r.preventDefault(),z();return}if(r.target.closest&&r.target.closest("#af-\
cta-games")){if(r.preventDefault(),ue(e.webGames))return;if(j){le(e.radioUrl+"#juegos");return}Y.open();return}if(r.target.closest&&r.target.closest("#af-cta-ministry")&&ue(e.webMinistry)){r.preventDefault();return}if(r.
target.closest&&r.target.closest("#af-games-x")){r.preventDefault(),Y.close(!0);return}if(r.target.closest&&r.target.closest("#af-games-play")){r.preventDefault();var Q=document.querySelector(".radio-control-play-button");
Q&&Q.click(),setTimeout(Y.sync,250);return}if(r.target.closest&&r.target.closest("#af-prog-chip")){r.preventDefault(),Ee.abrir();return}if(r.target.closest&&r.target.closest("#af-timer-chip")){r.preventDefault();var n=document.
getElementById("af-timer-cancel");n&&(n.hidden=!qe.end),Se("af-timer");return}var b=r.target.closest&&r.target.closest(".af-opt");if(b){q(parseInt(b.getAttribute("data-min"),10));return}if(r.target.closest&&r.target.closest(
"#af-timer-cancel")){N(!1);return}var M=r.target.getAttribute&&r.target.getAttribute("data-close");if(M){Ie(M);return}if(r.target.classList&&r.target.classList.contains("af-overlay")){Ie(r.target.id);return}var D=r.target.
getAttribute&&r.target.getAttribute("data-tab");if(D){document.querySelectorAll(".af-tab").forEach(function(W){W.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(W){W.classList.remove("\
active")}),r.target.classList.add("active");var B=document.querySelector('.af-pane[data-pane="'+D+'"]');B&&B.classList.add("active")}}),document.addEventListener("keydown",function(r){r.key==="Escape"&&(Ie("af-np"),Ie("a\
f-inst"),Ie("af-timer"))})}var Y=(function(){var r=null,v=!1,Q=0;function n(){if(r){var D=ua(),B=document.getElementById("af-games-play");B&&(B.classList.toggle("on",D),B.setAttribute("aria-label",D?"Pausar la radio":"Se\
guir la radio"));var W=we(),_=document.getElementById("af-games-np");_&&(_.querySelector("span").textContent=D?"La radio sigue sonando":"La radio está en pausa",_.querySelector("b").textContent=W.title?W.title+(W.artist?
" · "+W.artist:""):"")}}function b(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(r=r||document.getElementById("af-games"),!(!r||v)){var D=document.getElementById("af-games-frame");
if(!D.firstChild){var B=document.createElement("iframe");B.src=e.gamesUrl,B.title="Juegos del ministerio",B.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),B.setAttribute("allowfu\
llscreen",""),D.appendChild(B)}r.hidden=!1,v=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}n(),clearInterval(Q),Q=setInterval(n,2e3)}}function M(D){if(!(!r||!v)&&
(r.hidden=!0,v=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(Q),Q=0,D))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){v&&
M(!1)}),{open:b,close:M,sync:n}})(),ge=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function se(){for(var r=document.querySelectorAll(".radio-cont\
rol-select-stream"),v=0;v<r.length;v++)for(var Q=document.createTreeWalker(r[v],NodeFilter.SHOW_TEXT,null),n;n=Q.nextNode();){var b=(n.nodeValue||"").trim();if(b){for(var M=0;M<ge.length;M++)if(ge[M][0].test(b)){b!==ge[M][1]&&
(n.nodeValue=ge[M][1]);break}}}}var oe=0;function Ae(r){var v=document.getElementById("af-toast");v&&(v.textContent=r,v.classList.add("show"),clearTimeout(oe),oe=setTimeout(function(){v.classList.remove("show")},3400))}function s(){
var r=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){Ae("Enlace copiado: "+r)},function(){Ae("Comparte: "+r)}):Ae("Compa\
rte: "+r)}function z(){var r={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(r).catch(function(v){(!v||v.name!=="AbortError")&&s()});return}s()}function H(){
ne&&ne.poner();var r=document.querySelector(".public-page .card .card-body.buttons");if(r){document.getElementById("af-next")||(r.insertAdjacentElement("afterbegin",y('<p id="af-next" hidden><span>A continuación</span><b\
></b></p>')),T="",ye()),document.getElementById("af-timer-chip")||(r.appendChild(y('<button id="af-timer-chip" type="button">'+ke+"<span>Temporizador</span></button>")),ie()),document.getElementById("af-prog-chip")||r.appendChild(
y('<button id="af-prog-chip" type="button">'+Ue+"<span>Programación</span></button>"));var v=r.querySelector('a:not([href$=".pls"]) span');v&&v.textContent!=="Historial"&&(v.textContent="Historial")}}var T="";function ye(){
document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(r){return r.json()}).then(function(r){De.poner(r);var v=r&&!(r.live&&r.live.is_live)&&r.playing_next&&r.playing_next.
song,Q=document.getElementById("af-next");if(Q){var n=v?v.title?v.title+(v.artist?" · "+v.artist:""):v.text||"":"";n&&n!==T&&(Q.querySelector("b").textContent=n,T=n),Q.hidden=!n}}).catch(function(){})}var De=(function(){
var r="";function v(Q){var n=Q&&Q.live&&Q.live.is_live,b=n&&Q.now_playing&&Q.now_playing.song||{},M=n&&!/@/.test(Q.live.streamer_name||"")?ze(Q.live.streamer_name):"",D=n?ze(b.title):"",B=n?ze(b.artist):"";(/^en vivo\b/i.
test(D)||D===e.station)&&(D="");var W=n?"v|"+M+"|"+D+"|"+B:"";if(W!==r){r=W,document.documentElement.classList.toggle("af-envivo",!!n);var _=document.querySelector("#af-live b"),V=document.getElementById("af-envivo"),ce=document.
querySelector(".af-np-live b");if(_&&(_.textContent=n?"EN VIVO AHORA":"AL AIRE · 24/7"),ce&&(ce.textContent=n?"EN VIVO AHORA":"AL AIRE"),V&&(V.textContent="",V.hidden=!n,n)){var Te=document.createElement("b");Te.textContent=
D||"Estamos en vivo",V.appendChild(Te);var de=B||M;if(de){var Pe=document.createElement("span");Pe.textContent="con "+de,V.appendChild(Pe)}}document.title=n?"● En vivo: "+(D||M||B||e.station):e.title}}return{poner:v}})();
(function(){if(l||S||!window.fetch)return;var r=Date.now(),v=!1;function Q(){return!Me.sonando()&&!(ne&&ne.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-o\
pen")}function n(){v&&Q()&&!document.hidden&&(v=!1,location.reload())}function b(M){if(!document.hidden){if(v){n();return}Date.now()-r<M||(r=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(D){
return D.ok?D.text():""}).then(function(D){var B=/__afVersion\s*=\s*["']([^"']+)["']/.exec(D);B&&B[1]!==window.__afVersion&&(v=!0,n())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){b(20*
6e4)}),window.addEventListener("pageshow",function(M){b(M.persisted?6e4:20*6e4)}),window.__afMirarVersion=b})();var qe={end:0,iv:0};function ua(){return Me.sonando()}function ia(){for(var r=document.querySelectorAll("aud\
io"),v=0;v<r.length;v++){var Q=r[v];if(Q.getAttribute("src")){var n=!Q.paused;try{Q.pause()}catch{}Q.removeAttribute("src");try{Q.load()}catch{}n&&!Me.sonando()&&Me.play()}}}function la(){Me.sonando()&&Me.pause()}function o(r){
return(r<10?"0":"")+r}function O(r){return r<60?r+" min":Math.floor(r/60)+" h"+(r%60?" "+r%60:"")}function ie(){var r=document.getElementById("af-timer-chip");if(r){var v=r.querySelector("span"),Q=qe.end-Date.now();if(!qe.
end||Q<=0){v.textContent="Temporizador",r.classList.remove("on"),r.setAttribute("aria-label","Temporizador para apagar la radio");return}var n=Math.floor(Q/6e4),b=Math.floor(Q%6e4/1e3);v.textContent="Se apaga en "+n+":"+
o(b),r.classList.add("on"),r.setAttribute("aria-label","La radio se apaga en "+(n+1)+" minutos. Toca para cambiarlo")}}function p(){if(qe.end&&Date.now()>=qe.end){N(!0),la(),Ae("La radio se apagó. ¡Que descanses!");return}
ie()}function q(r){r&&(qe.end=Date.now()+r*6e4,clearInterval(qe.iv),qe.iv=setInterval(p,1e3),ie(),Ie("af-timer"),Ae("La radio se apagará en "+O(r)+"."))}function N(r){qe.end=0,clearInterval(qe.iv),qe.iv=0,ie(),r||(Ie("a\
f-timer"),Ae("Temporizador quitado."))}function J(){se(),H();var r=!1,v=new MutationObserver(function(){r||(r=!0,setTimeout(function(){r=!1,se(),H(),ia(),Me.pintar(),Ke.actualizar()},60))});v.observe(document.querySelector(
".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(ye,3e4),window.addEventListener("pageshow",p),window.addEventListener("focus",p)}document.addEventListener("visibilitychange",function(){
l||S||(document.hidden?($.pause(),ae.pause()):($.play(),a||ae.play(),ye(),p()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",F):F()})();})();