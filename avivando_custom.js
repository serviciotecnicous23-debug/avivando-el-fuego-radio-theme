/* AVIVANDO EL FUEGO · Radio · v36 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var To=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Mo(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of To)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function zn(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+To.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var kt="Programado desde la Cabina",xn=kt+" (sin terminar)",Gt="10_Programas",yr={programa:Gt+"/Grabados",jingle:Gt+"/Jingles"},sn=1572864,ot=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],Co=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],wr=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],ko=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,jo=e=>`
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
  </div></div>`,pt=e=>String(e).padStart(2,"0"),Ga=e=>Array.isArray(e)?e:e&&e.rows||[],Pn=e=>new Promise(a=>setTimeout(a,e)),Wt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Ot=(e,a)=>(e%12||12)+":"+pt(a)+(e<12?" a. m.":" p. m."),Rt=e=>Ot(Math.floor(e/100),e%100),mt=e=>Math.floor(e/100)*60+e%100,dn=e=>Math.floor(e/60)*100+e%60,Mt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Dt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+pt(e%60)),Wa=e=>e.replace(/\.?$/,"."),Ja=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var Er=(e,a,o)=>e+"-"+pt(a)+"-"+pt(o),_t=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},lt=(e,a)=>{let o=_t(e);return o.setUTCDate(o.getUTCDate()+a),Er(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},Ct=e=>(_t(e).getUTCDay()+6)%7+1,ln=(e,a)=>e===a?"hoy":e===lt(a,1)?"mañana":"el "+ot[Ct(e)-1]+" "+cn(e,a),cn=(e,a)=>{let[o,w,s]=e.split("-").map(Number);return s+" de "+Co[w-1]+(a&&Math.abs(_t(a)-_t(e))>26e9?
" de "+o:"")};function Ba(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return Ba("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var un=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function _n(e){let a=un.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+Co[Number(a[2])-1]+", "+Ot(Number(a[4]),Number(a[5])):""}function qo(e,a){let o=mt(e.start_time),w=a.m<o?a.d:lt(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let s=0;s<
8;s++,w=lt(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Ct(w)))return{d:w,m:o}}return null}var Xa=e=>!!e.start_date&&e.start_date===e.end_date;function xt(e,a){let o=Rt(
e.start_time),w=(e.days||[]).map(Number).sort();if(Xa(e)){let s=ln(e.start_date,a).replace(/^el /,"");return s.charAt(0).toUpperCase()+s.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Ja(w.map(s=>ot[s-1])))+", "+o}var yt=e=>Math.round(_t(e)/864e5),Lo=e=>new Date(e*864e5).toISOString().slice(0,10),fn=e=>(e+3)%7+1,Qt=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],wt=(e,a)=>(!e.
start_date||a>=yt(e.start_date))&&(!e.end_date||a<=yt(e.end_date))&&Qt(e).includes(fn(a));function Pt(e,a,o,w,s){let C=mt(e.start_time),E=mt(o.start_time),l=Math.max(1,a/60-2),b=Math.max(1,w/60-2),u=yt(s.d),c=new Set;for(let S=u-
1;S<u+400;S++)if(wt(e,S))for(let p=-1;p<2;p++){let $=p*1440+E-C;($>=0?$<l:-$<b)&&wt(o,S+p)&&((S-u)*1440+C>s.m||(S+p-u)*1440+E>s.m)&&c.add(S)}return[...c]}function Dn(e,a,o,w){if(!a.length)return[e];if(Xa(e))return[];if(!Xa(
o)){let C=a.map(fn),E=Qt(e).filter(l=>!C.includes(l));return E.length?[{...e,days:E}]:[]}let s=[e];for(let C of a){let E=s.pop(),l=Lo(C);if(s.push({...E,end_date:lt(l,-1)}),E.end_date&&E.end_date<=l)break;s.push({...E,id:void 0,
start_date:lt(l,1)})}return s=s.filter(C=>qo(C,w)),s.length&&(s[0].id=e.id),s}function zo(e){let{$:a,I:o,O:w,recordar:s}=e,C="/api/station/"+e.CFG.shortcode+"/",E=(t,d)=>{t.textContent!==d&&(t.textContent=d)},l=(t,d,A)=>{
let k=document.createElement(t);return d&&(k.className=d),A!=null&&(k.textContent=A),t==="button"&&(k.type="button"),k},b="nada",u=[],c=[],S="",p="",$="",T=null,R=null,ye=0,te=40;async function ae(){let t=await fetch("/p\
rofile",{credentials:"same-origin"}),d=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!d)throw Object.assign(new Error("sesión"),{cerrada:!0});return $=d[1]}async function _(t,d={},A){let k={Accept:"applicat\
ion/json"},I=!!d.method,re=d.cuerpo;d.json&&(k["Content-Type"]="application/json",re=JSON.stringify(d.json)),I&&(k["X-API-CSRF"]=$||await ae());let Q=await fetch(C+t,{method:d.method||"GET",headers:k,body:re,cache:"no-st\
ore"});if(Q.status===401||Q.status===403){if(I&&!A)return $="",_(t,d,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!Q.ok){let F=await Q.json().catch(()=>null);throw Object.assign(new Error(F&&(F.formatted_message||
F.message)||String(Q.status)),{estado:Q.status})}return d.crudo?Q:Q.status===204?null:Q.json().catch(()=>null)}async function Z(t,d,A,k){let I=Math.max(1,Math.ceil(t.size/sn)),re="cabina-"+Date.now().toString(36)+"-"+t.size,
Q=1,F=0,X=0;for(;Q<=I;){let pe=t.slice((Q-1)*sn,Math.min(t.size,Q*sn)),Ae=new FormData,de={currentDirectory:d,flowChunkNumber:Q,flowChunkSize:sn,flowCurrentChunkSize:pe.size,flowTotalSize:t.size,flowTotalChunks:I,flowIdentifier:re,
flowFilename:A,flowRelativePath:A};Object.keys(de).forEach(ce=>Ae.append(ce,de[ce])),Ae.append("file_data",pe,A);try{let ce=await _("files/upload",{method:"POST",cuerpo:Ae,crudo:!0});if(Q===I){if(ce.status===204){if(++X>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});Q=1;continue}let Ze=await ce.json().catch(()=>null);if(!Ze||Ze.success===!1)throw Object.assign(new Error(Ze&&Ze.message||"la radio no lo aceptó"),{fijo:!0})}k(
Q++/I),F=0}catch(ce){if(ce.cerrada||ce.fijo||navigator.onLine!==!1&&++F>5)throw ce;if(navigator.onLine===!1){k((Q-1)/I,"Sin internet: sigo en cuanto vuelva…");let Ze=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Ze>9e5)throw ce;await Pn(1e3)}}else await Pn(1200*F)}}}let j=async(t,d)=>Ga(await _("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(A=>String(A.path).
split("/").pop()===d&&A.media&&A.media.id);async function O({blob:t,tipo:d,titulo:A,artista:k,creada:I,ext:re,segundos:Q,alir:F}){let X=new Date(I),pe=""+X.getFullYear()+pt(X.getMonth()+1)+pt(X.getDate())+"-"+pt(X.getHours())+
pt(X.getMinutes())+pt(X.getSeconds())+"_"+Wt(A)+"."+re,Ae=yr[d];await Z(t,Ae,pe,F),F(1,"Comprobando que llegó entera…");let de=null;for(let ce=0;ce<7&&!de;ce++)ce&&await Pn(900*ce),de=await j(Ae,pe).catch(Ze=>{if(Ze.cerrada)
throw Ze;return null});if(!de)throw new Error("no aparece en la radio");if(de.size&&Math.abs(de.size-t.size)>4096&&Math.abs((de.media.length||0)-Q)>3)throw new Error("llegó incompleta");return de.media.title!==A&&await _(
"file/"+de.media.id,{method:"PUT",json:k?{title:A,artist:k}:{title:A}}).catch(()=>{}),b="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(d==="jingle"?"el jingle":"la grabación")+" «"+A+"»",{t:A,s:Math.
round(Q)}),{id:de.media.id,t:A,s:Q,tipo:d,listas:[]}}let y=t=>t.description===kt,L=(t,d)=>!t.end_date||t.end_date>=d,se=()=>Ba(e.zona()).d,Te=t=>(w.emisiones||[]).find(d=>t>d.en-24e4&&t<Math.max(d.en+24e4,d.fin||0));function ne(t,d){
let A=[],k=new Map,I=Q=>!Q||!Q.title||un.test(Q.title),re=(Q,F)=>{let X=I(Q)&&F&&Te(F);return I(Q)?X&&X.t?X.t+(F-X.en>24e4?" (sigue)":""):"":Q.title};return Ga(d).forEach(Q=>{let F=Q.recording,X=Date.parse(Q.timestampStart),
pe=Q.timestampEnd?Date.parse(Q.timestampEnd):0,Ae=pe?(pe-X)/1e3:0;if(!F){(!pe||Date.now()-pe<6e5)&&A.push({k:"b"+Q.id,tipo:"vivo",t:pe?"Tu programa de hace un momento":"En vivo ahora",en:X,s:Ae,espera:pe?"La radio lo est\
á guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let de=C+"streamer/"+Q.streamer.id+"/broadcast/"+Q.id;k.set(F.path.split("/").pop(),A.push({k:"b"+Q.id,tipo:"vivo",en:X,s:Ae,b:Q.id,dj:Q.
streamer.id,peso:F.size,listas:[],t:re(null,X),toca:de+"/download",ruta:F.path})-1)}),Ga(t).forEach(Q=>{let F=String(Q.path||""),X=F.split("/");if(X[0].toLowerCase()!==Gt.toLowerCase())return;let pe=X[X.length-1],Ae=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.
exec(pe),de=/^jingles$/i.test(X[1])?"jingle":/^en_vivo$/i.test(X[1])?"vivo":"programa",ce=k.get(pe),Ze=ce==null?null:A[ce],ra=Ze||{k:"m"+Q.id,tipo:de,en:Ae?new Date(+Ae[1],Ae[2]-1,+Ae[3],+Ae[4],+Ae[5]).getTime():(Q.uploaded_at||
Q.mtime||0)*1e3};Ze||A.push(ra),Object.assign(ra,{id:Q.id,s:Q.length||ra.s||0,ruta:F,a:Q.artist||"",crudo:ra.tipo==="vivo"&&I(Q),t:re(Q,ra.en)||ra.t,toca:C+"file/"+Q.id+"/play",listas:(Q.playlists||[]).filter(fa=>!fa.folder).
map(fa=>fa.id),deCarpeta:(Q.playlists||[]).filter(fa=>fa.folder).map(fa=>fa.id)})}),A.forEach(Q=>{let F=Ba(e.zona(),new Date(Q.en));Q.dia=F.d,Q.min=F.m,Q.t||(Q.t=Q.tipo==="vivo"?"En vivo del "+cn(F.d,se()):"Grabación del\
 "+cn(F.d,se()),Q.sinNombre=!0)}),A.sort((Q,F)=>F.en-Q.en)}async function Y(){for(let t of u.slice()){let d=t.id&&t.crudo&&Te(t.en);if(!(!d||!d.t)){t.crudo=!1;try{await _("file/"+t.id,{method:"PUT",json:{title:t.t,artist:d.
h||e.CFG.station}}),d.ok=1,s()}catch{}}}}let qe=t=>c.filter(d=>d.is_enabled&&y(d)&&(t.listas||[]).includes(d.id)),Fe=()=>c.find(t=>t.is_enabled&&t.is_jingle&&/separador|jingle/i.test(t.name))||c.find(t=>t.is_enabled&&t.is_jingle);
async function Re(t){if(b==="cargando")return R;let d=b;return b="cargando",(!t||d!=="lista")&&W(),R=(async()=>{try{let[A,k,I]=await Promise.all([_("files?searchPhrase="+Gt),_("streamers/broadcasts?per_page=200"),_("play\
lists")]);c=Ga(I),u=ne(A,k),b="lista",Oe(),Y()}catch(A){b=t&&d==="lista"&&!A.cerrada?"lista":A.cerrada?"cerrada":"error"}W()})(),R}function ia(t){let d=Ba(e.zona()),A=[];return qe(t).forEach(k=>(k.schedule_items||[]).filter(
I=>L(I,d.d)).forEach(I=>{let re=xt(I,d.d),Q=!Xa(I)&&A.find(F=>F.l===k&&F.t===re);Q?Q.xs.push(I):A.push({l:k,t:re,xs:[I],no:""})})),A.forEach(k=>{let I=k.xs[0],re=[],Q=Math.max(...k.xs.map(F=>F.start_date?yt(F.start_date):
0));if(!Xa(I))for(let F=yt(d.d)+(d.m>=mt(I.start_time)?1:0);F<Q&&re.length<3;F++)Qt(I).includes(fn(F))&&!k.xs.some(X=>wt(X,F))&&re.push(ln(Lo(F),d.d));re.length&&(k.no=", menos "+Ja(re))}),A}function Oe(){if(De)return;let t=lt(
se(),-1);c.filter(d=>d.description===xn||y(d)&&(d.num_songs===0||Array.isArray(d.schedule_items)&&d.schedule_items.every(A=>A.end_date&&A.end_date<t))).forEach(d=>{c=c.filter(A=>A!==d),_("playlist/"+d.id,{method:"DELETE"}).
catch(()=>{})})}let De=0,Ie=(t,d)=>({name:t,description:xn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:[
"interrupt","single_track"],schedule_items:d}),oe=t=>t.map(({id:d,start_time:A,end_time:k,start_date:I,end_date:re,days:Q})=>({...d?{id:d}:{},start_time:A,end_time:k,start_date:I||null,end_date:re||null,days:(Q||[]).map(
Number),loop_once:!1}));async function Pe(t,d){De++;try{if(!t.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let Q=Te(t.en);await _("file/"+t.
id,{method:"PUT",json:{title:t.t,artist:t.a&&!un.test(t.a)?t.a:Q&&Q.h||e.CFG.station}}),t.sinNombre=t.crudo=!1}let A=qe(t)[0],k=Ba(e.zona());if(A){let Q=await _("playlist/"+A.id),F=(Q.schedule_items||[]).flatMap(X=>Dn(X,
Pt(X,t.s,d,t.s,k),d,k)).concat([d]);await _("playlist/"+A.id,{method:"PUT",json:{schedule_items:oe(F),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Se(A.id,F.length);return}let I=await _("playlists",
{method:"POST",json:Ie(t.t,oe([d]))}),re=I&&(I.id||I.data&&I.data.id);if(!re){let Q=Ga(await _("playlists")).filter(F=>F.description===xn&&F.name===t.t&&!Number(F.num_songs)).pop();re=Q&&Q.id}if(!re)throw new Error("La r\
adio no creó el horario.");try{await Se(re,1),await _("file/"+t.id,{method:"PUT",json:{playlists:t.listas.concat([re])}}),await _("playlist/"+re,{method:"PUT",json:{is_enabled:!0,description:kt}});let Q=await Se(re,1);if(!Q.
is_enabled||!Number(Q.num_songs))throw new Error("La radio no guardó el horario.")}catch(Q){throw await _("playlist/"+re,{method:"DELETE"}).catch(()=>{}),Q}}finally{De--}}async function Se(t,d){let A=await _("playlist/"+
t);if((A.schedule_items||[]).length<d)throw new Error("La radio no guardó la hora.");return A}async function la(t,d){De++;try{let A=await _("playlist/"+t.id),k=d(A.schedule_items||[]);k.length?await _("playlist/"+t.id,{
method:"PUT",json:{schedule_items:oe(k)}}):await _("playlist/"+t.id,{method:"DELETE"})}catch(A){if(A.estado!==404)throw A}finally{De--}}async function Xe(t,d){let A=Fe()||await _("playlists").then(I=>(c=Ga(I),Fe()));if(!A)
throw new Error("No encuentro la lista de separadores.");let k=(t.listas||[]).filter(I=>I!==A.id);d&&k.push(A.id),await _("file/"+t.id,{method:"PUT",json:{playlists:k}}),t.listas=k}let ie=null,Ve="semana",$e=[6],Ge=!1,P=null;
function we(t){ie=t;let d=Ba(e.zona());P=null,Ge=!1,Ve="semana",$e=[Ct(d.d)],a("ponle-f").min=d.d,a("ponle-f").value=lt(d.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-n\
n").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(_e),G(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function _e(){a("ponle").hidden||
(a("ponle").hidden=!0,ie=null,e.tapar(!1),e.atras.cerrar(_e))}function Qe(){let[t,d]=(a("ponle-h").value||"").split(":").map(Number),A=a("ponle-f").value;if(isNaN(t)||isNaN(d))return{falta:"Elige la hora."};if(Ve==="vez"&&
!A)return{falta:"Elige el día."};if(Ve==="semana"&&!$e.length)return{falta:"Elige al menos un día de la semana."};let k=Ba(e.zona()),I=t*60+d,re=Math.min(1435,Math.max(5,Math.ceil((ie.s/60+1)/5)*5)),Q={start_time:dn(I),
end_time:dn((I+re)%1440),start_date:null,end_date:null,days:Ve==="semana"?$e.slice().sort():[]};if(Ve==="vez"){if(A<k.d||A===k.d&&I<=k.m)return{falta:"Esa hora ya pasó. Elige otra."};Q.start_date=Q.end_date=A}else(k.m-I+
1440)%1440<=re&&(Q.start_date=k.m>=I?lt(k.d,1):k.d);return{x:Q}}function G(){if(!ie)return;let t=se(),d=a("ponle-ya"),A=ia(ie);E(a("ponle-n"),"«"+ie.t+"» · "+Mt(ie.s)),d.textContent="",d.hidden=!A.length,A.forEach(Ae=>{
let de=l("li"),ce=l("button","cb-redondo"),Ze=Ae.xs.map(ra=>ra.id);ce.innerHTML=o.quitar,ce.setAttribute("aria-label","Quitar "+Ae.t),ce.disabled=Ge,ce.onclick=()=>Ue(async()=>(await la(Ae.l,ra=>ra.filter(fa=>!Ze.includes(
fa.id))),e.hizo("quito","Quitó una hora de «"+ie.t+"»: "+Ae.t,{t:ie.t}),"Listo: ya no sale a esa hora.")),de.append(l("span","",Ae.t+Ae.no),ce),d.appendChild(de)}),a("ponle").querySelectorAll("[data-cada]").forEach(Ae=>Ae.
setAttribute("aria-pressed",String(Ae.dataset.cada===Ve))),a("ponle-fl").hidden=Ve!=="vez",a("ponle-d").hidden=Ve!=="semana",a("ponle-d").querySelectorAll("button").forEach(Ae=>Ae.setAttribute("aria-pressed",String($e.includes(
Number(Ae.dataset.d)))));let k=Qe(),I=a("ponle-dice"),re=a("ponle-si");if(re.disabled=Ge||!!k.falta,E(re,Ge?"Guardando…":P?k.x&&Xa(k.x)&&!Xa(P[0].y[0])?"Cambiar ese día":"Cambiarlo por este":A.length?"Agregar esta hor\
a":"Programar"),Ge)return;if(P){E(I,fe(k.x)),I.dataset.tono="ojo";return}if(I.dataset.tono=k.falta?"ojo":"",k.falta){E(I,k.falta);return}let Q=Ba(e.zona()),F=qo(k.x,Q),X=new Date().getTimezoneOffset()!==le()?", hora de l\
a radio":"",pe=Ve==="vez"?ln(k.x.start_date,Q.d):Ve==="dia"?"todos los días":k.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Ja(k.x.days.map(Ae=>ot[Ae-1]));E(I,Wa("Sale "+pe+" a las "+Rt(k.x.start_time)+X)+(Ve!==
"vez"&&F?" La próxima: "+ln(F.d,Q.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function be(t,d){let A=Ba(e.zona()),k=[];for(let I of c){if(!I.is_enabled||!y(I)||(t.listas||[]).includes(I.id))continue;
let re=(u.find(F=>(F.listas||[]).includes(I.id))||{}).s||Number(I.total_length)||3600,Q=(I.schedule_items||[]).filter(F=>L(F,A.d)&&Pt(F,re,d,t.s,A).length);Q.length&&k.push({l:I,s:re,y:Q})}return k}function fe(t){let d=Ba(
e.zona()),A=X=>X.replace(/^./,pe=>pe.toLowerCase()),k="«"+P[0].l.name+"»",{s:I,y:re}=P[0];if(P.length>1)return"A esa hora ya salen "+Ja(P.map(X=>"«"+X.l.name+"»"))+". Si lo cambias, "+(Xa(t)?"ese día sale este en su \
lugar.":"este ocupa su lugar.");if(Xa(re[0]))return k+" ya está para "+Wa(A(xt(re[0],d.d)))+" Si lo cambias, no sale.";if(Xa(t))return"A esa hora ya sale "+k+". Si lo cambias, ese día sale este y después "+k+" sigue c\
omo siempre.";let Q=[...new Set(re.flatMap(X=>Pt(X,I,t,ie.s,d).map(fn)))].sort(),F=P[0].l.schedule_items.some(X=>L(X,d.d)&&Dn(X,Pt(X,I,t,ie.s,d),t,d).length);return"A esa hora ya sale "+k+", "+Wa(A(xt(re[0],d.d)))+" Si l\
o cambias, "+(F?"ya no sale a esa hora"+(Q.length>6?"":" los "+Ja(Q.map(X=>ot[X-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function le(){let t=new Date,d=Ba(e.zona(),t),A=_t(d.d).getTime()+d.m*6e4;return Math.round(
(Math.floor(t/6e4)*6e4-A)/6e4)}async function Ue(t){Ge=!0,G();let d="",A=!1;try{d=await t()}catch(I){A=!0,I.cerrada?(ca(),d="Entra al panel de la radio y vuelve a intentar."):d=/^(La radio|No encuentro)/.test(I.message)?
I.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let k=ie&&ie.k;return await Re(!0),Ge=!1,P=null,k&&(ie=u.find(I=>I.k===k)||ie),G(),ie&&(E(a("ponle-dice"),d),a("ponle-dice").dataset.tono=
A?"mal":"bien"),!A}function r(){let t=Qe();if(t.falta||!ie)return;let d=ie,A=t.x,k=Ba(e.zona()),I=qe(d).flatMap(X=>X.schedule_items||[]).filter(X=>L(X,k.d)&&Pt(X,d.s,A,d.s,k).length),re=I.length>0&&(Xa(A)||Qt(A).every(X=>I.
some(pe=>!Xa(pe)&&Qt(pe).includes(X))));if(!P){let X=be(d,A);if(X.length){P=X,G();return}if(re){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let Q=P||[],F=a("ponle-nn").
value.trim();d.sinNombre&&F&&(d.t=F),Ue(async()=>{re||await Pe(d,A);for(let{l:X,s:pe}of Q)await la(X,Ae=>Ae.flatMap(de=>Dn(de,Pt(de,pe,A,d.s,k),A,k)));return e.hizo("programo","Programó «"+d.t+"»: "+xt(A,se()),{t:d.t}),
Wa("Listo. "+xt(A,se()))}).then(X=>{X&&(_e(),je(Wa("«"+d.t+"» quedó programado: "+xt(A,se()).replace(/^./,pe=>pe.toLowerCase()))))})}ot.forEach((t,d)=>{let A=l("button","",t.slice(0,2).replace(/^./,k=>k.toUpperCase()));
A.dataset.d=d+1,A.setAttribute("aria-label",t),A.onclick=()=>{$e=$e.includes(d+1)?$e.filter(k=>k!==d+1):$e.concat([d+1]),P=null,G()},a("ponle-d").appendChild(A)}),a("ponle").querySelectorAll("[data-cada]").forEach(t=>{t.
onclick=()=>{Ve=t.dataset.cada,P=null,G()}}),["ponle-f","ponle-h"].forEach(t=>{a(t).oninput=a(t).onchange=()=>{P=null,G()}}),a("ponle-no").onclick=_e,a("ponle-si").onclick=r,a("ponle").addEventListener("click",t=>{t.target.
id==="cb-ponle"&&_e()});let D=null;function U(){let t=D;if(t){D=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),W()}}function v(t){if(D&&D.k===t.k){D.a.paused?D.a.play().catch(()=>{}):
D.a.pause(),W();return}U();let d=e.motor(),A=new Audio,k=d.createGain();d.createMediaElementSource(A).connect(k),k.connect(e.casa()),A.src=t.toca;let I=D={k:t.k,a:A,g:k,t:0,s:t.s};A.onended=U,A.onplay=A.onpause=()=>{D===
I&&W()},A.onerror=()=>{D===I&&(U(),_("playlists").then(()=>je("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),re=>{re.cerrada&&(b="cerrada",W())}))},I.t=setInterval(he,250),A.play().catch(()=>{}),W()}let ue=!1,he=()=>{
if(!D)return;let t=a("mis-l").querySelector(".cb-mi-oye");if(!t)return;let d=isFinite(D.a.duration)&&D.a.duration?D.a.duration:D.s||1;ue||(t.querySelector("input").value=Math.round(D.a.currentTime/d*1e3)),E(t.querySelector(
"small"),Dt(D.a.currentTime)+" de "+Dt(d))};function je(t,d){T={t,mal:d},clearTimeout(ye),ye=setTimeout(()=>{T=null,W()},9e3),W(),a("mis").hidden&&e.contarle(t,!d)}function ca(){e.hoja("Entra al panel de la radio","<p>Tu\
 sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noo\
pener"),e.cerrarHoja()},"fuerte"]])}function sa(t){t&&(p=t,S=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(da),a("mis-x").focus({preventScroll:!0})),te=40,e.grabadora().refrescar(),Re(b==="lista"&&!t),
t&&b!=="lista"&&(a("mis-l").scrollTop=0)}function da(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(da))}let i=(t,d,A)=>{let k=l("button",A||"cb-suave",t);return k.onclick=d,k},V=t=>[t.sinNombre?"":
t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":"Grabado",(t.dia===se()?"hoy, ":t.sinNombre?ot[Ct(t.dia)-1]+", ":ot[Ct(t.dia)-1]+" "+cn(t.dia,se())+", ")+Ot(Math.floor(t.min/60),t.min%60),t.s?Mt(t.s):""].filter(Boolean).
join(" · ");function me(t){let d=l("li"),A=l("div","cb-mi"),k=D&&D.k===t.k,I=l("button","cb-mi-t");if(d.dataset.k=t.k,d.dataset.tipo=t.tipo,I.append(l("b","",t.t),l("small","",V(t))),t.espera)return d.classList.add("cb-\
espera"),I.append(l("small","",t.espera)),I.disabled=!0,A.append(I),d.append(A),d;let re=l("button","cb-redondo cb-oir"),Q=l("button","cb-redondo cb-mi-m"),F=p===t.k,X=()=>{p=F?"":t.k,W()};if(re.innerHTML=k&&!D.a.paused?
o.pausa:o.play,re.setAttribute("aria-label",(k&&!D.a.paused?"Pausar «":"Oír «")+t.t+"»"),re.onclick=()=>v(t),I.setAttribute("aria-expanded",String(F)),I.onclick=X,Q.innerHTML=o.puntos,Q.setAttribute("aria-label","Más\
 opciones de «"+t.t+"»"),Q.setAttribute("aria-expanded",String(F)),Q.onclick=X,A.append(re,I,Q),d.append(A),k){let Ae=l("div","cb-mi-oye"),de=l("input");de.type="range",de.min=0,de.max=1e3,de.value=0,de.setAttribute("a\
ria-label","Por dónde va"),de.oninput=()=>{ue=!0},de.onchange=()=>{ue=!1;let ce=D&&isFinite(D.a.duration)?D.a.duration:t.s;D&&(D.a.currentTime=de.value/1e3*ce)},Ae.append(de,l("small","","0:00")),d.append(Ae)}let pe=l("\
div","cb-mi-f");if(t.tipo==="jingle"){let Ae=Fe(),de=!!Ae&&(t.listas.includes(Ae.id)||(t.deCarpeta||[]).includes(Ae.id)),ce=i("Suena entre canciones",()=>z(ce,async()=>(await Xe(t,!de),e.hizo("lista","«"+t.t+"» "+(de?"\
ya no suena":"suena")+" entre canciones",{t:t.t}),de?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),Ze=e.mesa().tieneSep(t.id),ra=i("En mis separadores",()=>{if(Ze)e.mesa().quitarSep(
t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){je("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}W()});ce.setAttribute("aria-pressed",String(de)),ra.setAttribute(
"aria-pressed",String(Ze)),pe.append(ce,ra)}else{let Ae=ia(t),de=i("",()=>we(t));de.innerHTML=o.hora,de.append(l("span","",Ae.length?Ja(Ae.slice(0,2).map((ce,Ze)=>Ze?ce.t.toLowerCase():ce.t))+(Ae.length>2?" y más":""):"\
Programar")),de.setAttribute("aria-label",Ae.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),de.setAttribute("aria-pressed",String(!!Ae.length)),pe.append(de)}if(d.append(pe),F){let Ae=l("div","cb-mi-\
mas"),de=t.id?{id:t.id,t:t.t,a:t.a&&!un.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;de&&Ae.append(i("Cambiar el nombre",()=>B(t)),i("Poner en mi fila",()=>{e.mesa().meter(de),je("«"+t.t+"» está en tu fila de \
música.")}));let ce=l("a","cb-suave","Descargar");ce.href=t.toca,ce.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),Ae.append(ce,i("Borrar",()=>K(t))),d.append(Ae)}return d}function h(t){
let d=l("li","cb-local"),A=l("div","cb-mi"),k=l("button","cb-mi-t"),I=t.trabajo;if(k.append(l("b","",t.t),l("small","",I?I.t:"Solo en este equipo · "+Mt(t.s)+(t.cortada?" · se cerró la página mientras grababas":""))),
k.onclick=()=>e.grabadora().abrir(t.id),A.append(k,i(I&&!I.mal?"Ver":"Abrir",k.onclick,"cb-fuerte")),d.append(A),I&&!I.mal){let re=l("i","cb-progreso"),Q=l("b");Q.style.transform=`scaleX(${I.n||0})`,re.append(Q),d.append(
re)}return d}async function z(t,d){t.disabled=!0;try{let A=await d();await Re(!0),je(A)}catch(A){t.disabled=!1,A.cerrada?ca():je("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function B(t){e.hoja("Cambiar el n\
ombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let A=a("nuevo").
value.trim();A&&(e.cerrarHoja(),z({},async()=>{await _("file/"+t.id,{method:"PUT",json:{title:A}});for(let k of qe(t))await _("playlist/"+k.id,{method:"PUT",json:{name:A}});return e.mesa().renombrar(t.id,A),"Ahora se lla\
ma «"+A+"»."}))},"fuerte"]]);let d=a("nuevo");d.value=t.t,d.focus({preventScroll:!0}),d.select(),d.onkeydown=A=>{A.key==="Enter"&&a("hoja-b").lastChild.click()}}function K(t){let d=ia(t),A=l("p","","Se borra de la radi\
o y no se puede recuperar."+(d.length?Wa(" También deja de salir: "+Ja(d.map(k=>k.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",A.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),D&&D.k===t.k&&U(),z({},async()=>{for(let k of qe(
t))await _("playlist/"+k.id,{method:"DELETE"});return t.id&&await _("file/"+t.id,{method:"DELETE"}),t.b&&await _("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&e.mesa().olvidar(t.id),e.hizo("borro","Borró «"+
t.t+"» de la radio",{t:t.t}),p="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function W(){let t=e.grabadora()?e.grabadora().piezas():[],d=a("a-mis-t"),A=t.find(ce=>ce.trabajo&&!ce.trabajo.mal);if(E(
d,A?A.trabajo.t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=A?"sube":
String(!!t.length),a("mis").hidden)return;let k=a("mis-l"),I=a("mis-f"),re=a("mis-dice"),Q=k.scrollTop,F=b==="lista"||b==="cargando"&&u.length,X=document.activeElement&&k.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),re.textContent="",T){let ce=l("p","cb-aviso",T.t);ce.dataset.tono=T.mal?"mal":"bien",re.append(ce)}if(!F)
if(re.append(l("p","",b==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":b==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":
"Trayendo tus programas de la radio…")),b==="cerrada"){let ce=l("a","cb-fuerte","Entrar al panel");ce.href="/login",ce.target="_blank",ce.rel="noopener",re.append(ce,i("Ya entré",()=>Re()))}else b==="error"&&re.append(
i("Intentar otra vez",()=>Re()));let pe=ce=>ia(ce).length>0||ce.tipo==="jingle"&&Fe()&&(ce.listas||[]).includes(Fe().id),Ae=(ce,Ze)=>!Ze||(Ze==="hora"?pe(ce):ce.tipo===Ze),de=F?u.filter(ce=>Ae(ce,S)):[];if(I.textContent=
"",I.hidden=!F||!u.length,wr.forEach(([ce,Ze])=>{let ra=u.filter(wa=>Ae(wa,ce)).length;if(ce&&!ra&&S!==ce)return;let fa=i(Ze+" "+ra,()=>{S=ce,te=40,k.scrollTop=0,W()},"");fa.setAttribute("aria-pressed",String(S===ce)),I.
append(fa)}),k.textContent="",S||t.forEach(ce=>k.append(h(ce))),de.slice(0,te).forEach(ce=>k.append(me(ce))),de.length>te){let ce=l("li");ce.append(i("Ver más",()=>{te+=40,W()})),k.append(ce)}if(F&&!de.length&&!t.length&&
k.append(l("li","cb-vacio",S?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),E(a("mis-cuenta"),F?"Están en la radio, en la carpeta\
 «"+Gt+"»":""),k.scrollTop=Q,he(),X){let ce=[...k.children].find(ra=>ra.dataset.k===X[0]),Ze=ce&&[...ce.querySelectorAll("button")].find(ra=>ra.className===X[1]);Ze&&Ze.focus({preventScroll:!0})}}a("a-mis").onclick=a("\
para-mis").onclick=()=>sa(),a("mis-x").onclick=da,a("mis").addEventListener("click",t=>{t.target.id==="cb-mis"&&da()}),a("mis-graba").onclick=()=>{da(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.
hidden&&!a("mis").hidden&&b==="cerrada"&&Re()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&b==="lista"&&u.some(t=>t.espera)&&a("ponle").hidden&&!D&&Re(!0)},2e4),setTimeout(()=>{(w.emisiones||[]).some(t=>t.t&&!t.
ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&b==="nada"&&Re(!0)},8e3);function Me(t,d,A,k){let I="«"+d.titulo+"» quedó guardado en la radio."+(k||"");A?(sa("m"+t.id),Re().then(()=>je(I,!!k))):(e.contarle(I,!k),a(
"mis").hidden||Re(!0))}async function g(t){sa(),b!=="lista"&&(b==="cargando"?await R:await Re());let d=u.find(k=>k.id===t);if(!d)throw Object.assign(new Error("no"),{motivo:"no"});p=d.k,v(d);let A=[...a("mis-l").children].
find(k=>k.dataset.k===d.k);return A&&A.scrollIntoView({block:"center"}),!0}return{abrir:sa,cerrar:da,pide:_,enviar:Z,buscar:j,oirlo:g,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:O,entreCanciones:Xe,guardado:Me,
entrar:ca,pintar:W,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(da(),!0):(_e(),!0),_:()=>({estado:b,items:u.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.id||null,s:Math.round(t.s),horas:qe(t).length})),filtro:S,
oye:D?D.k:""})}}var xo='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function Po({$:e,O:a,movil:o,motor:w,piezas:s,avisar:C,pintar:E,anota:l}){let b=null,
u=null,c=null,S=1,p=!1,$=e("m-otra"),T=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),R=()=>{$.hidden=!T,$.setAttribute("aria-pressed",String(!!b)),$.textContent=
b?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function ye(){if(p)return;p=!0,w();let _=null;try{_=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"browser",width:32,
height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"e\
xclude"})}catch(L){/NotAllowed|Abort/.test(L.name)||C("El navegador no dejó pasar el sonido de otra página.")}finally{p=!1}if(!_)return;let Z=_.getAudioTracks()[0];if(!Z){_.getTracks().forEach(L=>L.stop()),C("Esa págin\
a se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}te();let{ctx:j,maestro:O,G:y}=s();b=_,c=y(0),S=1,u=j.createMediaStreamSource(new MediaStream([Z])),
u.connect(c),c.connect(O),c.gain.setTargetAtTime(1,j.currentTime,.08),_.getTracks().forEach(L=>L.addEventListener("ended",()=>{b===_&&(te(),C("Se quitó el sonido de la otra página."))})),l("otra",{}),R(),E()}function te(){
if(!b)return;let _=b,Z=u,j=c;b=u=c=null;try{j.gain.setTargetAtTime(0,j.context.currentTime,.03)}catch{}setTimeout(()=>{try{Z.disconnect(),j.disconnect()}catch{}_.getTracks().forEach(O=>O.stop())},160),R(),E()}function ae(_){
let Z=_&&a.baja!==!1?.18:1;!c||Z===S||(S=Z,c.gain.setTargetAtTime(Z,c.context.currentTime,Z<1?.09:.5))}return $.onclick=()=>b?te():ye(),R(),{nivelar:ae,quitar:te,suena:()=>!!b,_:()=>({f:b,nivel:S,g:c&&c.gain.value})}}var On=1.4,Do=3,Jt=12,jt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),_o=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
Rn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Sr=e=>e.charAt(0).toUpperCase()+e.slice(1),Ar=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Oo=e=>Sr(Ar.reduce((a,[o,w])=>a.replace(o,w),e)),Ro=e=>e+(e===1?" canción":" canciones"),Nn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Tr=e=>{let a=Nn.find(([o])=>o.test(e));
return a?a[1]:e},In='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',Bn='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',No=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,Io=e=>`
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
      </div>${xo}
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Bo=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Vo=e=>`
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
  </div></div>`;function Uo(e){let{$:a,I:o,CFG:w,O:s,recordar:C,motor:E,limpiarTitulo:l,movil:b}=e,u="/api/station/"+w.shortcode+"/",c=m=>m.f?m.u||(m.u=URL.createObjectURL(m.f)):u+"file/"+m.id+"/play",S=(m,q,J)=>{let ge=document.
createElement(m);return q&&(ge.className=q),J!=null&&(ge.textContent=J),m==="button"&&(ge.type="button"),ge},p=(m,q)=>{m.textContent!==q&&(m.textContent=q)},$=null,T,R,ye,te,ae,_,Z,j=null,O=!1,y=!1,L=1,se=0,Te=0,ne=(s.fila||
[]).slice(),Y=ne.length?0:-1,qe=(m,q)=>(m==null?q:m)/100,Fe=(m,q,J)=>{let ge=$.currentTime,xe=m.gain,ke=xe.value;xe.cancelScheduledValues(ge),xe.setValueAtTime(ke,ge),xe.linearRampToValueAtTime(q,ge+J)};function Re(m){$=
m.ctx,T=m.G(qe(s.volMus,60)),R=m.G(1),ye=m.G(qe(s.volSep,80)),T.connect(R),[R,ye].forEach(J=>{J.connect(m.maestro),J.connect(m.casa)});let q=(J,ge)=>{let xe=new Audio,ke=m.G(ge);xe.preload="auto",$.createMediaElementSource(
xe).connect(ke),ke.connect(J);try{xe.load()}catch{}return{a:xe,g:ke,m:null,src:"",t:0,espera:!1}};te=q(T,0),ae=q(T,0),_=q(ye,1),Z=q(m.casa,1),[te,ae].forEach(J=>{J.a.addEventListener("timeupdate",()=>{J===j&&!J.a.loop&&!J.
a.paused&&!O&&ia()&&J.a.duration>20&&J.a.duration-J.a.currentTime<On+.8&&De(Y+1)}),J.a.addEventListener("ended",()=>{J===j&&Xe()}),J.a.addEventListener("error",()=>{J===j&&J.src&&J.m&&ie(J)}),["playing","pause","waiting"].
forEach(ge=>J.a.addEventListener(ge,()=>{J===j&&(J.espera=ge==="waiting",da())}))}),_.a.addEventListener("ended",()=>{se=0,W()}),_.a.addEventListener("error",()=>{!se||!_.src||(se=0,W(),Ze())}),Z.a.addEventListener("ende\
d",()=>Le())}let ia=()=>s.sola!==!1&&!!ne[Y+1]&&!e.hablaLuego(),Oe=()=>!!(j&&j.m&&!j.a.paused&&!j.a.ended);function De(m){let q=ne[m];if(!q)return;E(),Le(),e.empieza();let J=j===te?ae:te,ge=j,xe=Oe();clearTimeout(J.t),O=
y=!1,ge&&(clearTimeout(ge.t),Fe(ge.g,0,xe?On:.04),ge.t=setTimeout(()=>{ge.a.pause(),ge.m=null,Pe()},xe?On*1e3+80:60)),j=J,Y=m,J.m=q,J.espera=!0;let ke=c(q);J.src!==ke||J.a.error?(J.src=ke,J.a.src=ke):J.a.currentTime>.2&&
(J.a.currentTime=0),J.a.loop=Ie(),Fe(J.g,1,xe?.5:.05);let ta=J.a.play();ta&&ta.catch(()=>{J===j&&da()}),i(),ge||setTimeout(Pe,1500)}let Ie=()=>!!s.repite&&!e.hablaLuego();function oe(){j&&(j.a.loop=Ie()),da()}function Pe(){
if(!$||!j)return;let m=j===te?ae:te,q=ne[Y+1];if(!q||!m.a.paused)return;let J=c(q);m.src!==J&&(m.src=J,m.a.src=J)}function Se(){if(Oe()&&!O){let m=j;clearTimeout(m.t),Fe(m.g,0,.12),m.t=setTimeout(()=>m.a.pause(),140);return}
if(j&&j.m&&j.m===ne[Y]&&!j.a.ended&&!j.a.error){E(),e.empieza(),clearTimeout(j.t),O=!1,Fe(j.g,1,.15);let m=j.a.play();m&&m.catch(()=>{}),da();return}De(Math.max(Y,0))}function la(){if(!Oe()||O)return;let m=j;O=!0,clearTimeout(
m.t),Fe(m.g,0,Do),m.t=setTimeout(()=>{m.a.pause(),m.m=null,O=!1,ne[Y+1]&&Y++,i(),e.sinMusica()},Do*1e3+60),da()}function Xe(){if(ia()){De(Y+1);return}j.m=null,ne[Y+1]?Y++:y=!0,i(),e.sinMusica()}function ie(m){let q=m.m;if(m.
m=null,m.src="",Ve="«"+q.t+"» no se pudo tocar.",$e=Date.now()+6e3,q.id&&Ze(),i(),e.hablaLuego()){e.sinMusica();return}s.sola!==!1&&ne[Y+1]&&d.e!=="cerrada"&&setTimeout(()=>{!Oe()&&ne[Y+1]&&De(Y+1)},900)}let Ve="",$e=0;
function Ge(){if(Le(),Oe()){clearTimeout(j.t),O=!1,Fe(j.g,0,.2);let m=j;m.t=setTimeout(()=>m.a.pause(),230)}se&&(se=0,_.a.pause(),W())}let P=!1,we=!1;function _e(m){if(we=m,!$)return;let q=Math.min(m&&s.baja!==!1?.18:1,se?
.3:1,P?.3:1);q!==L&&(R.gain.setTargetAtTime(q,$.currentTime,q<L?P?.03:.09:.5),L=q);let J=qe(s.volSep,80)*(m&&s.baja!==!1?.5:1);J!==Qe&&(ye.gain.setTargetAtTime(J,$.currentTime,.1),Qe=J)}let Qe=-1,G=m=>{P!==m&&(P=m,_e(we))};
function be(){if(!Oe()||O)return;let m=j;O=!0,clearTimeout(m.t),Fe(m.g,0,1.3),m.t=setTimeout(()=>{m.a.pause(),O=!1,da(),e.sinMusica()},1360),da()}function fe(){if(!Oe()||O)return!1;let m=j,q=m.a,J=performance.now(),ge=1500;
O=!0,clearTimeout(m.t);let xe=va=>{q.preservesPitch=q.webkitPreservesPitch=q.mozPreservesPitch=va};xe(!1);let ke=$.currentTime,ta=m.g.gain;ta.cancelScheduledValues(ke),ta.setValueAtTime(ta.value,ke),ta.setValueAtTime(1,ke+
ge/1e3-.35),ta.linearRampToValueAtTime(0,ke+ge/1e3);let ma=setInterval(()=>{let va=(performance.now()-J)/ge;if(va<1&&j===m&&O){try{q.playbackRate=Math.max(.07,Math.pow(1-va,1.25))}catch{}return}clearInterval(ma);try{q.playbackRate=
1}catch{}xe(!0),!(va<1)&&(q.pause(),m.m=null,O=!1,ne[Y+1]&&Y++,i(),e.sinMusica())},16);return da(),!0}function le(){let m=ne[Y];return Oe()&&!O?m:!m||y||m.id&&d.e==="cerrada"?null:(Se(),m)}let Ue=()=>{ne[Y+1]&&De(Y+1)},r=()=>{
s.fila=ne.filter(m=>m.id).slice(0,80).map(({id:m,t:q,a:J,s:ge,art:xe})=>({id:m,t:q,a:J,s:ge,art:xe})),C()};function D(m){ne.push(m),Y<0?Y=0:y&&!Oe()&&(Y=ne.length-1,y=!1),r(),Pe(),i()}function U(m){for(let q of m){if(q.type&&
!/^(audio|video)\//.test(q.type))continue;let J={f:q,t:l(q.name.replace(/\.[^.]+$/,""))||q.name,a:"De este equipo",s:0},ge=new Audio;ge.preload="metadata",ge.onloadedmetadata=()=>{isFinite(ge.duration)&&(J.s=ge.duration,
i()),ge.removeAttribute("src")},ge.src=c(J),D(J)}}function v(m){let q=ne[m];if(q){if(j&&j.m===q){let J=j;clearTimeout(J.t),O=!1,Fe(J.g,0,.3),J.m=null,J.t=setTimeout(()=>{J.a.pause(),Oe()||e.sinMusica()},320)}ne.splice(m,
1),q.u&&setTimeout(()=>URL.revokeObjectURL(q.u),800),(m<Y||Y>=ne.length)&&(Y=ne.length?Math.max(Y-1,0):-1),r(),i()}}function ue(m,q){if(q<0||q>=ne.length||q===m)return;let J=ne[Y],[ge]=ne.splice(m,1);ne.splice(q,0,ge),Y=
ne.indexOf(J),r(),Pe(),sa()}let he=m=>ue(m,m<Y?Y:Y+1),je=!1;function ca(m,q,J){if(m.button)return;m.preventDefault();let ge=m.currentTarget,xe=[...a("lista").children],ke=xe.length>1?Math.abs(xe[1].offsetTop-xe[0].offsetTop):
q.offsetHeight,ta=m.clientY,ma=J;je=!0;try{ge.setPointerCapture(m.pointerId)}catch{}q.classList.add("cb-lleva");let va=Va=>{let qa=Va.clientY-ta;q.style.transform=`translateY(${qa}px)`,ma=Math.max(0,Math.min(xe.length-1,
J+Math.round(qa/ke))),xe.forEach((Na,Fa)=>{Na!==q&&(Na.style.transform=Fa>J&&Fa<=ma?`translateY(${-ke}px)`:Fa<J&&Fa>=ma?`translateY(${ke}px)`:"")})},Ea=()=>{ge.removeEventListener("pointermove",va),je=!1,ma!==J?ue(J,ma):
sa()};ge.addEventListener("pointermove",va),ge.addEventListener("pointerup",Ea,{once:!0}),ge.addEventListener("pointercancel",Ea,{once:!0})}function sa(){if(je)return;let m=a("lista");m.textContent="",ne.forEach((J,ge)=>{
let xe=S("li",ge===Y?"on":ge<Y?"ya":""),ke=S("button","cb-mango"),ta=S("button","cb-cancion"),ma=S("button","cb-x"),va=S("span"),Ea=ge===Y?"Ahora":ge===Y+1?"Sigue":"";ke.innerHTML=o.mango,ke.setAttribute("aria-label","Mo\
ver «"+J.t+"»: arrastra, o usa las flechas"),ke.onpointerdown=qa=>ca(qa,xe,ge),ke.onkeydown=qa=>{let Na=qa.key==="ArrowUp"?-1:qa.key==="ArrowDown"?1:0;if(!Na)return;qa.preventDefault(),ue(ge,ge+Na);let Fa=m.children[Math.
max(0,Math.min(ne.length-1,ge+Na))];Fa&&Fa.firstChild.focus()};let Va=S("small","",[J.a,J.s?jt(J.s):""].filter(Boolean).join(" · "));if(Ea&&Va.prepend(S("em","",Ea)),va.append(S("b","",J.t),Va),ta.append(va),ta.setAttribute(
"aria-label","Tocar ya «"+J.t+"»"),ta.onclick=()=>De(ge),ma.innerHTML=o.quitar,ma.setAttribute("aria-label","Quitar «"+J.t+"» de la fila"),ma.onclick=()=>v(ge),xe.append(ke,ta),!Ea&&ne.length>2){let qa=S("button","cb\
-luego-b","Que siga");qa.setAttribute("aria-label","Que «"+J.t+"» sea la que sigue"),qa.onclick=()=>he(ge),xe.append(qa)}xe.append(ma),m.appendChild(xe)});let q=ne.reduce((J,ge)=>J+(ge.s||0),0);a("m-cabeza").hidden=!ne.
length,p(a("m-total"),Ro(ne.length)+(q?" · "+_o(q):""))}function da(){let m=ne[Y],q=Oe(),J=ne[Y+1];if(a("mini").hidden=!m||!(q||e.alAire()),a("plato").hidden=!m,a("m-vacia").hidden=!!m,!m)return;p(a("m-que"),m.t),p(a("m\
-quien"),Date.now()<$e?Ve:q&&j.espera?"Cargando…":O?"Bajando…":m.a||"De la radio");let ge=a("m-foto"),xe=m.art||"/static/img/generic_song.jpg";ge.dataset.de!==xe&&(ge.dataset.de=xe,ge.src=xe);let ke=a("m-play"),ta=q&&
!O;ke.dataset.va!==String(ta)&&(ke.dataset.va=String(ta),ke.firstChild.innerHTML=ta?o.pausa:o.play,p(ke.lastChild,ta?"Pausa":"Tocar")),a("m-sigue").disabled=!ne[Y+1],a("m-parar").disabled=!ta,a("m-repite").setAttribute("\
aria-pressed",String(!!s.repite));let ma=e.hablaLuego()?"Al terminar se abre tu micrófono":s.repite?"Se repite hasta que la pares":J?s.sola===!1?"Al terminar se detiene. Después: "+J.t:"Sigue: "+J.t:"No hay otra despué\
s";p(a("m-luego"),ma);let va=a("mini-play");va.dataset.va!==String(ta)&&(va.dataset.va=String(ta),va.innerHTML=ta?o.pausa:o.play,va.setAttribute("aria-label",ta?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!J,p(a("mini-que"),m.t),me=ma,z()}let i=()=>{sa(),da()},V=!1,me="",h=()=>Oe()&&isFinite(j.a.duration)?Math.max(0,j.a.duration-j.a.currentTime):0;function z(){let m=ne[Y];if(m){let q=j&&j.m===m?j.a:null,J=q&&isFinite(q.duration)&&
q.duration?q.duration:m.s||0,ge=q?q.currentTime:0,xe=a("m-avance");V||(xe.value=J?Math.round(ge/J*1e3):0,p(a("m-va"),jt(ge)),p(a("m-falta"),"-"+jt(J-ge))),xe.disabled=!q,p(a("mini-luego"),(Oe()?"Quedan "+jt(J-ge):"En pau\
sa")+" · "+me),a("m-falta").dataset.tono=Oe()&&!s.repite&&J-ge<20?"ojo":""}if(se){let q=a("pads").querySelector("[aria-pressed=true]"),J=_.a;q&&J.duration&&(q.querySelector("i").style.transform=`scaleX(${J.currentTime/J.
duration})`,p(q.querySelector("small"),"Quedan "+Math.ceil(J.duration-J.currentTime)+" s"))}}setInterval(z,250);let B=new Map,K=()=>(s.sep||[]).slice(0,Jt);function W(){let m=a("pads"),q=K();m.textContent="",q.forEach((J,ge)=>{
let xe=S("button","cb-pad");xe.dataset.k=J.k||"",xe.setAttribute("aria-pressed",String(se===J.id)),xe.append(S("i"),S("b","",J.t),S("small","",[J.a,J.s?Math.round(J.s)+" s":""].filter(Boolean).join(" · "))),ge<9&&!b&&xe.
append(S("kbd","",String(ge+1))),xe.onclick=()=>Me(J),m.appendChild(xe)}),a("s-volumen").hidden=!q.length,p(a("s-nota"),q.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":d.e==="cerrada"?"En\
tra al panel en este navegador para traer los separadores de la radio.":d.e==="lista"?"Elige los que quieras tener a mano.":d.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los sepa\
radores de la radio…")}function Me(m){if(E(),clearTimeout(_.t),se===m.id){se=0,Fe(_.g,0,.25),_.t=setTimeout(()=>_.a.pause(),270),W();return}e.anota("separador",{t:m.t}),se=m.id,_.g.gain.cancelScheduledValues(0),_.g.gain.
value=1,_.src=B.get(m.id)||c(m),_.a.src=_.src;let q=_.a.play();q&&q.catch(()=>{}),W(),setTimeout(t,400)}let g=!1;async function t(){if(!(g||d.e!=="lista")){g=!0;for(let m of K())if(!B.has(m.id))try{let q=await fetch(c(m));
q.ok&&B.set(m.id,URL.createObjectURL(await q.blob()))}catch{}g=!1}}let d={e:"nada",todas:[],grupos:[],p:null},A=async m=>{let q=await fetch(u+m,{headers:{Accept:"application/json"}});if(q.status===401||q.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!q.ok)throw new Error(String(q.status));return q.json()},k=m=>{let q=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(m||"");if(!q)return{t:l(m)||"Separador",a:"",k:""};let J=Rn(q[2]);return{
t:Oo(q[3]),a:Oo(q[1]),k:/fuego/.test(J)?"fuego":/adorac/.test(J)?"adoracion":/alabanza/.test(J)?"alabanza":""}};function I(){return d.e==="cargando"||d.e==="lista"?d.p:(d.e="cargando",Ee(),d.p=Promise.all([A("files"),A("\
playlists").catch(()=>[])]).then(([m,q])=>{let J=new Set(q.filter(ke=>ke.is_enabled&&ke.description!==kt).map(ke=>ke.id)),ge=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});d.todas=(Array.isArray(m)?m:m.rows||[]).
map(ke=>{let ta=[...new Set((ke.playlists||[]).filter(Na=>!J.size||J.has(Na.id)).map(Na=>Tr(Na.name)).concat(/^10_programas\//i.test(ke.path||"")?["Mis grabaciones"]:[]))],ma=/^10_programas\//i.test(ke.path||""),va=ma&&(_n(
ke.title)||ke.title),Ea=ta.includes("Separadores")?k(ke.title):null,Va=va||(Ea?Ea.t:l(ke.title))||String(ke.path||"").split("/").pop().replace(/\.[^.]+$/,""),qa=va?_n(ke.title)?"En vivo":ke.artist||"Tuyo":Ea?Ea.a:l(ke.artist)||
"";return{id:ke.id,t:Va,a:qa,s:ke.length||0,art:ke.art?String(ke.art).replace(/^https?:\/\/[^/]+/,""):"",g:ta,k:Ea?Ea.k:"",n:Ea?ke.artist||"":Va,q:Rn([Va,qa,ke.title,ke.artist,ke.album].concat(ta).join(" "))}}).sort((ke,ta)=>ge.
compare(ke.n,ta.n));let xe=new Map;d.todas.forEach(ke=>ke.g.forEach(ta=>xe.set(ta,(xe.get(ta)||0)+1))),d.grupos=Nn.map(ke=>ke[1]).filter(ke=>xe.has(ke)).concat([...xe.keys()].filter(ke=>!Nn.some(ta=>ta[1]===ke))).map(ke=>[
ke,xe.get(ke)]),d.e="lista",s.sep||(s.sep=d.todas.filter(ke=>ke.g.includes("Separadores")).slice(0,8).map(fa),C())}).catch(m=>{d.e=m.cerrada?"cerrada":"error"}).then(()=>{Ee(),W()}))}let re=m=>D({id:m.id,t:m.t,a:m.a,s:m.
s}),Q=m=>K().some(q=>q.id===m),F=()=>K().length<Jt,X=m=>{s.sep=K().filter(q=>q.id!==m),C(),W()};function pe(m){return!s.sep&&d.e!=="error"&&d.e!=="cerrada"?(Promise.resolve(I()).then(()=>{s.sep=s.sep||[],pe(m)}),!0):Q(m.
id)?!0:F()?(s.sep=K().concat([fa(m)]),C(),W(),t(),!0):!1}let Ae=()=>{d.e==="lista"&&(d.e="nada",I())};function de(m,q){[...ne,...K()].forEach(J=>{J.id===m&&(J.t=q)}),r(),i(),W(),Ae()}function ce(m){X(m);for(let q=ne.length-
1;q>=0;q--)ne[q].id===m&&v(q);Ae()}function Ze(){A("playlists").catch(m=>{m.cerrada&&(d.e="cerrada",W(),e.alAire()||f("fila"))})}let ra=()=>{(d.e==="cerrada"||d.e==="error")&&(d.e="nada",I())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&d.e==="cerrada"&&ra()});let fa=({id:m,t:q,a:J,s:ge,k:xe})=>({id:m,t:q,a:J,s:ge,k:xe}),wa=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},ya="fila",ja="",Pa="",Oa=80,Ra=null;function f(m){ya=m,ja=m==="sep"?"Separadores":"",Pa="",Oa=80,a("busca").value="",a("bib").hidden&&(Ra=wa()?document.activeElement:null),p(a("bib-t"),m==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}ra(),I(),Ee(),a(b?"bib-x":"busca").focus({preventScroll:!0})}let x=0;function H(m){if(!a(
"bib").hidden&&(Le(),a("bib").hidden=!0,e.tapar(!1),Ra?Ra.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!m))try{history.state&&history.state.afBib&&(x++,history.back())}catch{}}let ee=()=>x?
(x--,!0):a("bib").hidden?!1:(H(!0),!0),Ce=m=>ya==="sep"?K().some(q=>q.id===m.id):ne.some(q=>q.id===m.id);function ze(m,q){let J=Ce(q);m.classList.toggle("on",J);let ge=m.querySelector(".cb-signo");ge.innerHTML=J?o.bien:o.
mas,m.querySelector(".cb-cancion").setAttribute("aria-label",(ya==="sep"?J?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+q.t+"»")}function Ne(m){let q=S("li"),J=S("button","cb-redondo cb-oir"),ge=S("button","cb-cancion"),
xe=S("span");return q.dataset.id=m.id,J.innerHTML=Te===m.id?o.pausa:o.play,J.setAttribute("aria-label","Oír antes «"+m.t+"», solo tú"),J.onclick=()=>aa(m),xe.append(S("b","",m.t),S("small","",[m.a,jt(m.s)].filter(Boolean).
join(" · "))),ge.append(xe,S("i","cb-signo")),ge.onclick=()=>{if(ya==="fila")D({id:m.id,t:m.t,a:m.a,s:m.s,art:m.art});else if(Ce(m))s.sep=K().filter(ke=>ke.id!==m.id),C(),W();else if(K().length>=Jt){p(a("bib-cuenta"),`C\
aben ${Jt}: quita uno para poner otro.`);return}else s.sep=K().concat([fa(m)]),C(),W(),t();ze(q,m),Be()},q.append(J,ge),ze(q,m),q}function Be(){let m=ne.length,q=ne.reduce((J,ge)=>J+(ge.s||0),0);p(a("bib-cuenta"),d.e!=="\
lista"?"":ya==="sep"?K().length+" de "+Jt+" a mano":m?"En tu fila: "+Ro(m)+" · "+_o(q):"Toca una canción para agregarla")}function Ee(){if(a("bib").hidden)return;let m=a("canciones"),q=a("bib-dice"),J=a("grupos"),ge=d.
e==="lista";if(m.textContent="",q.textContent="",J.textContent="",a("busca").disabled=!ge,Be(),!ge){let ta=S("p","",d.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":d.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(q.appendChild(ta),d.e==="cerrada"){
let ma=S("a","cb-fuerte","Entrar al panel");ma.href="/login",ma.target="_blank",ma.rel="noopener",q.appendChild(ma)}if(d.e!=="cargando"){let ma=S("button","cb-suave",d.e==="cerrada"?"Ya entré":"Intentar otra vez");ma.onclick=
()=>{ra()},q.appendChild(ma)}return}[["",d.todas.length]].concat(d.grupos).forEach(([ta,ma])=>{let va=S("button","",(ta||"Todas")+" "+ma);va.setAttribute("aria-pressed",String(ta===ja)),va.onclick=()=>{ja=ta,Oa=80,Ee(),m.
scrollTop=0},J.appendChild(va)});let xe=Rn(Pa).split(/\s+/).filter(Boolean),ke=d.todas.filter(ta=>(!ja||ta.g.includes(ja))&&xe.every(ma=>ta.q.includes(ma)));ke.length||q.appendChild(S("p","",Pa?`No encuentro «${Pa}»${ja?
" en "+ja:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),ke.slice(0,Oa).forEach(ta=>m.appendChild(Ne(ta))),m.dataset.hay=String(ke.length>Oa)}a("canciones").addEventListener("scroll",m=>{let q=m.currentTarget;
if(q.dataset.hay==="true"&&q.scrollTop+q.clientHeight>q.scrollHeight-500){let J=q.scrollTop;Oa+=80,Ee(),q.scrollTop=J}},{passive:!0});function Ye(){a("canciones").querySelectorAll("li").forEach(m=>{let q=Number(m.dataset.
id)===Te;m.firstChild.innerHTML=q?o.pausa:o.play,m.firstChild.classList.toggle("on",q)})}function aa(m){if(E(),Te===m.id){Le();return}Te=m.id,Z.src=c(m),Z.a.src=Z.src;let q=Z.a.play();q&&q.catch(()=>{}),Ye(),p(a("bib-cue\
nta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+m.t+"». Esto no sale al aire.")}function Le(){Te&&(Te=0,Z.a.pause(),Ye(),Be())}a("m-vol").value=s.volMus==null?60:s.volMus,
a("s-vol").value=s.volSep==null?80:s.volSep,a("m-baja").checked=s.baja!==!1,a("m-sola").checked=s.sola!==!1,a("m-play").onclick=Se,a("m-sigue").onclick=()=>De(Y+1),a("m-parar").onclick=la,a("m-repite").onclick=()=>{s.repite=
!s.repite,C(),oe()},a("mini-play").onclick=Se,a("mini-otra").onclick=()=>De(Y+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=m=>{s.volMus=Number(m.target.value),C(),$&&T.gain.setTargetAtTime(s.volMus/100,
$.currentTime,.03)},a("s-vol").oninput=m=>{s.volSep=Number(m.target.value),C()},a("m-baja").onchange=m=>{s.baja=m.target.checked,C()},a("m-sola").onchange=m=>{s.sola=m.target.checked,C(),da()},a("m-avance").oninput=m=>{let q=j&&
j.a;if(!q||!isFinite(q.duration))return;V=!0;let J=Number(m.target.value)/1e3*q.duration;p(a("m-va"),jt(J)),p(a("m-falta"),"-"+jt(q.duration-J))},a("m-avance").onchange=m=>{let q=j&&j.a;V=!1,q&&isFinite(q.duration)&&(q.currentTime=
Math.min(Number(m.target.value)/1e3*q.duration,q.duration-1))},a("m-vaciar").onclick=()=>{let m=Oe()?j.m:null;for(let q=ne.length-1;q>=0;q--)ne[q]!==m&&v(q);m||(Y=-1,i())},a("m-radio").onclick=()=>f("fila"),a("s-elige").
onclick=()=>f("sep"),a("archivos").onchange=m=>{U(m.target.files),m.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>H(),a("bib").addEventListener("click",m=>{m.target.id==="cb-bib"&&H()});let na=0;a("busca").
oninput=m=>{clearTimeout(na);let q=m.target.value.trim();na=setTimeout(()=>{Pa=q,Oa=80,Ee(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=m=>{m.key==="Enter"&&m.target.blur()},a("m-foto").onerror=m=>{let q=m.target;
q.src.indexOf("generic_song")<0&&(q.src="/static/img/generic_song.jpg")};function Ke(m){if(!a("bib").hidden)return m.key==="Escape"?(H(),!0):!1;if(m.key===" "&&ne.length&&!wa())return m.preventDefault(),document.activeElement&&
document.activeElement.blur(),Se(),!0;let q=/^[1-9]$/.test(m.key)?K()[Number(m.key)-1]:null;return q?(Me(q),!0):!1}return i(),W(),setTimeout(I,700),{conectar:Re,nivelar:_e,agachar:G,hacerSitio:be,frenar:fe,seguirla:le,otra:Ue,
alternar:Se,callar:Ge,alDia:oe,queda:h,precargar:t,tecla:Ke,atras:ee,cerrar:H,abierta:()=>!a("bib").hidden,meter:re,ponerSep:pe,quitarSep:X,tieneSep:Q,hayHueco:F,refrescar:Ae,renombrar:de,olvidar:ce,cancion:()=>Oe()&&!O?
j.m:null,separador:()=>se,_:()=>({lista:ne.map(m=>m.t),i:Y,suena:Oe(),bib:d.e,todas:d.todas.length,va:j?j.a.currentTime:0,nivel:L,guardados:B.size,plato:j===te?"A":j===ae?"B":""})}}var $o="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Zt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Go=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Ho={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Mr=[["platillo","Platillo","",{}]],Fo=([e,a,o,w],s)=>Object.assign({id:e,
n:a,d:o,g:s},s==="fondos"?{fondo:!0}:{},w),pn=Object.keys(Ho).flatMap(e=>Ho[e].map(a=>Fo(a,e))).concat(Mr.map(e=>Fo(e,"")));var Un='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Cr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Vn=12,kr=30*1048576,Qo=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Un}Favoritos</button>${Zt.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Un}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Cr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Wo(e){let{$:a,O:o,recordar:w,motor:s,movil:C}=e,
E=window.AF_SONIDOS||$o,l=null,b,u,c,S,p,$=!1,T="",R=!1,ye=[],te=null,ae=0,_=new Map,Z=new Map,j=new Set,O=new Map,y=new Set,L=()=>o.favs||Go,se=new Map(pn.map(h=>[h.id,h])),Te=h=>se.get(h)||ye.find(z=>z.id===h),ne=(h,z,B)=>{
let K=l.currentTime,W=h.gain,Me=W.value;W.cancelScheduledValues(K),W.setValueAtTime(Me,K),W.linearRampToValueAtTime(z,K+B)},Y=h=>Math.pow(h/80,1.5),qe=()=>Y(o.volSon==null?80:o.volSon),Fe=()=>.55*Y(o.volFon==null?80:o.volFon);
function Re(h,z){l=h.ctx,b=h.G,p=z,u=b(qe()),c=b(Fe()),S=b(1),u.connect(p),c.connect(S),S.connect(p);let B=b(1);return u.connect(B),S.connect(B),B}let ia=h=>new Promise((z,B)=>{let K=l.decodeAudioData(h,z,B);K&&K.then&&K.
then(z,B)});async function Oe(h){if(h.mio)return h.blob.arrayBuffer();let z=E+(h.archivo||h.id)+".mp3",B=null;try{B=await caches.open("af-sonidos");let W=await B.match(z);if(W)return W.arrayBuffer()}catch{}let K=await fetch(
z,{credentials:"omit"});if(!K.ok)throw new Error(String(K.status));return B&&B.put(z,K.clone()).catch(()=>{}),K.arrayBuffer()}function De(h){if(_.has(h)){let K=_.get(h);return _.delete(h),_.set(h,K),Promise.resolve(K)}if(Z.
has(h))return Z.get(h);let z=Te(h),B=Oe(z).then(ia).then(K=>{Z.delete(h),y.delete(h),_.set(h,K);let W=C?26:70;if(z.fondo)for(let Me of _.keys())Me!==h&&Te(Me)&&Te(Me).fondo&&!O.has(Me)&&_.delete(Me);for(let Me of _.keys()){
if(_.size<=W)break;!O.has(Me)&&!L().includes(Me)&&_.delete(Me)}return K},K=>{throw Z.delete(h),K});return Z.set(h,B),B}let Ie=0;function oe(){if(!l||Ie)return;let h=L().concat(G().map(z=>z.id),C?[]:pn.map(z=>z.id)).find(
z=>{let B=Te(z);return B&&!B.fondo&&!_.has(z)&&!y.has(z)});h&&(Ie=1,De(h).catch(()=>{y.add(h)}).then(()=>{Ie=0,setTimeout(oe,30)}))}async function Pe(h){let z=Te(h);if(z){if(s(),O.has(h)){z.remate&&!O.get(h).cae?ie(h):Xe(
h);return}if(j.delete(h)){v(h);return}if(z.frena&&e.frenar&&!$&&e.frenar()){ue(h,1.5);return}if(!_.has(h)){j.add(h),y.delete(h),v(h);let B=Date.now();try{await De(h)}catch{let W=j.delete(h);y.add(h),v(h),W&&U("«"+z.n+"»\
 no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!j.delete(h))return;if(Date.now()-B>(z.fondo?9e3:2500)){v(h),U("«"+z.n+"» ya está listo. Tócalo otra vez.");return}}Se(z,_.get(h)),z.remate&&
De(z.remate).catch(()=>{})}}function Se(h,z){!$&&!h.fondo&&e.anota("sonido",{t:h.n,g:h.mio?"Los míos":(Zt.find(Me=>Me[0]===h.g)||[])[1]});let B=l.createBufferSource(),K=b(h.fondo?0:h.gana||1),W={n:B,g:K,s:h,t:0};if(B.buffer=
z,B.connect(K),K.connect(h.fondo?c:u),h.vuelta||h.fondo){let[Me,g]=h.vuelta||[0,z.duration];B.loop=!0,B.loopStart=Me,B.loopEnd=g}if(h.fondo){for(let[Me,g]of O)g.s.fondo&&Xe(Me,1.4);$||(e.calla(),o.ultFon=h.id,w()),ne(K,h.
gana||1,.9),B.start(0,h.vuelta?h.vuelta[0]:0)}else B.start(),B.loop||(W.t=setTimeout(()=>la(h.id,W),z.duration*1e3),W.cola=setTimeout(()=>{W.cae=!0,$e()},Math.max(150,(z.duration-Math.min(1.2,z.duration*.3))*1e3)));O.set(
h.id,W),W.desde=Date.now(),W.dura=B.loop?0:z.duration,$e(),v(h.id),e.pintar()}let la=(h,z)=>{if(O.get(h)===z){O.delete(h);try{z.g.disconnect()}catch{}$e(),v(h),e.pintar()}};function Xe(h,z){let B=O.get(h);if(!B)return;clearTimeout(
B.t),clearTimeout(B.cola);let K=z||(B.s.fondo?1.6:.16);ne(B.g,0,K),O.delete(h),setTimeout(()=>{try{B.n.stop(),B.g.disconnect()}catch{}},K*1e3+60),$e(),v(h),e.pintar()}function ie(h){let z=Te(h).remate;Xe(h,.12),De(z).then(
B=>Se(Object.assign({},Te(z),{id:h}),B)).catch(()=>{})}let Ve=h=>{j.clear();for(let z of[...O.keys()])Xe(z,h);le()},$e=()=>e.agachar(!$&&[...O.values()].some(h=>!h.s.fondo&&!h.cae));function Ge(h){if(!l)return;let z=(h?.42:
1)*([...O.values()].some(B=>!B.s.fondo&&!B.cae)?.5:1);z!==te&&(S.gain.setTargetAtTime(z,l.currentTime,te==null||z<te?.12:.6),te=z)}let P=()=>{for(let h of O.values())if(h.s.fondo)return h.s;return null},we=()=>Te(o.ultFon)&&
Te(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function _e(){if(!P()){let h=we(),z=await De(h);P()||Se(Te(h),z)}return P()}let Qe=h=>{let z=P();z&&Xe(z.id,h||1.6)};function G(){return T==="favoritos"?L().map(Te).filter(
Boolean):T==="mios"?ye:pn.filter(h=>h.g===T)}let be=h=>h.mio?"mio":(Zt.find(z=>z[0]===h.g)||[])[2],fe=h=>j.has(h.id)?"Cargando…":y.has(h.id)?"No se pudo bajar":O.has(h.id)&&h.remate&&!O.get(h.id).cae?"Toca: platillo":O.
has(h.id)&&h.fondo?"Sonando":h.d||"";function le(){let h=a("sonidos"),z=G(),B=L();h.textContent="",h.dataset.elige=String(R),z.forEach((W,Me)=>{let g=document.createElement("button"),t=(A,k)=>{let I=document.createElement(
A);return k&&(I.textContent=k),g.append(I),I};g.type="button",g.className="cb-pad",g.dataset.sonido=W.id,g.dataset.k=be(W),W.fondo&&(g.dataset.fondo=""),t("i"),t("b",W.n),t("small");let d=t("em");if(d.innerHTML=Un,d.hidden=
!B.includes(W.id)||T==="favoritos",T==="favoritos"&&!C&&Me<9&&!R&&t("kbd","⇧"+(Me+1)),g.onclick=()=>R?je(W.id):Pe(W.id),h.append(g),R&&W.mio){let A=document.createElement("div");A.className="cb-mio",A.innerHTML='<input\
 type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[k,I]=A.querySelectorAll("i\
nput");k.value=W.n,I.checked=!!W.fondo,k.onchange=()=>{W.n=k.value.trim()||W.n,sa(W)},I.onchange=()=>{Xe(W.id),W.fondo=I.checked,sa(W)},A.lastChild.onclick=()=>da(W),h.append(A)}v(W.id)});let K=T==="mios"&&!ye.length?"Aq\
uí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":T==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":R?"Toca lo\
s que quieras tener a mano. Hasta "+Vn+".":T==="favoritos"&&!z.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(r),D(K),a("son-elige").setAttribute("aria-pressed",String(R)),a("son-elige").lastChild.
textContent=R?"Listo":T==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.grupo===T)))}let Ue="",r=0,D=h=>{Ue=h;let z=a(
"son-nota");z.dataset.tono="",z.textContent=h,z.hidden=!h},U=(h,z)=>{let B=a("son-nota");B.hidden=!1,B.dataset.tono=z||"",B.textContent=h,clearTimeout(r),r=setTimeout(()=>D(Ue),6e3)};function v(h){let z=a("sonidos").querySelector(
'[data-sonido="'+h+'"]'),B=Te(h);if(!z||!B)return;let K=O.get(h),W=z.firstChild;if(z.setAttribute("aria-pressed",String(!!K)),z.toggleAttribute("data-espera",j.has(h)),z.toggleAttribute("data-sigue",!!K&&!K.dura),z.querySelector(
"small").textContent=fe(B),W.style.transition="none",W.style.transform="",K&&K.dura){let Me=(Date.now()-K.desde)/1e3;W.style.transform=`scaleX(${Math.min(1,Me/K.dura)})`,W.offsetWidth,W.style.transition="transform "+Math.
max(0,K.dura-Me)+"s linear",W.style.transform="scaleX(1)"}}let ue=(h,z)=>{let B=a("sonidos").querySelector('[data-sonido="'+h+'"]');B&&(B.setAttribute("aria-pressed","true"),setTimeout(()=>v(h),z*1e3))},he=h=>{T=h,o.grupoSon=
h,w(),le(),oe()};function je(h){let z=L().slice(),B=z.indexOf(h);if(B>=0)z.splice(B,1);else if(z.length>=Vn){U("Ya tienes "+Vn+". Quita uno para poner otro.","ojo");return}else z.push(h);o.favs=z,w();let K=a("sonidos").scrollTop;
le(),a("sonidos").scrollTop=K}let ca=(h,z)=>new Promise((B,K)=>{let W=indexedDB.open("af-cabina",1);W.onupgradeneeded=()=>W.result.createObjectStore("sonidos",{keyPath:"id"}),W.onerror=()=>K(W.error),W.onsuccess=()=>{let Me=W.
result,g=Me.transaction("sonidos",h),t=z(g.objectStore("sonidos"));g.oncomplete=()=>{Me.close(),B(t&&t.result)},g.onabort=g.onerror=()=>{Me.close(),K(g.error)}}}),sa=({id:h,n:z,d:B,fondo:K,gana:W,blob:Me,cuando:g})=>ca("\
readwrite",t=>t.put({id:h,n:z,d:B,fondo:K,gana:W,blob:Me,cuando:g,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function da(h){Xe(h.id),ye=ye.filter(z=>z!==h),_.delete(h.id),o.favs&&(o.favs=o.favs.
filter(z=>z!==h.id),w()),le(),await ca("readwrite",z=>z.delete(h.id)).catch(()=>{})}function i(h){let z=h.getChannelData(0),B=h.numberOfChannels>1?h.getChannelData(1):z,K=Math.round(h.sampleRate*.4),W=0,Me=0;for(let g=0;g<
z.length;g+=K>>1){let t=0,d=Math.min(z.length,g+K);for(let A=g;A<d;A++){let k=z[A],I=B[A];t+=k*k+I*I;let re=Math.max(Math.abs(k),Math.abs(I));re>Me&&(Me=re)}W=Math.max(W,t/(2*K))}return Math.min(6,.26/(Math.sqrt(W)+1e-6),
1.3/(Me+1e-6))}async function V(h){s();let z=0,B=null;for(let K of h){if(K.size>kr){U("«"+K.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Preparando «"+K.name+"»…");try{let W=await ia(await K.arrayBuffer()),
Me="mio-"+Date.now().toString(36)+z,g=(K.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);B={id:Me,n:g.charAt(0).toUpperCase()+g.slice(1),d:W.duration<60?Math.max(1,Math.
round(W.duration))+" s":Math.round(W.duration/60)+" min",fondo:W.duration>45,gana:i(W),blob:K,cuando:Date.now(),mio:!0},await sa(B),ye.push(B),_.set(Me,W),z++}catch{U("«"+K.name+"» no se pudo abrir: no parece un archivo\
 de sonido.","mal");return}}z&&(T="mios",o.grupoSon=T,w(),le(),me(),U(z===1?"«"+B.n+"» quedó en «Míos».":z+" sonidos quedaron en «Míos»."))}ca("readonly",h=>h.getAll()).then(h=>{ye=(h||[]).sort((z,B)=>z.cuando-B.
cuando),le()}).catch(()=>{});function me(){let h=a("son-g"),z=h.querySelector("[aria-pressed=true]");z&&h.scrollTo({left:z.offsetLeft-h.offsetLeft-(h.clientWidth-z.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(h=>{h.onclick=()=>{he(h.dataset.grupo),me()}}),a("son-elige").onclick=()=>{R=!R,le()},a("son-mas").querySelector("input").onchange=h=>{let z=[...h.target.files];h.target.value="",z.length&&V(z)},
a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=h=>{o.volSon=Number(h.target.value),w(),l&&u.gain.setTargetAtTime(qe(),l.currentTime,.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=h=>{
o.volFon=Number(h.target.value),w(),l&&c.gain.setTargetAtTime(Fe(),l.currentTime,.03)},T=["favoritos",...Zt.map(h=>h[0])].includes(o.grupoSon)?o.grupoSon:"favoritos",le(),{conectar:Re,preparar:oe,tocar:Pe,parar:Xe,pararTodo:Ve,
pararFondo:Qe,nivelar:Ge,fondo:P,acompana:_e,alistarFondo:()=>De(we()).catch(()=>{}),suenan:()=>O.size,largo:()=>[...O.values()].some(h=>!h.dura||h.dura>2.5),probar:h=>{$=h,Ve(.05)},favorito:h=>{let z=L()[h];z&&Pe(z)},_:()=>({
vivos:[...O.keys()],hechos:_.size,pide:[...j],fallo:[...y],grupo:T,favs:L(),mios:ye.map(h=>({id:h.id,n:h.n,gana:h.gana,fondo:h.fondo})),fondo:(P()||{}).id||"",volumen:u?u.gain.value:0,baja:S?S.gain.value:1})}}var Zo=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],jr=["Suave","Normal","Fuerte"],Yo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Qo(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Zo.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${jr.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,qr=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,Hn=new WeakMap;async function Jo(e){if(!Hn.has(e)){let a=URL.createObjectURL(new Blob([qr],{type:"text/javas\
cript"}));Hn.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await Hn.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Lr(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let s=0;s<2;s++){let C=w.getChannelData(s),E=0;for(let l=0;l<o;l++){let b=l/o,u=.5*Math.pow(1-b,1.5)+.05;E+=(Math.random()*2-1-E)*u,C[l]=E/Math.sqrt(u)*Math.pow(
10,-3*b)*Math.min(1,l/500)}}return w}function zr(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let s=0;s<a;s++)w[s]=(Math.random()*2-1)*.1;for(let s=0;s<46;s++){let C=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let l=0;l<120;l++)w[C+l]+=(Math.random()*2-1)*E*Math.exp(-l/16)}return o}var xr=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Pr(e,a,o,w){let s=T=>{let R=e.createGain();return R.gain.value=T,R},C=s(1),E=s(1),l=[],b=(T,R,ye,te)=>{let ae=e.createBiquadFilter();return ae.type=T,ae.frequency.value=R,ye!=null&&(ae.Q.value=
ye),te!=null&&(ae.gain.value=te),ae},u=(...T)=>{T.reduce((R,ye)=>(R.connect(ye),ye))},c=(T,R)=>{let ye=e.createDynamicsCompressor();return ye.threshold.value=T,ye.knee.value=10,ye.ratio.value=R,ye.attack.value=.004,ye.release.
value=.16,ye},S=T=>{let R=e.createWaveShaper();return R.curve=xr(T),R.oversample="2x",R},p=!1,$=.06;if(a==="locutor")u(C,b("lowshelf",160,null,[3,5,7][o]),b("peaking",390,1,[-2,-3,-4][o]),b("peaking",3300,.9,[2.5,4,5.5][o]),
b("highshelf",9500,null,[1,2,3][o]),c(-30,4),s([.8,.72,.64][o]),E);else if(a==="templo"){p=!0,$=3.2;let T=e.createDelay(.1),R=e.createConvolver();T.delayTime.value=.022,R.buffer=Lr(e,3),u(C,T,b("highpass",220),b("lowpass",
5200),R,s([.45,.85,1.5][o]),E)}else if(a==="eco"){p=!0,$=4;let T=e.createDelay(1),R=s([.3,.42,.55][o]),ye=b("lowpass",3200),te=b("highpass",240);T.delayTime.value=.33,u(C,ye,te,T,s([.34,.5,.68][o]),E),T.connect(R),R.connect(
ye)}else if(a==="telefono")u(C,b("highpass",430),b("highpass",430),b("lowpass",3e3),b("lowpass",3e3),b("peaking",1700,1,5),c(-26,6),s([1.4,2.2,3.4][o]),S([1.2,2,3.2][o]),s([.66,.39,.26][o]),E);else if(a==="antigua"){let T=e.
createDelay(.05),R=e.createOscillator(),ye=s(5e-4),te=e.createBufferSource(),ae=s([.1,.17,.28][o]),_=b("highpass",520);T.delayTime.value=.008,R.frequency.value=.9,R.connect(ye),ye.connect(T.delayTime),R.start(),te.buffer=
zr(e),te.loop=!0,te.start(),u(C,c(-28,5),s([1.8,2.8,4.4][o]),S([1.6,2.6,4][o]),T,_,b("highpass",520),b("lowpass",2500),b("lowpass",2500),b("peaking",1150,1.1,4),s([.56,.4,.31][o]),E),te.connect(ae),ae.connect(_),l.push(R,
te)}else a==="profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],u(C,w,b("lowshelf",170,null,3),b("peaking",2600,.8,3),s(.8),E),$=.08);return{e:C,s:E,seco:p,cola:$,quitar:()=>{l.forEach(T=>{try{T.stop()}catch{}});try{
E.disconnect(),a==="profunda"&&w.disconnect()}catch{}}}}function Xo({anota:e,$:a,O:o,recordar:w,motor:s,pintar:C,yo:E,movil:l,mesa:b}){let u=null,c,S,p,$,T,R=!1,ye=0,te=!1,ae={id:o.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},_={id:"natural",rama:null,grave:null},Z=()=>R?_:ae,j=Wo({$:a,O:o,recordar:w,motor:s,movil:l,pintar:C,agachar:oe=>b().agachar(oe),frenar:()=>b().frenar(),calla:()=>b().hacerSitio(),anota:e}),O=(oe,Pe)=>a("p-vo\
z").querySelectorAll(oe).forEach(Pe),y=oe=>{let Pe=(o.fuerza||{})[oe];return Pe==null?1:Pe},L=(oe,Pe,Se)=>{let la=u.currentTime,Xe=oe.gain,ie=Xe.value;Xe.cancelScheduledValues(la),Xe.setValueAtTime(ie,la),Xe.linearRampToValueAtTime(
Pe,la+Se)};function se(oe){u=oe.ctx,c=oe.G,S=c(1),ae.seco=c(1),ae.sale=c(1),p=c(1),$=c(1),T=c(1),_.seco=c(1),_.sale=c(0),S.connect(ae.seco),ae.seco.connect(ae.sale),ae.sale.connect($),$.connect(T),_.seco.connect(_.sale),
_.sale.connect(T),p.connect(oe.maestro);let Pe=j.conectar(oe,p);return u.audioWorklet?Jo(u).then(Se=>{ae.grave=Se,ae.id==="profunda"&&ne(ae)}).catch(Te):Te(),ae.id!=="natural"&&ne(ae),{entra:S,sale:ae.sale,oreja:T,sonidos:Pe}}
let Te=()=>{te=!0,O("[data-voz=profunda]",oe=>{oe.hidden=!0}),Z().id==="profunda"&&Y("natural")};function ne(oe){if(!u)return;let Pe=oe.rama;if(oe.rama=null,Pe)try{L(Pe.e,0,.03),Pe.seco||L(Pe.s,0,.03),setTimeout(()=>{(!oe.
rama||oe.rama.id!=="profunda"||Pe.id!=="profunda")&&Pe.quitar();try{S.disconnect(Pe.e)}catch{}},Pe.cola*1e3+60)}catch{}if(oe.id!=="natural"&&(oe.id!=="profunda"||oe.grave)){if(Pe&&Pe.id==="profunda"&&oe.id==="profunda"){
oe.rama=Pe,oe.grave.parameters.get("r").value=[.87,.8,.73][y(oe.id)],L(Pe.e,1,.03),L(Pe.s,1,.03);return}oe.rama=Pr(u,oe.id,y(oe.id),oe.grave),oe.rama.id=oe.id,oe.rama.e.gain.value=0,S.connect(oe.rama.e),oe.rama.s.connect(
oe.sale),L(oe.rama.e,1,.03)}L(oe.seco,!oe.rama||oe.rama.seco?1:0,.03)}function Y(oe){let Pe=Z();oe===Pe.id||oe==="profunda"&&te||(Pe.id=oe,R||(o.voz=oe,w()),ne(Pe),De(),C())}function qe(oe){if(oe!==R){if(s(),clearTimeout(
ye),j.probar(oe),R=oe,oe)_.id=ae.id,S.connect(_.seco),!_.grave&&!te&&Jo(u).then(Pe=>{_.grave=Pe,R&&_.id==="profunda"&&ne(_)}).catch(()=>{}),ne(_),L(p,0,.01);else{_.id="natural",ne(_);try{S.disconnect(_.seco)}catch{}ye=setTimeout(
()=>L(p,1,.03),260)}L(_.sale,oe?1:0,.04),L($,oe?0:1,.04),De(),C()}}let Fe=()=>{let oe=_.id;qe(!1),Y(oe)};function Re(oe,Pe){let Se=0,la=0,Xe="",ie=!1,Ve=0,$e=0;oe.addEventListener("pointerdown",P=>{P.button||(s(),Xe=Z().
id,ie=!1,la=performance.now(),Ve=P.clientX,$e=P.clientY,clearTimeout(Se),Se=setTimeout(()=>{ie=!0,Y(Pe)},P.pointerType==="mouse"?0:80))});let Ge=P=>{if(!la)return;clearTimeout(Se);let we=performance.now()-la>450;la=0,P.type===
"pointercancel"?ie&&Y(Xe):Y(we?Xe:Xe===Pe?"natural":Pe)};oe.addEventListener("pointermove",P=>{la&&performance.now()-la<350&&Math.hypot(P.clientX-Ve,P.clientY-$e)>14&&Ge({type:"pointercancel"})}),oe.addEventListener("poi\
nterup",Ge),oe.addEventListener("pointercancel",Ge),oe.addEventListener("contextmenu",P=>P.preventDefault()),oe.addEventListener("click",P=>{P.detail===0&&(s(),Y(Z().id===Pe?"natural":Pe))})}let ia="";function Oe(oe){if(oe){
if(ia)return;ia=Z().id==="eco"?"natural":Z().id,s(),Y("eco")}else ia&&(Y(ia),ia="")}function De(){let oe=E(),Pe=Z();O("[data-voz]",P=>P.setAttribute("aria-pressed",String(P.dataset.voz===Pe.id))),a("fuerza").hidden=Pe.id===
"natural",O("[data-fuerza]",P=>P.setAttribute("aria-pressed",String(Number(P.dataset.fuerza)===y(Pe.id))));let Se=a("e-prueba"),la=a("e-sacar"),Xe=R?oe.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis a\
udífonos»":oe.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",ie=oe.graba?"Ponerlo":"Sacar al aire",Ve=ie+": "+Ie(_.id);Se.hidden=!oe.aire,Se.firstChild.checked=R,Se.dataset.si=String(R),a("p-\
efectos").dataset.prueba=a("p-voz").dataset.prueba=String(R),Se.querySelector("small").textContent!==Xe&&(Se.querySelector("small").textContent=Xe),la.hidden=!R||_.id===ae.id,la.setAttribute("aria-label",Ve),la.textContent!==
ie&&(la.textContent=ie);let $e="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(oe.aire||oe.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Ge=a("e-dice");Ge.textContent!==$e&&(Ge.
textContent=$e),a("e-probar").hidden=oe.aire||!oe.abierto}O("[data-voz]",oe=>{oe.dataset.voz==="natural"?oe.onclick=()=>Y("natural"):Re(oe,oe.dataset.voz)}),O("[data-fuerza]",oe=>{oe.onclick=()=>{o.fuerza=Object.assign({},
o.fuerza,{[Z().id]:Number(oe.dataset.fuerza)}),w(),ne(Z()),De()}}),a("e-prueba").firstChild.onchange=oe=>qe(oe.target.checked),a("e-sacar").onclick=Fe;function Ie(oe){return(Zo.find(Pe=>Pe[0]===oe)||[])[1]}return De(),{conectar:se,
son:j,dejarPrueba:()=>{R&&qe(!1)},tecla:Oe,pintar:De,voz:Y,activa:()=>ae.id,nombre:()=>Ie(ae.id),quitar:()=>{qe(!1),Y("natural")},acabo:()=>{qe(!1),j.pararTodo(.3),ae.id!=="locutor"&&Y("natural")},_:()=>({activa:Z().id,enAire:ae.
id,prueba:R,nivel:y(Z().id),son:j._(),grave:!!ae.grave,aire:p?p.gain.value:1})}}var Dr=[1875,2344,2812],Fn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,_r=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Ko=e=>new Promise(a=>setTimeout(a,e)),ei=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Or(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Fn.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function ai({$:e,O:a,recordar:o,motor:w,suave:s,hoja:C,cerrarHoja:E,avisar:l,pintar:b,abrirMic:u,yo:c}){let S=null,p=null,$=null,T=null,R=!1,ye=!1,te=!1,ae="",_="",Z="",j=0,O=[],y=()=>a.
volOido==null?100:a.volOido,L=(v,ue)=>{v.textContent!==ue&&(v.textContent=ue)};function se(v){S=v.ctx,p=v.G(1),$=v.G(0),T=v.G(y()/100);let ue=v.limitador();return v.voz.connect($),$.connect(p),p.connect(ue),ue.connect(T),
T.connect(S.destination),Fe(),p}function Te(v){v=v.filter(he=>he.kind==="audiooutput"&&he.label);let ue=v.find(he=>he.deviceId==="default");O=v.filter(he=>he.deviceId&&!/^(default|communications)$/.test(he.deviceId)).map(
he=>({id:he.deviceId,t:he.label,n:Or(he.label),base:!!ue&&ue.label.endsWith(he.label)})),Fe()}let ne=()=>O.find(v=>v.id===a.salida)||O.find(v=>v.base)||{id:"",t:"",n:""},Y=()=>O.length>1&&!!(S&&S.setSinkId),qe=()=>[a.salida||
""].concat(c().mics.map(v=>v.id),O.map(v=>v.id)).join("|");async function Fe(){if(!S||!S.setSinkId)return;let v=O.some(ue=>ue.id===a.salida)?a.salida:"";if(S.sinkId!==v){try{await S.setSinkId(v)}catch{if(v)try{await S.setSinkId(
"")}catch{}}S.state!=="running"&&S.resume().catch(()=>{})}}let Re=v=>{v.setSinkId&&O.some(ue=>ue.id===a.salida)&&v.setSinkId(a.salida).catch(()=>{})};function ia(v,ue){let he=(ca,sa)=>{let da=document.createElement("opti\
on");da.value=ca,da.textContent=sa,v.appendChild(da)},je=O.find(ca=>ca.base);he("",je?je.n+" (la de este equipo)":"La de este equipo"),O.forEach(ca=>{ca!==je&&he(ca.id,ca.n)}),v.value=O.some(ca=>ca.id===a.salida&&ca!==je)?
a.salida:"",v.onchange=async()=>{a.salida=v.value,o(),ae="",R&&s($,0,.005),await Fe(),ue()}}let Oe=()=>{let v=c().flujo,ue=v&&v.getAudioTracks()[0].getSettings().echoCancellation;return!!ue&&ue!=="false"},De=()=>ye||R||!!a.
oirme&&!te,Ie=()=>{c().flujo&&a.modo!=="mesa"&&!Oe()&&!De()&&u(!0)};async function oe(v){if(ye||c().ocupado)return;if(R){a.oirme=!1,o(),Se();return}a.oirme=!0,o(),ye=!0,te=!1,w(),b();let ue="";try{if((!c().flujo||Oe())&&
!await u(!!c().flujo))return;ue=c().fase==="lista"?await la():ae===qe()||Fn.test(ne().t)?"bien":"aire"}finally{ye=!1,b()}ue==="bien"?Pe():ue==="bocina"?(te=!0,Ie(),v?l("Eso suena por la bocina. Conecta tus audífonos para\
 oírte."):Xe("bocina")):ue==="aire"?Xe("aire"):v||l("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Pe(){c().flujo&&(R=!0,te=!1,ae=qe(),_e=P=fe=be=0,Ge.length=
0,s($,1,.04),b(),setTimeout(b,1600))}function Se(){R=!1,$&&s($,0,.008),b(),c().fase==="lista"&&Ie()}async function la(){for(let me=0;me<12&&!c().senal;me++)await Ko(100);if(!c().senal)return"sordo";let v=c().crudo,ue=new Float32Array(
v.frequencyBinCount),he=S.sampleRate/v.fftSize,je=Dr.map(me=>Math.round(me/he)),ca=S.currentTime+.14,sa=[];v.smoothingTimeConstant=0,je.forEach((me,h)=>{let z=S.createOscillator(),B=S.createGain(),K=ca+h*.17;z.frequency.
value=me*he,B.gain.setValueAtTime(0,K),B.gain.linearRampToValueAtTime(.13,K+.012),B.gain.setValueAtTime(.13,K+.09),B.gain.exponentialRampToValueAtTime(4e-4,K+.27),z.connect(B),B.connect(S.destination),z.start(K),z.stop(K+
.3)});for(let me=performance.now()+1250;performance.now()<me;await Ko(15))v.getFloatFrequencyData(ue),sa.push({t:S.currentTime,nota:je.map(h=>Math.max(ue[h-1],ue[h],ue[h+1])),lado:je.map(h=>Math.max(ue[h-5],ue[h+5]))});if(sa.
length<20)return"sordo";let da=me=>me.sort((h,z)=>h-z)[me.length>>1],i=a.fuga&&a.fuga.con===qe()?Math.min(-40,a.fuga.db+8):-66,V=0;j=-99;for(let me=0;me<.6;me+=.015){let h=je.map((z,B)=>{let K=ca+B*.17+me,W=sa.filter(t=>t.
t>=K+.02&&t.t<=K+.1),Me=sa.filter(t=>t.t>=K-.075&&t.t<=K-.01);if(!W.length||!Me.length)return 0;let g=da(W.map(t=>t.nota[B]));return g>i&&g-da(W.map(t=>t.lado[B]))>8&&g-da(Me.map(t=>t.nota[B]))>8?g:0}).filter(Boolean);h.
length>V&&(V=h.length,j=Math.min(...h),Z=V+" de 3, "+Math.round(j)+" dB, "+Math.round(me*1e3)+" ms")}return V||(Z="ninguno"),V>1?"bocina":"bien"}function Xe(v){let ue=()=>{E(),a.oirme=!1,o()},he=()=>{E(),R&&(R=!1,s($,0,.008)),
oe()},je=()=>{E(),te=!1,Oe()?u(!0).then(Pe):Pe()},[ca,sa,da]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta\
 tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",ue],["Sí, son audífonos",()=>{a.fuga={con:qe(),db:Math.round(j)},o(),je()}],["Probar otra vez",he,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",c().fase===
"graba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{ue(),Ie()}],["Sí, oírm\
e",je,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(c().fase===
"lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",c().fase==="lista"?[["Cerrar",E],["Probar",he,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[v];C(ca,sa+(Y()?'<label>Por dónde escucho<select id="cb-sal\
ida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),da),e("salida")&&ia(e("salida"),()=>{(v!=="aire"||Fn.test(ne().t))&&he()})}function ie(){_||(_=qe()),
R&&s($,0,.005)}function Ve(){let v=_!==qe();if(_="",Fe(),!v){R&&s($,1,.05);return}let ue=R;R=!1,ae="",te=!1,b(),c().fase==="lista"?a.oirme&&c().flujo&&setTimeout(()=>{!R&&a.oirme&&oe(!0)},700):ue&&(l("Cambiaron tus audíf\
onos. Cuando los tengas puestos, toca «Oírme»."),te=!0,Ie())}let $e=new Float32Array(512),Ge=[],P=0,we=0,_e=0,Qe=0,G=0,be=0,fe=0;function le(v){if(!R){Ge.length=0;return}let ue=c().crudo;ue.smoothingTimeConstant=0,ue.
getFloatFrequencyData($e);let he=8,je=1e-12,ca=0;for(let i=8;i<420;i++)je+=Math.pow(10,$e[i]/10),$e[i]>$e[he]&&(he=i);let sa=10*Math.log10(je);if(_e){if(v-_e>150&&(G=Math.min(G,sa)),v-_e<560)return;if(_e=0,Ge.length=0,P=
-30,G>Qe-10){be=v+Math.min(9e4,4e3*Math.pow(3,fe++)),s($,1,.05);return}R=!1,te=!0,ae="",b(),l("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Ie();return}Ge.push(sa),Ge.length>12&&Ge.shift(),
Qe=Ge.reduce((i,V)=>i+V,0)/Ge.length;for(let i=he-2;i<=he+2;i++)ca+=Math.pow(10,$e[i]/10);P=$e[he]>-34&&ca>.8*je&&Math.abs(he-we)<2?P+1:Math.min(P,0),we=he;let da=v>be&&Ge.length===12&&Qe>-42&&Math.max(...Ge)-Math.min(...Ge)<
8;(P>=4||da)&&(da||(Qe=sa),_e=v,G=0,s($,0,.004))}let Ue=()=>_r.test(ne().t)||!!S&&(S.baseLatency||0)+(S.outputLatency||0)>.15;function r(){let v=e("oirme"),ue=c();v.setAttribute("aria-checked",String(R)),v.dataset.prueba=
String(ye),L(v.querySelector("b"),ye?"Un momento…":R?"Te estás oyendo":"Oírme en mis audífonos"),L(v.querySelector("small"),ye?ue.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":R?ue.mudo?ue.fase===
"graba"?"Solo tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Ue()?"Sin cable te llega un poco tarde":ue.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),
e("oidos-mas").hidden=!R&&y()===100,e("oido-no").hidden=!R}e("oirme").onclick=()=>oe(),e("oido-no").onclick=()=>Xe("nada"),e("voido").value=y(),e("voido").oninput=v=>{a.volOido=Number(v.target.value),o(),T&&s(T,a.volOido/
100,.03)};let D=null,U=null;return{conectar:se,leer:Te,por:Re,oye:()=>R,sinEco:De,alternar:oe,antes:ie,cambio:Ve,vigilar:le,pintar:r,revisar:Fe,abierto:()=>{a.oirme&&!R&&c().fase==="lista"&&oe(!0)},cerrado:()=>{R=!1,$&&s(
$,0,.008)},_:()=>{p&&!D&&(D=S.createAnalyser(),D.fftSize=2048,T.connect(D),U=new Float32Array(2048));let v=0;if(D){D.getFloatTimeDomainData(U);for(let ue of U)v=Math.max(v,Math.abs(ue))}return{si:R,probando:ye,bocina:te,
eco:Oe(),oye:v,medida:Z,sale:ne().n,salidas:O.map(ue=>ue.n)}}}}function Rr(){let a=new DataView(new ArrayBuffer(160044)),o=(w,s)=>{for(let C=0;C<s.length;C++)a.setUint8(w+C,s.charCodeAt(C))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function ti(e){let a=null,o=!1,w=null,s=0,C=0,E=0,l=null,b="",u=!1;function c(){a||(a=new Audio(URL.createObjectURL(Rr())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)})),o=!0,a.play().catch(()=>{}),p()}function S(){o=!1,a&&a.pause(),T(),l=null,u=!1,b="";let Z=navigator.mediaSession;if(Z)try{Z.metadata=null,Z.playbackState=
"none",["play","pause","nexttrack"].forEach(j=>Z.setActionHandler(j,null))}catch{}}function p(){let Z=navigator.mediaSession;if(!Z||!o)return;let j=e.yo(),O=j.cancion?"Suena «"+j.cancion.t+"»":j.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(O!==b){b=O;try{Z.metadata=new MediaMetadata({title:j.graba?"Estás grabando":"Estás al aire",artist:O,album:"Avivando el Fuego Radio",artwork:[{src:j.cancion&&j.cancion.art||e.foto}]}),Z.
playbackState="playing",Z.setActionHandler("play",()=>e.mesa().alternar()),Z.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),Z.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function $(){
try{let Z=URL.createObjectURL(new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),j=new Worker(Z);j.onmessage=ye,w=()=>{j.terminate(),URL.revokeObjectURL(Z)}}catch{let j=setInterval(ye,200);
w=()=>clearInterval(j)}}let T=()=>{w&&(w(),w=null)};function R(){l={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},s=0,E=Date.now(),u=!1,w||$()}function ye(){let Z=Date.now(),j=e.yo();if(!l||!j.
aire){T();return}e.mirar(),p();let O=Math.min(Z-E,2e3);if(E=Z,!j.mudo&&!j.voz&&(l.sinVoz+=O),!(l.cedida||j.parado)){if(l.fondoEn&&j.habla>l.fondoEn&&(l.fondoEn=0,l.fondo="",e.son().pararFondo(5)),j.suena||j.voz){s=0,l.fondoEn&&
!j.voz&&!j.abierto&&e.son().fondo()&&Z-l.fondoEn>(window.AF_RATO||18e4)&&(l.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}l.nada+=O,s=s||Z,Z-s>(e.movil?100:1500)&&Z>C&&te(Z,j.abierto)}}function te(Z,j){C=Z+4e3,e.sinPrueba();
let O=!j&&l.canciones.length<40&&e.mesa().seguirla();if(O){l.canciones[l.canciones.length-1]!==O.t&&l.canciones.push(O.t),C=Z+1500;return}let y=l;e.son().acompana().then(L=>{l!==y||!L||(l.fondo=L.n,l.fondoEn=l.fondoEn||Date.
now())},()=>{l===y&&!l.cedida&&e.yo().aire&&(l.cedida=!0,e.ceder())})}function ae(){T();let Z=l;if(l=null,!Z)return null;if(Z.cedida){let j=()=>{u=!!e.son().fondo(),e.retomar()};e.son().acompana().then(j,j)}else u=!!Z.fondo&&
!!e.son().fondo();return Z}function _(){u&&(u=!1,e.son().pararFondo(5))}return{sostener:c,soltar:S,rotular:p,sale:R,vuelve:ae,habla:_,_:()=>({puesto:o,suena:!!a&&!a.paused,r:l,sueltaFondo:u,dicho:b})}}var Ka=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Nt=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Nr=location.
pathname.replace(/(\/dj).*$/,"$1"),Ir="Cabina · Avivando el Fuego",ni=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${Ka?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${Ka?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,mn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Br=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e});function oi({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:s,alAire:C}){let E=()=>{e("app").hidden=Nt()};async function l(){
let c=te=>a+"/icons/cabina/"+te,S=await Br(c("cabina-192.png")),p=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(S&&(document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').
forEach(te=>te.remove()),mn("link",{rel:"icon",type:"image/png",href:c("cabina-192.png")}),mn("link",{rel:"apple-touch-icon",href:c("cabina-180.png")})),mn("meta",{name:"apple-mobile-web-app-title",content:"Cabina"}),Ka||
document.querySelector('link[rel="manifest"]'))return;let $=(te,ae,_)=>({src:te,sizes:ae+"x"+ae,type:"image/png",purpose:_||"any"}),T=location.origin+Nr,R=(document.querySelector('meta[name="theme-color"]')||{}).content||
"#12061f",ye=S?[$(c("cabina-192.png"),192),$(c("cabina-512.png"),512),$(c("cabina-holgada-512.png"),512,"maskable")]:p?[$(p,192)]:[];ye.length&&mn("link",{rel:"manifest",href:"data:application/manifest+json,"+encodeURIComponent(
JSON.stringify({id:T,start_url:T,scope:T,name:Ir,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:R,theme_color:R,categories:["music"],launch_handler:{
client_mode:"focus-existing"},icons:ye}))})}let b={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta misma página en <b>Safari</b>.</li>":""}<li>Toca \
<b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar</b>.</li></ol><p>Así el ícono la abre en Safari, \
y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Entra en <b>Más herramientas</b> y luego\
 en <b>Aplicaciones</b>.</li><li>Toca <b>Instalar este sitio como una aplicación</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Entra e\
n <b>Enviar, guardar y compartir</b>.</li><li>Toca <b>Instalar página como aplicación</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>\
Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábrela en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function u(){
let c=window.__afInstallPrompt;if(c&&!Ka){window.__afInstallPrompt=null;try{await c.prompt(),await c.userChoice}catch{}E();return}let S=navigator.userAgent,p=Ka?"":"<p>Si ya la pusiste, ábrela con su ícono.</p>",[$,T]=b[Ka?
"iphone":/Android/.test(S)?"android":/Edg\//.test(S)?"edge":/Chrome\//.test(S)?"chrome":"otro"];o($,T+(T.includes("<ol")?p:""),[["Entendido",w,"fuerte"]])}if(window.addEventListener("appinstalled",()=>{E(),s("La Cabina y\
a está en tu equipo. Ábrela con su ícono.")}),window.BroadcastChannel){let c=new BroadcastChannel("af:cabina");c.onmessage=S=>{S.data==="quien"&&C()?c.postMessage("yo"):S.data==="yo"&&!C()&&s("Ya estás al aire en otra\
 ventana de la Cabina. Vuelve a esa para seguir.")},c.postMessage("quien")}return e("app-poner").onclick=u,E(),l(),{enVentana:Nt}}var ii={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},$n=["guion","mensajes","reportes"],Gn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${ii[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,ri=()=>Gn("guion","Abriendo tu guion…"),si=()=>Gn("mensajes","Abr\
iendo los mensajes…"),li=()=>Gn("reportes","Abriendo tus reportes…");function ci(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,s=!1,C=0,E=0,l=0,b="",u=0,c={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function S(O){let y=o[O];if(y&&!y.fallo)return;let L=a("p-"+O),se=L.querySelector(".cb-marco-dice");y&&y.f.remove();let Te=document.createElement("iframe"),ne=o[O]={f:Te,hola:!1,fallo:!1,t:0};Te.title=ii[O],
Te.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Te.src=e.web+"/cabina/"+O+"?incrustado=cabina",se.hidden=!1,se.firstChild.textContent="Abriendo "+c[O]+"…",se.lastChild.hidden=!0;let Y=()=>{ne.hola||
o[O]!==ne||(ne.fallo=!0,se.hidden=!1,se.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+c[O]+".",se.lastChild.hidden=!1)};ne.t=setTimeout(()=>{ne.cargo||Y()},15e3),Te.onload=
()=>{fetch(Te.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ne.cargo=!0,ne.fallo=!1,se.hidden=!0,O==="mensajes"&&setTimeout(()=>{o[O]===ne&&!ne.hola&&(ne.sinHola=!0,te())},2500)},()=>{clearTimeout(ne.t),Y()})},L.append(
Te)}function p(O,y){S(O);let L=o[O];L.hola=L.cargo=!1,L.f.src=e.web+"/cabina/"+O+y+"?incrustado=cabina"}let $=(O,y)=>{let L=o[O];if(L&&(L.hola||y.tipo==="guarda"))try{L.f.contentWindow.postMessage(Object.assign({af:"cabi\
na"},y),e.web)}catch{}};window.addEventListener("message",O=>{if(O.origin!==e.web||!O.data)return;let y=O.data.af,L=o[y];if(!L||O.source!==L.f.contentWindow)return;let se=O.data;if(se.tipo==="hola")L.hola=!0,L.fallo=!1,clearTimeout(
L.t),a("p-"+y).querySelector(".cb-marco-dice").hidden=!0,$(y,{tipo:"hola"}),$(y,ae()),$(y,{tipo:"visible",si:e.seVe(y)}),y==="mensajes"&&te();else if(y==="mensajes"&&se.tipo==="guardado"){let Te=T.get(se.id);if(!Te)return;
T.delete(se.id),clearTimeout(Te.t),se.ok?Te.si(se.datos):Te.no({motivo:se.motivo||"no"})}else y==="reportes"&&se.tipo==="pide"?e.trae(String(se.que||""),se.datos||{}).then(Te=>$(y,{tipo:"trae",id:se.id,ok:!0,datos:Te}),Te=>$(
y,{tipo:"trae",id:se.id,ok:!1,motivo:Te&&Te.cerrada?"cerrada":Te&&Te.motivo||(navigator.onLine===!1?"red":"no")})):y==="guion"&&se.tipo==="voz"?(w=!!se.quiero,w&&$(y,{tipo:"voz",hablando:s})):y==="guion"&&se.tipo==="pant\
alla"?e.pantalla(!!se.completa):y==="mensajes"&&se.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(se.cuantos)||0))):y==="mensajes"&&se.tipo==="ir"&&se.parte==="guion"&&(S("guion"),e.ver("guion"))}),$n.forEach(
O=>{a("p-"+O).querySelector("[data-otra-vez]").onclick=()=>S(O)});let T=new Map,R=0;function ye(O,y,L){return S("mensajes"),new Promise((se,Te)=>{let ne=++R,Y={si:se,no:Te,que:O,datos:y,ida:!1};T.set(ne,Y),te(),Y.t=setTimeout(
()=>{T.delete(ne);let qe=o.mensajes;Te({motivo:qe&&qe.cargo&&!qe.hola?"sesion":"red"})},L||25e3)})}function te(){let O=o.mensajes;O&&(O.hola||O.sinHola)&&T.forEach((y,L)=>{y.ida||(y.ida=!0,$("mensajes",{tipo:"guarda",id:L,
que:y.que,datos:y.datos}))})}let ae=()=>Object.assign({tipo:"estado"},e.yo());function _(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let O=e.yo(),y=[O.alAire,O.desde,O.microfono,O.cancion].join("|"),L=Date.now();if(y===
b&&!(O.cancion&&L-u>5e3))return;b=y,u=L;let se=ae();$n.forEach(Te=>$(Te,se))}function Z(O){if(!w)return;let y=Date.now();O?(C=C||y,E=y):s||(C=0);let L=s;!s&&C&&y-C>=150?s=!0:s&&y-E>=700&&(s=!1,C=0),(s!==L||s&&y-l>1e3)&&(l=
y,$("guion",{tipo:"voz",hablando:s}))}function j(O){for(let y of $n){let L=O.includes(y),se=a("p-"+y);L&&S(y),se.dataset.si!==String(L)&&(se.dataset.si=String(L),se.setAttribute("aria-hidden",String(!L)),$(y,{tipo:"visib\
le",si:L}))}}return{abrir:S,irA:p,mostrar:j,estado:_,voz:Z,correo:ye,sesion:()=>{let O=o.mensajes;return!!(O&&O.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:T.size,
holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&o.mensajes.hola),habla:s,quiereVoz:w})}}function ui(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(s){e.push(s),w()},cerrar(s){let C=e.lastIndexOf(s);C<0||(e.splice(C,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let s=e.pop();return s()===!1&&e.push(s),e.length&&
w(),!0},hay:()=>e.length}}var hn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},it=(e,a)=>e==="ogg"?.02:hn[e].cuadro/a;async function Wn(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(pi(a,e))).supported)return a}catch{}return null}var pi=(e,a)=>({codec:hn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:hn[e].
kbps*1e3});function Jn(e,a,o,w){let s=0,C=new AudioEncoder({error:w,output:(E,l)=>{let b=l&&l.decoderConfig&&l.decoderConfig.description,u=new Uint8Array(E.byteLength);E.copyTo(u),o(u,b?new Uint8Array(b.buffer?b.buffer.slice(
b.byteOffset,b.byteOffset+b.byteLength):b.slice(0)):null)}});return C.configure(pi(e,a)),{poner(E){let l=E.length/2,b=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:l,timestamp:Math.round(
s/a*1e6),data:E});s+=l,C.encode(b),b.close()},cola:()=>C.encodeQueueSize,turno:()=>new Promise(E=>{C.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>C.flush().then(()=>{try{C.close()}catch{}}),cerrar:()=>{
try{C.close()}catch{}}}}function di(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),s=Math.pow(w,.4996667741545416),C=1+a/o+a*a,E=[(w+s*a/o+a*a)/C,2*(a*a-w)/C,(w-s*a/
o+a*a)/C,2*(a*a-1)/C,(1-a/o+a*a)/C];a=Math.tan(Math.PI*38.13547087602444/e);let l=.5003270373238773,b=1+a/l+a*a,u=[1,-2,1,2*(a*a-1)/b,(1-a/l+a*a)/b],c=new Float64Array(4);return S=>{let p=E[0]*S+c[0];return c[0]=E[1]*S-E[3]*
p+c[1],c[1]=E[2]*S-E[4]*p,S=p,p=u[0]*S+c[2],c[2]=u[1]*S-u[3]*p+c[3],c[3]=u[2]*S-u[4]*p,p}}function Zn(e,a){let o=di(a),w=di(a),s=it(e,a)*a,C=0,E=0,l=0,b=s,u=0,c={pico:[],fuerza:[],ahora:0,poner(S){let p=S.length/2;for(let $=0;$<
p;$++){let T=S[$],R=S[p+$],ye=Math.max(T<0?-T:T,R<0?-R:R);ye>C&&(C=ye);let te=o(T),ae=w(R);E+=te*te+ae*ae,l++,u++,u>=b&&(c.pico.push(Vr(C)),c.fuerza.push(E/l),c.ahora=C,C=E=l=0,b+=s)}}};return c}var Vr=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),Yn=e=>e?(e-255)/3:-90;function Xn(e,a,o=0,w=e.length){let s=Math.max(1,Math.round(.4/a)),C=Math.max(1,Math.round(.1/a)),E=[],l=p=>-.691+10*Math.log10(p||1e-12);if(w-o<s){
let p=0;for(let $=o;$<w;$++)p+=e[$];return l(p/Math.max(1,w-o))}for(let p=o;p+s<=w;p+=C){let $=0;for(let T=0;T<s;T++)$+=e[p+T];E.push($/s)}let b=p=>p.reduce(($,T)=>$+T,0)/p.length,u=E.filter(p=>l(p)>-70);if(!u.length)return-90;
let c=l(b(u))-10,S=u.filter(p=>l(p)>c);return l(b(S.length?S:u))}function mi(e,a){let o=0;for(let l of e)l>o&&(o=l);if(Yn(o)<-50)return[0,e.length];let w=Math.max(117,o-114),s=l=>e[l]>w&&(e[l+1]>w||e[l-1]>w),C=0,E=e.length-
1;for(;C<E&&!s(C);)C++;for(;E>C&&!s(E);)E--;return[Math.max(0,C-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function Ur(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),s=new Float32Array(o),C=new Float32Array(
o),E=new Float32Array(o).fill(1),l=new Float32Array(o).fill(1),b=0,u=o,c=1,S=1,p=-1,$=0;return(T,R,ye,te,ae,_)=>{for(let Z=0;Z<ye;Z++){let j=Math.max(Math.abs(T[Z]),Math.abs(R[Z])),O=j>a?a/j:1;if(l[b]=O,O<=S)S=O,p=$+o;else if($>=
p){S=1;for(let L=0;L<o;L++)l[L]<S&&(S=l[L]);p=S<1?$+1:$+o}c=S<c?S:c+(S-c)*w,u+=c-E[b],E[b]=c;let y=u/o;te[_+Z]=s[b]*y,ae[_+Z]=C[b]*y,s[b]=T[Z],C[b]=R[Z],b=(b+1)%o,$++}}}async function bi({f:e,hz:a,desc:o,tramos:w,gana:s,
cuadros:C,alir:E,sigue:l}){e==="ogg"&&(a=48e3);let b=Math.round(it(e,a)*a),u=it(e,a)*1e6,c=Math.round(a*.005),S=Math.round(a*.008),p=Ur(a,.89),$={datos:[],tam:[],desc:o},T=[],R=0,ye=0,te=[],ae=null,_=0,Z=c,j=0,O=0,y=0;for(let[
Y,qe]of w){let Fe=Math.min(Y,2);T.push({d:(R+Fe)*b,h:(R+Fe+qe-Y)*b}),R+=Fe+qe-Y,ye+=(qe-Y)*b}let L=Y=>{ae=ae||Y},se=Jn(e,a,(Y,qe)=>{$.tam.push(Y.length),te.push(Y),qe&&($.desc=qe),e==="m4a"&&te.length>1500&&($.datos.push(
new Blob(te)),te=[])},L),Te=(Y,qe,Fe)=>{let Re=new Float32Array(Fe),ia=new Float32Array(Fe);p(Y,qe,Fe,Re,ia,0);let Oe=Math.min(Z,Fe),De=Math.min(Fe-Oe,ye-_);if(Z-=Oe,De<=0)return;let Ie=new Float32Array(De*2);Ie.set(Re.subarray(
Oe,Oe+De)),Ie.set(ia.subarray(Oe,Oe+De),De),_+=De,se.poner(Ie)},ne=new AudioDecoder({error:L,output:Y=>{try{let qe=Y.numberOfFrames,Fe=Math.round(Y.timestamp*a/1e6),Re=new Float32Array(qe),ia=new Float32Array(qe);for(Y.copyTo(
Re,{planeIndex:0,format:"f32-planar"}),Y.copyTo(ia,{planeIndex:Y.numberOfChannels>1?1:0,format:"f32-planar"});j<T.length&&T[j].h<=Fe;)j++;for(let Oe=j;Oe<T.length&&T[Oe].d<Fe+qe;Oe++){let De=T[Oe],Ie=Math.max(0,De.d-Fe),
oe=Math.min(qe,De.h-Fe),Pe=De.h-De.d;if(!(oe<=Ie)){for(let Se=Ie;Se<oe;Se++){let la=Fe+Se-De.d,Xe=la<S||Pe-la<=S?Math.min(1,(la+1)/S,(Pe-la)/S)*s:s;Re[Se]*=Xe,ia[Se]*=Xe}Te(Re.subarray(Ie,oe),ia.subarray(Ie,oe),oe-Ie)}}}catch(qe){
L(qe)}finally{Y.close()}}});ne.configure({codec:hn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[Y,qe]of w)for await(let Fe of C(Y-Math.min(Y,2),qe)){if(ae||l&&!l())break;for(ne.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(y*u),duration:Math.round(u),data:Fe})),y++,ne.decodeQueueSize>40&&await new Promise(Re=>{ne.addEventListener("dequeue",Re,{once:!0}),setTimeout(Re,400)});se.cola()>40&&!ae;)await se.turno();
E&&performance.now()-O>120&&(O=performance.now(),E(y/R),await new Promise(Re=>setTimeout(Re)))}if(!ae)try{await ne.flush()}catch(Y){L(Y)}try{ne.close()}catch{}if(ae||l&&!l())throw se.cerrar(),ae||new Error("parado");for(;_<
ye;)Te(new Float32Array(1024),new Float32Array(1024),1024);if(await se.acabar(),ae)throw ae;return $.datos=$.datos.concat(te),$}var ut=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),hi=e=>new TextEncoder().encode(e),ct=(...e)=>Uint8Array.
from(e),It=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,s)=>o.setUint16(s*2,w)),a},Ma=(...e)=>Qn(e),Qn=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},Et=(...e)=>{let a=new Uint8Array(e.reduce((w,s)=>w+s.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Sa=(e,...a)=>{let o=Et(...a);return Et(Ma(o.length+8),ut(e),
o)},fi=[65536,0,0,0,65536,0,0,0,1073741824],bn=48;function Kn({hz:e,desc:a,tam:o,partes:w,d:s={}}){let C=o.length,E=C*1024/e,l=Math.round(E*1e3),b=o.reduce((Z,j)=>Z+j,0),u=Math.round(b*8/Math.max(E,.1)),c=(Z,j)=>Et(ct(Z,
128,128,128,j.length),j),S=Sa("esds",Ma(0),c(3,Et(It(1),ct(0),c(4,Et(ct(64,21,0,0,0),Ma(Math.round(u*1.3),u),c(5,a))),c(6,ct(2))))),p=Math.ceil(C/bn),$=C%bn,T=[];p-($?1:0)>0&&T.push(1,bn,1),$&&T.push(p,$,1);let R=(Z,j)=>j?
Sa(Z,Sa("data",Ma(1,0),hi(j))):ct(),ye=Sa("udta",Sa("meta",Ma(0),Sa("hdlr",Ma(0,0),ut("mdirappl"),Ma(0,0),ct(0)),Sa("ilst",R("©nam",s.titulo),R("©ART",s.artista),R("©alb",s.album),R("©day",s.fecha)))),te=Z=>{let j=new Array(
p),O=Z;for(let y=0,L=0;y<p;y++){j[y]=O;for(let se=0;se<bn&&L<C;se++)O+=o[L++]}return Sa("moov",Sa("mvhd",Ma(0,0,0,1e3,l,65536),It(256,0),Ma(0,0,...fi,0,0,0,0,0,0,2)),Sa("trak",Sa("tkhd",Ma(7,0,0,1,0,l,0,0),It(0,0,256,0),
Ma(...fi,0,0)),Sa("mdia",Sa("mdhd",Ma(0,0,0,e,C*1024),It(21956,0)),Sa("hdlr",Ma(0,0),ut("soun"),Ma(0,0,0),ut("Sonido\0")),Sa("minf",Sa("smhd",Ma(0,0)),Sa("dinf",Sa("dref",Ma(0,1),Sa("url ",Ma(1)))),Sa("stbl",Sa("stsd",Ma(
0,1),Sa("mp4a",ct(0,0,0,0,0,0),It(1),Ma(0,0),It(2,16,0,0),Ma(e*65536),S)),Sa("stts",Ma(0,1,C,1024)),Sa("stsc",Ma(0,T.length/3,...T)),Sa("stsz",Ma(0,0,C),Qn(o)),Sa("stco",Ma(0,p),Qn(j)))))),ye)},ae=Sa("ftyp",ut("M4A "),Ma(
0),ut("M4A mp42isom")),_=ae.length+te(0).length+8;return new Blob([ae,te(_),Ma(b+8),ut("mdat"),...w],{type:"audio/mp4"})}var Hr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&
2147483648?o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function eo({hz:e,desc:a,cuadros:o,d:w={}}){let s=(Date.now()&2147483647)>>>0,C=[],E=0,l=(R,ye,te)=>{let ae=[];for(let y of te){let L=y.length;for(;L>=255;)ae.push(255),
L-=255;ae.push(L)}let _=new Uint8Array(27+ae.length+te.reduce((y,L)=>y+L.length,0)),Z=new DataView(_.buffer);_.set(ut("OggS")),_[5]=R,Z.setUint32(6,ye>>>0,!0),Z.setUint32(10,Math.floor(ye/4294967296),!0),Z.setUint32(14,s,
!0),Z.setUint32(18,E++,!0),_[26]=ae.length,_.set(ae,27);let j=27+ae.length;for(let y of te)_.set(y,j),j+=y.length;let O=0;for(let y=0;y<_.length;y++)O=(O<<8^Hr[(O>>>24^_[y])&255])>>>0;Z.setUint32(22,O,!0),C.push(_)},b=R=>ct(
R&255,R>>8&255,R>>16&255,R>>24&255),u=a&&a.length>=19?a[10]|a[11]<<8:312,c=R=>{let ye=hi(R);return Et(b(ye.length),ye)},S=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(R=>R[1]).map(R=>c(
R[0]+"="+R[1]));l(2,0,[Et(ut("OpusHead"),ct(1,2,u&255,u>>8),b(e),ct(0,0,0))]),l(0,0,[Et(ut("OpusTags"),c("Cabina"),b(S.length),...S)]);let p=[],$=0,T=0;return o.forEach((R,ye)=>{let te=Math.floor(R.length/255)+1;($+te>250||
p.length>=50)&&(l(0,T*960,p),p=[],$=0),p.push(R),$+=te,T++,ye===o.length-1&&l(4,T*960,p)}),new Blob(C,{type:"audio/ogg"})}var Fr=3,vi=90,$r=3*3600,Gr=-14,Qr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,yi=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,wi=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,Ei='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',Si=e=>`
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
  </div></div>`;function Wr(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((E,l)=>{let b=indexedDB.open("af-grabaciones",1);b.onerror=()=>l(b.error),b.onblocked=()=>l(new Error("ocupada")),b.
onupgradeneeded=()=>{b.result.createObjectStore("piezas",{keyPath:"id"}),b.result.createObjectStore("trozos",{keyPath:["id","k"]})},b.onsuccess=()=>{let u=b.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),
a=null},E(u)}}).catch(E=>{throw a=null,E})),s=async(E,l,b)=>{let u=await w();return new Promise((c,S)=>{let p=u.transaction(E,l),$=b(p);p.oncomplete=()=>c($&&$.result),p.onabort=p.onerror=()=>S(p.error||new Error("no se \
guardó"))})},C=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>o,pieza:E=>(o?Promise.resolve(e.piezas.set(E.id,E)):s(["piezas"],"readwrite",l=>l.objectStore("piezas").put(E))).catch(l=>{throw o=!0,e.piezas.set(E.
id,E),l}),trozo:(E,l)=>o?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):s(["piezas","trozos"],"readwrite",b=>(b.objectStore("trozos").put(E),b.objectStore("piezas").put(l))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await s(["piezas"],"readonly",l=>l.objectStore("piezas").getAll())}catch{}return E.filter(l=>!e.piezas.has(l.id)).concat([...e.piezas.values()])},async trozos(E){let l=[];try{l=await s(["trozos"],"readonly",
u=>u.objectStore("trozos").getAll(C(E)))}catch{}let b=[...e.trozos.values()].filter(u=>u.id===E&&!l.some(c=>c.k===u.k));return l.concat(b).sort((u,c)=>u.k-c.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
l=>{l.indexOf(E+":")===0&&e.trozos.delete(l)});try{await s(["piezas","trozos"],"readwrite",l=>(l.objectStore("trozos").delete(C(E)),l.objectStore("piezas").delete(E)))}catch{}}}}var Yt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Xt=e=>e.reduce((a,[o,w])=>a+w-o,0);function ao(e,a,o){let w=[],s=0;for(let[C,E]of e){let l=Math.max(a-s,0),
b=Math.min(o-s,E-C);b>l&&w.push([C+l,C+b]),s+=E-C}return w}var gi=e=>e.reduce((a,[o,w])=>{let s=a[a.length-1];return w>o&&(s&&s[1]===o?s[1]=w:a.push([o,w])),a},[]);function Ai(e){let{$:a,I:o,O:w,recordar:s}=e,C=Wr(),E=(i,V)=>{
i.textContent!==V&&(i.textContent=V)},l=null,b="vivo",u=null,c=[],S=new WeakSet,p=!1;async function $(){if(!(p||l)){p=!0;try{await T()}finally{p=!1}}}async function T(){e.faltar("");let i=await R();if(!i)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let V=e.yo();if(!V.flujo&&!V.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?ye(i):e.esperarVoz(
()=>ye(i))}async function R(){let i=e.motor(),V=await Wn(i.sampleRate);if(V)return{ctx:i,f:V,hz:i.sampleRate};let me=await Wn(48e3);if(!me)return null;try{return u=u||new AudioContext({sampleRate:48e3}),{ctx:u,f:me,hz:48e3,
puente:!0}}catch{return null}}function ye(i){let V=3,me=0;e.mesa().cerrar();let h=()=>{clearTimeout(me),e.pronto(!1),e.cerrarHoja()},z=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(z?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(z?[["Abri\
r mi micrófono",()=>{h(),e.habla(),$()}]]:[]).concat([["Todavía no",h]]));let B=()=>{if(a("hoja").hidden){e.pronto(!1);return}let K=a("cuenta");K&&(K.textContent=V),V-- >0?me=setTimeout(B,1e3):(h(),te(i))};B()}async function te({
ctx:i,f:V,hz:me,puente:h}){let z=new Date;e.faltar(""),e.motor(),h&&i.resume().catch(()=>{});try{if(!S.has(i)){let K=URL.createObjectURL(new Blob([Qr],{type:"text/javascript"}));await i.audioWorklet.addModule(K),URL.revokeObjectURL(
K),S.add(i)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let B=l={p:{id:"g"+z.getTime().toString(36),creada:z.getTime(),late:Date.now(),estado:"graba",
f:V,hz:me,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};B.mide=Zn(V,me),B.cada=Math.round(Fr/it(V,me)),_(B),B.nodo=
new AudioWorkletNode(i,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),B.nodo.port.onmessage=K=>{if(K.data==="fin"){B.fin&&B.fin();return}if(!B.
cerrado){B.mide.poner(K.data);try{B.com.poner(K.data)}catch(W){Z(B,W)}}},B.nada=i.createGain(),B.nada.gain.value=0,B.de=h?i.createMediaStreamSource(e.chorro()):e.nodo(),B.de.connect(B.nodo),B.nodo.connect(B.nada),B.nada.
connect(i.destination),e.fase("graba"),B.nodo.port.postMessage(1),e.atras.abrir(ae),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),C.pieza(B.p).catch(()=>j(B)),e.despierta(),e.pintar()}
let ae=()=>(Y(),!1),_=i=>{i.com=Jn(i.p.f,i.p.hz,(V,me)=>{me&&!i.p.desc&&(i.p.desc=me),i.tam.push(V.length),i.buf.push(V),i.buf.length>=i.cada&&O(i)},V=>Z(i,V))};function Z(i,V){i.mal||l!==i||(i.mal=String(V&&V.message||V),
L().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function j(i){i.avisado||(i.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, \
pero no cierres la página hasta guardarla en la radio."))}function O(i){let V=i.buf.length;if(!V)return i.cola;for(;i.mide.pico.length<i.van+V;)i.mide.pico.push(0),i.mide.fuerza.push(0);let me=i.van,h={id:i.p.id,k:i.k++,
d:me,b:new Blob(i.buf),tam:Uint16Array.from(i.tam.slice(me,me+V)),pico:Uint8Array.from(i.mide.pico.slice(me,me+V)),fuerza:Float32Array.from(i.mide.fuerza.slice(me,me+V))};i.buf=[],i.van+=V,i.p.n=i.van,i.p.late=Date.now(),
i.lista||(i.p.tramos[i.p.tramos.length-1][1]=i.van);let z=Object.assign({},i.p,{tramos:i.p.tramos.map(B=>B.slice())});return i.cola=i.cola.then(()=>C.trozo(h,z)).catch(()=>{C.enMemoria(h),j(i)}),i.cola}let y=()=>{if(!l)return 0;
let i=l.p.tramos,V=l.pausa?0:l.mide.pico.length-i[i.length-1][1];return(Xt(i)+Math.max(0,V))*it(l.p.f,l.p.hz)};async function L(){let i=l;if(i){if(i.pausa){for(;l===i&&!i.lista;)await new Promise(V=>setTimeout(V,40));return}
i.pausa=!0,i.cancion=!!e.mesa().cancion(),i.cancion&&e.mesa().alternar(),e.pintar(),sa(),await new Promise(V=>{i.fin=V,i.nodo.port.postMessage(0),setTimeout(V,400)}),i.fin=null,i.cerrado=!0;try{await i.com.acabar()}catch{}
i.mide.pico.length=i.mide.fuerza.length=Math.min(i.mide.pico.length,i.tam.length),O(i),i.p.tramos[i.p.tramos.length-1][1]=i.van,i.p.tramos=gi(i.p.tramos),i.p.tramos.length||(i.p.tramos=[[0,0]]),i.quitado=[],await i.cola,
i.lista=!0,sa(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function se(){let i=l;if(!i||!i.pausa||!i.lista)return;De(),e.faltar("");let V=e.yo();if(!V.mudo&&(!V.flujo||Date.now()-
V.conSenal>1500)&&!await e.abrirMic(!0))return l!==i?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(l!==i)return;let me=i.tam.
length,h=i.mide=Zn(i.p.f,i.p.hz);h.pico=new Array(me).fill(0),h.fuerza=new Array(me).fill(0),_(i),i.p.tramos.push([me,me]),i.pausa=i.lista=i.cerrado=!1,i.mal="",i.quitado=[],e.motor(),i.nodo.port.postMessage(1),i.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),i.cancion=!1,e.despierta(),e.pintar(),sa()}function Te(i){let V=l;if(!V||!V.lista)return;De();let me=Math.round(i/it(V.p.f,V.p.hz)),h=V.p.tramos,z=Xt(h);V.quitado.push(h),V.p.tramos=
ao(h,0,Math.max(0,z-me)),V.p.tramos.length||(V.p.tramos=[[0,0]]),C.pieza(Object.assign({},V.p)).catch(()=>{}),sa(),e.pintar()}function ne(){let i=l;!i||!i.quitado.length||(De(),i.p.tramos=i.quitado.pop(),C.pieza(Object.assign(
{},i.p)).catch(()=>{}),sa(),e.pintar())}async function Y(){let i=l;if(!i||(await L(),l!==i))return;let V=y();if(V>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Yt(V)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),se()}],["Sí, terminar",()=>{e.cerrarHoja(),qe(i)},"fuerte"]]);return}qe(i)}async function qe(i){De(),l=null,e.atras.cerrar(ae);try{i.de.disconnect(i.nodo),i.nodo.disconnect(),i.nada.
disconnect()}catch{}i.com.cerrar();let V=Xt(i.p.tramos)*it(i.p.f,i.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),sa(),V<.5){await C.borrar(i.p.id),e.contarle("No quedó nada grabado.");
return}i.p.estado="lista",i.p.tipo=V<=vi?"jingle":"programa",await C.pieza(i.p).catch(()=>{}),await je(),Qe(i.p)}function Fe(){!l||l.pausa||!e.movil||e.sigueFuera()||(l.sola=!0,L())}function Re(){!l||!l.sola||(l.sola=!1,
e.contarle("La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function ia(){!l||l.pausa||(l.sola=document.hidden,L(),e.contarle("El micrófono se cortó y la grabación quedó en pa\
usa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let Oe=null;function De(){let i=Oe;if(i){Oe=null,clearInterval(i.t),i.a.pause();try{i.g.disconnect(),i.l.disconnect()}catch{}URL.revokeObjectURL(i.u),
sa()}}function Ie(i,V,me,h,z){De();let B=e.motor(),K=new Audio(URL.createObjectURL(i)),W=B.createGain(),Me=B.createDynamicsCompressor();Me.threshold.value=-2,Me.knee.value=0,Me.ratio.value=20,Me.attack.value=.002,Me.release.
value=.1,W.gain.value=Math.pow(10,(h||0)/20),B.createMediaElementSource(K).connect(W),W.connect(Me),Me.connect(e.casa());let g=Oe={a:K,g:W,l:Me,u:K.src,t:0},t=()=>{Oe===g&&(De(),z&&z(null))};return K.onended=K.onerror=t,
K.onloadedmetadata=()=>{V>0&&(K.currentTime=V)},g.t=setInterval(()=>{Oe===g&&(K.currentTime>=me-.02&&K.currentTime>V?t():z&&z(K.currentTime))},40),K.play().catch(t),sa(),g}async function oe(i){let V=await C.trozos(i.id);
if(!V.length&&i.n>0&&(await new Promise(k=>setTimeout(k,400)),V=await C.trozos(i.id),!V.length))throw new Error("no se pudo leer");let me=[],h=[],z=[],B=[];for(let k of V){B.push(me.length);for(let I=0;I<k.tam.length;I++)
me.push(k.tam[I]),h.push(k.pico[I]),z.push(k.fuerza[I])}let K=gi(i.tramos.map(([k,I])=>[Math.min(k,me.length),Math.min(I,me.length)]));!K.length&&me.length&&(K=i.tramos=[[0,me.length]]);let W=k=>[].concat(...K.map(([I,re])=>k.
slice(I,re))),Me=-1,g=null,t=null;async function*d(k,I){let re=Math.max(0,B.findIndex((Q,F)=>k<(F+1<B.length?B[F+1]:me.length)));for(let Q=k;Q<I;Q++){for(;re+1<B.length&&Q>=B[re+1];)re++;if(Me!==re){g=new Uint8Array(await V[re].
b.arrayBuffer()),t=[0];for(let X of V[re].tam)t.push(t[t.length-1]+X);Me=re}let F=Q-B[re];yield g.subarray(t[F],t[F+1])}}function A(k){let I=[];for(let[re,Q]of k)V.forEach((F,X)=>{let pe=Math.max(re,B[X]),Ae=Math.min(Q,B[X]+
F.tam.length);if(Ae<=pe)return;let de=0,ce=0;for(let Ze=0;Ze<Ae-B[X];Ze++)Ze<pe-B[X]&&(de+=F.tam[Ze]),ce+=F.tam[Ze];I.push(F.b.slice(de,ce))});return I}return{p:i,tam:me,tramos:K,pico:W(h),fuerza:W(z),cuadros:d,partes:A,
seg:it(i.f,i.hz)}}let Pe=i=>({titulo:i.titulo||Xe(i),artista:i.tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:i.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(i.creada-new Date(i.creada).getTimezoneOffset()*
6e4).toISOString().slice(0,10)});async function Se(i,V,me){let{f:h,hz:z,desc:B}=i.p;if(h==="m4a")return Kn({hz:z,desc:B,tam:[].concat(...V.map(([W,Me])=>i.tam.slice(W,Me))),partes:i.partes(V),d:me});let K=[];for(let[W,Me]of V)
for await(let g of i.cuadros(W,Me))K.push(g.slice());return eo({hz:z,desc:B,cuadros:K,d:me})}async function la(i,V,me,h,z){let B=ao(i.tramos,V,me),K=Pe(i.p),{f:W,hz:Me,desc:g}=i.p;if(Math.abs(h)<1.2)return Se(i,B,K);let t=await bi(
{f:W,hz:Me,desc:g,tramos:B,gana:Math.pow(10,h/20),cuadros:i.cuadros,alir:z});return W==="m4a"?Kn({hz:Me,desc:t.desc||g,tam:t.tam,partes:t.datos,d:K}):eo({hz:Me,desc:t.desc||g,cuadros:t.datos,d:K})}let Xe=i=>{let V=new Date(
i.creada),me=V.toLocaleDateString("es-US",{day:"numeric",month:"long"});return i.tipo==="jingle"?"Jingle del "+me+", "+V.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.
trim()||"Programa del "+me},ie=null,Ve=0,$e=0,Ge=0,P=new Map,we=null,_e=0;a("ficha").addEventListener("click",i=>{Date.now()-_e<450&&(_e=Date.now(),i.stopPropagation(),i.preventDefault())},!0);async function Qe(i){i.tipo||
(i.tipo=Xt(i.tramos)*it(i.f,i.hz)<=vi?"jingle":"programa");let V;try{V=await oe(i)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}
if(ie=V,we=null,!ie.pico.length){ie=null,e.contarle("Esa grabación está vacía."),await C.borrar(i.id),je();return}i.silencio==null&&(i.silencio=!0),i.pareja==null&&(i.pareja=!0),i.mano==null&&(i.mano=!0),Ge=0,i.corte?
[Ve,$e]=i.corte:G(),a("f-nombre").value=i.titulo||Xe(i),a("ficha").hidden=!1,_e=Date.now(),e.tapar(!0),e.atras.abrir(fe),a("f-cuerpo").scrollTop=0,le(),requestAnimationFrame(Ue),a("f-x").focus({preventScroll:!0})}let G=()=>{
[Ve,$e]=ie.p.silencio?mi(ie.pico,ie.seg):[0,ie.pico.length]},be=()=>{if(!ie.p.pareja)return 0;let i=Xn(ie.fuerza,ie.seg,Ve,$e);return i<-60?0:Math.max(-12,Math.min(18,Gr-i))};function fe(){if(!a("ficha").hidden){if(De(),
ie){ie.p.titulo=a("f-nombre").value.trim();let i=P.get(ie.p.id);(!i||i.mal)&&C.pieza(ie.p).catch(()=>{})}ie=null,we=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(fe)}}function le(){if(!ie)return;let i=ie.p,V=P.get(
i.id),me=($e-Ve)*ie.seg;E(a("f-dura")," de "+Yt(me)),E(a("f-va"),Yt(Math.max(0,Ge-Ve)*ie.seg)),a("f-silen").checked=i.silencio,a("f-pareja").checked=i.pareja,a("f-suena").checked=!!i.suena,a("f-mano").checked=!!i.mano,a(
"f-jingle").hidden=i.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.tipo===i.tipo))),a("f-oye").innerHTML=
Oe?o.pausa:o.play;let h=ie.pico.length;[["f-de",Ve],["f-a",$e]].forEach(([W,Me])=>{let g=a(W);g.style.left=Me/h*100+"%",g.setAttribute("aria-valuemin",0),g.setAttribute("aria-valuemax",Math.round(h*ie.seg)),g.setAttribute(
"aria-valuenow",Math.round(Me*ie.seg)),g.setAttribute("aria-valuetext",Yt(Me*ie.seg))}),a("f-aqui").style.left=Math.max(Ve,Ge)/h*100+"%";let z=!!V&&!V.mal;a("f-cuerpo").dataset.ocupada=String(z);let B=a("f-guarda");B.disabled=
z,E(B,z?"Guardando…":V?"Intentar otra vez":"Guardar en la radio");let K=a("f-dice");K.hidden=!V,V&&(E(K,V.t),K.dataset.tono=V.mal?"mal":""),a("f-prog").hidden=!z,z&&(a("f-prog").firstChild.style.transform=`scaleX(${V.n||
0})`)}function Ue(){if(!ie)return;let i=a("f-pinta"),V=i.clientWidth,me=i.clientHeight,h=Math.min(window.devicePixelRatio||1,2),z=i.getContext("2d");i.width=V*h,i.height=me*h,z.setTransform(h,0,0,h,0,0);let B=ie.pico.length,
K=Math.max(1,Math.floor(V/4)),W=B/K;for(let Me=0;Me<K;Me++){let g=0;for(let A=Math.floor(Me*W);A<Math.max(Math.floor(Me*W)+1,Math.floor((Me+1)*W))&&A<B;A++)ie.pico[A]>g&&(g=ie.pico[A]);let t=Math.max(2,Math.pow(Math.max(
0,(Yn(g)+48)/48),1.3)*(me-8)),d=(Me+.5)*W;z.fillStyle=d>=Ve&&d<=$e?"#ffb347":"rgba(251,238,214,.2)",z.fillRect(Me*4+.5,(me-t)/2,3,t)}}let r=()=>{ie.p.corte=[Ve,$e],Ge=Math.max(Ve,Math.min($e,Ge)),le(),Ue()};function D(i,V){
let me=Math.max(1,Math.round(.4/ie.seg));V=Math.round(Math.max(0,Math.min(ie.pico.length,V))),i==="f-de"?Ve=Math.min(V,$e-me):$e=Math.max(V,Ve+me),Ve=Math.max(0,Ve),De(),r()}["f-de","f-a"].forEach(i=>{let V=a(i);V.addEventListener(
"pointerdown",me=>{if(!ie||me.button)return;me.preventDefault(),V.focus({preventScroll:!0});try{V.setPointerCapture(me.pointerId)}catch{}let h=a("f-onda").getBoundingClientRect(),z=K=>D(i,(K.clientX-h.left)/h.width*ie.pico.
length),B=()=>{V.removeEventListener("pointermove",z)};V.addEventListener("pointermove",z),V.addEventListener("pointerup",B,{once:!0}),V.addEventListener("pointercancel",B,{once:!0})}),V.addEventListener("keydown",me=>{let h={
ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[me.key];!ie||!h||(me.preventDefault(),D(i,(i==="f-de"?Ve:$e)+h/ie.seg))})}),a("f-onda").addEventListener("click",i=>{if(!ie||i.target.closest(".cb-tope"))return;let V=a("\
f-onda").getBoundingClientRect();Ge=Math.max(Ve,Math.min($e,(i.clientX-V.left)/V.width*ie.pico.length));let me=!!Oe;De(),le(),me&&U()});async function U(){if(!ie)return;if(Oe){De(),le();return}let i=ie;we||(we=await Se(i,
i.tramos,{})),ie===i&&((Ge<Ve||Ge>=$e-2)&&(Ge=Ve),Ie(we,Ge*i.seg,$e*i.seg,be(),V=>{ie===i&&(Ge=V==null?Ve:V/i.seg,le())}),le())}a("f-oye").onclick=U,a("f-desde").onclick=()=>ie&&D("f-de",Ge),a("f-hasta").onclick=()=>ie&&
D("f-a",Ge),a("f-silen").onchange=i=>{ie.p.silencio=i.target.checked,De(),G(),r(),i.target.checked&&(ie.p.corte=null)},a("f-pareja").onchange=i=>{ie.p.pareja=i.target.checked,De(),le()},a("f-suena").onchange=i=>{ie.p.suena=
i.target.checked},a("f-mano").onchange=i=>{ie.p.mano=i.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(i=>{i.onclick=()=>{let V=a("f-nombre"),me=Xe(ie.p);ie.p.tipo=i.dataset.tipo,(!V.value.trim()||V.value===
me)&&(V.value=Xe(ie.p)),le()}}),a("f-nombre").oninput=i=>{ie&&(ie.p.titulo=i.target.value.trim())},a("f-x").onclick=()=>fe(),window.addEventListener("resize",()=>{ie&&Ue()}),a("f-guarda").onclick=()=>{ie.p.titulo=a("f-no\
mbre").value.trim()||Xe(ie.p),ue(ie,Ve,$e,be())},a("f-baja").onclick=async()=>{let i=ie,V=be(),me=Ve,h=$e;ie.p.titulo=a("f-nombre").value.trim()||Xe(ie.p),E(a("f-baja"),"Preparando…");try{let z=await la(i,me,h,V),B=document.
createElement("a");B.href=URL.createObjectURL(z),B.download=i.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(i.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(B),B.click(),B.remove(),setTimeout(()=>URL.revokeObjectURL(
B.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let v=(i,V)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recup\
erar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),ie&&ie.p.id===i.id){let me=C;fe(),await me.borrar(i.id)}else await C.borrar(i.id);await je(),V&&V()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>v(
ie.p),a("f-otra").onclick=()=>v(ie.p,()=>{ca("grabar"),$()});async function ue(i,V,me,h){let z=i.p;if(P.has(z.id)&&!P.get(z.id).mal)return;let B={t:"Preparando el sonido…",n:0,mal:!1};P.set(z.id,B),C.pieza(z).catch(()=>{}),
De();let K="",W=(Me,g)=>{B.t=Me,B.n=g,ie&&ie.p.id===z.id&&le(),e.programas().pintar()};W(B.t,0);try{B.blob||(B.blob=await la(i,V,me,h,A=>W("Preparando el sonido… "+Math.round(A*100)+" %",A*.3)));let Me=e.programas(),g=(me-
V)*i.seg,t=await Me.subir({blob:B.blob,tipo:z.tipo,titulo:z.titulo,artista:Pe(z).artista,creada:z.creada,ext:z.f,segundos:g,alir:(A,k)=>W(k||"Subiendo a la radio… "+Math.round(A*100)+" %",.3+A*.7)});e.guardada({creada:z.
creada,id:t.id,s:g}),z.tipo==="jingle"&&(z.suena&&await Me.entreCanciones(t,!0).catch(()=>{K=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),z.mano&&e.mesa().ponerSep({id:t.id,t:z.titulo,a:"Tuyo",s:Math.
round(g),k:""}));let d=ie&&ie.p.id===z.id;d&&fe(),await C.borrar(z.id),P.delete(z.id),await je(),Me.guardado(t,z,d&&!e.yo().aire,K)}catch(Me){B.mal=!0,W(Me&&Me.cerrada?"Para guardarla, entra al panel de la radio en este \
navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en est\
e equipo: intenta otra vez.",0),Me&&Me.cerrada&&e.programas().entrar()}}let he=0;async function je(){let i=await C.piezas(),V=Date.now(),me=!1;for(let h of i)if(h.estado==="graba"&&!(l&&l.p.id===h.id)){if(V-h.late<2e4){clearTimeout(
he),he=setTimeout(je,21e3);continue}h.estado="lista",h.cortada=me=!0,await C.pieza(h).catch(()=>{})}return me&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",
!0),c=i.filter(h=>h.estado==="lista").sort((h,z)=>z.creada-h.creada),e.programas().pintar(),sa(),c}function ca(i){b=i,document.getElementById("cb").dataset.para=i,a("para").querySelectorAll("[data-para]").forEach(V=>V.setAttribute(
"aria-pressed",String(V.dataset.para===i))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(i=>{i.onclick=()=>ca(i.dataset.para)});function sa(){let i=l,V=a("g-pausa");if(V.hidden=!i,a("pausa").
hidden=!i||!i.pausa||!i.lista,!i)return;let me=String(i.pausa);V.dataset.cerrado!==me&&(V.dataset.cerrado=me,V.firstChild.innerHTML=i.pausa?o.punto:o.pausa),E(V.querySelector("b"),i.pausa?"Seguir":"Grabando"),E(V.querySelector(
"small"),i.pausa?"Llevas "+Yt(Math.floor(y())):"Toca para pausar"),V.disabled=i.pausa&&!i.lista,a("g-dev").hidden=!i.quitado.length;let h=a("g-oir");h.dataset.va!==String(!!Oe)&&(h.dataset.va=String(!!Oe),h.innerHTML=(Oe?
o.pausa:o.play)+(Oe?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>da(),a("g-dev").onclick=ne,a("pausa").querySelectorAll("[data-quita]").forEach(i=>{i.onclick=()=>Te(Number(i.dataset.quita))}),a("g-oir").onclick=async()=>{
let i=l;if(!i||!i.lista)return;if(Oe){De();return}let V=await oe(i.p),me=V.pico.length,h=Math.max(0,me-Math.round(8/V.seg)),z=await Se(V,ao(V.tramos,h,me),{});l===i&&i.pausa&&Ie(z,0,1e9,0)},setInterval(()=>{if(l&&!l.pausa&&
y()>$r){let i=l;e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),L().then(()=>{l===i&&qe(i)})}l&&l.lista&&Date.now()-l.latio>8e3&&(l.latio=l.p.late=Date.now(),C.pieza(Object.assign({},
l.p)).catch(()=>{}))},1e3),je(),sa();let da=()=>l&&l.pausa?se():L();return{empezar:$,terminar:Y,alternar:da,sale:Fe,vuelve:Re,corte:ia,refrescar:je,dura:y,abrir:i=>{let V=c.find(me=>me.id===i);V&&Qe(V)},borrar:v,para:()=>b,
elegir:ca,graba:()=>!!l,enPausa:()=>!!l&&l.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[...P.values()].some(i=>!i.mal),tecla:i=>i.key!=="Escape"||a("ficha").hidden?!1:(fe(),!0),piezas:()=>c.map(i=>({id:i.id,t:i.titulo||
Xe(i),creada:i.creada,s:(i.corte?i.corte[1]-i.corte[0]:Xt(i.tramos))*it(i.f,i.hz),cortada:!!i.cortada,trabajo:P.get(i.id)||null})),pintar:sa,_:()=>({para:b,va:l&&{f:l.p.f,hz:l.p.hz,n:l.tam.length,pausa:l.pausa,lista:l.lista,
tramos:l.p.tramos,mal:l.mal},z:ie&&{a:Ve,b:$e,n:ie.pico.length,gana:be(),volumen:Xn(ie.fuerza,ie.seg,Ve,$e)},piezas:c.length,sinDisco:C.sinDisco()})}}var Ti=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var gn=40,Bt=48e3,to=24e3,ji={codec:"opus",sampleRate:Bt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:gn*1e3}},Mi=null,qi=()=>Mi||(Mi=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(ji),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Bt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),Li=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},zi=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},vn=256;function xi(e,a){let o=e/a;if(o===1)return b=>b;let w=Math.min(1,a/e)*.9,s=Math.ceil(10/w),C=new Float32Array(2*s*(vn+1));for(let b=0;b<=vn;b++)for(let u=0;u<2*s;u++){let c=u-
s+1-b/vn,S=Math.PI*w*c;C[b*2*s+u]=Math.abs(c)<s?w*(S?Math.sin(S)/S:1)*(.5+.5*Math.cos(Math.PI*c/s)):0}let E=new Float32Array(s-1),l=s-1;return b=>{let u=new Float32Array(E.length+b.length);u.set(E),u.set(b,E.length);let c=new Float32Array(
Math.max(0,Math.ceil((u.length-s-l)/o)));for(let $=0;$<c.length;$++){let T=l+$*o,R=Math.floor(T),ye=Math.round((T-R)*vn)*2*s,te=R-s+1,ae=0;for(let _=0;_<2*s;_++)ae+=u[te+_]*C[ye+_];c[$]=ae}let S=l+c.length*o,p=Math.floor(
S)-s+1;return E=u.slice(p),l=S-p,c}}var Pi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),Zr=[-1,-1,-1,-1,2,4,6,8];function Di(e,a){let o=Pi[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+Zr[a&7]))}function Yr(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let s=Pi[a.i],C=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,E=0;C<0&&(E=8,C=-C),C>=s&&(E|=4,C-=s),C>=s>>1&&(E|=2,C-=s>>1),C>=s>>2&&(E|=1),Di(a,E),o[3+(w>>1)]|=w&1?E<<4:E}return o}function Xr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let s=e[3+(w>>1)];Di(a,w&1?s>>4:s&15),o[w]=a.v/32768}return o}var Ci=null,ki=null,_i=e=>(ki!==
e&&(ki=e,Ci=e.audioWorklet.addModule(URL.createObjectURL(new Blob([Ti],{type:"text/javascript"})))),Ci);async function Oi(e,a,o){await _i(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),s={v:0,i:0},C=!1,E=!1,l=null,b=!1,u=0,c=null,S=new Float32Array(0),p=()=>{c=xi(e.sampleRate,E&&!b?Bt:to),S=new Float32Array(0)};return w.port.onmessage=({data:$})=>{if(!C||!c)return;let T=E&&!b,R=(T?Bt:to)*gn/1e3,
ye=c($),te=new Float32Array(S.length+ye.length);te.set(S),te.set(ye,S.length);let ae=0;for(;ae+R<=te.length;ae+=R){let _=te.slice(ae,ae+R);if(!T){o({opus:!1,datos:Yr(_,s)});continue}(!l||l.state!=="configured")&&(l=new AudioEncoder(
{output:j=>{let O=new Uint8Array(j.byteLength);j.copyTo(O),C&&o({opus:!0,datos:O})},error:()=>{b=!0,p()}}),l.configure(ji));let Z=new AudioData({format:"f32-planar",sampleRate:Bt,numberOfFrames:R,numberOfChannels:1,timestamp:u+=
gn*1e3,data:_});l.encode(Z),Z.close()}S=te.slice(ae)},a.connect(w),w.connect(e.destination),{pon($,T){$===C&&T===E||(E=T,C=$,$&&p(),w.port.postMessage($))},quita(){C=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),l&&l.state!=="closed"&&l.close()}}}async function Ri(e,a){await _i(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},s=null,C=0;o.connect(a);let E=(l,b)=>{let u=(w[b]||
(w[b]=xi(b,e.sampleRate)))(l);o.port.postMessage(u,[u.buffer])};return{llega(l){if(!l.opus)return E(Xr(l.datos),to);typeof AudioDecoder=="function"&&((!s||s.state!=="configured")&&(s=new AudioDecoder({output:b=>{let u=new Float32Array(
b.numberOfFrames),c=b.sampleRate;b.copyTo(u,{planeIndex:0,format:"f32-planar"}),b.close(),E(u,c)},error:()=>{}}),s.configure({codec:"opus",sampleRate:Bt,numberOfChannels:1})),s.decode(new EncodedAudioChunk({type:"key",timestamp:C+=
gn*1e3,data:l.datos})))},quita(){o.disconnect(),s&&s.state!=="closed"&&s.close()}}}var Kr={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},es=1500,as=12e3;function ts(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
s=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),C=s.exec(e),E={};(C&&C[1]||"").split(";").forEach(b=>{let[u,c]=b.trim().split("=");u&&(E[u]=c)}),Object.assign(E,a);let l="a=fmtp:"+w+" "+Object.keys(E).map(b=>b+"="+E[b]).join("\
;");return C?e.replace(s,l):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+l)}var ns={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Ni(e){let a=new Map,o=null,w=null,s=!1,C=0,E=0,l=0,b=!0,u=0,c=!1,S=!1,p=null,$="",T=0,R=Array.from(crypto.getRandomValues(new Uint8Array(8)),r=>r.toString(
16).padStart(2,"0")).join(""),ye=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",te=r=>{w&&w.readyState===1&&w.send(JSON.stringify(r))},ae=(r,D)=>te({t:"r",a:r,r:D}),_=()=>[...a.values()].filter(r=>r.dentro);function Z(r){
r&&o&&r.codigo===o.codigo&&w||(o=r,c=!1,j(),r&&O(),e.cambio())}function j(){clearTimeout(l);let r=w;if(w=null,s=!1,r){r.onclose=r.onmessage=null;try{r.close()}catch{}}}async function O(r){if(clearTimeout(l),!o||(u=await qi(),
!o||w))return;let D;try{D=new WebSocket(ye())}catch{return y()}w=D,D.binaryType="arraybuffer",E=Date.now(),D.onopen=()=>te({t:"hola",soy:"cabina",codigo:o.codigo,llave:o.llave,equipo:R,toma:!!r,dentro:_().map(U=>U.id)}),
D.onmessage=({data:U})=>{if(E=Date.now(),w!==D||U===".")return;if(typeof U!="string"){Qe(new Uint8Array(U));return}let v;try{v=JSON.parse(U)}catch{return}L(v)},D.onclose=U=>{w===D&&(w=null,s=!1,!c&&o&&y(U.code===1012?250:
0),e.cambio())}}let y=r=>{clearTimeout(l),l=setTimeout(O,r||Math.min(15e3,500*Math.pow(1.8,C++)))};function L(r){if(r.t==="hola")s=!0,C=0,b=r.pagina,Y(!0),Te="",_().forEach(D=>{D.dicho=""}),e.cambio();else if(r.t==="gent\
e")qe(r.gente);else if(r.t==="salio")Oe(r.id,"se fue");else if(r.t==="pagina")b=r.si;else if(r.t==="r"){let D=a.get(r.de);D&&P(D,r.r||{})}else r.t==="no"&&(r.porque==="hay-otra"||r.porque==="otra"?(c=!0,r.porque==="otra"&&
[...a.keys()].forEach(D=>Oe(D,""))):(o=null,e.vencida()),e.cambio())}let se=null,Te="",ne=()=>_().length>0||e.yo().fase!=="lista";function Y(r){let D=ne();(r||D!==se)&&(se=D,te({t:"ocupada",si:D}))}function qe(r){let D=new Set(
r.map(U=>U.id));r.forEach(U=>{let v=a.get(U.id),ue=!v;v||(v={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,v)),Object.assign(v,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!v.dentro?Re(v):ue&&e.llego(v)}),a.forEach(U=>{D.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function Fe(r){let D=a.get(r);if(!(!D||D.dentro)){if(_().length>=4){e.lleno();return}te({t:"deja",id:r}),Re(D),e.cambio()}}function Re(r){r.dentro=!0,r.sin=Date.now(),e.motor(),De(r),Y(),e.anota("invita\
do",{id:r.id,n:r.nombre,si:!0}),!r.pc&&(ie(r),G())}function ia(r){te({t:"saca",id:r}),Oe(r,"")}function Oe(r,D){let U=a.get(r);if(U){if(a.delete(r),la(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("\
invitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,D&&e.seFue(U);let v=U.son;v&&(v.suave(v.vol,0,.05),setTimeout(()=>{[v.entra,v.grave,v.pareja,v.vol,v.puerta,v.fuera,v.mezcla,v.limite].forEach(ue=>{
try{ue.disconnect()}catch{}}),a.forEach(ue=>{if(ue.son)try{v.vol.disconnect(ue.son.mezcla)}catch{}}),_e(U);try{e.nodos().maestro.disconnect(v.fuera)}catch{}try{e.nodos().intimo.disconnect(v.mezcla)}catch{}v.velo&&(v.velo.
srcObject=null)},300))}!_().length&&S&&e.solo(),Y(),G(),e.cambio()}}function De(r){if(r.son)return;let D=e.nodos(),{ctx:U}=D,v=r.son={entra:D.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:D.G(
r.vol/100),puerta:D.G(0),fuera:D.G(1),mezcla:D.G(1),limite:D.limitador(),mide:U.createAnalyser(),porPagina:D.G(1),porDirecto:D.G(1),suave:(ue,he,je=.03)=>ue.gain.setTargetAtTime(he,U.currentTime,je)};v.grave.type="highpa\
ss",v.grave.frequency.value=80,v.pareja.threshold.value=-26,v.pareja.knee.value=14,v.pareja.ratio.value=3,v.pareja.attack.value=.005,v.pareja.release.value=.25,v.mide.fftSize=1024,v.porDirecto.connect(v.entra),v.porPagina.
connect(v.entra),v.entra.connect(v.grave),v.grave.connect(v.pareja),v.pareja.connect(v.vol),v.vol.connect(v.mide),v.vol.connect(v.puerta),v.puerta.connect(D.bus),v.vol.connect(D.casa),D.maestro.connect(v.fuera),v.fuera.connect(
v.mezcla),D.intimo.connect(v.mezcla),v.mezcla.connect(v.limite),a.forEach(ue=>{ue!==r&&ue.son&&ue.dentro&&(v.vol.connect(ue.son.mezcla),ue.son.vol.connect(v.mezcla))}),v.sale=U.createMediaStreamDestination(),v.limite.connect(
v.sale),Ie()}function Ie(){let r=e.nodos(),D=e.yo();r&&(_().forEach(U=>{let v=U.son;v&&(v.suave(v.puerta,U.aire&&!S?1:0,.015),v.suave(v.fuera,S?.3:1,.2))}),r.intimo.gain.setTargetAtTime(S||D.fase==="lista"&&D.mudo?1:0,r.
ctx.currentTime,.015),r.musica.gain.setTargetAtTime(S?.3:1,r.ctx.currentTime,.2))}function oe(r){S!==r&&(S=r,Ie(),e.anota("privado",{si:r}),G(),e.cambio())}function Pe(r,D){let U=a.get(r);!U||U.aire===D||(U.aire=D,Ie(),e.
anota("invitado-mic",{id:r,n:U.nombre,si:D}),G(),e.cambio())}function Se(r,D){let U=a.get(r);U&&(U.vol=D,U.son&&U.son.suave(U.son.vol,D/100))}function la(r){let D=r.pc;if(r.pc=null,r.directo=!1,clearTimeout(r.reloj),D){D.
onconnectionstatechange=D.ontrack=D.onicecandidate=null;try{D.close()}catch{}}if(r.src){try{r.src.disconnect()}catch{}r.src=null}r.cuadros=null,Xe(r)}function Xe(r){let D=r.camara&&r.cuadros||null;r.imagen!==D&&(r.imagen=
D,e.cambio())}function ie(r){if(la(r),!r.dentro||!s)return;let D=r.intentos=r.intentos%9e3+1,U=r.son,v;try{v=new RTCPeerConnection(Kr)}catch{return}r.pc=v,r.intento=D,r.espera=[],r.lista=!1,r.naciste=Date.now(),v.onicecandidate=
je=>{je.candidate&&r.pc===v&&ae(r.id,{k:"camino",n:D,c:je.candidate.toJSON()})},v.ontrack=({track:je})=>{let ca=new MediaStream([je]);if(je.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=ca,
U.velo.play().catch(()=>{}),r.src)try{r.src.disconnect()}catch{}r.src=e.nodos().ctx.createMediaStreamSource(ca),r.src.connect(U.porDirecto)}else r.cuadros=ca,Xe(r)},v.onconnectionstatechange=()=>{if(r.pc!==v)return;let je=v.
connectionState;je==="connected"?(clearTimeout(r.reloj),r.falla=0,Ge(r,!0)):je==="disconnected"?(Ge(r,!1),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===v&&v.connectionState!=="connected"&&ie(r)},2500)):je==="faile\
d"&&(Ge(r,!1),Ve(r))};let ue=v.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),he=v.addTransceiver("video",{direction:"sendrecv"});r.video=he.sender,p&&he.sender.replaceTrack(
p.getVideoTracks()[0]).catch(()=>{}),v.createOffer().then(je=>v.setLocalDescription(je)).then(()=>{r.pc===v&&ae(r.id,{k:"oferta",n:D,sdp:ts(v.localDescription.sdp,ns)})}).catch(()=>Ve(r)),$e(ue.sender,128e3,"high"),$e(he.
sender,45e4,"low"),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===v&&v.connectionState!=="connected"&&Ve(r)},as)}function Ve(r){clearTimeout(r.reloj),r.falla=(r.falla||0)+1,r.reloj=setTimeout(()=>{a.get(r.id)===r&&
r.dentro&&!r.directo&&ie(r)},Math.min(6e4,1e3*Math.pow(2,r.falla)))}async function $e(r,D,U){try{let v=r.getParameters();(!v.encodings||!v.encodings.length)&&(v.encodings=[{}]),Object.assign(v.encodings[0],{maxBitrate:D,
priority:U,networkPriority:U}),await r.setParameters(v)}catch{}}function Ge(r,D){r.directo!==D&&(r.sin=Date.now()),r.directo=D;let U=r.son;U&&U.suave(U.porPagina,D?0:1,.04),we(r),e.cambio()}function P(r,D){if(D.k==="resp\
uesta"&&r.pc&&D.n===r.intento&&r.pc.signalingState==="have-local-offer"){let U=r.pc;U.setRemoteDescription({type:"answer",sdp:String(D.sdp)}).then(()=>{r.lista=!0,r.espera.splice(0).forEach(v=>U.addIceCandidate(v).catch(
()=>{}))}).catch(()=>Ve(r))}else if(D.k==="camino"&&r.pc&&D.n===r.intento)r.lista?r.pc.addIceCandidate(D.c).catch(()=>{}):r.espera.length<60&&r.espera.push(D.c);else if(D.k==="otra")r.dentro&&Date.now()-(r.naciste||0)>2e3&&
ie(r);else if(D.k==="soy")r.mic=D.mic!==!1,r.mano=!!D.mano,r.camara=!!D.camara,Xe(r),r.dicho="";else if(D.k==="mic")r.mic=!!D.si;else if(D.k==="mano")r.mano=!!D.si,r.mano&&e.mano(r);else if(D.k==="camara")r.camara=!!D.si,
Xe(r);else if(D.k==="pantalla")r.pantalla=!!D.si;else return;e.cambio()}function we(r){let D=r.dentro&&!r.directo&&Date.now()-r.sin>es&&s&&b&&r.r>0&&u>0;r.porPagina=D,D&&!r.toma&&(r.toma=1,Oi(e.nodos().ctx,r.son.limite,({
opus:U,datos:v})=>{w&&w.readyState===1&&w.bufferedAmount<12e3&&w.send(Li({opus:U,n:r.n,cuenta:r.cuenta=(r.cuenta||0)+1,datos:v}))}).then(U=>{r.toma=U,we(r)},()=>{r.toma=null})),r.toma&&r.toma.pon&&r.toma.pon(!!D,u===2&&r.
r===2)}function _e(r){r.toma&&r.toma.quita&&r.toma.quita(),r.suelta&&r.suelta.quita&&r.suelta.quita(),r.toma=r.suelta=null}function Qe(r){let D=zi(r);if(!D)return;let U=null;a.forEach(v=>{v.n===D.n&&v.dentro&&(U=v)}),!(!U||
!U.son)&&(U.trozos=(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(D):(U.suelta=1,Ri(e.nodos().ctx,U.son.porPagina).then(v=>{U.suelta=v},()=>{U.suelta=null})))}function G(){if(!s)return;let r=e.
yo(),D=_(),U=r.fase==="aire"||r.fase==="volviendo"?"aire":r.fase==="graba"?"graba":"lista";D.forEach(v=>{let ue={k:"estado",r:u,fase:U,pausa:!!r.pausa,pronto:r.pronto||"",corte:r.fase==="volviendo",privado:S&&U!=="lista",
titulo:r.titulo,tu:v.aire&&!S,yo:{nombre:r.habla||"",micro:!!r.flujo&&(!r.mudo||S||U==="lista"),camara:!!p},gente:D.filter(je=>je!==v).map(je=>({id:je.id,nombre:je.nombre,micro:je.mic&&je.aire}))},he=JSON.stringify(ue);he!==
v.dicho&&(v.dicho=he,ae(v.id,Object.assign(ue,{hace:r.hace})))})}let be=new Float32Array(1024);function fe(){let r=Date.now(),D=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(be);let v=0;
for(let he of be)v+=he*he;U.db=10*Math.log10(v/be.length+1e-10),U.db>-40&&(r-U.habla<500&&(U.hablo+=Math.min(200,r-U.habla)),U.habla=r),r-U.habla<900&&U.aire&&!S&&(D=!0)}),r-T>220&&a.size){T=r;let U=e.yo(),v=_().filter(he=>r-
he.habla<350).map(he=>he.id);U.nivel>-40&&(!U.mudo||S||U.fase==="lista")&&v.push("yo");let ue=v.join();ue!==$&&($=ue,_().forEach(he=>ae(he.id,{k:"hablan",l:v.filter(je=>je!==he.id)})),e.hablan(v))}return D}setInterval(()=>{
if(w&&w.readyState===1)if(Date.now()-E>24e3)try{w.close()}catch{}else Date.now()-E>9e3&&w.send(".");a.size&&(Y(),G(),Ie(),a.forEach(r=>{r.dentro&&(we(r),r.ausente&&!r.directo&&Date.now()-r.ausente>45e3?Oe(r.id,"se cortó"):
!r.pc&&!r.reloj&&s&&ie(r),r.directo&&r.pc&&Date.now()-(r.midio||0)>3e3&&(r.midio=Date.now(),le(r)))}))},500);function le(r){r.pc.getStats().then(D=>{let U=0,v=0;D.forEach(ue=>{if(ue.type==="candidate-pair"&&ue.nominated&&
ue.currentRoundTripTime&&(U=ue.currentRoundTripTime/2),ue.type==="inbound-rtp"&&ue.kind==="audio"&&ue.jitterBufferEmittedCount&&(v=ue.jitterBufferDelay/ue.jitterBufferEmittedCount),ue.type==="inbound-rtp"&&ue.kind==="aud\
io"){let he=ue.packetsLost||0,je=(ue.packetsReceived||0)+he;r.cuentas&&je>r.cuentas.t&&(r.pierde=(he-r.cuentas.p)/(je-r.cuentas.t)),r.cuentas={p:he,t:je}}}),r.ms=Math.round((U+v)*1e3)}).catch(()=>{})}async function Ue(r){
return r?(p=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),p.getVideoTracks()[0].onended=()=>Ue(!1)):(p&&p.getTracks().forEach(D=>D.
stop()),p=null),_().forEach(D=>{D.video&&D.video.replaceTrack(p?p.getVideoTracks()[0]:null).catch(()=>{})}),G(),e.cambio(),!0}return{pon:Z,deja:Fe,saca:ia,aire:Pe,volumen:Se,ponPrivado:oe,ponCamara:Ue,medir:fe,traer:()=>{
c=!1,j(),O(!0),e.cambio()},baja:r=>{let D=a.get(r);D&&(D.mano=!1,ae(r,{k:"mano",si:!1}),e.cambio())},recado:(r,D)=>(r?[r]:_().map(U=>U.id)).forEach(U=>ae(U,{k:"recado",x:D})),cambio:()=>{Ie(),G(),Y()},cuentas:()=>{_().forEach(
r=>{e.anota("invitado-habla",{id:r.id,n:r.nombre,s:Math.round(r.hablo/1e3)}),r.hablo=0})},empieza:()=>{_().forEach(r=>{r.hablo=0,e.anota("invitado",{id:r.id,n:r.nombre,si:!0}),r.aire||e.anota("invitado-mic",{id:r.id,n:r.
nombre,si:!1})}),S&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:_,privado:()=>S,camara:()=>p,invitacion:()=>o,estado:()=>({puesta:s,otra:c,pagina:b,misabe:u}),_:()=>({puesta:s,otra:c,pagina:b,misabe:u,privado:S,
equipo:R,gente:[...a.values()].map(r=>({id:r.id,n:r.n,nombre:r.nombre,r:r.r,dentro:r.dentro,directo:r.directo,porPagina:!!r.porPagina,trozos:r.trozos||0,db:Math.round(r.db),ms:r.ms,aire:r.aire,mic:r.mic,mano:r.mano,imagen:!!r.
imagen,estado:r.pc&&r.pc.connectionState}))})}}var os=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],is=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],rs=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],yn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,ss=yn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),ls=yn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),cs=yn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),us=yn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),Bi=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${us}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${ls}<span>Que te vean</\
span></button></div>
      </section>`,Vi=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${ss}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Ui=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Hi=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${rs.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Ii=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Fi(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:C,atras:E,motor:l}=e,b=(P,we)=>{P.textContent!==we&&(P.textContent=we)},u="",c=!1,
S=null,p=!1,$=new Set,T=Ni({web:e.web,motor:l,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>Te(!1),cambio:()=>Ie(),hablan:P=>$e(P),llego:P=>{e.timbre(),!e.yo().flujo&&!T.dentro().length&&l(),Ie()},lleno:()=>e.contarle("Ya\
 hay cuatro invitados. Saca a uno para que entre otro."),seFue:P=>e.contarle(P.nombre+" salió del programa.",!0),mano:P=>{e.timbre(),e.contarle(P.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus \
invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),R="",ye=()=>a("habla").value.trim().slice(0,40),te=P=>(R=ye(),R?Object.assign(P,{quien:R}):P),ae=()=>e.correo("invitacion",{ver:!0},6e4).then(P=>{P&&
P.codigo&&T.pon(P)},()=>{});async function _(P){if(!c){c=!0,Z("Preparando tu enlace…");try{T.pon(await e.correo("invitacion",te(P?{cambiar:!0}:{}),9e3)),c=!1,Z(),P&&e.hizo("invito","Cambió el enlace de los invitados")}catch(we){
c=!1,Z(we&&we.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":we&&we.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"\
No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",we&&/sesion|no/.test(we.motivo)?"sesion":"red")}}}function Z(P,we){let _e=T.invitacion(),Qe=!!_e&&!P,G=a("invita-e"),be=a("invita-c"),fe=a("invita-o"),
le=a("invita-n"),Ue=a("invita-w");G.dataset.tono=we?"mal":Qe?"bien":"";let r=P||(Qe?_e.enlace.replace(/^https?:\/\//,""):"");if(G.textContent!==r&&(G.textContent=r,Qe)){let ue=r.indexOf("/")+1;G.textContent=r.slice(0,ue),
G.append(document.createElement("wbr"),r.slice(ue))}if(be.disabled=!Qe&&!we,Ue.hidden=!Qe,a("invita-b").dataset.uno=String(!Qe),b(be,we==="sesion"?"Ir a «Mensajes»":we?"Intentar otra vez":"Copiar el enlace"),be.dataset.
falla=we||"",fe.hidden=!Qe||!navigator.share,le.hidden=!Qe,!Qe)return;let D="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+_e.enlace;Ue.href="https://wa.me/?text\
="+encodeURIComponent(D),Ue.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),fe.onclick=()=>navigator.share({text:D}).catch(()=>{});let U=new Date(_e.vence);le.textContent="Sirve hasta el "+os[U.getDay()]+
" "+U.getDate()+" de "+is[U.getMonth()]+". ";let v=document.createElement("button");v.type="button",v.className="cb-enlace",v.textContent="Cambiar el enlace",v.onclick=j,le.append(v)}let j=()=>w("¿Cambiar el enlace?","<\
p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contigo se quedan.</p>",[["Dejarlo así",s],["Sí, cambiarlo",()=>{s(),_(!0)},"fuerte"]]);function O(){a("invita").hidden&&(a("invita").hidden=
!1,C(!0),E.abrir(y),Z(),a("invita-x").focus({preventScroll:!0}),T.invitacion()?T.invitacion().vence-Date.now()<864e5&&!T.dentro().length?_(!0):ye()&&ye()!==R&&e.correo("invitacion",te({}),2e4).catch(()=>{R=""}):_())}function y(){
a("invita").hidden||(a("invita").hidden=!0,E.cerrar(y),C(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=O,a("invita-x").onclick=y,a("invita-c").onclick=async()=>{let P=a("invita-c"),we=P.dataset.falla;if(we===
"sesion"){y(),e.aMensajes();return}if(we){_();return}let _e=T.invitacion().enlace,Qe=!0;try{await navigator.clipboard.writeText(_e)}catch{let be=document.createElement("textarea");be.value=_e,be.style.cssText="position:f\
ixed;opacity:0",a("invita").append(be),be.select();try{Qe=document.execCommand("copy")}catch{Qe=!1}be.remove()}b(P,Qe?"Copiado":"No se pudo copiar"),Qe&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>b(
P,"Copiar el enlace"),1800)};let L=()=>T.gente().filter(P=>!P.dentro&&!$.has(P.id));function se(P){l();let we=T.gente().find(Qe=>Qe.id===P);if(!we)return;T.deja(P);let _e=e.yo();_e.flujo?(e.ecoDe(),p?e.contarle(we.nombre+
" ya está contigo.",!0):(p=!0,e.contarle((_e.fase==="aire"||_e.fase==="graba"?we.nombre+" ya está en el programa.":we.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):
e.contarle(we.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let P=L()[0];P&&se(P.id)},a("llega-no").onclick=()=>{let P=L()[0];P&&($.add(P.id),Ie(),e.contarle(P.nombre+" s\
igue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function Te(P){if(P!==T.privado())if(P)S=e.yo().mudo,T.ponPrivado(!0),e.silenciar(!0);else{let we=S;S=null,T.ponPrivado(!1),e.silenciar(!!we)}}a("inv-pri\
v").onclick=()=>Te(!T.privado()),a("secreto-no").onclick=()=>Te(!1),a("inv-cam").onclick=async()=>{let P=a("inv-cam");P.disabled=!0;try{await T.ponCamara(!T.camara())}catch(we){e.contarle(we&&/NotAllowed|Security/.test(we.
name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}P.disabled=!1,Ie()};function ne(P){u=P,a("uno").hidden=!1,C(!0),E.abrir(Y),Re(),a("uno-x").focus(
{preventScroll:!0})}function Y(){a("uno").hidden||(u="",a("uno").hidden=!0,E.cerrar(Y),C(!1))}let qe=P=>{let we=e.yo(),_e=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba";return{va:_e,graba:we.fase==="graba",sale:_e&&
P.aire&&!T.privado()}};function Fe(P){let we=qe(P);return!P.directo&&!P.porPagina?"Conectando el sonido…":!P.pantalla&&P.aparato==="telefono"?"Salió de la página un momento":P.mic?P.aire?T.privado()?"Solo lo oyes tú":
we.sale?we.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":we.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Re(){if(!u)return;let P=T.gente().find(fe=>fe.id===
u);if(!P||!P.dentro){Y();return}b(a("uno-i"),ia(P.nombre)),b(a("uno-t"),P.nombre);let we=P.directo?P.pierde>.06?"Su internet está fallando: puede oírse cortado.":P.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":P.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";b(a("uno-d"),Fe(P)+". "+we);let _e=a("uno-v");document.activeElement!==_e&&(_e.value=P.vol);let Qe=a("uno-m"),G=P.
aire?"Cerrar su micrófono":"Abrir su micrófono",be=P.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Qe.dataset.t!==G){Qe.dataset.t=G,Qe.textContent=G;let fe=document.createElement("small");fe.textContent=be,Qe.append(
fe)}Qe.setAttribute("aria-pressed",String(!P.aire))}a("uno-x").onclick=Y,a("uno-v").oninput=P=>T.volumen(u,Number(P.target.value)),a("uno-m").onclick=()=>{let P=T.gente().find(we=>we.id===u);P&&T.aire(u,!P.aire),Re()},a(
"uno-a").onclick=P=>{let we=P.target.closest("button");if(!we||we.dataset.si)return;let _e=we.textContent;T.recado(u,_e),we.dataset.si="true",we.textContent="Enviado",setTimeout(()=>{we.textContent=_e,delete we.dataset.si},
1600)},a("uno-s").onclick=()=>{let P=u,we=T.gente().find(_e=>_e.id===P);we&&(Y(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",s],["Sí, sacar",()=>{s(),T.saca(P)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le \
va a cerrar la conversación a "+we.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let ia=P=>(Array.from((P||"").trim())[0]||"·").toUpperCase(),Oe=new Map,De=0,Ie=()=>{if(De)return;De=1;let P=()=>{De&&(De=
0,Xe())};document.hidden||requestAnimationFrame(P),setTimeout(P,document.hidden?30:250)};function oe(P){let we=document.createElement("li");we.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hid\
den="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${cs}</em><button type="button" class="cb-redondo cb-inv-m"></button><di\
v hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[_e,Qe,G,be]=we.children,[fe,le]=be.children;return _e.onclick=()=>{P.dentro&&ne(P.id)},Qe.
onclick=()=>T.baja(P.id),G.onclick=()=>T.aire(P.id,!P.aire),fe.onclick=()=>se(P.id),le.onclick=()=>T.saca(P.id),{li:we,cuerpo:_e,mano:Qe,mic:G,espera:be,video:_e.children[1],cara:_e.children[0],b:_e.querySelector("b"),s:_e.
querySelector("small")}}let Pe=window.matchMedia("(min-width: 900px)"),Se=document.createComment(" invitados ");a("inv").before(Se);function la(){let P=a("inv"),we=e.cb.querySelector(".cb-cuerpo");Pe.matches?P.parentNode!==
we&&we.insertBefore(P,we.children[1]||null):P.previousSibling!==Se&&Se.after(P),P.querySelectorAll("video").forEach(_e=>{_e.srcObject&&_e.play().catch(()=>{})})}la(),Pe.addEventListener("change",()=>{la(),Ie()});function Xe(){
let P=T.gente(),we=e.yo(),_e=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba",Qe=T.dentro(),G=T.estado(),be=T.privado();$.forEach(v=>{P.some(ue=>ue.id===v)||$.delete(v)}),a("inv").hidden=!P.length,e.cb.dataset.
invitados=String(Qe.length),e.cb.dataset.banda=String(!!P.length&&Pe.matches),e.cb.dataset.imagen=String(Qe.some(v=>v.imagen));let fe=a("inv-l");fe.dataset.n=String(P.length),Oe.forEach((v,ue)=>{P.some(he=>he.id===ue)||(v.
li.remove(),Oe.delete(ue))}),P.sort((v,ue)=>ue.dentro-v.dentro||v.n-ue.n).forEach((v,ue)=>{let he=Oe.get(v.id);he||(he=oe(v),Oe.set(v.id,he)),fe.children[ue]!==he.li&&fe.insertBefore(he.li,fe.children[ue]||null),b(he.b,v.
nombre),b(he.cara,ia(v.nombre)),b(he.s,v.dentro?Fe(v):"Quiere entrar"),he.li.dataset.dentro=String(v.dentro),he.li.dataset.sale=String(v.dentro&&qe(v).sale),he.li.dataset.mal=String(v.dentro&&(!v.directo&&!v.porPagina||v.
directo&&v.pierde>.06)),he.espera.hidden=v.dentro,he.mic.hidden=!v.dentro,he.mano.hidden=!v.mano;let je=String(v.aire);he.mic.dataset.si!==je&&(he.mic.dataset.si=je,he.mic.innerHTML=v.aire?o.mic:o.micno),he.mic.setAttribute(
"aria-label",(v.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+v.nombre),he.cuerpo.setAttribute("aria-label",v.nombre+". "+he.s.textContent),he.cuerpo.disabled=!v.dentro;let ca=v.dentro&&v.imagen;he.li.dataset.
video=String(!!ca),he.video.hidden=!ca,he.cara.hidden=!!ca,he.video.srcObject!==(ca||null)&&(he.video.srcObject=ca||null,ca&&he.video.play().catch(()=>{}))});let le=a("inv-priv");le.hidden=!_e||!Qe.length||be,a("inv-cam").
hidden=!Qe.length,a("inv-cam").setAttribute("aria-pressed",String(!!T.camara())),b(a("inv-cam").querySelector("span"),T.camara()?"Apagar tu cámara":"Que te vean");let Ue=L(),r=a("llega");r.hidden=!Ue.length||G.otra,Ue.length&&
b(r.firstChild,Ue.length>1?Ue[0].nombre+" y "+(Ue.length-1)+" más quieren entrar":Ue[0].nombre+" quiere entrar"),a("secreto").hidden=!be,be&&b(a("secreto").firstChild,we.fase==="graba"?"Solo entre ustedes: no se graba l\
o que dicen":"Solo entre ustedes: los oyentes no los oyen");let D=a("a-inv-t"),U=T.invitacion();b(D,G.otra?"Te esperan en tu otra Cabina abierta":Qe.length?"Está contigo "+Ii(Qe.map(v=>v.nombre)):U?"Tu enlace está listo\
. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),Re(),e.pintar(),G.otra&&!ie&&a("invita").hidden&&Ve()}let ie=!1;function Ve(){ie=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&w("Tus invitad\
os están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",s],["Traerlos aquí",()=>{s(),ie=!1,T.traer()},"fuerte"]])}let $e=P=>{Oe.forEach(
(_e,Qe)=>_e.li.toggleAttribute("data-habla",P.includes(Qe)));let we=T.dentro().filter(_e=>P.includes(_e.id)).map(_e=>_e.nombre);e.hablan(we)},Ge=P=>P.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(y(),!0):(Y(),
!0);return["uno","invita"].forEach(P=>a(P).addEventListener("click",we=>{we.target===a(P)&&(P==="uno"?Y:y)()})),Ie(),{mira:ae,medir:T.medir,cambio:()=>{T.cambio(),Ie()},empieza:()=>{$.clear(),T.empieza()},cuentas:T.cuentas,
privado:T.privado,secreto:Te,tecla:Ge,dentro:T.dentro,esperan:L,acompanan:()=>!T.privado()&&T.dentro().some(P=>P.aire&&Date.now()-P.habla<6e3),nombres:()=>Ii(T.dentro().filter(P=>P.aire).map(P=>P.nombre)),abierta:()=>!a(
"invita").hidden||!a("uno").hidden,abrir:O,juntos:T,_:()=>Object.assign(T._(),{invitacion:!!T.invitacion(),esperan:L().length})}}var no={hechos:4e3,oyentes:2e3,minutos:720},$i=7*864e5;function ds(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((s,C)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>C(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(l=>E.result.createObjectStore(l,{keyPath:"clave"}))},E.onsuccess=()=>{let l=E.result;l.onclose=()=>{a=null},l.onversionchange=()=>{l.close(),a=null},s(l)}}).catch(s=>{throw a=null,s})),
w=async(s,C,E)=>{let l=await o();return new Promise((b,u)=>{let c=l.transaction([s],C),S=E(c.objectStore(s));c.oncomplete=()=>b(S&&S.result),c.onabort=c.onerror=()=>u(c.error)})};return{pon:(s,C)=>w(s,"readwrite",E=>E.put(
C)).catch(()=>{e[s].set(C.clave,C)}),quita:(s,C)=>(e[s].delete(C),w(s,"readwrite",E=>E.delete(C)).catch(()=>{})),todos:async s=>{let C=[];try{C=await w(s,"readonly",E=>E.getAll())}catch{}return C.concat([...e[s].values()])}}}
var Gi=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),et=e=>String(e||"").slice(0,160);function Qi(e){let a=ds(),o=null,w=null,s=0,C=0,E=0,l=0,b="",u=!1,c=null,S=()=>Date.
now()-o.empezo;function p(y,L){!o||o.hechos.length>=no.hechos||o.hechos.push(L?[S(),y,L]:[S(),y])}let $=y=>({clave:y.clave,tipo:y.tipo,titulo:y.titulo,habla:y.habla,empezo:y.empezo,termino:y.termino,hechos:y.hechos,oyentes:y.
oyentes,minutos:Array.from(y.minutos,L=>(L||[0,0,0]).map(se=>Math.min(60,Math.round(se)))),aparato:y.aparato,grabacion:y.grabacion}),T=()=>{o&&(C=Date.now(),o.late=C,a.pon("programas",o))};async function R(y){E=Date.now();
try{return await e.correo("programa",$(y)),y.enviado=y.termino?y.termino:0,y.falla=0,!0}catch(L){return L&&L.motivo==="no"&&(y.falla=(y.falla||0)+1),!1}}function ye(y,L){o={clave:Gi(),tipo:L,titulo:et(y.titulo),habla:et(
y.habla),empezo:y.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+
"|"+o.habla,caida:0,fuera:0,pausa:!1},b="",s=Date.now(),l=E=0,p("sale"),e.empieza(),T()}function te(){let y=o;if(e.cuentas(),ae(Object.assign(e.mira(),{cancion:null,fondo:null,fase:y.tipo==="vivo"?"aire":"graba",pausa:!1})),
p("termina",b?{porque:et(b)}:null),y.termino=Date.now(),o=null,y.late=y.termino,y.termino-y.empezo<3e3){a.quita("programas",y.clave);return}a.pon("programas",y),c={clave:y.clave,ida:R(y).then(L=>(a.pon("programas",y),L))}}
function ae(y){let L=w,se=Date.now(),Te=y.flujo&&!y.mudo;Te!==L.mic&&(L.mic=Te,p("mic",{si:Te}));let ne=y.cancion,Y=ne?(ne.id||"")+"|"+ne.t:"";if(Y!==L.cancion&&(L.cancion&&!Y&&p("cancion-fin"),L.cancion=Y,ne)){let Re={t:et(
ne.t)};ne.a&&(Re.a=et(ne.a)),ne.id&&!ne.f&&(Re.id=String(ne.id).slice(0,40)),ne.s&&(Re.s=Math.round(ne.s)),p("cancion",Re)}let qe=y.fondo?y.fondo.n:"";qe!==L.fondo&&(L.fondo=qe,qe?p("fondo",{t:et(qe)}):p("fondo-fin")),y.
efecto!==L.efecto&&(L.efecto=y.efecto,p("voz",y.efecto?{t:et(y.efecto)}:{}));let Fe=et(y.titulo)+"|"+et(y.habla);if(Fe!==L.titulo&&(L.titulo=Fe,o.titulo=et(y.titulo),o.habla=et(y.habla),p("titulo",{t:o.titulo,h:o.habla})),
y.fase==="volviendo"&&!L.caida)L.caida=se,L.cedio=y.cedida,p(y.cedida?"cede":"corte");else if(y.fase==="aire"&&L.caida){let Re=Math.round((se-L.caida)/1e3);L.caida=0,L.cedio?p("retoma"):p("vuelve",{s:Re})}y.fuera&&!L.fuera?
(L.fuera=se,p("fuera")):!y.fuera&&L.fuera&&(p("dentro",{s:Math.round((se-L.fuera)/1e3)}),L.fuera=0),y.pausa!==L.pausa&&(L.pausa=y.pausa,p(y.pausa?"pausa":"sigue"))}function _(){let y=Date.now(),L=e.mira(),se=L.fase==="ai\
re"||L.fase==="volviendo";if(!o)if(L.fase==="aire"||L.fase==="graba")ye(L,L.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!se:L.fase!=="graba"){te();return}ae(L);let Te=Math.min(3e3,y-s)/1e3,ne=Math.floor(
S()/6e4);if(s=y,ne>=0&&ne<no.minutos&&!L.pausa&&L.fase!=="volviendo"){let qe=o.minutos[ne]||(o.minutos[ne]=[0,0,0]);L.habla1&&(qe[0]+=Te),L.suena&&(qe[1]+=Te),L.ellos&&(qe[2]+=Te)}let Y=o.oyentes[o.oyentes.length-1];o.tipo===
"vivo"&&L.oyentes!=null&&y-l>(Y&&Y[1]!==L.oyentes?3e3:3e4)&&o.oyentes.length<no.oyentes&&(l=y,o.oyentes.push([S(),L.oyentes])),y-C>5e3&&T(),y-E>(E?6e4:4e3)&&S()>4e3&&R(o)}let Z=0;function j(y,L,se){a.pon("hechos",{clave:Gi(),
cuando:Date.now(),que:y,texto:et(L),datos:se||{}}),clearTimeout(Z),Z=setTimeout(O,2500)}async function O(){if(!u){u=!0;try{let y=await a.todos("hechos");for(let L=0;L<y.length;L+=100){let se=y.slice(L,L+100);try{await e.
correo("hechos",{hechos:se})}catch(Te){if(!Te||Te.motivo!=="no"||Date.now()-se[0].cuando<$i)break}for(let Te of se)await a.quita("hechos",Te.clave)}for(let L of await a.todos("programas")){if(o&&L.clave===o.clave)continue;
if(!L.termino){if(Date.now()-L.late<12e4)continue;if(L.termino=L.late,L.hechos.push([L.termino-L.empezo,"termina",{porque:"Se cerró la página"}]),L.termino-L.empezo<3e3){await a.quita("programas",L.clave);continue}await a.
pon("programas",L)}if(L.enviado){Date.now()-L.termino>$i&&await a.quita("programas",L.clave);continue}if(L.falla>4)continue;let se=await R(L);if(await a.pon("programas",L),!se)break}}finally{u=!1}}}return setTimeout(O,15e3),
setInterval(O,5*6e4),window.addEventListener("online",()=>setTimeout(O,4e3)),window.addEventListener("pagehide",T),{tic:_,anota:p,hizo:j,async reporte(){_();let y=c;return y&&await Promise.race([y.ida,new Promise(L=>setTimeout(
L,7e3))])?y.clave:""},porque:y=>{b=y},clave:()=>o?o.clave:"",async guardada({creada:y,id:L,s:se}){let Te=(await a.todos("programas")).filter(ne=>ne.tipo==="grabado"&&Math.abs(ne.empezo-y)<2e4).sort((ne,Y)=>Math.abs(ne.empezo-
y)-Math.abs(Y.empezo-y))[0];Te&&(Te.grabacion={id:L,s:Math.round(se)},await R(Te),await a.pon("programas",Te))},_:()=>({programa:o&&$(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:O})}}var fs="11_Musica_subida",ps=15,ms=["lun","mar","mié","jue","vie","sáb","dom"],bs=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,oo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
"round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,wn={salta:oo('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:oo('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:oo('<path d="M9 5l7 7\
-7 7"/>')},Ji=e=>`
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
    </section>`,Zi=e=>`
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
  </div></div>`,Wi=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),io=e=>new Promise(a=>setTimeout(a,e)),bt=e=>e===1?"1 canción":e+" canciones",hs=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function Yi(e){let{$:a,I:o,hoja:w,cerrarHoja:s,tapar:C,atras:E,pide:l,limpiarTitulo:b}=e,u=(f,x)=>{f.textContent!==x&&(f.textContent=x)},c=(f,x,H)=>{
let ee=document.createElement(f);return x&&(ee.className=x),H!=null&&(ee.textContent=H),f==="button"&&(ee.type="button"),ee},S=(f,x,H)=>{let ee=c("button",H||"cb-suave",f);return ee.onclick=x,ee},p="nada",$=[],T=[],R=null,
ye=!1,te=0,ae=null,_=0,Z=0,j=!1,O=f=>{let x=b(f&&(f.title||f.text)||""),H=b(f&&f.artist||"");return{t:x||H||"Sin nombre",a:x?H:""}},y=f=>Object.assign(O(f.song),{id:(/queue\/(\d+)/.exec(f.links&&f.links.self||"")||[])[1],
va:!!f.sent_to_autodj,s:Number(f.duration)||0,en:Number(f.played_at)||0,de:f.playlist||"",pedida:!!f.is_request}),L=f=>String(f.description||"").startsWith(kt),se=()=>T.filter(f=>!L(f)&&f.source!=="remote_url");async function Te(f){
if(p==="cargando")return;let x=p;p!=="lista"&&(p="cargando",fa());try{let[H,ee,Ce]=await Promise.all([l("queue"),f||!T.length?l("playlists"):null,l("status").catch(()=>null)]);$=Ga(H).map(y),ee&&(T=Ga(ee)),ye=!!Ce&&Ce.backendRunning===
!1,p="lista",Z=Date.now()}catch(H){p=H.cerrada?"cerrada":x==="lista"?"lista":"error"}fa()}async function ne(f){return R&&!f||(R=Ga(await l("files")).filter(x=>x.id&&x.path).map(x=>{let H=O(x);return{id:x.id,path:x.path,t:H.
t,a:H.a,s:Number(x.length)||0,l:(x.playlists||[]).map(ee=>ee.id),deCarpeta:(x.playlists||[]).filter(ee=>ee.folder).map(ee=>ee.id),q:Wi([x.title,x.artist,x.album].join(" "))}}).sort((x,H)=>x.t.localeCompare(H.t,"es"))),R}
let Y=(f,x)=>(Ue()&&!h?D:h?g:Re)(f,x);async function qe(f){if(j)return!1;j=!0;let x=!1;fa();try{let H=await f();x=!0,H&&Y(H)}catch(H){H.cerrada?(e.entrar(),Y("Entra al panel de la radio y vuelve a intentar.",!0)):Y(H.mia?
H.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return j=!1,await Te(!0),setTimeout(()=>{ce()||Te()},9e3),x}let Fe=f=>Object.assign(new Error(f),{mia:!0});
function Re(f,x){if(window.innerWidth<900||!e.seVe()){e.contarle(f,!x);return}ae={t:f,mal:x},clearTimeout(_),_=setTimeout(()=>{ae=null,fa()},12e3),fa()}let ia=async f=>{let x=await l("files/batch",{method:"PUT",json:f});
if(x&&x.success===!1)throw new Error((x.errors||[]).join(" "));return x},Oe=()=>{let f=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":f&&f.live&&f.live.is_live?f.live.streamer_name||"otra persona":""},
De=()=>{let f=e.np();return f&&f.now_playing?Object.assign(O(f.now_playing.song),{de:f.now_playing.playlist||"",en:f.now_playing.played_at||0,s:f.now_playing.duration||0}):null},Ie=()=>{let f=$.find(H=>H.va),x=De();return f?
"«"+f.t+"»":x&&!Oe()?"«"+x.t+"»":""};function oe(f){return qe(async()=>{let x=Oe();return await ia({do:"queue",files:[f.path]}),e.hizo("cola","Puso «"+f.t+"» para que siguiera en la radio",{t:f.t}),x==="yo"?"«"+f.
t+"» suena cuando termines tu programa.":x?"«"+f.t+"» suena cuando termine el programa en vivo.":"«"+f.t+"» suena después de "+(Ie()||"la que está sonando")+"."})}function Pe(f){let x=De();w("¿Ponerla ya?","<p></\
p>",[["No",s],["Sí, ponerla ya",()=>{s(),qe(async()=>(await ia({do:"immediate",files:[f.path]}),e.hizo("puso","Puso «"+f.t+"» en la radio al momento",{t:f.t}),"«"+f.t+"» entra en unos segundos."))},"fuerte"]]),a("ho\
ja-c").firstChild.textContent=(x?"Se corta «"+x.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+f.t+"»."}function Se(){let f=De();w("¿Saltar esta canción?","<p></p>",[["D\
ejarla",s],["Sí, saltarla",()=>{s(),qe(async()=>(await l("backend/skip",{method:"POST"}),e.hizo("salto",f?"Saltó «"+f.t+"»":"Saltó la canción que sonaba",f?{t:f.t}:{}),"Listo: en unos segundos empieza la que sigue."))},
"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(f?" «"+f.t+"»":"")+" para todos los oyentes y empieza "+($[0]?"«"+$[0].t+"».":"la que sigue.")}let la=f=>qe(async()=>(await l("queue/"+f.id,{method:"DELETE"}),
e.hizo("quito","Quitó «"+f.t+"» de lo que venía en la radio",{t:f.t}),"«"+f.t+"» ya no viene.")),Xe=(f,x)=>qe(async()=>{let H=(await ne()).filter(Be=>Be.l.includes(f.id));if(!H.length)throw Fe("Esa lista todavía no\
 tiene canciones.");let ee=f.order==="sequential"?H.slice().sort((Be,Ee)=>Be.path.localeCompare(Ee.path)):hs(H),Ce=[],ze=0;if(f.order==="sequential"){let Be=Ga(await l("playlist/"+f.id+"/queue").catch(()=>[])).map(Ee=>H.
find(Ye=>Ye.id===(Ee.id||Ee.media&&Ee.media.id))).filter(Boolean);Be.length&&(ee=Be)}for(let Be of ee){if(Ce.length>=ps||ze>=x*60)break;Ce.length&&ze+Be.s>x*60+420||(Ce.push(Be),ze+=Be.s)}await ia({do:"queue",files:Ce.map(
Be=>Be.path).reverse()}),e.hizo("cola","Puso «"+f.name+"» por "+Mt(ze)+" en la radio",{lista:f.name,n:Ce.length});let Ne=Oe();return"«"+f.name+"» suena "+Mt(ze)+" ("+bt(Ce.length)+"), "+(Ne?"cuando termine el program\
a en vivo.":"después de "+(Ie()||"la que está sonando")+".")}),ie=f=>Rt(f%100===59?(f+41)%2400:f),Ve=f=>Ot(Math.floor(f/60)%24,f%60),$e=f=>{let x=(f.days||[]).map(Number).sort(),H=x.join("");return(!x.length||x.length===
7?"todos los días":H==="12345"?"de lunes a viernes":H==="67"?"sábados y domingos":Ja(x.map(ee=>(x.length>2?ms:ot)[ee-1])))+", "+Rt(f.start_time)+" a "+ie(f.end_time)},Ge=f=>{let x=f.schedule_items||[],H={once_per_x_songs:"\
cada "+bt(f.play_per_songs||0),once_per_x_minutes:"cada "+f.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[f.type];return[H,x.length?$e(x[0])+(x.length>1?" y "+(x.length-1)+" más":""):H?"":"todo el día"].
filter(Boolean).join(" · ")};function P(f,x){let H=f.filter(Ne=>Ne.is_enabled&&!Ne.is_jingle&&Number(Ne.num_songs)&&/^(default|once_per_hour)$/.test(Ne.type||"default")),ee=[];if(H.some(Ne=>(Ne.type||"default")==="defau\
lt"&&!(Ne.schedule_items||[]).length))return[];H.forEach(Ne=>(Ne.schedule_items||[]).forEach(Be=>{let Ee=mt(Be.start_time),Ye=mt(Be.end_time);wt(Be,x)&&ee.push(Ye>Ee?[Ee,Ye+1]:[Ee,1440]),Ye<=Ee&&wt(Be,x-1)&&ee.push([0,Ye+
1])}));let Ce=[],ze=0;return ee.sort((Ne,Be)=>Ne[0]-Be[0]).forEach(([Ne,Be])=>{Ne-ze>3&&Ce.push([ze,Ne]),ze=Math.max(ze,Be)}),1440-ze>3&&Ce.push([ze,1440]),Ce}let we=f=>f.some(([x,H])=>H-x>1435)?"en todo el día":Ja(f.slice(
0,4).map(([x,H])=>"de "+Ve(x)+" a "+Ve(H)));function _e(f,x,H){let ee=yt(Ba(e.zona()).d),Ce=T.filter(Ne=>Ne!==f||x).map(Ne=>Ne===f?{...f,...x}:Ne),ze=[];for(let Ne=0;Ne<8&&!ze.length;Ne++){let Be=P(T,ee+Ne);ze=P(Ce,ee+Ne).
filter(([Ee,Ye])=>!Be.some(([aa,Le])=>aa<=Ee&&Le>=Ye))}return ze.length?new Promise(Ne=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{s(),Ne(H())}],["Dejarla como está",()=>{s(),Ne(!1)},"fuerte"]]),
a("hoja-c").firstChild.textContent=Wa("Con ese cambio no suena nada "+we(ze))}):H()}let Qe=(f,x)=>{let H=()=>qe(async()=>(await l("playlist/"+f.id,{method:"PUT",json:{is_enabled:x}}),e.hizo("lista",(x?"Encendió":"Apagó")+
" la lista «"+f.name+"»",{lista:f.name,si:x}),x?"«"+f.name+"» ya entra en la radio.":"«"+f.name+"» ya no suena."));if(x&&!Number(f.num_songs)){Y("Primero agrégale canciones.",!0);return}x?H():_e(f,{is_enabled:!1},
H)},G=f=>{let x=c("button","cb-emi-sw");return x.setAttribute("role","switch"),x.setAttribute("aria-checked",String(!!f.is_enabled)),x.setAttribute("aria-label","«"+f.name+"» encendida"),x.append(c("i")),x.disabled=j,x.
onclick=()=>Qe(f,!f.is_enabled),x},be=0,fe=null,le=60,Ue=()=>!a("el").hidden,r=()=>T.find(f=>f.id===be);function D(f,x){let H=a("el-dice");u(H,f),H.dataset.tono=x?"mal":"bien"}function U(f){be=f,fe=null,le=60,D(""),a("el").
hidden=!1,C(!0),E.abrir(v),a("el-c").scrollTop=0,je(),a("el-x").focus({preventScroll:!0}),ne().then(je,()=>{})}function v(){a("el").hidden||(a("el").hidden=!0,be=0,re(),C(!1),E.cerrar(v),fa())}let ue=(f,x,H)=>_e(f,{schedule_items:x},
()=>qe(async()=>{let ee={schedule_items:x.map(ze=>({...ze,start_date:ze.start_date||null,end_date:ze.end_date||null,days:(ze.days||[]).map(Number)}))};if(x.length||(ee.backend_options=(f.backend_options||[]).filter(ze=>ze!==
"interrupt")),await l("playlist/"+f.id,{method:"PUT",json:ee}),((await l("playlist/"+f.id)).schedule_items||[]).length!==x.length)throw Fe("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+f.name+"»: "+(x.length?Ja(x.map($e)):"todo el día"),{lista:f.name}),H}));async function he(f,x,H){let ee=new Map;x.filter(Ce=>!Ce.deCarpeta.includes(f.id)).forEach(Ce=>{let ze=Ce.l.filter(Be=>Be!==
f.id&&!Ce.deCarpeta.includes(Be)).concat(H?[f.id]:[]),Ne=ze.sort().join();ee.has(Ne)||ee.set(Ne,{q:ze,f:[]}),ee.get(Ne).f.push(Ce)});for(let{q:Ce,f:ze}of ee.values())await ia({do:"playlist",files:ze.map(Ne=>Ne.path),playlists:Ce}),
ze.forEach(Ne=>{Ne.l=Ce.concat(Ne.deCarpeta.filter(Be=>!Ce.includes(Be)))})}function je(){let f=r();if(!f||a("el").hidden){!f&&Ue()&&v();return}let x=a("el-c"),H=x.scrollTop,ee=f.schedule_items||[];u(a("el-t"),f.name),x.
textContent="";let Ce=c("p","cb-el-a");Ce.append(c("span","",f.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),G(f)),x.append(Ce);let ze=c("div","cb-el-s");ze.append(c("h3","","Ponerla ahora por un rato"));
let Ne=c("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([ge,xe])=>{let ke=S(xe,()=>Xe(f,ge));ke.disabled=j||!Number(f.num_songs),Ne.append(ke)}),ze.append(Ne),f.is_jingle||x.append(ze);let Be=c("div","cb-el\
-s");if(Be.append(c("h3","","Cuándo suena")),f.type!=="default")Be.append(c("p","cb-nota",Wa("Suena "+Ge(f))));else{let ge=c("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ee.length?w("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",s],["Sí",()=>{s(),fe=null,ue(f,[],"Ahora suena todo el día.")},"fuerte"]]):(fe=null,je())},!ee.length&&!fe],["A ciertas horas",()=>{ee.length||(fe=fe||
ca(),je())},!!ee.length||!!fe]].forEach(([xe,ke,ta])=>{let ma=S(xe,ke,"");ma.setAttribute("aria-pressed",String(ta)),ge.append(ma)}),Be.append(ge),ee.length){let xe=c("ul","cb-el-h");ee.forEach((ke,ta)=>{let ma=c("li"),va=c(
"button","cb-redondo");va.innerHTML=o.quitar,va.setAttribute("aria-label","Quitar "+$e(ke)),va.disabled=j,va.onclick=()=>{ee.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes a\
pagarla.</p>",[["Dejarla",s],["Que suene todo el día",()=>{s(),ue(f,[],"Ahora suena todo el día.")}]]):ue(f,ee.filter((Va,qa)=>qa!==ta),"Listo: ya no suena a esa hora.")};let Ea=$e(ke);ma.append(c("span","",Ea.charAt(0).
toUpperCase()+Ea.slice(1)),va),xe.append(ma)}),Be.append(xe)}fe?Be.append(sa(f,ee)):ee.length&&Be.append(S("Agregar otras horas",()=>{fe=ca(),je()}))}x.append(Be);let Ee=R?R.filter(ge=>ge.l.includes(f.id)):null,Ye=c("div",
"cb-el-s");Ye.append(c("h3","","Canciones"+(Ee?" ("+Ee.length+")":"")));let aa=c("div","cb-dos"),Le=S("",()=>t(f)),na=S("",()=>pe(f.id));Le.innerHTML=o.mas+"Agregar",na.innerHTML=wn.sube+"Subir de mi equipo",aa.append(Le,
na),Ye.append(aa);let Ke=c("ul","cb-el-m");Ee?Ee.length?Ee.slice(0,le).forEach(ge=>{let xe=c("button","cb-redondo");xe.innerHTML=o.quitar,xe.setAttribute("aria-label","Quitar «"+ge.t+"» de la lista"),xe.disabled=j||ge.
deCarpeta.includes(f.id),xe.onclick=()=>qe(async()=>(await he(f,[ge],!1),e.hizo("quito","Quitó «"+ge.t+"» de la lista «"+f.name+"»",{t:ge.t,lista:f.name}),"«"+ge.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),Ke.append(A(ge,xe))}):Ke.append(c("li","cb-vacio","Todavía no tiene canciones.")):Ke.append(c("li","cb-vacio","Trayendo sus canciones…")),Ye.append(Ke),Ee&&Ee.length>le&&Ye.append(S("Ver más",()=>{le+=100,je()})),
x.append(Ye);let m=c("p","cb-el-f"),q=S("Cambiar el nombre",()=>i(f),"cb-enlace"),J=S("Borrar la lista",()=>me(f),"cb-enlace");m.append(q,J),x.append(m),x.scrollTop=H}let ca=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function sa(f,x){let H=c("div","cb-el-n"),ee=c("div","cb-dias");ee.setAttribute("role","group"),ee.setAttribute("aria-label","Qué días"),ot.forEach((na,Ke)=>{let m=S(na.slice(0,2).replace(/^./,q=>q.toUpperCase()),()=>{
fe.d=fe.d.includes(Ke+1)?fe.d.filter(q=>q!==Ke+1):fe.d.concat([Ke+1]),m.setAttribute("aria-pressed",String(fe.d.includes(Ke+1))),Le()},"");m.setAttribute("aria-pressed",String(fe.d.includes(Ke+1))),m.setAttribute("aria-l\
abel",na),ee.append(m)});let Ce=c("div","cb-dos"),ze=(na,Ke)=>{let m=c("label","",na),q=c("input");return q.type="time",q.value=fe[Ke],q.oninput=q.onchange=()=>{fe[Ke]=q.value,Le()},m.append(q),m};Ce.append(ze("Empieza",
"de"),ze("Termina","a"));let Ne=na=>{let[Ke,m]=String(na||"").split(":").map(Number);return isNaN(Ke)||isNaN(m)?null:Ke*100+m},Be=()=>({start_time:Ne(fe.de),end_time:Ne(fe.a),start_date:null,end_date:null,days:fe.d.length===
7?[]:fe.d.slice().sort()}),Ee=c("p","cb-frase"),Ye=c("div","cb-dos"),aa=S("Guardar",()=>{let na=Be();ue(f,x.concat([na]),Wa("Listo: suena "+$e(na))).then(Ke=>{Ke&&(fe=null,je())})},"cb-fuerte"),Le=()=>{let na=Be(),Ke=fe.
d.length?na.start_time==null||na.end_time==null?"Elige las dos horas.":na.start_time===na.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";u(Ee,Ke||Wa("Suena "+$e(na)+(na.end_time<na.start_time?
" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),Ee.dataset.tono=Ke?"ojo":"",aa.disabled=j||!!Ke};return Ye.append(S("Cancelar",()=>{fe=null,je()}),aa),H.append(ee,Ce,Ee,Ye),Le(),H}function da(f,x,H){
w(f,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",s],["Guardar",()=>{let Ce=a("nuevo").value.trim();Ce&&(s(),H(Ce))},"fuerte"]]);let ee=a("nuevo");ee.value=x,ee.focus(
{preventScroll:!0})}let i=f=>da("Cambiar el nombre",f.name,x=>qe(async()=>(await l("playlist/"+f.id,{method:"PUT",json:{name:x}}),e.hizo("lista","La lista «"+f.name+"» ahora se llama «"+x+"»",{lista:x}),"Ahora se lla\
ma «"+x+"»."))),V=()=>da("Crear una lista","",f=>qe(async()=>{let x=await l("playlists",{method:"POST",json:{name:f,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,
include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+f+"»",{lista:f}),await Te(!0);let H=T.find(ee=>x&&ee.id===x.id)||T.filter(ee=>ee.name===f).pop();return H&&
U(H.id),"«"+f+"» está creada y apagada. Agrégale canciones y enciéndela."})),me=f=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, bor\
rarla",()=>{s(),_e(f,null,()=>qe(async()=>(await l("playlist/"+f.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+f.name+"»",{lista:f.name}),R=null,v(),"La lista «"+f.name+"» se borró.")))}],["No borrarla",s,
"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+f.name+"»"+(Number(f.num_songs)?", con "+bt(Number(f.num_songs)):"")+" y sus horas."},h=!1,z=0,B="",K=0,W=new Set,Me=80;function g(f,x){let H=a("eb-dice");u(H,
f),H.dataset.tono=x?"mal":"bien"}function t(f){h=!0,z=f?f.id:0,B="",K=0,W.clear(),Me=80,a("eb-q").value="",u(a("eb-t"),f?"Agregar a «"+f.name+"»":"Poner otra"),g(""),a("eb").hidden=!1,C(!0),E.abrir(d),k(),a("eb-l").scrollTop=
0,(e.movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),ne(!f).then(k,x=>{x.cerrada?(d(),e.entrar()):g("No se pudieron traer las canciones. Revisa el internet.",!0)})}function d(){a("eb").hidden||(a("eb").hidden=!0,h=!1,
re(),C(!1),E.cerrar(d))}function A(f,...x){let H=c("li"),ee=c("button","cb-redondo cb-oir"),Ce=I&&I.id===f.id,ze=c("span","cb-emi-c");return ee.innerHTML=Ce?o.pausa:o.play,Ce&&ee.classList.add("on"),ee.setAttribute("aria\
-label",(Ce?"Parar «":"Oír solo tú «")+f.t+"»"),ee.onclick=()=>Q(f),ze.append(c("b","",f.t),c("small","",[f.a,Dt(f.s)].filter(Boolean).join(" · "))),H.append(ee,ze,...x),H}function k(){if(!h)return;let f=a("eb-l"),
x=a("eb-g"),H=f.scrollTop;if(x.textContent=f.textContent="",!R){f.append(c("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ee=T.find(Ee=>Ee.id===z),Ce=Ee=>R.filter(Ye=>Ye.l.includes(Ee)).length;[["",
"Todas",R.length]].concat(se().filter(Ee=>Ee.id!==z).map(Ee=>[Ee.id,Ee.name,Ce(Ee.id)]).filter(Ee=>Ee[2])).forEach(([Ee,Ye,aa])=>{let Le=S(Ye+" "+aa,()=>{B=Ee,Me=80,f.scrollTop=0,k()},"");Le.setAttribute("aria-pressed",String(
B===Ee)),x.append(Le)});let ze=Wi(a("eb-q").value).split(/\s+/).filter(Boolean),Ne=R.filter(Ee=>(!B||Ee.l.includes(B))&&ze.every(Ye=>Ee.q.includes(Ye)));if(Ne.slice(0,Me).forEach(Ee=>{if(ee){let Ke=Ee.l.includes(ee.id),m=W.
has(Ee.id),q=c("button","cb-redondo cb-emi-mar");q.innerHTML=Ke||m?o.bien:o.mas,q.disabled=Ke,q.setAttribute("aria-pressed",String(Ke||m)),q.setAttribute("aria-label",Ke?"Ya está en la lista":(m?"Quitar":"Agregar")+" «"+
Ee.t+"»"),q.onclick=()=>{m?W.delete(Ee.id):W.add(Ee.id),k()},f.append(A(Ee,q));return}let Ye=K===Ee.id,aa=A(Ee),Le=aa.children[1],na=S("",()=>{K=Ye?0:Ee.id,k()},"cb-emi-c");if(na.append(...Le.childNodes),na.setAttribute(
"aria-expanded",String(Ye)),Le.replaceWith(na),f.append(aa),Ye){let Ke=c("div","cb-emi-o"),m=S("Que siga",()=>oe(Ee),"cb-fuerte"),q=S("Ponerla ya",()=>Pe(Ee));m.disabled=q.disabled=j,Ke.append(m),Oe()||Ke.append(q),aa.append(
Ke),aa.dataset.elegida="true"}}),Ne.length>Me){let Ee=c("li");Ee.append(S("Ver más",()=>{Me+=100,k()})),f.append(Ee)}Ne.length||f.append(c("li","cb-vacio","No hay ninguna con ese nombre.")),f.scrollTop=H;let Be=W.size;u(
a("eb-ok"),ee&&Be?"Agregar "+Be:"Listo"),ee?g(Be?"":"Toca el + de las que quieras."):a("eb-dice").textContent||g("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{Me=80,a("eb-l").scrollTop=0,k()},a("eb-x").onclick=
d,a("eb-ok").onclick=()=>{let f=T.find(H=>H.id===z),x=[...W].map(H=>R.find(ee=>ee.id===H)).filter(Boolean);d(),f&&x.length&&qe(async()=>(await he(f,x,!0),e.hizo("lista","Agregó "+bt(x.length)+" a la lista «"+f.name+"»",
{lista:f.name,n:x.length}),x.length===1?"«"+x[0].t+"» ya está en la lista.":"Se agregaron "+bt(x.length)+"."))};let I=null;function re(){let f=I;if(f){I=null,f.a.pause();try{f.g.disconnect()}catch{}f.a.removeAttribute(
"src"),k(),je()}}function Q(f){let x=I&&I.id===f.id;if(re(),x)return;let H=e.motor(),ee=new Audio,Ce=H.createGain();H.createMediaElementSource(ee).connect(Ce),Ce.connect(e.casa()),ee.src="/api/station/"+e.CFG.shortcode+"\
/file/"+f.id+"/play",ee.onended=ee.onerror=()=>{I&&I.a===ee&&re()},I={id:f.id,a:ee,g:Ce},ee.play().catch(()=>{}),k(),je()}let F=0;function X(f,x){let H=new Map;return f&&x.filter(ee=>ee.l.includes(f.id)).forEach(ee=>{let Ce=ee.
path.split("/").slice(0,-1).join("/");Ce&&H.set(Ce,(H.get(Ce)||0)+1)}),[...H].sort((ee,Ce)=>Ce[1]-ee[1]).map(ee=>ee[0])[0]||fs}function pe(f){F=f||0,a("emi-file").value="",a("emi-file").click()}let Ae=()=>{let f=se().filter(
ee=>!ee.is_jingle);w("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",s],["Elegir las canciones",()=>{let ee=Number(a("aqui").value)||
0;s(),pe(ee)},"fuerte"]]);let x=a("aqui");f.forEach(ee=>{let Ce=c("option","",ee.name);Ce.value=ee.id,x.append(Ce)});let H=c("option","","Ninguna por ahora");H.value=0,x.append(H)};a("emi-file").onchange=()=>{let f=[...a(
"emi-file").files],x=f.filter(ee=>(/^audio\//.test(ee.type)||bs.test(ee.name))&&ee.size<314572800),H=T.find(ee=>ee.id===F);if(f.length){if(!x.length){Y("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);
return}qe(async()=>{let ee=X(H,await ne()),Ce=Object.assign([],{nombres:new Set}),ze=[];for(let[Be,Ee]of x.entries()){let Ye=x.length>1?" ("+(Be+1)+" de "+x.length+")":"",aa=Ee.name.lastIndexOf("."),Le=Ee.name.slice(0,aa).
normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",na=Ee.name.slice(aa).toLowerCase(),Ke="Subiendo «"+Le.slice(0,60)+"»"+Ye,m=Wt(Le)+na;for(let q=2;R.some(J=>J.path===ee+"/"+m)||Ce.nombres.has(m);q++)
m=Wt(Le)+"-"+q+na;Ce.nombres.add(m),Y(Ke+"…");try{await e.enviar(Ee,ee,m,(xe,ke)=>Y(ke||Ke+"… "+Math.round(xe*100)+" %"));let q=null;for(let xe=0;xe<6&&!q;xe++)xe&&await io(700*xe),q=await e.buscar(ee,m);if(!q)throw new Error(
"no aparece");let J=String(q.media.title||""),ge=Le.split(/\s+[-–]\s+/);(!J||Wt(J.replace(/\.\w{2,5}$/,""))===m.slice(0,-na.length))&&await l("file/"+q.media.id,{method:"PUT",json:ge.length>1?{title:ge.slice(1).join(" \
- "),artist:ge[0]}:{title:Le}}).catch(()=>{}),Ce.push(q.media.id)}catch(q){if(q.cerrada)throw q;ze.push(Ee.name)}}if(!Ce.length)throw Fe("No se pudo subir. Revisa el internet e intenta otra vez.");let Ne=(await ne(!0)).filter(
Be=>Ce.includes(Be.id));return H&&await he(H,Ne,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+bt(Ce.length)+(H?" a la lista «"+H.name+"»":""),{n:Ce.length,lista:H?H.name:""}),(Ce.length===1?"«"+(Ne[0]?Ne[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+bt(Ce.length))+(H?", en «"+H.name+"».":".")+(ze.length?" No se pudo con "+bt(ze.length)+".":"")})}};function de(){if(e.yo().fase!=="lista"){w("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",s,"fuerte"]]);return}let f=Oe();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(f?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",s],["Sí, reiniciarla",()=>{s(),qe(async()=>{Re("Reiniciando la rad\
io…"),await l("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await io(4e3);for(let x=0;x<12;x++){let H=await l("status").catch(()=>null);if(H&&H.backendRunning&&H.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await io(2500)}throw Fe("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let ce=()=>!a("el").hidden||!a("eb").hidden,Ze=f=>{let x=Ba(e.zona(),new Date(
f*1e3));return Ot(Math.floor(x.m/60),x.m%60)};function ra(){let f=De(),x=Oe(),H=Date.now()/1e3;u(a("emi-t"),x==="yo"?"Tú, en vivo":f?f.t:"Mirando qué suena…"),u(a("emi-a"),x==="yo"?"La programación espera a que termi\
nes":f?[f.a,x?"en vivo":f.de?"de «"+f.de+"»":""].filter(Boolean).join(" · "):"");let ee=f&&!x?f.s:0,Ce=ee?Math.max(0,Math.min(ee,H-f.en)):0,ze=a("emi-pr");ze.parentNode.hidden=!ee,ze.style.transform=`scaleX(${ee?Ce/ee:
0})`,u(a("emi-r1"),ee?Dt(Ce):""),u(a("emi-r2"),ee?Dt(ee):""),a("emi-r1").parentNode.hidden=!ee;let Ne=a("emi-vivo");Ne.hidden=!x,x&&u(Ne,x==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+x+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!x;let Be=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Be,u(a("emi-n"),Be===
1?"1 oyente":Be+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=j||p!=="lista"}function fa(){let f=a("emi-dice"),x=a("p-radio");if(x.dataset.e=p==="cargando"&&T.length?"lista":p,f.textContent="",p==="cerrada"){
f.append(c("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let H=c("a","cb-fuerte","Entrar al panel");H.href="/login",H.target="_blank",H.rel="noopener",f.append(H,S(
"Ya entré",()=>{p="nada",Te(!0)}))}else if(p==="error")f.append(c("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),S("Intentar otra vez",()=>{p="nada",Te(!0)}));else if(p==="cargando"&&!T.length)f.append(
c("p","cb-aviso","Mirando cómo está la radio…"));else if(ae){let H=c("p","cb-aviso",ae.t);H.dataset.tono=ae.mal?"mal":"bien",f.append(H)}else if(ye){let H=c("p","cb-aviso","La radio está apagada: no suena.");H.dataset.
tono="mal",f.append(H,S("Encenderla",de,"cb-fuerte"))}ra(),(p==="lista"||T.length)&&(wa(),ya(),ja()),je(),k()}function wa(){let f=a("emi-cola");if(f.textContent="",!$.length){f.append(c("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let x=Oe();$.forEach(H=>{let ee=c("li"),Ce=c("span","cb-emi-c");if(Ce.append(c("b","",H.t),c("small","",[H.a,H.de?"«"+H.de+"»":H.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),ee.append(c("time","",H.va?"Enseguida":H.en&&!x?Ze(H.en):"Después"),Ce),!H.va&&H.id){let ze=c("button","cb-redondo");ze.innerHTML=o.quitar,ze.disabled=j,ze.setAttribute("aria-label","Quitar «"+H.t+"»"),
ze.onclick=()=>la(H),ee.append(ze)}f.append(ee)})}function ya(){let f=Ba(e.zona()),x=a("emi-dias"),H=a("emi-prog");if(x.dataset.de!==f.d+te){x.dataset.de=f.d+te,x.textContent="";for(let Le=0;Le<7;Le++){let na=lt(f.d,Le),
Ke=S(Le===0?"Hoy":Le===1?"Mañana":ot[Ct(na)-1].replace(/^./,m=>m.toUpperCase()),()=>{te=Le,ya()},"");Ke.setAttribute("aria-pressed",String(Le===te)),x.append(Ke)}}let ee=yt(f.d)+te,Ce=[];T.filter(Le=>Le.is_enabled&&!Le.
is_jingle&&Number(Le.num_songs)).forEach(Le=>(Le.schedule_items||[]).forEach(na=>{let Ke=mt(na.start_time),m=mt(na.end_time);wt(na,ee)&&Ce.push({l:Le,p:Ke,q:m,x:na}),m<Ke&&m>0&&wt(na,ee-1)&&Ce.push({l:Le,p:0,q:m,x:na,sigue:!0})})),
Ce.sort((Le,na)=>Le.p-na.p||Le.q-na.q),H.textContent="";let ze=Ce.length;if(te===0)for(let Le=Ce.length-1;Le>=0;Le--)Ce[Le].q>Ce[Le].p&&f.m>=Ce[Le].q+1&&Ce.splice(Le,1);Ce.forEach(({l:Le,p:na,q:Ke,x:m,sigue:q})=>{let J=L(
Le),ge=te===0&&f.m>=na&&(f.m<Ke||Ke<na),xe=S("",()=>J?e.misProgramas():U(Le.id),"cb-emi-p"),ke=c("span","cb-emi-c");ke.append(c("b","",Le.name),c("small","",(J?"Tu programa":q?"Sigue desde anoche, hasta las "+ie(dn(Ke)):
"Hasta las "+ie(m.end_time))+(ge?" · ahora":""))),xe.append(c("time","",q?"12:00 a. m.":Rt(m.start_time)),ke),xe.insertAdjacentHTML("beforeend",wn.ve);let ta=c("li");ge&&(ta.dataset.ya="true"),ta.append(xe),H.append(ta)}),
Ce.length||H.append(c("li","cb-vacio",ze?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ne=se().filter(Le=>Le.is_enabled&&Number(Le.num_songs)&&!(Le.schedule_items||[]).length),Be=Ne.
filter(Le=>Le.type==="default"&&!Le.is_jingle).map(Le=>"«"+Le.name+"»"),Ee=Ne.filter(Le=>Le.type!=="default"||Le.is_jingle).map(Le=>"«"+Le.name+"» "+Ge(Le)),Ye=P(T,ee),aa=a("emi-resto");aa.dataset.tono=Ye.length?"ojo":
"",u(aa,[Ye.length?Wa("No hay ninguna lista "+we(Ye))+" La radio se queda en silencio.":Be.length?(ze?"El resto del día ":"Todo el día ")+(Be.length>1?"se mezclan ":"suena ")+Ja(Be)+".":"",Ee.length?Wa((Ye.length||Be.length?
"También ":"Entre canciones ")+(Ee.length>1?"suenan ":"suena ")+Ja(Ee)):""].filter(Boolean).join(" "))}function ja(){let f=a("emi-l");f.textContent="",se().sort((x,H)=>Number(H.is_enabled)-Number(x.is_enabled)||x.name.localeCompare(
H.name,"es")).forEach(x=>{let H=c("li"),ee=S("",()=>U(x.id),"cb-emi-n"),Ce=Ge(x);ee.append(c("b","",x.name),c("small","",[bt(Number(x.num_songs)||0),x.total_length?Mt(x.total_length):"",x.is_enabled?Ce:"apagada"].filter(
Boolean).join(" · "))),H.dataset.si=String(!!x.is_enabled),H.append(ee,G(x)),f.append(H)})}a("emi-salta").onclick=Se,a("emi-pon").onclick=()=>t(),a("emi-nueva").onclick=V,a("emi-sube").onclick=Ae,a("emi-reinicia").onclick=
de,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=v,["el","eb"].forEach(f=>a(f).addEventListener("click",x=>{x.target===a(f)&&(f==="el"?v:d)()})),setInterval(()=>{document.hidden||!e.seVe()||(ra(),
Date.now()-Z>12e3&&p==="lista"&&!j&&!ce()&&(Z=Date.now(),Te(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&p==="cerrada"&&e.seVe()&&(p="nada",Te(!0))});let Pa=f=>Math.floor(
Date.parse(f)/1e3)||null,Oa=f=>new Date(f*1e3).toISOString();async function Ra(f,x){if(f==="historial")return Ga(await l("history?start="+encodeURIComponent(Oa(Number(x.desde)||0))+"&end="+encodeURIComponent(Oa(Number(x.
hasta)||Date.now()/1e3)))).map(H=>Object.assign(O(H.song),{cuando:H.played_at,dura:H.duration||0,lista:H.playlist||"",locutor:H.streamer||"",antes:H.listeners_start||0,despues:H.listeners_end||0}));if(f==="transmisiones"){
let[H,ee]=await Promise.all([l("streamers/broadcasts?per_page=300"),l("files?searchPhrase=10_Programas").catch(()=>[])]),Ce=new Map(Ga(ee).map(ze=>[String(ze.path).split("/").pop(),ze]));return Ga(H).map(ze=>{let Ne=Pa(ze.
timestampStart),Be=ze.recording&&Ce.get(ze.recording.path.split("/").pop()),Ee=Be&&!/^stream[\s_]+\d/i.test(Be.title||"")?O(Be):null;return{id:ze.id,desde:Ne,hasta:ze.timestampEnd?Pa(ze.timestampEnd):null,t:Ee?Ee.t:"",a:Ee?
Ee.a:"",s:ze.streamer&&ze.streamer.display_name||"",archivo:Be?Be.id:null,programa:null}})}if(f==="oir"&&Number(x.archivo))return e.oirPrograma(Number(x.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{
abrir:()=>{te=0,p!=="lista"||Date.now()-Z>4e3?Te(!0):fa()},trae:Ra,abierta:ce,tecla:f=>f.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(v(),!0):(d(),!0),_:()=>({e:p,cola:$,listas:T.map(f=>({id:f.id,n:f.name,si:f.is_enabled,
h:(f.schedule_items||[]).length,c:f.num_songs,o:f.backend_options})),todas:R?R.length:0,aviso:ae,ocupado:j,una:be})}}var Vt="audio/webm;codecs=opus",Xi=[1e3,2e3,4e3,8e3,15e3],vs=600*1e3,Ki=1600,gs=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
V12l3.200 2"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},er=e=>{
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},ys=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
round(e/1048576))+" MB",ws=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${yi(pa)}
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Bi(pa)}${ei(pa)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>
      <div class="cb-a-dos">${Vi(pa)}${ko(pa)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${In}${Ui}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${wi(pa)}${No(pa)}
        <div class="cb-mando">${Bn}${Ei}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${Io(pa)}
${ri()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${pa.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${pa.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Bo(pa)}
${Yo(pa)}
${si()}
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
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${ni}
      </section>
    </div>
    <div class="cb-espacio">${Ji(pa)}
${li()}
    </div>
  </div>
${Vo(pa)}${jo(pa)}${Si(pa)}${Hi(pa)}${Zi(pa)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Es=e=>Ka?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
    <li><b>Tu voz sigue al aire.</b> Puedes leer noticias en X, en Instagram o donde quieras.</li>
    <li>Para eso, abre la Cabina en <b>Safari</b>. Si la abres como aplicación, sin la barra de Safari, el iPhone le cierra el micrófono al salir.</li>
    <li>Si en la otra aplicación <b>suena</b> un video, el iPhone le da el sonido a ella y a ti te calla mientras dure. El video no sale al aire. Déjalos en silencio y no pasa nada.</li>
    <li>Cuando ese sonido termina, tu micrófono vuelve. Si no vuelve, regresa a la Cabina: se conecta sin que toques nada.</li></ul>`:e?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
    <li><b>La radio no se corta.</b> Tu teléfono cierra el micrófono a los pocos segundos, y en ese momento sigue tu música: la fila que preparaste o, si no hay canciones, un fondo suave.</li>
    <li><b>¿Quieres hablar mientras lees otra cosa?</b> Usa la pantalla dividida: la Cabina en una mitad y la otra aplicación en la otra. Así tu micrófono sigue abierto.</li>
    <li>Al volver sigues al aire, sin tocar nada. Tu micrófono se conecta otra vez y la Cabina te cuenta qué sonó mientras tanto.</li>
    <li>Si tardas mucho y ya no quedan canciones, sigue la programación de la radio. Cuando regresas, vuelves a entrar con tu micrófono cerrado: lo abres tú.</li>
    <li>Con el teléfono bloqueado puedes pausar la música o pasar a la que sigue desde la pantalla.</li></ul>`:`<h3>Mientras lees otras páginas</h3><ul class="cb-lista">
    <li><b>Tu micrófono sigue abierto.</b> Cambia de pestaña, minimiza la Cabina o abre otro programa: te siguen oyendo igual. Solo se cierra si lo silencias tú.</li>
    <li>Lo que suene en otra página <b>no sale al aire</b>. Ponte audífonos: así tampoco lo recoge tu micrófono.</li>
    <li>¿Quieres que los oyentes oigan un video? En <b>Música</b>, toca <b>Pasar el sonido de otra página</b> y elige la pestaña. Tócalo otra vez para quitarlo.</li>
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,Ss=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    ${Ka&&a?"<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>":a?"<li>Si sales de la página, la grabación se pone en pausa sola.</li>":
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
    ${Es(a)}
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
</dd></dl>`]});function ar({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:s}){let C=document.getElementById("webdj-original");C&&(C.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let l=document.createElement(
"div");l.innerHTML=ws(a,e).trim(),o.insertAdjacentElement("afterbegin",l.firstChild);let b=document.getElementById("cb"),u=n=>document.getElementById("cb-"+n),c={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{c=Object.assign(c,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in c&&(s?c.microfono=c.mic:c.mic&&c.vol>130&&(c.vol=100),delete c.mic);let S=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(c))}catch{}},p="lista",$=!1,T=!1,R=!1,ye=0,te=0,ae=null,_=null,Z=null,j=!1,O=0,y=0,L=0,se=0,Te=0,ne=!1,Y=null,qe=null,Fe=!1,Re=null,ia=null,Oe=null,De=null,Ie=!1,oe=-99,Pe="",Se=null,la,Xe,ie,Ve,
$e,Ge,P,we,_e,Qe,G,be,fe,le=null,Ue=null,r=!1,D=!1,U,v=c.microfono||"",ue=0,he=0,je=!1,ca=!1,sa="",da=0,i=new Set,V=new Float32Array(1024);function me(){let n=navigator.audioSession;if(!n)return;let M=le||r?"play-and-rec\
ord":p==="lista"?"auto":"playback";if(n.type!==M)try{n.type=M}catch{}}function h(){if(me(),!Se){Se=new(window.AudioContext||window.webkitAudioContext);let n=ea=>{let ua=Se.createGain();return ua.gain.value=ea,ua},M=()=>{
let ea=Se.createDynamicsCompressor();return ea.threshold.value=-3,ea.knee.value=0,ea.ratio.value=20,ea.attack.value=.002,ea.release.value=.2,ea};la=n(1),Xe=n(1),ie=n(0),Ve=M(),$e=Se.createMediaStreamDestination();try{$e.
channelCount=2}catch{}la.connect(Xe),Xe.connect(Ve),Ve.connect($e),Ge=n(c.vol/100),Qe=n(1),P=Se.createBiquadFilter(),P.type="highpass",P.frequency.value=80,we=Se.createDynamicsCompressor(),we.threshold.value=-26,we.knee.
value=14,we.ratio.value=3,we.attack.value=.005,we.release.value=.25,G=Se.createAnalyser(),G.fftSize=1024,fe=Se.createAnalyser(),fe.fftSize=256,fe.smoothingTimeConstant=.72,Ge.connect(G),Ge.connect(fe);let N=ha.conectar({
ctx:Se,G:n,maestro:la});_e=N.entra,N.sale.connect(Qe),Qe.connect(la);let ve=_=La.conectar({ctx:Se,voz:N.oreja,G:n,limitador:M});N.sonidos.connect(ve),N.oreja.connect(ie);let He=n(1);He.connect(ve),De={ctx:Se,bus:Xe,casa:ve,
maestro:la,intimo:ie,musica:He,G:n,limitador:M},z(),be=Se.createAnalyser(),be.fftSize=512,Ve.connect(be),ga.conectar({ctx:Se,maestro:la,casa:He,G:n});let We=Se.createConstantSource();We.offset.value=0,We.connect(la),We.start(),
setTimeout(ha.son.preparar,s?600:1500)}return Se.state!=="running"&&Se.resume().catch(()=>{}),Se}function z(){if(Se){try{Ge.disconnect(P)}catch{}try{Ge.disconnect(_e)}catch{}P.disconnect(),we.disconnect(),c.modo==="mesa"?
Ge.connect(_e):(Ge.connect(P),P.connect(we),we.connect(_e))}}let B=()=>(c.modo!=="mesa"||Aa.dentro().length>0)&&!La.sinEco(),K=(n,M,N=.02)=>{Se&&n.gain.setTargetAtTime(M,Se.currentTime,N)};async function W(n){if(r)return!1;
if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;r=!0,me(),h(),Ca(),!je&&!n&&xa("Abriendo el micró\
fono… Si el navegador te pregunta, toca «Permitir».","ojo");let M=setTimeout(()=>{r=!1,Ca(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra ot\
ra vez.","mal")},9e3),N=c.modo!=="mesa",ve={echoCancellation:B()&&(s||"all"),noiseSuppression:N,autoGainControl:N,channelCount:{ideal:N?1:2}},He=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:ve})}catch(ea){
if(ve.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(ea.name))throw ea;return ve.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:ve})}};await k();let We=I();We?ve.deviceId={exact:We.
id}:v&&(ve.deviceId={exact:v});try{let ea;try{ea=await He()}catch(Ta){if(!ve.deviceId||!/NotFound|Overconstrained/.test(Ta.name))throw Ta;v="",delete ve.deviceId,ea=await He()}!s&&!ve.deviceId&&(await k(),We=I(),We&&t(ea.
getAudioTracks()[0].label)!==We.n&&(ea.getTracks().forEach(Ta=>Ta.stop()),ve.deviceId={exact:We.id},ea=await He()));let ua=Q();return Me(),le=ea,Ue=Se.createMediaStreamSource(ea),Ue.connect(Ge),U=Se.createAnalyser(),U.fftSize=
1024,Ue.connect(U),ue=Date.now(),he=0,ea.getAudioTracks()[0].addEventListener("ended",()=>{le===ea&&(Me(),La.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Ca(),p==="graba"&&!j&&ka.corte(),
p!=="lista"&&g())}),ce=Date.now(),de=-99,ua!==Q()&&(D=!1),await re(),!0}catch(ea){let ua=ea&&ea.name;return xa(ua==="NotAllowedError"||ua==="SecurityError"?s?"El micrófono está bloqueado. Toca el candado (o «aA») junto a\
 la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":ua==="NotFoundError"?"No encuent\
ro ningún micrófono. Conecta uno y vuelve a tocar.":ua==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.",
"mal"),!1}finally{clearTimeout(M),r=!1,Ca()}}function Me(){if(Ue){try{Ue.disconnect()}catch{}Ue=null}if(le){let n=le;le=null,n.getTracks().forEach(M=>M.stop())}me()}function g(){setTimeout(()=>{if(s&&document.hidden)return g();
!le&&p!=="lista"&&W().then(n=>{n||g()})},2500)}let t=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),d=[],
A=0;async function k(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}La.leer(n),n=n.filter(N=>N.kind==="audioinput"&&N.label);let M=n.find(N=>N.deviceId==="default");d=n.filter(N=>N.deviceId&&!/^(default|communications)$/.
test(N.deviceId)).map(N=>({id:N.deviceId,n:t(N.label),raro:gs.test(N.label),equipo:!!M&&M.label.endsWith(N.label)})),d.sort((N,ve)=>N.raro-ve.raro||ve.equipo-N.equipo)}let I=()=>d.find(n=>n.id===v)||(s?null:d[0])||null;async function re(){
if(await k(),!d.length)return;let n=u("cual");n.textContent="";let M=(ve,He)=>{let We=document.createElement("option");We.value=ve,We.textContent=He,n.appendChild(We)};s&&M("","El de este equipo"),d.forEach(ve=>M(ve.id,ve.
n+(ve.equipo?" (el de este equipo)":ve.raro?" · programa, no micrófono":"")));let N=le&&!s&&d.find(ve=>ve.n===Q());n.value=(N||I()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.
mediaDevices.addEventListener("devicechange",()=>{La.antes(),clearTimeout(A),A=setTimeout(async()=>{await k(),await re(),La.cambio()},250)});let Q=()=>le?t(le.getAudioTracks()[0].label):"",F=!1,X=(n,M)=>{sa=n,F=!!M,da=Date.
now()+7e3,xa(n,"ojo")};async function pe(){if(je||s||p!=="lista")return;je=!0;let n=Q(),M=v;i.add(n),xa(`«${n}» no da sonido. Pruebo otro micrófono…`,"ojo");let N=new Set([n]);for(let{id:ve,n:He}of d.slice())if(!(N.
has(He)||!le||p!=="lista")&&(N.add(He),v=ve,!!await W())){for(let We=0;We<14&&!he;We++)await new Promise(ea=>setTimeout(ea,100));if(he){je=!1,X(`«${n}» no da sonido, así que puse «${He}». Habla para probarlo.`),La.abierto();
return}i.add(He)}le&&p==="lista"&&(v=M,await W()),je=!1,ca=!0}let Ae=0,de=-99,ce=0,Ze=0,ra=0,fa=0,wa=0,ya=()=>{G.getFloatTimeDomainData(V);let n=0,M=0;for(let N of V){n+=N*N;let ve=Math.abs(N);ve>M&&(M=ve)}return M>.985&&
(Ze=Date.now()),10*Math.log10(n/V.length+1e-10)};function ja(n){if(le){U.getFloatTimeDomainData(V);for(let M of V)if(M>1e-5||M<-1e-5){!he&&c.microfono!==v&&(c.microfono=v,S()),he=n;return}}}let Pa=!s||Ka&&!Nt();function Oa(){
if(!le||j||Se.state!=="running")return!1;let n=le.getAudioTracks()[0],M=Date.now()-he;return M<(document.hidden?400:700)||Pa&&!n.muted&&n.readyState==="live"&&M<(s?8e3:2e4)}let Ra=0;setInterval(f,100);function f(){if(!Se)
return;let n=Ra=Date.now();p!=="lista"&&Se.state!=="running"&&n-Ae>1200&&(Ae=n,La.revisar(),Se.resume().catch(()=>{}),xa("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let M=p==="graba",N=M&&ka.enPausa(),
ve=Ie=Aa.medir(),He=Aa.privado(),We=p==="lista"?"":Aa.nombres(),ea=[p,j,!!le,N].join();if(ea!==Pe&&(Pe=ea,Aa.cambio()),ve&&!Z&&at.habla(),!le){oe=-99,ga.nivelar(ve),St.nivelar(ve),ha.son.nivelar(ve),st.voz(!1),b.style.setProperty(
"--n",0),M&&!r&&xa(N?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","ojo");return}let ua=oe=ya();ja(n);let Da=n-Math.max(he,ue);M&&s&&!j&&!N&&!r&&he&&Da>2e3&&ka.corte(),
!he&&Da>1500&&!ca&&!je&&!s&&p==="lista"&&pe(),de=Math.max(de-1.1,ua),ua>-52&&(ce=n),ua>-38&&(ra=n,D=!0);let Ta=!j&&n-ra<900;Ta&&!Z&&at.habla(),ga.nivelar(Ta||ve),St.nivelar(Ta||ve),ha.son.nivelar(Ta||ve),st.voz(!j&&ua>-38),
La.vigilar(n),b.style.setProperty("--n",Math.max(0,Math.min(1,(ua+58)/46)).toFixed(2));let Ia=String(j&&p!=="lista"&&n-ra<700);b.dataset.habla!==Ia&&(b.dataset.habla=Ia);let nt=j&&p==="aire"&&Be<.01&&!ga.cancion()&&!ga.separador()&&
!ha.son.suenan()&&!St.suena();nt||(wa=n),!(na||r||je||n-fa<700)&&(fa=n,N?xa("En pausa: no se está grabando nada.","ojo"):j?xa(n<da&&F?sa:He?M?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los \
oyentes no los oyen.":We?"Tu micrófono está cerrado. Se oye a "+We+(ga.cancion()?" y la música.":"."):ga.cancion()?"Micrófono cerrado: solo se oye la música.":ha.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":
nt?"Micrófono cerrado y sin música: la radio está en silencio.":M?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no te escuchan.",n-wa>4e3&&!We&&!He?"mal":"ojo"):Da>2500&&!(s&&he)?xa(he?"No\
 entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navega\
dor del todo y vuelve a abrirlo.","mal"):n<da&&(F||!D)?xa(sa,"ojo"):n-ce>3500?xa(p==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en\
 silencio, todo va bien.","ojo"):n-Ze<1800?xa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):de<-34?xa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):p==="volviendo"?xa("Tu m\
icrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):xa(p==="aire"?"Te están oyendo bien.":M?"Se está grabando bien.":ka.para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien.\
 Cuando quieras, sal al aire.","bien"))}let x=u("fuego"),H=x.getContext("2d"),ee=new Uint8Array(128),Ce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,ze=0,Ne=0,Be=0,Ee=u("nivel"),Ye=new Float32Array(
72);function aa(){let n=x.clientWidth||260,M=Math.min(window.devicePixelRatio||1,2);ze=n,x.width=x.height=Math.round(n*M),H.setTransform(M,0,0,M,0,0)}function Le(n){if(requestAnimationFrame(Le),document.hidden||n-Ne<32)return;
Ne=n,(!ze||x.clientWidth!==ze)&&aa();let M=ze/2,N=ze*.315,ve=!!(Se&&le),He=p==="aire";ve&&fe.getByteFrequencyData(ee),H.clearRect(0,0,ze,ze),H.lineCap="round";for(let We=0;We<72;We++){let ea=Math.abs((We+36)%72-36)/36,ua=ve?
Math.pow(ee[2+Math.floor(ea*58)]/255,1.5):0,Da=Ce?.05:.05+.035*Math.sin(n/700+We*.7);Ye[We]+=(Math.max(ua,Da)-Ye[We])*.38;let Ta=We/72*Math.PI*2+Math.PI/2,Ia=3+Ye[We]*ze*.15,nt=Math.cos(Ta),ft=Math.sin(Ta);H.strokeStyle=
j?"rgba(180,160,200,.35)":`hsla(${8+Ye[We]*42},100%,${46+Ye[We]*24}%,${ve?.95:.4})`,H.lineWidth=ze*.0135,H.beginPath(),H.moveTo(M+nt*N,M+ft*N),H.lineTo(M+nt*(N+Ia),M+ft*(N+Ia)),H.stroke()}if(Se){be.getFloatTimeDomainData(
V);let We=0;for(let ea=0;ea<512;ea++){let ua=Math.abs(V[ea]);ua>We&&(We=ua)}Be=Math.max(We,Be*.9),Ee.style.transform=`scaleX(${Math.min(1,Math.pow(Be,.6)).toFixed(3)})`}if(He||p==="graba"&&!ka.enPausa()){let We=.5+.5*Math.
sin(n/420);H.strokeStyle=`rgba(${He?"255,70,20":"251,238,214"},${.25+We*.35})`,H.lineWidth=2,H.beginPath(),H.arc(M,M,N-5,0,7),H.stroke()}}requestAnimationFrame(Le);let na=null,Ke=null,m=n=>b.querySelectorAll("[data-graba\
rme]").forEach(M=>za(M,n));function q(){if(na||p!=="lista")return;if(Ke){Ke.pause(),Ke=null,Ca();return}if(!le||!window.MediaRecorder)return;let n=MediaRecorder.isTypeSupported(Vt)?Vt:"",M=new MediaRecorder($e.stream,n?{
mimeType:n}:{}),N=[];na=M;let ve=6,He=()=>{m(ve?"Habla ahora… "+ve:"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bien"),ve-- >0?setTimeout(He,1e3):M.stop()};M.ondataavailable=We=>{We.data.size&&N.push(We.
data)},M.onstop=()=>{na=null;let We=URL.createObjectURL(new Blob(N,{type:M.mimeType})),ea=new Audio(We);Ke=ea,La.por(ea),ea.onended=ea.onpause=()=>{URL.revokeObjectURL(We),Ke===ea&&(Ke=null),Ca()},ea.play().catch(()=>{Ke=
null,Ca()}),Ca()},M.start(),He()}let J=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",ge=(n,M)=>JSON.stringify({type:"hello",data:{mime:Vt,user:n.u,password:n.p,audio:{channels:2,
bitrate:M}}});function xe(n,M){let N=String(n&&n.reason||"");return/auth/i.test(N)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(N)?{clave:!0,t:"Falta el usuari\
o o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(N)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:M?"La emisor\
a cortó la conexión"+(N?" («"+N+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let ke=()=>{let n=u("usuario").value.trim(),M=u("clave").value;return n&&M?{u:n,
p:M}:null};function ta(){let n=ke();if(!n)return zt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let M=u("comprobar");return M.disabled=!0,M.textContent="Comprobando…",zt(""),new Promise(N=>{let ve=!1,
He=!1,We=0,ea=(Da,Ta,Ia)=>{He||(He=!0,clearTimeout(We),M.disabled=!1,M.textContent="Comprobar la clave",Fe=Da,zt(Ta,Ia),Da&&ma(n),Ca(),N(Da))},ua;try{ua=new WebSocket(J(),"webcast")}catch{ea(!1,"No se pudo llegar a la em\
isora.","mal");return}We=setTimeout(()=>{try{ua.close()}catch{}ea(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),ua.onopen=()=>{ve=!0,ua.send(ge(n,128)),setTimeout(()=>{ua.readyState===1&&(ea(!0,"Clave corr\
ecta. No salió nada al aire.","bien"),ua.close(1e3))},Ki)},ua.onclose=Da=>{let Ta=xe(Da,ve);ea(!1,Ta.t,"mal")}})}function ma(n){if(c.usuario=n.u,S(),Fe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.
store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function va(){if(p==="graba")return ka.terminar();if(p==="lista"&&ka.para()==="grabar")return ka.
empezar();if(p!=="lista")return Ut();if(Qa(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Vt))return Qa(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actua\
lízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(h(),!u("titulo").value.trim())return Qa("Ponle nombre a tu programa.","titulo");if(!ke())return Qa("Falta tu clave de locuto\
r.",u("usuario").value.trim()?"clave":"usuario");at.sostener();let n=M=>(at.soltar(),Qa(M));if(!le){if(!await W())return n("Primero hay que abrir el micrófono.");La.abierto()}if(Ke&&Ke.pause(),Re&&Re.live&&Re.live.is_live&&
(await qt(),Re&&Re.live&&Re.live.is_live))return n("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");tt(T),D||j?Na():Va()}function Ea(){tt(!1),T&&le&&(Me(),La.cerrado())}function Va(n=Na,M="\
Salir así"){let N=0,ve=He=>()=>{clearInterval(N),$a(),He()};gt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",
[["Elegir otro",ve(()=>Qa("Elige otro micrófono y habla para probarlo.","cual"))],[M,ve(n)]]),N=setInterval(()=>{u("hoja").hidden?clearInterval(N):D&&ve(n)()},150)}let qa=0;function Na(){let n=j?5:3;p="conectando",ga.cerrar(),
Ha("mic"),Ca(),window.scrollTo(0,0);let M=()=>gt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${n+1}</p><p>${j?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":
"Respira. En cuanto llegue a cero te escuchan."}</p>`,(j?[["Abrir mi micrófono",()=>{T=!1,tt(!1),M()}]]:[]).concat([["Todavía no",()=>{clearTimeout(qa),at.soltar(),p="lista",Ea(),$a(),Ca()}]]));M();let N=()=>{let ve=u(
"cuenta");if(ve&&(ve.textContent=n),n-- >0){qa=setTimeout(N,1e3);return}Ft=u("mic"),$a(),qe=ke(),O=0,y=0,L=0,Te=0,ne=!1,Fa()};N()}function Fa(){clearTimeout(se),se=0;let n=Number(c.kbps)||128,M={ws:null,rec:null,abierto:!1,
seguro:!1,fin:!1};Y=M,Ca();try{M.ws=new WebSocket(J(),"webcast")}catch{return oa(M,null)}let N=setTimeout(()=>{if(!M.abierto){try{M.ws.close()}catch{}oa(M,null)}},12e3);M.ws.onopen=()=>{if(clearTimeout(N),M.abierto=!0,Y!==
M){M.ws.close(1e3);return}M.ws.send(ge(qe,n)),M.rec=new MediaRecorder($e.stream,{mimeType:Vt,audioBitsPerSecond:n*1e3}),M.rec.ondataavailable=ve=>{ve.data.size&&M.ws.readyState===1&&M.ws.send(ve.data)},M.rec.start(1e3),setTimeout(
()=>{Y===M&&M.ws.readyState===1&&Je(M)},Ki)},M.ws.onclose=ve=>{clearTimeout(N),oa(M,ve)}}function Je(n){n.seguro=!0;let M=p==="volviendo";if(p="aire",L=0,O||(O=Date.now()),ma(qe),zt(""),uo(),!M){cr(),fo(),c.emisiones=[{en:Date.
now(),t:c.titulo,h:c.habla}].concat(c.emisiones||[]).slice(0,80),S();try{history.pushState({afCabina:1},"")}catch{}}En(),ga.alDia(),Ca(),setTimeout(qt,4e3),ha.son.alistarFondo()}function oa(n,M){if(n.fin)return;if(n.fin=
!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(Y!==n||(Y=null,$))return;let N=xe(M,n.abierto);if(!O||N.clave){Za(!!O?N.t:""),N.clave&&(Fe=!1,zt(N.t,"mal")),Qa(N.t,N.clave?"clave":"");return}if(Z&&(Z.cayo=!0),
p="volviendo",ne=!1,L||(L=Date.now(),y=0),Date.now()-L>vs&&!Z){Za("Se perdió la conexión y no se pudo volver.");return}se=setTimeout(Fa,Xi[Math.min(y++,Xi.length-1)]),Ca()}window.addEventListener("online",()=>{p==="vol\
viendo"&&!Y&&!$&&(clearTimeout(se),Fa())});function ba(){clearTimeout(se),se=0;let n=Y;if(Y=null,$=!0,L=0,p="volviendo",ne=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}
Ca()}function Ua(){$=!1,y=0,tt(!0),Fa()}function Ut(){if(p==="conectando"){Za("");return}gt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",$a],["Sí, terminar",()=>{$a(),
K(Xe,0,.25),setTimeout(()=>{Za("fin"),K(Xe,1)},900)},"fuerte"]])}function Za(n){dt.porque(n==="fin"?"":n),Aa.privado()&&Aa.secreto(!1),clearTimeout(se),clearTimeout(qa),se=0;let M=O?(Date.now()-O)/1e3:0,N=Y;if(Y=null,qe=
null,M&&c.emisiones&&c.emisiones[0]&&(c.emisiones[0].fin=Date.now(),S()),N){if(N.fin=!0,N.rec&&N.rec.state!=="inactive")try{N.rec.stop()}catch{}try{N.ws.close(1e3)}catch{}}$=!1,at.soltar(),p="lista",O=0,M&&(T=!1),Ea(),M&&
(ga.callar(),ha.acabo(),St.quitar()),ia&&(ia.release().catch(()=>{}),ia=null);let ve=ur();try{history.state&&history.state.afCabina&&history.back()}catch{}Ca(),qt(),M&&ve.then(He=>{Oe=He,gt(n==="fin"?"Programa terminado":
"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${M>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${er(
M)}</dd>${Te?`<dt>Máximo de oyentes</dt><dd>${Te}</dd>`:""}${He?`<dt>Tu copia</dt><dd>${ys(He.peso)}</dd>`:""}</dl>`,(He?[["Descargar la copia",()=>{let We=document.createElement("a");We.href=He.url,We.download=He.nombre,
document.body.appendChild(We),We.click(),We.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{$a(),Ya.abrir()}]],M>15?[["Ver el reporte",Kt]]:[],[["Listo",$a,"fuerte"]]))})}function Kt(){$a();let n=dt.reporte();Ha(
"reportes"),n.then(M=>{M&&b.dataset.vista==="reportes"&&st.irA("reportes","/"+M)})}let rt=null,ht="",vt=0,co=n=>{ht=n.title+"|"+n.artist,vt=0,Y&&Y.ws&&Y.ws.readyState===1&&Y.ws.send(JSON.stringify({type:"metadata",data:n}))};
function uo(){let n=u("titulo").value.trim(),M=u("habla").value.trim();c.titulo=n,c.habla=M,S(),rt={title:n||"En vivo",artist:M||e.station},co(rt)}function lr(){if(p!=="aire"||!rt)return;let n=c.anuncia!==!1&&j&&ga.cancion(),
M=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:rt;M.title+"|"+M.artist===ht?vt=0:vt?Date.now()-vt>1400&&co(M):vt=Date.now()}function fo(){let n=u("titulo").value.trim(),M=u("habla").value.trim();n&&(c.recientes=[{t:n,
h:M}].concat((c.recientes||[]).filter(N=>N.t!==n)).slice(0,5),S(),en())}function en(){let n=u("recientes"),M=(c.recientes||[]).filter(N=>N.t!==u("titulo").value.trim());n.textContent="",n.hidden=!M.length||p!=="lista",M.
forEach(N=>{let ve=document.createElement("button");ve.type="button",ve.textContent=N.t,ve.onclick=()=>{u("titulo").value=N.t,u("habla").value=N.h||"",c.titulo=N.t,c.habla=N.h||"",S(),en()},n.appendChild(ve)})}let an=null;
function cr(){if(c.copia)try{let n=new MediaRecorder($e.stream,{mimeType:Vt,audioBitsPerSecond:128e3}),M=[];n.ondataavailable=N=>{N.data.size&&M.push(N.data)},n.start(5e3),an={r:n,partes:M,t:u("titulo").value.trim(),d:new Date}}catch{
an=null}}function ur(){let n=an;return an=null,n?(Oe&&(URL.revokeObjectURL(Oe.url),Oe=null),new Promise(M=>{let N=()=>{let ve=new Blob(n.partes,{type:"audio/webm"}),He=n.d,We=ea=>String(ea).padStart(2,"0");M(ve.size?{url:URL.
createObjectURL(ve),peso:ve.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+He.getFullYear()+"-"+We(He.getMonth()+1)+"-"+We(He.getDate())+" "+We(He.getHours())+"."+We(He.getMinutes())+".webm"}:null)};
if(n.r.state==="inactive")N();else{n.r.onstop=N;try{n.r.stop()}catch{N()}}})):Promise.resolve(null)}let po=0,mo=0;function qt(){return clearTimeout(po),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?
n.json():Promise.reject()).then(n=>{Re=n,mo=Date.now();let M=n.listeners&&n.listeners.current||0,N=!!(n.live&&n.live.is_live);p==="aire"&&(Te=Math.max(Te,M),N&&(ne=!0)),u("oyentes").innerHTML=pa.gente+" "+M+(M===1?" oyen\
te":" oyentes"),u("oyentes").hidden=!1,tn()}).catch(()=>{Re=null,tn()}).then(()=>{po=setTimeout(qt,p==="aire"&&!ne?4e3:12e3)})}function tn(){let n=Re&&Re.now_playing&&Re.now_playing.song,M=u("suena");if(p==="graba")M.textContent=
"La radio sigue con lo suyo: esto no sale al aire.";else if(p==="aire")M.textContent=ne?s?Pa?"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"Estás en toda la radio. Si sales de aquí, tu músic\
a sigue.":"La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.":"Entrando… los oyentes te oirán en unos segundos.";else if(p==="volviendo")M.textContent=$?"Suena la programación. Al volver entra\
s otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(p==="conectando")M.textContent="Entrando a la emisora…";else if(!Re)M.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se\
 pudo consultar la emisora. Reintentando…";else if(Re.live&&Re.live.is_live)M.textContent="Ahora mismo hay alguien al aire: "+(w(n&&n.title)||"programa en vivo");else{let N=Math.round((Re.now_playing&&Re.now_playing.remaining||
0)-(Date.now()-mo)/1e3);za(M,"En la radio suena "+(w(n&&n.title)||"la programación")+(N>0?" · le quedan "+Math.floor(N/60)+":"+String(N%60).padStart(2,"0"):""))}}async function En(){try{navigator.wakeLock&&p!=="lista"&&
!ia&&(ia=await navigator.wakeLock.request("screen"),ia.addEventListener("release",()=>{ia=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(p==="graba"&&ka[document.hidden?"sale":"vuelve"](),document.hidden){
(p==="aire"||p==="volviendo")&&Se&&(Z={en:Date.now(),reloj:Se.currentTime,cayo:!1},at.sale());return}let n=Z;Z=null,En(),Se&&Se.state!=="running"&&Se.resume().catch(()=>{}),p==="lista"?qt():n&&dr(n)});let bo=n=>n<60?Math.
round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function dr(n){let M=(Date.now()-n.en)/1e3,N=at.vuelve()||{canciones:[],nada:0},ve=M-(Se.currentTime-n.reloj),He=N.canciones,We="la radio siguió con su \
programación.",ea=Ka&&s&&!j&&N.sinVoz>3e3?Nt()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+bo(N.sinVoz/1e3)+": otra aplicación usó el sonido, o no abri\
ste la Cabina en Safari.":"";if(le&&!j&&setTimeout(()=>{p!=="lista"&&le&&!document.hidden&&Date.now()-he>1200&&W(!0)},1300),N.cedida){At("Volviste al aire"+(ha.son.fondo()?" con un fondo suave":"")+". Mientras no estabas\
, "+We+" Abre tu micrófono para hablar.",!0);return}if(n.cayo){At((p==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+We,!0);return}if(ve>7){At("Sigues al aire. Tu t\
eléfono detuvo la Cabina "+bo(ve)+" y en ese rato "+We+ea,!0);return}M<3||!s&&!He.length&&!N.fondo&&!n.cerro||At("Sigues al aire. "+(He.length?"Mientras no estabas siguió tu música: «"+He[He.length-1]+"».":N.fondo?"\
Mientras no estabas sonó un fondo suave. Se va cuando hables.":ea?"":"Nada se cortó.")+(j?" Tu micrófono está cerrado.":ea),!0)}window.addEventListener("beforeunload",n=>{(p==="aire"||p==="volviendo"||p==="graba"||ka.
subiendo()||Aa.dentro().length)&&(n.preventDefault(),n.returnValue="")}),window.addEventListener("popstate",()=>{if(!(ga.atras()||ho.atras())&&(p==="aire"||p==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}
Ut()}});let ho=ui(),Sn=n=>document.documentElement.classList.toggle("cb-tapado",n||!u("hoja").hidden||ga.abierta()||ka.abierta()||Ya.abierta()||Aa.abierta()||Lt.abierta()),nn=(n,M)=>dt.anota(n,M),ga=Uo({anota:nn,$:u,I:pa,
CFG:e,O:c,recordar:S,motor:h,limpiarTitulo:w,movil:s,tapar:Sn,ver:n=>Ha(n),alAire:()=>p!=="lista",hablaLuego:()=>R&&qn(),sinFonos:()=>p!=="lista"&&!!le&&!j&&!La.oye(),sinMusica:()=>hr(),empieza:()=>ha.son.pararFondo()}),
An=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch{}},La=ai({$:u,O:c,recordar:S,motor:h,suave:K,hoja:gt,cerrarHoja:$a,abrirMic:W,avisar:n=>X(n,!0),pintar:()=>Ca(),yo:()=>({fase:p,mudo:j,flujo:le,crudo:U,senal:he,mics:d,
ocupado:!!na||r||je})}),ha=Xo({anota:nn,$:u,O:c,recordar:S,motor:h,movil:s,mesa:()=>ga,pintar:()=>Ca(),yo:()=>({aire:p!=="lista",graba:p==="graba",abierto:!!le,oye:La.oye()})}),at=ti({movil:s,foto:e.logo,mirar:()=>{Date.
now()-Ra>150?f():(ja(Date.now()),Ie=Aa.medir())},mesa:()=>ga,son:()=>ha.son,sinPrueba:()=>ha.dejarPrueba(),ceder:ba,retomar:Ua,yo:()=>({aire:p==="aire"||p==="volviendo",graba:p==="graba",mudo:j,abierto:!s&&!!le&&!j,parado:!!Se&&
Se.state!=="running",voz:Oa()||Aa.acompanan(),habla:le&&!j?ra:0,suena:!!ga.cancion()||!!ga.separador()||ha.son.suenan()>0||St.suena(),cancion:ga.cancion()})}),St=Po({$:u,O:c,movil:s,motor:h,piezas:()=>De,avisar:n=>X(n,!0),
pintar:()=>Ca(),anota:nn}),Tn=window.AF_WEB||e.webOrigin,st=ci({$:u,web:Tn,ver:n=>Ha(n),seVe:n=>(window.innerWidth<900||kn()?b.dataset.vista:n==="guion"?b.dataset.centro:b.dataset.derecha)===n,sinLeer:fr,pantalla:n=>{b.dataset.
pantalla=String(n),rn()},trae:(n,M)=>Lt.trae(n,M),yo:()=>{let n=ga.cancion(),M=ga.queda();return{alAire:p==="aire"||p==="volviendo",desde:O||null,microfono:le?j?"cerrado":"abierto":"apagado",cancion:n?n.t:null,quedan:n&&
M?Math.round(M):null}}});function fr(n){Mn=n,b.querySelectorAll(".cb-cuantos").forEach(M=>{M.hidden=!n,za(M,n>99?"99+":String(n))}),u("ver-mens").setAttribute("aria-label",n?"Mensajes, "+n+" sin leer":"Mensajes"),wo()}let Mn=0,
on={$:u,I:pa,CFG:e,O:c,recordar:S,motor:h,movil:s,limpiarTitulo:w,hoja:gt,cerrarHoja:$a,tapar:Sn,atras:ho,faltar:n=>Qa(n),contarle:(n,M)=>At(n,!!M),pintar:()=>Ca(),mesa:()=>ga,efectos:()=>ha,audifonos:La,casa:()=>_},Ya=zo(
Object.assign({hizo:(...n)=>dt.hizo(...n),grabadora:()=>ka,zona:()=>Re&&Re.station&&Re.station.timezone||"America/Chicago",aire:()=>p!=="lista"&&p!=="graba",grabar:()=>{Ha("mic"),ka.elegir("grabar"),window.scrollTo(0,0)}},
on)),vo=!1,ka=Ai(Object.assign({pronto:n=>{vo=n,Aa.cambio()},guardada:n=>dt.guardada(n),programas:()=>Ya,abrirMic:n=>W(n),voz:n=>tt(n),habla:()=>{T=!1},despierta:()=>En(),sigueFuera:()=>Pa,esperarVoz:n=>Va(n,"Grabar así"),
nodo:()=>Ve,chorro:()=>$e.stream,yo:()=>({aire:p==="aire"||p==="volviendo",mudo:j,callado:T,flujo:le,oida:D,conSenal:he}),fase:n=>{n==="lista"&&Aa.privado()&&Aa.secreto(!1),p=n,fa=0,n==="graba"?at.sostener():n==="lista"&&
(at.soltar(),St.quitar()),n==="graba"&&Ha("mic"),Aa.cambio()},suelta:()=>{T=!1,Ea(),ia&&(ia.release().catch(()=>{}),ia=null)}},on)),Aa=Fi(Object.assign({cb:b,web:Tn,correo:(...n)=>st.correo(...n),nodos:()=>De,anota:nn,hizo:(...n)=>dt.
hizo(...n),silenciar:n=>tt(n),aMensajes:()=>Ha("mensajes"),yo:()=>({fase:p,mudo:j,flujo:le,pausa:p==="graba"&&ka.enPausa(),pronto:p==="conectando"?"aire":vo?"graba":"",titulo:c.titulo||"",habla:(c.habla||"").trim(),nivel:oe,
hace:p==="graba"?Math.round(ka.dura()*1e3):O?Date.now()-O:null}),ecoDe:()=>{if(!le||r||!B())return;le.getAudioTracks()[0].getSettings().echoCancellation===!1&&W(!0)},timbre:()=>{An([90,60,90]),!(!Se||Se.state!=="running"||
p!=="lista"&&!La.oye())&&[[784,0],[1047,.16]].forEach(([n,M])=>{let N=Se.createOscillator(),ve=Se.createGain(),He=Se.currentTime+M;N.frequency.value=n,ve.gain.setValueAtTime(0,He),ve.gain.linearRampToValueAtTime(.16,He+.015),
ve.gain.exponentialRampToValueAtTime(.001,He+.5),N.connect(ve),ve.connect(_),N.start(He),N.stop(He+.55)})},hablan:n=>u("inv-on").toggleAttribute("data-habla",n.length>0)},on)),dt=Qi({movil:s,correo:(...n)=>st.correo(...n),
empieza:()=>Aa.empieza(),cuentas:()=>Aa.cuentas(),mira:()=>({fase:p,desde:O,cedida:$,flujo:!!le,mudo:j,pausa:p==="graba"&&ka.enPausa(),fuera:s&&!!Z,cancion:ga.cancion(),fondo:ha.son.fondo(),efecto:ha.activa()==="natural"?
"":ha.nombre(),titulo:rt&&p!=="graba"?rt.title:c.titulo,habla:c.habla,habla1:!!le&&!j&&Date.now()-ra<900,suena:!!ga.cancion()||!!ha.son.fondo()||St.suena(),ellos:Ie,oyentes:Re&&Re.listeners?Re.listeners.current||0:null})}),
Lt=Yi(Object.assign({pide:Ya.pide,enviar:Ya.enviar,buscar:Ya.buscar,entrar:Ya.entrar,misProgramas:n=>Ya.abrir(n),oirPrograma:Ya.oirlo,aReportes:()=>Ha("reportes"),hizo:(...n)=>dt.hizo(...n),zona:()=>Re&&Re.station&&Re.station.
timezone||"America/Chicago",np:()=>Re,yo:()=>({fase:p}),seVe:()=>b.dataset.vista==="radio"},on)),za=(n,M)=>{n.textContent!==M&&(n.textContent=M)};function xa(n,M){let N=u("dice");za(N,n),N.dataset.tono=M||""}function zt(n,M){
let N=u("entrada-dice");N.hidden=!n,za(N,n),N.dataset.tono=M||""}let pr={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},go={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},
Cn="efectos";function Ha(n){n==="sonidos"?n=Cn:go[n]==="sonidos"&&(Cn=n);let M=go[n]||n;n==="guion"||n==="musica"?Ht("centro",n):(n==="mensajes"||M==="sonidos")&&Ht("derecha",n==="mensajes"?n:"sonidos"),b.dataset.vista!==
n&&(b.dataset.vista=n,b.querySelectorAll("[data-ver]").forEach(N=>{N.dataset.ver===M?N.setAttribute("aria-current","page"):N.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),b.querySelectorAll(
".cb-lados button").forEach(N=>N.setAttribute("aria-pressed",String(N.dataset.lado===Cn))),b.querySelectorAll("[data-espacio]").forEach(N=>{N.dataset.espacio===(kn()?n:"mic")?N.setAttribute("aria-current","page"):N.removeAttribute(
"aria-current")}),n==="separadores"&&ga.precargar(),n==="efectos"&&(h(),ha.son.preparar()),n==="radio"&&Lt.abrir(),jn()}function Ht(n,M){b.dataset[n]=M,b.querySelectorAll("[data-"+n+"]").forEach(N=>{N!==b&&N.setAttribute(
"aria-pressed",String(N.dataset[n]===M))}),jn()}function kn(){return b.dataset.vista==="radio"||b.dataset.vista==="reportes"}let jn=()=>{st.mostrar(window.innerWidth<900||kn()?[b.dataset.vista]:[b.dataset.centro,b.dataset.
derecha]),rn()};function rn(){let n=window.visualViewport,M=window.innerHeight,N=window.innerWidth<900&&!!n&&n.scale<1.1&&M-n.height>130&&["guion","mensajes","reportes"].includes(b.dataset.vista);b.dataset.teclado=String(
N);let ve=N?n.offsetTop:b.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,He=N?M-n.offsetTop-n.height:M-b.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;b.style.setProperty("--a\
rriba",Math.round(b.dataset.pantalla==="true"&&!N?0:ve)+"px"),b.style.setProperty("--abajo",Math.round(Math.max(0,He))+"px")}function Qa(n,M){let N=u("falta");if(N.hidden=!n,N.dataset.bien="false",za(N,n),M){Ha(pr[M]);let ve=u(
M);ve.scrollIntoView({block:"center",behavior:Ce?"auto":"smooth"}),setTimeout(()=>ve.focus({preventScroll:!0}),Ce?0:350)}}let yo=0;function At(n,M){Qa(n),u("falta").dataset.bien=String(M),clearTimeout(yo),yo=setTimeout(()=>{
u("falta").textContent===n&&Qa("")},M?8e3:25e3)}let Ft=null;function gt(n,M,N){u("hoja").hidden&&(Ft=document.activeElement),u("hoja-t").textContent=n,u("hoja-c").innerHTML=M;let ve=u("hoja-b");ve.textContent="",(N||[["E\
ntendido",$a,"fuerte"]]).forEach(([He,We,ea])=>{let ua=document.createElement("button");ua.type="button",ua.textContent=He,ua.className=ea==="fuerte"?"cb-fuerte":"cb-suave",ua.onclick=We,ve.appendChild(ua)}),u("hoja").hidden=
!1,document.documentElement.classList.add("cb-tapado"),ve.lastChild.focus({preventScroll:!0})}function $a(){u("hoja").hidden=!0,Sn(!1),Ft&&Ft.focus&&Ft.focus({preventScroll:!0})}function Ca(){me();let n=p==="aire",M=n||p===
"volviendo",N=p==="graba",ve=N&&ka.enPausa(),He=ka.para()==="grabar";b.dataset.fase=p,b.dataset.pausa=String(ve),u("para").hidden=p!=="lista",b.dataset.mic=le?j?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",M),za(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:ve?"En pausa":"Grabando"}[p]),u("reloj").hidden=!M&&!N;let We=u("mic");We.querySelector(".cb-\
i").innerHTML=(le?j:T)?pa.micno:pa.mic;let ea=r?"Abriendo…":le?M||N?j?"Hablar":"Silenciar":"Cerrar":T||N?"Abrir micrófono":"Probar micrófono";za(We.querySelector("b"),ea),u("prueba").hidden=!le||p!=="lista"||He,u("li\
stos").hidden=p!=="lista"||He,za(u("m-donde"),M?"Sale al aire":N?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",M||N),na||m(Ke?"Parar la prueba":"Grabar 6 segundos y o\
írme");let ua=u("aire");ua.classList.toggle("cb-fin",p!=="lista"),za(ua.querySelector("b"),p==="lista"?He?"Empezar a grabar":"Salir al aire":p==="conectando"?"Cancelar":"Terminar"),za(ua.querySelector("small"),p==="list\
a"?He?"No sale al aire":"Te escucharán en toda la radio":p==="conectando"?"Todavía no te oyen":N?"Para oírla y guardarla":"La radio sigue con su programación"),u("cambiar").hidden=!n,u("p-entrada").hidden=M,u("entrad\
a-bien").hidden=!Fe,["kbps","copia"].forEach(Ia=>{u(Ia).disabled=M}),b.querySelectorAll("[data-modo]").forEach(Ia=>Ia.setAttribute("aria-pressed",String(Ia.dataset.modo===c.modo))),en(),tn(),La.pintar(),ha.pintar(),$t(),
wo();let Da=u("titulo").value.trim(),Ta=u("habla").value.trim();za(u("a-prog"),Da?[Da,Ta].filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),st.estado()}let wo=()=>{let n=Aa.esperan(),M=(n.length?n[0].nombre+
" quiere entrar · ":"")+(Mn?"("+Mn+") ":"")+(p==="aire"||p==="volviendo"?"● AL AIRE · Cabina":p==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==M&&(document.title=M)};function $t(){
let n=br(),M=n!=null&&n<=10;if(M){if(te||(te=Date.now(),An([60,80,60])),n<=3.6&&vr(n),ye&&Date.now()>=ye){Eo();return}}else te&&(te=0,So());b.querySelectorAll("[data-abre]").forEach(_a=>{_a.hidden=!M,M&&za(_a.firstChild,
"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});let N=p==="graba",ve=p==="aire"||p==="volviendo"||N,He=ga.queda(),We=j&&(He>0||!!ga.cancion());b.querySelectorAll("[data-llave]").forEach(_a=>{_a.hidden=!ve;let Tt=String(
j);_a.dataset.cerrado!==Tt&&(_a.dataset.cerrado=Tt,_a.firstChild.innerHTML=j?pa.micno:pa.mic);let Ao=Aa.privado();za(_a.querySelector("b"),Ao?"Hablan en privado":j?"Micrófono cerrado":N?"Tu voz se graba":"Te oyen"),za(_a.
querySelector("small"),Ao?"Toca para volver al programa":j?"Toca para hablar":"Toca para silenciar tu voz")});let ea=u("alfin"),ua=u("voz-on"),Da=ha.activa();if(ua.hidden=Da==="natural"||Da==="locutor",ea.hidden=!ve||!j||
M||!(We||R),ea.setAttribute("aria-pressed",String(R)),za(ea,(R?"Hablas al terminar":"Hablar al terminar")+(ua.hidden?" la canción":"")+(R&&He?" · "+Math.floor(He/60)+":"+String(Math.floor(He%60)).padStart(2,"0"):"")),!ua.
hidden){let _a=ha.nombre(),Tt=/^voz/i.test(_a)?_a:"Voz: "+_a;ua.dataset.t!==Tt&&(ua.dataset.t=Tt,ua.innerHTML=Tt+pa.quitar,ua.setAttribute("aria-label",Tt+". Quitar el efecto"))}let Ta=u("son-on"),Ia=ha.son.fondo();if(Ta.
hidden=!Ia&&!ha.son.largo(),!Ta.hidden){let _a=Ia?"Fondo: "+Ia.n:"Parar sonidos";Ta.dataset.t!==_a&&(Ta.dataset.t=_a,Ta.innerHTML=_a+pa.quitar,Ta.setAttribute("aria-label",Ia?_a+". Quitar":_a))}let nt=u("inv-on"),ft=Aa.dentro();
nt.hidden=!ft.length||b.dataset.vista==="mic"||window.innerWidth>=900,nt.hidden||(za(nt.firstChild,Array.from(ft[0].nombre)[0].toUpperCase()),za(nt.lastChild,ft.length>1?ft[0].nombre+" y "+(ft.length-1)+" más":ft[0].nombre));
let gr=+!u("llega").hidden+ +!u("secreto").hidden;u("chips").hidden=ea.hidden&&ua.hidden&&Ta.hidden&&nt.hidden,b.dataset.extra=gr?"3":String(Math.min(2,(M?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{dt.
tic(),$t(),st.estado();let n=new Date;if(za(u("hora"),(n.getHours()%12||12)+":"+String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),lr(),p==="lista"&&(tn(),mr()),O||p==="graba"){let ve=er(O?(Date.
now()-O)/1e3:ka.dura());za(u("reloj"),ve),za(u("vivito"),ve),O||ka.pintar()}let M=u("senal"),N=Y&&Y.ws?Y.ws.bufferedAmount:0;if(M.hidden=p!=="aire",p==="aire"){let ve=N>c.kbps*125*4;za(M,ve?"Internet lento: puede cortars\
e":"Conexión buena"),M.dataset.tono=ve?"mal":"bien"}},500);function mr(){let n=!!u("clave").value;try{n=n||u("clave").matches(":-webkit-autofill")}catch{}let M={mic:!!le&&D||T,titulo:!!u("titulo").value.trim(),clave:Fe||
n&&!!u("usuario").value.trim()};b.querySelectorAll("[data-ir]").forEach(N=>{let ve=String(M[N.dataset.ir]);N.dataset.si!==ve&&(N.dataset.si=ve,N.setAttribute("aria-label",N.textContent+(M[N.dataset.ir]?": listo":": falta")))})}
function tt(n){!n&&Aa.privado()&&(Aa.secreto(!1),!j)||(R=!1,ye=te=0,So(),j=n,Se&&K(Qe,n?0:1,.012),fa=0,ga.alDia(),Ca())}let qn=()=>!document.hidden||La.oye(),br=()=>{if(!R||!j||!qn())return null;if(ye)return Math.max(0,(ye-
Date.now())/1e3);let n=ga.queda();return n>0?n:null};function Eo(){tt(!1),X(p==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),An([220])}function hr(){if(R){if(!qn()){
R=!1,Z&&(Z.cerro=!0),$t();return}te&&Date.now()-te>3500?Eo():(ye=Date.now()+5e3,te=te||Date.now(),$t())}}function So(){if(ae){try{ae.disconnect()}catch{}ae=null}}function vr(n){ae||!_||!La.oye()||(ae=Se.createGain(),ae.gain.
value=.14,ae.connect(_),[3,2,1].forEach(M=>{let N=Se.currentTime+n-M;if(N<Se.currentTime)return;let ve=Se.createOscillator(),He=Se.createGain();ve.frequency.value=M>1?880:1320,He.gain.setValueAtTime(0,N),He.gain.linearRampToValueAtTime(
1,N+.01),He.gain.exponentialRampToValueAtTime(.001,N+.16),ve.connect(He),He.connect(ae),ve.start(N),ve.stop(N+.18)}))}b.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>tt(!1)}),b.querySelectorAll("[data-abre\
-no]").forEach(n=>{n.onclick=()=>{tt(!0),X("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let Ln=()=>{le?tt(!j):u("mic").click()};if(b.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=Ln}),u("inv-on").
onclick=()=>Ha("mic"),b.querySelectorAll("[data-espacio]").forEach(n=>{n.onclick=()=>Ha(n.dataset.espacio)}),u("alfin").onclick=()=>{R=!R,ga.alDia(),$t()},u("voz-on").onclick=()=>ha.quitar(),u("son-on").onclick=()=>{ha.son.
largo()&&!ha.son.fondo()?ha.son.pararTodo():ha.son.pararFondo()},u("e-probar").onclick=()=>q(),u("mic").onclick=async()=>{if(!le){await W()&&(T=!1,p==="graba"&&tt(!1),Ca(),xa("Habla para probar: el fuego se mueve con tu \
voz.","bien"),La.abierto());return}if(p==="lista"){Me(),La.cerrado(),T=!0,xa("Micrófono cerrado: si sales así, no te oyen."),Ca();return}Ln()},u("aire").onclick=va,u("grabarme").onclick=q,u("entrada").addEventListener(
"submit",n=>{n.preventDefault(),ta()}),u("ver").onclick=n=>{let M=u("clave"),N=M.type==="password";M.type=N?"text":"password",n.currentTarget.setAttribute("aria-pressed",String(N)),n.currentTarget.setAttribute("aria-labe\
l",N?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(n=>u(n).addEventListener("input",()=>{Fe=!1,u("entrada-bien").hidden=!0,zt(n==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del p\
anel. Aquí va el de locutor.":"","ojo"),Qa("")})),u("titulo").addEventListener("input",()=>{c.titulo=u("titulo").value,S(),Qa(""),en()}),u("habla").addEventListener("input",()=>{c.habla=u("habla").value,S()}),u("cambiar").
onclick=()=>{uo(),fo(),c.emisiones&&c.emisiones[0]&&(Object.assign(c.emisiones[0],{t:c.titulo,h:c.habla}),S());let n=u("cambiar");n.textContent="Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},
u("cual").onchange=n=>{v=n.target.value,da=0,ca=i.has(n.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),le&&W()},b.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=
()=>{c.modo=n.dataset.modo,S(),z(),Ca(),le&&W()}}),u("vol").oninput=n=>{c.vol=Number(n.target.value),S(),Se&&K(Ge,c.vol/100)},u("kbps").onchange=n=>{c.kbps=Number(n.target.value),S()},u("copia").onchange=n=>{c.copia=n.target.
checked,S()},u("anuncia").onchange=n=>{c.anuncia=n.target.checked,S()},b.querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Ha(n.dataset.ver)}),b.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Ha(n.
dataset.lado)}),["centro","derecha"].forEach(n=>b.querySelectorAll(".cb-pest [data-"+n+"]").forEach(M=>{M.onclick=()=>Ht(n,M.dataset[n])})),b.querySelector(".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&
["programa","radio","reportes"].includes(b.dataset.vista)&&(n.preventDefault(),Ha("mic"))}),window.ResizeObserver){let n=new ResizeObserver(rn);n.observe(b.querySelector(".cb-barra")),n.observe(b.querySelector(".cb-alto"))}
window.addEventListener("resize",jn),window.visualViewport&&["resize","scroll"].forEach(n=>window.visualViewport.addEventListener(n,rn)),b.querySelectorAll("[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir==="mic"?(Ha(
"mic"),le||u("mic").click()):Qa("",n.dataset.ir)}}),b.addEventListener("click",n=>{let M=n.target.closest("[data-hoja]");if(M){let[N,ve]=Ss(e,s)[M.dataset.hoja];gt(N,ve)}else n.target.id==="cb-hoja"&&p!=="conectando"&&$a()}),
document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!u("hoja").hidden&&p!=="conectando"){$a();return}if(u("hoja").hidden&&(ka.tecla(n)||Ya.tecla(n)||Aa.tecla(n)||Lt.tecla(n))||ka.abierta()||Ya.abierta()||Aa.abierta()||
Lt.abierta())return;let M=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",N=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!M&&u("hoja").hidden;if((n.key==="m"||n.key==="M")&&
N&&!n.repeat&&le&&p!=="lista"){Ln();return}if((n.key==="p"||n.key==="P")&&N&&!n.repeat&&p==="graba"){ka.alternar();return}if((n.key==="e"||n.key==="E")&&N&&le){ha.tecla(!0);return}if(n.shiftKey&&N&&!n.repeat&&!ga.abierta()&&
/^Digit[1-9]$/.test(n.code)){n.preventDefault(),ha.son.favorito(Number(n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&u("hoja").hidden&&(ga.abierta()||!M)&&ga.tecla(n)||ga.abierta()||(n.key==="o"||n.key===
"O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&u("hoja").hidden&&La.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&ha.tecla(!1)}),
window.addEventListener("blur",()=>ha.tecla(!1)),re(),u("titulo").value=c.titulo||"",u("habla").value=c.habla||"",u("vol").value=c.vol,u("kbps").value=String(c.kbps),u("copia").checked=c.copia!==!1,u("anuncia").checked=c.
anuncia!==!1,c.usuario&&(u("usuario").value=c.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.
test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina en "+e.officialHost+".","ojo"),oi({$:u,WEB:Tn,hoja:gt,cerrarHoja:$a,avisar:n=>At(n,!0),alAire:()=>p==="aire"||p==="volviendo"}),Ka&&s&&Nt()&&
At("La abriste desde su ícono. Para seguir hablando mientras usas otras aplicaciones, ábrela en Safari.",!0),Ht("centro","musica"),Ht("derecha","sonidos"),Ca(),qt(),setTimeout(()=>{st.abrir("mensajes"),Aa.mira()},1200),
window.__afCabina={fase:()=>p,mudo:()=>j,confirmada:()=>ne,nivel:()=>de,sale:()=>Be,mesa:()=>ga._(),efectos:()=>ha._(),parar:()=>ha.son.pararTodo(.1),audifonos:()=>La._(),ausencia:()=>at._(),marcos:()=>st._(),grabadora:()=>ka.
_(),programas:()=>Ya._(),invitados:()=>Aa._(),diario:()=>dt._(),radio:()=>Lt._(),opciones:()=>Object.assign({},c)}}var ro="af:escribenos",so="af:escribenos:mas";var tr=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],As="Escribe tu respuesta",Ts={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},nr='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Ms='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Cs='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',ks='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',js=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${ks}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${tr.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${nr}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Cs}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function or(e){let a=document.documentElement,o={},w=G=>{try{return localStorage.getItem(G)||o[G]||""}catch{return o[G]||""}},s=(G,be)=>{o[G]=be;try{be?localStorage.setItem(G,be):localStorage.removeItem(G)}catch{}},
C=w(ro),E={};try{E=JSON.parse(w(so)||"{}")||{}}catch{}let l=G=>{Object.assign(E,G),s(so,JSON.stringify(E))},b=null,u=!1,c="saludo",S={},p=new Map,$=0,T=new Set,R=0,ye=!1,te=!1,ae=600,_=!0,Z={},j=!1,O=null,y=G=>b.querySelector(
G),L=()=>window.innerWidth<760;function se(G,be,fe){let le=new AbortController,Ue=setTimeout(()=>le.abort(),15e3),r={};return C&&(r["X-Conversacion"]=C),be&&(r["Content-Type"]="application/json"),fetch(e.api+(fe||""),{method:G,
mode:"cors",credentials:"omit",cache:"no-store",headers:r,body:be?JSON.stringify(be):void 0,signal:le.signal}).then(D=>(D.status===204?Promise.resolve({}):D.json().catch(()=>({}))).then(U=>{if(!D.ok){let v=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw v.suyo=!0,v}return U})).finally(()=>clearTimeout(Ue))}let Te=()=>{let G=0;return p.forEach(be=>{G=Math.max(G,be.id)}),G},ne=()=>{let G=0;return p.forEach(be=>{!be.mio&&
be.id>(E.visto||0)&&G++}),G};function Y(G,be){be&&(p=new Map);let fe=ne();if((G.mensajes||[]).forEach(le=>p.set(le.id,le)),$=G.vistoHasta||0,T=new Set(G.atendidos||[]),G.maximo&&(ae=G.maximo),_=G.abierto!==!1,b){y(".af-c\
-saludo").textContent=G.saludo||"";let le=y(".af-c-preg"),Ue=le.hidden?"":le.querySelector("span").textContent;le.hidden=!G.pregunta||!_,le.querySelector("span").textContent=G.pregunta||"",!G.pregunta&&c==="opinion"&&Se(
"saludo"),G.pregunta&&G.pregunta!==Ue&&u&&De(),!E.nombre&&G.nombre&&l({nombre:G.nombre,lugar:G.lugar||""}),Ie()}ne()>fe&&!u&&e.aviso("Te contestaron en la radio"),oe()}function qe(G){if(clearTimeout(R),ye||document.hidden)
return Fe();ye=!0;let be=Te();se("GET",null,!G&&be?"?desde="+be:"").then(fe=>{Y(fe,G),u&&ia("")},fe=>{u&&G&&!p.size&&ia(navigator.onLine===!1?"Este equipo está sin internet.":fe.suyo?fe.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{ye=!1,Fe()})}function Fe(){if(clearTimeout(R),document.hidden)return;let G=u?6e3:C&&Date.now()-(E.escribio||0)<108e5?3e4:0;G&&(R=setTimeout(qe,G))}let Re=G=>{let be=new Date(
G),fe=be.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return be.toDateString()===new Date().toDateString()?fe:be.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+fe},ia=G=>{let be=y(".af-c-\
mal");be.hidden=!G,be.textContent=G||""},Oe=()=>{let G=y(".af-c-lista");return G.scrollHeight-G.scrollTop-G.clientHeight<60},De=()=>{let G=y(".af-c-lista");G.scrollTop=G.scrollHeight};function Ie(){let G=Oe(),be=y(".af-c\
-mens"),fe=[...p.values()].sort((Ue,r)=>Ue.id-r.id),le=JSON.stringify([fe.map(Ue=>Ue.id),$,[...T],Z]);if(y(".af-c-fuera").hidden=!fe.length,y(".af-c-pie").hidden=!_,be.dataset.huella!==le){be.dataset.huella=le,be.textContent=
"";for(let Ue of fe){let r=document.createElement("div"),D=document.createElement("p"),U=document.createElement("small");if(r.className="af-c-m "+(Ue.mio?"mio":"suyo"),D.textContent=Ue.texto,U.textContent=Ue.mio?[Ts[Ue.tipo]||
"",Re(Ue.cuando),T.has(Ue.id)?"Atendido":Ue.id<=$?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Re(Ue.cuando),r.append(D,U),be.append(r),Z[Ue.id]){let v=document.createElement("p");v.className="af-c-urge",
/988/.test(Z[Ue.id])?v.innerHTML=nr:v.textContent=Z[Ue.id],be.append(v)}}G&&De()}}function oe(){let G=document.getElementById("af-escribe"),be=u?0:ne();if(!G)return;G.classList.toggle("af-nuevo",!!be);let fe=G.querySelector(
"small"),le=be?"Te contestaron. Toca para leer":"Saluda o pide oración";fe.textContent!==le&&(fe.textContent=le)}function Pe(){let G=document.getElementById("af-envivo"),be=a.classList.contains("af-envivo")&&G&&!G.hidden?
[G.querySelector("b"),G.querySelector("span")].map(Ue=>Ue?Ue.textContent.trim():"").filter(Boolean).join(" · "):"",fe=be?"En vivo: "+be:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",le=document.getElementById(
"af-c-sub");le.textContent!==fe&&(le.textContent=fe),b.classList.toggle("af-c-suena",e.sonando())}function Se(G){c=G,b.querySelectorAll("[data-tipo]").forEach(fe=>fe.setAttribute("aria-pressed",String(fe.dataset.tipo===G)));
let be=tr.find(fe=>fe[0]===G);y("textarea").placeholder=be?be[2]:As,y(".af-c-pie > .af-c-urge").hidden=G!=="oracion",y("select").value=S[G]||(G==="oracion"?"no":"nombre"),y(".af-c-preg").classList.toggle("on",G==="opinio\
n"),Oe()&&requestAnimationFrame(De)}function la(){let G=E.sabe&&!j;y(".af-c-quien").hidden=!!G,y(".af-c-soy").hidden=!G,y(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escribes sin nombr\
e",y(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",y("[name=nombre]").value=E.nombre||"",y("[name=lugar]").value=E.lugar||""}function Xe(){let G=y("textarea");G.style.height="auto",G.style.height=Math.
min(G.scrollHeight,132)+"px";let be=G.value.length,fe=y(".af-c-van");fe.hidden=be<ae-100,fe.textContent=be>ae?"Te pasaste por "+(be-ae)+" letras.":"Te quedan "+(ae-be)+" letras.",fe.classList.toggle("mucho",be>ae)}function ie(){
let G=window.visualViewport;if(!G||!u)return;let be=L()&&window.innerHeight-G.height>130&&G.scale<1.1;b.classList.toggle("af-c-teclado",be),b.style.setProperty("--abajo",be?Math.max(0,window.innerHeight-G.height-G.offsetTop)+
"px":"0px"),b.style.setProperty("--alto",be?Math.round(G.height-6)+"px":""),be&&De()}function Ve(){let G=y("textarea"),be=G.value.trim();if(te)return;if(!be){ia("Escribe algo primero."),G.focus();return}if(be.length>ae)return;
if(!C){let Ue=crypto.getRandomValues(new Uint8Array(32));C=btoa(String.fromCharCode(...Ue)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),s(ro,C)}let fe=y("[name=nombre]").value.trim(),le=y("[name=lugar]").value.
trim();te=!0,b.classList.add("af-c-manda"),ia(""),se("POST",{texto:be,tipo:c,nombre:fe,lugar:le,lectura:y("select").value,web:y(".af-c-web").value}).then(Ue=>{Ue.mensaje&&(p.set(Ue.mensaje.id,Object.assign({mio:!0,tipo:c,
texto:be,cuando:new Date().toISOString()},Ue.mensaje)),Ue.ayuda&&(Z[Ue.mensaje.id]=Ue.ayuda)),G.value="",l({escribio:Date.now(),nombre:fe,lugar:le,sabe:!0}),j=!1,la(),Xe(),c==="opinion"&&Se("saludo"),Ie(),De()},Ue=>ia(Ue.
suyo?Ue.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{te=!1,b.classList.remove("af-c-manda"),Fe()})}
function $e(G){let be=y(".af-c-fuera");if(G==="pide"){be.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',De();return}
let fe=()=>{be.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(G==="no")return fe();se("DELETE").then(()=>{C="",s(ro,""),E={},s(so,""),p=new Map,Z={},fe(),la(),Ie(),oe(),e.aviso("\
Tu conversación se borró")},le=>{fe(),ia(le.suyo?le.message:"No se pudo borrar. Prueba otra vez.")})}function Ge(){let G=document.createElement("div");G.innerHTML=js,b=G.firstElementChild,document.body.append(b);let be=document.
createElement("div");be.id="af-c-sombra",be.onclick=we,b.before(be),b.addEventListener("click",fe=>{let le=fe.target.closest("button");le&&(le.classList.contains("af-c-x")?we():le.classList.contains("af-c-radio")?(e.tocar(),
setTimeout(Pe,300)):le.dataset.tipo?(Se(le.dataset.tipo),L()||y("textarea").focus()):le.dataset.borra?$e(le.dataset.borra):le.parentNode.classList.contains("af-c-preg")?(Se("opinion"),y("textarea").focus()):le.parentNode.
classList.contains("af-c-soy")&&(j=!0,la(),y("[name=nombre]").focus()))}),y("form").addEventListener("submit",fe=>{fe.preventDefault(),Ve()}),y("textarea").addEventListener("input",()=>{Xe(),ia("")}),y("textarea").addEventListener(
"keydown",fe=>{fe.key==="Enter"&&!fe.shiftKey&&!fe.isComposing&&!L()&&(fe.preventDefault(),Ve())}),y("select").addEventListener("change",()=>{S[c]=y("select").value}),b.addEventListener("keydown",fe=>{fe.key==="Escape"&&
(fe.stopPropagation(),we())}),window.visualViewport&&["resize","scroll"].forEach(fe=>window.visualViewport.addEventListener(fe,ie)),Se("saludo"),la()}function P(){if(u)return;b||Ge(),O=document.activeElement,u=!0;let G=document.
getElementById("af-toast");G&&G.classList.remove("show"),b.hidden=!1,a.classList.add("af-chat-abierto"),Pe(),Ie(),De(),oe(),ie(),L()?b.querySelector(".af-c-x").focus({preventScroll:!0}):y("textarea").focus(),_e(),qe(!0)}
function we(){u&&(_e(),u=!1,b.hidden=!0,a.classList.remove("af-chat-abierto"),oe(),Fe(),O&&O.focus&&O.focus({preventScroll:!0}))}function _e(){let G=Te();G>(E.visto||0)&&l({visto:G})}function Qe(){if(document.getElementById(
"af-escribe"))return;let G=document.querySelector(".public-page .radio-control-play-button");if(!G)return;let be=document.createElement("button");be.id="af-escribe",be.type="button",be.innerHTML=Ms+'<span><b>Escríbenos</\
b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',be.onclick=P,G.after(be),oe()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(R);return}(u||C&&Date.now()-
(E.escribio||0)<108e5)&&qe()}),setInterval(()=>{u&&(Pe(),_e())},1e3),C&&qe(!0),{poner:Qe,abrir:P,cerrar:we,abierta:()=>u,ocupado:()=>u||!!(b&&y("textarea").value.trim())}}var lo="af:oyente",qs="af:escribenos";var ir="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",rr=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>ir[o%ir.length]).join("")};function Ls(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function sr(e){let a={},o=_=>{try{return localStorage.getItem(_)||a[_]||""}catch{return a[_]||""}},w=o(lo),s="",C="",E=0,l=0,
b=0,u=0,c=!1,S=!navigator.webdriver&&!!window.fetch,p=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let $=()=>{if(!w){w=rr(32),a[lo]=w;try{localStorage.setItem(lo,w)}catch{}}return w},T=Ls(navigator.userAgent,navigator.maxTouchPoints||
0),R="";try{R=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function ye(_,Z){b=Date.now();let j={aparato:$(),rato:C,s:Math.round(E),zona:R,tipo:T.tipo,sistema:T.sistema,en:e.en(),fin:!!_};s&&(j.pase=s);let O=!Z&&
!c?o(qs):"",y={"Content-Type":"text/plain"};O&&(y["X-Conversacion"]=O);let L=C;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!O,headers:y,body:JSON.stringify(j)}).then(se=>{se.ok?
(p++,O&&L===C&&(c=!0)):(se.status===404||se.status===403)&&(S=!1)},()=>{})}catch{}}function te(_){C&&b&&ye(!0,_),C="",E=b=u=0,c=!1}function ae(){if(!S)return;let _=Date.now();e.suena()?(C?E+=Math.min(6e4*1.5,_-l)/1e3:(C=
rr(16),E=0),u=0,(b?_-b>=6e4:E>=4)&&ye()):C&&(u||(u=_),(!e.quiere()||_-u>9e4)&&te()),l=_}return setInterval(ae,1e3),window.addEventListener("pagehide",()=>{S&&(ae(),te(!0))}),{pase:_=>{let Z=typeof _=="string"&&_.length<=
200?_:"";Z&&Z!==s&&(s=Z,C&&b&&ye())},_:()=>({rato:C,s:E,mando:b,mandados:p,conto:c,sirve:S,pase:!!s,aparato:T,zona:R})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var g="";try{var t=location.ancestorOrigins;t&&t.length&&(g=t[0])}catch{}if(!g)try{g=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(g)?g:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(g){g.preventDefault(),window.__afInstallPrompt=
g;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),s=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);s&&document.documentElement.classList.add("af-account");var C="Vol\
vemos en un momento";s||(function(){var g=window.vueComponent;function t(d){return typeof d!="function"?d:function(A,k){try{k.locale="es_ES",k.localeShort="es",k.localeWithDashes="es-US";var I=k.componentProps&&k.componentProps.
player;I&&!I.offlineText&&(I.offlineText=C)}catch{}return d.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return g},set:function(d){g=t(d)}}),g&&(window.vueComponent=
g)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),l=E&&/[?&]original=1/.test(location.search),b=E&&!l,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),c=!s&&/^(embed|history|embed-requests)$/.test(u),S=!s&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(c?document.documentElement.classList.add("af-widget"):S?document.documentElement.classList.add("af-segunda"):!s&&!E&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(b){document.documentElement.classList.add("af-cabina");var p=function(){var g=document.
getElementById("webdj");return g&&(g.id="webdj-original",g.hidden=!0),!!g};if(!p()){var $=new MutationObserver(function(){p()&&$.disconnect()});$.observe(document.documentElement,{childList:!0,subtree:!0})}}var T=(function(){
try{return window.self!==window.top}catch{return!0}})();T&&document.documentElement.classList.add("af-embedded");var R=!T&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);R&&document.documentElement.classList.add("af-standalone");var ye=!1,te=null,ae="";if(T){window.addEventListener("message",function(g){if(!(g.source!==window.parent||g.origin!==e.webOrigin)){var t=g.data;t&&t.af==="w\
eb"&&t.tipo==="hola"?ye=!0:t&&t.af==="web"&&t.tipo==="pase"&&(ae=t.pase,te&&te.pase(ae))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function _(g){if(!ye)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:g},e.webOrigin),!0}catch{return!1}}function Z(g){try{window.open(g,"_blank","noopener")}catch{}}(function(){var g=document.querySelector('meta[name="theme-color"]');g||(g=document.createElement(
"meta"),g.name="theme-color",document.head.appendChild(g)),g.content=e.themeColor,s||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var j=(function(){var g,t,d,A,k=0,
I=!1,re=0,Q=0,F,X,pe,Ae,de,ce=[],Ze=0,ra=.75,fa=.75,wa=12,ya=new Float32Array(wa*3),ja=1e3/30,Pa=!1,Oa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ra=["precision highp floa\
t;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+wa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*437\
58.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float \
fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," floa\
t m=M(uv);"," float th=0.0;"," for(int i=0;i<"+wa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1))\
;"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5\
)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," \
col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,\
0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0\
,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function f(Ee,Ye){var aa=t.createShader(Ee);return t.shaderSource(aa,Ye),t.compileShader(aa),t.getShaderParameter(aa,t.COMPILE_STATUS)?aa:(console.warn("[af13]",t.getShaderInfoLog(aa)),null)}function x(){var Ee=f(t.VERTEX_SHADER,
Oa),Ye=f(t.FRAGMENT_SHADER,Ra);if(!Ee||!Ye||(d=t.createProgram(),t.attachShader(d,Ee),t.attachShader(d,Ye),t.linkProgram(d),!t.getProgramParameter(d,t.LINK_STATUS)))return!1;t.useProgram(d);var aa=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,aa),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var Le=t.getAttribLocation(d,"p");return t.enableVertexAttribArray(Le),t.vertexAttribPointer(Le,2,t.FLOAT,!1,0,0),F=t.
getUniformLocation(d,"uTime"),X=t.getUniformLocation(d,"uTrail"),pe=t.getUniformLocation(d,"uAspect"),Ae=t.getUniformLocation(d,"uBoost"),A=t.createTexture(),t.bindTexture(t.TEXTURE_2D,A),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,
t.RGBA,t.UNSIGNED_BYTE,Mo()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(d,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function H(Ee){if(de=Ee,g=document.createElement("canvas"),g.
id="af-firetext-canvas",t=g.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!x())return t=null,!1;Ee.appendChild(g),ee(),window.addEventListener("resize",ee,{passive:!0}),g.addEventListener("webglco\
ntextlost",function(aa){aa.preventDefault(),Pa=!0,Ne(),de.classList.remove("af-arde")}),g.addEventListener("webglcontextrestored",function(){Pa=!1,x()&&(ee(),a?Be():document.hidden||ze())});function Ye(aa,Le){var na=de.getBoundingClientRect(),
Ke=(aa-na.left)/na.width,m=1-(Le-na.top)/na.height;Ke<-.1||Ke>1.1||m<-.1||m>1.1||(ce.unshift({x:Ke,y:m,s:1}),ce.length>wa&&(ce.length=wa),Ze=performance.now())}return window.addEventListener("pointermove",function(aa){Ye(
aa.clientX,aa.clientY)},{passive:!0}),window.addEventListener("touchmove",function(aa){var Le=aa.touches[0];Le&&Ye(Le.clientX,Le.clientY)},{passive:!0}),!0}function ee(){if(g){var Ee=Math.min(window.devicePixelRatio||1,o?
3:2),Ye=g.clientWidth||700,aa=g.clientHeight||350;g.width=Math.round(Ye*Ee),g.height=Math.round(aa*Ee),t.viewport(0,0,g.width,g.height),pe&&(t.useProgram(d),t.uniform1f(pe,Ye/aa))}}function Ce(Ee){if(I&&(w?k=setTimeout(function(){
Ce(performance.now())},50):k=requestAnimationFrame(Ce),!(!w&&Ee-Q<ja))){Q=Ee,re||(re=Ee);var Ye=(Ee-re)/1e3;ra+=(fa-ra)*.06,Ee-Ze>2200&&(ce.unshift({x:.5+.38*Math.sin(Ye*.5),y:.62+.18*Math.sin(Ye*.33+1.7),s:.6}),ce.length>
wa&&(ce.length=wa));for(var aa=0;aa<wa;aa++){var Le=ce[aa];Le?(Le.s*=.945,ya[aa*3]=Le.x,ya[aa*3+1]=Le.y,ya[aa*3+2]=Le.s):ya[aa*3+2]=0}t.uniform1f(F,Ye),t.uniform1f(Ae,ra),t.uniform3fv(X,ya),t.drawArrays(t.TRIANGLE_STRIP,
0,4),de.classList.add("af-arde")}}function ze(){I||!t||Pa||(I=!0,Q=0,w?k=setTimeout(function(){Ce(performance.now())},30):k=requestAnimationFrame(Ce))}function Ne(){w||(I=!1,k&&(cancelAnimationFrame(k),clearTimeout(k)),k=
0)}function Be(){!t||Pa||(t.uniform1f(F,6),t.uniform1f(Ae,.9),ya[0]=.5,ya[1]=.6,ya[2]=.9,t.uniform3fv(X,ya),t.drawArrays(t.TRIANGLE_STRIP,0,4),de.classList.add("af-arde"))}return{mount:function(Ee){Ee.setAttribute("role",
"img"),Ee.setAttribute("aria-label","Avivando el Fuego"),Ee.innerHTML=zn("grande");var Ye=!1;try{Ye=H(Ee)}catch{}Ye&&(a?Be():ze())},play:function(){a||ze()},pause:Ne,setIntensity:function(Ee){fa=.55+Math.max(0,Math.min(1,
Ee))*.75}}})(),O=(function(){var g=28,t=[],d,A=0,k=!1,I=0;function re(F){d=document.createElement("div"),d.id="af-viz";for(var X=0;X<g;X++){var pe=document.createElement("span");pe.className="af-viz-bar",d.appendChild(pe),
t.push(pe)}F.appendChild(d)}function Q(){if(k){var F=0;I+=.06;for(var X=0;X<g;X++){var pe=.45+.4*Math.sin(I+X*.5)*Math.sin(I*.7+X);pe=.15+Math.abs(pe)*.85,t[X].style.transform="scaleY("+pe.toFixed(3)+")",F+=pe}j.setIntensity(
F/g||0),w?A=setTimeout(Q,90):A=requestAnimationFrame(Q)}}return{mount:function(F){re(F)},play:function(){k||(k=!0,Q())},pause:function(){w||(k=!1,A&&(cancelAnimationFrame(A),clearTimeout(A)),A=0)}}})();function y(g){var t=document.
createElement("div");return t.innerHTML=g.trim(),t.firstChild}var L='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\
M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',se='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-h\
idden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Te='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" st\
roke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" str\
oke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" \
r="1"/></svg>',Y='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></sv\
g>',qe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id\
="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ne+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministe\
rio</span></a><button id="af-cta-share" type="button">'+se+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Te+"<span>Instalar app</span></button></div></header>",Fe='<div id="af-np" class="af-\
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
cel" type="button" hidden>Quitar el temporizador</button></div></div>',Oe='<div id="af-toast" role="status" aria-live="polite"></div>',De='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del min\
isterio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-mini\
stry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+L+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></se\
ction>',Ie=(function(){var g=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,d=15e3,A=2e4,k="/listen/"+e.shortcode+"/",I="/hls/"+e.shortcode+"/",re={normal:[["mp3",k+"radio.mp3"],["hls",I+"aac_hifi.m3u8"],["aac",k+"ligero.aac"]],ligero:[
["aac",k+"ligero.aac"],["hls",I+"aac_lofi.m3u8"],["mp3",k+"radio.mp3"]]},Q=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,F={},X=0;(function(){try{var Je=JSON.parse(localStorage.
getItem("af:senal")||"null");Je&&Je.ua===navigator.userAgent&&Je.no.forEach(function(oa){F[oa]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(F.mp3=2)})();var pe=null,Ae=!1,de="idle",ce=0,Ze=0,ra=0,fa=0,wa=0,ya=0,
ja=0,Pa=-1,Oa=0,Ra=x(),f=[];function x(){try{var Je=localStorage.getItem("af:calidad");if(Je==="normal"||Je==="ligero")return Je}catch{}var oa=navigator.connection;return oa&&(oa.saveData||/(^|-)(2g|3g)$/.test(String(oa.
effectiveType||"")))?"ligero":"normal"}function H(){for(var Je=[],oa=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),ba=0;ba<oa.length;ba++)oa[ba]&&Je.indexOf(oa[ba])<
0&&Je.push(oa[ba]);return Je}function ee(){for(var Je=re[Ra],oa=0;oa<Je.length;oa++)if(!F[Je[oa][0]])return Je[oa];return F={},Je[0]}function Ce(Je){if(Ae){F[ee()[0]]=Je;for(var oa=0,ba=re[Ra];oa<ba.length;oa++)if(!F[ba[oa][0]]){
aa();return}ge()}}function ze(){var Je=H(),oa=ee(),ba=Je[Ze%Je.length]+oa[1];return oa[0]==="hls"?ba:ba+"?af="+Date.now()}function Ne(Je){de!==Je&&(de=Je,Be())}function Be(){for(var Je=0;Je<f.length;Je++)try{f[Je](de)}catch{}}
function Ee(){return g[Math.min(Math.max(ce,1)-1,g.length-1)]}function Ye(){return pe||(pe=new Audio,pe.preload="none",pe.setAttribute("playsinline",""),pe.addEventListener("playing",Le),pe.addEventListener("timeupdate",
Ke),pe.addEventListener("waiting",q),pe.addEventListener("stalled",q),pe.addEventListener("progress",function(){!X&&pe.readyState===0&&(X=setTimeout(function(){pe.readyState===0&&Ce(2)},Q))}),pe.addEventListener("error",
function(){pe.getAttribute("src")&&(Ae&&ee()[0]==="hls"?Ce(1):ge())}),pe.addEventListener("ended",function(){ge()}),pe.addEventListener("pause",xe),Ea(),pe)}function aa(){if(clearTimeout(ra),clearTimeout(fa),clearTimeout(
X),ra=X=0,!!Ae){if(Ye(),navigator.onLine===!1){Ne("offline");return}Ne(ce?"reconnecting":"connecting"),Oa=Date.now()+1500;try{pe.pause()}catch{}pe.src=ze(),ja=Date.now(),Pa=-1;var Je=null;try{Je=pe.play()}catch{}Je&&Je.catch&&
Je.catch(function(oa){if(Ae){var ba=oa&&oa.name;if(ba!=="AbortError"){if(ba==="NotAllowedError"){Ne("tap");return}ge()}}}),fa=setTimeout(ge,d),J()}}function Le(){clearTimeout(fa),ja=Date.now(),Ne("playing"),na(),clearTimeout(
wa),ce&&(wa=setTimeout(function(){ce=0,Be()},A))}function na(){var Je=[];for(var oa in F)F[oa]===2&&Je.push(oa);try{Je.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:Je}))}catch{}}function Ke(){
var Je=pe.currentTime;Je!==Pa&&(Pa=Je,ja=Date.now(),Ae&&(de==="buffering"||de==="reconnecting"||de==="connecting")&&!pe.paused&&Ne("playing"))}var m=0;function q(){m||!Ae||de!=="playing"||pe.readyState>2||(m=setTimeout(function(){
m=0,Ae&&de==="playing"&&pe.readyState<3&&Ne("buffering")},450))}function J(){clearInterval(ya),ya=setInterval(function(){if(!Ae){clearInterval(ya),ya=0;return}(de==="playing"||de==="buffering")&&Date.now()-ja>t&&ge()},2e3)}
function ge(){if(Ae&&!(de==="reconnecting"&&ra)){clearTimeout(fa),clearTimeout(wa),clearTimeout(X);for(var Je in F)F[Je]===1&&delete F[Je];if(ce++,Ze++,navigator.onLine===!1){Ne("offline");return}Ne("reconnecting"),ra=setTimeout(
aa,Ee())}}function xe(){!Ae||Date.now()<Oa||de==="reconnecting"&&ra||(clearTimeout(fa),ce++,Ne("reconnecting"),ra=setTimeout(aa,ce<=1?1500:Ee()))}function ke(){Ae=!0,ce=0,Ze=0,Ye(),aa(),Pe.manejar(),Pe.actualizar()}function ta(){
if(Ae=!1,clearTimeout(ra),clearTimeout(fa),clearTimeout(wa),clearTimeout(X),clearInterval(ya),ra=fa=wa=ya=0,pe){Oa=Date.now()+1500;try{pe.pause()}catch{}pe.removeAttribute("src");try{pe.load()}catch{}}Ne(pe?"paused":"idl\
e")}function ma(){Ae&&de!=="tap"?ta():ke()}function va(Je){if(!(Je!=="normal"&&Je!=="ligero")){try{localStorage.setItem("af:calidad",Je)}catch{}Je!==Ra&&(Ra=Je,Ze=0,Ae&&(ce=0,aa()),Be())}}function Ea(){if(pe){var Je=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(Je){var oa=Number(Je.value)/(Number(Je.max)||100);isFinite(oa)&&(pe.volume=Math.max(0,Math.min(1,oa)))}var ba=document.querySelector(".radio-control-vo\
lume button");if(ba){var Ua=String(ba.getAttribute("aria-label")||ba.getAttribute("title")||"").toLowerCase();pe.muted=!!Ua&&!/^(silenciar|mute)/.test(Ua)}}}function Va(Je){var oa=Je.closest&&Je.closest(".dropdown");if(oa){
var ba=oa.querySelector(".dropdown-toggle"),Ua=oa.querySelector(".dropdown-menu");ba&&(ba.classList.remove("show"),ba.setAttribute("aria-expanded","false")),Ua&&Ua.classList.remove("show")}}var qa={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Na(){var Je=document.documentElement,oa=Ae&&de!==
"tap";Je.classList.toggle("af-sonando",oa),Je.classList.toggle("af-ocupado",oa&&de!=="playing");var ba=document.querySelector(".radio-control-play-button");if(ba){var Ua=oa?"Pausar la radio":"Escuchar la radio",Ut=oa?de===
"playing"?"Detener":de==="offline"?"Sin internet":de==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ba.getAttribute("data-af")!==Ut&&ba.setAttribute("data-af",Ut),ba.getAttribute("aria-label")!==Ua&&(ba.setAttribute(
"aria-label",Ua),ba.setAttribute("title",Ua))}var Za=document.getElementById("af-estado"),Kt=document.querySelector(".radio-controls");if(!Za&&Kt&&(Za=y('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Kt.
insertAdjacentElement("afterend",Za)),Za){var rt=Ae?de==="reconnecting"?ce>2?"Se cortó la señal · reconectando sola (intento "+ce+")…":"Se cortó la señal · volviendo a conectar…":qa[de]||"":"";Za.textContent!==
rt&&(Za.textContent=rt),Za.hidden=!rt}var ht=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(ht&&ht.firstChild&&ht.firstChild.nodeType===3){var vt=Ra==="ligero"?"Ahorra datos":"Calidad normal";
ht.firstChild.nodeValue!==vt&&(ht.firstChild.nodeValue=vt)}}function Fa(){document.addEventListener("click",function(oa){var ba=oa.target;if(!(!ba||!ba.closest)){if(ba.closest(".radio-control-play-button")){oa.preventDefault(),
oa.stopImmediatePropagation(),ma();return}var Ua=ba.closest(".radio-control-select-stream .dropdown-item");if(Ua){oa.preventDefault(),oa.stopImmediatePropagation(),va(/ahorra|ligero|64\s?kbps|\.aac/i.test(Ua.textContent||
"")?"ligero":"normal"),Va(Ua),Na();return}ba.closest(".radio-control-volume button")&&setTimeout(Ea,0)}},!0),document.addEventListener("input",function(oa){oa.target&&oa.target.closest&&oa.target.closest(".radio-control-\
volume-slider")&&Ea()},!0),window.addEventListener("online",function(){Ae&&de!=="playing"&&(ce=Math.max(ce,1),aa())}),window.addEventListener("offline",function(){Ae&&de!=="playing"&&(clearTimeout(ra),ra=0,Ne("offline"))});
function Je(){document.hidden||!Ae||(de==="reconnecting"||de==="offline"||pe&&pe.paused&&de!=="tap"||(de==="playing"||de==="buffering")&&Date.now()-ja>t)&&(ce=Math.max(ce,1),aa())}document.addEventListener("visibilitycha\
nge",Je),window.addEventListener("pageshow",Je),window.addEventListener("focus",Je),f.push(function(){Na(),Pe.actualizar()})}return{instalar:Fa,play:ke,pause:ta,toggle:ma,pintar:Na,ponerCalidad:va,estado:function(){return de},
sonando:function(){return Ae&&de!=="tap"},calidad:function(){return Ra},_audio:function(){return pe},_intento:function(){return ce},_forma:function(){return ee()[0]}}})();function oe(g){return String(g||"").replace(/\|/g,
" ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Pe=(function(){var g="mediaSession"in navigator?navigator.mediaSession:null,t="",d=null,A=0;function k(){if(!g)return;function F(X,pe){try{g.setActionHandler(X,pe)}catch{}}
F("play",function(){Ie.play()}),F("pause",function(){Ie.pause()}),F("stop",function(){Ie.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(X){F(X,null)})}function I(){var F=Ge();
return d&&(!F.title||d.at>Date.now()-3e4)&&(F={title:d.title||F.title,artist:d.artist||F.artist,art:d.art||F.art}),F}function re(){if(g){var F=I(),X=oe(F.title)||e.station,pe=oe(F.artist)||(F.title?e.station:e.tagline),Ae=F.
art||e.logo,de=X+"|"+pe+"|"+Ae,ce=g.metadata,Ze=!!ce&&ce.title===X&&ce.artist===pe&&!!ce.artwork&&ce.artwork.length===6;if((de!==t||!Ze)&&typeof window.MediaMetadata=="function")try{g.metadata=new window.MediaMetadata({title:X,
artist:pe,album:e.station,artwork:[96,128,192,256,384,512].map(function(ra){return{src:Ae,sizes:ra+"x"+ra}})}),t=de}catch{}try{g.playbackState=Ie.sonando()?"playing":Ie.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
A),Ie.sonando()&&(A=setTimeout(Q,2e4))}}function Q(){!window.fetch||!Ie.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(F){return F.json()}).then(function(F){var X=F&&F.now_playing&&F.now_playing.
song;X&&(d={title:X.title||X.text||"",artist:X.artist||"",art:X.art||"",at:Date.now()})}).catch(function(){}).then(re)}return{manejar:k,actualizar:re,consultar:Q}})();!s&&!E&&Ie.instalar(),window.__afRadio=Ie;function Se(){
var g=navigator.userAgent;return/iPhone|iPad|iPod/i.test(g)?"ios":/Android/i.test(g)?"android":"desktop"}var la='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Xe=(function(){var g=0;function t(F){var X=String(F.title||F.name||"").trim();return F.
type==="streamer"?/@/.test(X)||!X?"Programa en vivo":X:/^pr[eé]dicas programadas/i.test(X)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(X)?"Adoración y ministración":/^alabanza y coros/i.test(X)?"A\
labanza y coros":X}function d(F){return new Date(F).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function A(F){var X=new Date(F),pe=new Date,Ae=new Date(Date.now()+
864e5);return X.toDateString()===pe.toDateString()?"Hoy":X.toDateString()===Ae.toDateString()?"Mañana":X.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(de){return de.toUpperCase()})}function k(F){var X=[];
return F.slice().sort(function(pe,Ae){return pe.start_timestamp-Ae.start_timestamp}).forEach(function(pe){var Ae=pe.start_timestamp*1e3,de=Math.ceil(pe.end_timestamp/300)*3e5,ce=t(pe),Ze=X[X.length-1];if(Ze&&Ze.n===ce&&Ae<=
Ze.f+6e4){Ze.f=Math.max(Ze.f,de);return}X.push({n:ce,a:Ae,f:de,vivo:pe.type==="streamer"})}),X}function I(F){var X=document.getElementById("af-prog-lista"),pe=Date.now(),Ae="";X&&(X.textContent="",k(F).filter(function(de){
return de.f>pe}).forEach(function(de){var ce=de.a<=pe+6e4,Ze=ce?"Ahora":A(de.a);if(Ze!==Ae){var ra=document.createElement("li");ra.className="af-dia",ra.textContent=Ze,X.appendChild(ra),Ae=Ze}var fa=document.createElement(
"li"),wa=document.createElement("b"),ya=document.createElement("span");if(fa.className="af-bloque"+(ce?" on":"")+(de.vivo?" vivo":""),wa.textContent=de.n,ya.textContent=(ce?"Hasta las ":d(de.a)+" a ")+d(de.f),fa.appendChild(
wa),fa.appendChild(ya),ce){var ja=document.createElement("i");ja.style.width=Math.min(100,Math.max(3,(pe-de.a)/(de.f-de.a)*100))+"%",fa.appendChild(ja)}X.appendChild(fa)}),X.children.length||re("Música cristiana las 24 h\
oras."))}function re(F){var X=document.getElementById("af-prog-lista");if(X){X.textContent="";var pe=document.createElement("li");pe.className="af-dia",pe.textContent=F,X.appendChild(pe)}}function Q(){_e("af-prog"),!(Date.
now()-g<6e4)&&(g||re("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(F){return F.ok?F.json():Promise.reject()}).then(function(F){g=Date.now(),I(F)}).
catch(function(){g=0,re("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:Q}})(),ie='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-clo\
se="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ve=null;function $e(){if(!(s||l||document.getElementById(
"af-hero"))){var g=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(c){we(),setInterval(function(){Ie.pintar(),Pe.actualizar()},1500);return}if(b){ar({CFG:e,letras:zn("chico"),donde:g,
limpiarTitulo:oe,movil:o});return}g.insertAdjacentElement("afterbegin",y(qe)),document.body.appendChild(y(ie)),S&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver \
a la radio</a>')),document.body.appendChild(y(Fe)),document.body.appendChild(y(Re)),document.body.appendChild(y(ia)),document.body.appendChild(y(Oe)),T||document.body.appendChild(y(De)),j.mount(document.getElementById("a\
f-firetext")),O.mount(document.getElementById("af-viz-mount")),a||O.play();var t=Se(),d=document.querySelector('.af-tab[data-tab="'+t+'"]'),A=document.querySelector('.af-pane[data-pane="'+t+'"]');if(d&&d.classList.add("a\
ctive"),A&&A.classList.add("active"),Ve=or({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:D,sonando:function(){return Ie.sonando()},tocar:function(){Ie.toggle()}}),te=sr({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return Ie.sonando()},suena:function(){return Ie.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":ye?"web":"radio"}}),ae&&te.pase(ae),be(),
we(),Me(),!T&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}fe.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Ve.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Xe.abrir()}if(!T&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}R||_e("af-inst")}}}function Ge(){function g(A){var k=document.querySelector(A);return k?(k.innerText||"").trim():""}var t=document.
querySelector("img.album_art"),d=g(".now-playing-title");return d===C&&(d=""),{title:d,artist:g(".now-playing-artist"),art:t?t.src:""}}function P(){var g=Ge();document.getElementById("af-np-art").src=g.art||"",document.getElementById(
"af-np-title").textContent=g.title||"—",document.getElementById("af-np-artist").textContent=g.artist||""}function we(){Pe.manejar(),Pe.actualizar(),Ie.pintar()}function _e(g){var t=document.getElementById(g);t&&(g==="a\
f-np"&&(P(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(P,1500)),t.classList.add("show"),document.body.style.overflow="hidden")}function Qe(g){var t=document.getElementById(g);t&&(t.classList.
remove("show"),document.body.style.overflow="",g==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function G(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.
userChoice.then(function(){window.__afInstallPrompt=null})),_e("af-inst")}function be(){document.addEventListener("click",function(g){var t=g.target.closest&&g.target.closest("a.album-art");if(t){g.preventDefault(),_e("a\
f-np");return}if(g.target.closest&&g.target.closest("#af-cta-install")){if(g.preventDefault(),T){Z(e.radioUrl+"#instalar");return}G();return}if(g.target.closest&&g.target.closest("#af-cta-share")){g.preventDefault(),v();
return}if(g.target.closest&&g.target.closest("#af-cta-games")){if(g.preventDefault(),_(e.webGames))return;if(T){Z(e.radioUrl+"#juegos");return}fe.open();return}if(g.target.closest&&g.target.closest("#af-cta-ministry")&&_(
e.webMinistry)){g.preventDefault();return}if(g.target.closest&&g.target.closest("#af-games-x")){g.preventDefault(),fe.close(!0);return}if(g.target.closest&&g.target.closest("#af-games-play")){g.preventDefault();var d=document.
querySelector(".radio-control-play-button");d&&d.click(),setTimeout(fe.sync,250);return}if(g.target.closest&&g.target.closest("#af-prog-chip")){g.preventDefault(),Xe.abrir();return}if(g.target.closest&&g.target.closest("\
#af-timer-chip")){g.preventDefault();var A=document.getElementById("af-timer-cancel");A&&(A.hidden=!sa.end),_e("af-timer");return}var k=g.target.closest&&g.target.closest(".af-opt");if(k){K(parseInt(k.getAttribute("data-\
min"),10));return}if(g.target.closest&&g.target.closest("#af-timer-cancel")){W(!1);return}var I=g.target.getAttribute&&g.target.getAttribute("data-close");if(I){Qe(I);return}if(g.target.classList&&g.target.classList.contains(
"af-overlay")){Qe(g.target.id);return}var re=g.target.getAttribute&&g.target.getAttribute("data-tab");if(re){document.querySelectorAll(".af-tab").forEach(function(F){F.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(F){F.classList.remove("active")}),g.target.classList.add("active");var Q=document.querySelector('.af-pane[data-pane="'+re+'"]');Q&&Q.classList.add("active")}}),document.addEventListener("keyd\
own",function(g){g.key==="Escape"&&(Qe("af-np"),Qe("af-inst"),Qe("af-timer"))})}var fe=(function(){var g=null,t=!1,d=0;function A(){if(g){var re=da(),Q=document.getElementById("af-games-play");Q&&(Q.classList.toggle("on",
re),Q.setAttribute("aria-label",re?"Pausar la radio":"Seguir la radio"));var F=Ge(),X=document.getElementById("af-games-np");X&&(X.querySelector("span").textContent=re?"La radio sigue sonando":"La radio está en pausa",X.
querySelector("b").textContent=F.title?F.title+(F.artist?" · "+F.artist:""):"")}}function k(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(g=g||document.getElementById("af-games"),
!(!g||t)){var re=document.getElementById("af-games-frame");if(!re.firstChild){var Q=document.createElement("iframe");Q.src=e.gamesUrl,Q.title="Juegos del ministerio",Q.setAttribute("allow","fullscreen; autoplay; gamepad;\
 screen-wake-lock; clipboard-write"),Q.setAttribute("allowfullscreen",""),re.appendChild(Q)}g.hidden=!1,t=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}A(),clearInterval(
d),d=setInterval(A,2e3)}}function I(re){if(!(!g||!t)&&(g.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(d),d=0,re))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){t&&I(!1)}),{open:k,close:I,sync:A}})(),le=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Ue(){
for(var g=document.querySelectorAll(".radio-control-select-stream"),t=0;t<g.length;t++)for(var d=document.createTreeWalker(g[t],NodeFilter.SHOW_TEXT,null),A;A=d.nextNode();){var k=(A.nodeValue||"").trim();if(k){for(var I=0;I<
le.length;I++)if(le[I][0].test(k)){k!==le[I][1]&&(A.nodeValue=le[I][1]);break}}}}var r=0;function D(g){var t=document.getElementById("af-toast");t&&(t.textContent=g,t.classList.add("show"),clearTimeout(r),r=setTimeout(function(){
t.classList.remove("show")},3400))}function U(){var g=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){D("Enlace copiado: "+
g)},function(){D("Comparte: "+g)}):D("Comparte: "+g)}function v(){var g={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(g).catch(function(t){(!t||t.
name!=="AbortError")&&U()});return}U()}function ue(){Ve&&Ve.poner();var g=document.querySelector(".public-page .card .card-body.buttons");if(g){document.getElementById("af-next")||(g.insertAdjacentElement("afterbegin",y(
'<p id="af-next" hidden><span>A continuación</span><b></b></p>')),he="",je()),document.getElementById("af-timer-chip")||(g.appendChild(y('<button id="af-timer-chip" type="button">'+Y+"<span>Temporizador</span></button>")),
z()),document.getElementById("af-prog-chip")||g.appendChild(y('<button id="af-prog-chip" type="button">'+la+"<span>Programación</span></button>"));var t=g.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="\
Historial"&&(t.textContent="Historial")}}var he="";function je(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(g){return g.json()}).then(function(g){ca.poner(g);var t=g&&
!(g.live&&g.live.is_live)&&g.playing_next&&g.playing_next.song,d=document.getElementById("af-next");if(d){var A=t?t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";A&&A!==he&&(d.querySelector("b").textContent=A,
he=A),d.hidden=!A}}).catch(function(){})}var ca=(function(){var g="";function t(d){var A=d&&d.live&&d.live.is_live,k=A&&d.now_playing&&d.now_playing.song||{},I=A&&!/@/.test(d.live.streamer_name||"")?oe(d.live.streamer_name):
"",re=A?oe(k.title):"",Q=A?oe(k.artist):"";(/^en vivo\b/i.test(re)||re===e.station)&&(re="");var F=A?"v|"+I+"|"+re+"|"+Q:"";if(F!==g){g=F,document.documentElement.classList.toggle("af-envivo",!!A);var X=document.querySelector(
"#af-live b"),pe=document.getElementById("af-envivo"),Ae=document.querySelector(".af-np-live b");if(X&&(X.textContent=A?"EN VIVO AHORA":"AL AIRE · 24/7"),Ae&&(Ae.textContent=A?"EN VIVO AHORA":"AL AIRE"),pe&&(pe.textContent=
"",pe.hidden=!A,A)){var de=document.createElement("b");de.textContent=re||"Estamos en vivo",pe.appendChild(de);var ce=Q||I;if(ce){var Ze=document.createElement("span");Ze.textContent="con "+ce,pe.appendChild(Ze)}}document.
title=A?"● En vivo: "+(re||I||Q||e.station):e.title}}return{poner:t}})();(function(){if(s||E||!window.fetch)return;var g=Date.now(),t=!1;function d(){return!Ie.sonando()&&!(Ve&&Ve.ocupado())&&!document.querySelector(".\
af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function A(){t&&d()&&!document.hidden&&(t=!1,location.reload())}function k(I){if(!document.hidden){if(t){A();return}Date.now()-g<I||(g=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(re){return re.ok?re.text():""}).then(function(re){var Q=/__afVersion\s*=\s*["']([^"']+)["']/.exec(re);Q&&Q[1]!==window.__afVersion&&(t=!0,A())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){k(20*6e4)}),window.addEventListener("pageshow",function(I){k(I.persisted?6e4:20*6e4)}),window.__afMirarVersion=k})();var sa={end:0,iv:0};function da(){
return Ie.sonando()}function i(){for(var g=document.querySelectorAll("audio"),t=0;t<g.length;t++){var d=g[t];if(d.getAttribute("src")){var A=!d.paused;try{d.pause()}catch{}d.removeAttribute("src");try{d.load()}catch{}A&&
!Ie.sonando()&&Ie.play()}}}function V(){Ie.sonando()&&Ie.pause()}function me(g){return(g<10?"0":"")+g}function h(g){return g<60?g+" min":Math.floor(g/60)+" h"+(g%60?" "+g%60:"")}function z(){var g=document.getElementById(
"af-timer-chip");if(g){var t=g.querySelector("span"),d=sa.end-Date.now();if(!sa.end||d<=0){t.textContent="Temporizador",g.classList.remove("on"),g.setAttribute("aria-label","Temporizador para apagar la radio");return}var A=Math.
floor(d/6e4),k=Math.floor(d%6e4/1e3);t.textContent="Se apaga en "+A+":"+me(k),g.classList.add("on"),g.setAttribute("aria-label","La radio se apaga en "+(A+1)+" minutos. Toca para cambiarlo")}}function B(){if(sa.end&&Date.
now()>=sa.end){W(!0),V(),D("La radio se apagó. ¡Que descanses!");return}z()}function K(g){g&&(sa.end=Date.now()+g*6e4,clearInterval(sa.iv),sa.iv=setInterval(B,1e3),z(),Qe("af-timer"),D("La radio se apagará en "+h(g)+"\
."))}function W(g){sa.end=0,clearInterval(sa.iv),sa.iv=0,z(),g||(Qe("af-timer"),D("Temporizador quitado."))}function Me(){Ue(),ue();var g=!1,t=new MutationObserver(function(){g||(g=!0,setTimeout(function(){g=!1,Ue(),ue(),
i(),Ie.pintar(),Pe.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(je,3e4),window.addEventListener("pageshow",B),window.addEventListener(
"focus",B)}document.addEventListener("visibilitychange",function(){s||E||(document.hidden?(j.pause(),O.pause()):(j.play(),a||O.play(),je(),B()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",$e):$e()})();})();