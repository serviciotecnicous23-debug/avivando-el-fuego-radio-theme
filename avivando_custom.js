/* AVIVANDO EL FUEGO · Radio · v36 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var bo=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function ho(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let i of bo)a.save(),a.translate(
i.x,i.y),a.scale(i.e,i.e),a.fill(new Path2D(i.d)),a.restore();return e}function Mn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+bo.map(i=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+i.x+" "+i.y+") scale("+i.e+')" d="'+i.d+'"/>').join("")+"</svg>"}var At="Programado desde la Cabina",Cn=At+" (sin terminar)",Ft="10_Programas",rr={programa:Ft+"/Grabados",jingle:Ft+"/Jingles"},an=1572864,at=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],vo=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],sr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],go=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,yo=e=>`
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
  </div></div>`,dt=e=>String(e).padStart(2,"0"),Fa=e=>Array.isArray(e)?e:e&&e.rows||[],jn=e=>new Promise(a=>setTimeout(a,e)),Gt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Dt=(e,a)=>(e%12||12)+":"+dt(a)+(e<12?" a. m.":" p. m."),_t=e=>Dt(Math.floor(e/100),e%100),ft=e=>Math.floor(e/100)*60+e%100,rn=e=>Math.floor(e/60)*100+e%60,St=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",zt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+dt(e%60)),Qa=e=>e.replace(/\.?$/,"."),Wa=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var lr=(e,a,i)=>e+"-"+dt(a)+"-"+dt(i),xt=e=>{let[a,i,y]=e.split("-").map(Number);return new Date(Date.UTC(a,i-1,y))},it=(e,a)=>{let i=xt(e);return i.setUTCDate(i.getUTCDate()+a),lr(i.getUTCFullYear(),i.getUTCMonth()+1,i.
getUTCDate())},Tt=e=>(xt(e).getUTCDay()+6)%7+1,tn=(e,a)=>e===a?"hoy":e===it(a,1)?"mañana":"el "+at[Tt(e)-1]+" "+nn(e,a),nn=(e,a)=>{let[i,y,s]=e.split("-").map(Number);return s+" de "+vo[y-1]+(a&&Math.abs(xt(a)-xt(e))>26e9?
" de "+i:"")};function Ua(e,a=new Date){let i={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
y=>{i[y.type]=y.value})}catch{return Ua("",a)}return{d:i.year+"-"+i.month+"-"+i.day,m:Number(i.hour)%24*60+Number(i.minute)}}var on=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function qn(e){let a=on.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+vo[Number(a[2])-1]+", "+Dt(Number(a[4]),Number(a[5])):""}function wo(e,a){let i=ft(e.start_time),y=a.m<i?a.d:it(a.d,1);e.start_date&&e.start_date>y&&(y=e.start_date);for(let s=0;s<
8;s++,y=it(y,1)){if(e.end_date&&y>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Tt(y)))return{d:y,m:i}}return null}var Ya=e=>!!e.start_date&&e.start_date===e.end_date;function qt(e,a){let i=_t(
e.start_time),y=(e.days||[]).map(Number).sort();if(Ya(e)){let s=tn(e.start_date,a).replace(/^el /,"");return s.charAt(0).toUpperCase()+s.slice(1)+", "+i}return(!y.length||y.length===7?"Cada día":y.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Wa(y.map(s=>at[s-1])))+", "+i}var ht=e=>Math.round(xt(e)/864e5),Eo=e=>new Date(e*864e5).toISOString().slice(0,10),sn=e=>(e+3)%7+1,$t=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],vt=(e,a)=>(!e.
start_date||a>=ht(e.start_date))&&(!e.end_date||a<=ht(e.end_date))&&$t(e).includes(sn(a));function Lt(e,a,i,y,s){let j=ft(e.start_time),w=ft(i.start_time),c=Math.max(1,a/60-2),b=Math.max(1,y/60-2),u=ht(s.d),p=new Set;for(let T=u-
1;T<u+400;T++)if(vt(e,T))for(let m=-1;m<2;m++){let W=m*1440+w-j;(W>=0?W<c:-W<b)&&vt(i,T+m)&&((T-u)*1440+j>s.m||(T+m-u)*1440+w>s.m)&&p.add(T)}return[...p]}function kn(e,a,i,y){if(!a.length)return[e];if(Ya(e))return[];if(!Ya(
i)){let j=a.map(sn),w=$t(e).filter(c=>!j.includes(c));return w.length?[{...e,days:w}]:[]}let s=[e];for(let j of a){let w=s.pop(),c=Eo(j);if(s.push({...w,end_date:it(c,-1)}),w.end_date&&w.end_date<=c)break;s.push({...w,id:void 0,
start_date:it(c,1)})}return s=s.filter(j=>wo(j,y)),s.length&&(s[0].id=e.id),s}function So(e){let{$:a,I:i,O:y,recordar:s}=e,j="/api/station/"+e.CFG.shortcode+"/",w=(t,d)=>{t.textContent!==d&&(t.textContent=d)},c=(t,d,S)=>{
let A=document.createElement(t);return d&&(A.className=d),S!=null&&(A.textContent=S),t==="button"&&(A.type="button"),A},b="nada",u=[],p=[],T="",m="",W="",C=null,I=null,ge=0,de=40;async function re(){let t=await fetch("/p\
rofile",{credentials:"same-origin"}),d=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!d)throw Object.assign(new Error("sesión"),{cerrada:!0});return W=d[1]}async function O(t,d={},S){let A={Accept:"applicat\
ion/json"},N=!!d.method,le=d.cuerpo;d.json&&(A["Content-Type"]="application/json",le=JSON.stringify(d.json)),N&&(A["X-API-CSRF"]=W||await re());let F=await fetch(j+t,{method:d.method||"GET",headers:A,body:le,cache:"no-st\
ore"});if(F.status===401||F.status===403){if(N&&!S)return W="",O(t,d,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!F.ok){let V=await F.json().catch(()=>null);throw Object.assign(new Error(V&&(V.formatted_message||
V.message)||String(F.status)),{estado:F.status})}return d.crudo?F:F.status===204?null:F.json().catch(()=>null)}async function ae(t,d,S,A){let N=Math.max(1,Math.ceil(t.size/an)),le="cabina-"+Date.now().toString(36)+"-"+t.
size,F=1,V=0,ee=0;for(;F<=N;){let pe=t.slice((F-1)*an,Math.min(t.size,F*an)),ye=new FormData,me={currentDirectory:d,flowChunkNumber:F,flowChunkSize:an,flowCurrentChunkSize:pe.size,flowTotalSize:t.size,flowTotalChunks:N,flowIdentifier:le,
flowFilename:S,flowRelativePath:S};Object.keys(me).forEach(ue=>ye.append(ue,me[ue])),ye.append("file_data",pe,S);try{let ue=await O("files/upload",{method:"POST",cuerpo:ye,crudo:!0});if(F===N){if(ue.status===204){if(++ee>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});F=1;continue}let Je=await ue.json().catch(()=>null);if(!Je||Je.success===!1)throw Object.assign(new Error(Je&&Je.message||"la radio no lo aceptó"),{fijo:!0})}A(
F++/N),V=0}catch(ue){if(ue.cerrada||ue.fijo||navigator.onLine!==!1&&++V>5)throw ue;if(navigator.onLine===!1){A((F-1)/N,"Sin internet: sigo en cuanto vuelva…");let Je=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Je>9e5)throw ue;await jn(1e3)}}else await jn(1200*V)}}}let L=async(t,d)=>Fa(await O("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(S=>String(S.path).
split("/").pop()===d&&S.media&&S.media.id);async function P({blob:t,tipo:d,titulo:S,artista:A,creada:N,ext:le,segundos:F,alir:V}){let ee=new Date(N),pe=""+ee.getFullYear()+dt(ee.getMonth()+1)+dt(ee.getDate())+"-"+dt(ee.getHours())+
dt(ee.getMinutes())+dt(ee.getSeconds())+"_"+Gt(S)+"."+le,ye=rr[d];await ae(t,ye,pe,V),V(1,"Comprobando que llegó entera…");let me=null;for(let ue=0;ue<7&&!me;ue++)ue&&await jn(900*ue),me=await L(ye,pe).catch(Je=>{if(Je.
cerrada)throw Je;return null});if(!me)throw new Error("no aparece en la radio");if(me.size&&Math.abs(me.size-t.size)>4096&&Math.abs((me.media.length||0)-F)>3)throw new Error("llegó incompleta");return me.media.title!==S&&
await O("file/"+me.media.id,{method:"PUT",json:A?{title:S,artist:A}:{title:S}}).catch(()=>{}),b="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(d==="jingle"?"el jingle":"la grabación")+" «"+S+"»",{t:S,
s:Math.round(F)}),{id:me.media.id,t:S,s:F,tipo:d,listas:[]}}let g=t=>t.description===At,D=(t,d)=>!t.end_date||t.end_date>=d,oe=()=>Ua(e.zona()).d,Me=t=>(y.emisiones||[]).find(d=>t>d.en-24e4&&t<Math.max(d.en+24e4,d.fin||0));
function ne(t,d){let S=[],A=new Map,N=F=>!F||!F.title||on.test(F.title),le=(F,V)=>{let ee=N(F)&&V&&Me(V);return N(F)?ee&&ee.t?ee.t+(V-ee.en>24e4?" (sigue)":""):"":F.title};return Fa(d).forEach(F=>{let V=F.recording,ee=Date.
parse(F.timestampStart),pe=F.timestampEnd?Date.parse(F.timestampEnd):0,ye=pe?(pe-ee)/1e3:0;if(!V){(!pe||Date.now()-pe<6e5)&&S.push({k:"b"+F.id,tipo:"vivo",t:pe?"Tu programa de hace un momento":"En vivo ahora",en:ee,s:ye,
espera:pe?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let me=j+"streamer/"+F.streamer.id+"/broadcast/"+F.id;A.set(V.path.split("/").pop(),S.push({k:"b"+F.id,tipo:"\
vivo",en:ee,s:ye,b:F.id,dj:F.streamer.id,peso:V.size,listas:[],t:le(null,ee),toca:me+"/download",ruta:V.path})-1)}),Fa(t).forEach(F=>{let V=String(F.path||""),ee=V.split("/");if(ee[0].toLowerCase()!==Ft.toLowerCase())return;
let pe=ee[ee.length-1],ye=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(pe),me=/^jingles$/i.test(ee[1])?"jingle":/^en_vivo$/i.test(ee[1])?"vivo":"programa",ue=A.get(pe),Je=ue==null?null:S[ue],ta=Je||{k:"m"+F.id,tipo:me,en:ye?
new Date(+ye[1],ye[2]-1,+ye[3],+ye[4],+ye[5]).getTime():(F.uploaded_at||F.mtime||0)*1e3};Je||S.push(ta),Object.assign(ta,{id:F.id,s:F.length||ta.s||0,ruta:V,a:F.artist||"",crudo:ta.tipo==="vivo"&&N(F),t:le(F,ta.en)||ta.t,
toca:j+"file/"+F.id+"/play",listas:(F.playlists||[]).filter(ua=>!ua.folder).map(ua=>ua.id),deCarpeta:(F.playlists||[]).filter(ua=>ua.folder).map(ua=>ua.id)})}),S.forEach(F=>{let V=Ua(e.zona(),new Date(F.en));F.dia=V.d,F.
min=V.m,F.t||(F.t=F.tipo==="vivo"?"En vivo del "+nn(V.d,oe()):"Grabación del "+nn(V.d,oe()),F.sinNombre=!0)}),S.sort((F,V)=>V.en-F.en)}async function K(){for(let t of u.slice()){let d=t.id&&t.crudo&&Me(t.en);if(!(!d||!d.
t)){t.crudo=!1;try{await O("file/"+t.id,{method:"PUT",json:{title:t.t,artist:d.h||e.CFG.station}}),d.ok=1,s()}catch{}}}}let Le=t=>p.filter(d=>d.is_enabled&&g(d)&&(t.listas||[]).includes(d.id)),$e=()=>p.find(t=>t.is_enabled&&
t.is_jingle&&/separador|jingle/i.test(t.name))||p.find(t=>t.is_enabled&&t.is_jingle);async function Oe(t){if(b==="cargando")return I;let d=b;return b="cargando",(!t||d!=="lista")&&Y(),I=(async()=>{try{let[S,A,N]=await Promise.
all([O("files?searchPhrase="+Ft),O("streamers/broadcasts?per_page=200"),O("playlists")]);p=Fa(N),u=ne(S,A),b="lista",He(),K()}catch(S){b=t&&d==="lista"&&!S.cerrada?"lista":S.cerrada?"cerrada":"error"}Y()})(),I}function Ye(t){
let d=Ua(e.zona()),S=[];return Le(t).forEach(A=>(A.schedule_items||[]).filter(N=>D(N,d.d)).forEach(N=>{let le=qt(N,d.d),F=!Ya(N)&&S.find(V=>V.l===A&&V.t===le);F?F.xs.push(N):S.push({l:A,t:le,xs:[N],no:""})})),S.forEach(A=>{
let N=A.xs[0],le=[],F=Math.max(...A.xs.map(V=>V.start_date?ht(V.start_date):0));if(!Ya(N))for(let V=ht(d.d)+(d.m>=ft(N.start_time)?1:0);V<F&&le.length<3;V++)$t(N).includes(sn(V))&&!A.xs.some(ee=>vt(ee,V))&&le.push(tn(Eo(
V),d.d));le.length&&(A.no=", menos "+Wa(le))}),S}function He(){if(Be)return;let t=it(oe(),-1);p.filter(d=>d.description===Cn||g(d)&&(d.num_songs===0||Array.isArray(d.schedule_items)&&d.schedule_items.every(S=>S.end_date&&
S.end_date<t))).forEach(d=>{p=p.filter(S=>S!==d),O("playlist/"+d.id,{method:"DELETE"}).catch(()=>{})})}let Be=0,Ge=(t,d)=>({name:t,description:Cn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,
weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:["interrupt","single_track"],schedule_items:d}),ie=t=>t.map(({id:d,start_time:S,end_time:A,start_date:N,end_date:le,days:F})=>({
...d?{id:d}:{},start_time:S,end_time:A,start_date:N||null,end_date:le||null,days:(F||[]).map(Number),loop_once:!1}));async function Ne(t,d){Be++;try{if(!t.id)throw new Error("La radio todavía lo está guardando. Espera un\
os minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let F=Me(t.en);await O("file/"+t.id,{method:"PUT",json:{title:t.t,artist:t.a&&!on.test(t.a)?t.a:F&&F.h||e.CFG.station}}),t.sinNombre=t.crudo=!1}let S=Le(t)[0],A=Ua(
e.zona());if(S){let F=await O("playlist/"+S.id),V=(F.schedule_items||[]).flatMap(ee=>kn(ee,Lt(ee,t.s,d,t.s,A),d,A)).concat([d]);await O("playlist/"+S.id,{method:"PUT",json:{schedule_items:ie(V),backend_options:["interrup\
t","single_track"],is_enabled:!0}}),await Te(S.id,V.length);return}let N=await O("playlists",{method:"POST",json:Ge(t.t,ie([d]))}),le=N&&(N.id||N.data&&N.data.id);if(!le){let F=Fa(await O("playlists")).filter(V=>V.description===
Cn&&V.name===t.t&&!Number(V.num_songs)).pop();le=F&&F.id}if(!le)throw new Error("La radio no creó el horario.");try{await Te(le,1),await O("file/"+t.id,{method:"PUT",json:{playlists:t.listas.concat([le])}}),await O("pla\
ylist/"+le,{method:"PUT",json:{is_enabled:!0,description:At}});let F=await Te(le,1);if(!F.is_enabled||!Number(F.num_songs))throw new Error("La radio no guardó el horario.")}catch(F){throw await O("playlist/"+le,{method:"\
DELETE"}).catch(()=>{}),F}}finally{Be--}}async function Te(t,d){let S=await O("playlist/"+t);if((S.schedule_items||[]).length<d)throw new Error("La radio no guardó la hora.");return S}async function H(t,d){Be++;try{let S=await O(
"playlist/"+t.id),A=d(S.schedule_items||[]);A.length?await O("playlist/"+t.id,{method:"PUT",json:{schedule_items:ie(A)}}):await O("playlist/"+t.id,{method:"DELETE"})}catch(S){if(S.estado!==404)throw S}finally{Be--}}async function ce(t,d){
let S=$e()||await O("playlists").then(N=>(p=Fa(N),$e()));if(!S)throw new Error("No encuentro la lista de separadores.");let A=(t.listas||[]).filter(N=>N!==S.id);d&&A.push(S.id),await O("file/"+t.id,{method:"PUT",json:{playlists:A}}),
t.listas=A}let G=null,Ee="semana",De=[6],Pe=!1,Ce=null;function ra(t){G=t;let d=Ua(e.zona());Ce=null,Pe=!1,Ee="semana",De=[Tt(d.d)],a("ponle-f").min=d.d,a("ponle-f").value=it(d.d,1),a("ponle-h").value||(a("ponle-h").value=
"19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(ia),J(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus(
{preventScroll:!0})}function ia(){a("ponle").hidden||(a("ponle").hidden=!0,G=null,e.tapar(!1),e.atras.cerrar(ia))}function fa(){let[t,d]=(a("ponle-h").value||"").split(":").map(Number),S=a("ponle-f").value;if(isNaN(t)||isNaN(
d))return{falta:"Elige la hora."};if(Ee==="vez"&&!S)return{falta:"Elige el día."};if(Ee==="semana"&&!De.length)return{falta:"Elige al menos un día de la semana."};let A=Ua(e.zona()),N=t*60+d,le=Math.min(1435,Math.max(5,
Math.ceil((G.s/60+1)/5)*5)),F={start_time:rn(N),end_time:rn((N+le)%1440),start_date:null,end_date:null,days:Ee==="semana"?De.slice().sort():[]};if(Ee==="vez"){if(S<A.d||S===A.d&&N<=A.m)return{falta:"Esa hora ya pasó. Eli\
ge otra."};F.start_date=F.end_date=S}else(A.m-N+1440)%1440<=le&&(F.start_date=A.m>=N?it(A.d,1):A.d);return{x:F}}function J(){if(!G)return;let t=oe(),d=a("ponle-ya"),S=Ye(G);w(a("ponle-n"),"«"+G.t+"» · "+St(G.s)),d.textContent=
"",d.hidden=!S.length,S.forEach(ye=>{let me=c("li"),ue=c("button","cb-redondo"),Je=ye.xs.map(ta=>ta.id);ue.innerHTML=i.quitar,ue.setAttribute("aria-label","Quitar "+ye.t),ue.disabled=Pe,ue.onclick=()=>ke(async()=>(await H(
ye.l,ta=>ta.filter(ua=>!Je.includes(ua.id))),e.hizo("quito","Quitó una hora de «"+G.t+"»: "+ye.t,{t:G.t}),"Listo: ya no sale a esa hora.")),me.append(c("span","",ye.t+ye.no),ue),d.appendChild(me)}),a("ponle").querySelectorAll(
"[data-cada]").forEach(ye=>ye.setAttribute("aria-pressed",String(ye.dataset.cada===Ee))),a("ponle-fl").hidden=Ee!=="vez",a("ponle-d").hidden=Ee!=="semana",a("ponle-d").querySelectorAll("button").forEach(ye=>ye.setAttribute(
"aria-pressed",String(De.includes(Number(ye.dataset.d)))));let A=fa(),N=a("ponle-dice"),le=a("ponle-si");if(le.disabled=Pe||!!A.falta,w(le,Pe?"Guardando…":Ce?A.x&&Ya(A.x)&&!Ya(Ce[0].y[0])?"Cambiar ese día":"Cambiarlo \
por este":S.length?"Agregar esta hora":"Programar"),Pe)return;if(Ce){w(N,X(A.x)),N.dataset.tono="ojo";return}if(N.dataset.tono=A.falta?"ojo":"",A.falta){w(N,A.falta);return}let F=Ua(e.zona()),V=wo(A.x,F),ee=new Date().getTimezoneOffset()!==
se()?", hora de la radio":"",pe=Ee==="vez"?tn(A.x.start_date,F.d):Ee==="dia"?"todos los días":A.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Wa(A.x.days.map(ye=>at[ye-1]));w(N,Qa("Sale "+pe+" a las "+_t(A.x.start_time)+
ee)+(Ee!=="vez"&&V?" La próxima: "+tn(V.d,F.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function Se(t,d){let S=Ua(e.zona()),A=[];for(let N of p){if(!N.is_enabled||!g(N)||(t.listas||[]).includes(N.
id))continue;let le=(u.find(V=>(V.listas||[]).includes(N.id))||{}).s||Number(N.total_length)||3600,F=(N.schedule_items||[]).filter(V=>D(V,S.d)&&Lt(V,le,d,t.s,S).length);F.length&&A.push({l:N,s:le,y:F})}return A}function X(t){
let d=Ua(e.zona()),S=ee=>ee.replace(/^./,pe=>pe.toLowerCase()),A="«"+Ce[0].l.name+"»",{s:N,y:le}=Ce[0];if(Ce.length>1)return"A esa hora ya salen "+Wa(Ce.map(ee=>"«"+ee.l.name+"»"))+". Si lo cambias, "+(Ya(t)?"ese día\
 sale este en su lugar.":"este ocupa su lugar.");if(Ya(le[0]))return A+" ya está para "+Qa(S(qt(le[0],d.d)))+" Si lo cambias, no sale.";if(Ya(t))return"A esa hora ya sale "+A+". Si lo cambias, ese día sale este y despué\
s "+A+" sigue como siempre.";let F=[...new Set(le.flatMap(ee=>Lt(ee,N,t,G.s,d).map(sn)))].sort(),V=Ce[0].l.schedule_items.some(ee=>D(ee,d.d)&&kn(ee,Lt(ee,N,t,G.s,d),t,d).length);return"A esa hora ya sale "+A+", "+Qa(S(qt(
le[0],d.d)))+" Si lo cambias, "+(V?"ya no sale a esa hora"+(F.length>6?"":" los "+Wa(F.map(ee=>at[ee-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function se(){let t=new Date,d=Ua(e.zona(),t),S=xt(d.d).getTime()+d.m*
6e4;return Math.round((Math.floor(t/6e4)*6e4-S)/6e4)}async function ke(t){Pe=!0,J();let d="",S=!1;try{d=await t()}catch(N){S=!0,N.cerrada?(ca(),d="Entra al panel de la radio y vuelve a intentar."):d=/^(La radio|No encuentro)/.
test(N.message)?N.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let A=G&&G.k;return await Oe(!0),Pe=!1,Ce=null,A&&(G=u.find(N=>N.k===A)||G),J(),G&&(w(a("ponle-dice"),d),a("ponle-dice").
dataset.tono=S?"mal":"bien"),!S}function r(){let t=fa();if(t.falta||!G)return;let d=G,S=t.x,A=Ua(e.zona()),N=Le(d).flatMap(ee=>ee.schedule_items||[]).filter(ee=>D(ee,A.d)&&Lt(ee,d.s,S,d.s,A).length),le=N.length>0&&(Ya(S)||
$t(S).every(ee=>N.some(pe=>!Ya(pe)&&$t(pe).includes(ee))));if(!Ce){let ee=Se(d,S);if(ee.length){Ce=ee,J();return}if(le){w(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let F=Ce||
[],V=a("ponle-nn").value.trim();d.sinNombre&&V&&(d.t=V),ke(async()=>{le||await Ne(d,S);for(let{l:ee,s:pe}of F)await H(ee,ye=>ye.flatMap(me=>kn(me,Lt(me,pe,S,d.s,A),S,A)));return e.hizo("programo","Programó «"+d.t+"»: "+
qt(S,oe()),{t:d.t}),Qa("Listo. "+qt(S,oe()))}).then(ee=>{ee&&(ia(),ze(Qa("«"+d.t+"» quedó programado: "+qt(S,oe()).replace(/^./,pe=>pe.toLowerCase()))))})}at.forEach((t,d)=>{let S=c("button","",t.slice(0,2).replace(/^./,
A=>A.toUpperCase()));S.dataset.d=d+1,S.setAttribute("aria-label",t),S.onclick=()=>{De=De.includes(d+1)?De.filter(A=>A!==d+1):De.concat([d+1]),Ce=null,J()},a("ponle-d").appendChild(S)}),a("ponle").querySelectorAll("[data-\
cada]").forEach(t=>{t.onclick=()=>{Ee=t.dataset.cada,Ce=null,J()}}),["ponle-f","ponle-h"].forEach(t=>{a(t).oninput=a(t).onchange=()=>{Ce=null,J()}}),a("ponle-no").onclick=ia,a("ponle-si").onclick=r,a("ponle").addEventListener(
"click",t=>{t.target.id==="cb-ponle"&&ia()});let x=null;function U(){let t=x;if(t){x=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),Y()}}function E(t){if(x&&x.k===t.k){x.a.paused?
x.a.play().catch(()=>{}):x.a.pause(),Y();return}U();let d=e.motor(),S=new Audio,A=d.createGain();d.createMediaElementSource(S).connect(A),A.connect(e.casa()),S.src=t.toca;let N=x={k:t.k,a:S,g:A,t:0,s:t.s};S.onended=U,S.onplay=
S.onpause=()=>{x===N&&Y()},S.onerror=()=>{x===N&&(U(),O("playlists").then(()=>ze("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),le=>{le.cerrada&&(b="cerrada",Y())}))},N.t=setInterval(_e,250),S.play().catch(()=>{}),
Y()}let we=!1,_e=()=>{if(!x)return;let t=a("mis-l").querySelector(".cb-mi-oye");if(!t)return;let d=isFinite(x.a.duration)&&x.a.duration?x.a.duration:x.s||1;we||(t.querySelector("input").value=Math.round(x.a.currentTime/d*
1e3)),w(t.querySelector("small"),zt(x.a.currentTime)+" de "+zt(d))};function ze(t,d){C={t,mal:d},clearTimeout(ge),ge=setTimeout(()=>{C=null,Y()},9e3),Y(),a("mis").hidden&&e.contarle(t,!d)}function ca(){e.hoja("Entra al p\
anel de la radio","<p>Tu sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open(
"/login","_blank","noopener"),e.cerrarHoja()},"fuerte"]])}function aa(t){t&&(m=t,T=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(la),a("mis-x").focus({preventScroll:!0})),de=40,e.grabadora().refrescar(),
Oe(b==="lista"&&!t),t&&b!=="lista"&&(a("mis-l").scrollTop=0)}function la(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(la))}let o=(t,d,S)=>{let A=c("button",S||"cb-suave",t);return A.onclick=d,A},
B=t=>[t.sinNombre?"":t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":"Grabado",(t.dia===oe()?"hoy, ":t.sinNombre?at[Tt(t.dia)-1]+", ":at[Tt(t.dia)-1]+" "+nn(t.dia,oe())+", ")+Dt(Math.floor(t.min/60),t.min%60),t.s?St(
t.s):""].filter(Boolean).join(" · ");function fe(t){let d=c("li"),S=c("div","cb-mi"),A=x&&x.k===t.k,N=c("button","cb-mi-t");if(d.dataset.k=t.k,d.dataset.tipo=t.tipo,N.append(c("b","",t.t),c("small","",B(t))),t.espera)return d.
classList.add("cb-espera"),N.append(c("small","",t.espera)),N.disabled=!0,S.append(N),d.append(S),d;let le=c("button","cb-redondo cb-oir"),F=c("button","cb-redondo cb-mi-m"),V=m===t.k,ee=()=>{m=V?"":t.k,Y()};if(le.innerHTML=
A&&!x.a.paused?i.pausa:i.play,le.setAttribute("aria-label",(A&&!x.a.paused?"Pausar «":"Oír «")+t.t+"»"),le.onclick=()=>E(t),N.setAttribute("aria-expanded",String(V)),N.onclick=ee,F.innerHTML=i.puntos,F.setAttribute("\
aria-label","Más opciones de «"+t.t+"»"),F.setAttribute("aria-expanded",String(V)),F.onclick=ee,S.append(le,N,F),d.append(S),A){let ye=c("div","cb-mi-oye"),me=c("input");me.type="range",me.min=0,me.max=1e3,me.value=0,
me.setAttribute("aria-label","Por dónde va"),me.oninput=()=>{we=!0},me.onchange=()=>{we=!1;let ue=x&&isFinite(x.a.duration)?x.a.duration:t.s;x&&(x.a.currentTime=me.value/1e3*ue)},ye.append(me,c("small","","0:00")),d.append(
ye)}let pe=c("div","cb-mi-f");if(t.tipo==="jingle"){let ye=$e(),me=!!ye&&(t.listas.includes(ye.id)||(t.deCarpeta||[]).includes(ye.id)),ue=o("Suena entre canciones",()=>q(ue,async()=>(await ce(t,!me),e.hizo("lista","«"+t.
t+"» "+(me?"ya no suena":"suena")+" entre canciones",{t:t.t}),me?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),Je=e.mesa().tieneSep(t.id),ta=o("En mis separadores",()=>{if(Je)e.
mesa().quitarSep(t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){ze("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}Y()});ue.setAttribute("aria-pressed",String(
me)),ta.setAttribute("aria-pressed",String(Je)),pe.append(ue,ta)}else{let ye=Ye(t),me=o("",()=>ra(t));me.innerHTML=i.hora,me.append(c("span","",ye.length?Wa(ye.slice(0,2).map((ue,Je)=>Je?ue.t.toLowerCase():ue.t))+(ye.length>
2?" y más":""):"Programar")),me.setAttribute("aria-label",ye.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),me.setAttribute("aria-pressed",String(!!ye.length)),pe.append(me)}if(d.append(pe),V){let ye=c(
"div","cb-mi-mas"),me=t.id?{id:t.id,t:t.t,a:t.a&&!on.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;me&&ye.append(o("Cambiar el nombre",()=>R(t)),o("Poner en mi fila",()=>{e.mesa().meter(me),ze("«"+t.t+"» está e\
n tu fila de música.")}));let ue=c("a","cb-suave","Descargar");ue.href=t.toca,ue.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),ye.append(ue,o("Borrar",()=>Z(t))),d.append(ye)}return d}
function h(t){let d=c("li","cb-local"),S=c("div","cb-mi"),A=c("button","cb-mi-t"),N=t.trabajo;if(A.append(c("b","",t.t),c("small","",N?N.t:"Solo en este equipo · "+St(t.s)+(t.cortada?" · se cerró la página mientras grab\
abas":""))),A.onclick=()=>e.grabadora().abrir(t.id),S.append(A,o(N&&!N.mal?"Ver":"Abrir",A.onclick,"cb-fuerte")),d.append(S),N&&!N.mal){let le=c("i","cb-progreso"),F=c("b");F.style.transform=`scaleX(${N.n||0})`,le.append(
F),d.append(le)}return d}async function q(t,d){t.disabled=!0;try{let S=await d();await Oe(!0),ze(S)}catch(S){t.disabled=!1,S.cerrada?ca():ze("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function R(t){e.hoja("\
Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let S=a(
"nuevo").value.trim();S&&(e.cerrarHoja(),q({},async()=>{await O("file/"+t.id,{method:"PUT",json:{title:S}});for(let A of Le(t))await O("playlist/"+A.id,{method:"PUT",json:{name:S}});return e.mesa().renombrar(t.id,S),"Aho\
ra se llama «"+S+"»."}))},"fuerte"]]);let d=a("nuevo");d.value=t.t,d.focus({preventScroll:!0}),d.select(),d.onkeydown=S=>{S.key==="Enter"&&a("hoja-b").lastChild.click()}}function Z(t){let d=Ye(t),S=c("p","","Se borra d\
e la radio y no se puede recuperar."+(d.length?Qa(" También deja de salir: "+Wa(d.map(A=>A.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",S.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),x&&x.k===t.k&&U(),q({},async()=>{
for(let A of Le(t))await O("playlist/"+A.id,{method:"DELETE"});return t.id&&await O("file/"+t.id,{method:"DELETE"}),t.b&&await O("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&e.mesa().olvidar(t.id),e.hizo("\
borro","Borró «"+t.t+"» de la radio",{t:t.t}),m="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function Y(){let t=e.grabadora()?e.grabadora().piezas():[],d=a("a-mis-t"),S=t.find(ue=>ue.trabajo&&
!ue.trabajo.mal);if(w(d,S?S.trabajo.t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").
dataset.falta=S?"sube":String(!!t.length),a("mis").hidden)return;let A=a("mis-l"),N=a("mis-f"),le=a("mis-dice"),F=A.scrollTop,V=b==="lista"||b==="cargando"&&u.length,ee=document.activeElement&&A.contains(document.activeElement)?
[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),le.textContent="",C){let ue=c("p","cb-aviso",C.t);ue.dataset.tono=C.mal?"mal":
"bien",le.append(ue)}if(!V)if(le.append(c("p","",b==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":b==="error"?"No se pudo traer la lista. Revisa el inte\
rnet y vuelve a intentar.":"Trayendo tus programas de la radio…")),b==="cerrada"){let ue=c("a","cb-fuerte","Entrar al panel");ue.href="/login",ue.target="_blank",ue.rel="noopener",le.append(ue,o("Ya entré",()=>Oe()))}else
b==="error"&&le.append(o("Intentar otra vez",()=>Oe()));let pe=ue=>Ye(ue).length>0||ue.tipo==="jingle"&&$e()&&(ue.listas||[]).includes($e().id),ye=(ue,Je)=>!Je||(Je==="hora"?pe(ue):ue.tipo===Je),me=V?u.filter(ue=>ye(ue,T)):
[];if(N.textContent="",N.hidden=!V||!u.length,sr.forEach(([ue,Je])=>{let ta=u.filter(Sa=>ye(Sa,ue)).length;if(ue&&!ta&&T!==ue)return;let ua=o(Je+" "+ta,()=>{T=ue,de=40,A.scrollTop=0,Y()},"");ua.setAttribute("aria-pressed",
String(T===ue)),N.append(ua)}),A.textContent="",T||t.forEach(ue=>A.append(h(ue))),me.slice(0,de).forEach(ue=>A.append(fe(ue))),me.length>de){let ue=c("li");ue.append(o("Ver más",()=>{de+=40,Y()})),A.append(ue)}if(V&&!me.
length&&!t.length&&A.append(c("li","cb-vacio",T?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),w(a("mis-cuenta"),V?"Están en la r\
adio, en la carpeta «"+Ft+"»":""),A.scrollTop=F,_e(),ee){let ue=[...A.children].find(ta=>ta.dataset.k===ee[0]),Je=ue&&[...ue.querySelectorAll("button")].find(ta=>ta.className===ee[1]);Je&&Je.focus({preventScroll:!0})}}
a("a-mis").onclick=a("para-mis").onclick=()=>aa(),a("mis-x").onclick=la,a("mis").addEventListener("click",t=>{t.target.id==="cb-mis"&&la()}),a("mis-graba").onclick=()=>{la(),e.grabar()},document.addEventListener("visibil\
itychange",()=>{!document.hidden&&!a("mis").hidden&&b==="cerrada"&&Oe()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&b==="lista"&&u.some(t=>t.espera)&&a("ponle").hidden&&!x&&Oe(!0)},2e4),setTimeout(()=>{(y.emisiones||
[]).some(t=>t.t&&!t.ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&b==="nada"&&Oe(!0)},8e3);function je(t,d,S,A){let N="«"+d.titulo+"» quedó guardado en la radio."+(A||"");S?(aa("m"+t.id),Oe().then(()=>ze(N,!!A))):
(e.contarle(N,!A),a("mis").hidden||Oe(!0))}async function v(t){aa(),b!=="lista"&&(b==="cargando"?await I:await Oe());let d=u.find(A=>A.id===t);if(!d)throw Object.assign(new Error("no"),{motivo:"no"});m=d.k,E(d);let S=[...a(
"mis-l").children].find(A=>A.dataset.k===d.k);return S&&S.scrollIntoView({block:"center"}),!0}return{abrir:aa,cerrar:la,pide:O,enviar:ae,buscar:L,oirlo:v,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:P,entreCanciones:ce,
guardado:je,entrar:ca,pintar:Y,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(la(),!0):(ia(),!0),_:()=>({estado:b,items:u.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.id||null,s:Math.round(t.s),horas:Le(t).length})),
filtro:T,oye:x?x.k:""})}}var Ln=1.4,To=3,Qt=12,Mt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Ao=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
zn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),cr=e=>e.charAt(0).toUpperCase()+e.slice(1),ur=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Mo=e=>cr(ur.reduce((a,[i,y])=>a.replace(i,y),e)),Co=e=>e+(e===1?" canción":" canciones"),xn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],dr=e=>{let a=xn.find(([i])=>i.test(e));
return a?a[1]:e},Dn='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',_n='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',jo=e=>`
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
    </section>`,qo=e=>`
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
    <div class="cb-bib-aire">${Dn}${_n}</div>
  </div></div>`;function zo(e){let{$:a,I:i,CFG:y,O:s,recordar:j,motor:w,limpiarTitulo:c,movil:b}=e,u="/api/station/"+y.shortcode+"/",p=f=>f.f?f.u||(f.u=URL.createObjectURL(f.f)):u+"file/"+f.id+"/play",T=(f,k,Q)=>{let he=document.
createElement(f);return k&&(he.className=k),Q!=null&&(he.textContent=Q),f==="button"&&(he.type="button"),he},m=(f,k)=>{f.textContent!==k&&(f.textContent=k)},W=null,C,I,ge,de,re,O,ae,L=null,P=!1,g=!1,D=1,oe=0,Me=0,ne=(s.fila||
[]).slice(),K=ne.length?0:-1,Le=(f,k)=>(f==null?k:f)/100,$e=(f,k,Q)=>{let he=W.currentTime,Re=f.gain,qe=Re.value;Re.cancelScheduledValues(he),Re.setValueAtTime(qe,he),Re.linearRampToValueAtTime(k,he+Q)};function Oe(f){W=
f.ctx,C=f.G(Le(s.volMus,60)),I=f.G(1),ge=f.G(Le(s.volSep,80)),C.connect(I),[I,ge].forEach(Q=>{Q.connect(f.maestro),Q.connect(f.casa)});let k=(Q,he)=>{let Re=new Audio,qe=f.G(he);Re.preload="auto",W.createMediaElementSource(
Re).connect(qe),qe.connect(Q);try{Re.load()}catch{}return{a:Re,g:qe,m:null,src:"",t:0,espera:!1}};de=k(C,0),re=k(C,0),O=k(ge,1),ae=k(f.casa,1),[de,re].forEach(Q=>{Q.a.addEventListener("timeupdate",()=>{Q===L&&!Q.a.loop&&
!Q.a.paused&&!P&&Ye()&&Q.a.duration>20&&Q.a.duration-Q.a.currentTime<Ln+.8&&Be(K+1)}),Q.a.addEventListener("ended",()=>{Q===L&&ce()}),Q.a.addEventListener("error",()=>{Q===L&&Q.src&&Q.m&&G(Q)}),["playing","pause","waitin\
g"].forEach(he=>Q.a.addEventListener(he,()=>{Q===L&&(Q.espera=he==="waiting",la())}))}),O.a.addEventListener("ended",()=>{oe=0,Y()}),O.a.addEventListener("error",()=>{!oe||!O.src||(oe=0,Y(),Je())}),ae.a.addEventListener(
"ended",()=>xe())}let Ye=()=>s.sola!==!1&&!!ne[K+1]&&!e.hablaLuego(),He=()=>!!(L&&L.m&&!L.a.paused&&!L.a.ended);function Be(f){let k=ne[f];if(!k)return;w(),xe(),e.empieza();let Q=L===de?re:de,he=L,Re=He();clearTimeout(Q.
t),P=g=!1,he&&(clearTimeout(he.t),$e(he.g,0,Re?Ln:.04),he.t=setTimeout(()=>{he.a.pause(),he.m=null,Ne()},Re?Ln*1e3+80:60)),L=Q,K=f,Q.m=k,Q.espera=!0;let qe=p(k);Q.src!==qe||Q.a.error?(Q.src=qe,Q.a.src=qe):Q.a.currentTime>
.2&&(Q.a.currentTime=0),Q.a.loop=Ge(),$e(Q.g,1,Re?.5:.05);let Ze=Q.a.play();Ze&&Ze.catch(()=>{Q===L&&la()}),o(),he||setTimeout(Ne,1500)}let Ge=()=>!!s.repite&&!e.hablaLuego();function ie(){L&&(L.a.loop=Ge()),la()}function Ne(){
if(!W||!L)return;let f=L===de?re:de,k=ne[K+1];if(!k||!f.a.paused)return;let Q=p(k);f.src!==Q&&(f.src=Q,f.a.src=Q)}function Te(){if(He()&&!P){let f=L;clearTimeout(f.t),$e(f.g,0,.12),f.t=setTimeout(()=>f.a.pause(),140);return}
if(L&&L.m&&L.m===ne[K]&&!L.a.ended&&!L.a.error){w(),e.empieza(),clearTimeout(L.t),P=!1,$e(L.g,1,.15);let f=L.a.play();f&&f.catch(()=>{}),la();return}Be(Math.max(K,0))}function H(){if(!He()||P)return;let f=L;P=!0,clearTimeout(
f.t),$e(f.g,0,To),f.t=setTimeout(()=>{f.a.pause(),f.m=null,P=!1,ne[K+1]&&K++,o(),e.sinMusica()},To*1e3+60),la()}function ce(){if(Ye()){Be(K+1);return}L.m=null,ne[K+1]?K++:g=!0,o(),e.sinMusica()}function G(f){let k=f.m;if(f.
m=null,f.src="",Ee="«"+k.t+"» no se pudo tocar.",De=Date.now()+6e3,k.id&&Je(),o(),e.hablaLuego()){e.sinMusica();return}s.sola!==!1&&ne[K+1]&&d.e!=="cerrada"&&setTimeout(()=>{!He()&&ne[K+1]&&Be(K+1)},900)}let Ee="",De=0;
function Pe(){if(xe(),He()){clearTimeout(L.t),P=!1,$e(L.g,0,.2);let f=L;f.t=setTimeout(()=>f.a.pause(),230)}oe&&(oe=0,O.a.pause(),Y())}let Ce=!1,ra=!1;function ia(f){if(ra=f,!W)return;let k=Math.min(f&&s.baja!==!1?.18:1,
oe?.3:1,Ce?.3:1);k!==D&&(I.gain.setTargetAtTime(k,W.currentTime,k<D?Ce?.03:.09:.5),D=k);let Q=Le(s.volSep,80)*(f&&s.baja!==!1?.5:1);Q!==fa&&(ge.gain.setTargetAtTime(Q,W.currentTime,.1),fa=Q)}let fa=-1,J=f=>{Ce!==f&&(Ce=f,
ia(ra))};function Se(){if(!He()||P)return;let f=L;P=!0,clearTimeout(f.t),$e(f.g,0,1.3),f.t=setTimeout(()=>{f.a.pause(),P=!1,la(),e.sinMusica()},1360),la()}function X(){if(!He()||P)return!1;let f=L,k=f.a,Q=performance.now(),
he=1500;P=!0,clearTimeout(f.t);let Re=ha=>{k.preservesPitch=k.webkitPreservesPitch=k.mozPreservesPitch=ha};Re(!1);let qe=W.currentTime,Ze=f.g.gain;Ze.cancelScheduledValues(qe),Ze.setValueAtTime(Ze.value,qe),Ze.setValueAtTime(
1,qe+he/1e3-.35),Ze.linearRampToValueAtTime(0,qe+he/1e3);let ma=setInterval(()=>{let ha=(performance.now()-Q)/he;if(ha<1&&L===f&&P){try{k.playbackRate=Math.max(.07,Math.pow(1-ha,1.25))}catch{}return}clearInterval(ma);try{
k.playbackRate=1}catch{}Re(!0),!(ha<1)&&(k.pause(),f.m=null,P=!1,ne[K+1]&&K++,o(),e.sinMusica())},16);return la(),!0}function se(){let f=ne[K];return He()&&!P?f:!f||g||f.id&&d.e==="cerrada"?null:(Te(),f)}let ke=()=>{ne[K+
1]&&Be(K+1)},r=()=>{s.fila=ne.filter(f=>f.id).slice(0,80).map(({id:f,t:k,a:Q,s:he,art:Re})=>({id:f,t:k,a:Q,s:he,art:Re})),j()};function x(f){ne.push(f),K<0?K=0:g&&!He()&&(K=ne.length-1,g=!1),r(),Ne(),o()}function U(f){for(let k of f){
if(k.type&&!/^(audio|video)\//.test(k.type))continue;let Q={f:k,t:c(k.name.replace(/\.[^.]+$/,""))||k.name,a:"De este equipo",s:0},he=new Audio;he.preload="metadata",he.onloadedmetadata=()=>{isFinite(he.duration)&&(Q.s=he.
duration,o()),he.removeAttribute("src")},he.src=p(Q),x(Q)}}function E(f){let k=ne[f];if(k){if(L&&L.m===k){let Q=L;clearTimeout(Q.t),P=!1,$e(Q.g,0,.3),Q.m=null,Q.t=setTimeout(()=>{Q.a.pause(),He()||e.sinMusica()},320)}ne.
splice(f,1),k.u&&setTimeout(()=>URL.revokeObjectURL(k.u),800),(f<K||K>=ne.length)&&(K=ne.length?Math.max(K-1,0):-1),r(),o()}}function we(f,k){if(k<0||k>=ne.length||k===f)return;let Q=ne[K],[he]=ne.splice(f,1);ne.splice(k,
0,he),K=ne.indexOf(Q),r(),Ne(),aa()}let _e=f=>we(f,f<K?K:K+1),ze=!1;function ca(f,k,Q){if(f.button)return;f.preventDefault();let he=f.currentTarget,Re=[...a("lista").children],qe=Re.length>1?Math.abs(Re[1].offsetTop-Re[0].
offsetTop):k.offsetHeight,Ze=f.clientY,ma=Q;ze=!0;try{he.setPointerCapture(f.pointerId)}catch{}k.classList.add("cb-lleva");let ha=Ia=>{let Da=Ia.clientY-Ze;k.style.transform=`translateY(${Da}px)`,ma=Math.max(0,Math.min(Re.
length-1,Q+Math.round(Da/qe))),Re.forEach((Ba,Ja)=>{Ba!==k&&(Ba.style.transform=Ja>Q&&Ja<=ma?`translateY(${-qe}px)`:Ja<Q&&Ja>=ma?`translateY(${qe}px)`:"")})},Ca=()=>{he.removeEventListener("pointermove",ha),ze=!1,ma!==Q?
we(Q,ma):aa()};he.addEventListener("pointermove",ha),he.addEventListener("pointerup",Ca,{once:!0}),he.addEventListener("pointercancel",Ca,{once:!0})}function aa(){if(ze)return;let f=a("lista");f.textContent="",ne.forEach(
(Q,he)=>{let Re=T("li",he===K?"on":he<K?"ya":""),qe=T("button","cb-mango"),Ze=T("button","cb-cancion"),ma=T("button","cb-x"),ha=T("span"),Ca=he===K?"Ahora":he===K+1?"Sigue":"";qe.innerHTML=i.mango,qe.setAttribute("aria-l\
abel","Mover «"+Q.t+"»: arrastra, o usa las flechas"),qe.onpointerdown=Da=>ca(Da,Re,he),qe.onkeydown=Da=>{let Ba=Da.key==="ArrowUp"?-1:Da.key==="ArrowDown"?1:0;if(!Ba)return;Da.preventDefault(),we(he,he+Ba);let Ja=f.children[Math.
max(0,Math.min(ne.length-1,he+Ba))];Ja&&Ja.firstChild.focus()};let Ia=T("small","",[Q.a,Q.s?Mt(Q.s):""].filter(Boolean).join(" · "));if(Ca&&Ia.prepend(T("em","",Ca)),ha.append(T("b","",Q.t),Ia),Ze.append(ha),Ze.setAttribute(
"aria-label","Tocar ya «"+Q.t+"»"),Ze.onclick=()=>Be(he),ma.innerHTML=i.quitar,ma.setAttribute("aria-label","Quitar «"+Q.t+"» de la fila"),ma.onclick=()=>E(he),Re.append(qe,Ze),!Ca&&ne.length>2){let Da=T("button","cb\
-luego-b","Que siga");Da.setAttribute("aria-label","Que «"+Q.t+"» sea la que sigue"),Da.onclick=()=>_e(he),Re.append(Da)}Re.append(ma),f.appendChild(Re)});let k=ne.reduce((Q,he)=>Q+(he.s||0),0);a("m-cabeza").hidden=!ne.
length,m(a("m-total"),Co(ne.length)+(k?" · "+Ao(k):""))}function la(){let f=ne[K],k=He(),Q=ne[K+1];if(a("mini").hidden=!f||!(k||e.alAire()),a("plato").hidden=!f,a("m-vacia").hidden=!!f,!f)return;m(a("m-que"),f.t),m(a("m\
-quien"),Date.now()<De?Ee:k&&L.espera?"Cargando…":P?"Bajando…":f.a||"De la radio");let he=a("m-foto"),Re=f.art||"/static/img/generic_song.jpg";he.dataset.de!==Re&&(he.dataset.de=Re,he.src=Re);let qe=a("m-play"),Ze=k&&
!P;qe.dataset.va!==String(Ze)&&(qe.dataset.va=String(Ze),qe.firstChild.innerHTML=Ze?i.pausa:i.play,m(qe.lastChild,Ze?"Pausa":"Tocar")),a("m-sigue").disabled=!ne[K+1],a("m-parar").disabled=!Ze,a("m-repite").setAttribute("\
aria-pressed",String(!!s.repite));let ma=e.hablaLuego()?"Al terminar se abre tu micrófono":s.repite?"Se repite hasta que la pares":Q?s.sola===!1?"Al terminar se detiene. Después: "+Q.t:"Sigue: "+Q.t:"No hay otra despué\
s";m(a("m-luego"),ma);let ha=a("mini-play");ha.dataset.va!==String(Ze)&&(ha.dataset.va=String(Ze),ha.innerHTML=Ze?i.pausa:i.play,ha.setAttribute("aria-label",Ze?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!Q,m(a("mini-que"),f.t),fe=ma,q()}let o=()=>{aa(),la()},B=!1,fe="",h=()=>He()&&isFinite(L.a.duration)?Math.max(0,L.a.duration-L.a.currentTime):0;function q(){let f=ne[K];if(f){let k=L&&L.m===f?L.a:null,Q=k&&isFinite(k.duration)&&
k.duration?k.duration:f.s||0,he=k?k.currentTime:0,Re=a("m-avance");B||(Re.value=Q?Math.round(he/Q*1e3):0,m(a("m-va"),Mt(he)),m(a("m-falta"),"-"+Mt(Q-he))),Re.disabled=!k,m(a("mini-luego"),(He()?"Quedan "+Mt(Q-he):"En pau\
sa")+" · "+fe),a("m-falta").dataset.tono=He()&&!s.repite&&Q-he<20?"ojo":""}if(oe){let k=a("pads").querySelector("[aria-pressed=true]"),Q=O.a;k&&Q.duration&&(k.querySelector("i").style.transform=`scaleX(${Q.currentTime/Q.
duration})`,m(k.querySelector("small"),"Quedan "+Math.ceil(Q.duration-Q.currentTime)+" s"))}}setInterval(q,250);let R=new Map,Z=()=>(s.sep||[]).slice(0,Qt);function Y(){let f=a("pads"),k=Z();f.textContent="",k.forEach((Q,he)=>{
let Re=T("button","cb-pad");Re.dataset.k=Q.k||"",Re.setAttribute("aria-pressed",String(oe===Q.id)),Re.append(T("i"),T("b","",Q.t),T("small","",[Q.a,Q.s?Math.round(Q.s)+" s":""].filter(Boolean).join(" · "))),he<9&&!b&&Re.
append(T("kbd","",String(he+1))),Re.onclick=()=>je(Q),f.appendChild(Re)}),a("s-volumen").hidden=!k.length,m(a("s-nota"),k.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":d.e==="cerrada"?"En\
tra al panel en este navegador para traer los separadores de la radio.":d.e==="lista"?"Elige los que quieras tener a mano.":d.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los sepa\
radores de la radio…")}function je(f){if(w(),clearTimeout(O.t),oe===f.id){oe=0,$e(O.g,0,.25),O.t=setTimeout(()=>O.a.pause(),270),Y();return}e.anota("separador",{t:f.t}),oe=f.id,O.g.gain.cancelScheduledValues(0),O.g.gain.
value=1,O.src=R.get(f.id)||p(f),O.a.src=O.src;let k=O.a.play();k&&k.catch(()=>{}),Y(),setTimeout(t,400)}let v=!1;async function t(){if(!(v||d.e!=="lista")){v=!0;for(let f of Z())if(!R.has(f.id))try{let k=await fetch(p(f));
k.ok&&R.set(f.id,URL.createObjectURL(await k.blob()))}catch{}v=!1}}let d={e:"nada",todas:[],grupos:[],p:null},S=async f=>{let k=await fetch(u+f,{headers:{Accept:"application/json"}});if(k.status===401||k.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!k.ok)throw new Error(String(k.status));return k.json()},A=f=>{let k=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(f||"");if(!k)return{t:c(f)||"Separador",a:"",k:""};let Q=zn(k[2]);return{
t:Mo(k[3]),a:Mo(k[1]),k:/fuego/.test(Q)?"fuego":/adorac/.test(Q)?"adoracion":/alabanza/.test(Q)?"alabanza":""}};function N(){return d.e==="cargando"||d.e==="lista"?d.p:(d.e="cargando",be(),d.p=Promise.all([S("files"),S("\
playlists").catch(()=>[])]).then(([f,k])=>{let Q=new Set(k.filter(qe=>qe.is_enabled&&qe.description!==At).map(qe=>qe.id)),he=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});d.todas=(Array.isArray(f)?f:f.rows||[]).
map(qe=>{let Ze=[...new Set((qe.playlists||[]).filter(Ba=>!Q.size||Q.has(Ba.id)).map(Ba=>dr(Ba.name)).concat(/^10_programas\//i.test(qe.path||"")?["Mis grabaciones"]:[]))],ma=/^10_programas\//i.test(qe.path||""),ha=ma&&(qn(
qe.title)||qe.title),Ca=Ze.includes("Separadores")?A(qe.title):null,Ia=ha||(Ca?Ca.t:c(qe.title))||String(qe.path||"").split("/").pop().replace(/\.[^.]+$/,""),Da=ha?qn(qe.title)?"En vivo":qe.artist||"Tuyo":Ca?Ca.a:c(qe.artist)||
"";return{id:qe.id,t:Ia,a:Da,s:qe.length||0,art:qe.art?String(qe.art).replace(/^https?:\/\/[^/]+/,""):"",g:Ze,k:Ca?Ca.k:"",n:Ca?qe.artist||"":Ia,q:zn([Ia,Da,qe.title,qe.artist,qe.album].concat(Ze).join(" "))}}).sort((qe,Ze)=>he.
compare(qe.n,Ze.n));let Re=new Map;d.todas.forEach(qe=>qe.g.forEach(Ze=>Re.set(Ze,(Re.get(Ze)||0)+1))),d.grupos=xn.map(qe=>qe[1]).filter(qe=>Re.has(qe)).concat([...Re.keys()].filter(qe=>!xn.some(Ze=>Ze[1]===qe))).map(qe=>[
qe,Re.get(qe)]),d.e="lista",s.sep||(s.sep=d.todas.filter(qe=>qe.g.includes("Separadores")).slice(0,8).map(ua),j())}).catch(f=>{d.e=f.cerrada?"cerrada":"error"}).then(()=>{be(),Y()}))}let le=f=>x({id:f.id,t:f.t,a:f.a,s:f.
s}),F=f=>Z().some(k=>k.id===f),V=()=>Z().length<Qt,ee=f=>{s.sep=Z().filter(k=>k.id!==f),j(),Y()};function pe(f){return!s.sep&&d.e!=="error"&&d.e!=="cerrada"?(Promise.resolve(N()).then(()=>{s.sep=s.sep||[],pe(f)}),!0):F(f.
id)?!0:V()?(s.sep=Z().concat([ua(f)]),j(),Y(),t(),!0):!1}let ye=()=>{d.e==="lista"&&(d.e="nada",N())};function me(f,k){[...ne,...Z()].forEach(Q=>{Q.id===f&&(Q.t=k)}),r(),o(),Y(),ye()}function ue(f){ee(f);for(let k=ne.length-
1;k>=0;k--)ne[k].id===f&&E(k);ye()}function Je(){S("playlists").catch(f=>{f.cerrada&&(d.e="cerrada",Y(),e.alAire()||l("fila"))})}let ta=()=>{(d.e==="cerrada"||d.e==="error")&&(d.e="nada",N())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&d.e==="cerrada"&&ta()});let ua=({id:f,t:k,a:Q,s:he,k:Re})=>({id:f,t:k,a:Q,s:he,k:Re}),Sa=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},wa="fila",Ta="",ya="",Ra=80,Oa=null;function l(f){wa=f,Ta=f==="sep"?"Separadores":"",ya="",Ra=80,a("busca").value="",a("bib").hidden&&(Oa=Sa()?document.activeElement:null),m(a("bib-t"),f==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}ta(),N(),be(),a(b?"bib-x":"busca").focus({preventScroll:!0})}let z=0;function $(f){if(!a(
"bib").hidden&&(xe(),a("bib").hidden=!0,e.tapar(!1),Oa?Oa.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!f))try{history.state&&history.state.afBib&&(z++,history.back())}catch{}}let te=()=>z?
(z--,!0):a("bib").hidden?!1:($(!0),!0),Ae=f=>wa==="sep"?Z().some(k=>k.id===f.id):ne.some(k=>k.id===f.id);function Ie(f,k){let Q=Ae(k);f.classList.toggle("on",Q);let he=f.querySelector(".cb-signo");he.innerHTML=Q?i.bien:i.
mas,f.querySelector(".cb-cancion").setAttribute("aria-label",(wa==="sep"?Q?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+k.t+"»")}function Ve(f){let k=T("li"),Q=T("button","cb-redondo cb-oir"),he=T("button","cb-cancion"),
Re=T("span");return k.dataset.id=f.id,Q.innerHTML=Me===f.id?i.pausa:i.play,Q.setAttribute("aria-label","Oír antes «"+f.t+"», solo tú"),Q.onclick=()=>Xe(f),Re.append(T("b","",f.t),T("small","",[f.a,Mt(f.s)].filter(Boolean).
join(" · "))),he.append(Re,T("i","cb-signo")),he.onclick=()=>{if(wa==="fila")x({id:f.id,t:f.t,a:f.a,s:f.s,art:f.art});else if(Ae(f))s.sep=Z().filter(qe=>qe.id!==f.id),j(),Y();else if(Z().length>=Qt){m(a("bib-cuenta"),`C\
aben ${Qt}: quita uno para poner otro.`);return}else s.sep=Z().concat([ua(f)]),j(),Y(),t();Ie(k,f),Ue()},k.append(Q,he),Ie(k,f),k}function Ue(){let f=ne.length,k=ne.reduce((Q,he)=>Q+(he.s||0),0);m(a("bib-cuenta"),d.e!=="\
lista"?"":wa==="sep"?Z().length+" de "+Qt+" a mano":f?"En tu fila: "+Co(f)+" · "+Ao(k):"Toca una canción para agregarla")}function be(){if(a("bib").hidden)return;let f=a("canciones"),k=a("bib-dice"),Q=a("grupos"),he=d.
e==="lista";if(f.textContent="",k.textContent="",Q.textContent="",a("busca").disabled=!he,Ue(),!he){let Ze=T("p","",d.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":d.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(k.appendChild(Ze),d.e==="cerrada"){
let ma=T("a","cb-fuerte","Entrar al panel");ma.href="/login",ma.target="_blank",ma.rel="noopener",k.appendChild(ma)}if(d.e!=="cargando"){let ma=T("button","cb-suave",d.e==="cerrada"?"Ya entré":"Intentar otra vez");ma.onclick=
()=>{ta()},k.appendChild(ma)}return}[["",d.todas.length]].concat(d.grupos).forEach(([Ze,ma])=>{let ha=T("button","",(Ze||"Todas")+" "+ma);ha.setAttribute("aria-pressed",String(Ze===Ta)),ha.onclick=()=>{Ta=Ze,Ra=80,be(),f.
scrollTop=0},Q.appendChild(ha)});let Re=zn(ya).split(/\s+/).filter(Boolean),qe=d.todas.filter(Ze=>(!Ta||Ze.g.includes(Ta))&&Re.every(ma=>Ze.q.includes(ma)));qe.length||k.appendChild(T("p","",ya?`No encuentro «${ya}»${Ta?
" en "+Ta:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),qe.slice(0,Ra).forEach(Ze=>f.appendChild(Ve(Ze))),f.dataset.hay=String(qe.length>Ra)}a("canciones").addEventListener("scroll",f=>{let k=f.currentTarget;
if(k.dataset.hay==="true"&&k.scrollTop+k.clientHeight>k.scrollHeight-500){let Q=k.scrollTop;Ra+=80,be(),k.scrollTop=Q}},{passive:!0});function Ke(){a("canciones").querySelectorAll("li").forEach(f=>{let k=Number(f.dataset.
id)===Me;f.firstChild.innerHTML=k?i.pausa:i.play,f.firstChild.classList.toggle("on",k)})}function Xe(f){if(w(),Me===f.id){xe();return}Me=f.id,ae.src=p(f),ae.a.src=ae.src;let k=ae.a.play();k&&k.catch(()=>{}),Ke(),m(a("bib\
-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+f.t+"». Esto no sale al aire.")}function xe(){Me&&(Me=0,ae.a.pause(),Ke(),Ue())}a("m-vol").value=s.volMus==null?60:s.volMus,
a("s-vol").value=s.volSep==null?80:s.volSep,a("m-baja").checked=s.baja!==!1,a("m-sola").checked=s.sola!==!1,a("m-play").onclick=Te,a("m-sigue").onclick=()=>Be(K+1),a("m-parar").onclick=H,a("m-repite").onclick=()=>{s.repite=
!s.repite,j(),ie()},a("mini-play").onclick=Te,a("mini-otra").onclick=()=>Be(K+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=f=>{s.volMus=Number(f.target.value),j(),W&&C.gain.setTargetAtTime(s.volMus/100,
W.currentTime,.03)},a("s-vol").oninput=f=>{s.volSep=Number(f.target.value),j()},a("m-baja").onchange=f=>{s.baja=f.target.checked,j()},a("m-sola").onchange=f=>{s.sola=f.target.checked,j(),la()},a("m-avance").oninput=f=>{let k=L&&
L.a;if(!k||!isFinite(k.duration))return;B=!0;let Q=Number(f.target.value)/1e3*k.duration;m(a("m-va"),Mt(Q)),m(a("m-falta"),"-"+Mt(k.duration-Q))},a("m-avance").onchange=f=>{let k=L&&L.a;B=!1,k&&isFinite(k.duration)&&(k.currentTime=
Math.min(Number(f.target.value)/1e3*k.duration,k.duration-1))},a("m-vaciar").onclick=()=>{let f=He()?L.m:null;for(let k=ne.length-1;k>=0;k--)ne[k]!==f&&E(k);f||(K=-1,o())},a("m-radio").onclick=()=>l("fila"),a("s-elige").
onclick=()=>l("sep"),a("archivos").onchange=f=>{U(f.target.files),f.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>$(),a("bib").addEventListener("click",f=>{f.target.id==="cb-bib"&&$()});let na=0;a("busca").
oninput=f=>{clearTimeout(na);let k=f.target.value.trim();na=setTimeout(()=>{ya=k,Ra=80,be(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=f=>{f.key==="Enter"&&f.target.blur()},a("m-foto").onerror=f=>{let k=f.target;
k.src.indexOf("generic_song")<0&&(k.src="/static/img/generic_song.jpg")};function oa(f){if(!a("bib").hidden)return f.key==="Escape"?($(),!0):!1;if(f.key===" "&&ne.length&&!Sa())return f.preventDefault(),document.activeElement&&
document.activeElement.blur(),Te(),!0;let k=/^[1-9]$/.test(f.key)?Z()[Number(f.key)-1]:null;return k?(je(k),!0):!1}return o(),Y(),setTimeout(N,700),{conectar:Oe,nivelar:ia,agachar:J,hacerSitio:Se,frenar:X,seguirla:se,otra:ke,
alternar:Te,callar:Pe,alDia:ie,queda:h,precargar:t,tecla:oa,atras:te,cerrar:$,abierta:()=>!a("bib").hidden,meter:le,ponerSep:pe,quitarSep:ee,tieneSep:F,hayHueco:V,refrescar:ye,renombrar:me,olvidar:ue,cancion:()=>He()&&!P?
L.m:null,separador:()=>oe,_:()=>({lista:ne.map(f=>f.t),i:K,suena:He(),bib:d.e,todas:d.todas.length,va:L?L.a.currentTime:0,nivel:D,guardados:R.size,plato:L===de?"A":L===re?"B":""})}}var _o="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Wt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Po=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],xo={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},fr=[["platillo","Platillo","",{}]],Do=([e,a,i,y],s)=>Object.assign({id:e,
n:a,d:i,g:s},s==="fondos"?{fondo:!0}:{},y),ln=Object.keys(xo).flatMap(e=>xo[e].map(a=>Do(a,e))).concat(fr.map(e=>Do(e,"")));var Rn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',pr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Pn=12,mr=30*1048576,Ro=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Rn}Favoritos</button>${Wt.map(([a,i,y])=>`<button type="button" \
data-grupo="${a}" data-k="${y}" aria-pressed="false">${i}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Rn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${pr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Oo(e){let{$:a,O:i,recordar:y,motor:s,movil:j}=e,
w=window.AF_SONIDOS||_o,c=null,b,u,p,T,m,W=!1,C="",I=!1,ge=[],de=null,re=0,O=new Map,ae=new Map,L=new Set,P=new Map,g=new Set,D=()=>i.favs||Po,oe=new Map(ln.map(h=>[h.id,h])),Me=h=>oe.get(h)||ge.find(q=>q.id===h),ne=(h,q,R)=>{
let Z=c.currentTime,Y=h.gain,je=Y.value;Y.cancelScheduledValues(Z),Y.setValueAtTime(je,Z),Y.linearRampToValueAtTime(q,Z+R)},K=h=>Math.pow(h/80,1.5),Le=()=>K(i.volSon==null?80:i.volSon),$e=()=>.55*K(i.volFon==null?80:i.volFon);
function Oe(h,q){c=h.ctx,b=h.G,m=q,u=b(Le()),p=b($e()),T=b(1),u.connect(m),p.connect(T),T.connect(m);let R=b(1);return u.connect(R),T.connect(R),R}let Ye=h=>new Promise((q,R)=>{let Z=c.decodeAudioData(h,q,R);Z&&Z.then&&Z.
then(q,R)});async function He(h){if(h.mio)return h.blob.arrayBuffer();let q=w+(h.archivo||h.id)+".mp3",R=null;try{R=await caches.open("af-sonidos");let Y=await R.match(q);if(Y)return Y.arrayBuffer()}catch{}let Z=await fetch(
q,{credentials:"omit"});if(!Z.ok)throw new Error(String(Z.status));return R&&R.put(q,Z.clone()).catch(()=>{}),Z.arrayBuffer()}function Be(h){if(O.has(h)){let Z=O.get(h);return O.delete(h),O.set(h,Z),Promise.resolve(Z)}if(ae.
has(h))return ae.get(h);let q=Me(h),R=He(q).then(Ye).then(Z=>{ae.delete(h),g.delete(h),O.set(h,Z);let Y=j?26:70;if(q.fondo)for(let je of O.keys())je!==h&&Me(je)&&Me(je).fondo&&!P.has(je)&&O.delete(je);for(let je of O.keys()){
if(O.size<=Y)break;!P.has(je)&&!D().includes(je)&&O.delete(je)}return Z},Z=>{throw ae.delete(h),Z});return ae.set(h,R),R}let Ge=0;function ie(){if(!c||Ge)return;let h=D().concat(J().map(q=>q.id),j?[]:ln.map(q=>q.id)).find(
q=>{let R=Me(q);return R&&!R.fondo&&!O.has(q)&&!g.has(q)});h&&(Ge=1,Be(h).catch(()=>{g.add(h)}).then(()=>{Ge=0,setTimeout(ie,30)}))}async function Ne(h){let q=Me(h);if(q){if(s(),P.has(h)){q.remate&&!P.get(h).cae?G(h):ce(
h);return}if(L.delete(h)){E(h);return}if(q.frena&&e.frenar&&!W&&e.frenar()){we(h,1.5);return}if(!O.has(h)){L.add(h),g.delete(h),E(h);let R=Date.now();try{await Be(h)}catch{let Y=L.delete(h);g.add(h),E(h),Y&&U("«"+q.n+"»\
 no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!L.delete(h))return;if(Date.now()-R>(q.fondo?9e3:2500)){E(h),U("«"+q.n+"» ya está listo. Tócalo otra vez.");return}}Te(q,O.get(h)),q.remate&&
Be(q.remate).catch(()=>{})}}function Te(h,q){!W&&!h.fondo&&e.anota("sonido",{t:h.n,g:h.mio?"Los míos":(Wt.find(je=>je[0]===h.g)||[])[1]});let R=c.createBufferSource(),Z=b(h.fondo?0:h.gana||1),Y={n:R,g:Z,s:h,t:0};if(R.buffer=
q,R.connect(Z),Z.connect(h.fondo?p:u),h.vuelta||h.fondo){let[je,v]=h.vuelta||[0,q.duration];R.loop=!0,R.loopStart=je,R.loopEnd=v}if(h.fondo){for(let[je,v]of P)v.s.fondo&&ce(je,1.4);W||(e.calla(),i.ultFon=h.id,y()),ne(Z,h.
gana||1,.9),R.start(0,h.vuelta?h.vuelta[0]:0)}else R.start(),R.loop||(Y.t=setTimeout(()=>H(h.id,Y),q.duration*1e3),Y.cola=setTimeout(()=>{Y.cae=!0,De()},Math.max(150,(q.duration-Math.min(1.2,q.duration*.3))*1e3)));P.set(
h.id,Y),Y.desde=Date.now(),Y.dura=R.loop?0:q.duration,De(),E(h.id),e.pintar()}let H=(h,q)=>{if(P.get(h)===q){P.delete(h);try{q.g.disconnect()}catch{}De(),E(h),e.pintar()}};function ce(h,q){let R=P.get(h);if(!R)return;clearTimeout(
R.t),clearTimeout(R.cola);let Z=q||(R.s.fondo?1.6:.16);ne(R.g,0,Z),P.delete(h),setTimeout(()=>{try{R.n.stop(),R.g.disconnect()}catch{}},Z*1e3+60),De(),E(h),e.pintar()}function G(h){let q=Me(h).remate;ce(h,.12),Be(q).then(
R=>Te(Object.assign({},Me(q),{id:h}),R)).catch(()=>{})}let Ee=h=>{L.clear();for(let q of[...P.keys()])ce(q,h);se()},De=()=>e.agachar(!W&&[...P.values()].some(h=>!h.s.fondo&&!h.cae));function Pe(h){if(!c)return;let q=(h?.42:
1)*([...P.values()].some(R=>!R.s.fondo&&!R.cae)?.5:1);q!==de&&(T.gain.setTargetAtTime(q,c.currentTime,de==null||q<de?.12:.6),de=q)}let Ce=()=>{for(let h of P.values())if(h.s.fondo)return h.s;return null},ra=()=>Me(i.ultFon)&&
Me(i.ultFon).fondo?i.ultFon:"fondo-oracion";async function ia(){if(!Ce()){let h=ra(),q=await Be(h);Ce()||Te(Me(h),q)}return Ce()}let fa=h=>{let q=Ce();q&&ce(q.id,h||1.6)};function J(){return C==="favoritos"?D().map(Me).filter(
Boolean):C==="mios"?ge:ln.filter(h=>h.g===C)}let Se=h=>h.mio?"mio":(Wt.find(q=>q[0]===h.g)||[])[2],X=h=>L.has(h.id)?"Cargando…":g.has(h.id)?"No se pudo bajar":P.has(h.id)&&h.remate&&!P.get(h.id).cae?"Toca: platillo":P.
has(h.id)&&h.fondo?"Sonando":h.d||"";function se(){let h=a("sonidos"),q=J(),R=D();h.textContent="",h.dataset.elige=String(I),q.forEach((Y,je)=>{let v=document.createElement("button"),t=(S,A)=>{let N=document.createElement(
S);return A&&(N.textContent=A),v.append(N),N};v.type="button",v.className="cb-pad",v.dataset.sonido=Y.id,v.dataset.k=Se(Y),Y.fondo&&(v.dataset.fondo=""),t("i"),t("b",Y.n),t("small");let d=t("em");if(d.innerHTML=Rn,d.hidden=
!R.includes(Y.id)||C==="favoritos",C==="favoritos"&&!j&&je<9&&!I&&t("kbd","⇧"+(je+1)),v.onclick=()=>I?ze(Y.id):Ne(Y.id),h.append(v),I&&Y.mio){let S=document.createElement("div");S.className="cb-mio",S.innerHTML='<input\
 type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[A,N]=S.querySelectorAll("i\
nput");A.value=Y.n,N.checked=!!Y.fondo,A.onchange=()=>{Y.n=A.value.trim()||Y.n,aa(Y)},N.onchange=()=>{ce(Y.id),Y.fondo=N.checked,aa(Y)},S.lastChild.onclick=()=>la(Y),h.append(S)}E(Y.id)});let Z=C==="mios"&&!ge.length?"Aq\
uí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":C==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":I?"Toca lo\
s que quieras tener a mano. Hasta "+Pn+".":C==="favoritos"&&!q.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(r),x(Z),a("son-elige").setAttribute("aria-pressed",String(I)),a("son-elige").lastChild.
textContent=I?"Listo":C==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.grupo===C)))}let ke="",r=0,x=h=>{ke=h;let q=a(
"son-nota");q.dataset.tono="",q.textContent=h,q.hidden=!h},U=(h,q)=>{let R=a("son-nota");R.hidden=!1,R.dataset.tono=q||"",R.textContent=h,clearTimeout(r),r=setTimeout(()=>x(ke),6e3)};function E(h){let q=a("sonidos").querySelector(
'[data-sonido="'+h+'"]'),R=Me(h);if(!q||!R)return;let Z=P.get(h),Y=q.firstChild;if(q.setAttribute("aria-pressed",String(!!Z)),q.toggleAttribute("data-espera",L.has(h)),q.toggleAttribute("data-sigue",!!Z&&!Z.dura),q.querySelector(
"small").textContent=X(R),Y.style.transition="none",Y.style.transform="",Z&&Z.dura){let je=(Date.now()-Z.desde)/1e3;Y.style.transform=`scaleX(${Math.min(1,je/Z.dura)})`,Y.offsetWidth,Y.style.transition="transform "+Math.
max(0,Z.dura-je)+"s linear",Y.style.transform="scaleX(1)"}}let we=(h,q)=>{let R=a("sonidos").querySelector('[data-sonido="'+h+'"]');R&&(R.setAttribute("aria-pressed","true"),setTimeout(()=>E(h),q*1e3))},_e=h=>{C=h,i.grupoSon=
h,y(),se(),ie()};function ze(h){let q=D().slice(),R=q.indexOf(h);if(R>=0)q.splice(R,1);else if(q.length>=Pn){U("Ya tienes "+Pn+". Quita uno para poner otro.","ojo");return}else q.push(h);i.favs=q,y();let Z=a("sonidos").scrollTop;
se(),a("sonidos").scrollTop=Z}let ca=(h,q)=>new Promise((R,Z)=>{let Y=indexedDB.open("af-cabina",1);Y.onupgradeneeded=()=>Y.result.createObjectStore("sonidos",{keyPath:"id"}),Y.onerror=()=>Z(Y.error),Y.onsuccess=()=>{let je=Y.
result,v=je.transaction("sonidos",h),t=q(v.objectStore("sonidos"));v.oncomplete=()=>{je.close(),R(t&&t.result)},v.onabort=v.onerror=()=>{je.close(),Z(v.error)}}}),aa=({id:h,n:q,d:R,fondo:Z,gana:Y,blob:je,cuando:v})=>ca("\
readwrite",t=>t.put({id:h,n:q,d:R,fondo:Z,gana:Y,blob:je,cuando:v,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function la(h){ce(h.id),ge=ge.filter(q=>q!==h),O.delete(h.id),i.favs&&(i.favs=i.favs.
filter(q=>q!==h.id),y()),se(),await ca("readwrite",q=>q.delete(h.id)).catch(()=>{})}function o(h){let q=h.getChannelData(0),R=h.numberOfChannels>1?h.getChannelData(1):q,Z=Math.round(h.sampleRate*.4),Y=0,je=0;for(let v=0;v<
q.length;v+=Z>>1){let t=0,d=Math.min(q.length,v+Z);for(let S=v;S<d;S++){let A=q[S],N=R[S];t+=A*A+N*N;let le=Math.max(Math.abs(A),Math.abs(N));le>je&&(je=le)}Y=Math.max(Y,t/(2*Z))}return Math.min(6,.26/(Math.sqrt(Y)+1e-6),
1.3/(je+1e-6))}async function B(h){s();let q=0,R=null;for(let Z of h){if(Z.size>mr){U("«"+Z.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Preparando «"+Z.name+"»…");try{let Y=await Ye(await Z.arrayBuffer()),
je="mio-"+Date.now().toString(36)+q,v=(Z.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);R={id:je,n:v.charAt(0).toUpperCase()+v.slice(1),d:Y.duration<60?Math.max(1,Math.
round(Y.duration))+" s":Math.round(Y.duration/60)+" min",fondo:Y.duration>45,gana:o(Y),blob:Z,cuando:Date.now(),mio:!0},await aa(R),ge.push(R),O.set(je,Y),q++}catch{U("«"+Z.name+"» no se pudo abrir: no parece un archivo\
 de sonido.","mal");return}}q&&(C="mios",i.grupoSon=C,y(),se(),fe(),U(q===1?"«"+R.n+"» quedó en «Míos».":q+" sonidos quedaron en «Míos»."))}ca("readonly",h=>h.getAll()).then(h=>{ge=(h||[]).sort((q,R)=>q.cuando-R.
cuando),se()}).catch(()=>{});function fe(){let h=a("son-g"),q=h.querySelector("[aria-pressed=true]");q&&h.scrollTo({left:q.offsetLeft-h.offsetLeft-(h.clientWidth-q.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(h=>{h.onclick=()=>{_e(h.dataset.grupo),fe()}}),a("son-elige").onclick=()=>{I=!I,se()},a("son-mas").querySelector("input").onchange=h=>{let q=[...h.target.files];h.target.value="",q.length&&B(q)},
a("e-vol").value=i.volSon==null?80:i.volSon,a("e-vol").oninput=h=>{i.volSon=Number(h.target.value),y(),c&&u.gain.setTargetAtTime(Le(),c.currentTime,.03)},a("e-fon").value=i.volFon==null?80:i.volFon,a("e-fon").oninput=h=>{
i.volFon=Number(h.target.value),y(),c&&p.gain.setTargetAtTime($e(),c.currentTime,.03)},C=["favoritos",...Wt.map(h=>h[0])].includes(i.grupoSon)?i.grupoSon:"favoritos",se(),{conectar:Oe,preparar:ie,tocar:Ne,parar:ce,pararTodo:Ee,
pararFondo:fa,nivelar:Pe,fondo:Ce,acompana:ia,alistarFondo:()=>Be(ra()).catch(()=>{}),suenan:()=>P.size,largo:()=>[...P.values()].some(h=>!h.dura||h.dura>2.5),probar:h=>{W=h,Ee(.05)},favorito:h=>{let q=D()[h];q&&Ne(q)},_:()=>({
vivos:[...P.keys()],hechos:O.size,pide:[...L],fallo:[...g],grupo:C,favs:D(),mios:ge.map(h=>({id:h.id,n:h.n,gana:h.gana,fondo:h.fondo})),fondo:(Ce()||{}).id||"",volumen:u?u.gain.value:0,baja:T?T.gain.value:1})}}var Io=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],br=["Suave","Normal","Fuerte"],Bo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Ro(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Io.map(([a,i,y])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${i}</b><small>${y}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${br.map((a,i)=>`<button type="button" data-fuerza="${i}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,hr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,On=new WeakMap;async function No(e){if(!On.has(e)){let a=URL.createObjectURL(new Blob([hr],{type:"text/javas\
cript"}));On.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await On.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function vr(e,a){let i=Math.
round(a*e.sampleRate),y=e.createBuffer(2,i,e.sampleRate);for(let s=0;s<2;s++){let j=y.getChannelData(s),w=0;for(let c=0;c<i;c++){let b=c/i,u=.5*Math.pow(1-b,1.5)+.05;w+=(Math.random()*2-1-w)*u,j[c]=w/Math.sqrt(u)*Math.pow(
10,-3*b)*Math.min(1,c/500)}}return y}function gr(e){let a=e.sampleRate*3,i=e.createBuffer(1,a,e.sampleRate),y=i.getChannelData(0);for(let s=0;s<a;s++)y[s]=(Math.random()*2-1)*.1;for(let s=0;s<46;s++){let j=Math.floor(Math.
random()*(a-300)),w=Math.pow(Math.random(),3)*1.6+.25;for(let c=0;c<120;c++)y[j+c]+=(Math.random()*2-1)*w*Math.exp(-c/16)}return i}var yr=e=>{let a=new Float32Array(1025);for(let i=0;i<1025;i++)a[i]=Math.tanh(e*(i/512-1))/
Math.tanh(e);return a};function wr(e,a,i,y){let s=C=>{let I=e.createGain();return I.gain.value=C,I},j=s(1),w=s(1),c=[],b=(C,I,ge,de)=>{let re=e.createBiquadFilter();return re.type=C,re.frequency.value=I,ge!=null&&(re.Q.value=
ge),de!=null&&(re.gain.value=de),re},u=(...C)=>{C.reduce((I,ge)=>(I.connect(ge),ge))},p=(C,I)=>{let ge=e.createDynamicsCompressor();return ge.threshold.value=C,ge.knee.value=10,ge.ratio.value=I,ge.attack.value=.004,ge.release.
value=.16,ge},T=C=>{let I=e.createWaveShaper();return I.curve=yr(C),I.oversample="2x",I},m=!1,W=.06;if(a==="locutor")u(j,b("lowshelf",160,null,[3,5,7][i]),b("peaking",390,1,[-2,-3,-4][i]),b("peaking",3300,.9,[2.5,4,5.5][i]),
b("highshelf",9500,null,[1,2,3][i]),p(-30,4),s([.8,.72,.64][i]),w);else if(a==="templo"){m=!0,W=3.2;let C=e.createDelay(.1),I=e.createConvolver();C.delayTime.value=.022,I.buffer=vr(e,3),u(j,C,b("highpass",220),b("lowpass",
5200),I,s([.45,.85,1.5][i]),w)}else if(a==="eco"){m=!0,W=4;let C=e.createDelay(1),I=s([.3,.42,.55][i]),ge=b("lowpass",3200),de=b("highpass",240);C.delayTime.value=.33,u(j,ge,de,C,s([.34,.5,.68][i]),w),C.connect(I),I.connect(
ge)}else if(a==="telefono")u(j,b("highpass",430),b("highpass",430),b("lowpass",3e3),b("lowpass",3e3),b("peaking",1700,1,5),p(-26,6),s([1.4,2.2,3.4][i]),T([1.2,2,3.2][i]),s([.66,.39,.26][i]),w);else if(a==="antigua"){let C=e.
createDelay(.05),I=e.createOscillator(),ge=s(5e-4),de=e.createBufferSource(),re=s([.1,.17,.28][i]),O=b("highpass",520);C.delayTime.value=.008,I.frequency.value=.9,I.connect(ge),ge.connect(C.delayTime),I.start(),de.buffer=
gr(e),de.loop=!0,de.start(),u(j,p(-28,5),s([1.8,2.8,4.4][i]),T([1.6,2.6,4][i]),C,O,b("highpass",520),b("lowpass",2500),b("lowpass",2500),b("peaking",1150,1.1,4),s([.56,.4,.31][i]),w),de.connect(re),re.connect(O),c.push(I,
de)}else a==="profunda"&&(y.parameters.get("r").value=[.87,.8,.73][i],u(j,y,b("lowshelf",170,null,3),b("peaking",2600,.8,3),s(.8),w),W=.08);return{e:j,s:w,seco:m,cola:W,quitar:()=>{c.forEach(C=>{try{C.stop()}catch{}});try{
w.disconnect(),a==="profunda"&&y.disconnect()}catch{}}}}function Vo({anota:e,$:a,O:i,recordar:y,motor:s,pintar:j,yo:w,movil:c,mesa:b}){let u=null,p,T,m,W,C,I=!1,ge=0,de=!1,re={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},O={id:"natural",rama:null,grave:null},ae=()=>I?O:re,L=Oo({$:a,O:i,recordar:y,motor:s,movil:c,pintar:j,agachar:ie=>b().agachar(ie),frenar:()=>b().frenar(),calla:()=>b().hacerSitio(),anota:e}),P=(ie,Ne)=>a("p-v\
oz").querySelectorAll(ie).forEach(Ne),g=ie=>{let Ne=(i.fuerza||{})[ie];return Ne==null?1:Ne},D=(ie,Ne,Te)=>{let H=u.currentTime,ce=ie.gain,G=ce.value;ce.cancelScheduledValues(H),ce.setValueAtTime(G,H),ce.linearRampToValueAtTime(
Ne,H+Te)};function oe(ie){u=ie.ctx,p=ie.G,T=p(1),re.seco=p(1),re.sale=p(1),m=p(1),W=p(1),C=p(1),O.seco=p(1),O.sale=p(0),T.connect(re.seco),re.seco.connect(re.sale),re.sale.connect(W),W.connect(C),O.seco.connect(O.sale),O.
sale.connect(C),m.connect(ie.maestro);let Ne=L.conectar(ie,m);return u.audioWorklet?No(u).then(Te=>{re.grave=Te,re.id==="profunda"&&ne(re)}).catch(Me):Me(),re.id!=="natural"&&ne(re),{entra:T,sale:re.sale,oreja:C,sonidos:Ne}}
let Me=()=>{de=!0,P("[data-voz=profunda]",ie=>{ie.hidden=!0}),ae().id==="profunda"&&K("natural")};function ne(ie){if(!u)return;let Ne=ie.rama;if(ie.rama=null,Ne)try{D(Ne.e,0,.03),Ne.seco||D(Ne.s,0,.03),setTimeout(()=>{(!ie.
rama||ie.rama.id!=="profunda"||Ne.id!=="profunda")&&Ne.quitar();try{T.disconnect(Ne.e)}catch{}},Ne.cola*1e3+60)}catch{}if(ie.id!=="natural"&&(ie.id!=="profunda"||ie.grave)){if(Ne&&Ne.id==="profunda"&&ie.id==="profunda"){
ie.rama=Ne,ie.grave.parameters.get("r").value=[.87,.8,.73][g(ie.id)],D(Ne.e,1,.03),D(Ne.s,1,.03);return}ie.rama=wr(u,ie.id,g(ie.id),ie.grave),ie.rama.id=ie.id,ie.rama.e.gain.value=0,T.connect(ie.rama.e),ie.rama.s.connect(
ie.sale),D(ie.rama.e,1,.03)}D(ie.seco,!ie.rama||ie.rama.seco?1:0,.03)}function K(ie){let Ne=ae();ie===Ne.id||ie==="profunda"&&de||(Ne.id=ie,I||(i.voz=ie,y()),ne(Ne),Be(),j())}function Le(ie){if(ie!==I){if(s(),clearTimeout(
ge),L.probar(ie),I=ie,ie)O.id=re.id,T.connect(O.seco),!O.grave&&!de&&No(u).then(Ne=>{O.grave=Ne,I&&O.id==="profunda"&&ne(O)}).catch(()=>{}),ne(O),D(m,0,.01);else{O.id="natural",ne(O);try{T.disconnect(O.seco)}catch{}ge=setTimeout(
()=>D(m,1,.03),260)}D(O.sale,ie?1:0,.04),D(W,ie?0:1,.04),Be(),j()}}let $e=()=>{let ie=O.id;Le(!1),K(ie)};function Oe(ie,Ne){let Te=0,H=0,ce="",G=!1,Ee=0,De=0;ie.addEventListener("pointerdown",Ce=>{Ce.button||(s(),ce=ae().
id,G=!1,H=performance.now(),Ee=Ce.clientX,De=Ce.clientY,clearTimeout(Te),Te=setTimeout(()=>{G=!0,K(Ne)},Ce.pointerType==="mouse"?0:80))});let Pe=Ce=>{if(!H)return;clearTimeout(Te);let ra=performance.now()-H>450;H=0,Ce.type===
"pointercancel"?G&&K(ce):K(ra?ce:ce===Ne?"natural":Ne)};ie.addEventListener("pointermove",Ce=>{H&&performance.now()-H<350&&Math.hypot(Ce.clientX-Ee,Ce.clientY-De)>14&&Pe({type:"pointercancel"})}),ie.addEventListener("poi\
nterup",Pe),ie.addEventListener("pointercancel",Pe),ie.addEventListener("contextmenu",Ce=>Ce.preventDefault()),ie.addEventListener("click",Ce=>{Ce.detail===0&&(s(),K(ae().id===Ne?"natural":Ne))})}let Ye="";function He(ie){
if(ie){if(Ye)return;Ye=ae().id==="eco"?"natural":ae().id,s(),K("eco")}else Ye&&(K(Ye),Ye="")}function Be(){let ie=w(),Ne=ae();P("[data-voz]",Ce=>Ce.setAttribute("aria-pressed",String(Ce.dataset.voz===Ne.id))),a("fuerza").
hidden=Ne.id==="natural",P("[data-fuerza]",Ce=>Ce.setAttribute("aria-pressed",String(Number(Ce.dataset.fuerza)===g(Ne.id))));let Te=a("e-prueba"),H=a("e-sacar"),ce=I?ie.oye?"Probando: solo tú lo oyes":"Probando. Enciend\
e «Oírme en mis audífonos»":ie.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",G=ie.graba?"Ponerlo":"Sacar al aire",Ee=G+": "+Ge(O.id);Te.hidden=!ie.aire,Te.firstChild.checked=I,Te.dataset.si=
String(I),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(I),Te.querySelector("small").textContent!==ce&&(Te.querySelector("small").textContent=ce),H.hidden=!I||O.id===re.id,H.setAttribute("aria-label",Ee),
H.textContent!==G&&(H.textContent=G);let De="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ie.aire||ie.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Pe=a("e-dice");Pe.textContent!==
De&&(Pe.textContent=De),a("e-probar").hidden=ie.aire||!ie.abierto}P("[data-voz]",ie=>{ie.dataset.voz==="natural"?ie.onclick=()=>K("natural"):Oe(ie,ie.dataset.voz)}),P("[data-fuerza]",ie=>{ie.onclick=()=>{i.fuerza=Object.
assign({},i.fuerza,{[ae().id]:Number(ie.dataset.fuerza)}),y(),ne(ae()),Be()}}),a("e-prueba").firstChild.onchange=ie=>Le(ie.target.checked),a("e-sacar").onclick=$e;function Ge(ie){return(Io.find(Ne=>Ne[0]===ie)||[])[1]}return Be(),
{conectar:oe,son:L,dejarPrueba:()=>{I&&Le(!1)},tecla:He,pintar:Be,voz:K,activa:()=>re.id,nombre:()=>Ge(re.id),quitar:()=>{Le(!1),K("natural")},acabo:()=>{Le(!1),L.pararTodo(.3),re.id!=="locutor"&&K("natural")},_:()=>({activa:ae().
id,enAire:re.id,prueba:I,nivel:g(ae().id),son:L._(),grave:!!re.grave,aire:m?m.gain.value:1})}}var Er=[1875,2344,2812],Nn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Sr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Uo=e=>new Promise(a=>setTimeout(a,e)),Ho=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Tr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),i=a?a[1]:e,y=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+i:(Nn.test(i)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(i)?"Parlantes":i)+(y?" · "+y:"")}function Fo({$:e,O:a,recordar:i,motor:y,suave:s,hoja:j,cerrarHoja:w,avisar:c,pintar:b,abrirMic:u,yo:p}){let T=null,m=null,W=null,C=null,I=!1,ge=!1,de=!1,re="",O="",ae="",L=0,P=[],g=()=>a.
volOido==null?100:a.volOido,D=(E,we)=>{E.textContent!==we&&(E.textContent=we)};function oe(E){T=E.ctx,m=E.G(1),W=E.G(0),C=E.G(g()/100);let we=E.limitador();return E.voz.connect(W),W.connect(m),m.connect(we),we.connect(C),
C.connect(T.destination),$e(),m}function Me(E){E=E.filter(_e=>_e.kind==="audiooutput"&&_e.label);let we=E.find(_e=>_e.deviceId==="default");P=E.filter(_e=>_e.deviceId&&!/^(default|communications)$/.test(_e.deviceId)).map(
_e=>({id:_e.deviceId,t:_e.label,n:Tr(_e.label),base:!!we&&we.label.endsWith(_e.label)})),$e()}let ne=()=>P.find(E=>E.id===a.salida)||P.find(E=>E.base)||{id:"",t:"",n:""},K=()=>P.length>1&&!!(T&&T.setSinkId),Le=()=>[a.salida||
""].concat(p().mics.map(E=>E.id),P.map(E=>E.id)).join("|");async function $e(){if(!T||!T.setSinkId)return;let E=P.some(we=>we.id===a.salida)?a.salida:"";if(T.sinkId!==E){try{await T.setSinkId(E)}catch{if(E)try{await T.setSinkId(
"")}catch{}}T.state!=="running"&&T.resume().catch(()=>{})}}let Oe=E=>{E.setSinkId&&P.some(we=>we.id===a.salida)&&E.setSinkId(a.salida).catch(()=>{})};function Ye(E,we){let _e=(ca,aa)=>{let la=document.createElement("opti\
on");la.value=ca,la.textContent=aa,E.appendChild(la)},ze=P.find(ca=>ca.base);_e("",ze?ze.n+" (la de este equipo)":"La de este equipo"),P.forEach(ca=>{ca!==ze&&_e(ca.id,ca.n)}),E.value=P.some(ca=>ca.id===a.salida&&ca!==ze)?
a.salida:"",E.onchange=async()=>{a.salida=E.value,i(),re="",I&&s(W,0,.005),await $e(),we()}}let He=()=>{let E=p().flujo;return!!E&&E.getAudioTracks()[0].getSettings().echoCancellation===!0},Be=()=>ge||I||!!a.oirme&&!de,Ge=()=>{
p().flujo&&a.modo!=="mesa"&&!He()&&!Be()&&u(!0)};async function ie(E){if(ge||p().ocupado)return;if(I){a.oirme=!1,i(),Te();return}a.oirme=!0,i(),ge=!0,de=!1,y(),b();let we="";try{if((!p().flujo||He())&&!await u(!!p().flujo))
return;we=p().fase==="lista"?await H():re===Le()||Nn.test(ne().t)?"bien":"aire"}finally{ge=!1,b()}we==="bien"?Ne():we==="bocina"?(de=!0,Ge(),E?c("Eso suena por la bocina. Conecta tus audífonos para oírte."):ce("bocina")):
we==="aire"?ce("aire"):E||c("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Ne(){p().flujo&&(I=!0,de=!1,re=Le(),ia=Ce=X=Se=0,Pe.length=0,s(W,1,.04),b(),setTimeout(
b,1600))}function Te(){I=!1,W&&s(W,0,.008),b(),p().fase==="lista"&&Ge()}async function H(){for(let fe=0;fe<12&&!p().senal;fe++)await Uo(100);if(!p().senal)return"sordo";let E=p().crudo,we=new Float32Array(E.frequencyBinCount),
_e=T.sampleRate/E.fftSize,ze=Er.map(fe=>Math.round(fe/_e)),ca=T.currentTime+.14,aa=[];E.smoothingTimeConstant=0,ze.forEach((fe,h)=>{let q=T.createOscillator(),R=T.createGain(),Z=ca+h*.17;q.frequency.value=fe*_e,R.gain.setValueAtTime(
0,Z),R.gain.linearRampToValueAtTime(.13,Z+.012),R.gain.setValueAtTime(.13,Z+.09),R.gain.exponentialRampToValueAtTime(4e-4,Z+.27),q.connect(R),R.connect(T.destination),q.start(Z),q.stop(Z+.3)});for(let fe=performance.now()+
1250;performance.now()<fe;await Uo(15))E.getFloatFrequencyData(we),aa.push({t:T.currentTime,nota:ze.map(h=>Math.max(we[h-1],we[h],we[h+1])),lado:ze.map(h=>Math.max(we[h-5],we[h+5]))});if(aa.length<20)return"sordo";let la=fe=>fe.
sort((h,q)=>h-q)[fe.length>>1],o=a.fuga&&a.fuga.con===Le()?Math.min(-40,a.fuga.db+8):-66,B=0;L=-99;for(let fe=0;fe<.6;fe+=.015){let h=ze.map((q,R)=>{let Z=ca+R*.17+fe,Y=aa.filter(t=>t.t>=Z+.02&&t.t<=Z+.1),je=aa.filter(t=>t.
t>=Z-.075&&t.t<=Z-.01);if(!Y.length||!je.length)return 0;let v=la(Y.map(t=>t.nota[R]));return v>o&&v-la(Y.map(t=>t.lado[R]))>8&&v-la(je.map(t=>t.nota[R]))>8?v:0}).filter(Boolean);h.length>B&&(B=h.length,L=Math.min(...h),
ae=B+" de 3, "+Math.round(L)+" dB, "+Math.round(fe*1e3)+" ms")}return B||(ae="ninguno"),B>1?"bocina":"bien"}function ce(E){let we=()=>{w(),a.oirme=!1,i()},_e=()=>{w(),I&&(I=!1,s(W,0,.008)),ie()},ze=()=>{w(),de=!1,He()?u(
!0).then(Ne):Ne()},[ca,aa,la]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otr\
a vez.</p>",[["Ahora no",we],["Sí, son audífonos",()=>{a.fuga={con:Le(),db:Math.round(L)},i(),ze()}],["Probar otra vez",_e,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",p().fase==="graba"?"<p>Estás grabando. Si \
tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{we(),Ge()}],["Sí, oírme",ze,"fuerte"]]],nada:["Si no\
 te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(p().fase==="lista"?"<li>Toca «Probar»: su\
enan tres toques suaves.</li>":"")+"</ul>",p().fase==="lista"?[["Cerrar",w],["Probar",_e,"fuerte"]]:[["Entendido",w,"fuerte"]]]}[E];j(ca,aa+(K()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="\
cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),la),e("salida")&&Ye(e("salida"),()=>{(E!=="aire"||Nn.test(ne().t))&&_e()})}function G(){O||(O=Le()),I&&s(W,0,.005)}function Ee(){let E=O!==
Le();if(O="",$e(),!E){I&&s(W,1,.05);return}let we=I;I=!1,re="",de=!1,b(),p().fase==="lista"?a.oirme&&p().flujo&&setTimeout(()=>{!I&&a.oirme&&ie(!0)},700):we&&(c("Cambiaron tus audífonos. Cuando los tengas puestos, toca «\
Oírme»."),de=!0,Ge())}let De=new Float32Array(512),Pe=[],Ce=0,ra=0,ia=0,fa=0,J=0,Se=0,X=0;function se(E){if(!I){Pe.length=0;return}let we=p().crudo;we.smoothingTimeConstant=0,we.getFloatFrequencyData(De);let _e=8,ze=1e-12,
ca=0;for(let o=8;o<420;o++)ze+=Math.pow(10,De[o]/10),De[o]>De[_e]&&(_e=o);let aa=10*Math.log10(ze);if(ia){if(E-ia>150&&(J=Math.min(J,aa)),E-ia<560)return;if(ia=0,Pe.length=0,Ce=-30,J>fa-10){Se=E+Math.min(9e4,4e3*Math.pow(
3,X++)),s(W,1,.05);return}I=!1,de=!0,re="",b(),c("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ge();return}Pe.push(aa),Pe.length>12&&Pe.shift(),fa=Pe.reduce((o,B)=>o+B,0)/Pe.length;for(let o=_e-
2;o<=_e+2;o++)ca+=Math.pow(10,De[o]/10);Ce=De[_e]>-34&&ca>.8*ze&&Math.abs(_e-ra)<2?Ce+1:Math.min(Ce,0),ra=_e;let la=E>Se&&Pe.length===12&&fa>-42&&Math.max(...Pe)-Math.min(...Pe)<8;(Ce>=4||la)&&(la||(fa=aa),ia=E,J=0,s(W,0,
.004))}let ke=()=>Sr.test(ne().t)||!!T&&(T.baseLatency||0)+(T.outputLatency||0)>.15;function r(){let E=e("oirme"),we=p();E.setAttribute("aria-checked",String(I)),E.dataset.prueba=String(ge),D(E.querySelector("b"),ge?"Un \
momento…":I?"Te estás oyendo":"Oírme en mis audífonos"),D(E.querySelector("small"),ge?we.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":I?we.mudo?we.fase==="graba"?"Solo tú: tu voz no se graba":
"Solo tú: los oyentes no te escuchan":ke()?"Sin cable te llega un poco tarde":we.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!I&&g()===100,
e("oido-no").hidden=!I}e("oirme").onclick=()=>ie(),e("oido-no").onclick=()=>ce("nada"),e("voido").value=g(),e("voido").oninput=E=>{a.volOido=Number(E.target.value),i(),C&&s(C,a.volOido/100,.03)};let x=null,U=null;return{
conectar:oe,leer:Me,por:Oe,oye:()=>I,sinEco:Be,alternar:ie,antes:G,cambio:Ee,vigilar:se,pintar:r,revisar:$e,abierto:()=>{a.oirme&&!I&&p().fase==="lista"&&ie(!0)},cerrado:()=>{I=!1,W&&s(W,0,.008)},_:()=>{m&&!x&&(x=T.createAnalyser(),
x.fftSize=2048,C.connect(x),U=new Float32Array(2048));let E=0;if(x){x.getFloatTimeDomainData(U);for(let we of U)E=Math.max(E,Math.abs(we))}return{si:I,probando:ge,bocina:de,eco:He(),oye:E,medida:ae,sale:ne().n,salidas:P.
map(we=>we.n)}}}}function Ar(){let a=new DataView(new ArrayBuffer(160044)),i=(y,s)=>{for(let j=0;j<s.length;j++)a.setUint8(y+j,s.charCodeAt(j))};i(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),i(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),i(36,"data"),a.setUint32(40,8e4*2,!0);for(let y=0;y<8e4;y++)a.setInt16(44+y*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function $o(e){let a=null,i=!1,y=null,s=0,j=0,w=0,c=null,b="",u=!1;function p(){a||(a=new Audio(URL.createObjectURL(Ar())),a.loop=!0,a.addEventListener("pause",()=>{
i&&setTimeout(()=>{i&&a.paused&&a.play().catch(()=>{})},250)})),i=!0,a.play().catch(()=>{}),m()}function T(){i=!1,a&&a.pause(),C(),c=null,u=!1,b="";let ae=navigator.mediaSession;if(ae)try{ae.metadata=null,ae.playbackState=
"none",["play","pause","nexttrack"].forEach(L=>ae.setActionHandler(L,null))}catch{}}function m(){let ae=navigator.mediaSession;if(!ae||!i)return;let L=e.yo(),P=L.cancion?"Suena «"+L.cancion.t+"»":L.mudo?"Micrófono cerr\
ado":"Tu micrófono está abierto";if(P!==b){b=P;try{ae.metadata=new MediaMetadata({title:"Estás al aire",artist:P,album:"Avivando el Fuego Radio",artwork:[{src:L.cancion&&L.cancion.art||e.foto}]}),ae.playbackState="pla\
ying",ae.setActionHandler("play",()=>e.mesa().alternar()),ae.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),ae.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function W(){try{let ae=URL.
createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),L=new Worker(ae);L.onmessage=ge,y=()=>{L.terminate(),URL.revokeObjectURL(ae)}}catch{let L=setInterval(ge,200);y=()=>clearInterval(
L)}}let C=()=>{y&&(y(),y=null)};function I(){c={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},s=0,w=Date.now(),u=!1,y||W()}function ge(){let ae=Date.now(),L=e.yo();if(!c||!L.aire){C();return}e.mirar(),m();
let P=Math.min(ae-w,2e3);if(w=ae,!c.cedida){if(L.suena||L.voz){s=0,c.fondoEn&&!L.voz&&e.son().fondo()&&ae-c.fondoEn>(window.AF_RATO||18e4)&&(c.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}c.nada+=P,s=s||ae,ae-s>(e.
movil?100:1500)&&ae>j&&de(ae)}}function de(ae){j=ae+4e3,e.sinPrueba();let L=c.canciones.length<40&&e.mesa().seguirla();if(L){c.canciones[c.canciones.length-1]!==L.t&&c.canciones.push(L.t),j=ae+1500;return}let P=c;e.son().
acompana().then(g=>{c!==P||!g||(c.fondo=g.n,c.fondoEn=c.fondoEn||Date.now())},()=>{c===P&&!c.cedida&&e.yo().aire&&(c.cedida=!0,e.ceder())})}function re(){C();let ae=c;if(c=null,!ae)return null;if(ae.cedida){let L=()=>{u=
!!e.son().fondo(),e.retomar()};e.son().acompana().then(L,L)}else u=!!ae.fondo&&!!e.son().fondo();return ae}function O(){u&&(u=!1,e.son().pararFondo(5))}return{sostener:p,soltar:T,rotular:m,sale:I,vuelve:re,habla:O,_:()=>({
puesto:i,suena:!!a&&!a.paused,r:c,sueltaFondo:u,dicho:b})}}var Go={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},In=["guion","mensajes","reportes"],Bn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Go[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,Qo=()=>Bn("guion","Abriendo tu guion…"),Wo=()=>Bn("mensajes","Abr\
iendo los mensajes…"),Jo=()=>Bn("reportes","Abriendo tus reportes…");function Zo(e){let{$:a}=e,i={guion:null,mensajes:null,reportes:null},y=!1,s=!1,j=0,w=0,c=0,b="",u=0,p={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function T(P){let g=i[P];if(g&&!g.fallo)return;let D=a("p-"+P),oe=D.querySelector(".cb-marco-dice");g&&g.f.remove();let Me=document.createElement("iframe"),ne=i[P]={f:Me,hola:!1,fallo:!1,t:0};Me.title=Go[P],
Me.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Me.src=e.web+"/cabina/"+P+"?incrustado=cabina",oe.hidden=!1,oe.firstChild.textContent="Abriendo "+p[P]+"…",oe.lastChild.hidden=!0;let K=()=>{ne.hola||
i[P]!==ne||(ne.fallo=!0,oe.hidden=!1,oe.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+p[P]+".",oe.lastChild.hidden=!1)};ne.t=setTimeout(()=>{ne.cargo||K()},15e3),Me.onload=
()=>{fetch(Me.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ne.cargo=!0,ne.fallo=!1,oe.hidden=!0,P==="mensajes"&&setTimeout(()=>{i[P]===ne&&!ne.hola&&(ne.sinHola=!0,de())},2500)},()=>{clearTimeout(ne.t),K()})},D.append(
Me)}function m(P,g){T(P);let D=i[P];D.hola=D.cargo=!1,D.f.src=e.web+"/cabina/"+P+g+"?incrustado=cabina"}let W=(P,g)=>{let D=i[P];if(D&&(D.hola||g.tipo==="guarda"))try{D.f.contentWindow.postMessage(Object.assign({af:"cabi\
na"},g),e.web)}catch{}};window.addEventListener("message",P=>{if(P.origin!==e.web||!P.data)return;let g=P.data.af,D=i[g];if(!D||P.source!==D.f.contentWindow)return;let oe=P.data;if(oe.tipo==="hola")D.hola=!0,D.fallo=!1,clearTimeout(
D.t),a("p-"+g).querySelector(".cb-marco-dice").hidden=!0,W(g,{tipo:"hola"}),W(g,re()),W(g,{tipo:"visible",si:e.seVe(g)}),g==="mensajes"&&de();else if(g==="mensajes"&&oe.tipo==="guardado"){let Me=C.get(oe.id);if(!Me)return;
C.delete(oe.id),clearTimeout(Me.t),oe.ok?Me.si(oe.datos):Me.no({motivo:oe.motivo||"no"})}else g==="reportes"&&oe.tipo==="pide"?e.trae(String(oe.que||""),oe.datos||{}).then(Me=>W(g,{tipo:"trae",id:oe.id,ok:!0,datos:Me}),Me=>W(
g,{tipo:"trae",id:oe.id,ok:!1,motivo:Me&&Me.cerrada?"cerrada":Me&&Me.motivo||(navigator.onLine===!1?"red":"no")})):g==="guion"&&oe.tipo==="voz"?(y=!!oe.quiero,y&&W(g,{tipo:"voz",hablando:s})):g==="guion"&&oe.tipo==="pant\
alla"?e.pantalla(!!oe.completa):g==="mensajes"&&oe.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(oe.cuantos)||0))):g==="mensajes"&&oe.tipo==="ir"&&oe.parte==="guion"&&(T("guion"),e.ver("guion"))}),In.forEach(
P=>{a("p-"+P).querySelector("[data-otra-vez]").onclick=()=>T(P)});let C=new Map,I=0;function ge(P,g,D){return T("mensajes"),new Promise((oe,Me)=>{let ne=++I,K={si:oe,no:Me,que:P,datos:g,ida:!1};C.set(ne,K),de(),K.t=setTimeout(
()=>{C.delete(ne);let Le=i.mensajes;Me({motivo:Le&&Le.cargo&&!Le.hola?"sesion":"red"})},D||25e3)})}function de(){let P=i.mensajes;P&&(P.hola||P.sinHola)&&C.forEach((g,D)=>{g.ida||(g.ida=!0,W("mensajes",{tipo:"guarda",id:D,
que:g.que,datos:g.datos}))})}let re=()=>Object.assign({tipo:"estado"},e.yo());function O(){if(!i.guion&&!i.mensajes&&!i.reportes)return;let P=e.yo(),g=[P.alAire,P.desde,P.microfono,P.cancion].join("|"),D=Date.now();if(g===
b&&!(P.cancion&&D-u>5e3))return;b=g,u=D;let oe=re();In.forEach(Me=>W(Me,oe))}function ae(P){if(!y)return;let g=Date.now();P?(j=j||g,w=g):s||(j=0);let D=s;!s&&j&&g-j>=150?s=!0:s&&g-w>=700&&(s=!1,j=0),(s!==D||s&&g-c>1e3)&&
(c=g,W("guion",{tipo:"voz",hablando:s}))}function L(P){for(let g of In){let D=P.includes(g),oe=a("p-"+g);D&&T(g),oe.dataset.si!==String(D)&&(oe.dataset.si=String(D),oe.setAttribute("aria-hidden",String(!D)),W(g,{tipo:"vi\
sible",si:D}))}}return{abrir:T,irA:m,mostrar:L,estado:O,voz:ae,correo:ge,sesion:()=>{let P=i.mensajes;return!!(P&&P.hola)},_:()=>({guion:!!i.guion,mensajes:!!i.mensajes,reportes:!!(i.reportes&&i.reportes.hola),cartas:C.size,
holaG:!!(i.guion&&i.guion.hola),holaM:!!(i.mensajes&&i.mensajes.hola),habla:s,quiereVoz:y})}}function Yo(){let e=[],a=!1,i=0,y=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(s){e.push(s),y()},cerrar(s){let j=e.lastIndexOf(s);j<0||(e.splice(j,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let w=!1;try{w=history.state&&history.state.af}catch{}w&&(i++,setTimeout(()=>{i=0},700),history.back())},0))},atras(){if(i)return i--,!0;if(!e.length)return a=!1,!1;a=!1;let s=e.pop();return s()===!1&&e.push(s),e.length&&
y(),!0},hay:()=>e.length}}var un={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},tt=(e,a)=>e==="ogg"?.02:un[e].cuadro/a;async function Un(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(ei(a,e))).supported)return a}catch{}return null}var ei=(e,a)=>({codec:un[e].codec,sampleRate:a,numberOfChannels:2,bitrate:un[e].
kbps*1e3});function Hn(e,a,i,y){let s=0,j=new AudioEncoder({error:y,output:(w,c)=>{let b=c&&c.decoderConfig&&c.decoderConfig.description,u=new Uint8Array(w.byteLength);w.copyTo(u),i(u,b?new Uint8Array(b.buffer?b.buffer.slice(
b.byteOffset,b.byteOffset+b.byteLength):b.slice(0)):null)}});return j.configure(ei(e,a)),{poner(w){let c=w.length/2,b=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:c,timestamp:Math.round(
s/a*1e6),data:w});s+=c,j.encode(b),b.close()},cola:()=>j.encodeQueueSize,turno:()=>new Promise(w=>{j.addEventListener("dequeue",w,{once:!0}),setTimeout(w,400)}),acabar:()=>j.flush().then(()=>{try{j.close()}catch{}}),cerrar:()=>{
try{j.close()}catch{}}}}function Xo(e){let a=Math.tan(Math.PI*1681.974450955533/e),i=.7071752369554196,y=Math.pow(10,3.999843853973347/20),s=Math.pow(y,.4996667741545416),j=1+a/i+a*a,w=[(y+s*a/i+a*a)/j,2*(a*a-y)/j,(y-s*a/
i+a*a)/j,2*(a*a-1)/j,(1-a/i+a*a)/j];a=Math.tan(Math.PI*38.13547087602444/e);let c=.5003270373238773,b=1+a/c+a*a,u=[1,-2,1,2*(a*a-1)/b,(1-a/c+a*a)/b],p=new Float64Array(4);return T=>{let m=w[0]*T+p[0];return p[0]=w[1]*T-w[3]*
m+p[1],p[1]=w[2]*T-w[4]*m,T=m,m=u[0]*T+p[2],p[2]=u[1]*T-u[3]*m+p[3],p[3]=u[2]*T-u[4]*m,m}}function Fn(e,a){let i=Xo(a),y=Xo(a),s=tt(e,a)*a,j=0,w=0,c=0,b=s,u=0,p={pico:[],fuerza:[],ahora:0,poner(T){let m=T.length/2;for(let W=0;W<
m;W++){let C=T[W],I=T[m+W],ge=Math.max(C<0?-C:C,I<0?-I:I);ge>j&&(j=ge);let de=i(C),re=y(I);w+=de*de+re*re,c++,u++,u>=b&&(p.pico.push(Mr(j)),p.fuerza.push(w/c),p.ahora=j,j=w=c=0,b+=s)}}};return p}var Mr=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),$n=e=>e?(e-255)/3:-90;function Gn(e,a,i=0,y=e.length){let s=Math.max(1,Math.round(.4/a)),j=Math.max(1,Math.round(.1/a)),w=[],c=m=>-.691+10*Math.log10(m||1e-12);if(y-i<s){
let m=0;for(let W=i;W<y;W++)m+=e[W];return c(m/Math.max(1,y-i))}for(let m=i;m+s<=y;m+=j){let W=0;for(let C=0;C<s;C++)W+=e[m+C];w.push(W/s)}let b=m=>m.reduce((W,C)=>W+C,0)/m.length,u=w.filter(m=>c(m)>-70);if(!u.length)return-90;
let p=c(b(u))-10,T=u.filter(m=>c(m)>p);return c(b(T.length?T:u))}function ai(e,a){let i=0;for(let c of e)c>i&&(i=c);if($n(i)<-50)return[0,e.length];let y=Math.max(117,i-114),s=c=>e[c]>y&&(e[c+1]>y||e[c-1]>y),j=0,w=e.length-
1;for(;j<w&&!s(j);)j++;for(;w>j&&!s(w);)w--;return[Math.max(0,j-Math.round(.12/a)),Math.min(e.length,w+1+Math.round(.35/a))]}function Cr(e,a){let i=Math.round(e*.005),y=1-Math.exp(-1/(e*.12)),s=new Float32Array(i),j=new Float32Array(
i),w=new Float32Array(i).fill(1),c=new Float32Array(i).fill(1),b=0,u=i,p=1,T=1,m=-1,W=0;return(C,I,ge,de,re,O)=>{for(let ae=0;ae<ge;ae++){let L=Math.max(Math.abs(C[ae]),Math.abs(I[ae])),P=L>a?a/L:1;if(c[b]=P,P<=T)T=P,m=W+
i;else if(W>=m){T=1;for(let D=0;D<i;D++)c[D]<T&&(T=c[D]);m=T<1?W+1:W+i}p=T<p?T:p+(T-p)*y,u+=p-w[b],w[b]=p;let g=u/i;de[O+ae]=s[b]*g,re[O+ae]=j[b]*g,s[b]=C[ae],j[b]=I[ae],b=(b+1)%i,W++}}}async function ti({f:e,hz:a,desc:i,
tramos:y,gana:s,cuadros:j,alir:w,sigue:c}){e==="ogg"&&(a=48e3);let b=Math.round(tt(e,a)*a),u=tt(e,a)*1e6,p=Math.round(a*.005),T=Math.round(a*.008),m=Cr(a,.89),W={datos:[],tam:[],desc:i},C=[],I=0,ge=0,de=[],re=null,O=0,ae=p,
L=0,P=0,g=0;for(let[K,Le]of y){let $e=Math.min(K,2);C.push({d:(I+$e)*b,h:(I+$e+Le-K)*b}),I+=$e+Le-K,ge+=(Le-K)*b}let D=K=>{re=re||K},oe=Hn(e,a,(K,Le)=>{W.tam.push(K.length),de.push(K),Le&&(W.desc=Le),e==="m4a"&&de.length>
1500&&(W.datos.push(new Blob(de)),de=[])},D),Me=(K,Le,$e)=>{let Oe=new Float32Array($e),Ye=new Float32Array($e);m(K,Le,$e,Oe,Ye,0);let He=Math.min(ae,$e),Be=Math.min($e-He,ge-O);if(ae-=He,Be<=0)return;let Ge=new Float32Array(
Be*2);Ge.set(Oe.subarray(He,He+Be)),Ge.set(Ye.subarray(He,He+Be),Be),O+=Be,oe.poner(Ge)},ne=new AudioDecoder({error:D,output:K=>{try{let Le=K.numberOfFrames,$e=Math.round(K.timestamp*a/1e6),Oe=new Float32Array(Le),Ye=new Float32Array(
Le);for(K.copyTo(Oe,{planeIndex:0,format:"f32-planar"}),K.copyTo(Ye,{planeIndex:K.numberOfChannels>1?1:0,format:"f32-planar"});L<C.length&&C[L].h<=$e;)L++;for(let He=L;He<C.length&&C[He].d<$e+Le;He++){let Be=C[He],Ge=Math.
max(0,Be.d-$e),ie=Math.min(Le,Be.h-$e),Ne=Be.h-Be.d;if(!(ie<=Ge)){for(let Te=Ge;Te<ie;Te++){let H=$e+Te-Be.d,ce=H<T||Ne-H<=T?Math.min(1,(H+1)/T,(Ne-H)/T)*s:s;Oe[Te]*=ce,Ye[Te]*=ce}Me(Oe.subarray(Ge,ie),Ye.subarray(Ge,ie),
ie-Ge)}}}catch(Le){D(Le)}finally{K.close()}}});ne.configure({codec:un[e].codec,sampleRate:a,numberOfChannels:2,...i?{description:i}:{}});for(let[K,Le]of y)for await(let $e of j(K-Math.min(K,2),Le)){if(re||c&&!c())break;for(ne.
decode(new EncodedAudioChunk({type:"key",timestamp:Math.round(g*u),duration:Math.round(u),data:$e})),g++,ne.decodeQueueSize>40&&await new Promise(Oe=>{ne.addEventListener("dequeue",Oe,{once:!0}),setTimeout(Oe,400)});oe.cola()>
40&&!re;)await oe.turno();w&&performance.now()-P>120&&(P=performance.now(),w(g/I),await new Promise(Oe=>setTimeout(Oe)))}if(!re)try{await ne.flush()}catch(K){D(K)}try{ne.close()}catch{}if(re||c&&!c())throw oe.cerrar(),re||
new Error("parado");for(;O<ge;)Me(new Float32Array(1024),new Float32Array(1024),1024);if(await oe.acabar(),re)throw re;return W.datos=W.datos.concat(de),W}var st=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),ni=e=>new TextEncoder().
encode(e),rt=(...e)=>Uint8Array.from(e),Pt=(...e)=>{let a=new Uint8Array(e.length*2),i=new DataView(a.buffer);return e.forEach((y,s)=>i.setUint16(s*2,y)),a},Ma=(...e)=>Vn(e),Vn=e=>{let a=new Uint8Array(e.length*4),i=new DataView(
a.buffer);for(let y=0;y<e.length;y++)i.setUint32(y*4,e[y]);return a},gt=(...e)=>{let a=new Uint8Array(e.reduce((y,s)=>y+s.length,0)),i=0;for(let y of e)a.set(y,i),i+=y.length;return a},Ea=(e,...a)=>{let i=gt(...a);return gt(
Ma(i.length+8),st(e),i)},Ko=[65536,0,0,0,65536,0,0,0,1073741824],cn=48;function Qn({hz:e,desc:a,tam:i,partes:y,d:s={}}){let j=i.length,w=j*1024/e,c=Math.round(w*1e3),b=i.reduce((ae,L)=>ae+L,0),u=Math.round(b*8/Math.max(w,
.1)),p=(ae,L)=>gt(rt(ae,128,128,128,L.length),L),T=Ea("esds",Ma(0),p(3,gt(Pt(1),rt(0),p(4,gt(rt(64,21,0,0,0),Ma(Math.round(u*1.3),u),p(5,a))),p(6,rt(2))))),m=Math.ceil(j/cn),W=j%cn,C=[];m-(W?1:0)>0&&C.push(1,cn,1),W&&C.push(
m,W,1);let I=(ae,L)=>L?Ea(ae,Ea("data",Ma(1,0),ni(L))):rt(),ge=Ea("udta",Ea("meta",Ma(0),Ea("hdlr",Ma(0,0),st("mdirappl"),Ma(0,0),rt(0)),Ea("ilst",I("©nam",s.titulo),I("©ART",s.artista),I("©alb",s.album),I("©day",s.fecha)))),
de=ae=>{let L=new Array(m),P=ae;for(let g=0,D=0;g<m;g++){L[g]=P;for(let oe=0;oe<cn&&D<j;oe++)P+=i[D++]}return Ea("moov",Ea("mvhd",Ma(0,0,0,1e3,c,65536),Pt(256,0),Ma(0,0,...Ko,0,0,0,0,0,0,2)),Ea("trak",Ea("tkhd",Ma(7,0,0,
1,0,c,0,0),Pt(0,0,256,0),Ma(...Ko,0,0)),Ea("mdia",Ea("mdhd",Ma(0,0,0,e,j*1024),Pt(21956,0)),Ea("hdlr",Ma(0,0),st("soun"),Ma(0,0,0),st("Sonido\0")),Ea("minf",Ea("smhd",Ma(0,0)),Ea("dinf",Ea("dref",Ma(0,1),Ea("url ",Ma(1)))),
Ea("stbl",Ea("stsd",Ma(0,1),Ea("mp4a",rt(0,0,0,0,0,0),Pt(1),Ma(0,0),Pt(2,16,0,0),Ma(e*65536),T)),Ea("stts",Ma(0,1,j,1024)),Ea("stsc",Ma(0,C.length/3,...C)),Ea("stsz",Ma(0,0,j),Vn(i)),Ea("stco",Ma(0,m),Vn(L)))))),ge)},re=Ea(
"ftyp",st("M4A "),Ma(0),st("M4A mp42isom")),O=re.length+de(0).length+8;return new Blob([re,de(O),Ma(b+8),st("mdat"),...y],{type:"audio/mp4"})}var jr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let i=a<<24;for(let y=0;y<
8;y++)i=i&2147483648?i<<1^79764919:i<<1;e[a]=i>>>0}return e})();function Wn({hz:e,desc:a,cuadros:i,d:y={}}){let s=(Date.now()&2147483647)>>>0,j=[],w=0,c=(I,ge,de)=>{let re=[];for(let g of de){let D=g.length;for(;D>=255;)
re.push(255),D-=255;re.push(D)}let O=new Uint8Array(27+re.length+de.reduce((g,D)=>g+D.length,0)),ae=new DataView(O.buffer);O.set(st("OggS")),O[5]=I,ae.setUint32(6,ge>>>0,!0),ae.setUint32(10,Math.floor(ge/4294967296),!0),
ae.setUint32(14,s,!0),ae.setUint32(18,w++,!0),O[26]=re.length,O.set(re,27);let L=27+re.length;for(let g of de)O.set(g,L),L+=g.length;let P=0;for(let g=0;g<O.length;g++)P=(P<<8^jr[(P>>>24^O[g])&255])>>>0;ae.setUint32(22,P,
!0),j.push(O)},b=I=>rt(I&255,I>>8&255,I>>16&255,I>>24&255),u=a&&a.length>=19?a[10]|a[11]<<8:312,p=I=>{let ge=ni(I);return gt(b(ge.length),ge)},T=[["TITLE",y.titulo],["ARTIST",y.artista],["ALBUM",y.album],["DATE",y.fecha]].
filter(I=>I[1]).map(I=>p(I[0]+"="+I[1]));c(2,0,[gt(st("OpusHead"),rt(1,2,u&255,u>>8),b(e),rt(0,0,0))]),c(0,0,[gt(st("OpusTags"),p("Cabina"),b(T.length),...T)]);let m=[],W=0,C=0;return i.forEach((I,ge)=>{let de=Math.floor(
I.length/255)+1;(W+de>250||m.length>=50)&&(c(0,C*960,m),m=[],W=0),m.push(I),W+=de,C++,ge===i.length-1&&c(4,C*960,m)}),new Blob(j,{type:"audio/ogg"})}var kr=3,oi=90,qr=3*3600,Lr=-14,zr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,ri=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,si=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,li='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',ci=e=>`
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
  </div></div>`;function xr(){let e={piezas:new Map,trozos:new Map},a=null,i=!1,y=()=>a||(a=new Promise((w,c)=>{let b=indexedDB.open("af-grabaciones",1);b.onerror=()=>c(b.error),b.onblocked=()=>c(new Error("ocupada")),b.
onupgradeneeded=()=>{b.result.createObjectStore("piezas",{keyPath:"id"}),b.result.createObjectStore("trozos",{keyPath:["id","k"]})},b.onsuccess=()=>{let u=b.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),
a=null},w(u)}}).catch(w=>{throw a=null,w})),s=async(w,c,b)=>{let u=await y();return new Promise((p,T)=>{let m=u.transaction(w,c),W=b(m);m.oncomplete=()=>p(W&&W.result),m.onabort=m.onerror=()=>T(m.error||new Error("no se \
guardó"))})},j=w=>IDBKeyRange.bound([w,0],[w,1e9]);return{sinDisco:()=>i,pieza:w=>(i?Promise.resolve(e.piezas.set(w.id,w)):s(["piezas"],"readwrite",c=>c.objectStore("piezas").put(w))).catch(c=>{throw i=!0,e.piezas.set(w.
id,w),c}),trozo:(w,c)=>i?(e.trozos.set(w.id+":"+w.k,w),Promise.resolve()):s(["piezas","trozos"],"readwrite",b=>(b.objectStore("trozos").put(w),b.objectStore("piezas").put(c))),enMemoria(w){e.trozos.set(w.id+":"+w.k,w)},async piezas(){
let w=[];try{w=await s(["piezas"],"readonly",c=>c.objectStore("piezas").getAll())}catch{}return w.filter(c=>!e.piezas.has(c.id)).concat([...e.piezas.values()])},async trozos(w){let c=[];try{c=await s(["trozos"],"readonly",
u=>u.objectStore("trozos").getAll(j(w)))}catch{}let b=[...e.trozos.values()].filter(u=>u.id===w&&!c.some(p=>p.k===u.k));return c.concat(b).sort((u,p)=>u.k-p.k)},async borrar(w){e.piezas.delete(w),[...e.trozos.keys()].forEach(
c=>{c.indexOf(w+":")===0&&e.trozos.delete(c)});try{await s(["piezas","trozos"],"readwrite",c=>(c.objectStore("trozos").delete(j(w)),c.objectStore("piezas").delete(w)))}catch{}}}}var Jt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),i=Math.floor(e/60)%60;return(a?a+":"+String(i).padStart(2,"0"):i)+":"+String(e%60).padStart(2,"0")},Zt=e=>e.reduce((a,[i,y])=>a+y-i,0);function Jn(e,a,i){let y=[],s=0;for(let[j,w]of e){let c=Math.max(a-s,0),
b=Math.min(i-s,w-j);b>c&&y.push([j+c,j+b]),s+=w-j}return y}var ii=e=>e.reduce((a,[i,y])=>{let s=a[a.length-1];return y>i&&(s&&s[1]===i?s[1]=y:a.push([i,y])),a},[]);function ui(e){let{$:a,I:i,O:y,recordar:s}=e,j=xr(),w=(o,B)=>{
o.textContent!==B&&(o.textContent=B)},c=null,b="vivo",u=null,p=[],T=new WeakSet,m=!1;async function W(){if(!(m||c)){m=!0;try{await C()}finally{m=!1}}}async function C(){e.faltar("");let o=await I();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let B=e.yo();if(!B.flujo&&!B.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?ge(o):e.esperarVoz(
()=>ge(o))}async function I(){let o=e.motor(),B=await Un(o.sampleRate);if(B)return{ctx:o,f:B,hz:o.sampleRate};let fe=await Un(48e3);if(!fe)return null;try{return u=u||new AudioContext({sampleRate:48e3}),{ctx:u,f:fe,hz:48e3,
puente:!0}}catch{return null}}function ge(o){let B=3,fe=0;e.mesa().cerrar();let h=()=>{clearTimeout(fe),e.pronto(!1),e.cerrarHoja()},q=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(q?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(q?[["Abri\
r mi micrófono",()=>{h(),e.habla(),W()}]]:[]).concat([["Todavía no",h]]));let R=()=>{if(a("hoja").hidden){e.pronto(!1);return}let Z=a("cuenta");Z&&(Z.textContent=B),B-- >0?fe=setTimeout(R,1e3):(h(),de(o))};R()}async function de({
ctx:o,f:B,hz:fe,puente:h}){let q=new Date;e.faltar(""),e.motor(),h&&o.resume().catch(()=>{});try{if(!T.has(o)){let Z=URL.createObjectURL(new Blob([zr],{type:"text/javascript"}));await o.audioWorklet.addModule(Z),URL.revokeObjectURL(
Z),T.add(o)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let R=c={p:{id:"g"+q.getTime().toString(36),creada:q.getTime(),late:Date.now(),estado:"graba",
f:B,hz:fe,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};R.mide=Fn(B,fe),R.cada=Math.round(kr/tt(B,fe)),O(R),R.nodo=
new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),R.nodo.port.onmessage=Z=>{if(Z.data==="fin"){R.fin&&R.fin();return}if(!R.
cerrado){R.mide.poner(Z.data);try{R.com.poner(Z.data)}catch(Y){ae(R,Y)}}},R.nada=o.createGain(),R.nada.gain.value=0,R.de=h?o.createMediaStreamSource(e.chorro()):e.nodo(),R.de.connect(R.nodo),R.nodo.connect(R.nada),R.nada.
connect(o.destination),e.fase("graba"),R.nodo.port.postMessage(1),e.atras.abrir(re),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),j.pieza(R.p).catch(()=>L(R)),e.despierta(),e.pintar()}
let re=()=>(K(),!1),O=o=>{o.com=Hn(o.p.f,o.p.hz,(B,fe)=>{fe&&!o.p.desc&&(o.p.desc=fe),o.tam.push(B.length),o.buf.push(B),o.buf.length>=o.cada&&P(o)},B=>ae(o,B))};function ae(o,B){o.mal||c!==o||(o.mal=String(B&&B.message||
B),D().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function L(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigu\
e, pero no cierres la página hasta guardarla en la radio."))}function P(o){let B=o.buf.length;if(!B)return o.cola;for(;o.mide.pico.length<o.van+B;)o.mide.pico.push(0),o.mide.fuerza.push(0);let fe=o.van,h={id:o.p.id,k:o.
k++,d:fe,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice(fe,fe+B)),pico:Uint8Array.from(o.mide.pico.slice(fe,fe+B)),fuerza:Float32Array.from(o.mide.fuerza.slice(fe,fe+B))};o.buf=[],o.van+=B,o.p.n=o.van,o.p.late=Date.now(),
o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let q=Object.assign({},o.p,{tramos:o.p.tramos.map(R=>R.slice())});return o.cola=o.cola.then(()=>j.trozo(h,q)).catch(()=>{j.enMemoria(h),L(o)}),o.cola}let g=()=>{if(!c)return 0;
let o=c.p.tramos,B=c.pausa?0:c.mide.pico.length-o[o.length-1][1];return(Zt(o)+Math.max(0,B))*tt(c.p.f,c.p.hz)};async function D(){let o=c;if(o){if(o.pausa){for(;c===o&&!o.lista;)await new Promise(B=>setTimeout(B,40));return}
o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),aa(),await new Promise(B=>{o.fin=B,o.nodo.port.postMessage(0),setTimeout(B,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}
o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),P(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=ii(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,
o.lista=!0,aa(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function oe(){let o=c;if(!o||!o.pausa||!o.lista)return;Be(),e.faltar("");let B=e.yo();if(!B.mudo&&(!B.flujo||Date.now()-
B.conSenal>1500)&&!await e.abrirMic(!0))return c!==o?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(c!==o)return;let fe=o.tam.
length,h=o.mide=Fn(o.p.f,o.p.hz);h.pico=new Array(fe).fill(0),h.fuerza=new Array(fe).fill(0),O(o),o.p.tramos.push([fe,fe]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),aa()}function Me(o){let B=c;if(!B||!B.lista)return;Be();let fe=Math.round(o/tt(B.p.f,B.p.hz)),h=B.p.tramos,q=Zt(h);B.quitado.push(h),B.p.tramos=
Jn(h,0,Math.max(0,q-fe)),B.p.tramos.length||(B.p.tramos=[[0,0]]),j.pieza(Object.assign({},B.p)).catch(()=>{}),aa(),e.pintar()}function ne(){let o=c;!o||!o.quitado.length||(Be(),o.p.tramos=o.quitado.pop(),j.pieza(Object.assign(
{},o.p)).catch(()=>{}),aa(),e.pintar())}async function K(){let o=c;if(!o||(await D(),c!==o))return;let B=g();if(B>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Jt(B)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),oe()}],["Sí, terminar",()=>{e.cerrarHoja(),Le(o)},"fuerte"]]);return}Le(o)}async function Le(o){Be(),c=null,e.atras.cerrar(re);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.
disconnect()}catch{}o.com.cerrar();let B=Zt(o.p.tramos)*tt(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),aa(),B<.5){await j.borrar(o.p.id),e.contarle("No quedó nada grabado.");
return}o.p.estado="lista",o.p.tipo=B<=oi?"jingle":"programa",await j.pieza(o.p).catch(()=>{}),await ze(),fa(o.p)}function $e(){!c||c.pausa||!e.movil||(c.sola=!0,D())}function Oe(){!c||!c.sola||(c.sola=!1,e.contarle("La g\
rabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function Ye(){!c||c.pausa||(D(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo \
y toca «Seguir grabando»."))}let He=null;function Be(){let o=He;if(o){He=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),aa()}}function Ge(o,B,fe,h,q){Be();let R=e.
motor(),Z=new Audio(URL.createObjectURL(o)),Y=R.createGain(),je=R.createDynamicsCompressor();je.threshold.value=-2,je.knee.value=0,je.ratio.value=20,je.attack.value=.002,je.release.value=.1,Y.gain.value=Math.pow(10,(h||0)/
20),R.createMediaElementSource(Z).connect(Y),Y.connect(je),je.connect(e.casa());let v=He={a:Z,g:Y,l:je,u:Z.src,t:0},t=()=>{He===v&&(Be(),q&&q(null))};return Z.onended=Z.onerror=t,Z.onloadedmetadata=()=>{B>0&&(Z.currentTime=
B)},v.t=setInterval(()=>{He===v&&(Z.currentTime>=fe-.02&&Z.currentTime>B?t():q&&q(Z.currentTime))},40),Z.play().catch(t),aa(),v}async function ie(o){let B=await j.trozos(o.id);if(!B.length&&o.n>0&&(await new Promise(A=>setTimeout(
A,400)),B=await j.trozos(o.id),!B.length))throw new Error("no se pudo leer");let fe=[],h=[],q=[],R=[];for(let A of B){R.push(fe.length);for(let N=0;N<A.tam.length;N++)fe.push(A.tam[N]),h.push(A.pico[N]),q.push(A.fuerza[N])}
let Z=ii(o.tramos.map(([A,N])=>[Math.min(A,fe.length),Math.min(N,fe.length)]));!Z.length&&fe.length&&(Z=o.tramos=[[0,fe.length]]);let Y=A=>[].concat(...Z.map(([N,le])=>A.slice(N,le))),je=-1,v=null,t=null;async function*d(A,N){
let le=Math.max(0,R.findIndex((F,V)=>A<(V+1<R.length?R[V+1]:fe.length)));for(let F=A;F<N;F++){for(;le+1<R.length&&F>=R[le+1];)le++;if(je!==le){v=new Uint8Array(await B[le].b.arrayBuffer()),t=[0];for(let ee of B[le].tam)t.
push(t[t.length-1]+ee);je=le}let V=F-R[le];yield v.subarray(t[V],t[V+1])}}function S(A){let N=[];for(let[le,F]of A)B.forEach((V,ee)=>{let pe=Math.max(le,R[ee]),ye=Math.min(F,R[ee]+V.tam.length);if(ye<=pe)return;let me=0,
ue=0;for(let Je=0;Je<ye-R[ee];Je++)Je<pe-R[ee]&&(me+=V.tam[Je]),ue+=V.tam[Je];N.push(V.b.slice(me,ue))});return N}return{p:o,tam:fe,tramos:Z,pico:Y(h),fuerza:Y(q),cuadros:d,partes:S,seg:tt(o.f,o.hz)}}let Ne=o=>({titulo:o.
titulo||ce(o),artista:o.tipo==="programa"&&y.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});
async function Te(o,B,fe){let{f:h,hz:q,desc:R}=o.p;if(h==="m4a")return Qn({hz:q,desc:R,tam:[].concat(...B.map(([Y,je])=>o.tam.slice(Y,je))),partes:o.partes(B),d:fe});let Z=[];for(let[Y,je]of B)for await(let v of o.cuadros(
Y,je))Z.push(v.slice());return Wn({hz:q,desc:R,cuadros:Z,d:fe})}async function H(o,B,fe,h,q){let R=Jn(o.tramos,B,fe),Z=Ne(o.p),{f:Y,hz:je,desc:v}=o.p;if(Math.abs(h)<1.2)return Te(o,R,Z);let t=await ti({f:Y,hz:je,desc:v,tramos:R,
gana:Math.pow(10,h/20),cuadros:o.cuadros,alir:q});return Y==="m4a"?Qn({hz:je,desc:t.desc||v,tam:t.tam,partes:t.datos,d:Z}):Wn({hz:je,desc:t.desc||v,cuadros:t.datos,d:Z})}let ce=o=>{let B=new Date(o.creada),fe=B.toLocaleDateString(
"es-US",{day:"numeric",month:"long"});return o.tipo==="jingle"?"Jingle del "+fe+", "+B.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):y.titulo&&y.titulo.trim()||"Programa del "+fe},G=null,
Ee=0,De=0,Pe=0,Ce=new Map,ra=null,ia=0;a("ficha").addEventListener("click",o=>{Date.now()-ia<450&&(ia=Date.now(),o.stopPropagation(),o.preventDefault())},!0);async function fa(o){o.tipo||(o.tipo=Zt(o.tramos)*tt(o.f,o.hz)<=
oi?"jingle":"programa");let B;try{B=await ie(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(G=B,ra=null,!G.pico.length){G=null,
e.contarle("Esa grabación está vacía."),await j.borrar(o.id),ze();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&(o.mano=!0),Pe=0,o.corte?[Ee,De]=o.corte:J(),a("f-nombre").value=o.
titulo||ce(o),a("ficha").hidden=!1,ia=Date.now(),e.tapar(!0),e.atras.abrir(X),a("f-cuerpo").scrollTop=0,se(),requestAnimationFrame(ke),a("f-x").focus({preventScroll:!0})}let J=()=>{[Ee,De]=G.p.silencio?ai(G.pico,G.seg):[
0,G.pico.length]},Se=()=>{if(!G.p.pareja)return 0;let o=Gn(G.fuerza,G.seg,Ee,De);return o<-60?0:Math.max(-12,Math.min(18,Lr-o))};function X(){if(!a("ficha").hidden){if(Be(),G){G.p.titulo=a("f-nombre").value.trim();let o=Ce.
get(G.p.id);(!o||o.mal)&&j.pieza(G.p).catch(()=>{})}G=null,ra=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(X)}}function se(){if(!G)return;let o=G.p,B=Ce.get(o.id),fe=(De-Ee)*G.seg;w(a("f-dura")," de "+Jt(fe)),w(a(
"f-va"),Jt(Math.max(0,Pe-Ee)*G.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").hidden=o.tipo!=="jingle",a("f-mano").parentNode.
hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.tipo===o.tipo))),a("f-oye").innerHTML=He?i.pausa:i.play;let h=G.pico.length;[["f-de",Ee],["\
f-a",De]].forEach(([Y,je])=>{let v=a(Y);v.style.left=je/h*100+"%",v.setAttribute("aria-valuemin",0),v.setAttribute("aria-valuemax",Math.round(h*G.seg)),v.setAttribute("aria-valuenow",Math.round(je*G.seg)),v.setAttribute(
"aria-valuetext",Jt(je*G.seg))}),a("f-aqui").style.left=Math.max(Ee,Pe)/h*100+"%";let q=!!B&&!B.mal;a("f-cuerpo").dataset.ocupada=String(q);let R=a("f-guarda");R.disabled=q,w(R,q?"Guardando…":B?"Intentar otra vez":"Gua\
rdar en la radio");let Z=a("f-dice");Z.hidden=!B,B&&(w(Z,B.t),Z.dataset.tono=B.mal?"mal":""),a("f-prog").hidden=!q,q&&(a("f-prog").firstChild.style.transform=`scaleX(${B.n||0})`)}function ke(){if(!G)return;let o=a("f-pin\
ta"),B=o.clientWidth,fe=o.clientHeight,h=Math.min(window.devicePixelRatio||1,2),q=o.getContext("2d");o.width=B*h,o.height=fe*h,q.setTransform(h,0,0,h,0,0);let R=G.pico.length,Z=Math.max(1,Math.floor(B/4)),Y=R/Z;for(let je=0;je<
Z;je++){let v=0;for(let S=Math.floor(je*Y);S<Math.max(Math.floor(je*Y)+1,Math.floor((je+1)*Y))&&S<R;S++)G.pico[S]>v&&(v=G.pico[S]);let t=Math.max(2,Math.pow(Math.max(0,($n(v)+48)/48),1.3)*(fe-8)),d=(je+.5)*Y;q.fillStyle=
d>=Ee&&d<=De?"#ffb347":"rgba(251,238,214,.2)",q.fillRect(je*4+.5,(fe-t)/2,3,t)}}let r=()=>{G.p.corte=[Ee,De],Pe=Math.max(Ee,Math.min(De,Pe)),se(),ke()};function x(o,B){let fe=Math.max(1,Math.round(.4/G.seg));B=Math.round(
Math.max(0,Math.min(G.pico.length,B))),o==="f-de"?Ee=Math.min(B,De-fe):De=Math.max(B,Ee+fe),Ee=Math.max(0,Ee),Be(),r()}["f-de","f-a"].forEach(o=>{let B=a(o);B.addEventListener("pointerdown",fe=>{if(!G||fe.button)return;fe.
preventDefault(),B.focus({preventScroll:!0});try{B.setPointerCapture(fe.pointerId)}catch{}let h=a("f-onda").getBoundingClientRect(),q=Z=>x(o,(Z.clientX-h.left)/h.width*G.pico.length),R=()=>{B.removeEventListener("pointer\
move",q)};B.addEventListener("pointermove",q),B.addEventListener("pointerup",R,{once:!0}),B.addEventListener("pointercancel",R,{once:!0})}),B.addEventListener("keydown",fe=>{let h={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,
PageUp:2}[fe.key];!G||!h||(fe.preventDefault(),x(o,(o==="f-de"?Ee:De)+h/G.seg))})}),a("f-onda").addEventListener("click",o=>{if(!G||o.target.closest(".cb-tope"))return;let B=a("f-onda").getBoundingClientRect();Pe=Math.max(
Ee,Math.min(De,(o.clientX-B.left)/B.width*G.pico.length));let fe=!!He;Be(),se(),fe&&U()});async function U(){if(!G)return;if(He){Be(),se();return}let o=G;ra||(ra=await Te(o,o.tramos,{})),G===o&&((Pe<Ee||Pe>=De-2)&&(Pe=Ee),
Ge(ra,Pe*o.seg,De*o.seg,Se(),B=>{G===o&&(Pe=B==null?Ee:B/o.seg,se())}),se())}a("f-oye").onclick=U,a("f-desde").onclick=()=>G&&x("f-de",Pe),a("f-hasta").onclick=()=>G&&x("f-a",Pe),a("f-silen").onchange=o=>{G.p.silencio=o.
target.checked,Be(),J(),r(),o.target.checked&&(G.p.corte=null)},a("f-pareja").onchange=o=>{G.p.pareja=o.target.checked,Be(),se()},a("f-suena").onchange=o=>{G.p.suena=o.target.checked},a("f-mano").onchange=o=>{G.p.mano=o.
target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(o=>{o.onclick=()=>{let B=a("f-nombre"),fe=ce(G.p);G.p.tipo=o.dataset.tipo,(!B.value.trim()||B.value===fe)&&(B.value=ce(G.p)),se()}}),a("f-nombre").oninput=
o=>{G&&(G.p.titulo=o.target.value.trim())},a("f-x").onclick=()=>X(),window.addEventListener("resize",()=>{G&&ke()}),a("f-guarda").onclick=()=>{G.p.titulo=a("f-nombre").value.trim()||ce(G.p),we(G,Ee,De,Se())},a("f-baja").
onclick=async()=>{let o=G,B=Se(),fe=Ee,h=De;G.p.titulo=a("f-nombre").value.trim()||ce(G.p),w(a("f-baja"),"Preparando…");try{let q=await H(o,fe,h,B),R=document.createElement("a");R.href=URL.createObjectURL(q),R.download=
o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(o.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(R),R.click(),R.remove(),setTimeout(()=>URL.revokeObjectURL(R.href),6e4)}catch{e.contarle("No se pudo preparar el arc\
hivo. Intenta otra vez.")}w(a("f-baja"),"Descargar")};let E=(o,B)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),G&&
G.p.id===o.id){let fe=j;X(),await fe.borrar(o.id)}else await j.borrar(o.id);await ze(),B&&B()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>E(G.p),a("f-otra").onclick=()=>E(G.p,()=>{ca("grabar"),W()});
async function we(o,B,fe,h){let q=o.p;if(Ce.has(q.id)&&!Ce.get(q.id).mal)return;let R={t:"Preparando el sonido…",n:0,mal:!1};Ce.set(q.id,R),j.pieza(q).catch(()=>{}),Be();let Z="",Y=(je,v)=>{R.t=je,R.n=v,G&&G.p.id===q.id&&
se(),e.programas().pintar()};Y(R.t,0);try{R.blob||(R.blob=await H(o,B,fe,h,S=>Y("Preparando el sonido… "+Math.round(S*100)+" %",S*.3)));let je=e.programas(),v=(fe-B)*o.seg,t=await je.subir({blob:R.blob,tipo:q.tipo,titulo:q.
titulo,artista:Ne(q).artista,creada:q.creada,ext:q.f,segundos:v,alir:(S,A)=>Y(A||"Subiendo a la radio… "+Math.round(S*100)+" %",.3+S*.7)});e.guardada({creada:q.creada,id:t.id,s:v}),q.tipo==="jingle"&&(q.suena&&await je.
entreCanciones(t,!0).catch(()=>{Z=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),q.mano&&e.mesa().ponerSep({id:t.id,t:q.titulo,a:"Tuyo",s:Math.round(v),k:""}));let d=G&&G.p.id===q.id;d&&X(),await j.borrar(
q.id),Ce.delete(q.id),await ze(),je.guardado(t,q,d&&!e.yo().aire,Z)}catch(je){R.mal=!0,Y(je&&je.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo\
 aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),je&&je.cerrada&&e.programas().entrar()}}
let _e=0;async function ze(){let o=await j.piezas(),B=Date.now(),fe=!1;for(let h of o)if(h.estado==="graba"&&!(c&&c.p.id===h.id)){if(B-h.late<2e4){clearTimeout(_e),_e=setTimeout(ze,21e3);continue}h.estado="lista",h.cortada=
fe=!0,await j.pieza(h).catch(()=>{})}return fe&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),p=o.filter(h=>h.estado==="lista").sort((h,q)=>q.creada-h.creada),
e.programas().pintar(),aa(),p}function ca(o){b=o,document.getElementById("cb").dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(B=>B.setAttribute("aria-pressed",String(B.dataset.para===o))),e.faltar(""),e.
pintar()}a("para").querySelectorAll("[data-para]").forEach(o=>{o.onclick=()=>ca(o.dataset.para)});function aa(){let o=c,B=a("g-pausa");if(B.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.lista,!o)return;let fe=String(o.pausa);
B.dataset.cerrado!==fe&&(B.dataset.cerrado=fe,B.firstChild.innerHTML=o.pausa?i.punto:i.pausa),w(B.querySelector("b"),o.pausa?"Seguir":"Grabando"),w(B.querySelector("small"),o.pausa?"Llevas "+Jt(Math.floor(g())):"Toca par\
a pausar"),B.disabled=o.pausa&&!o.lista,a("g-dev").hidden=!o.quitado.length;let h=a("g-oir");h.dataset.va!==String(!!He)&&(h.dataset.va=String(!!He),h.innerHTML=(He?i.pausa:i.play)+(He?"Parar":"Oír el final"))}a("g-paus\
a").onclick=()=>la(),a("g-dev").onclick=ne,a("pausa").querySelectorAll("[data-quita]").forEach(o=>{o.onclick=()=>Me(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=c;if(!o||!o.lista)return;if(He){Be();return}
let B=await ie(o.p),fe=B.pico.length,h=Math.max(0,fe-Math.round(8/B.seg)),q=await Te(B,Jn(B.tramos,h,fe),{});c===o&&o.pausa&&Ge(q,0,1e9,0)},setInterval(()=>{if(c&&!c.pausa&&g()>qr){let o=c;e.contarle("Llegaste a tres hor\
as: la grabación se cerró sola. Está a salvo.",!0),D().then(()=>{c===o&&Le(o)})}c&&c.lista&&Date.now()-c.latio>8e3&&(c.latio=c.p.late=Date.now(),j.pieza(Object.assign({},c.p)).catch(()=>{}))},1e3),ze(),aa();let la=()=>c&&
c.pausa?oe():D();return{empezar:W,terminar:K,alternar:la,sale:$e,vuelve:Oe,corte:Ye,refrescar:ze,dura:g,abrir:o=>{let B=p.find(fe=>fe.id===o);B&&fa(B)},borrar:E,para:()=>b,elegir:ca,graba:()=>!!c,enPausa:()=>!!c&&c.pausa,
abierta:()=>!a("ficha").hidden,subiendo:()=>[...Ce.values()].some(o=>!o.mal),tecla:o=>o.key!=="Escape"||a("ficha").hidden?!1:(X(),!0),piezas:()=>p.map(o=>({id:o.id,t:o.titulo||ce(o),creada:o.creada,s:(o.corte?o.corte[1]-
o.corte[0]:Zt(o.tramos))*tt(o.f,o.hz),cortada:!!o.cortada,trabajo:Ce.get(o.id)||null})),pintar:aa,_:()=>({para:b,va:c&&{f:c.p.f,hz:c.p.hz,n:c.tam.length,pausa:c.pausa,lista:c.lista,tramos:c.p.tramos,mal:c.mal},z:G&&{a:Ee,
b:De,n:G.pico.length,gana:Se(),volumen:Gn(G.fuerza,G.seg,Ee,De)},piezas:p.length,sinDisco:j.sinDisco()})}}var di=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var fn=40,Rt=48e3,Zn=24e3,bi={codec:"opus",sampleRate:Rt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:fn*1e3}},fi=null,hi=()=>fi||(fi=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(bi),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Rt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),vi=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},gi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},dn=256;function yi(e,a){let i=e/a;if(i===1)return b=>b;let y=Math.min(1,a/e)*.9,s=Math.ceil(10/y),j=new Float32Array(2*s*(dn+1));for(let b=0;b<=dn;b++)for(let u=0;u<2*s;u++){let p=u-
s+1-b/dn,T=Math.PI*y*p;j[b*2*s+u]=Math.abs(p)<s?y*(T?Math.sin(T)/T:1)*(.5+.5*Math.cos(Math.PI*p/s)):0}let w=new Float32Array(s-1),c=s-1;return b=>{let u=new Float32Array(w.length+b.length);u.set(w),u.set(b,w.length);let p=new Float32Array(
Math.max(0,Math.ceil((u.length-s-c)/i)));for(let W=0;W<p.length;W++){let C=c+W*i,I=Math.floor(C),ge=Math.round((C-I)*dn)*2*s,de=I-s+1,re=0;for(let O=0;O<2*s;O++)re+=u[de+O]*j[ge+O];p[W]=re}let T=c+p.length*i,m=Math.floor(
T)-s+1;return w=u.slice(m),c=T-m,p}}var wi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),_r=[-1,-1,-1,-1,2,4,6,8];function Ei(e,a){let i=wi[e.i],y=(i>>3)+(a&4?i:0)+(a&2?i>>1:0)+(a&1?i>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-y:y))),e.i=Math.max(0,Math.min(88,e.i+_r[a&7]))}function Pr(e,a){let i=new Uint8Array(3+Math.ceil(e.length/2));new DataView(i.buffer).setInt16(0,a.v,!0),i[2]=a.i;for(let y=0;y<e.length;y++){
let s=wi[a.i],j=Math.max(-32768,Math.min(32767,Math.round(e[y]*32767)))-a.v,w=0;j<0&&(w=8,j=-j),j>=s&&(w|=4,j-=s),j>=s>>1&&(w|=2,j-=s>>1),j>=s>>2&&(w|=1),Ei(a,w),i[3+(y>>1)]|=y&1?w<<4:w}return i}function Rr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},i=new Float32Array((e.length-3)*2);for(let y=0;y<i.length;y++){let s=e[3+(y>>1)];Ei(a,y&1?s>>4:s&15),i[y]=a.v/32768}return i}var pi=null,mi=null,Si=e=>(mi!==
e&&(mi=e,pi=e.audioWorklet.addModule(URL.createObjectURL(new Blob([di],{type:"text/javascript"})))),pi);async function Ti(e,a,i){await Si(e);let y=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),s={v:0,i:0},j=!1,w=!1,c=null,b=!1,u=0,p=null,T=new Float32Array(0),m=()=>{p=yi(e.sampleRate,w&&!b?Rt:Zn),T=new Float32Array(0)};return y.port.onmessage=({data:W})=>{if(!j||!p)return;let C=w&&!b,I=(C?Rt:Zn)*fn/1e3,
ge=p(W),de=new Float32Array(T.length+ge.length);de.set(T),de.set(ge,T.length);let re=0;for(;re+I<=de.length;re+=I){let O=de.slice(re,re+I);if(!C){i({opus:!1,datos:Pr(O,s)});continue}(!c||c.state!=="configured")&&(c=new AudioEncoder(
{output:L=>{let P=new Uint8Array(L.byteLength);L.copyTo(P),j&&i({opus:!0,datos:P})},error:()=>{b=!0,m()}}),c.configure(bi));let ae=new AudioData({format:"f32-planar",sampleRate:Rt,numberOfFrames:I,numberOfChannels:1,timestamp:u+=
fn*1e3,data:O});c.encode(ae),ae.close()}T=de.slice(re)},a.connect(y),y.connect(e.destination),{pon(W,C){W===j&&C===w||(w=C,j=W,W&&m(),y.port.postMessage(W))},quita(){j=!1,y.port.onmessage=null;try{a.disconnect(y)}catch{}
y.disconnect(),c&&c.state!=="closed"&&c.close()}}}async function Ai(e,a){await Si(e);let i=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),y={},s=null,j=0;i.connect(a);let w=(c,b)=>{let u=(y[b]||
(y[b]=yi(b,e.sampleRate)))(c);i.port.postMessage(u,[u.buffer])};return{llega(c){if(!c.opus)return w(Rr(c.datos),Zn);typeof AudioDecoder=="function"&&((!s||s.state!=="configured")&&(s=new AudioDecoder({output:b=>{let u=new Float32Array(
b.numberOfFrames),p=b.sampleRate;b.copyTo(u,{planeIndex:0,format:"f32-planar"}),b.close(),w(u,p)},error:()=>{}}),s.configure({codec:"opus",sampleRate:Rt,numberOfChannels:1})),s.decode(new EncodedAudioChunk({type:"key",timestamp:j+=
fn*1e3,data:c.datos})))},quita(){i.disconnect(),s&&s.state!=="closed"&&s.close()}}}var Or={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},Nr=1500,Ir=12e3;function Br(e,a){let i=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!i)return e;let y=i[1],
s=new RegExp("a=fmtp:"+y+" ([^\\r\\n]*)"),j=s.exec(e),w={};(j&&j[1]||"").split(";").forEach(b=>{let[u,p]=b.trim().split("=");u&&(w[u]=p)}),Object.assign(w,a);let c="a=fmtp:"+y+" "+Object.keys(w).map(b=>b+"="+w[b]).join("\
;");return j?e.replace(s,c):e.replace(new RegExp("(a=rtpmap:"+y+" [^\\r\\n]*)"),`$1\r
`+c)}var Vr={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Mi(e){let a=new Map,i=null,y=null,s=!1,j=0,w=0,c=0,b=!0,u=0,p=!1,T=!1,m=null,W="",C=0,I=Array.from(crypto.getRandomValues(new Uint8Array(8)),r=>r.toString(
16).padStart(2,"0")).join(""),ge=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",de=r=>{y&&y.readyState===1&&y.send(JSON.stringify(r))},re=(r,x)=>de({t:"r",a:r,r:x}),O=()=>[...a.values()].filter(r=>r.dentro);function ae(r){
r&&i&&r.codigo===i.codigo&&y||(i=r,p=!1,L(),r&&P(),e.cambio())}function L(){clearTimeout(c);let r=y;if(y=null,s=!1,r){r.onclose=r.onmessage=null;try{r.close()}catch{}}}async function P(r){if(clearTimeout(c),!i||(u=await hi(),
!i||y))return;let x;try{x=new WebSocket(ge())}catch{return g()}y=x,x.binaryType="arraybuffer",w=Date.now(),x.onopen=()=>de({t:"hola",soy:"cabina",codigo:i.codigo,llave:i.llave,equipo:I,toma:!!r,dentro:O().map(U=>U.id)}),
x.onmessage=({data:U})=>{if(w=Date.now(),y!==x||U===".")return;if(typeof U!="string"){fa(new Uint8Array(U));return}let E;try{E=JSON.parse(U)}catch{return}D(E)},x.onclose=U=>{y===x&&(y=null,s=!1,!p&&i&&g(U.code===1012?250:
0),e.cambio())}}let g=r=>{clearTimeout(c),c=setTimeout(P,r||Math.min(15e3,500*Math.pow(1.8,j++)))};function D(r){if(r.t==="hola")s=!0,j=0,b=r.pagina,K(!0),Me="",O().forEach(x=>{x.dicho=""}),e.cambio();else if(r.t==="gent\
e")Le(r.gente);else if(r.t==="salio")He(r.id,"se fue");else if(r.t==="pagina")b=r.si;else if(r.t==="r"){let x=a.get(r.de);x&&Ce(x,r.r||{})}else r.t==="no"&&(r.porque==="hay-otra"||r.porque==="otra"?(p=!0,r.porque==="otra"&&
[...a.keys()].forEach(x=>He(x,""))):(i=null,e.vencida()),e.cambio())}let oe=null,Me="",ne=()=>O().length>0||e.yo().fase!=="lista";function K(r){let x=ne();(r||x!==oe)&&(oe=x,de({t:"ocupada",si:x}))}function Le(r){let x=new Set(
r.map(U=>U.id));r.forEach(U=>{let E=a.get(U.id),we=!E;E||(E={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,E)),Object.assign(E,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!E.dentro?Oe(E):we&&e.llego(E)}),a.forEach(U=>{x.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function $e(r){let x=a.get(r);if(!(!x||x.dentro)){if(O().length>=4){e.lleno();return}de({t:"deja",id:r}),Oe(x),e.cambio()}}function Oe(r){r.dentro=!0,r.sin=Date.now(),e.motor(),Be(r),K(),e.anota("invita\
do",{id:r.id,n:r.nombre,si:!0}),!r.pc&&(G(r),J())}function Ye(r){de({t:"saca",id:r}),He(r,"")}function He(r,x){let U=a.get(r);if(U){if(a.delete(r),H(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("in\
vitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,x&&e.seFue(U);let E=U.son;E&&(E.suave(E.vol,0,.05),setTimeout(()=>{[E.entra,E.grave,E.pareja,E.vol,E.puerta,E.fuera,E.mezcla,E.limite].forEach(we=>{
try{we.disconnect()}catch{}}),a.forEach(we=>{if(we.son)try{E.vol.disconnect(we.son.mezcla)}catch{}}),ia(U);try{e.nodos().maestro.disconnect(E.fuera)}catch{}try{e.nodos().intimo.disconnect(E.mezcla)}catch{}E.velo&&(E.velo.
srcObject=null)},300))}!O().length&&T&&e.solo(),K(),J(),e.cambio()}}function Be(r){if(r.son)return;let x=e.nodos(),{ctx:U}=x,E=r.son={entra:x.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:x.G(
r.vol/100),puerta:x.G(0),fuera:x.G(1),mezcla:x.G(1),limite:x.limitador(),mide:U.createAnalyser(),porPagina:x.G(1),porDirecto:x.G(1),suave:(we,_e,ze=.03)=>we.gain.setTargetAtTime(_e,U.currentTime,ze)};E.grave.type="highpa\
ss",E.grave.frequency.value=80,E.pareja.threshold.value=-26,E.pareja.knee.value=14,E.pareja.ratio.value=3,E.pareja.attack.value=.005,E.pareja.release.value=.25,E.mide.fftSize=1024,E.porDirecto.connect(E.entra),E.porPagina.
connect(E.entra),E.entra.connect(E.grave),E.grave.connect(E.pareja),E.pareja.connect(E.vol),E.vol.connect(E.mide),E.vol.connect(E.puerta),E.puerta.connect(x.bus),E.vol.connect(x.casa),x.maestro.connect(E.fuera),E.fuera.connect(
E.mezcla),x.intimo.connect(E.mezcla),E.mezcla.connect(E.limite),a.forEach(we=>{we!==r&&we.son&&we.dentro&&(E.vol.connect(we.son.mezcla),we.son.vol.connect(E.mezcla))}),E.sale=U.createMediaStreamDestination(),E.limite.connect(
E.sale),Ge()}function Ge(){let r=e.nodos(),x=e.yo();r&&(O().forEach(U=>{let E=U.son;E&&(E.suave(E.puerta,U.aire&&!T?1:0,.015),E.suave(E.fuera,T?.3:1,.2))}),r.intimo.gain.setTargetAtTime(T||x.fase==="lista"&&x.mudo?1:0,r.
ctx.currentTime,.015),r.musica.gain.setTargetAtTime(T?.3:1,r.ctx.currentTime,.2))}function ie(r){T!==r&&(T=r,Ge(),e.anota("privado",{si:r}),J(),e.cambio())}function Ne(r,x){let U=a.get(r);!U||U.aire===x||(U.aire=x,Ge(),e.
anota("invitado-mic",{id:r,n:U.nombre,si:x}),J(),e.cambio())}function Te(r,x){let U=a.get(r);U&&(U.vol=x,U.son&&U.son.suave(U.son.vol,x/100))}function H(r){let x=r.pc;if(r.pc=null,r.directo=!1,clearTimeout(r.reloj),x){x.
onconnectionstatechange=x.ontrack=x.onicecandidate=null;try{x.close()}catch{}}if(r.src){try{r.src.disconnect()}catch{}r.src=null}r.cuadros=null,ce(r)}function ce(r){let x=r.camara&&r.cuadros||null;r.imagen!==x&&(r.imagen=
x,e.cambio())}function G(r){if(H(r),!r.dentro||!s)return;let x=r.intentos=r.intentos%9e3+1,U=r.son,E;try{E=new RTCPeerConnection(Or)}catch{return}r.pc=E,r.intento=x,r.espera=[],r.lista=!1,r.naciste=Date.now(),E.onicecandidate=
ze=>{ze.candidate&&r.pc===E&&re(r.id,{k:"camino",n:x,c:ze.candidate.toJSON()})},E.ontrack=({track:ze})=>{let ca=new MediaStream([ze]);if(ze.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=ca,
U.velo.play().catch(()=>{}),r.src)try{r.src.disconnect()}catch{}r.src=e.nodos().ctx.createMediaStreamSource(ca),r.src.connect(U.porDirecto)}else r.cuadros=ca,ce(r)},E.onconnectionstatechange=()=>{if(r.pc!==E)return;let ze=E.
connectionState;ze==="connected"?(clearTimeout(r.reloj),r.falla=0,Pe(r,!0)):ze==="disconnected"?(Pe(r,!1),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===E&&E.connectionState!=="connected"&&G(r)},2500)):ze==="failed"&&
(Pe(r,!1),Ee(r))};let we=E.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),_e=E.addTransceiver("video",{direction:"sendrecv"});r.video=_e.sender,m&&_e.sender.replaceTrack(
m.getVideoTracks()[0]).catch(()=>{}),E.createOffer().then(ze=>E.setLocalDescription(ze)).then(()=>{r.pc===E&&re(r.id,{k:"oferta",n:x,sdp:Br(E.localDescription.sdp,Vr)})}).catch(()=>Ee(r)),De(we.sender,128e3,"high"),De(_e.
sender,45e4,"low"),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===E&&E.connectionState!=="connected"&&Ee(r)},Ir)}function Ee(r){clearTimeout(r.reloj),r.falla=(r.falla||0)+1,r.reloj=setTimeout(()=>{a.get(r.id)===r&&
r.dentro&&!r.directo&&G(r)},Math.min(6e4,1e3*Math.pow(2,r.falla)))}async function De(r,x,U){try{let E=r.getParameters();(!E.encodings||!E.encodings.length)&&(E.encodings=[{}]),Object.assign(E.encodings[0],{maxBitrate:x,priority:U,
networkPriority:U}),await r.setParameters(E)}catch{}}function Pe(r,x){r.directo!==x&&(r.sin=Date.now()),r.directo=x;let U=r.son;U&&U.suave(U.porPagina,x?0:1,.04),ra(r),e.cambio()}function Ce(r,x){if(x.k==="respuesta"&&r.
pc&&x.n===r.intento&&r.pc.signalingState==="have-local-offer"){let U=r.pc;U.setRemoteDescription({type:"answer",sdp:String(x.sdp)}).then(()=>{r.lista=!0,r.espera.splice(0).forEach(E=>U.addIceCandidate(E).catch(()=>{}))}).
catch(()=>Ee(r))}else if(x.k==="camino"&&r.pc&&x.n===r.intento)r.lista?r.pc.addIceCandidate(x.c).catch(()=>{}):r.espera.length<60&&r.espera.push(x.c);else if(x.k==="otra")r.dentro&&Date.now()-(r.naciste||0)>2e3&&G(r);else if(x.
k==="soy")r.mic=x.mic!==!1,r.mano=!!x.mano,r.camara=!!x.camara,ce(r),r.dicho="";else if(x.k==="mic")r.mic=!!x.si;else if(x.k==="mano")r.mano=!!x.si,r.mano&&e.mano(r);else if(x.k==="camara")r.camara=!!x.si,ce(r);else if(x.
k==="pantalla")r.pantalla=!!x.si;else return;e.cambio()}function ra(r){let x=r.dentro&&!r.directo&&Date.now()-r.sin>Nr&&s&&b&&r.r>0&&u>0;r.porPagina=x,x&&!r.toma&&(r.toma=1,Ti(e.nodos().ctx,r.son.limite,({opus:U,datos:E})=>{
y&&y.readyState===1&&y.bufferedAmount<12e3&&y.send(vi({opus:U,n:r.n,cuenta:r.cuenta=(r.cuenta||0)+1,datos:E}))}).then(U=>{r.toma=U,ra(r)},()=>{r.toma=null})),r.toma&&r.toma.pon&&r.toma.pon(!!x,u===2&&r.r===2)}function ia(r){
r.toma&&r.toma.quita&&r.toma.quita(),r.suelta&&r.suelta.quita&&r.suelta.quita(),r.toma=r.suelta=null}function fa(r){let x=gi(r);if(!x)return;let U=null;a.forEach(E=>{E.n===x.n&&E.dentro&&(U=E)}),!(!U||!U.son)&&(U.trozos=
(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(x):(U.suelta=1,Ai(e.nodos().ctx,U.son.porPagina).then(E=>{U.suelta=E},()=>{U.suelta=null})))}function J(){if(!s)return;let r=e.yo(),x=O(),U=r.fase===
"aire"||r.fase==="volviendo"?"aire":r.fase==="graba"?"graba":"lista";x.forEach(E=>{let we={k:"estado",r:u,fase:U,pausa:!!r.pausa,pronto:r.pronto||"",corte:r.fase==="volviendo",privado:T&&U!=="lista",titulo:r.titulo,tu:E.
aire&&!T,yo:{nombre:r.habla||"",micro:!!r.flujo&&(!r.mudo||T||U==="lista"),camara:!!m},gente:x.filter(ze=>ze!==E).map(ze=>({id:ze.id,nombre:ze.nombre,micro:ze.mic&&ze.aire}))},_e=JSON.stringify(we);_e!==E.dicho&&(E.dicho=
_e,re(E.id,Object.assign(we,{hace:r.hace})))})}let Se=new Float32Array(1024);function X(){let r=Date.now(),x=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(Se);let E=0;for(let _e of Se)
E+=_e*_e;U.db=10*Math.log10(E/Se.length+1e-10),U.db>-40&&(r-U.habla<500&&(U.hablo+=Math.min(200,r-U.habla)),U.habla=r),r-U.habla<900&&U.aire&&!T&&(x=!0)}),r-C>220&&a.size){C=r;let U=e.yo(),E=O().filter(_e=>r-_e.habla<350).
map(_e=>_e.id);U.nivel>-40&&(!U.mudo||T||U.fase==="lista")&&E.push("yo");let we=E.join();we!==W&&(W=we,O().forEach(_e=>re(_e.id,{k:"hablan",l:E.filter(ze=>ze!==_e.id)})),e.hablan(E))}return x}setInterval(()=>{if(y&&y.readyState===
1)if(Date.now()-w>24e3)try{y.close()}catch{}else Date.now()-w>9e3&&y.send(".");a.size&&(K(),J(),Ge(),a.forEach(r=>{r.dentro&&(ra(r),r.ausente&&!r.directo&&Date.now()-r.ausente>45e3?He(r.id,"se cortó"):!r.pc&&!r.reloj&&s&&
G(r),r.directo&&r.pc&&Date.now()-(r.midio||0)>3e3&&(r.midio=Date.now(),se(r)))}))},500);function se(r){r.pc.getStats().then(x=>{let U=0,E=0;x.forEach(we=>{if(we.type==="candidate-pair"&&we.nominated&&we.currentRoundTripTime&&
(U=we.currentRoundTripTime/2),we.type==="inbound-rtp"&&we.kind==="audio"&&we.jitterBufferEmittedCount&&(E=we.jitterBufferDelay/we.jitterBufferEmittedCount),we.type==="inbound-rtp"&&we.kind==="audio"){let _e=we.packetsLost||
0,ze=(we.packetsReceived||0)+_e;r.cuentas&&ze>r.cuentas.t&&(r.pierde=(_e-r.cuentas.p)/(ze-r.cuentas.t)),r.cuentas={p:_e,t:ze}}}),r.ms=Math.round((U+E)*1e3)}).catch(()=>{})}async function ke(r){return r?(m=await navigator.
mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),m.getVideoTracks()[0].onended=()=>ke(!1)):(m&&m.getTracks().forEach(x=>x.stop()),m=null),O().forEach(
x=>{x.video&&x.video.replaceTrack(m?m.getVideoTracks()[0]:null).catch(()=>{})}),J(),e.cambio(),!0}return{pon:ae,deja:$e,saca:Ye,aire:Ne,volumen:Te,ponPrivado:ie,ponCamara:ke,medir:X,traer:()=>{p=!1,L(),P(!0),e.cambio()},
baja:r=>{let x=a.get(r);x&&(x.mano=!1,re(r,{k:"mano",si:!1}),e.cambio())},recado:(r,x)=>(r?[r]:O().map(U=>U.id)).forEach(U=>re(U,{k:"recado",x})),cambio:()=>{Ge(),J(),K()},cuentas:()=>{O().forEach(r=>{e.anota("invitado-h\
abla",{id:r.id,n:r.nombre,s:Math.round(r.hablo/1e3)}),r.hablo=0})},empieza:()=>{O().forEach(r=>{r.hablo=0,e.anota("invitado",{id:r.id,n:r.nombre,si:!0}),r.aire||e.anota("invitado-mic",{id:r.id,n:r.nombre,si:!1})}),T&&e.anota(
"privado",{si:!0})},gente:()=>[...a.values()],dentro:O,privado:()=>T,camara:()=>m,invitacion:()=>i,estado:()=>({puesta:s,otra:p,pagina:b,misabe:u}),_:()=>({puesta:s,otra:p,pagina:b,misabe:u,privado:T,equipo:I,gente:[...a.
values()].map(r=>({id:r.id,n:r.n,nombre:r.nombre,r:r.r,dentro:r.dentro,directo:r.directo,porPagina:!!r.porPagina,trozos:r.trozos||0,db:Math.round(r.db),ms:r.ms,aire:r.aire,mic:r.mic,mano:r.mano,imagen:!!r.imagen,estado:r.
pc&&r.pc.connectionState}))})}}var Ur=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Hr=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Fr=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],pn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,$r=pn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),Gr=pn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),Qr=pn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),Wr=pn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),ji=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${Wr}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${Gr}<span>Que te vean</\
span></button></div>
      </section>`,ki=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${$r}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,qi=`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${Fr.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Ci=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function zi(e){let{$:a,I:i,hoja:y,cerrarHoja:s,tapar:j,atras:w,motor:c}=e,b=(H,ce)=>{H.textContent!==ce&&(H.textContent=ce)},u="",p=!1,
T=null,m=!1,W=new Set,C=Mi({web:e.web,motor:c,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>g(!1),cambio:()=>Ye(),hablan:H=>Ne(H),llego:H=>{e.timbre(),!e.yo().flujo&&!C.dentro().length&&c(),Ye()},lleno:()=>e.contarle("Ya \
hay cuatro invitados. Saca a uno para que entre otro."),seFue:H=>e.contarle(H.nombre+" salió del programa.",!0),mano:H=>{e.timbre(),e.contarle(H.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus i\
nvitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),I=()=>e.correo("invitacion",{ver:!0},6e4).then(H=>{H&&H.codigo&&C.pon(H)},()=>{});async function ge(H){if(!p){p=!0,de("Preparando tu enlace…");try{C.
pon(await e.correo("invitacion",H?{cambiar:!0}:{},9e3)),p=!1,de(),H&&e.hizo("invito","Cambió el enlace de los invitados")}catch(ce){p=!1,de(ce&&ce.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del\
 ministerio en «Mensajes».":ce&&ce.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",ce&&/sesion|no/.
test(ce.motivo)?"sesion":"red")}}}function de(H,ce){let G=C.invitacion(),Ee=!!G&&!H,De=a("invita-e"),Pe=a("invita-c"),Ce=a("invita-o"),ra=a("invita-n"),ia=a("invita-w");De.dataset.tono=ce?"mal":Ee?"bien":"";let fa=H||(Ee?
G.enlace.replace(/^https?:\/\//,""):"");if(De.textContent!==fa&&(De.textContent=fa,Ee)){let se=fa.indexOf("/")+1;De.textContent=fa.slice(0,se),De.append(document.createElement("wbr"),fa.slice(se))}if(Pe.disabled=!Ee&&!ce,
ia.hidden=!Ee,a("invita-b").dataset.uno=String(!Ee),b(Pe,ce==="sesion"?"Ir a «Mensajes»":ce?"Intentar otra vez":"Copiar el enlace"),Pe.dataset.falla=ce||"",Ce.hidden=!Ee||!navigator.share,ra.hidden=!Ee,!Ee)return;let J="\
Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+G.enlace;ia.href="https://wa.me/?text="+encodeURIComponent(J),ia.onclick=()=>e.hizo("invito","Mandó el enlace para \
un invitado"),Ce.onclick=()=>navigator.share({text:J}).catch(()=>{});let Se=new Date(G.vence);ra.textContent="Sirve hasta el "+Ur[Se.getDay()]+" "+Se.getDate()+" de "+Hr[Se.getMonth()]+". ";let X=document.createElement("\
button");X.type="button",X.className="cb-enlace",X.textContent="Cambiar el enlace",X.onclick=re,ra.append(X)}let re=()=>y("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que \
están contigo se quedan.</p>",[["Dejarlo así",s],["Sí, cambiarlo",()=>{s(),ge(!0)},"fuerte"]]);function O(){a("invita").hidden&&(a("invita").hidden=!1,j(!0),w.abrir(ae),de(),a("invita-x").focus({preventScroll:!0}),C.invitacion()?
C.invitacion().vence-Date.now()<864e5&&!C.dentro().length&&ge(!0):ge())}function ae(){a("invita").hidden||(a("invita").hidden=!0,w.cerrar(ae),j(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=O,a("invita-x").
onclick=ae,a("invita-c").onclick=async()=>{let H=a("invita-c"),ce=H.dataset.falla;if(ce==="sesion"){ae(),e.aMensajes();return}if(ce){ge();return}let G=C.invitacion().enlace,Ee=!0;try{await navigator.clipboard.writeText(G)}catch{
let Pe=document.createElement("textarea");Pe.value=G,Pe.style.cssText="position:fixed;opacity:0",a("invita").append(Pe),Pe.select();try{Ee=document.execCommand("copy")}catch{Ee=!1}Pe.remove()}b(H,Ee?"Copiado":"No se pudo\
 copiar"),Ee&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>b(H,"Copiar el enlace"),1800)};let L=()=>C.gente().filter(H=>!H.dentro&&!W.has(H.id));function P(H){c();let ce=C.gente().find(Ee=>Ee.id===
H);if(!ce)return;C.deja(H);let G=e.yo();G.flujo?(e.ecoDe(),m?e.contarle(ce.nombre+" ya está contigo.",!0):(m=!0,e.contarle((G.fase==="aire"||G.fase==="graba"?ce.nombre+" ya está en el programa.":ce.nombre+" ya está con\
tigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(ce.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let H=L()[0];H&&P(H.id)},a("\
llega-no").onclick=()=>{let H=L()[0];H&&(W.add(H.id),Ye(),e.contarle(H.nombre+" sigue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function g(H){if(H!==C.privado())if(H)T=e.yo().mudo,C.ponPrivado(!0),e.silenciar(
!0);else{let ce=T;T=null,C.ponPrivado(!1),e.silenciar(!!ce)}}a("inv-priv").onclick=()=>g(!C.privado()),a("secreto-no").onclick=()=>g(!1),a("inv-cam").onclick=async()=>{let H=a("inv-cam");H.disabled=!0;try{await C.ponCamara(
!C.camara())}catch(ce){e.contarle(ce&&/NotAllowed|Security/.test(ce.name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}H.disabled=!1,Ye()};function D(H){
u=H,a("uno").hidden=!1,j(!0),w.abrir(oe),K(),a("uno-x").focus({preventScroll:!0})}function oe(){a("uno").hidden||(u="",a("uno").hidden=!0,w.cerrar(oe),j(!1))}let Me=H=>{let ce=e.yo(),G=ce.fase==="aire"||ce.fase==="volvie\
ndo"||ce.fase==="graba";return{va:G,graba:ce.fase==="graba",sale:G&&H.aire&&!C.privado()}};function ne(H){let ce=Me(H);return!H.directo&&!H.porPagina?"Conectando el sonido…":!H.pantalla&&H.aparato==="telefono"?"Salió d\
e la página un momento":H.mic?H.aire?C.privado()?"Solo lo oyes tú":ce.sale?ce.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":ce.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono c\
errado"}function K(){if(!u)return;let H=C.gente().find(Ce=>Ce.id===u);if(!H||!H.dentro){oe();return}b(a("uno-i"),Le(H.nombre)),b(a("uno-t"),H.nombre);let ce=H.directo?H.pierde>.06?"Su internet está fallando: puede oírse \
cortado.":H.ms>350?"Su internet va lento: su voz llega un poco tarde.":"La conexión va bien.":H.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";b(a("uno-d"),ne(H)+". "+ce);let G=a("uno-v");document.
activeElement!==G&&(G.value=H.vol);let Ee=a("uno-m"),De=H.aire?"Cerrar su micrófono":"Abrir su micrófono",Pe=H.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Ee.dataset.t!==De){Ee.dataset.t=De,Ee.textContent=De;let Ce=document.
createElement("small");Ce.textContent=Pe,Ee.append(Ce)}Ee.setAttribute("aria-pressed",String(!H.aire))}a("uno-x").onclick=oe,a("uno-v").oninput=H=>C.volumen(u,Number(H.target.value)),a("uno-m").onclick=()=>{let H=C.gente().
find(ce=>ce.id===u);H&&C.aire(u,!H.aire),K()},a("uno-a").onclick=H=>{let ce=H.target.closest("button");if(!ce||ce.dataset.si)return;let G=ce.textContent;C.recado(u,G),ce.dataset.si="true",ce.textContent="Enviado",setTimeout(
()=>{ce.textContent=G,delete ce.dataset.si},1600)},a("uno-s").onclick=()=>{let H=u,ce=C.gente().find(G=>G.id===H);ce&&(oe(),y("¿Sacar del programa?","<p></p>",[["Dejarlo",s],["Sí, sacar",()=>{s(),C.saca(H)},"fuerte"]]),
a("hoja-c").firstChild.textContent="Se le va a cerrar la conversación a "+ce.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Le=H=>(Array.from((H||"").trim())[0]||"·").toUpperCase(),$e=new Map,Oe=0,
Ye=()=>{if(Oe)return;Oe=1;let H=()=>{Oe&&(Oe=0,Be())};document.hidden||requestAnimationFrame(H),setTimeout(H,document.hidden?30:250)};function He(H){let ce=document.createElement("li");ce.innerHTML=`<button type="button"\
 class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${Qr}</em><button type="but\
ton" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[G,Ee,De,Pe]=ce.children,[Ce,ra]=Pe.children;
return G.onclick=()=>{H.dentro&&D(H.id)},Ee.onclick=()=>C.baja(H.id),De.onclick=()=>C.aire(H.id,!H.aire),Ce.onclick=()=>P(H.id),ra.onclick=()=>C.saca(H.id),{li:ce,cuerpo:G,mano:Ee,mic:De,espera:Pe,video:G.children[1],cara:G.
children[0],b:G.querySelector("b"),s:G.querySelector("small")}}function Be(){let H=C.gente(),ce=e.yo(),G=ce.fase==="aire"||ce.fase==="volviendo"||ce.fase==="graba",Ee=C.dentro(),De=C.estado(),Pe=C.privado();W.forEach(X=>{
H.some(se=>se.id===X)||W.delete(X)}),a("inv").hidden=!H.length,e.cb.dataset.invitados=String(Ee.length);let Ce=a("inv-l");Ce.dataset.n=String(H.length),$e.forEach((X,se)=>{H.some(ke=>ke.id===se)||(X.li.remove(),$e.delete(
se))}),H.sort((X,se)=>se.dentro-X.dentro||X.n-se.n).forEach((X,se)=>{let ke=$e.get(X.id);ke||(ke=He(X),$e.set(X.id,ke)),Ce.children[se]!==ke.li&&Ce.insertBefore(ke.li,Ce.children[se]||null),b(ke.b,X.nombre),b(ke.cara,Le(
X.nombre)),b(ke.s,X.dentro?ne(X):"Quiere entrar"),ke.li.dataset.dentro=String(X.dentro),ke.li.dataset.sale=String(X.dentro&&Me(X).sale),ke.li.dataset.mal=String(X.dentro&&(!X.directo&&!X.porPagina||X.directo&&X.pierde>.06)),
ke.espera.hidden=X.dentro,ke.mic.hidden=!X.dentro,ke.mano.hidden=!X.mano;let r=String(X.aire);ke.mic.dataset.si!==r&&(ke.mic.dataset.si=r,ke.mic.innerHTML=X.aire?i.mic:i.micno),ke.mic.setAttribute("aria-label",(X.aire?"C\
errar el micrófono de ":"Abrir el micrófono de ")+X.nombre),ke.cuerpo.setAttribute("aria-label",X.nombre+". "+ke.s.textContent),ke.cuerpo.disabled=!X.dentro;let x=X.dentro&&X.imagen;ke.li.dataset.video=String(!!x),ke.video.
hidden=!x,ke.cara.hidden=!!x,ke.video.srcObject!==(x||null)&&(ke.video.srcObject=x||null,x&&ke.video.play().catch(()=>{}))});let ra=a("inv-priv");ra.hidden=!G||!Ee.length||Pe,a("inv-cam").hidden=!Ee.length,a("inv-cam").setAttribute(
"aria-pressed",String(!!C.camara())),b(a("inv-cam").querySelector("span"),C.camara()?"Apagar tu cámara":"Que te vean");let ia=L(),fa=a("llega");fa.hidden=!ia.length||De.otra,ia.length&&b(fa.firstChild,ia.length>1?ia[0].
nombre+" y "+(ia.length-1)+" más quieren entrar":ia[0].nombre+" quiere entrar"),a("secreto").hidden=!Pe,Pe&&b(a("secreto").firstChild,ce.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes:\
 los oyentes no los oyen");let J=a("a-inv-t"),Se=C.invitacion();b(J,De.otra?"Te esperan en tu otra Cabina abierta":Ee.length?"Está contigo "+Ci(Ee.map(X=>X.nombre)):Se?"Tu enlace está listo. Nadie ha llegado todavía":
"Hablan juntos, cada uno desde donde esté"),K(),e.pintar(),De.otra&&!Ge&&a("invita").hidden&&ie()}let Ge=!1;function ie(){Ge=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&y("Tus invitados están en otra pantalla","\
<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",s],["Traerlos aquí",()=>{s(),Ge=!1,C.traer()},"fuerte"]])}let Ne=H=>{$e.forEach((G,Ee)=>G.li.toggleAttribute(
"data-habla",H.includes(Ee)));let ce=C.dentro().filter(G=>H.includes(G.id)).map(G=>G.nombre);e.hablan(ce)},Te=H=>H.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(ae(),!0):(oe(),!0);return["uno","invita"].forEach(
H=>a(H).addEventListener("click",ce=>{ce.target===a(H)&&(H==="uno"?oe:ae)()})),Ye(),{mira:I,medir:C.medir,cambio:()=>{C.cambio(),Ye()},empieza:()=>{W.clear(),C.empieza()},cuentas:C.cuentas,privado:C.privado,secreto:g,tecla:Te,
dentro:C.dentro,esperan:L,acompanan:()=>!C.privado()&&C.dentro().some(H=>H.aire&&Date.now()-H.habla<6e3),nombres:()=>Ci(C.dentro().filter(H=>H.aire).map(H=>H.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:O,
juntos:C,_:()=>Object.assign(C._(),{invitacion:!!C.invitacion(),esperan:L().length})}}var Yn={hechos:4e3,oyentes:2e3,minutos:720},xi=7*864e5;function Jr(){let e={programas:new Map,hechos:new Map},a=null,i=()=>a||(a=new Promise((s,j)=>{let w=indexedDB.open("af-diario",1);w.onerror=()=>j(w.error),w.onupgradeneeded=
()=>{["programas","hechos"].forEach(c=>w.result.createObjectStore(c,{keyPath:"clave"}))},w.onsuccess=()=>{let c=w.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),a=null},s(c)}}).catch(s=>{throw a=null,s})),
y=async(s,j,w)=>{let c=await i();return new Promise((b,u)=>{let p=c.transaction([s],j),T=w(p.objectStore(s));p.oncomplete=()=>b(T&&T.result),p.onabort=p.onerror=()=>u(p.error)})};return{pon:(s,j)=>y(s,"readwrite",w=>w.put(
j)).catch(()=>{e[s].set(j.clave,j)}),quita:(s,j)=>(e[s].delete(j),y(s,"readwrite",w=>w.delete(j)).catch(()=>{})),todos:async s=>{let j=[];try{j=await y(s,"readonly",w=>w.getAll())}catch{}return j.concat([...e[s].values()])}}}
var Di=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),Xa=e=>String(e||"").slice(0,160);function _i(e){let a=Jr(),i=null,y=null,s=0,j=0,w=0,c=0,b="",u=!1,p=null,T=()=>Date.
now()-i.empezo;function m(g,D){!i||i.hechos.length>=Yn.hechos||i.hechos.push(D?[T(),g,D]:[T(),g])}let W=g=>({clave:g.clave,tipo:g.tipo,titulo:g.titulo,habla:g.habla,empezo:g.empezo,termino:g.termino,hechos:g.hechos,oyentes:g.
oyentes,minutos:Array.from(g.minutos,D=>(D||[0,0,0]).map(oe=>Math.min(60,Math.round(oe)))),aparato:g.aparato,grabacion:g.grabacion}),C=()=>{i&&(j=Date.now(),i.late=j,a.pon("programas",i))};async function I(g){w=Date.now();
try{return await e.correo("programa",W(g)),g.enviado=g.termino?g.termino:0,g.falla=0,!0}catch(D){return D&&D.motivo==="no"&&(g.falla=(g.falla||0)+1),!1}}function ge(g,D){i={clave:Di(),tipo:D,titulo:Xa(g.titulo),habla:Xa(
g.habla),empezo:g.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},y={mic:!0,cancion:"",fondo:"",efecto:"",titulo:i.titulo+
"|"+i.habla,caida:0,fuera:0,pausa:!1},b="",s=Date.now(),c=w=0,m("sale"),e.empieza(),C()}function de(){let g=i;if(e.cuentas(),re(Object.assign(e.mira(),{cancion:null,fondo:null,fase:g.tipo==="vivo"?"aire":"graba",pausa:!1})),
m("termina",b?{porque:Xa(b)}:null),g.termino=Date.now(),i=null,g.late=g.termino,g.termino-g.empezo<3e3){a.quita("programas",g.clave);return}a.pon("programas",g),p={clave:g.clave,ida:I(g).then(D=>(a.pon("programas",g),D))}}
function re(g){let D=y,oe=Date.now(),Me=g.flujo&&!g.mudo;Me!==D.mic&&(D.mic=Me,m("mic",{si:Me}));let ne=g.cancion,K=ne?(ne.id||"")+"|"+ne.t:"";if(K!==D.cancion&&(D.cancion&&!K&&m("cancion-fin"),D.cancion=K,ne)){let Oe={t:Xa(
ne.t)};ne.a&&(Oe.a=Xa(ne.a)),ne.id&&!ne.f&&(Oe.id=String(ne.id).slice(0,40)),ne.s&&(Oe.s=Math.round(ne.s)),m("cancion",Oe)}let Le=g.fondo?g.fondo.n:"";Le!==D.fondo&&(D.fondo=Le,Le?m("fondo",{t:Xa(Le)}):m("fondo-fin")),g.
efecto!==D.efecto&&(D.efecto=g.efecto,m("voz",g.efecto?{t:Xa(g.efecto)}:{}));let $e=Xa(g.titulo)+"|"+Xa(g.habla);if($e!==D.titulo&&(D.titulo=$e,i.titulo=Xa(g.titulo),i.habla=Xa(g.habla),m("titulo",{t:i.titulo,h:i.habla})),
g.fase==="volviendo"&&!D.caida)D.caida=oe,D.cedio=g.cedida,m(g.cedida?"cede":"corte");else if(g.fase==="aire"&&D.caida){let Oe=Math.round((oe-D.caida)/1e3);D.caida=0,D.cedio?m("retoma"):m("vuelve",{s:Oe})}g.fuera&&!D.fuera?
(D.fuera=oe,m("fuera")):!g.fuera&&D.fuera&&(m("dentro",{s:Math.round((oe-D.fuera)/1e3)}),D.fuera=0),g.pausa!==D.pausa&&(D.pausa=g.pausa,m(g.pausa?"pausa":"sigue"))}function O(){let g=Date.now(),D=e.mira(),oe=D.fase==="ai\
re"||D.fase==="volviendo";if(!i)if(D.fase==="aire"||D.fase==="graba")ge(D,D.fase==="graba"?"grabado":"vivo");else return;if(i.tipo==="vivo"?!oe:D.fase!=="graba"){de();return}re(D);let Me=Math.min(3e3,g-s)/1e3,ne=Math.floor(
T()/6e4);if(s=g,ne>=0&&ne<Yn.minutos&&!D.pausa&&D.fase!=="volviendo"){let Le=i.minutos[ne]||(i.minutos[ne]=[0,0,0]);D.habla1&&(Le[0]+=Me),D.suena&&(Le[1]+=Me),D.ellos&&(Le[2]+=Me)}let K=i.oyentes[i.oyentes.length-1];i.tipo===
"vivo"&&D.oyentes!=null&&g-c>(K&&K[1]!==D.oyentes?3e3:3e4)&&i.oyentes.length<Yn.oyentes&&(c=g,i.oyentes.push([T(),D.oyentes])),g-j>5e3&&C(),g-w>(w?6e4:4e3)&&T()>4e3&&I(i)}let ae=0;function L(g,D,oe){a.pon("hechos",{clave:Di(),
cuando:Date.now(),que:g,texto:Xa(D),datos:oe||{}}),clearTimeout(ae),ae=setTimeout(P,2500)}async function P(){if(!u){u=!0;try{let g=await a.todos("hechos");for(let D=0;D<g.length;D+=100){let oe=g.slice(D,D+100);try{await e.
correo("hechos",{hechos:oe})}catch(Me){if(!Me||Me.motivo!=="no"||Date.now()-oe[0].cuando<xi)break}for(let Me of oe)await a.quita("hechos",Me.clave)}for(let D of await a.todos("programas")){if(i&&D.clave===i.clave)continue;
if(!D.termino){if(Date.now()-D.late<12e4)continue;if(D.termino=D.late,D.hechos.push([D.termino-D.empezo,"termina",{porque:"Se cerró la página"}]),D.termino-D.empezo<3e3){await a.quita("programas",D.clave);continue}await a.
pon("programas",D)}if(D.enviado){Date.now()-D.termino>xi&&await a.quita("programas",D.clave);continue}if(D.falla>4)continue;let oe=await I(D);if(await a.pon("programas",D),!oe)break}}finally{u=!1}}}return setTimeout(P,15e3),
setInterval(P,5*6e4),window.addEventListener("online",()=>setTimeout(P,4e3)),window.addEventListener("pagehide",C),{tic:O,anota:m,hizo:L,async reporte(){O();let g=p;return g&&await Promise.race([g.ida,new Promise(D=>setTimeout(
D,7e3))])?g.clave:""},porque:g=>{b=g},clave:()=>i?i.clave:"",async guardada({creada:g,id:D,s:oe}){let Me=(await a.todos("programas")).filter(ne=>ne.tipo==="grabado"&&Math.abs(ne.empezo-g)<2e4).sort((ne,K)=>Math.abs(ne.empezo-
g)-Math.abs(K.empezo-g))[0];Me&&(Me.grabacion={id:D,s:Math.round(oe)},await I(Me),await a.pon("programas",Me))},_:()=>({programa:i&&W(i),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:P})}}var Zr="11_Musica_subida",Yr=15,Xr=["lun","mar","mié","jue","vie","sáb","dom"],Kr=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Xn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,mn={salta:Xn('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:Xn('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:Xn('<path d="M9 5l7 7\
-7 7"/>')},Ri=e=>`
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${mn.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${e.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${e.mas}Crear una lista</button><button type="but\
ton" class="cb-suave" id="cb-emi-sube">${mn.sube}Subir música</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`,Oi=e=>`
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
  </div></div>`,Pi=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Kn=e=>new Promise(a=>setTimeout(a,e)),pt=e=>e===1?"1 canción":e+" canciones",es=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let i=Math.floor(Math.random()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e};function Ni(e){let{$:a,I:i,hoja:y,cerrarHoja:s,tapar:j,atras:w,pide:c,limpiarTitulo:b}=e,u=(l,z)=>{l.textContent!==z&&(l.textContent=z)},p=(l,z,$)=>{
let te=document.createElement(l);return z&&(te.className=z),$!=null&&(te.textContent=$),l==="button"&&(te.type="button"),te},T=(l,z,$)=>{let te=p("button",$||"cb-suave",l);return te.onclick=z,te},m="nada",W=[],C=[],I=null,
ge=!1,de=0,re=null,O=0,ae=0,L=!1,P=l=>{let z=b(l&&(l.title||l.text)||""),$=b(l&&l.artist||"");return{t:z||$||"Sin nombre",a:z?$:""}},g=l=>Object.assign(P(l.song),{id:(/queue\/(\d+)/.exec(l.links&&l.links.self||"")||[])[1],
va:!!l.sent_to_autodj,s:Number(l.duration)||0,en:Number(l.played_at)||0,de:l.playlist||"",pedida:!!l.is_request}),D=l=>String(l.description||"").startsWith(At),oe=()=>C.filter(l=>!D(l)&&l.source!=="remote_url");async function Me(l){
if(m==="cargando")return;let z=m;m!=="lista"&&(m="cargando",ua());try{let[$,te,Ae]=await Promise.all([c("queue"),l||!C.length?c("playlists"):null,c("status").catch(()=>null)]);W=Fa($).map(g),te&&(C=Fa(te)),ge=!!Ae&&Ae.backendRunning===
!1,m="lista",ae=Date.now()}catch($){m=$.cerrada?"cerrada":z==="lista"?"lista":"error"}ua()}async function ne(l){return I&&!l||(I=Fa(await c("files")).filter(z=>z.id&&z.path).map(z=>{let $=P(z);return{id:z.id,path:z.path,
t:$.t,a:$.a,s:Number(z.length)||0,l:(z.playlists||[]).map(te=>te.id),deCarpeta:(z.playlists||[]).filter(te=>te.folder).map(te=>te.id),q:Pi([z.title,z.artist,z.album].join(" "))}}).sort((z,$)=>z.t.localeCompare($.t,"es"))),
I}let K=(l,z)=>(ke()&&!h?x:h?v:Oe)(l,z);async function Le(l){if(L)return!1;L=!0;let z=!1;ua();try{let $=await l();z=!0,$&&K($)}catch($){$.cerrada?(e.entrar(),K("Entra al panel de la radio y vuelve a intentar.",!0)):K($.mia?
$.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return L=!1,await Me(!0),setTimeout(()=>{ue()||Me()},9e3),z}let $e=l=>Object.assign(new Error(l),{mia:!0});
function Oe(l,z){if(window.innerWidth<900||!e.seVe()){e.contarle(l,!z);return}re={t:l,mal:z},clearTimeout(O),O=setTimeout(()=>{re=null,ua()},12e3),ua()}let Ye=async l=>{let z=await c("files/batch",{method:"PUT",json:l});
if(z&&z.success===!1)throw new Error((z.errors||[]).join(" "));return z},He=()=>{let l=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":l&&l.live&&l.live.is_live?l.live.streamer_name||"otra persona":""},
Be=()=>{let l=e.np();return l&&l.now_playing?Object.assign(P(l.now_playing.song),{de:l.now_playing.playlist||"",en:l.now_playing.played_at||0,s:l.now_playing.duration||0}):null},Ge=()=>{let l=W.find($=>$.va),z=Be();return l?
"«"+l.t+"»":z&&!He()?"«"+z.t+"»":""};function ie(l){return Le(async()=>{let z=He();return await Ye({do:"queue",files:[l.path]}),e.hizo("cola","Puso «"+l.t+"» para que siguiera en la radio",{t:l.t}),z==="yo"?"«"+l.
t+"» suena cuando termines tu programa.":z?"«"+l.t+"» suena cuando termine el programa en vivo.":"«"+l.t+"» suena después de "+(Ge()||"la que está sonando")+"."})}function Ne(l){let z=Be();y("¿Ponerla ya?","<p></\
p>",[["No",s],["Sí, ponerla ya",()=>{s(),Le(async()=>(await Ye({do:"immediate",files:[l.path]}),e.hizo("puso","Puso «"+l.t+"» en la radio al momento",{t:l.t}),"«"+l.t+"» entra en unos segundos."))},"fuerte"]]),a("ho\
ja-c").firstChild.textContent=(z?"Se corta «"+z.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+l.t+"»."}function Te(){let l=Be();y("¿Saltar esta canción?","<p></p>",[["D\
ejarla",s],["Sí, saltarla",()=>{s(),Le(async()=>(await c("backend/skip",{method:"POST"}),e.hizo("salto",l?"Saltó «"+l.t+"»":"Saltó la canción que sonaba",l?{t:l.t}:{}),"Listo: en unos segundos empieza la que sigue."))},
"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(l?" «"+l.t+"»":"")+" para todos los oyentes y empieza "+(W[0]?"«"+W[0].t+"».":"la que sigue.")}let H=l=>Le(async()=>(await c("queue/"+l.id,{method:"DELETE"}),
e.hizo("quito","Quitó «"+l.t+"» de lo que venía en la radio",{t:l.t}),"«"+l.t+"» ya no viene.")),ce=(l,z)=>Le(async()=>{let $=(await ne()).filter(Ue=>Ue.l.includes(l.id));if(!$.length)throw $e("Esa lista todavía no\
 tiene canciones.");let te=l.order==="sequential"?$.slice().sort((Ue,be)=>Ue.path.localeCompare(be.path)):es($),Ae=[],Ie=0;if(l.order==="sequential"){let Ue=Fa(await c("playlist/"+l.id+"/queue").catch(()=>[])).map(be=>$.
find(Ke=>Ke.id===(be.id||be.media&&be.media.id))).filter(Boolean);Ue.length&&(te=Ue)}for(let Ue of te){if(Ae.length>=Yr||Ie>=z*60)break;Ae.length&&Ie+Ue.s>z*60+420||(Ae.push(Ue),Ie+=Ue.s)}await Ye({do:"queue",files:Ae.map(
Ue=>Ue.path).reverse()}),e.hizo("cola","Puso «"+l.name+"» por "+St(Ie)+" en la radio",{lista:l.name,n:Ae.length});let Ve=He();return"«"+l.name+"» suena "+St(Ie)+" ("+pt(Ae.length)+"), "+(Ve?"cuando termine el program\
a en vivo.":"después de "+(Ge()||"la que está sonando")+".")}),G=l=>_t(l%100===59?(l+41)%2400:l),Ee=l=>Dt(Math.floor(l/60)%24,l%60),De=l=>{let z=(l.days||[]).map(Number).sort(),$=z.join("");return(!z.length||z.length===
7?"todos los días":$==="12345"?"de lunes a viernes":$==="67"?"sábados y domingos":Wa(z.map(te=>(z.length>2?Xr:at)[te-1])))+", "+_t(l.start_time)+" a "+G(l.end_time)},Pe=l=>{let z=l.schedule_items||[],$={once_per_x_songs:"\
cada "+pt(l.play_per_songs||0),once_per_x_minutes:"cada "+l.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[l.type];return[$,z.length?De(z[0])+(z.length>1?" y "+(z.length-1)+" más":""):$?"":"todo el día"].
filter(Boolean).join(" · ")};function Ce(l,z){let $=l.filter(Ve=>Ve.is_enabled&&!Ve.is_jingle&&Number(Ve.num_songs)&&/^(default|once_per_hour)$/.test(Ve.type||"default")),te=[];if($.some(Ve=>(Ve.type||"default")==="defa\
ult"&&!(Ve.schedule_items||[]).length))return[];$.forEach(Ve=>(Ve.schedule_items||[]).forEach(Ue=>{let be=ft(Ue.start_time),Ke=ft(Ue.end_time);vt(Ue,z)&&te.push(Ke>be?[be,Ke+1]:[be,1440]),Ke<=be&&vt(Ue,z-1)&&te.push([0,Ke+
1])}));let Ae=[],Ie=0;return te.sort((Ve,Ue)=>Ve[0]-Ue[0]).forEach(([Ve,Ue])=>{Ve-Ie>3&&Ae.push([Ie,Ve]),Ie=Math.max(Ie,Ue)}),1440-Ie>3&&Ae.push([Ie,1440]),Ae}let ra=l=>l.some(([z,$])=>$-z>1435)?"en todo el día":Wa(l.slice(
0,4).map(([z,$])=>"de "+Ee(z)+" a "+Ee($)));function ia(l,z,$){let te=ht(Ua(e.zona()).d),Ae=C.filter(Ve=>Ve!==l||z).map(Ve=>Ve===l?{...l,...z}:Ve),Ie=[];for(let Ve=0;Ve<8&&!Ie.length;Ve++){let Ue=Ce(C,te+Ve);Ie=Ce(Ae,te+
Ve).filter(([be,Ke])=>!Ue.some(([Xe,xe])=>Xe<=be&&xe>=Ke))}return Ie.length?new Promise(Ve=>{y("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{s(),Ve($())}],["Dejarla como está",()=>{s(),Ve(!1)},"fu\
erte"]]),a("hoja-c").firstChild.textContent=Qa("Con ese cambio no suena nada "+ra(Ie))}):$()}let fa=(l,z)=>{let $=()=>Le(async()=>(await c("playlist/"+l.id,{method:"PUT",json:{is_enabled:z}}),e.hizo("lista",(z?"Encendió":
"Apagó")+" la lista «"+l.name+"»",{lista:l.name,si:z}),z?"«"+l.name+"» ya entra en la radio.":"«"+l.name+"» ya no suena."));if(z&&!Number(l.num_songs)){K("Primero agrégale canciones.",!0);return}z?$():ia(l,{is_enabled:!1},
$)},J=l=>{let z=p("button","cb-emi-sw");return z.setAttribute("role","switch"),z.setAttribute("aria-checked",String(!!l.is_enabled)),z.setAttribute("aria-label","«"+l.name+"» encendida"),z.append(p("i")),z.disabled=L,z.
onclick=()=>fa(l,!l.is_enabled),z},Se=0,X=null,se=60,ke=()=>!a("el").hidden,r=()=>C.find(l=>l.id===Se);function x(l,z){let $=a("el-dice");u($,l),$.dataset.tono=z?"mal":"bien"}function U(l){Se=l,X=null,se=60,x(""),a("el").
hidden=!1,j(!0),w.abrir(E),a("el-c").scrollTop=0,ze(),a("el-x").focus({preventScroll:!0}),ne().then(ze,()=>{})}function E(){a("el").hidden||(a("el").hidden=!0,Se=0,le(),j(!1),w.cerrar(E),ua())}let we=(l,z,$)=>ia(l,{schedule_items:z},
()=>Le(async()=>{let te={schedule_items:z.map(Ie=>({...Ie,start_date:Ie.start_date||null,end_date:Ie.end_date||null,days:(Ie.days||[]).map(Number)}))};if(z.length||(te.backend_options=(l.backend_options||[]).filter(Ie=>Ie!==
"interrupt")),await c("playlist/"+l.id,{method:"PUT",json:te}),((await c("playlist/"+l.id)).schedule_items||[]).length!==z.length)throw $e("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+l.name+"»: "+(z.length?Wa(z.map(De)):"todo el día"),{lista:l.name}),$}));async function _e(l,z,$){let te=new Map;z.filter(Ae=>!Ae.deCarpeta.includes(l.id)).forEach(Ae=>{let Ie=Ae.l.filter(Ue=>Ue!==
l.id&&!Ae.deCarpeta.includes(Ue)).concat($?[l.id]:[]),Ve=Ie.sort().join();te.has(Ve)||te.set(Ve,{q:Ie,f:[]}),te.get(Ve).f.push(Ae)});for(let{q:Ae,f:Ie}of te.values())await Ye({do:"playlist",files:Ie.map(Ve=>Ve.path),playlists:Ae}),
Ie.forEach(Ve=>{Ve.l=Ae.concat(Ve.deCarpeta.filter(Ue=>!Ae.includes(Ue)))})}function ze(){let l=r();if(!l||a("el").hidden){!l&&ke()&&E();return}let z=a("el-c"),$=z.scrollTop,te=l.schedule_items||[];u(a("el-t"),l.name),z.
textContent="";let Ae=p("p","cb-el-a");Ae.append(p("span","",l.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),J(l)),z.append(Ae);let Ie=p("div","cb-el-s");Ie.append(p("h3","","Ponerla ahora por un rato"));
let Ve=p("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([he,Re])=>{let qe=T(Re,()=>ce(l,he));qe.disabled=L||!Number(l.num_songs),Ve.append(qe)}),Ie.append(Ve),l.is_jingle||z.append(Ie);let Ue=p("div","cb-el\
-s");if(Ue.append(p("h3","","Cuándo suena")),l.type!=="default")Ue.append(p("p","cb-nota",Qa("Suena "+Pe(l))));else{let he=p("div","cb-tres cb-dos-t");if([["Todo el día",()=>{te.length?y("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",s],["Sí",()=>{s(),X=null,we(l,[],"Ahora suena todo el día.")},"fuerte"]]):(X=null,ze())},!te.length&&!X],["A ciertas horas",()=>{te.length||(X=X||ca(),
ze())},!!te.length||!!X]].forEach(([Re,qe,Ze])=>{let ma=T(Re,qe,"");ma.setAttribute("aria-pressed",String(Ze)),he.append(ma)}),Ue.append(he),te.length){let Re=p("ul","cb-el-h");te.forEach((qe,Ze)=>{let ma=p("li"),ha=p("b\
utton","cb-redondo");ha.innerHTML=i.quitar,ha.setAttribute("aria-label","Quitar "+De(qe)),ha.disabled=L,ha.onclick=()=>{te.length===1?y("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apa\
garla.</p>",[["Dejarla",s],["Que suene todo el día",()=>{s(),we(l,[],"Ahora suena todo el día.")}]]):we(l,te.filter((Ia,Da)=>Da!==Ze),"Listo: ya no suena a esa hora.")};let Ca=De(qe);ma.append(p("span","",Ca.charAt(0).
toUpperCase()+Ca.slice(1)),ha),Re.append(ma)}),Ue.append(Re)}X?Ue.append(aa(l,te)):te.length&&Ue.append(T("Agregar otras horas",()=>{X=ca(),ze()}))}z.append(Ue);let be=I?I.filter(he=>he.l.includes(l.id)):null,Ke=p("div",
"cb-el-s");Ke.append(p("h3","","Canciones"+(be?" ("+be.length+")":"")));let Xe=p("div","cb-dos"),xe=T("",()=>t(l)),na=T("",()=>pe(l.id));xe.innerHTML=i.mas+"Agregar",na.innerHTML=mn.sube+"Subir de mi equipo",Xe.append(xe,
na),Ke.append(Xe);let oa=p("ul","cb-el-m");be?be.length?be.slice(0,se).forEach(he=>{let Re=p("button","cb-redondo");Re.innerHTML=i.quitar,Re.setAttribute("aria-label","Quitar «"+he.t+"» de la lista"),Re.disabled=L||he.
deCarpeta.includes(l.id),Re.onclick=()=>Le(async()=>(await _e(l,[he],!1),e.hizo("quito","Quitó «"+he.t+"» de la lista «"+l.name+"»",{t:he.t,lista:l.name}),"«"+he.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),oa.append(S(he,Re))}):oa.append(p("li","cb-vacio","Todavía no tiene canciones.")):oa.append(p("li","cb-vacio","Trayendo sus canciones…")),Ke.append(oa),be&&be.length>se&&Ke.append(T("Ver más",()=>{se+=100,ze()})),
z.append(Ke);let f=p("p","cb-el-f"),k=T("Cambiar el nombre",()=>o(l),"cb-enlace"),Q=T("Borrar la lista",()=>fe(l),"cb-enlace");f.append(k,Q),z.append(f),z.scrollTop=$}let ca=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function aa(l,z){let $=p("div","cb-el-n"),te=p("div","cb-dias");te.setAttribute("role","group"),te.setAttribute("aria-label","Qué días"),at.forEach((na,oa)=>{let f=T(na.slice(0,2).replace(/^./,k=>k.toUpperCase()),()=>{
X.d=X.d.includes(oa+1)?X.d.filter(k=>k!==oa+1):X.d.concat([oa+1]),f.setAttribute("aria-pressed",String(X.d.includes(oa+1))),xe()},"");f.setAttribute("aria-pressed",String(X.d.includes(oa+1))),f.setAttribute("aria-label",
na),te.append(f)});let Ae=p("div","cb-dos"),Ie=(na,oa)=>{let f=p("label","",na),k=p("input");return k.type="time",k.value=X[oa],k.oninput=k.onchange=()=>{X[oa]=k.value,xe()},f.append(k),f};Ae.append(Ie("Empieza","de"),Ie(
"Termina","a"));let Ve=na=>{let[oa,f]=String(na||"").split(":").map(Number);return isNaN(oa)||isNaN(f)?null:oa*100+f},Ue=()=>({start_time:Ve(X.de),end_time:Ve(X.a),start_date:null,end_date:null,days:X.d.length===7?[]:X.d.
slice().sort()}),be=p("p","cb-frase"),Ke=p("div","cb-dos"),Xe=T("Guardar",()=>{let na=Ue();we(l,z.concat([na]),Qa("Listo: suena "+De(na))).then(oa=>{oa&&(X=null,ze())})},"cb-fuerte"),xe=()=>{let na=Ue(),oa=X.d.length?na.
start_time==null||na.end_time==null?"Elige las dos horas.":na.start_time===na.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";u(be,oa||Qa("Suena "+De(na)+(na.end_time<na.start_time?" del día si\
guiente":""))+" Si a esa hora ya suena otra, se turnan."),be.dataset.tono=oa?"ojo":"",Xe.disabled=L||!!oa};return Ke.append(T("Cancelar",()=>{X=null,ze()}),Xe),$.append(te,Ae,be,Ke),xe(),$}function la(l,z,$){y(l,'<label>\
Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",s],["Guardar",()=>{let Ae=a("nuevo").value.trim();Ae&&(s(),$(Ae))},"fuerte"]]);let te=a("nuevo");te.value=z,te.focus({preventScroll:!0})}
let o=l=>la("Cambiar el nombre",l.name,z=>Le(async()=>(await c("playlist/"+l.id,{method:"PUT",json:{name:z}}),e.hizo("lista","La lista «"+l.name+"» ahora se llama «"+z+"»",{lista:z}),"Ahora se llama «"+z+"»."))),B=()=>la(
"Crear una lista","",l=>Le(async()=>{let z=await c("playlists",{method:"POST",json:{name:l,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,
avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+l+"»",{lista:l}),await Me(!0);let $=C.find(te=>z&&te.id===z.id)||C.filter(te=>te.name===l).pop();return $&&U($.id),"«"+l+"»\
 está creada y apagada. Agrégale canciones y enciéndela."})),fe=l=>{y("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{s(),ia(
l,null,()=>Le(async()=>(await c("playlist/"+l.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+l.name+"»",{lista:l.name}),I=null,E(),"La lista «"+l.name+"» se borró.")))}],["No borrarla",s,"fuerte"]]),a("hoj\
a-c").firstChild.textContent="Se borra «"+l.name+"»"+(Number(l.num_songs)?", con "+pt(Number(l.num_songs)):"")+" y sus horas."},h=!1,q=0,R="",Z=0,Y=new Set,je=80;function v(l,z){let $=a("eb-dice");u($,l),$.dataset.tono=
z?"mal":"bien"}function t(l){h=!0,q=l?l.id:0,R="",Z=0,Y.clear(),je=80,a("eb-q").value="",u(a("eb-t"),l?"Agregar a «"+l.name+"»":"Poner otra"),v(""),a("eb").hidden=!1,j(!0),w.abrir(d),A(),a("eb-l").scrollTop=0,(e.movil?
a("eb-x"):a("eb-q")).focus({preventScroll:!0}),ne(!l).then(A,z=>{z.cerrada?(d(),e.entrar()):v("No se pudieron traer las canciones. Revisa el internet.",!0)})}function d(){a("eb").hidden||(a("eb").hidden=!0,h=!1,le(),j(!1),
w.cerrar(d))}function S(l,...z){let $=p("li"),te=p("button","cb-redondo cb-oir"),Ae=N&&N.id===l.id,Ie=p("span","cb-emi-c");return te.innerHTML=Ae?i.pausa:i.play,Ae&&te.classList.add("on"),te.setAttribute("aria-label",(Ae?
"Parar «":"Oír solo tú «")+l.t+"»"),te.onclick=()=>F(l),Ie.append(p("b","",l.t),p("small","",[l.a,zt(l.s)].filter(Boolean).join(" · "))),$.append(te,Ie,...z),$}function A(){if(!h)return;let l=a("eb-l"),z=a("eb-g"),
$=l.scrollTop;if(z.textContent=l.textContent="",!I){l.append(p("li","cb-vacio","Trayendo las canciones de la radio…"));return}let te=C.find(be=>be.id===q),Ae=be=>I.filter(Ke=>Ke.l.includes(be)).length;[["","Todas",I.length]].
concat(oe().filter(be=>be.id!==q).map(be=>[be.id,be.name,Ae(be.id)]).filter(be=>be[2])).forEach(([be,Ke,Xe])=>{let xe=T(Ke+" "+Xe,()=>{R=be,je=80,l.scrollTop=0,A()},"");xe.setAttribute("aria-pressed",String(R===be)),z.append(
xe)});let Ie=Pi(a("eb-q").value).split(/\s+/).filter(Boolean),Ve=I.filter(be=>(!R||be.l.includes(R))&&Ie.every(Ke=>be.q.includes(Ke)));if(Ve.slice(0,je).forEach(be=>{if(te){let oa=be.l.includes(te.id),f=Y.has(be.id),k=p(
"button","cb-redondo cb-emi-mar");k.innerHTML=oa||f?i.bien:i.mas,k.disabled=oa,k.setAttribute("aria-pressed",String(oa||f)),k.setAttribute("aria-label",oa?"Ya está en la lista":(f?"Quitar":"Agregar")+" «"+be.t+"»"),k.
onclick=()=>{f?Y.delete(be.id):Y.add(be.id),A()},l.append(S(be,k));return}let Ke=Z===be.id,Xe=S(be),xe=Xe.children[1],na=T("",()=>{Z=Ke?0:be.id,A()},"cb-emi-c");if(na.append(...xe.childNodes),na.setAttribute("aria-expand\
ed",String(Ke)),xe.replaceWith(na),l.append(Xe),Ke){let oa=p("div","cb-emi-o"),f=T("Que siga",()=>ie(be),"cb-fuerte"),k=T("Ponerla ya",()=>Ne(be));f.disabled=k.disabled=L,oa.append(f),He()||oa.append(k),Xe.append(oa),Xe.
dataset.elegida="true"}}),Ve.length>je){let be=p("li");be.append(T("Ver más",()=>{je+=100,A()})),l.append(be)}Ve.length||l.append(p("li","cb-vacio","No hay ninguna con ese nombre.")),l.scrollTop=$;let Ue=Y.size;u(a("eb-\
ok"),te&&Ue?"Agregar "+Ue:"Listo"),te?v(Ue?"":"Toca el + de las que quieras."):a("eb-dice").textContent||v("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{je=80,a("eb-l").scrollTop=0,A()},a("eb-x").onclick=d,
a("eb-ok").onclick=()=>{let l=C.find($=>$.id===q),z=[...Y].map($=>I.find(te=>te.id===$)).filter(Boolean);d(),l&&z.length&&Le(async()=>(await _e(l,z,!0),e.hizo("lista","Agregó "+pt(z.length)+" a la lista «"+l.name+"»",
{lista:l.name,n:z.length}),z.length===1?"«"+z[0].t+"» ya está en la lista.":"Se agregaron "+pt(z.length)+"."))};let N=null;function le(){let l=N;if(l){N=null,l.a.pause();try{l.g.disconnect()}catch{}l.a.removeAttribute(
"src"),A(),ze()}}function F(l){let z=N&&N.id===l.id;if(le(),z)return;let $=e.motor(),te=new Audio,Ae=$.createGain();$.createMediaElementSource(te).connect(Ae),Ae.connect(e.casa()),te.src="/api/station/"+e.CFG.shortcode+"\
/file/"+l.id+"/play",te.onended=te.onerror=()=>{N&&N.a===te&&le()},N={id:l.id,a:te,g:Ae},te.play().catch(()=>{}),A(),ze()}let V=0;function ee(l,z){let $=new Map;return l&&z.filter(te=>te.l.includes(l.id)).forEach(te=>{let Ae=te.
path.split("/").slice(0,-1).join("/");Ae&&$.set(Ae,($.get(Ae)||0)+1)}),[...$].sort((te,Ae)=>Ae[1]-te[1]).map(te=>te[0])[0]||Zr}function pe(l){V=l||0,a("emi-file").value="",a("emi-file").click()}let ye=()=>{let l=oe().filter(
te=>!te.is_jingle);y("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",s],["Elegir las canciones",()=>{let te=Number(a("aqui").value)||
0;s(),pe(te)},"fuerte"]]);let z=a("aqui");l.forEach(te=>{let Ae=p("option","",te.name);Ae.value=te.id,z.append(Ae)});let $=p("option","","Ninguna por ahora");$.value=0,z.append($)};a("emi-file").onchange=()=>{let l=[...a(
"emi-file").files],z=l.filter(te=>(/^audio\//.test(te.type)||Kr.test(te.name))&&te.size<314572800),$=C.find(te=>te.id===V);if(l.length){if(!z.length){K("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);
return}Le(async()=>{let te=ee($,await ne()),Ae=Object.assign([],{nombres:new Set}),Ie=[];for(let[Ue,be]of z.entries()){let Ke=z.length>1?" ("+(Ue+1)+" de "+z.length+")":"",Xe=be.name.lastIndexOf("."),xe=be.name.slice(0,Xe).
normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",na=be.name.slice(Xe).toLowerCase(),oa="Subiendo «"+xe.slice(0,60)+"»"+Ke,f=Gt(xe)+na;for(let k=2;I.some(Q=>Q.path===te+"/"+f)||Ae.nombres.has(f);k++)
f=Gt(xe)+"-"+k+na;Ae.nombres.add(f),K(oa+"…");try{await e.enviar(be,te,f,(Re,qe)=>K(qe||oa+"… "+Math.round(Re*100)+" %"));let k=null;for(let Re=0;Re<6&&!k;Re++)Re&&await Kn(700*Re),k=await e.buscar(te,f);if(!k)throw new Error(
"no aparece");let Q=String(k.media.title||""),he=xe.split(/\s+[-–]\s+/);(!Q||Gt(Q.replace(/\.\w{2,5}$/,""))===f.slice(0,-na.length))&&await c("file/"+k.media.id,{method:"PUT",json:he.length>1?{title:he.slice(1).join(" \
- "),artist:he[0]}:{title:xe}}).catch(()=>{}),Ae.push(k.media.id)}catch(k){if(k.cerrada)throw k;Ie.push(be.name)}}if(!Ae.length)throw $e("No se pudo subir. Revisa el internet e intenta otra vez.");let Ve=(await ne(!0)).filter(
Ue=>Ae.includes(Ue.id));return $&&await _e($,Ve,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+pt(Ae.length)+($?" a la lista «"+$.name+"»":""),{n:Ae.length,lista:$?$.name:""}),(Ae.length===1?"«"+(Ve[0]?Ve[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+pt(Ae.length))+($?", en «"+$.name+"».":".")+(Ie.length?" No se pudo con "+pt(Ie.length)+".":"")})}};function me(){if(e.yo().fase!=="lista"){y("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",s,"fuerte"]]);return}let l=He();y("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(l?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",s],["Sí, reiniciarla",()=>{s(),Le(async()=>{Oe("Reiniciando la rad\
io…"),await c("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Kn(4e3);for(let z=0;z<12;z++){let $=await c("status").catch(()=>null);if($&&$.backendRunning&&$.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await Kn(2500)}throw $e("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let ue=()=>!a("el").hidden||!a("eb").hidden,Je=l=>{let z=Ua(e.zona(),new Date(
l*1e3));return Dt(Math.floor(z.m/60),z.m%60)};function ta(){let l=Be(),z=He(),$=Date.now()/1e3;u(a("emi-t"),z==="yo"?"Tú, en vivo":l?l.t:"Mirando qué suena…"),u(a("emi-a"),z==="yo"?"La programación espera a que termi\
nes":l?[l.a,z?"en vivo":l.de?"de «"+l.de+"»":""].filter(Boolean).join(" · "):"");let te=l&&!z?l.s:0,Ae=te?Math.max(0,Math.min(te,$-l.en)):0,Ie=a("emi-pr");Ie.parentNode.hidden=!te,Ie.style.transform=`scaleX(${te?Ae/te:
0})`,u(a("emi-r1"),te?zt(Ae):""),u(a("emi-r2"),te?zt(te):""),a("emi-r1").parentNode.hidden=!te;let Ve=a("emi-vivo");Ve.hidden=!z,z&&u(Ve,z==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+z+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!z;let Ue=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Ue,u(a("emi-n"),Ue===
1?"1 oyente":Ue+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=L||m!=="lista"}function ua(){let l=a("emi-dice"),z=a("p-radio");if(z.dataset.e=m==="cargando"&&C.length?"lista":m,l.textContent="",m==="cerrada"){
l.append(p("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let $=p("a","cb-fuerte","Entrar al panel");$.href="/login",$.target="_blank",$.rel="noopener",l.append($,T(
"Ya entré",()=>{m="nada",Me(!0)}))}else if(m==="error")l.append(p("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),T("Intentar otra vez",()=>{m="nada",Me(!0)}));else if(m==="cargando"&&!C.length)l.append(
p("p","cb-aviso","Mirando cómo está la radio…"));else if(re){let $=p("p","cb-aviso",re.t);$.dataset.tono=re.mal?"mal":"bien",l.append($)}else if(ge){let $=p("p","cb-aviso","La radio está apagada: no suena.");$.dataset.
tono="mal",l.append($,T("Encenderla",me,"cb-fuerte"))}ta(),(m==="lista"||C.length)&&(Sa(),wa(),Ta()),ze(),A()}function Sa(){let l=a("emi-cola");if(l.textContent="",!W.length){l.append(p("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let z=He();W.forEach($=>{let te=p("li"),Ae=p("span","cb-emi-c");if(Ae.append(p("b","",$.t),p("small","",[$.a,$.de?"«"+$.de+"»":$.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),te.append(p("time","",$.va?"Enseguida":$.en&&!z?Je($.en):"Después"),Ae),!$.va&&$.id){let Ie=p("button","cb-redondo");Ie.innerHTML=i.quitar,Ie.disabled=L,Ie.setAttribute("aria-label","Quitar «"+$.t+"»"),
Ie.onclick=()=>H($),te.append(Ie)}l.append(te)})}function wa(){let l=Ua(e.zona()),z=a("emi-dias"),$=a("emi-prog");if(z.dataset.de!==l.d+de){z.dataset.de=l.d+de,z.textContent="";for(let xe=0;xe<7;xe++){let na=it(l.d,xe),oa=T(
xe===0?"Hoy":xe===1?"Mañana":at[Tt(na)-1].replace(/^./,f=>f.toUpperCase()),()=>{de=xe,wa()},"");oa.setAttribute("aria-pressed",String(xe===de)),z.append(oa)}}let te=ht(l.d)+de,Ae=[];C.filter(xe=>xe.is_enabled&&!xe.is_jingle&&
Number(xe.num_songs)).forEach(xe=>(xe.schedule_items||[]).forEach(na=>{let oa=ft(na.start_time),f=ft(na.end_time);vt(na,te)&&Ae.push({l:xe,p:oa,q:f,x:na}),f<oa&&f>0&&vt(na,te-1)&&Ae.push({l:xe,p:0,q:f,x:na,sigue:!0})})),
Ae.sort((xe,na)=>xe.p-na.p||xe.q-na.q),$.textContent="";let Ie=Ae.length;if(de===0)for(let xe=Ae.length-1;xe>=0;xe--)Ae[xe].q>Ae[xe].p&&l.m>=Ae[xe].q+1&&Ae.splice(xe,1);Ae.forEach(({l:xe,p:na,q:oa,x:f,sigue:k})=>{let Q=D(
xe),he=de===0&&l.m>=na&&(l.m<oa||oa<na),Re=T("",()=>Q?e.misProgramas():U(xe.id),"cb-emi-p"),qe=p("span","cb-emi-c");qe.append(p("b","",xe.name),p("small","",(Q?"Tu programa":k?"Sigue desde anoche, hasta las "+G(rn(oa)):"\
Hasta las "+G(f.end_time))+(he?" · ahora":""))),Re.append(p("time","",k?"12:00 a. m.":_t(f.start_time)),qe),Re.insertAdjacentHTML("beforeend",mn.ve);let Ze=p("li");he&&(Ze.dataset.ya="true"),Ze.append(Re),$.append(Ze)}),
Ae.length||$.append(p("li","cb-vacio",Ie?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ve=oe().filter(xe=>xe.is_enabled&&Number(xe.num_songs)&&!(xe.schedule_items||[]).length),Ue=Ve.
filter(xe=>xe.type==="default"&&!xe.is_jingle).map(xe=>"«"+xe.name+"»"),be=Ve.filter(xe=>xe.type!=="default"||xe.is_jingle).map(xe=>"«"+xe.name+"» "+Pe(xe)),Ke=Ce(C,te),Xe=a("emi-resto");Xe.dataset.tono=Ke.length?"oj\
o":"",u(Xe,[Ke.length?Qa("No hay ninguna lista "+ra(Ke))+" La radio se queda en silencio.":Ue.length?(Ie?"El resto del día ":"Todo el día ")+(Ue.length>1?"se mezclan ":"suena ")+Wa(Ue)+".":"",be.length?Qa((Ke.length||Ue.
length?"También ":"Entre canciones ")+(be.length>1?"suenan ":"suena ")+Wa(be)):""].filter(Boolean).join(" "))}function Ta(){let l=a("emi-l");l.textContent="",oe().sort((z,$)=>Number($.is_enabled)-Number(z.is_enabled)||z.
name.localeCompare($.name,"es")).forEach(z=>{let $=p("li"),te=T("",()=>U(z.id),"cb-emi-n"),Ae=Pe(z);te.append(p("b","",z.name),p("small","",[pt(Number(z.num_songs)||0),z.total_length?St(z.total_length):"",z.is_enabled?Ae:
"apagada"].filter(Boolean).join(" · "))),$.dataset.si=String(!!z.is_enabled),$.append(te,J(z)),l.append($)})}a("emi-salta").onclick=Te,a("emi-pon").onclick=()=>t(),a("emi-nueva").onclick=B,a("emi-sube").onclick=ye,a("em\
i-reinicia").onclick=me,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=E,["el","eb"].forEach(l=>a(l).addEventListener("click",z=>{z.target===a(l)&&(l==="el"?E:d)()})),setInterval(()=>{document.
hidden||!e.seVe()||(ta(),Date.now()-ae>12e3&&m==="lista"&&!L&&!ue()&&(ae=Date.now(),Me(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&m==="cerrada"&&e.seVe()&&(m="nada",Me(!0))});
let ya=l=>Math.floor(Date.parse(l)/1e3)||null,Ra=l=>new Date(l*1e3).toISOString();async function Oa(l,z){if(l==="historial")return Fa(await c("history?start="+encodeURIComponent(Ra(Number(z.desde)||0))+"&end="+encodeURIComponent(
Ra(Number(z.hasta)||Date.now()/1e3)))).map($=>Object.assign(P($.song),{cuando:$.played_at,dura:$.duration||0,lista:$.playlist||"",locutor:$.streamer||"",antes:$.listeners_start||0,despues:$.listeners_end||0}));if(l==="tr\
ansmisiones"){let[$,te]=await Promise.all([c("streamers/broadcasts?per_page=300"),c("files?searchPhrase=10_Programas").catch(()=>[])]),Ae=new Map(Fa(te).map(Ie=>[String(Ie.path).split("/").pop(),Ie]));return Fa($).map(Ie=>{
let Ve=ya(Ie.timestampStart),Ue=Ie.recording&&Ae.get(Ie.recording.path.split("/").pop()),be=Ue&&!/^stream[\s_]+\d/i.test(Ue.title||"")?P(Ue):null;return{id:Ie.id,desde:Ve,hasta:Ie.timestampEnd?ya(Ie.timestampEnd):null,t:be?
be.t:"",a:be?be.a:"",s:Ie.streamer&&Ie.streamer.display_name||"",archivo:Ue?Ue.id:null,programa:null}})}if(l==="oir"&&Number(z.archivo))return e.oirPrograma(Number(z.archivo));throw Object.assign(new Error("no"),{motivo:"\
no"})}return{abrir:()=>{de=0,m!=="lista"||Date.now()-ae>4e3?Me(!0):ua()},trae:Oa,abierta:ue,tecla:l=>l.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(E(),!0):(d(),!0),_:()=>({e:m,cola:W,listas:C.map(l=>({id:l.id,n:l.
name,si:l.is_enabled,h:(l.schedule_items||[]).length,c:l.num_songs,o:l.backend_options})),todas:I?I.length:0,aviso:re,ocupado:L,una:Se})}}var Ot="audio/webm;codecs=opus",Ii=[1e3,2e3,4e3,8e3,15e3],as=600*1e3,Bi=1600,ts=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},Vi=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),i=Math.floor(e/60)%60,y=e%60;return(a?a+":":"")+String(i).padStart(2,"0")+":"+String(y).padStart(2,"0")},ns=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",os=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${ri(pa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${ji(pa)}${Ho(pa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>${ki(
pa)}${go(pa)}
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${Dn}${qi}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${si(pa)}${jo(pa)}
        <div class="cb-mando">${_n}${li}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${Qo()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${pa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${qo(pa)}
${Bo(pa)}
${Wo()}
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
    <div class="cb-espacio">${Ri(pa)}
${Jo()}
    </div>
  </div>
${Lo(pa)}${yo(pa)}${ci(pa)}${Li(pa)}${Oi(pa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,is=e=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
</dd></dl>`]});function Ui({CFG:e,letras:a,donde:i,limpiarTitulo:y,movil:s}){let j=document.getElementById("webdj-original");j&&(j.hidden=!0);let w=document.getElementById("footer");w&&(w.hidden=!0);let c=document.createElement(
"div");c.innerHTML=os(a,e).trim(),i.insertAdjacentElement("afterbegin",c.firstChild);let b=document.getElementById("cb"),u=n=>document.getElementById("cb-"+n),p={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{p=Object.assign(p,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in p&&(s?p.microfono=p.mic:p.mic&&p.vol>130&&(p.vol=100),delete p.mic);let T=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(p))}catch{}},m="lista",W=!1,C=!1,I=!1,ge=0,de=0,re=null,O=null,ae=null,L=!1,P=0,g=0,D=0,oe=0,Me=0,ne=!1,K=null,Le=null,$e=!1,Oe=null,Ye=null,He=null,Be=null,Ge=!1,ie=-99,Ne="",Te=null,H,ce,G,Ee,
De,Pe,Ce,ra,ia,fa,J,Se,X,se=null,ke=null,r=!1,x=!1,U,E=p.microfono||"",we=0,_e=0,ze=!1,ca=!1,aa="",la=0,o=new Set,B=new Float32Array(1024);function fe(){if(!Te){Te=new(window.AudioContext||window.webkitAudioContext);let n=sa=>{
let ba=Te.createGain();return ba.gain.value=sa,ba},M=()=>{let sa=Te.createDynamicsCompressor();return sa.threshold.value=-3,sa.knee.value=0,sa.ratio.value=20,sa.attack.value=.002,sa.release.value=.2,sa};H=n(1),ce=n(1),G=
n(0),Ee=M(),De=Te.createMediaStreamDestination();try{De.channelCount=2}catch{}H.connect(ce),ce.connect(Ee),Ee.connect(De),Pe=n(p.vol/100),fa=n(1),Ce=Te.createBiquadFilter(),Ce.type="highpass",Ce.frequency.value=80,ra=Te.
createDynamicsCompressor(),ra.threshold.value=-26,ra.knee.value=14,ra.ratio.value=3,ra.attack.value=.005,ra.release.value=.25,J=Te.createAnalyser(),J.fftSize=1024,X=Te.createAnalyser(),X.fftSize=256,X.smoothingTimeConstant=
.72,Pe.connect(J),Pe.connect(X);let _=va.conectar({ctx:Te,G:n,maestro:H});ia=_.entra,_.sale.connect(fa),fa.connect(H);let ve=O=La.conectar({ctx:Te,voz:_.oreja,G:n,limitador:M});_.sonidos.connect(ve),_.oreja.connect(G);let Fe=n(
1);Fe.connect(ve),Be={ctx:Te,bus:ce,casa:ve,maestro:H,intimo:G,musica:Fe,G:n,limitador:M},h(),Se=Te.createAnalyser(),Se.fftSize=512,Ee.connect(Se),ga.conectar({ctx:Te,maestro:H,casa:Fe,G:n});let Qe=Te.createConstantSource();
Qe.offset.value=0,Qe.connect(H),Qe.start(),setTimeout(va.son.preparar,s?600:1500)}return Te.state!=="running"&&Te.resume().catch(()=>{}),Te}function h(){if(Te){try{Pe.disconnect(Ce)}catch{}try{Pe.disconnect(ia)}catch{}Ce.
disconnect(),ra.disconnect(),p.modo==="mesa"?Pe.connect(ia):(Pe.connect(Ce),Ce.connect(ra),ra.connect(ia))}}let q=()=>(p.modo!=="mesa"||Aa.dentro().length>0)&&!La.sinEco(),R=(n,M,_=.02)=>{Te&&n.gain.setTargetAtTime(M,Te.
currentTime,_)};async function Z(n){if(r)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;
r=!0,fe(),ka(),!ze&&!n&&xa("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let M=setTimeout(()=>{r=!1,ka(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, \
ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),_=p.modo!=="mesa",ve={echoCancellation:q(),noiseSuppression:_,autoGainControl:_,channelCount:{ideal:_?1:2}};await S();let Fe=A();Fe?ve.deviceId={exact:Fe.
id}:E&&(ve.deviceId={exact:E});try{let Qe;try{Qe=await navigator.mediaDevices.getUserMedia({audio:ve})}catch(qa){if(!ve.deviceId||!/NotFound|Overconstrained/.test(qa.name))throw qa;E="",delete ve.deviceId,Qe=await navigator.
mediaDevices.getUserMedia({audio:ve})}!s&&!ve.deviceId&&(await S(),Fe=A(),Fe&&v(Qe.getAudioTracks()[0].label)!==Fe.n&&(Qe.getTracks().forEach(qa=>qa.stop()),Qe=await navigator.mediaDevices.getUserMedia({audio:Object.assign(
ve,{deviceId:{exact:Fe.id}})})));let sa=le();return Y(),se=Qe,ke=Te.createMediaStreamSource(Qe),ke.connect(Pe),U=Te.createAnalyser(),U.fftSize=1024,ke.connect(U),we=Date.now(),_e=0,Qe.getAudioTracks()[0].addEventListener(
"ended",()=>{se===Qe&&(Y(),La.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),ka(),m==="graba"&&!L&&ja.corte(),m!=="lista"&&je())}),me=Date.now(),ye=-99,sa!==le()&&(x=!1),await N(),!0}catch(Qe){
let sa=Qe&&Qe.name;return xa(sa==="NotAllowedError"||sa==="SecurityError"?s?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está\
 bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":sa==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":sa==="NotReadableError"?"O\
tro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(M),r=!1,ka()}}function Y(){if(ke){try{ke.disconnect()}catch{}
ke=null}if(se){let n=se;se=null,n.getTracks().forEach(M=>M.stop())}}function je(){setTimeout(()=>{!se&&m!=="lista"&&Z().then(n=>{n||je()})},2500)}let v=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),t=[],d=0;async function S(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}La.leer(n),n=n.filter(_=>_.kind==="audioinput"&&_.label);let M=n.
find(_=>_.deviceId==="default");t=n.filter(_=>_.deviceId&&!/^(default|communications)$/.test(_.deviceId)).map(_=>({id:_.deviceId,n:v(_.label),raro:ts.test(_.label),equipo:!!M&&M.label.endsWith(_.label)})),t.sort((_,ve)=>_.
raro-ve.raro||ve.equipo-_.equipo)}let A=()=>t.find(n=>n.id===E)||(s?null:t[0])||null;async function N(){if(await S(),!t.length)return;let n=u("cual");n.textContent="";let M=(ve,Fe)=>{let Qe=document.createElement("option");
Qe.value=ve,Qe.textContent=Fe,n.appendChild(Qe)};s&&M("","El de este equipo"),t.forEach(ve=>M(ve.id,ve.n+(ve.equipo?" (el de este equipo)":ve.raro?" · programa, no micrófono":"")));let _=se&&!s&&t.find(ve=>ve.n===le());
n.value=(_||A()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{La.antes(),clearTimeout(d),d=setTimeout(async()=>{await S(),await N(),
La.cambio()},250)});let le=()=>se?v(se.getAudioTracks()[0].label):"",F=!1,V=(n,M)=>{aa=n,F=!!M,la=Date.now()+7e3,xa(n,"ojo")};async function ee(){if(ze||s||m!=="lista")return;ze=!0;let n=le(),M=E;o.add(n),xa(`«${n}» no \
da sonido. Pruebo otro micrófono…`,"ojo");let _=new Set([n]);for(let{id:ve,n:Fe}of t.slice())if(!(_.has(Fe)||!se||m!=="lista")&&(_.add(Fe),E=ve,!!await Z())){for(let Qe=0;Qe<14&&!_e;Qe++)await new Promise(sa=>setTimeout(
sa,100));if(_e){ze=!1,V(`«${n}» no da sonido, así que puse «${Fe}». Habla para probarlo.`),La.abierto();return}o.add(Fe)}se&&m==="lista"&&(E=M,await Z()),ze=!1,ca=!0}let pe=0,ye=-99,me=0,ue=0,Je=0,ta=0,ua=0,Sa=()=>{
J.getFloatTimeDomainData(B);let n=0,M=0;for(let _ of B){n+=_*_;let ve=Math.abs(_);ve>M&&(M=ve)}return M>.985&&(ue=Date.now()),10*Math.log10(n/B.length+1e-10)};function wa(n){if(se){U.getFloatTimeDomainData(B);for(let M of B)
if(M>1e-5||M<-1e-5){!_e&&p.microfono!==E&&(p.microfono=E,T()),_e=n;return}}}setInterval(()=>{if(!Te)return;let n=Date.now();m!=="lista"&&Te.state!=="running"&&n-pe>1200&&(pe=n,La.revisar(),Te.resume().catch(()=>{}),xa("E\
l sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let M=m==="graba",_=M&&ja.enPausa(),ve=Ge=Aa.medir(),Fe=Aa.privado(),Qe=m==="lista"?"":Aa.nombres(),sa=[m,L,!!se,_].join();if(sa!==Ne&&(Ne=sa,Aa.cambio()),ve&&
!ae&&lt.habla(),!se){ie=-99,ga.nivelar(ve),va.son.nivelar(ve),ot.voz(!1),b.style.setProperty("--n",0),M&&!r&&xa(_?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","\
ojo");return}let ba=ie=Sa();wa(n);let qa=n-Math.max(_e,we);M&&s&&!L&&!_&&!r&&_e&&qa>2e3&&ja.corte(),!_e&&qa>1500&&!ca&&!ze&&!s&&m==="lista"&&ee(),ye=Math.max(ye-1.1,ba),ba>-52&&(me=n),ba>-38&&(Je=n,x=!0);let _a=!L&&n-Je<
900;_a&&!ae&&lt.habla(),ga.nivelar(_a||ve),va.son.nivelar(_a||ve),ot.voz(!L&&ba>-38),La.vigilar(n),b.style.setProperty("--n",Math.max(0,Math.min(1,(ba+58)/46)).toFixed(2));let Na=String(L&&m!=="lista"&&n-Je<700);b.dataset.
habla!==Na&&(b.dataset.habla=Na);let et=L&&m==="aire"&&$<.01&&!ga.cancion()&&!ga.separador()&&!va.son.suenan();et||(ua=n),!(Ue||r||ze||n-ta<700)&&(ta=n,_?xa("En pausa: no se está grabando nada.","ojo"):L?xa(n<la&&F?aa:Fe?
M?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Qe?"Tu micrófono está cerrado. Se oye a "+Qe+(ga.cancion()?" y la música.":"."):ga.cancion()?"Micrófono cerrado: sol\
o se oye la música.":va.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":et?"Micrófono cerrado y sin música: la radio está en silencio.":M?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyen\
tes no te escuchan.",n-ua>4e3&&!Qe&&!Fe?"mal":"ojo"):qa>2500&&!(s&&_e)?xa(_e?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono\
 tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):n<la&&(F||!x)?xa(aa,"ojo"):n-me>3500?xa(m==="lista"?"Habla para probarlo: todavía no te oigo. Si y\
a estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):n-ue<1800?xa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):ye<-34?xa("Se oye baj\
ito. Acércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?xa("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):xa(m==="aire"?"Te están oyendo bien.":M?"Se está grabando bien.":ja.
para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Ta=u("fuego"),ya=Ta.getContext("2d"),Ra=new Uint8Array(128),Oa=window.matchMedia&&matchMedia(
"(prefers-reduced-motion: reduce)").matches,l=0,z=0,$=0,te=u("nivel"),Ae=new Float32Array(72);function Ie(){let n=Ta.clientWidth||260,M=Math.min(window.devicePixelRatio||1,2);l=n,Ta.width=Ta.height=Math.round(n*M),ya.setTransform(
M,0,0,M,0,0)}function Ve(n){if(requestAnimationFrame(Ve),document.hidden||n-z<32)return;z=n,(!l||Ta.clientWidth!==l)&&Ie();let M=l/2,_=l*.315,ve=!!(Te&&se),Fe=m==="aire";ve&&X.getByteFrequencyData(Ra),ya.clearRect(0,0,l,
l),ya.lineCap="round";for(let Qe=0;Qe<72;Qe++){let sa=Math.abs((Qe+36)%72-36)/36,ba=ve?Math.pow(Ra[2+Math.floor(sa*58)]/255,1.5):0,qa=Oa?.05:.05+.035*Math.sin(n/700+Qe*.7);Ae[Qe]+=(Math.max(ba,qa)-Ae[Qe])*.38;let _a=Qe/72*
Math.PI*2+Math.PI/2,Na=3+Ae[Qe]*l*.15,et=Math.cos(_a),ut=Math.sin(_a);ya.strokeStyle=L?"rgba(180,160,200,.35)":`hsla(${8+Ae[Qe]*42},100%,${46+Ae[Qe]*24}%,${ve?.95:.4})`,ya.lineWidth=l*.0135,ya.beginPath(),ya.moveTo(M+et*
_,M+ut*_),ya.lineTo(M+et*(_+Na),M+ut*(_+Na)),ya.stroke()}if(Te){Se.getFloatTimeDomainData(B);let Qe=0;for(let sa=0;sa<512;sa++){let ba=Math.abs(B[sa]);ba>Qe&&(Qe=ba)}$=Math.max(Qe,$*.9),te.style.transform=`scaleX(${Math.
min(1,Math.pow($,.6)).toFixed(3)})`}if(Fe||m==="graba"&&!ja.enPausa()){let Qe=.5+.5*Math.sin(n/420);ya.strokeStyle=`rgba(${Fe?"255,70,20":"251,238,214"},${.25+Qe*.35})`,ya.lineWidth=2,ya.beginPath(),ya.arc(M,M,_-5,0,7),ya.
stroke()}}requestAnimationFrame(Ve);let Ue=null,be=null,Ke=n=>b.querySelectorAll("[data-grabarme]").forEach(M=>za(M,n));function Xe(){if(Ue||m!=="lista")return;if(be){be.pause(),be=null,ka();return}if(!se||!window.MediaRecorder)
return;let n=MediaRecorder.isTypeSupported(Ot)?Ot:"",M=new MediaRecorder(De.stream,n?{mimeType:n}:{}),_=[];Ue=M;let ve=6,Fe=()=>{Ke(ve?"Habla ahora… "+ve:"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bie\
n"),ve-- >0?setTimeout(Fe,1e3):M.stop()};M.ondataavailable=Qe=>{Qe.data.size&&_.push(Qe.data)},M.onstop=()=>{Ue=null;let Qe=URL.createObjectURL(new Blob(_,{type:M.mimeType})),sa=new Audio(Qe);be=sa,La.por(sa),sa.onended=
sa.onpause=()=>{URL.revokeObjectURL(Qe),be===sa&&(be=null),ka()},sa.play().catch(()=>{be=null,ka()}),ka()},M.start(),Fe()}let xe=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",
na=(n,M)=>JSON.stringify({type:"hello",data:{mime:Ot,user:n.u,password:n.p,audio:{channels:2,bitrate:M}}});function oa(n,M){let _=String(n&&n.reason||"");return/auth/i.test(_)?{clave:!0,t:"La emisora no aceptó esa clave.\
 Recuerda: la de locutor no es la del panel."}:/hello/i.test(_)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(_)?{t:"Ya hay alguien al aire. Espera a que termine y vuel\
ve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:M?"La emisora cortó la conexión"+(_?" («"+_+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve\
 a intentar."}}let f=()=>{let n=u("usuario").value.trim(),M=u("clave").value;return n&&M?{u:n,p:M}:null};function k(){let n=f();if(!n)return kt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let M=u(
"comprobar");return M.disabled=!0,M.textContent="Comprobando…",kt(""),new Promise(_=>{let ve=!1,Fe=!1,Qe=0,sa=(qa,_a,Na)=>{Fe||(Fe=!0,clearTimeout(Qe),M.disabled=!1,M.textContent="Comprobar la clave",$e=qa,kt(_a,Na),qa&&
Q(n),ka(),_(qa))},ba;try{ba=new WebSocket(xe(),"webcast")}catch{sa(!1,"No se pudo llegar a la emisora.","mal");return}Qe=setTimeout(()=>{try{ba.close()}catch{}sa(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),
ba.onopen=()=>{ve=!0,ba.send(na(n,128)),setTimeout(()=>{ba.readyState===1&&(sa(!0,"Clave correcta. No salió nada al aire.","bien"),ba.close(1e3))},Bi)},ba.onclose=qa=>{let _a=oa(qa,ve);sa(!1,_a.t,"mal")}})}function Q(n){
if(p.usuario=n.u,T(),$e=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}
async function he(){if(m==="graba")return ja.terminar();if(m==="lista"&&ja.para()==="grabar")return ja.empezar();if(m!=="lista")return Ja();if($a(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Ot))return $a(/iPhone|iPad/.
test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(fe(),!u("titulo").value.trim())return $a(
"Ponle nombre a tu programa.","titulo");if(!f())return $a("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");lt.sostener();let n=M=>(lt.soltar(),$a(M));if(!se){if(!await Z())return n("Primero hay q\
ue abrir el micrófono.");La.abierto()}if(be&&be.pause(),Oe&&Oe.live&&Oe.live.is_live&&(await Ct(),Oe&&Oe.live&&Oe.live.is_live))return n("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar\
.");Ka(C),x||L?ma():qe()}function Re(){Ka(!1),C&&se&&(Y(),La.cerrado())}function qe(n=ma,M="Salir así"){let _=0,ve=Fe=>()=>{clearInterval(_),Ga(),Fe()};wt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono.\
 En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",ve(()=>$a("Elige otro micrófono y habla para probarlo.","cual"))],[M,ve(n)]]),_=setInterval(()=>{u("hoja").hidden?
clearInterval(_):x&&ve(n)()},150)}let Ze=0;function ma(){let n=L?5:3;m="conectando",ga.cerrar(),Ha("mic"),ka(),window.scrollTo(0,0);let M=()=>wt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${n+1}</p><p>${L?"<\
b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(L?[["Abrir mi micrófono",()=>{C=!1,Ka(!1),M()}]]:[]).concat([["To\
davía no",()=>{clearTimeout(Ze),lt.soltar(),m="lista",Re(),Ga(),ka()}]]));M();let _=()=>{let ve=u("cuenta");if(ve&&(ve.textContent=n),n-- >0){Ze=setTimeout(_,1e3);return}Ut=u("mic"),Ga(),Le=f(),P=0,g=0,D=0,Me=0,ne=!1,ha()};
_()}function ha(){clearTimeout(oe),oe=0;let n=Number(p.kbps)||128,M={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};K=M,ka();try{M.ws=new WebSocket(xe(),"webcast")}catch{return Ia(M,null)}let _=setTimeout(()=>{if(!M.abierto){
try{M.ws.close()}catch{}Ia(M,null)}},12e3);M.ws.onopen=()=>{if(clearTimeout(_),M.abierto=!0,K!==M){M.ws.close(1e3);return}M.ws.send(na(Le,n)),M.rec=new MediaRecorder(De.stream,{mimeType:Ot,audioBitsPerSecond:n*1e3}),M.rec.
ondataavailable=ve=>{ve.data.size&&M.ws.readyState===1&&M.ws.send(ve.data)},M.rec.start(1e3),setTimeout(()=>{K===M&&M.ws.readyState===1&&Ca(M)},Bi)},M.ws.onclose=ve=>{clearTimeout(_),Ia(M,ve)}}function Ca(n){n.seguro=!0;
let M=m==="volviendo";if(m="aire",D=0,P||(P=Date.now()),Q(Le),kt(""),Nt(),!M){Ji(),bt(),p.emisiones=[{en:Date.now(),t:p.titulo,h:p.habla}].concat(p.emisiones||[]).slice(0,80),T();try{history.pushState({afCabina:1},"")}catch{}}
bn(),ga.alDia(),ka(),setTimeout(Ct,4e3),va.son.alistarFondo()}function Ia(n,M){if(n.fin)return;if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(K!==n||(K=null,W))return;let _=oa(M,n.abierto);if(!P||
_.clave){We(!!P?_.t:""),_.clave&&($e=!1,kt(_.t,"mal")),$a(_.t,_.clave?"clave":"");return}if(ae&&(ae.cayo=!0),m="volviendo",ne=!1,D||(D=Date.now(),g=0),Date.now()-D>as&&!ae){We("Se perdió la conexión y no se pudo volver.");
return}oe=setTimeout(ha,Ii[Math.min(g++,Ii.length-1)]),ka()}window.addEventListener("online",()=>{m==="volviendo"&&!K&&!W&&(clearTimeout(oe),ha())});function Da(){clearTimeout(oe),oe=0;let n=K;if(K=null,W=!0,D=0,m="volvi\
endo",ne=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}ka()}function Ba(){W=!1,g=0,Ka(!0),ha()}function Ja(){if(m==="conectando"){We("");return}wt("¿Terminar la tra\
nsmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ga],["Sí, terminar",()=>{Ga(),R(ce,0,.25),setTimeout(()=>{We("fin"),R(ce,1)},900)},"fuerte"]])}function We(n){ct.porque(n==="fin"?"":n),Aa.
privado()&&Aa.secreto(!1),clearTimeout(oe),clearTimeout(Ze),oe=0;let M=P?(Date.now()-P)/1e3:0,_=K;if(K=null,Le=null,M&&p.emisiones&&p.emisiones[0]&&(p.emisiones[0].fin=Date.now(),T()),_){if(_.fin=!0,_.rec&&_.rec.state!==
"inactive")try{_.rec.stop()}catch{}try{_.ws.close(1e3)}catch{}}W=!1,lt.soltar(),m="lista",P=0,M&&(C=!1),Re(),M&&(ga.callar(),va.acabo()),Ye&&(Ye.release().catch(()=>{}),Ye=null);let ve=Zi();try{history.state&&history.state.
afCabina&&history.back()}catch{}ka(),Ct(),M&&ve.then(Fe=>{He=Fe,wt(n==="fin"?"Programa terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${M>15?" Lo que sa\
lió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Vi(M)}</dd>${Me?`<dt>Máximo de oyentes</dt><dd>${Me}</dd>`:""}${Fe?`<dt>Tu copia</dt><dd>${ns(Fe.peso)}</dd>`:""}</dl>`,(Fe?
[["Descargar la copia",()=>{let Qe=document.createElement("a");Qe.href=Fe.url,Qe.download=Fe.nombre,document.body.appendChild(Qe),Qe.click(),Qe.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Ga(),Za.abrir()}]],
M>15?[["Ver el reporte",ea]]:[],[["Listo",Ga,"fuerte"]]))})}function ea(){Ga();let n=ct.reporte();Ha("reportes"),n.then(M=>{M&&b.dataset.vista==="reportes"&&ot.irA("reportes","/"+M)})}let da=null,Va="",mt=0,nt=n=>{Va=n.title+
"|"+n.artist,mt=0,K&&K.ws&&K.ws.readyState===1&&K.ws.send(JSON.stringify({type:"metadata",data:n}))};function Nt(){let n=u("titulo").value.trim(),M=u("habla").value.trim();p.titulo=n,p.habla=M,T(),da={title:n||"En vivo",
artist:M||e.station},nt(da)}function It(){if(m!=="aire"||!da)return;let n=p.anuncia!==!1&&L&&ga.cancion(),M=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:da;M.title+"|"+M.artist===Va?mt=0:mt?Date.now()-mt>1400&&nt(M):
mt=Date.now()}function bt(){let n=u("titulo").value.trim(),M=u("habla").value.trim();n&&(p.recientes=[{t:n,h:M}].concat((p.recientes||[]).filter(_=>_.t!==n)).slice(0,5),T(),yt())}function yt(){let n=u("recientes"),M=(p.recientes||
[]).filter(_=>_.t!==u("titulo").value.trim());n.textContent="",n.hidden=!M.length||m!=="lista",M.forEach(_=>{let ve=document.createElement("button");ve.type="button",ve.textContent=_.t,ve.onclick=()=>{u("titulo").value=_.
t,u("habla").value=_.h||"",p.titulo=_.t,p.habla=_.h||"",T(),yt()},n.appendChild(ve)})}let Yt=null;function Ji(){if(p.copia)try{let n=new MediaRecorder(De.stream,{mimeType:Ot,audioBitsPerSecond:128e3}),M=[];n.ondataavailable=
_=>{_.data.size&&M.push(_.data)},n.start(5e3),Yt={r:n,partes:M,t:u("titulo").value.trim(),d:new Date}}catch{Yt=null}}function Zi(){let n=Yt;return Yt=null,n?(He&&(URL.revokeObjectURL(He.url),He=null),new Promise(M=>{let _=()=>{
let ve=new Blob(n.partes,{type:"audio/webm"}),Fe=n.d,Qe=sa=>String(sa).padStart(2,"0");M(ve.size?{url:URL.createObjectURL(ve),peso:ve.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Fe.getFullYear()+
"-"+Qe(Fe.getMonth()+1)+"-"+Qe(Fe.getDate())+" "+Qe(Fe.getHours())+"."+Qe(Fe.getMinutes())+".webm"}:null)};if(n.r.state==="inactive")_();else{n.r.onstop=_;try{n.r.stop()}catch{_()}}})):Promise.resolve(null)}let no=0,oo=0;
function Ct(){return clearTimeout(no),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{Oe=n,oo=Date.now();let M=n.listeners&&n.listeners.current||0,_=!!(n.live&&n.
live.is_live);m==="aire"&&(Me=Math.max(Me,M),_&&(ne=!0)),u("oyentes").innerHTML=pa.gente+" "+M+(M===1?" oyente":" oyentes"),u("oyentes").hidden=!1,Xt()}).catch(()=>{Oe=null,Xt()}).then(()=>{no=setTimeout(Ct,m==="aire"&&!ne?
4e3:12e3)})}function Xt(){let n=Oe&&Oe.now_playing&&Oe.now_playing.song,M=u("suena");if(m==="graba")M.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(m==="aire")M.textContent=ne?s?"Estás en toda l\
a radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(m==="volviendo")M.textContent=W?"Suena la programación. Al volv\
er entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")M.textContent="Entrando a la emisora…";else if(!Oe)M.textContent=navigator.onLine===!1?"Este equipo está sin internet.":
"No se pudo consultar la emisora. Reintentando…";else if(Oe.live&&Oe.live.is_live)M.textContent="Ahora mismo hay alguien al aire: "+(y(n&&n.title)||"programa en vivo");else{let _=Math.round((Oe.now_playing&&Oe.now_playing.
remaining||0)-(Date.now()-oo)/1e3);za(M,"En la radio suena "+(y(n&&n.title)||"la programación")+(_>0?" · le quedan "+Math.floor(_/60)+":"+String(_%60).padStart(2,"0"):""))}}async function bn(){try{navigator.wakeLock&&m!==
"lista"&&!Ye&&(Ye=await navigator.wakeLock.request("screen"),Ye.addEventListener("release",()=>{Ye=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(m==="graba"&&ja[document.hidden?"sale":"vuelve"](),document.
hidden){(m==="aire"||m==="volviendo")&&Te&&(ae={en:Date.now(),reloj:Te.currentTime,cayo:!1},lt.sale());return}let n=ae;ae=null,bn(),Te&&Te.state!=="running"&&Te.resume().catch(()=>{}),m==="lista"?Ct():n&&Xi(n)});let Yi=n=>n<
60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function Xi(n){let M=(Date.now()-n.en)/1e3,_=lt.vuelve()||{canciones:[],nada:0},ve=M-(Te.currentTime-n.reloj),Fe=_.canciones,Qe="la radio siguió\
 con su programación.";if(se&&!L&&setTimeout(()=>{m!=="lista"&&se&&!document.hidden&&Date.now()-_e>1200&&Z(!0)},1300),_.cedida){Vt("Volviste al aire"+(va.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Qe+
" Abre tu micrófono para hablar.",!0);return}if(n.cayo){Vt((m==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Qe,!0);return}if(ve>7){Vt("Sigues al aire. Tu teléfono\
 detuvo la Cabina "+Yi(ve)+" y en ese rato "+Qe,!0);return}M<3||!s&&!Fe.length&&!_.fondo&&!n.cerro||Vt("Sigues al aire. "+(Fe.length?"Mientras no estabas siguió tu música: «"+Fe[Fe.length-1]+"».":_.fondo?"Mientras no\
 estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(L?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",n=>{(m==="aire"||m==="volviendo"||m==="graba"||ja.subiendo()||Aa.dentro().
length)&&(n.preventDefault(),n.returnValue="")}),window.addEventListener("popstate",()=>{if(!(ga.atras()||io.atras())&&(m==="aire"||m==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Ja()}});let io=Yo(),hn=n=>document.
documentElement.classList.toggle("cb-tapado",n||!u("hoja").hidden||ga.abierta()||ja.abierta()||Za.abierta()||Aa.abierta()||jt.abierta()),vn=(n,M)=>ct.anota(n,M),ga=zo({anota:vn,$:u,I:pa,CFG:e,O:p,recordar:T,motor:fe,limpiarTitulo:y,
movil:s,tapar:hn,ver:n=>Ha(n),alAire:()=>m!=="lista",hablaLuego:()=>I&&Tn(),sinFonos:()=>m!=="lista"&&!!se&&!L&&!La.oye(),sinMusica:()=>nr(),empieza:()=>va.son.pararFondo()}),gn=n=>{try{navigator.vibrate&&navigator.vibrate(
n)}catch{}},La=Fo({$:u,O:p,recordar:T,motor:fe,suave:R,hoja:wt,cerrarHoja:Ga,abrirMic:Z,avisar:n=>V(n,!0),pintar:()=>ka(),yo:()=>({fase:m,mudo:L,flujo:se,crudo:U,senal:_e,mics:t,ocupado:!!Ue||r||ze})}),va=Vo({anota:vn,$:u,
O:p,recordar:T,motor:fe,movil:s,mesa:()=>ga,pintar:()=>ka(),yo:()=>({aire:m!=="lista",graba:m==="graba",abierto:!!se,oye:La.oye()})}),lt=$o({movil:s,foto:e.logo,mirar:()=>{wa(Date.now()),Ge=Aa.medir()},mesa:()=>ga,son:()=>va.
son,sinPrueba:()=>va.dejarPrueba(),ceder:Da,retomar:Ba,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:L,voz:!!se&&!L&&Te.state==="running"&&Date.now()-_e<(document.hidden?400:700)||Aa.acompanan(),suena:!!ga.cancion()||!!ga.
separador()||va.son.suenan()>0,cancion:ga.cancion()})}),ro=window.AF_WEB||e.webOrigin,ot=Zo({$:u,web:ro,ver:n=>Ha(n),seVe:n=>(window.innerWidth<900||En()?b.dataset.vista:n==="guion"?b.dataset.centro:b.dataset.derecha)===
n,sinLeer:Ki,pantalla:n=>{b.dataset.pantalla=String(n),en()},trae:(n,M)=>jt.trae(n,M),yo:()=>{let n=ga.cancion(),M=ga.queda();return{alAire:m==="aire"||m==="volviendo",desde:P||null,microfono:se?L?"cerrado":"abierto":"ap\
agado",cancion:n?n.t:null,quedan:n&&M?Math.round(M):null}}});function Ki(n){yn=n,b.querySelectorAll(".cb-cuantos").forEach(M=>{M.hidden=!n,za(M,n>99?"99+":String(n))}),u("ver-mens").setAttribute("aria-label",n?"Mensajes,\
 "+n+" sin leer":"Mensajes"),uo()}let yn=0,Kt={$:u,I:pa,CFG:e,O:p,recordar:T,motor:fe,movil:s,limpiarTitulo:y,hoja:wt,cerrarHoja:Ga,tapar:hn,atras:io,faltar:n=>$a(n),contarle:(n,M)=>Vt(n,!!M),pintar:()=>ka(),mesa:()=>ga,
efectos:()=>va,audifonos:La,casa:()=>O},Za=So(Object.assign({hizo:(...n)=>ct.hizo(...n),grabadora:()=>ja,zona:()=>Oe&&Oe.station&&Oe.station.timezone||"America/Chicago",aire:()=>m!=="lista"&&m!=="graba",grabar:()=>{Ha("m\
ic"),ja.elegir("grabar"),window.scrollTo(0,0)}},Kt)),so=!1,ja=ui(Object.assign({pronto:n=>{so=n,Aa.cambio()},guardada:n=>ct.guardada(n),programas:()=>Za,abrirMic:n=>Z(n),voz:n=>Ka(n),habla:()=>{C=!1},despierta:()=>bn(),esperarVoz:n=>qe(
n,"Grabar así"),nodo:()=>Ee,chorro:()=>De.stream,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:L,callado:C,flujo:se,oida:x,conSenal:_e}),fase:n=>{n==="lista"&&Aa.privado()&&Aa.secreto(!1),m=n,ta=0,n==="graba"&&Ha("mic"),
Aa.cambio()},suelta:()=>{C=!1,Re(),Ye&&(Ye.release().catch(()=>{}),Ye=null)}},Kt)),Aa=zi(Object.assign({cb:b,web:ro,correo:(...n)=>ot.correo(...n),nodos:()=>Be,anota:vn,hizo:(...n)=>ct.hizo(...n),silenciar:n=>Ka(n),aMensajes:()=>Ha(
"mensajes"),yo:()=>({fase:m,mudo:L,flujo:se,pausa:m==="graba"&&ja.enPausa(),pronto:m==="conectando"?"aire":so?"graba":"",titulo:p.titulo||"",habla:(p.habla||"").trim(),nivel:ie,hace:m==="graba"?Math.round(ja.dura()*1e3):
P?Date.now()-P:null}),ecoDe:()=>{if(!se||r||!q())return;se.getAudioTracks()[0].getSettings().echoCancellation===!1&&Z(!0)},timbre:()=>{gn([90,60,90]),!(!Te||Te.state!=="running"||m!=="lista"&&!La.oye())&&[[784,0],[1047,.16]].
forEach(([n,M])=>{let _=Te.createOscillator(),ve=Te.createGain(),Fe=Te.currentTime+M;_.frequency.value=n,ve.gain.setValueAtTime(0,Fe),ve.gain.linearRampToValueAtTime(.16,Fe+.015),ve.gain.exponentialRampToValueAtTime(.001,
Fe+.5),_.connect(ve),ve.connect(O),_.start(Fe),_.stop(Fe+.55)})},hablan:n=>u("inv-on").toggleAttribute("data-habla",n.length>0)},Kt)),ct=_i({movil:s,correo:(...n)=>ot.correo(...n),empieza:()=>Aa.empieza(),cuentas:()=>Aa.
cuentas(),mira:()=>({fase:m,desde:P,cedida:W,flujo:!!se,mudo:L,pausa:m==="graba"&&ja.enPausa(),fuera:!!ae,cancion:ga.cancion(),fondo:va.son.fondo(),efecto:va.activa()==="natural"?"":va.nombre(),titulo:da&&m!=="graba"?da.
title:p.titulo,habla:p.habla,habla1:!!se&&!L&&Date.now()-Je<900,suena:!!ga.cancion()||!!va.son.fondo(),ellos:Ge,oyentes:Oe&&Oe.listeners?Oe.listeners.current||0:null})}),jt=Ni(Object.assign({pide:Za.pide,enviar:Za.enviar,
buscar:Za.buscar,entrar:Za.entrar,misProgramas:n=>Za.abrir(n),oirPrograma:Za.oirlo,aReportes:()=>Ha("reportes"),hizo:(...n)=>ct.hizo(...n),zona:()=>Oe&&Oe.station&&Oe.station.timezone||"America/Chicago",np:()=>Oe,yo:()=>({
fase:m}),seVe:()=>b.dataset.vista==="radio"},Kt)),za=(n,M)=>{n.textContent!==M&&(n.textContent=M)};function xa(n,M){let _=u("dice");za(_,n),_.dataset.tono=M||""}function kt(n,M){let _=u("entrada-dice");_.hidden=!n,za(_,n),
_.dataset.tono=M||""}let er={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},lo={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},wn="efectos";function Ha(n){n==="sonidos"?
n=wn:lo[n]==="sonidos"&&(wn=n);let M=lo[n]||n;n==="guion"||n==="musica"?Bt("centro",n):(n==="mensajes"||M==="sonidos")&&Bt("derecha",n==="mensajes"?n:"sonidos"),b.dataset.vista!==n&&(b.dataset.vista=n,b.querySelectorAll(
"[data-ver]").forEach(_=>{_.dataset.ver===M?_.setAttribute("aria-current","page"):_.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),b.querySelectorAll(".cb-lados button").forEach(_=>_.setAttribute(
"aria-pressed",String(_.dataset.lado===wn))),b.querySelectorAll("[data-espacio]").forEach(_=>{_.dataset.espacio===(En()?n:"mic")?_.setAttribute("aria-current","page"):_.removeAttribute("aria-current")}),n==="separadores"&&
ga.precargar(),n==="efectos"&&(fe(),va.son.preparar()),n==="radio"&&jt.abrir(),Sn()}function Bt(n,M){b.dataset[n]=M,b.querySelectorAll("[data-"+n+"]").forEach(_=>{_!==b&&_.setAttribute("aria-pressed",String(_.dataset[n]===
M))}),Sn()}function En(){return b.dataset.vista==="radio"||b.dataset.vista==="reportes"}let Sn=()=>{ot.mostrar(window.innerWidth<900||En()?[b.dataset.vista]:[b.dataset.centro,b.dataset.derecha]),en()};function en(){let n=window.
visualViewport,M=window.innerHeight,_=window.innerWidth<900&&!!n&&n.scale<1.1&&M-n.height>130&&["guion","mensajes","reportes"].includes(b.dataset.vista);b.dataset.teclado=String(_);let ve=_?n.offsetTop:b.querySelector(".\
cb-alto").getBoundingClientRect().bottom+window.scrollY,Fe=_?M-n.offsetTop-n.height:M-b.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;b.style.setProperty("--arriba",Math.round(b.dataset.pantalla==="tr\
ue"&&!_?0:ve)+"px"),b.style.setProperty("--abajo",Math.round(Math.max(0,Fe))+"px")}function $a(n,M){let _=u("falta");if(_.hidden=!n,_.dataset.bien="false",za(_,n),M){Ha(er[M]);let ve=u(M);ve.scrollIntoView({block:"center",
behavior:Oa?"auto":"smooth"}),setTimeout(()=>ve.focus({preventScroll:!0}),Oa?0:350)}}let co=0;function Vt(n,M){$a(n),u("falta").dataset.bien=String(M),clearTimeout(co),co=setTimeout(()=>{u("falta").textContent===n&&$a("")},
M?8e3:25e3)}let Ut=null;function wt(n,M,_){u("hoja").hidden&&(Ut=document.activeElement),u("hoja-t").textContent=n,u("hoja-c").innerHTML=M;let ve=u("hoja-b");ve.textContent="",(_||[["Entendido",Ga,"fuerte"]]).forEach(([Fe,
Qe,sa])=>{let ba=document.createElement("button");ba.type="button",ba.textContent=Fe,ba.className=sa==="fuerte"?"cb-fuerte":"cb-suave",ba.onclick=Qe,ve.appendChild(ba)}),u("hoja").hidden=!1,document.documentElement.classList.
add("cb-tapado"),ve.lastChild.focus({preventScroll:!0})}function Ga(){u("hoja").hidden=!0,hn(!1),Ut&&Ut.focus&&Ut.focus({preventScroll:!0})}function ka(){let n=m==="aire",M=n||m==="volviendo",_=m==="graba",ve=_&&ja.enPausa(),
Fe=ja.para()==="grabar";b.dataset.fase=m,b.dataset.pausa=String(ve),u("para").hidden=m!=="lista",b.dataset.mic=se?L?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",M),za(u("luz"),{lista:"Fu\
era del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:ve?"En pausa":"Grabando"}[m]),u("reloj").hidden=!M&&!_;let Qe=u("mic");Qe.querySelector(".cb-i").innerHTML=(se?L:C)?pa.micno:pa.mic;let sa=r?
"Abriendo…":se?M||_?L?"Hablar":"Silenciar":"Cerrar":C||_?"Abrir micrófono":"Probar micrófono";za(Qe.querySelector("b"),sa),u("prueba").hidden=!se||m!=="lista"||Fe,u("listos").hidden=m!=="lista"||Fe,za(u("m-donde"),M?
"Sale al aire":_?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",M||_),Ue||Ke(be?"Parar la prueba":"Grabar 6 segundos y oírme");let ba=u("aire");ba.classList.toggle("c\
b-fin",m!=="lista"),za(ba.querySelector("b"),m==="lista"?Fe?"Empezar a grabar":"Salir al aire":m==="conectando"?"Cancelar":"Terminar"),za(ba.querySelector("small"),m==="lista"?Fe?"No sale al aire":"Te escucharán en toda \
la radio":m==="conectando"?"Todavía no te oyen":_?"Para oírla y guardarla":"La radio sigue con su programación"),u("cambiar").hidden=!n,u("p-entrada").hidden=M,u("entrada-bien").hidden=!$e,["kbps","copia"].forEach(Na=>{
u(Na).disabled=M}),b.querySelectorAll("[data-modo]").forEach(Na=>Na.setAttribute("aria-pressed",String(Na.dataset.modo===p.modo))),yt(),Xt(),La.pintar(),va.pintar(),Ht(),uo();let qa=u("titulo").value.trim(),_a=u("habla").
value.trim();za(u("a-prog"),qa?[qa,_a].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),ot.estado()}let uo=()=>{let n=Aa.esperan(),M=(n.length?n[0].nombre+" quiere entrar · ":"")+(yn?"("+yn+") ":"")+(m===
"aire"||m==="volviendo"?"● AL AIRE · Cabina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==M&&(document.title=M)};function Ht(){let n=tr(),M=n!=null&&n<=10;if(M){if(de||(de=
Date.now(),gn([60,80,60])),n<=3.6&&or(n),ge&&Date.now()>=ge){fo();return}}else de&&(de=0,po());b.querySelectorAll("[data-abre]").forEach(Pa=>{Pa.hidden=!M,M&&za(Pa.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(
n)))});let _=m==="graba",ve=m==="aire"||m==="volviendo"||_,Fe=ga.queda(),Qe=L&&(Fe>0||!!ga.cancion());b.querySelectorAll("[data-llave]").forEach(Pa=>{Pa.hidden=!ve;let Et=String(L);Pa.dataset.cerrado!==Et&&(Pa.dataset.cerrado=
Et,Pa.firstChild.innerHTML=L?pa.micno:pa.mic);let mo=Aa.privado();za(Pa.querySelector("b"),mo?"Hablan en privado":L?"Micrófono cerrado":_?"Tu voz se graba":"Te oyen"),za(Pa.querySelector("small"),mo?"Toca para volver al\
 programa":L?"Toca para hablar":"Toca para silenciar tu voz")});let sa=u("alfin"),ba=u("voz-on"),qa=va.activa();if(ba.hidden=qa==="natural"||qa==="locutor",sa.hidden=!ve||!L||M||!(Qe||I),sa.setAttribute("aria-pressed",String(
I)),za(sa,(I?"Hablas al terminar":"Hablar al terminar")+(ba.hidden?" la canción":"")+(I&&Fe?" · "+Math.floor(Fe/60)+":"+String(Math.floor(Fe%60)).padStart(2,"0"):"")),!ba.hidden){let Pa=va.nombre(),Et=/^voz/i.test(Pa)?
Pa:"Voz: "+Pa;ba.dataset.t!==Et&&(ba.dataset.t=Et,ba.innerHTML=Et+pa.quitar,ba.setAttribute("aria-label",Et+". Quitar el efecto"))}let _a=u("son-on"),Na=va.son.fondo();if(_a.hidden=!Na&&!va.son.largo(),!_a.hidden){let Pa=Na?
"Fondo: "+Na.n:"Parar sonidos";_a.dataset.t!==Pa&&(_a.dataset.t=Pa,_a.innerHTML=Pa+pa.quitar,_a.setAttribute("aria-label",Na?Pa+". Quitar":Pa))}let et=u("inv-on"),ut=Aa.dentro();et.hidden=!ut.length||b.dataset.vista==="m\
ic"||window.innerWidth>=900,et.hidden||(za(et.firstChild,Array.from(ut[0].nombre)[0].toUpperCase()),za(et.lastChild,ut.length>1?ut[0].nombre+" y "+(ut.length-1)+" más":ut[0].nombre));let ir=+!u("llega").hidden+ +!u("sec\
reto").hidden;u("chips").hidden=sa.hidden&&ba.hidden&&_a.hidden&&et.hidden,b.dataset.extra=ir?"3":String(Math.min(2,(M?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{ct.tic(),Ht(),ot.estado();let n=new Date;
if(za(u("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),It(),m==="lista"&&(Xt(),ar()),P||m==="graba"){let ve=Vi(P?(Date.now()-P)/1e3:ja.dura());za(u("reloj"),
ve),za(u("vivito"),ve),P||ja.pintar()}let M=u("senal"),_=K&&K.ws?K.ws.bufferedAmount:0;if(M.hidden=m!=="aire",m==="aire"){let ve=_>p.kbps*125*4;za(M,ve?"Internet lento: puede cortarse":"Conexión buena"),M.dataset.tono=ve?
"mal":"bien"}},500);function ar(){let n=!!u("clave").value;try{n=n||u("clave").matches(":-webkit-autofill")}catch{}let M={mic:!!se&&x||C,titulo:!!u("titulo").value.trim(),clave:$e||n&&!!u("usuario").value.trim()};b.querySelectorAll(
"[data-ir]").forEach(_=>{let ve=String(M[_.dataset.ir]);_.dataset.si!==ve&&(_.dataset.si=ve,_.setAttribute("aria-label",_.textContent+(M[_.dataset.ir]?": listo":": falta")))})}function Ka(n){!n&&Aa.privado()&&(Aa.secreto(
!1),!L)||(I=!1,ge=de=0,po(),L=n,Te&&R(fa,n?0:1,.012),ta=0,ga.alDia(),ka())}let Tn=()=>!document.hidden||La.oye(),tr=()=>{if(!I||!L||!Tn())return null;if(ge)return Math.max(0,(ge-Date.now())/1e3);let n=ga.queda();return n>
0?n:null};function fo(){Ka(!1),V(m==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),gn([220])}function nr(){if(I){if(!Tn()){I=!1,ae&&(ae.cerro=!0),Ht();return}de&&
Date.now()-de>3500?fo():(ge=Date.now()+5e3,de=de||Date.now(),Ht())}}function po(){if(re){try{re.disconnect()}catch{}re=null}}function or(n){re||!O||!La.oye()||(re=Te.createGain(),re.gain.value=.14,re.connect(O),[3,2,1].forEach(
M=>{let _=Te.currentTime+n-M;if(_<Te.currentTime)return;let ve=Te.createOscillator(),Fe=Te.createGain();ve.frequency.value=M>1?880:1320,Fe.gain.setValueAtTime(0,_),Fe.gain.linearRampToValueAtTime(1,_+.01),Fe.gain.exponentialRampToValueAtTime(
.001,_+.16),ve.connect(Fe),Fe.connect(re),ve.start(_),ve.stop(_+.18)}))}b.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>Ka(!1)}),b.querySelectorAll("[data-abre-no]").forEach(n=>{n.onclick=()=>{Ka(!0),V("Tu\
 micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let An=()=>{se?Ka(!L):u("mic").click()};if(b.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=An}),u("inv-on").onclick=()=>Ha("mic"),b.querySelectorAll("[d\
ata-espacio]").forEach(n=>{n.onclick=()=>Ha(n.dataset.espacio)}),u("alfin").onclick=()=>{I=!I,ga.alDia(),Ht()},u("voz-on").onclick=()=>va.quitar(),u("son-on").onclick=()=>{va.son.largo()&&!va.son.fondo()?va.son.pararTodo():
va.son.pararFondo()},u("e-probar").onclick=()=>Xe(),u("mic").onclick=async()=>{if(!se){await Z()&&(C=!1,m==="graba"&&Ka(!1),ka(),xa("Habla para probar: el fuego se mueve con tu voz.","bien"),La.abierto());return}if(m==="\
lista"){Y(),La.cerrado(),C=!0,xa("Micrófono cerrado: si sales así, no te oyen."),ka();return}An()},u("aire").onclick=he,u("grabarme").onclick=Xe,u("entrada").addEventListener("submit",n=>{n.preventDefault(),k()}),u("ve\
r").onclick=n=>{let M=u("clave"),_=M.type==="password";M.type=_?"text":"password",n.currentTarget.setAttribute("aria-pressed",String(_)),n.currentTarget.setAttribute("aria-label",_?"Ocultar la clave":"Mostrar la clave")},
["usuario","clave"].forEach(n=>u(n).addEventListener("input",()=>{$e=!1,u("entrada-bien").hidden=!0,kt(n==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),$a("")})),
u("titulo").addEventListener("input",()=>{p.titulo=u("titulo").value,T(),$a(""),yt()}),u("habla").addEventListener("input",()=>{p.habla=u("habla").value,T()}),u("cambiar").onclick=()=>{Nt(),bt(),p.emisiones&&p.emisiones[0]&&
(Object.assign(p.emisiones[0],{t:p.titulo,h:p.habla}),T());let n=u("cambiar");n.textContent="Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},u("cual").onchange=n=>{E=n.target.value,la=0,ca=
o.has(n.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),se&&Z()},b.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=()=>{p.modo=n.dataset.modo,T(),h(),ka(),se&&
Z()}}),u("vol").oninput=n=>{p.vol=Number(n.target.value),T(),Te&&R(Pe,p.vol/100)},u("kbps").onchange=n=>{p.kbps=Number(n.target.value),T()},u("copia").onchange=n=>{p.copia=n.target.checked,T()},u("anuncia").onchange=n=>{
p.anuncia=n.target.checked,T()},b.querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Ha(n.dataset.ver)}),b.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Ha(n.dataset.lado)}),["centro","derecha"].forEach(
n=>b.querySelectorAll(".cb-pest [data-"+n+"]").forEach(M=>{M.onclick=()=>Bt(n,M.dataset[n])})),b.querySelector(".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&["programa","radio","reportes"].includes(b.
dataset.vista)&&(n.preventDefault(),Ha("mic"))}),window.ResizeObserver){let n=new ResizeObserver(en);n.observe(b.querySelector(".cb-barra")),n.observe(b.querySelector(".cb-alto"))}window.addEventListener("resize",Sn),window.
visualViewport&&["resize","scroll"].forEach(n=>window.visualViewport.addEventListener(n,en)),b.querySelectorAll("[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir==="mic"?(Ha("mic"),se||u("mic").click()):$a("",n.dataset.
ir)}}),b.addEventListener("click",n=>{let M=n.target.closest("[data-hoja]");if(M){let[_,ve]=is(e)[M.dataset.hoja];wt(_,ve)}else n.target.id==="cb-hoja"&&m!=="conectando"&&Ga()}),document.addEventListener("keydown",n=>{if(n.
key==="Escape"&&!u("hoja").hidden&&m!=="conectando"){Ga();return}if(u("hoja").hidden&&(ja.tecla(n)||Za.tecla(n)||Aa.tecla(n)||jt.tecla(n))||ja.abierta()||Za.abierta()||Aa.abierta()||jt.abierta())return;let M=/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&document.activeElement.type!=="range",_=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!M&&u("hoja").hidden;if((n.key==="m"||n.key==="M")&&_&&!n.repeat&&se&&m!=="lista"){An();return}if((n.key===
"p"||n.key==="P")&&_&&!n.repeat&&m==="graba"){ja.alternar();return}if((n.key==="e"||n.key==="E")&&_&&se){va.tecla(!0);return}if(n.shiftKey&&_&&!n.repeat&&!ga.abierta()&&/^Digit[1-9]$/.test(n.code)){n.preventDefault(),va.
son.favorito(Number(n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&u("hoja").hidden&&(ga.abierta()||!M)&&ga.tecla(n)||ga.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&u("hoja").hidden&&La.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&va.tecla(!1)}),window.addEventListener("blur",()=>va.tecla(!1)),N(),u("titulo").value=
p.titulo||"",u("habla").value=p.habla||"",u("vol").value=p.vol,u("kbps").value=String(p.kbps),u("copia").checked=p.copia!==!1,u("anuncia").checked=p.anuncia!==!1,p.usuario&&(u("usuario").value=p.usuario,u("usuario").autocomplete=
"username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo"),Bt("centro","musica"),Bt("derecha","sonidos"),ka(),Ct(),setTimeout(()=>{ot.abrir("mensajes"),Aa.mira()},1200),window.__afCabina={fase:()=>m,mudo:()=>L,confirmada:()=>ne,nivel:()=>ye,sale:()=>$,
mesa:()=>ga._(),efectos:()=>va._(),parar:()=>va.son.pararTodo(.1),audifonos:()=>La._(),ausencia:()=>lt._(),marcos:()=>ot._(),grabadora:()=>ja._(),programas:()=>Za._(),invitados:()=>Aa._(),diario:()=>ct._(),radio:()=>jt._(),
opciones:()=>Object.assign({},p)}}var eo="af:escribenos",ao="af:escribenos:mas";var Hi=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],rs="Escribe tu respuesta",ss={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},Fi='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',ls='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',cs='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',us='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',ds=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${us}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${Hi.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${Fi}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${cs}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function $i(e){let a=document.documentElement,i={},y=J=>{try{return localStorage.getItem(J)||i[J]||""}catch{return i[J]||""}},s=(J,Se)=>{i[J]=Se;try{Se?localStorage.setItem(J,Se):localStorage.removeItem(J)}catch{}},
j=y(eo),w={};try{w=JSON.parse(y(ao)||"{}")||{}}catch{}let c=J=>{Object.assign(w,J),s(ao,JSON.stringify(w))},b=null,u=!1,p="saludo",T={},m=new Map,W=0,C=new Set,I=0,ge=!1,de=!1,re=600,O=!0,ae={},L=!1,P=null,g=J=>b.querySelector(
J),D=()=>window.innerWidth<760;function oe(J,Se,X){let se=new AbortController,ke=setTimeout(()=>se.abort(),15e3),r={};return j&&(r["X-Conversacion"]=j),Se&&(r["Content-Type"]="application/json"),fetch(e.api+(X||""),{method:J,
mode:"cors",credentials:"omit",cache:"no-store",headers:r,body:Se?JSON.stringify(Se):void 0,signal:se.signal}).then(x=>(x.status===204?Promise.resolve({}):x.json().catch(()=>({}))).then(U=>{if(!x.ok){let E=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw E.suyo=!0,E}return U})).finally(()=>clearTimeout(ke))}let Me=()=>{let J=0;return m.forEach(Se=>{J=Math.max(J,Se.id)}),J},ne=()=>{let J=0;return m.forEach(Se=>{!Se.mio&&
Se.id>(w.visto||0)&&J++}),J};function K(J,Se){Se&&(m=new Map);let X=ne();if((J.mensajes||[]).forEach(se=>m.set(se.id,se)),W=J.vistoHasta||0,C=new Set(J.atendidos||[]),J.maximo&&(re=J.maximo),O=J.abierto!==!1,b){g(".af-c-\
saludo").textContent=J.saludo||"";let se=g(".af-c-preg"),ke=se.hidden?"":se.querySelector("span").textContent;se.hidden=!J.pregunta||!O,se.querySelector("span").textContent=J.pregunta||"",!J.pregunta&&p==="opinion"&&Te("\
saludo"),J.pregunta&&J.pregunta!==ke&&u&&Be(),!w.nombre&&J.nombre&&c({nombre:J.nombre,lugar:J.lugar||""}),Ge()}ne()>X&&!u&&e.aviso("Te contestaron en la radio"),ie()}function Le(J){if(clearTimeout(I),ge||document.hidden)
return $e();ge=!0;let Se=Me();oe("GET",null,!J&&Se?"?desde="+Se:"").then(X=>{K(X,J),u&&Ye("")},X=>{u&&J&&!m.size&&Ye(navigator.onLine===!1?"Este equipo está sin internet.":X.suyo?X.message:"No se pudo abrir la conversac\
ión. Seguimos intentando.")}).then(()=>{ge=!1,$e()})}function $e(){if(clearTimeout(I),document.hidden)return;let J=u?6e3:j&&Date.now()-(w.escribio||0)<108e5?3e4:0;J&&(I=setTimeout(Le,J))}let Oe=J=>{let Se=new Date(J),X=Se.
toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return Se.toDateString()===new Date().toDateString()?X:Se.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+X},Ye=J=>{let Se=g(".af-c-mal");Se.hidden=
!J,Se.textContent=J||""},He=()=>{let J=g(".af-c-lista");return J.scrollHeight-J.scrollTop-J.clientHeight<60},Be=()=>{let J=g(".af-c-lista");J.scrollTop=J.scrollHeight};function Ge(){let J=He(),Se=g(".af-c-mens"),X=[...m.
values()].sort((ke,r)=>ke.id-r.id),se=JSON.stringify([X.map(ke=>ke.id),W,[...C],ae]);if(g(".af-c-fuera").hidden=!X.length,g(".af-c-pie").hidden=!O,Se.dataset.huella!==se){Se.dataset.huella=se,Se.textContent="";for(let ke of X){
let r=document.createElement("div"),x=document.createElement("p"),U=document.createElement("small");if(r.className="af-c-m "+(ke.mio?"mio":"suyo"),x.textContent=ke.texto,U.textContent=ke.mio?[ss[ke.tipo]||"",Oe(ke.cuando),
C.has(ke.id)?"Atendido":ke.id<=W?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Oe(ke.cuando),r.append(x,U),Se.append(r),ae[ke.id]){let E=document.createElement("p");E.className="af-c-urge",/988/.test(ae[ke.
id])?E.innerHTML=Fi:E.textContent=ae[ke.id],Se.append(E)}}J&&Be()}}function ie(){let J=document.getElementById("af-escribe"),Se=u?0:ne();if(!J)return;J.classList.toggle("af-nuevo",!!Se);let X=J.querySelector("small"),se=Se?
"Te contestaron. Toca para leer":"Saluda o pide oración";X.textContent!==se&&(X.textContent=se)}function Ne(){let J=document.getElementById("af-envivo"),Se=a.classList.contains("af-envivo")&&J&&!J.hidden?[J.querySelector(
"b"),J.querySelector("span")].map(ke=>ke?ke.textContent.trim():"").filter(Boolean).join(" · "):"",X=Se?"En vivo: "+Se:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",se=document.getElementById("af-c-sub");se.
textContent!==X&&(se.textContent=X),b.classList.toggle("af-c-suena",e.sonando())}function Te(J){p=J,b.querySelectorAll("[data-tipo]").forEach(X=>X.setAttribute("aria-pressed",String(X.dataset.tipo===J)));let Se=Hi.find(X=>X[0]===
J);g("textarea").placeholder=Se?Se[2]:rs,g(".af-c-pie > .af-c-urge").hidden=J!=="oracion",g("select").value=T[J]||(J==="oracion"?"no":"nombre"),g(".af-c-preg").classList.toggle("on",J==="opinion"),He()&&requestAnimationFrame(
Be)}function H(){let J=w.sabe&&!L;g(".af-c-quien").hidden=!!J,g(".af-c-soy").hidden=!J,g(".af-c-soy span").textContent=[w.nombre,w.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",g(".af-c-soy button").textContent=
w.nombre?"Cambiar":"Poner mi nombre",g("[name=nombre]").value=w.nombre||"",g("[name=lugar]").value=w.lugar||""}function ce(){let J=g("textarea");J.style.height="auto",J.style.height=Math.min(J.scrollHeight,132)+"px";let Se=J.
value.length,X=g(".af-c-van");X.hidden=Se<re-100,X.textContent=Se>re?"Te pasaste por "+(Se-re)+" letras.":"Te quedan "+(re-Se)+" letras.",X.classList.toggle("mucho",Se>re)}function G(){let J=window.visualViewport;if(!J||
!u)return;let Se=D()&&window.innerHeight-J.height>130&&J.scale<1.1;b.classList.toggle("af-c-teclado",Se),b.style.setProperty("--abajo",Se?Math.max(0,window.innerHeight-J.height-J.offsetTop)+"px":"0px"),b.style.setProperty(
"--alto",Se?Math.round(J.height-6)+"px":""),Se&&Be()}function Ee(){let J=g("textarea"),Se=J.value.trim();if(de)return;if(!Se){Ye("Escribe algo primero."),J.focus();return}if(Se.length>re)return;if(!j){let ke=crypto.getRandomValues(
new Uint8Array(32));j=btoa(String.fromCharCode(...ke)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),s(eo,j)}let X=g("[name=nombre]").value.trim(),se=g("[name=lugar]").value.trim();de=!0,b.classList.add("af-c-m\
anda"),Ye(""),oe("POST",{texto:Se,tipo:p,nombre:X,lugar:se,lectura:g("select").value,web:g(".af-c-web").value}).then(ke=>{ke.mensaje&&(m.set(ke.mensaje.id,Object.assign({mio:!0,tipo:p,texto:Se,cuando:new Date().toISOString()},
ke.mensaje)),ke.ayuda&&(ae[ke.mensaje.id]=ke.ayuda)),J.value="",c({escribio:Date.now(),nombre:X,lugar:se,sabe:!0}),L=!1,H(),ce(),p==="opinion"&&Te("saludo"),Ge(),Be()},ke=>Ye(ke.suyo?ke.message:navigator.onLine===!1?"Est\
e equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{de=!1,b.classList.remove("af-c-manda"),$e()})}function De(J){let Se=g(".af-c-fuera");if(J===
"pide"){Se.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',Be();return}let X=()=>{Se.innerHTML='<button type="butt\
on" data-borra="pide">Borrar mi conversación</button>'};if(J==="no")return X();oe("DELETE").then(()=>{j="",s(eo,""),w={},s(ao,""),m=new Map,ae={},X(),H(),Ge(),ie(),e.aviso("Tu conversación se borró")},se=>{X(),Ye(se.suyo?
se.message:"No se pudo borrar. Prueba otra vez.")})}function Pe(){let J=document.createElement("div");J.innerHTML=ds,b=J.firstElementChild,document.body.append(b);let Se=document.createElement("div");Se.id="af-c-sombra",
Se.onclick=ra,b.before(Se),b.addEventListener("click",X=>{let se=X.target.closest("button");se&&(se.classList.contains("af-c-x")?ra():se.classList.contains("af-c-radio")?(e.tocar(),setTimeout(Ne,300)):se.dataset.tipo?(Te(
se.dataset.tipo),D()||g("textarea").focus()):se.dataset.borra?De(se.dataset.borra):se.parentNode.classList.contains("af-c-preg")?(Te("opinion"),g("textarea").focus()):se.parentNode.classList.contains("af-c-soy")&&(L=!0,H(),
g("[name=nombre]").focus()))}),g("form").addEventListener("submit",X=>{X.preventDefault(),Ee()}),g("textarea").addEventListener("input",()=>{ce(),Ye("")}),g("textarea").addEventListener("keydown",X=>{X.key==="Enter"&&!X.
shiftKey&&!X.isComposing&&!D()&&(X.preventDefault(),Ee())}),g("select").addEventListener("change",()=>{T[p]=g("select").value}),b.addEventListener("keydown",X=>{X.key==="Escape"&&(X.stopPropagation(),ra())}),window.visualViewport&&
["resize","scroll"].forEach(X=>window.visualViewport.addEventListener(X,G)),Te("saludo"),H()}function Ce(){if(u)return;b||Pe(),P=document.activeElement,u=!0;let J=document.getElementById("af-toast");J&&J.classList.remove(
"show"),b.hidden=!1,a.classList.add("af-chat-abierto"),Ne(),Ge(),Be(),ie(),G(),D()?b.querySelector(".af-c-x").focus({preventScroll:!0}):g("textarea").focus(),ia(),Le(!0)}function ra(){u&&(ia(),u=!1,b.hidden=!0,a.classList.
remove("af-chat-abierto"),ie(),$e(),P&&P.focus&&P.focus({preventScroll:!0}))}function ia(){let J=Me();J>(w.visto||0)&&c({visto:J})}function fa(){if(document.getElementById("af-escribe"))return;let J=document.querySelector(
".public-page .radio-control-play-button");if(!J)return;let Se=document.createElement("button");Se.id="af-escribe",Se.type="button",Se.innerHTML=ls+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i ar\
ia-hidden="true"></i>',Se.onclick=Ce,J.after(Se),ie()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(I);return}(u||j&&Date.now()-(w.escribio||0)<108e5)&&Le()}),setInterval(()=>{
u&&(Ne(),ia())},1e3),j&&Le(!0),{poner:fa,abrir:Ce,cerrar:ra,abierta:()=>u,ocupado:()=>u||!!(b&&g("textarea").value.trim())}}var to="af:oyente",fs="af:escribenos";var Gi="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",Qi=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,i=>Gi[i%Gi.length]).join("")};function ps(e,a){let i=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,y=/Android/.test(e);return{tipo:i||y&&!/Mobile/.test(e)?"tableta":y||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:i?"iPad":/iPhone|iPod/.test(e)?"iPhone":y?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function Wi(e){let a={},i=O=>{try{return localStorage.getItem(O)||a[O]||""}catch{return a[O]||""}},y=i(to),s="",j="",w=0,c=0,
b=0,u=0,p=!1,T=!navigator.webdriver&&!!window.fetch,m=0;/^[A-Za-z0-9_-]{32}$/.test(y)||(y="");let W=()=>{if(!y){y=Qi(32),a[to]=y;try{localStorage.setItem(to,y)}catch{}}return y},C=ps(navigator.userAgent,navigator.maxTouchPoints||
0),I="";try{I=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function ge(O,ae){b=Date.now();let L={aparato:W(),rato:j,s:Math.round(w),zona:I,tipo:C.tipo,sistema:C.sistema,en:e.en(),fin:!!O};s&&(L.pase=s);let P=!ae&&
!p?i(fs):"",g={"Content-Type":"text/plain"};P&&(g["X-Conversacion"]=P);let D=j;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!P,headers:g,body:JSON.stringify(L)}).then(oe=>{oe.ok?
(m++,P&&D===j&&(p=!0)):(oe.status===404||oe.status===403)&&(T=!1)},()=>{})}catch{}}function de(O){j&&b&&ge(!0,O),j="",w=b=u=0,p=!1}function re(){if(!T)return;let O=Date.now();e.suena()?(j?w+=Math.min(6e4*1.5,O-c)/1e3:(j=
Qi(16),w=0),u=0,(b?O-b>=6e4:w>=4)&&ge()):j&&(u||(u=O),(!e.quiere()||O-u>9e4)&&de()),c=O}return setInterval(re,1e3),window.addEventListener("pagehide",()=>{T&&(re(),de(!0))}),{pase:O=>{let ae=typeof O=="string"&&O.length<=
200?O:"";ae&&ae!==s&&(s=ae,j&&b&&ge())},_:()=>({rato:j,s:w,mando:b,mandados:m,conto:p,sirve:T,pase:!!s,aparato:C,zona:I})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var v="";try{var t=location.ancestorOrigins;t&&t.length&&(v=t[0])}catch{}if(!v)try{v=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(v)?v:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(v){v.preventDefault(),window.__afInstallPrompt=
v;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),y=/[?&]afforce=1/.test(location.search),s=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);s&&document.documentElement.classList.add("af-account");var j="Vol\
vemos en un momento";s||(function(){var v=window.vueComponent;function t(d){return typeof d!="function"?d:function(S,A){try{A.locale="es_ES",A.localeShort="es",A.localeWithDashes="es-US";var N=A.componentProps&&A.componentProps.
player;N&&!N.offlineText&&(N.offlineText=j)}catch{}return d.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return v},set:function(d){v=t(d)}}),v&&(window.vueComponent=
v)}catch{}})();var w=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),c=w&&/[?&]original=1/.test(location.search),b=w&&!c,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),p=!s&&/^(embed|history|embed-requests)$/.test(u),T=!s&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(p?document.documentElement.classList.add("af-widget"):T?document.documentElement.classList.add("af-segunda"):!s&&!w&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(b){document.documentElement.classList.add("af-cabina");var m=function(){var v=document.
getElementById("webdj");return v&&(v.id="webdj-original",v.hidden=!0),!!v};if(!m()){var W=new MutationObserver(function(){m()&&W.disconnect()});W.observe(document.documentElement,{childList:!0,subtree:!0})}}var C=(function(){
try{return window.self!==window.top}catch{return!0}})();C&&document.documentElement.classList.add("af-embedded");var I=!C&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);I&&document.documentElement.classList.add("af-standalone");var ge=!1,de=null,re="";if(C){window.addEventListener("message",function(v){if(!(v.source!==window.parent||v.origin!==e.webOrigin)){var t=v.data;t&&t.af==="w\
eb"&&t.tipo==="hola"?ge=!0:t&&t.af==="web"&&t.tipo==="pase"&&(re=t.pase,de&&de.pase(re))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function O(v){if(!ge)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:v},e.webOrigin),!0}catch{return!1}}function ae(v){try{window.open(v,"_blank","noopener")}catch{}}(function(){var v=document.querySelector('meta[name="theme-color"]');v||(v=document.
createElement("meta"),v.name="theme-color",document.head.appendChild(v)),v.content=e.themeColor,s||(document.title=w?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var L=(function(){var v,
t,d,S,A=0,N=!1,le=0,F=0,V,ee,pe,ye,me,ue=[],Je=0,ta=.75,ua=.75,Sa=12,wa=new Float32Array(Sa*3),Ta=1e3/30,ya=!1,Ra="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Oa=["precision\
 highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Sa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,3\
11.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y)\
;}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTi\
me;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Sa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.\
0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+\
vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec\
3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec\
3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=\
sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function l(be,Ke){var Xe=t.createShader(be);return t.shaderSource(Xe,Ke),t.compileShader(Xe),t.getShaderParameter(Xe,t.COMPILE_STATUS)?Xe:(console.warn("[af13]",t.getShaderInfoLog(Xe)),null)}function z(){var be=l(t.VERTEX_SHADER,
Ra),Ke=l(t.FRAGMENT_SHADER,Oa);if(!be||!Ke||(d=t.createProgram(),t.attachShader(d,be),t.attachShader(d,Ke),t.linkProgram(d),!t.getProgramParameter(d,t.LINK_STATUS)))return!1;t.useProgram(d);var Xe=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,Xe),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var xe=t.getAttribLocation(d,"p");return t.enableVertexAttribArray(xe),t.vertexAttribPointer(xe,2,t.FLOAT,!1,0,0),V=t.
getUniformLocation(d,"uTime"),ee=t.getUniformLocation(d,"uTrail"),pe=t.getUniformLocation(d,"uAspect"),ye=t.getUniformLocation(d,"uBoost"),S=t.createTexture(),t.bindTexture(t.TEXTURE_2D,S),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,
t.RGBA,t.UNSIGNED_BYTE,ho()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(d,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function $(be){if(me=be,v=document.createElement("canvas"),v.
id="af-firetext-canvas",t=v.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!z())return t=null,!1;be.appendChild(v),te(),window.addEventListener("resize",te,{passive:!0}),v.addEventListener("webglco\
ntextlost",function(Xe){Xe.preventDefault(),ya=!0,Ve(),me.classList.remove("af-arde")}),v.addEventListener("webglcontextrestored",function(){ya=!1,z()&&(te(),a?Ue():document.hidden||Ie())});function Ke(Xe,xe){var na=me.getBoundingClientRect(),
oa=(Xe-na.left)/na.width,f=1-(xe-na.top)/na.height;oa<-.1||oa>1.1||f<-.1||f>1.1||(ue.unshift({x:oa,y:f,s:1}),ue.length>Sa&&(ue.length=Sa),Je=performance.now())}return window.addEventListener("pointermove",function(Xe){Ke(
Xe.clientX,Xe.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Xe){var xe=Xe.touches[0];xe&&Ke(xe.clientX,xe.clientY)},{passive:!0}),!0}function te(){if(v){var be=Math.min(window.devicePixelRatio||1,i?
3:2),Ke=v.clientWidth||700,Xe=v.clientHeight||350;v.width=Math.round(Ke*be),v.height=Math.round(Xe*be),t.viewport(0,0,v.width,v.height),pe&&(t.useProgram(d),t.uniform1f(pe,Ke/Xe))}}function Ae(be){if(N&&(y?A=setTimeout(function(){
Ae(performance.now())},50):A=requestAnimationFrame(Ae),!(!y&&be-F<Ta))){F=be,le||(le=be);var Ke=(be-le)/1e3;ta+=(ua-ta)*.06,be-Je>2200&&(ue.unshift({x:.5+.38*Math.sin(Ke*.5),y:.62+.18*Math.sin(Ke*.33+1.7),s:.6}),ue.length>
Sa&&(ue.length=Sa));for(var Xe=0;Xe<Sa;Xe++){var xe=ue[Xe];xe?(xe.s*=.945,wa[Xe*3]=xe.x,wa[Xe*3+1]=xe.y,wa[Xe*3+2]=xe.s):wa[Xe*3+2]=0}t.uniform1f(V,Ke),t.uniform1f(ye,ta),t.uniform3fv(ee,wa),t.drawArrays(t.TRIANGLE_STRIP,
0,4),me.classList.add("af-arde")}}function Ie(){N||!t||ya||(N=!0,F=0,y?A=setTimeout(function(){Ae(performance.now())},30):A=requestAnimationFrame(Ae))}function Ve(){y||(N=!1,A&&(cancelAnimationFrame(A),clearTimeout(A)),A=
0)}function Ue(){!t||ya||(t.uniform1f(V,6),t.uniform1f(ye,.9),wa[0]=.5,wa[1]=.6,wa[2]=.9,t.uniform3fv(ee,wa),t.drawArrays(t.TRIANGLE_STRIP,0,4),me.classList.add("af-arde"))}return{mount:function(be){be.setAttribute("role",
"img"),be.setAttribute("aria-label","Avivando el Fuego"),be.innerHTML=Mn("grande");var Ke=!1;try{Ke=$(be)}catch{}Ke&&(a?Ue():Ie())},play:function(){a||Ie()},pause:Ve,setIntensity:function(be){ua=.55+Math.max(0,Math.min(1,
be))*.75}}})(),P=(function(){var v=28,t=[],d,S=0,A=!1,N=0;function le(V){d=document.createElement("div"),d.id="af-viz";for(var ee=0;ee<v;ee++){var pe=document.createElement("span");pe.className="af-viz-bar",d.appendChild(
pe),t.push(pe)}V.appendChild(d)}function F(){if(A){var V=0;N+=.06;for(var ee=0;ee<v;ee++){var pe=.45+.4*Math.sin(N+ee*.5)*Math.sin(N*.7+ee);pe=.15+Math.abs(pe)*.85,t[ee].style.transform="scaleY("+pe.toFixed(3)+")",V+=pe}
L.setIntensity(V/v||0),y?S=setTimeout(F,90):S=requestAnimationFrame(F)}}return{mount:function(V){le(V)},play:function(){A||(A=!0,F())},pause:function(){y||(A=!1,S&&(cancelAnimationFrame(S),clearTimeout(S)),S=0)}}})();function g(v){
var t=document.createElement("div");return t.innerHTML=v.trim(),t.firstChild}var D='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="\
true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',oe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin\
="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Me='<svg viewBox="0 0 24 24" fill="none" stroke="c\
urrentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ne='<svg viewBox="0 0 24 24" fill="none" stroke="cu\
rrentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx=\
"18" cy="13.5" r="1"/></svg>',K='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 \
9.8 9.8z"/></svg>',Le='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hid\
den></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ne+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+D+
'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+oe+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Me+"<span>Instalar app</span></button></div></header>",$e='<div id="af-\
np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-n\
p-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Oe='<div id="af-inst" class="af-overlay"><d\
iv class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.<\
/p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pan\
e="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>\
.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantall\
a principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor\
 con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ye='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" a\
ria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</b\
utton><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id\
="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',He='<div id="af-toast" role="status" aria-live="polite"></div>',Be='<section id="af-games" role="dialog" aria-modal="true" aria-label="\
Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id=\
"af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+D+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-fra\
me"></div></section>',Ge=(function(){var v=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,d=15e3,S=2e4,A="/listen/"+e.shortcode+"/",N="/hls/"+e.shortcode+"/",le={normal:[["mp3",A+"radio.mp3"],["hls",N+"aac_hifi.m3u8"],["aac",A+"liger\
o.aac"]],ligero:[["aac",A+"ligero.aac"],["hls",N+"aac_lofi.m3u8"],["mp3",A+"radio.mp3"]]},F=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,V={},ee=0;(function(){try{var We=JSON.
parse(localStorage.getItem("af:senal")||"null");We&&We.ua===navigator.userAgent&&We.no.forEach(function(ea){V[ea]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(V.mp3=2)})();var pe=null,ye=!1,me="idle",ue=0,Je=0,ta=0,
ua=0,Sa=0,wa=0,Ta=0,ya=-1,Ra=0,Oa=z(),l=[];function z(){try{var We=localStorage.getItem("af:calidad");if(We==="normal"||We==="ligero")return We}catch{}var ea=navigator.connection;return ea&&(ea.saveData||/(^|-)(2g|3g)$/.
test(String(ea.effectiveType||"")))?"ligero":"normal"}function $(){for(var We=[],ea=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),da=0;da<ea.length;da++)ea[da]&&
We.indexOf(ea[da])<0&&We.push(ea[da]);return We}function te(){for(var We=le[Oa],ea=0;ea<We.length;ea++)if(!V[We[ea][0]])return We[ea];return V={},We[0]}function Ae(We){if(ye){V[te()[0]]=We;for(var ea=0,da=le[Oa];ea<da.length;ea++)
if(!V[da[ea][0]]){Xe();return}he()}}function Ie(){var We=$(),ea=te(),da=We[Je%We.length]+ea[1];return ea[0]==="hls"?da:da+"?af="+Date.now()}function Ve(We){me!==We&&(me=We,Ue())}function Ue(){for(var We=0;We<l.length;We++)
try{l[We](me)}catch{}}function be(){return v[Math.min(Math.max(ue,1)-1,v.length-1)]}function Ke(){return pe||(pe=new Audio,pe.preload="none",pe.setAttribute("playsinline",""),pe.addEventListener("playing",xe),pe.addEventListener(
"timeupdate",oa),pe.addEventListener("waiting",k),pe.addEventListener("stalled",k),pe.addEventListener("progress",function(){!ee&&pe.readyState===0&&(ee=setTimeout(function(){pe.readyState===0&&Ae(2)},F))}),pe.addEventListener(
"error",function(){pe.getAttribute("src")&&(ye&&te()[0]==="hls"?Ae(1):he())}),pe.addEventListener("ended",function(){he()}),pe.addEventListener("pause",Re),Ca(),pe)}function Xe(){if(clearTimeout(ta),clearTimeout(ua),clearTimeout(
ee),ta=ee=0,!!ye){if(Ke(),navigator.onLine===!1){Ve("offline");return}Ve(ue?"reconnecting":"connecting"),Ra=Date.now()+1500;try{pe.pause()}catch{}pe.src=Ie(),Ta=Date.now(),ya=-1;var We=null;try{We=pe.play()}catch{}We&&We.
catch&&We.catch(function(ea){if(ye){var da=ea&&ea.name;if(da!=="AbortError"){if(da==="NotAllowedError"){Ve("tap");return}he()}}}),ua=setTimeout(he,d),Q()}}function xe(){clearTimeout(ua),Ta=Date.now(),Ve("playing"),na(),clearTimeout(
Sa),ue&&(Sa=setTimeout(function(){ue=0,Ue()},S))}function na(){var We=[];for(var ea in V)V[ea]===2&&We.push(ea);try{We.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:We}))}catch{}}function oa(){
var We=pe.currentTime;We!==ya&&(ya=We,Ta=Date.now(),ye&&(me==="buffering"||me==="reconnecting"||me==="connecting")&&!pe.paused&&Ve("playing"))}var f=0;function k(){f||!ye||me!=="playing"||pe.readyState>2||(f=setTimeout(function(){
f=0,ye&&me==="playing"&&pe.readyState<3&&Ve("buffering")},450))}function Q(){clearInterval(wa),wa=setInterval(function(){if(!ye){clearInterval(wa),wa=0;return}(me==="playing"||me==="buffering")&&Date.now()-Ta>t&&he()},2e3)}
function he(){if(ye&&!(me==="reconnecting"&&ta)){clearTimeout(ua),clearTimeout(Sa),clearTimeout(ee);for(var We in V)V[We]===1&&delete V[We];if(ue++,Je++,navigator.onLine===!1){Ve("offline");return}Ve("reconnecting"),ta=setTimeout(
Xe,be())}}function Re(){!ye||Date.now()<Ra||me==="reconnecting"&&ta||(clearTimeout(ua),ue++,Ve("reconnecting"),ta=setTimeout(Xe,ue<=1?1500:be()))}function qe(){ye=!0,ue=0,Je=0,Ke(),Xe(),Ne.manejar(),Ne.actualizar()}function Ze(){
if(ye=!1,clearTimeout(ta),clearTimeout(ua),clearTimeout(Sa),clearTimeout(ee),clearInterval(wa),ta=ua=Sa=wa=0,pe){Ra=Date.now()+1500;try{pe.pause()}catch{}pe.removeAttribute("src");try{pe.load()}catch{}}Ve(pe?"paused":"id\
le")}function ma(){ye&&me!=="tap"?Ze():qe()}function ha(We){if(!(We!=="normal"&&We!=="ligero")){try{localStorage.setItem("af:calidad",We)}catch{}We!==Oa&&(Oa=We,Je=0,ye&&(ue=0,Xe()),Ue())}}function Ca(){if(pe){var We=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(We){var ea=Number(We.value)/(Number(We.max)||100);isFinite(ea)&&(pe.volume=Math.max(0,Math.min(1,ea)))}var da=document.querySelector(".radio-control-vo\
lume button");if(da){var Va=String(da.getAttribute("aria-label")||da.getAttribute("title")||"").toLowerCase();pe.muted=!!Va&&!/^(silenciar|mute)/.test(Va)}}}function Ia(We){var ea=We.closest&&We.closest(".dropdown");if(ea){
var da=ea.querySelector(".dropdown-toggle"),Va=ea.querySelector(".dropdown-menu");da&&(da.classList.remove("show"),da.setAttribute("aria-expanded","false")),Va&&Va.classList.remove("show")}}var Da={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ba(){var We=document.documentElement,ea=ye&&me!==
"tap";We.classList.toggle("af-sonando",ea),We.classList.toggle("af-ocupado",ea&&me!=="playing");var da=document.querySelector(".radio-control-play-button");if(da){var Va=ea?"Pausar la radio":"Escuchar la radio",mt=ea?me===
"playing"?"Detener":me==="offline"?"Sin internet":me==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";da.getAttribute("data-af")!==mt&&da.setAttribute("data-af",mt),da.getAttribute("aria-label")!==Va&&(da.setAttribute(
"aria-label",Va),da.setAttribute("title",Va))}var nt=document.getElementById("af-estado"),Nt=document.querySelector(".radio-controls");if(!nt&&Nt&&(nt=g('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Nt.
insertAdjacentElement("afterend",nt)),nt){var It=ye?me==="reconnecting"?ue>2?"Se cortó la señal · reconectando sola (intento "+ue+")…":"Se cortó la señal · volviendo a conectar…":Da[me]||"":"";nt.textContent!==
It&&(nt.textContent=It),nt.hidden=!It}var bt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(bt&&bt.firstChild&&bt.firstChild.nodeType===3){var yt=Oa==="ligero"?"Ahorra datos":"Calidad normal";
bt.firstChild.nodeValue!==yt&&(bt.firstChild.nodeValue=yt)}}function Ja(){document.addEventListener("click",function(ea){var da=ea.target;if(!(!da||!da.closest)){if(da.closest(".radio-control-play-button")){ea.preventDefault(),
ea.stopImmediatePropagation(),ma();return}var Va=da.closest(".radio-control-select-stream .dropdown-item");if(Va){ea.preventDefault(),ea.stopImmediatePropagation(),ha(/ahorra|ligero|64\s?kbps|\.aac/i.test(Va.textContent||
"")?"ligero":"normal"),Ia(Va),Ba();return}da.closest(".radio-control-volume button")&&setTimeout(Ca,0)}},!0),document.addEventListener("input",function(ea){ea.target&&ea.target.closest&&ea.target.closest(".radio-control-\
volume-slider")&&Ca()},!0),window.addEventListener("online",function(){ye&&me!=="playing"&&(ue=Math.max(ue,1),Xe())}),window.addEventListener("offline",function(){ye&&me!=="playing"&&(clearTimeout(ta),ta=0,Ve("offline"))});
function We(){document.hidden||!ye||(me==="reconnecting"||me==="offline"||pe&&pe.paused&&me!=="tap"||(me==="playing"||me==="buffering")&&Date.now()-Ta>t)&&(ue=Math.max(ue,1),Xe())}document.addEventListener("visibilitycha\
nge",We),window.addEventListener("pageshow",We),window.addEventListener("focus",We),l.push(function(){Ba(),Ne.actualizar()})}return{instalar:Ja,play:qe,pause:Ze,toggle:ma,pintar:Ba,ponerCalidad:ha,estado:function(){return me},
sonando:function(){return ye&&me!=="tap"},calidad:function(){return Oa},_audio:function(){return pe},_intento:function(){return ue},_forma:function(){return te()[0]}}})();function ie(v){return String(v||"").replace(/\|/g,
" ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ne=(function(){var v="mediaSession"in navigator?navigator.mediaSession:null,t="",d=null,S=0;function A(){if(!v)return;function V(ee,pe){try{v.setActionHandler(ee,pe)}catch{}}
V("play",function(){Ge.play()}),V("pause",function(){Ge.pause()}),V("stop",function(){Ge.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(ee){V(ee,null)})}function N(){var V=Pe();
return d&&(!V.title||d.at>Date.now()-3e4)&&(V={title:d.title||V.title,artist:d.artist||V.artist,art:d.art||V.art}),V}function le(){if(v){var V=N(),ee=ie(V.title)||e.station,pe=ie(V.artist)||(V.title?e.station:e.tagline),
ye=V.art||e.logo,me=ee+"|"+pe+"|"+ye,ue=v.metadata,Je=!!ue&&ue.title===ee&&ue.artist===pe&&!!ue.artwork&&ue.artwork.length===6;if((me!==t||!Je)&&typeof window.MediaMetadata=="function")try{v.metadata=new window.MediaMetadata(
{title:ee,artist:pe,album:e.station,artwork:[96,128,192,256,384,512].map(function(ta){return{src:ye,sizes:ta+"x"+ta}})}),t=me}catch{}try{v.playbackState=Ge.sonando()?"playing":Ge.estado()==="idle"?"none":"paused"}catch{}
clearTimeout(S),Ge.sonando()&&(S=setTimeout(F,2e4))}}function F(){!window.fetch||!Ge.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(V){return V.json()}).then(function(V){var ee=V&&V.now_playing&&
V.now_playing.song;ee&&(d={title:ee.title||ee.text||"",artist:ee.artist||"",art:ee.art||"",at:Date.now()})}).catch(function(){}).then(le)}return{manejar:A,actualizar:le,consultar:F}})();!s&&!w&&Ge.instalar(),window.__afRadio=
Ge;function Te(){var v=navigator.userAgent;return/iPhone|iPad|iPod/i.test(v)?"ios":/Android/i.test(v)?"android":"desktop"}var H='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',ce=(function(){var v=0;function t(V){var ee=String(V.title||V.name||"").
trim();return V.type==="streamer"?/@/.test(ee)||!ee?"Programa en vivo":ee:/^pr[eé]dicas programadas/i.test(ee)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(ee)?"Adoración y ministración":/^alabanza y coros/i.
test(ee)?"Alabanza y coros":ee}function d(V){return new Date(V).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function S(V){var ee=new Date(V),pe=new Date,ye=new Date(
Date.now()+864e5);return ee.toDateString()===pe.toDateString()?"Hoy":ee.toDateString()===ye.toDateString()?"Mañana":ee.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(me){return me.toUpperCase()})}function A(V){
var ee=[];return V.slice().sort(function(pe,ye){return pe.start_timestamp-ye.start_timestamp}).forEach(function(pe){var ye=pe.start_timestamp*1e3,me=Math.ceil(pe.end_timestamp/300)*3e5,ue=t(pe),Je=ee[ee.length-1];if(Je&&
Je.n===ue&&ye<=Je.f+6e4){Je.f=Math.max(Je.f,me);return}ee.push({n:ue,a:ye,f:me,vivo:pe.type==="streamer"})}),ee}function N(V){var ee=document.getElementById("af-prog-lista"),pe=Date.now(),ye="";ee&&(ee.textContent="",A(V).
filter(function(me){return me.f>pe}).forEach(function(me){var ue=me.a<=pe+6e4,Je=ue?"Ahora":S(me.a);if(Je!==ye){var ta=document.createElement("li");ta.className="af-dia",ta.textContent=Je,ee.appendChild(ta),ye=Je}var ua=document.
createElement("li"),Sa=document.createElement("b"),wa=document.createElement("span");if(ua.className="af-bloque"+(ue?" on":"")+(me.vivo?" vivo":""),Sa.textContent=me.n,wa.textContent=(ue?"Hasta las ":d(me.a)+" a ")+d(me.
f),ua.appendChild(Sa),ua.appendChild(wa),ue){var Ta=document.createElement("i");Ta.style.width=Math.min(100,Math.max(3,(pe-me.a)/(me.f-me.a)*100))+"%",ua.appendChild(Ta)}ee.appendChild(ua)}),ee.children.length||le("Músic\
a cristiana las 24 horas."))}function le(V){var ee=document.getElementById("af-prog-lista");if(ee){ee.textContent="";var pe=document.createElement("li");pe.className="af-dia",pe.textContent=V,ee.appendChild(pe)}}function F(){
ia("af-prog"),!(Date.now()-v<6e4)&&(v||le("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(V){return V.ok?V.json():Promise.reject()}).then(function(V){
v=Date.now(),N(V)}).catch(function(){v=0,le("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:F}})(),G='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button cl\
ass="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ee=null;function De(){if(!(s||c||document.
getElementById("af-hero"))){var v=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(p){ra(),setInterval(function(){Ge.pintar(),Ne.actualizar()},1500);return}if(b){Ui({CFG:e,letras:Mn(
"chico"),donde:v,limpiarTitulo:ie,movil:i});return}v.insertAdjacentElement("afterbegin",g(Le)),document.body.appendChild(g(G)),T&&document.getElementById("af-hero").appendChild(g('<a id="af-volver" href="/public/'+e.shortcode+
'">Volver a la radio</a>')),document.body.appendChild(g($e)),document.body.appendChild(g(Oe)),document.body.appendChild(g(Ye)),document.body.appendChild(g(He)),C||document.body.appendChild(g(Be)),L.mount(document.getElementById(
"af-firetext")),P.mount(document.getElementById("af-viz-mount")),a||P.play();var t=Te(),d=document.querySelector('.af-tab[data-tab="'+t+'"]'),S=document.querySelector('.af-pane[data-pane="'+t+'"]');if(d&&d.classList.add(
"active"),S&&S.classList.add("active"),Ee=$i({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:x,sonando:function(){return Ge.sonando()},tocar:function(){Ge.toggle()}}),de=Wi({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return Ge.sonando()},suena:function(){return Ge.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":ge?"web":"radio"}}),re&&de.pase(re),Se(),
ra(),je(),!C&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}X.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Ee.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}ce.abrir()}if(!C&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}I||ia("af-inst")}}}function Pe(){function v(S){var A=document.querySelector(S);return A?(A.innerText||"").trim():""}var t=document.
querySelector("img.album_art"),d=v(".now-playing-title");return d===j&&(d=""),{title:d,artist:v(".now-playing-artist"),art:t?t.src:""}}function Ce(){var v=Pe();document.getElementById("af-np-art").src=v.art||"",document.
getElementById("af-np-title").textContent=v.title||"—",document.getElementById("af-np-artist").textContent=v.artist||""}function ra(){Ne.manejar(),Ne.actualizar(),Ge.pintar()}function ia(v){var t=document.getElementById(
v);t&&(v==="af-np"&&(Ce(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Ce,1500)),t.classList.add("show"),document.body.style.overflow="hidden")}function fa(v){var t=document.getElementById(v);
t&&(t.classList.remove("show"),document.body.style.overflow="",v==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function J(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.
__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),ia("af-inst")}function Se(){document.addEventListener("click",function(v){var t=v.target.closest&&v.target.closest("a.album-art");if(t){v.preventDefault(),
ia("af-np");return}if(v.target.closest&&v.target.closest("#af-cta-install")){if(v.preventDefault(),C){ae(e.radioUrl+"#instalar");return}J();return}if(v.target.closest&&v.target.closest("#af-cta-share")){v.preventDefault(),
E();return}if(v.target.closest&&v.target.closest("#af-cta-games")){if(v.preventDefault(),O(e.webGames))return;if(C){ae(e.radioUrl+"#juegos");return}X.open();return}if(v.target.closest&&v.target.closest("#af-cta-ministry")&&
O(e.webMinistry)){v.preventDefault();return}if(v.target.closest&&v.target.closest("#af-games-x")){v.preventDefault(),X.close(!0);return}if(v.target.closest&&v.target.closest("#af-games-play")){v.preventDefault();var d=document.
querySelector(".radio-control-play-button");d&&d.click(),setTimeout(X.sync,250);return}if(v.target.closest&&v.target.closest("#af-prog-chip")){v.preventDefault(),ce.abrir();return}if(v.target.closest&&v.target.closest("#\
af-timer-chip")){v.preventDefault();var S=document.getElementById("af-timer-cancel");S&&(S.hidden=!aa.end),ia("af-timer");return}var A=v.target.closest&&v.target.closest(".af-opt");if(A){Z(parseInt(A.getAttribute("data-m\
in"),10));return}if(v.target.closest&&v.target.closest("#af-timer-cancel")){Y(!1);return}var N=v.target.getAttribute&&v.target.getAttribute("data-close");if(N){fa(N);return}if(v.target.classList&&v.target.classList.contains(
"af-overlay")){fa(v.target.id);return}var le=v.target.getAttribute&&v.target.getAttribute("data-tab");if(le){document.querySelectorAll(".af-tab").forEach(function(V){V.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(V){V.classList.remove("active")}),v.target.classList.add("active");var F=document.querySelector('.af-pane[data-pane="'+le+'"]');F&&F.classList.add("active")}}),document.addEventListener("keyd\
own",function(v){v.key==="Escape"&&(fa("af-np"),fa("af-inst"),fa("af-timer"))})}var X=(function(){var v=null,t=!1,d=0;function S(){if(v){var le=la(),F=document.getElementById("af-games-play");F&&(F.classList.toggle("on",
le),F.setAttribute("aria-label",le?"Pausar la radio":"Seguir la radio"));var V=Pe(),ee=document.getElementById("af-games-np");ee&&(ee.querySelector("span").textContent=le?"La radio sigue sonando":"La radio está en pausa",
ee.querySelector("b").textContent=V.title?V.title+(V.artist?" · "+V.artist:""):"")}}function A(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(v=v||document.getElementById("af-games"),
!(!v||t)){var le=document.getElementById("af-games-frame");if(!le.firstChild){var F=document.createElement("iframe");F.src=e.gamesUrl,F.title="Juegos del ministerio",F.setAttribute("allow","fullscreen; autoplay; gamepad;\
 screen-wake-lock; clipboard-write"),F.setAttribute("allowfullscreen",""),le.appendChild(F)}v.hidden=!1,t=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}S(),clearInterval(
d),d=setInterval(S,2e3)}}function N(le){if(!(!v||!t)&&(v.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(d),d=0,le))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){t&&N(!1)}),{open:A,close:N,sync:S}})(),se=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ke(){
for(var v=document.querySelectorAll(".radio-control-select-stream"),t=0;t<v.length;t++)for(var d=document.createTreeWalker(v[t],NodeFilter.SHOW_TEXT,null),S;S=d.nextNode();){var A=(S.nodeValue||"").trim();if(A){for(var N=0;N<
se.length;N++)if(se[N][0].test(A)){A!==se[N][1]&&(S.nodeValue=se[N][1]);break}}}}var r=0;function x(v){var t=document.getElementById("af-toast");t&&(t.textContent=v,t.classList.add("show"),clearTimeout(r),r=setTimeout(function(){
t.classList.remove("show")},3400))}function U(){var v=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){x("Enlace copiado: "+
v)},function(){x("Comparte: "+v)}):x("Comparte: "+v)}function E(){var v={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(v).catch(function(t){(!t||t.
name!=="AbortError")&&U()});return}U()}function we(){Ee&&Ee.poner();var v=document.querySelector(".public-page .card .card-body.buttons");if(v){document.getElementById("af-next")||(v.insertAdjacentElement("afterbegin",g(
'<p id="af-next" hidden><span>A continuación</span><b></b></p>')),_e="",ze()),document.getElementById("af-timer-chip")||(v.appendChild(g('<button id="af-timer-chip" type="button">'+K+"<span>Temporizador</span></button>")),
q()),document.getElementById("af-prog-chip")||v.appendChild(g('<button id="af-prog-chip" type="button">'+H+"<span>Programación</span></button>"));var t=v.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="H\
istorial"&&(t.textContent="Historial")}}var _e="";function ze(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(v){return v.json()}).then(function(v){ca.poner(v);var t=v&&
!(v.live&&v.live.is_live)&&v.playing_next&&v.playing_next.song,d=document.getElementById("af-next");if(d){var S=t?t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";S&&S!==_e&&(d.querySelector("b").textContent=S,
_e=S),d.hidden=!S}}).catch(function(){})}var ca=(function(){var v="";function t(d){var S=d&&d.live&&d.live.is_live,A=S&&d.now_playing&&d.now_playing.song||{},N=S&&!/@/.test(d.live.streamer_name||"")?ie(d.live.streamer_name):
"",le=S?ie(A.title):"",F=S?ie(A.artist):"";(/^en vivo\b/i.test(le)||le===e.station)&&(le="");var V=S?"v|"+N+"|"+le+"|"+F:"";if(V!==v){v=V,document.documentElement.classList.toggle("af-envivo",!!S);var ee=document.querySelector(
"#af-live b"),pe=document.getElementById("af-envivo"),ye=document.querySelector(".af-np-live b");if(ee&&(ee.textContent=S?"EN VIVO AHORA":"AL AIRE · 24/7"),ye&&(ye.textContent=S?"EN VIVO AHORA":"AL AIRE"),pe&&(pe.textContent=
"",pe.hidden=!S,S)){var me=document.createElement("b");me.textContent=le||"Estamos en vivo",pe.appendChild(me);var ue=F||N;if(ue){var Je=document.createElement("span");Je.textContent="con "+ue,pe.appendChild(Je)}}document.
title=S?"● En vivo: "+(le||N||F||e.station):e.title}}return{poner:t}})();(function(){if(s||w||!window.fetch)return;var v=Date.now(),t=!1;function d(){return!Ge.sonando()&&!(Ee&&Ee.ocupado())&&!document.querySelector(".\
af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function S(){t&&d()&&!document.hidden&&(t=!1,location.reload())}function A(N){if(!document.hidden){if(t){S();return}Date.now()-v<N||(v=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(le){return le.ok?le.text():""}).then(function(le){var F=/__afVersion\s*=\s*["']([^"']+)["']/.exec(le);F&&F[1]!==window.__afVersion&&(t=!0,S())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){A(20*6e4)}),window.addEventListener("pageshow",function(N){A(N.persisted?6e4:20*6e4)}),window.__afMirarVersion=A})();var aa={end:0,iv:0};function la(){
return Ge.sonando()}function o(){for(var v=document.querySelectorAll("audio"),t=0;t<v.length;t++){var d=v[t];if(d.getAttribute("src")){var S=!d.paused;try{d.pause()}catch{}d.removeAttribute("src");try{d.load()}catch{}S&&
!Ge.sonando()&&Ge.play()}}}function B(){Ge.sonando()&&Ge.pause()}function fe(v){return(v<10?"0":"")+v}function h(v){return v<60?v+" min":Math.floor(v/60)+" h"+(v%60?" "+v%60:"")}function q(){var v=document.getElementById(
"af-timer-chip");if(v){var t=v.querySelector("span"),d=aa.end-Date.now();if(!aa.end||d<=0){t.textContent="Temporizador",v.classList.remove("on"),v.setAttribute("aria-label","Temporizador para apagar la radio");return}var S=Math.
floor(d/6e4),A=Math.floor(d%6e4/1e3);t.textContent="Se apaga en "+S+":"+fe(A),v.classList.add("on"),v.setAttribute("aria-label","La radio se apaga en "+(S+1)+" minutos. Toca para cambiarlo")}}function R(){if(aa.end&&Date.
now()>=aa.end){Y(!0),B(),x("La radio se apagó. ¡Que descanses!");return}q()}function Z(v){v&&(aa.end=Date.now()+v*6e4,clearInterval(aa.iv),aa.iv=setInterval(R,1e3),q(),fa("af-timer"),x("La radio se apagará en "+h(v)+"\
."))}function Y(v){aa.end=0,clearInterval(aa.iv),aa.iv=0,q(),v||(fa("af-timer"),x("Temporizador quitado."))}function je(){ke(),we();var v=!1,t=new MutationObserver(function(){v||(v=!0,setTimeout(function(){v=!1,ke(),we(),
o(),Ge.pintar(),Ne.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(ze,3e4),window.addEventListener("pageshow",R),window.addEventListener(
"focus",R)}document.addEventListener("visibilitychange",function(){s||w||(document.hidden?(L.pause(),P.pause()):(L.play(),a||P.play(),ze(),R()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",De):De()})();})();