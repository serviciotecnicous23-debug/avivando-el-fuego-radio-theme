/* AVIVANDO EL FUEGO · Radio · v41 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var wi=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Ei(){let e=document.createElement("canvas");e.width=1408,e.height=704;let a=e.getContext("2d");a.fillStyle="#fff";for(let o of wi)a.save(),a.translate(
o.x,o.y),a.scale(o.e,o.e),a.fill(new Path2D(o.d)),a.restore();return e}function so(e){return'<svg class="af-letras" viewBox="'+(e==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+e+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+wi.map(o=>'<path \
fill="url(#af-g-'+e+')" transform="translate('+o.x+" "+o.y+") scale("+o.e+')" d="'+o.d+'"/>').join("")+"</svg>"}var Ot="Programado desde la Cabina",lo=Ot+" (sin terminar)",Ft="10_Programas",js={programa:Ft+"/Grabados",jingle:Ft+"/Jingles"},Cn=1572864,yt=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],Si=["en\
ero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Ls=[["","Todo"],["vivo","En vivo"],["programa","Programas"],["jingle","Jingles"],["hora","Con horario"]],Ai=e=>`\

      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${e.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${e.atras}</button>`,Ti=e=>`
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
  </div></div>`,kt=e=>String(e).padStart(2,"0"),ct=e=>Array.isArray(e)?e:e&&e.rows||[],co=e=>new Promise(a=>setTimeout(a,e)),Wt=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").
replace(/^-+|-+$/g,"").slice(0,50)||"grabacion",Jt=(e,a)=>(e%12||12)+":"+kt(a)+(e<12?" a. m.":" p. m."),Yt=e=>Jt(Math.floor(e/100),e%100),qt=e=>Math.floor(e/100)*60+e%100,jn=e=>Math.floor(e/60)*100+e%60,Pt=e=>e<90?Math.round(
e)+" s":e<3600?Math.round(e/60)+" min":Math.floor(e/3600)+" h "+Math.round(e/60)%60+" min",Gt=e=>(e=Math.max(0,Math.round(e)),Math.floor(e/60)+":"+kt(e%60)),pt=e=>e.replace(/\.?$/,"."),ot=e=>e.length<2?e.join(""):e.slice(
0,-1).join(", ")+" y "+e[e.length-1];var zs=(e,a,o)=>e+"-"+kt(a)+"-"+kt(o),Qt=e=>{let[a,o,w]=e.split("-").map(Number);return new Date(Date.UTC(a,o-1,w))},At=(e,a)=>{let o=Qt(e);return o.setUTCDate(o.getUTCDate()+a),zs(o.getUTCFullYear(),o.getUTCMonth()+1,o.
getUTCDate())},_t=e=>(Qt(e).getUTCDay()+6)%7+1,kn=(e,a)=>e===a?"hoy":e===At(a,1)?"mañana":"el "+yt[_t(e)-1]+" "+qn(e,a),qn=(e,a)=>{let[o,w,f]=e.split("-").map(Number);return f+" de "+Si[w-1]+(a&&Math.abs(Qt(a)-Qt(e))>26e9?
" de "+o:"")};function Ka(e,a=new Date){let o={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{o[w.type]=w.value})}catch{return Ka("",a)}return{d:o.year+"-"+o.month+"-"+o.day,m:Number(o.hour)%24*60+Number(o.minute)}}var un=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function fo(e){let a=un.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+Si[Number(a[2])-1]+", "+Jt(Number(a[4]),Number(a[5])):""}function Mi(e,a){let o=qt(e.start_time),w=a.m<o?a.d:At(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let f=0;f<
8;f++,w=At(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(_t(w)))return{d:w,m:o}}return null}var bt=e=>!!e.start_date&&e.start_date===e.end_date;function Ht(e,a){let o=Yt(
e.start_time),w=(e.days||[]).map(Number).sort();if(bt(e)){let f=kn(e.start_date,a).replace(/^el /,"");return f.charAt(0).toUpperCase()+f.slice(1)+", "+o}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+ot(w.map(f=>yt[f-1])))+", "+o}var Lt=e=>Math.round(Qt(e)/864e5),Ci=e=>new Date(e*864e5).toISOString().slice(0,10),Ln=e=>(e+3)%7+1,dn=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],zt=(e,a)=>(!e.
start_date||a>=Lt(e.start_date))&&(!e.end_date||a<=Lt(e.end_date))&&dn(e).includes(Ln(a));function $t(e,a,o,w,f){let k=qt(e.start_time),y=qt(o.start_time),u=Math.max(1,a/60-2),m=Math.max(1,w/60-2),p=Lt(f.d),l=new Set;for(let b=p-
1;b<p+400;b++)if(zt(e,b))for(let I=-1;I<2;I++){let F=I*1440+y-k;(F>=0?F<u:-F<m)&&zt(o,b+I)&&((b-p)*1440+k>f.m||(b+I-p)*1440+y>f.m)&&l.add(b)}return[...l]}function uo(e,a,o,w){if(!a.length)return[e];if(bt(e))return[];if(!bt(
o)){let k=a.map(Ln),y=dn(e).filter(u=>!k.includes(u));return y.length?[{...e,days:y}]:[]}let f=[e];for(let k of a){let y=f.pop(),u=Ci(k);if(f.push({...y,end_date:At(u,-1)}),y.end_date&&y.end_date<=u)break;f.push({...y,id:void 0,
start_date:At(u,1)})}return f=f.filter(k=>Mi(k,w)),f.length&&(f[0].id=e.id),f}function ki(e){let{$:a,I:o,O:w,recordar:f}=e,k="/api/station/"+e.CFG.shortcode+"/",y=(s,v)=>{s.textContent!==v&&(s.textContent=v)},u=(s,v,R)=>{
let ee=document.createElement(s);return v&&(ee.className=v),R!=null&&(ee.textContent=R),s==="button"&&(ee.type="button"),ee},m="nada",p=[],l=[],b="",I="",F="",E=null,q=null,T=0,fe=40;async function te(){let s=await fetch(
"/profile",{credentials:"same-origin"}),v=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await s.text());if(!v)throw Object.assign(new Error("sesión"),{cerrada:!0});return F=v[1]}async function V(s,v={},R){let ee={Accept:"appl\
ication/json"},ve=!!v.method,Ie=v.cuerpo;v.json&&(ee["Content-Type"]="application/json",Ie=JSON.stringify(v.json)),ve&&(ee["X-API-CSRF"]=F||await te());let se=await fetch(k+s,{method:v.method||"GET",headers:ee,body:Ie,cache:"\
no-store"});if(se.status===401||se.status===403){if(ve&&!R)return F="",V(s,v,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!se.ok){let Oe=await se.json().catch(()=>null);throw Object.assign(new Error(Oe&&
(Oe.formatted_message||Oe.message)||String(se.status)),{estado:se.status})}return v.crudo?se:se.status===204?null:se.json().catch(()=>null)}async function G(s,v,R,ee){let ve=Math.max(1,Math.ceil(s.size/Cn)),Ie="cabina-"+
Date.now().toString(36)+"-"+s.size,se=1,Oe=0,Ue=0;for(;se<=ve;){let ma=s.slice((se-1)*Cn,Math.min(s.size,se*Cn)),aa=new FormData,sa={currentDirectory:v,flowChunkNumber:se,flowChunkSize:Cn,flowCurrentChunkSize:ma.size,flowTotalSize:s.
size,flowTotalChunks:ve,flowIdentifier:Ie,flowFilename:R,flowRelativePath:R};Object.keys(sa).forEach(Be=>aa.append(Be,sa[Be])),aa.append("file_data",ma,R);try{let Be=await V("files/upload",{method:"POST",cuerpo:aa,crudo:!0});
if(se===ve){if(Be.status===204){if(++Ue>2)throw Object.assign(new Error("faltan partes"),{fijo:!0});se=1;continue}let pa=await Be.json().catch(()=>null);if(!pa||pa.success===!1)throw Object.assign(new Error(pa&&pa.message||
"la radio no lo aceptó"),{fijo:!0})}ee(se++/ve),Oe=0}catch(Be){if(Be.cerrada||Be.fijo||navigator.onLine!==!1&&++Oe>5)throw Be;if(navigator.onLine===!1){ee((se-1)/ve,"Sin internet: sigo en cuanto vuelva…");let pa=Date.
now();for(;navigator.onLine===!1;){if(Date.now()-pa>9e5)throw Be;await co(1e3)}}else await co(1200*Oe)}}}let le=async(s,v)=>ct(await V("files/list?currentDirectory="+encodeURIComponent(s)+"&flushCache=true&sort=timestamp\
&sortOrder=desc&per_page=50")).find(R=>String(R.path).split("/").pop()===v&&R.media&&R.media.id);async function $({blob:s,tipo:v,titulo:R,artista:ee,creada:ve,ext:Ie,segundos:se,alir:Oe}){let Ue=new Date(ve),ma=""+Ue.getFullYear()+
kt(Ue.getMonth()+1)+kt(Ue.getDate())+"-"+kt(Ue.getHours())+kt(Ue.getMinutes())+kt(Ue.getSeconds())+"_"+Wt(R)+"."+Ie,aa=js[v];await G(s,aa,ma,Oe),Oe(1,"Comprobando que llegó entera…");let sa=null;for(let Be=0;Be<7&&!sa;Be++)
Be&&await co(900*Be),sa=await le(aa,ma).catch(pa=>{if(pa.cerrada)throw pa;return null});if(!sa)throw new Error("no aparece en la radio");if(sa.size&&Math.abs(sa.size-s.size)>4096&&Math.abs((sa.media.length||0)-se)>3)throw new Error(
"llegó incompleta");return sa.media.title!==R&&await V("file/"+sa.media.id,{method:"PUT",json:ee?{title:R,artist:ee}:{title:R}}).catch(()=>{}),m="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(v==="ji\
ngle"?"el jingle":"la grabación")+" «"+R+"»",{t:R,s:Math.round(se)}),{id:sa.media.id,t:R,s:se,tipo:v,listas:[]}}let h=s=>s.description===Ot,C=(s,v)=>!s.end_date||s.end_date>=v,x=()=>Ka(e.zona()).d,O=s=>(w.emisiones||[]).
find(v=>s>v.en-24e4&&s<Math.max(v.en+24e4,v.fin||0));function ie(s,v){let R=[],ee=new Map,ve=se=>!se||!se.title||un.test(se.title),Ie=(se,Oe)=>{let Ue=ve(se)&&Oe&&O(Oe);return ve(se)?Ue&&Ue.t?Ue.t+(Oe-Ue.en>24e4?" (sigue\
)":""):"":se.title};return ct(v).forEach(se=>{let Oe=se.recording,Ue=Date.parse(se.timestampStart),ma=se.timestampEnd?Date.parse(se.timestampEnd):0,aa=ma?(ma-Ue)/1e3:0;if(!Oe){(!ma||Date.now()-ma<6e5)&&R.push({k:"b"+se.id,
tipo:"vivo",t:ma?"Tu programa de hace un momento":"En vivo ahora",en:Ue,s:aa,espera:ma?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let sa=k+"streamer/"+se.streamer.
id+"/broadcast/"+se.id;ee.set(Oe.path.split("/").pop(),R.push({k:"b"+se.id,tipo:"vivo",en:Ue,s:aa,b:se.id,dj:se.streamer.id,peso:Oe.size,listas:[],t:Ie(null,Ue),toca:sa+"/download",ruta:Oe.path})-1)}),ct(s).forEach(se=>{
let Oe=String(se.path||""),Ue=Oe.split("/");if(Ue[0].toLowerCase()!==Ft.toLowerCase())return;let ma=Ue[Ue.length-1],aa=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(ma),sa=/^jingles$/i.test(Ue[1])?"jingle":/^en_vivo$/i.test(
Ue[1])?"vivo":"programa",Be=ee.get(ma),pa=Be==null?null:R[Be],Ca=pa||{k:"m"+se.id,tipo:sa,en:aa?new Date(+aa[1],aa[2]-1,+aa[3],+aa[4],+aa[5]).getTime():(se.uploaded_at||se.mtime||0)*1e3};pa||R.push(Ca),Object.assign(Ca,{
id:se.id,s:se.length||Ca.s||0,ruta:Oe,a:se.artist||"",crudo:Ca.tipo==="vivo"&&ve(se),t:Ie(se,Ca.en)||Ca.t,toca:k+"file/"+se.id+"/play",listas:(se.playlists||[]).filter(ja=>!ja.folder).map(ja=>ja.id),deCarpeta:(se.playlists||
[]).filter(ja=>ja.folder).map(ja=>ja.id)})}),R.forEach(se=>{let Oe=Ka(e.zona(),new Date(se.en));se.dia=Oe.d,se.min=Oe.m,se.t||(se.t=se.tipo==="vivo"?"En vivo del "+qn(Oe.d,x()):"Grabación del "+qn(Oe.d,x()),se.sinNombre=
!0)}),R.sort((se,Oe)=>Oe.en-se.en)}async function K(){for(let s of p.slice()){let v=s.id&&s.crudo&&O(s.en);if(!(!v||!v.t)){s.crudo=!1;try{await V("file/"+s.id,{method:"PUT",json:{title:s.t,artist:v.h||e.CFG.station}}),v.
ok=1,f()}catch{}}}}let ye=s=>l.filter(v=>v.is_enabled&&h(v)&&(s.listas||[]).includes(v.id)),We=()=>l.find(s=>s.is_enabled&&s.is_jingle&&/separador|jingle/i.test(s.name))||l.find(s=>s.is_enabled&&s.is_jingle);async function oa(s){
if(m==="cargando")return q;let v=m;return m="cargando",(!s||v!=="lista")&&De(),q=(async()=>{try{let[R,ee,ve]=await Promise.all([V("files?searchPhrase="+Ft),V("streamers/broadcasts?per_page=200"),V("playlists")]);l=ct(ve),
p=ie(R,ee),m="lista",Ee(),K()}catch(R){m=s&&v==="lista"&&!R.cerrada?"lista":R.cerrada?"cerrada":"error"}De()})(),q}function Ve(s){let v=Ka(e.zona()),R=[];return ye(s).forEach(ee=>(ee.schedule_items||[]).filter(ve=>C(ve,v.
d)).forEach(ve=>{let Ie=Ht(ve,v.d),se=!bt(ve)&&R.find(Oe=>Oe.l===ee&&Oe.t===Ie);se?se.xs.push(ve):R.push({l:ee,t:Ie,xs:[ve],no:""})})),R.forEach(ee=>{let ve=ee.xs[0],Ie=[],se=Math.max(...ee.xs.map(Oe=>Oe.start_date?Lt(Oe.
start_date):0));if(!bt(ve))for(let Oe=Lt(v.d)+(v.m>=qt(ve.start_time)?1:0);Oe<se&&Ie.length<3;Oe++)dn(ve).includes(Ln(Oe))&&!ee.xs.some(Ue=>zt(Ue,Oe))&&Ie.push(kn(Ci(Oe),v.d));Ie.length&&(ee.no=", menos "+ot(Ie))}),R}function Ee(){
if(de)return;let s=At(x(),-1);l.filter(v=>v.description===lo||h(v)&&(v.num_songs===0||Array.isArray(v.schedule_items)&&v.schedule_items.every(R=>R.end_date&&R.end_date<s))).forEach(v=>{l=l.filter(R=>R!==v),V("playlist/"+
v.id,{method:"DELETE"}).catch(()=>{})})}let de=0,Re=(s,v)=>({name:s,description:lo,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,
backend_options:["interrupt","single_track"],schedule_items:v}),Z=s=>s.map(({id:v,start_time:R,end_time:ee,start_date:ve,end_date:Ie,days:se})=>({...v?{id:v}:{},start_time:R,end_time:ee,start_date:ve||null,end_date:Ie||null,
days:(se||[]).map(Number),loop_once:!1}));async function he(s,v){de++;try{if(!s.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(s.sinNombre||s.crudo){let se=O(s.en);
await V("file/"+s.id,{method:"PUT",json:{title:s.t,artist:s.a&&!un.test(s.a)?s.a:se&&se.h||e.CFG.station}}),s.sinNombre=s.crudo=!1}let R=ye(s)[0],ee=Ka(e.zona());if(R){let se=await V("playlist/"+R.id),Oe=(se.schedule_items||
[]).flatMap(Ue=>uo(Ue,$t(Ue,s.s,v,s.s,ee),v,ee)).concat([v]);await V("playlist/"+R.id,{method:"PUT",json:{schedule_items:Z(Oe),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Fe(R.id,Oe.length);return}
let ve=await V("playlists",{method:"POST",json:Re(s.t,Z([v]))}),Ie=ve&&(ve.id||ve.data&&ve.data.id);if(!Ie){let se=ct(await V("playlists")).filter(Oe=>Oe.description===lo&&Oe.name===s.t&&!Number(Oe.num_songs)).pop();Ie=se&&
se.id}if(!Ie)throw new Error("La radio no creó el horario.");try{await Fe(Ie,1),await V("file/"+s.id,{method:"PUT",json:{playlists:s.listas.concat([Ie])}}),await V("playlist/"+Ie,{method:"PUT",json:{is_enabled:!0,description:Ot}});
let se=await Fe(Ie,1);if(!se.is_enabled||!Number(se.num_songs))throw new Error("La radio no guardó el horario.")}catch(se){throw await V("playlist/"+Ie,{method:"DELETE"}).catch(()=>{}),se}}finally{de--}}async function Fe(s,v){
let R=await V("playlist/"+s);if((R.schedule_items||[]).length<v)throw new Error("La radio no guardó la hora.");return R}async function ae(s,v){de++;try{let R=await V("playlist/"+s.id),ee=v(R.schedule_items||[]);ee.length?
await V("playlist/"+s.id,{method:"PUT",json:{schedule_items:Z(ee)}}):await V("playlist/"+s.id,{method:"DELETE"})}catch(R){if(R.estado!==404)throw R}finally{de--}}async function oe(s,v){let R=We()||await V("playlists").then(
ve=>(l=ct(ve),We()));if(!R)throw new Error("No encuentro la lista de separadores.");let ee=(s.listas||[]).filter(ve=>ve!==R.id);v&&ee.push(R.id),await V("file/"+s.id,{method:"PUT",json:{playlists:ee}}),s.listas=ee}let we=null,
Ge="semana",Ne=[6],ce=!1,Le=null;function H(s){we=s;let v=Ka(e.zona());Le=null,ce=!1,Ge="semana",Ne=[_t(v.d)],a("ponle-f").min=v.d,a("ponle-f").value=At(v.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").
hidden=!s.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=s.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(Y),Q(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function Y(){
a("ponle").hidden||(a("ponle").hidden=!0,we=null,e.tapar(!1),e.atras.cerrar(Y))}function Qe(){let[s,v]=(a("ponle-h").value||"").split(":").map(Number),R=a("ponle-f").value;if(isNaN(s)||isNaN(v))return{falta:"Elige la hor\
a."};if(Ge==="vez"&&!R)return{falta:"Elige el día."};if(Ge==="semana"&&!Ne.length)return{falta:"Elige al menos un día de la semana."};let ee=Ka(e.zona()),ve=s*60+v,Ie=Math.min(1435,Math.max(5,Math.ceil((we.s/60+1)/5)*5)),
se={start_time:jn(ve),end_time:jn((ve+Ie)%1440),start_date:null,end_date:null,days:Ge==="semana"?Ne.slice().sort():[]};if(Ge==="vez"){if(R<ee.d||R===ee.d&&ve<=ee.m)return{falta:"Esa hora ya pasó. Elige otra."};se.start_date=
se.end_date=R}else(ee.m-ve+1440)%1440<=Ie&&(se.start_date=ee.m>=ve?At(ee.d,1):ee.d);return{x:se}}function Q(){if(!we)return;let s=x(),v=a("ponle-ya"),R=Ve(we);y(a("ponle-n"),"«"+we.t+"» · "+Pt(we.s)),v.textContent="",
v.hidden=!R.length,R.forEach(aa=>{let sa=u("li"),Be=u("button","cb-redondo"),pa=aa.xs.map(Ca=>Ca.id);Be.innerHTML=o.quitar,Be.setAttribute("aria-label","Quitar "+aa.t),Be.disabled=ce,Be.onclick=()=>Ze(async()=>(await ae(
aa.l,Ca=>Ca.filter(ja=>!pa.includes(ja.id))),e.hizo("quito","Quitó una hora de «"+we.t+"»: "+aa.t,{t:we.t}),"Listo: ya no sale a esa hora.")),sa.append(u("span","",aa.t+aa.no),Be),v.appendChild(sa)}),a("ponle").querySelectorAll(
"[data-cada]").forEach(aa=>aa.setAttribute("aria-pressed",String(aa.dataset.cada===Ge))),a("ponle-fl").hidden=Ge!=="vez",a("ponle-d").hidden=Ge!=="semana",a("ponle-d").querySelectorAll("button").forEach(aa=>aa.setAttribute(
"aria-pressed",String(Ne.includes(Number(aa.dataset.d)))));let ee=Qe(),ve=a("ponle-dice"),Ie=a("ponle-si");if(Ie.disabled=ce||!!ee.falta,y(Ie,ce?"Guardando…":Le?ee.x&&bt(ee.x)&&!bt(Le[0].y[0])?"Cambiar ese día":"Cambi\
arlo por este":R.length?"Agregar esta hora":"Programar"),ce)return;if(Le){y(ve,ge(ee.x)),ve.dataset.tono="ojo";return}if(ve.dataset.tono=ee.falta?"ojo":"",ee.falta){y(ve,ee.falta);return}let se=Ka(e.zona()),Oe=Mi(ee.x,se),
Ue=new Date().getTimezoneOffset()!==$e()?", hora de la radio":"",ma=Ge==="vez"?kn(ee.x.start_date,se.d):Ge==="dia"?"todos los días":ee.x.days.join("")==="12345"?"de lunes a viernes":"cada "+ot(ee.x.days.map(aa=>yt[aa-1]));
y(ve,pt("Sale "+ma+" a las "+Yt(ee.x.start_time)+Ue)+(Ge!=="vez"&&Oe?" La próxima: "+kn(Oe.d,se.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function Te(s,v){let R=Ka(e.zona()),ee=[];for(let ve of l){
if(!ve.is_enabled||!h(ve)||(s.listas||[]).includes(ve.id))continue;let Ie=(p.find(Oe=>(Oe.listas||[]).includes(ve.id))||{}).s||Number(ve.total_length)||3600,se=(ve.schedule_items||[]).filter(Oe=>C(Oe,R.d)&&$t(Oe,Ie,v,s.s,
R).length);se.length&&ee.push({l:ve,s:Ie,y:se})}return ee}function ge(s){let v=Ka(e.zona()),R=Ue=>Ue.replace(/^./,ma=>ma.toLowerCase()),ee="«"+Le[0].l.name+"»",{s:ve,y:Ie}=Le[0];if(Le.length>1)return"A esa hora ya sale\
n "+ot(Le.map(Ue=>"«"+Ue.l.name+"»"))+". Si lo cambias, "+(bt(s)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(bt(Ie[0]))return ee+" ya está para "+pt(R(Ht(Ie[0],v.d)))+" Si lo cambias, no sale.";if(bt(
s))return"A esa hora ya sale "+ee+". Si lo cambias, ese día sale este y después "+ee+" sigue como siempre.";let se=[...new Set(Ie.flatMap(Ue=>$t(Ue,ve,s,we.s,v).map(Ln)))].sort(),Oe=Le[0].l.schedule_items.some(Ue=>C(Ue,
v.d)&&uo(Ue,$t(Ue,ve,s,we.s,v),s,v).length);return"A esa hora ya sale "+ee+", "+pt(R(Ht(Ie[0],v.d)))+" Si lo cambias, "+(Oe?"ya no sale a esa hora"+(se.length>6?"":" los "+ot(se.map(Ue=>yt[Ue-1].replace(/o$/,"os")))):"se\
 queda sin hora")+"."}function $e(){let s=new Date,v=Ka(e.zona(),s),R=Qt(v.d).getTime()+v.m*6e4;return Math.round((Math.floor(s/6e4)*6e4-R)/6e4)}async function Ze(s){ce=!0,Q();let v="",R=!1;try{v=await s()}catch(ve){R=!0,
ve.cerrada?(Ce(),v="Entra al panel de la radio y vuelve a intentar."):v=/^(La radio|No encuentro)/.test(ve.message)?ve.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let ee=we&&we.k;return await oa(
!0),ce=!1,Le=null,ee&&(we=p.find(ve=>ve.k===ee)||we),Q(),we&&(y(a("ponle-dice"),v),a("ponle-dice").dataset.tono=R?"mal":"bien"),!R}function da(){let s=Qe();if(s.falta||!we)return;let v=we,R=s.x,ee=Ka(e.zona()),ve=ye(v).flatMap(
Ue=>Ue.schedule_items||[]).filter(Ue=>C(Ue,ee.d)&&$t(Ue,v.s,R,v.s,ee).length),Ie=ve.length>0&&(bt(R)||dn(R).every(Ue=>ve.some(ma=>!bt(ma)&&dn(ma).includes(Ue))));if(!Le){let Ue=Te(v,R);if(Ue.length){Le=Ue,Q();return}if(Ie){
y(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let se=Le||[],Oe=a("ponle-nn").value.trim();v.sinNombre&&Oe&&(v.t=Oe),Ze(async()=>{Ie||await he(v,R);for(let{l:Ue,s:ma}of se)
await ae(Ue,aa=>aa.flatMap(sa=>uo(sa,$t(sa,ma,R,v.s,ee),R,ee)));return e.hizo("programo","Programó «"+v.t+"»: "+Ht(R,x()),{t:v.t}),pt("Listo. "+Ht(R,x()))}).then(Ue=>{Ue&&(Y(),qe(pt("«"+v.t+"» quedó programado: "+Ht(
R,x()).replace(/^./,ma=>ma.toLowerCase()))))})}yt.forEach((s,v)=>{let R=u("button","",s.slice(0,2).replace(/^./,ee=>ee.toUpperCase()));R.dataset.d=v+1,R.setAttribute("aria-label",s),R.onclick=()=>{Ne=Ne.includes(v+1)?Ne.
filter(ee=>ee!==v+1):Ne.concat([v+1]),Le=null,Q()},a("ponle-d").appendChild(R)}),a("ponle").querySelectorAll("[data-cada]").forEach(s=>{s.onclick=()=>{Ge=s.dataset.cada,Le=null,Q()}}),["ponle-f","ponle-h"].forEach(s=>{a(
s).oninput=a(s).onchange=()=>{Le=null,Q()}}),a("ponle-no").onclick=Y,a("ponle-si").onclick=da,a("ponle").addEventListener("click",s=>{s.target.id==="cb-ponle"&&Y()});let ca=()=>e.oir().parar(),la=s=>{let v=e.oir().va();return v&&
v.k===s.k?v:null},Se=s=>e.oir().tocar({k:s.k,t:s.t,a:s.a&&!un.test(s.a)?s.a:s.tipo==="vivo"?"En vivo":"",u:s.toca,s:s.s,sigue:!0,falla:()=>V("playlists").then(()=>qe("No se pudo oír «"+s.t+"». Intenta otra vez.",!0),v=>{
v.cerrada?(m="cerrada",De(),a("mis").hidden&&Ce()):qe("No se pudo oír «"+s.t+"». Revisa el internet.",!0)})}),i="";function U(){let s=e.oir().va(),v=s?s.k+"|"+s.pausa:"";v!==i&&(i=v,a("mis").hidden||De())}let _=!1,X=()=>{
if(a("mis").hidden)return;let s=e.oir().va(),v=s&&a("mis-l").querySelector(".cb-mi-oye");if(!v)return;let R=s.dura||1;_||(v.querySelector("input").value=Math.round(s.en/R*1e3)),y(v.querySelector("small"),Gt(s.en)+" de "+
Gt(R))};setInterval(X,250);function qe(s,v){E={t:s,mal:v},clearTimeout(T),T=setTimeout(()=>{E=null,De()},9e3),De(),a("mis").hidden&&e.contarle(s,!v)}function Ce(){e.hoja("Entra al panel de la radio","<p>Tu sesión del pan\
el está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},
"fuerte"]])}function ta(s){s&&(I=s,b=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(ga),a("mis-x").focus({preventScroll:!0})),fe=40,e.grabadora().refrescar(),oa(m==="lista"&&!s),s&&m!=="lista"&&(a("mi\
s-l").scrollTop=0)}function ga(){a("mis").hidden||(a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(ga))}let ua=(s,v,R)=>{let ee=u("button",R||"cb-suave",s);return ee.onclick=v,ee},L=s=>[s.sinNombre?"":s.tipo==="vivo"?"En v\
ivo":s.tipo==="jingle"?"Jingle":"Grabado",(s.dia===x()?"hoy, ":s.sinNombre?yt[_t(s.dia)-1]+", ":yt[_t(s.dia)-1]+" "+qn(s.dia,x())+", ")+Jt(Math.floor(s.min/60),s.min%60),s.s?Pt(s.s):""].filter(Boolean).join(" · "),n=(()=>{
try{return!!navigator.share&&!!navigator.canShare&&navigator.canShare({files:[new File(["x"],"x.mp3",{type:"audio/mpeg"})]})}catch{return!1}})(),M={mp3:"audio/mpeg",m4a:"audio/mp4",mp4:"audio/mp4",aac:"audio/aac",ogg:"au\
dio/ogg",opus:"audio/ogg",flac:"audio/flac",wav:"audio/wav",webm:"audio/webm"},B=s=>(s.ruta.split(".").pop()||"mp3").toLowerCase(),ne=s=>s.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+B(s),J=null,d=s=>!J||J.k!==s.k?"Compar\
tir":J.f?"Enviar":"Trayéndolo… "+Math.round(J.n*100)+" %";function S(s){let v=[...a("mis-l").children].find(ee=>ee.dataset.k===s.k),R=v&&v.querySelector("[data-manda]");R&&(y(R,d(s)),R.disabled=!!J&&J.k===s.k&&!J.f,R.
classList.toggle("cb-fuerte",!!J&&J.k===s.k&&!!J.f),R.classList.toggle("cb-suave",!(J&&J.k===s.k&&J.f)))}async function ue(s){if(J&&J.k===s.k){J.f&&pe(s);return}let v=J={k:s.k,n:0,f:null};S(s);try{let ee=await fetch(s.toca,
{credentials:"same-origin"});if(!ee.ok)throw new Error(ee.status);let ve=Number(ee.headers.get("content-length"))||0,Ie=[],se=0;if(ee.body){let Oe=ee.body.getReader();for(;;){let{done:Ue,value:ma}=await Oe.read();if(Ue)break;
if(J!==v){Oe.cancel().catch(()=>{});return}Ie.push(ma),se+=ma.length,v.n=ve?Math.min(.99,se/ve):0,S(s)}}else Ie.push(await ee.blob());if(J!==v)return;v.f=new File(Ie,ne(s),{type:M[B(s)]||"audio/mpeg"})}catch{J===v&&(J=null),
S(s),qe("No se pudo traer «"+s.t+"». Revisa el internet.",!0);return}let R=navigator.userActivation;R&&R.isActive?pe(s):(S(s),qe("Ya está listo. Toca «Enviar» y elige a quién."))}async function pe(s){let v=J.f;try{
if(!navigator.canShare({files:[v]}))throw new Error("no");await navigator.share({files:[v],title:s.t}),e.hizo("comparte","Compartió «"+s.t+"»",{t:s.t})}catch(R){if(R&&R.name==="AbortError"){J=null,S(s);return}if(R&&R.
name==="InvalidStateError")return;if(R&&R.name==="NotAllowedError"&&!J.otra){J.otra=!0,S(s),qe("Ya está listo. Toca «Enviar» y elige a quién.");return}let ee=u("a");ee.href=URL.createObjectURL(v),ee.download=v.name,document.
body.append(ee),ee.click(),ee.remove(),setTimeout(()=>URL.revokeObjectURL(ee.href),6e4),qe("Este equipo no deja enviar un archivo tan grande desde aquí. Se descargó: envíalo desde tus archivos.")}J=null,S(s)}function ke(s){
let v=u("li"),R=u("div","cb-mi"),ee=la(s),ve=u("button","cb-mi-t");if(v.dataset.k=s.k,v.dataset.tipo=s.tipo,ve.append(u("b","",s.t),u("small","",L(s))),s.espera)return v.classList.add("cb-espera"),ve.append(u("small","",
s.espera)),ve.disabled=!0,R.append(ve),v.append(R),v;let Ie=u("button","cb-redondo cb-oir"),se=u("button","cb-redondo cb-mi-m"),Oe=I===s.k,Ue=()=>{I=Oe?"":s.k,De()};if(Ie.innerHTML=ee&&!ee.pausa?o.pausa:o.play,Ie.setAttribute(
"aria-label",(ee&&!ee.pausa?"Pausar «":"Oír «")+s.t+"»"),Ie.onclick=()=>Se(s),ve.setAttribute("aria-expanded",String(Oe)),ve.onclick=Ue,se.innerHTML=o.puntos,se.setAttribute("aria-label","Más opciones de «"+s.t+"»"),
se.setAttribute("aria-expanded",String(Oe)),se.onclick=Ue,R.append(Ie,ve,se),v.append(R),ee){let aa=u("div","cb-mi-oye"),sa=u("input");sa.type="range",sa.min=0,sa.max=1e3,sa.value=0,sa.setAttribute("aria-label","Por dónd\
e va"),sa.oninput=()=>{_=!0},sa.onchange=()=>{_=!1;let Be=la(s);Be&&e.oir().ir(sa.value/1e3*Be.dura)},aa.append(sa,u("small","","0:00")),v.append(aa)}let ma=u("div","cb-mi-f");if(s.tipo==="jingle"){let aa=We(),sa=!!aa&&(s.
listas.includes(aa.id)||(s.deCarpeta||[]).includes(aa.id)),Be=ua("Suena entre canciones",()=>Je(Be,async()=>(await oe(s,!sa),e.hizo("lista","«"+s.t+"» "+(sa?"ya no suena":"suena")+" entre canciones",{t:s.t}),sa?"«"+s.
t+"» ya no suena entre canciones.":"«"+s.t+"» va a sonar entre canciones."))),pa=e.mesa().tieneSep(s.id),Ca=ua("En mis separadores",()=>{if(pa)e.mesa().quitarSep(s.id);else if(!e.mesa().ponerSep({id:s.id,t:s.t,a:"Tuyo",
s:Math.round(s.s),k:""})){qe("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}De()});Be.setAttribute("aria-pressed",String(sa)),Ca.setAttribute("aria-pressed",String(pa)),ma.append(Be,Ca)}else{let aa=Ve(
s),sa=ua("",()=>H(s));sa.innerHTML=o.hora,sa.append(u("span","",aa.length?ot(aa.slice(0,2).map((Be,pa)=>pa?Be.t.toLowerCase():Be.t))+(aa.length>2?" y más":""):"Programar")),sa.setAttribute("aria-label",aa.length?"Cambia\
r el horario de «"+s.t+"»":"Programar «"+s.t+"»"),sa.setAttribute("aria-pressed",String(!!aa.length)),ma.append(sa)}if(v.append(ma),Oe){let aa=u("div","cb-mi-mas"),sa=s.id?{id:s.id,t:s.t,a:s.a&&!un.test(s.a)?s.a:s.tipo===
"vivo"?"En vivo":"",s:s.s}:null;if(sa&&aa.append(ua("Cambiar el nombre",()=>He(s)),ua("Poner en mi fila",()=>{e.mesa().meter(sa),qe("«"+s.t+"» está en tu fila de música.")})),n){let pa=ua(d(s),()=>ue(s),J&&J.k===s.k&&
J.f?"cb-fuerte":"cb-suave");pa.dataset.manda="",pa.disabled=!!J&&J.k===s.k&&!J.f,aa.append(pa)}let Be=u("a","cb-suave","Descargar");Be.href=s.toca,Be.download=ne(s),aa.append(Be,ua("Borrar",()=>ze(s))),v.append(aa)}return v}
function Pe(s){let v=u("li","cb-local"),R=u("div","cb-mi"),ee=u("button","cb-mi-t"),ve=s.trabajo;if(ee.append(u("b","",s.t),u("small","",ve?ve.t:"Solo en este equipo · "+Pt(s.s)+(s.cortada?" · se cerró la página mientra\
s grababas":""))),ee.onclick=()=>e.grabadora().abrir(s.id),R.append(ee,ua(ve&&!ve.mal?"Ver":"Abrir",ee.onclick,"cb-fuerte")),v.append(R),ve&&!ve.mal){let Ie=u("i","cb-progreso"),se=u("b");se.style.transform=`scaleX(${ve.
n||0})`,Ie.append(se),v.append(Ie)}return v}async function Je(s,v){s.disabled=!0;try{let R=await v();await oa(!0),qe(R)}catch(R){s.disabled=!1,R.cerrada?Ce():qe("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function He(s){
e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",
()=>{let R=a("nuevo").value.trim();R&&(e.cerrarHoja(),Je({},async()=>{await V("file/"+s.id,{method:"PUT",json:{title:R}});for(let ee of ye(s))await V("playlist/"+ee.id,{method:"PUT",json:{name:R}});return e.mesa().renombrar(
s.id,R),"Ahora se llama «"+R+"»."}))},"fuerte"]]);let v=a("nuevo");v.value=s.t,v.focus({preventScroll:!0}),v.select(),v.onkeydown=R=>{R.key==="Enter"&&a("hoja-b").lastChild.click()}}function ze(s){let v=Ve(s),R=u("p","",
"Se borra de la radio y no se puede recuperar."+(v.length?pt(" También deja de salir: "+ot(v.map(ee=>ee.t.toLowerCase()))):""));e.hoja("¿Borrar «"+s.t+"»?",R.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),la(s)&&ca(),
Je({},async()=>{for(let ee of ye(s))await V("playlist/"+ee.id,{method:"DELETE"});return s.id&&await V("file/"+s.id,{method:"DELETE"}),s.b&&await V("streamer/"+s.dj+"/broadcast/"+s.b,{method:"DELETE"}),s.id&&e.mesa().olvidar(
s.id),e.hizo("borro","Borró «"+s.t+"» de la radio",{t:s.t}),I="","«"+s.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function De(){let s=e.grabadora()?e.grabadora().piezas():[],v=a("a-mis-t"),R=s.find(Be=>Be.
trabajo&&!Be.trabajo.mal);if(y(v,R?R.trabajo.t:s.length?s.length===1?"Tienes una grabación sin guardar":"Tienes "+s.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("p\
ara-mis").dataset.falta=R?"sube":String(!!s.length),a("mis").hidden)return;let ee=a("mis-l"),ve=a("mis-f"),Ie=a("mis-dice"),se=ee.scrollTop,Oe=m==="lista"||m==="cargando"&&p.length,Ue=document.activeElement&&ee.contains(
document.activeElement)?[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),Ie.textContent="",E){let Be=u("p","cb-aviso",E.t);Be.
dataset.tono=E.mal?"mal":"bien",Ie.append(Be)}if(!Oe)if(Ie.append(u("p","",m==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":m==="error"?"No se pudo trae\
r la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus programas de la radio…")),m==="cerrada"){let Be=u("a","cb-fuerte","Entrar al panel");Be.href="/login",Be.target="_blank",Be.rel="noopener",Ie.append(Be,
ua("Ya entré",()=>oa()))}else m==="error"&&Ie.append(ua("Intentar otra vez",()=>oa()));let ma=Be=>Ve(Be).length>0||Be.tipo==="jingle"&&We()&&(Be.listas||[]).includes(We().id),aa=(Be,pa)=>!pa||(pa==="hora"?ma(Be):Be.tipo===
pa),sa=Oe?p.filter(Be=>aa(Be,b)):[];if(ve.textContent="",ve.hidden=!Oe||!p.length,Ls.forEach(([Be,pa])=>{let Ca=p.filter(Xa=>aa(Xa,Be)).length+(Be?0:s.length);if(Be&&!Ca&&b!==Be)return;let ja=ua(pa+" "+Ca,()=>{b=Be,fe=40,
ee.scrollTop=0,De()},"");ja.setAttribute("aria-pressed",String(b===Be)),ve.append(ja)}),ee.textContent="",b||s.forEach(Be=>ee.append(Pe(Be))),sa.slice(0,fe).forEach(Be=>ee.append(ke(Be))),sa.length>fe){let Be=u("li");Be.
append(ua("Ver más",()=>{fe+=40,De()})),ee.append(Be)}if(Oe&&!sa.length&&!s.length&&ee.append(u("li","cb-vacio",b?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos,\
 y los que grabes también.")),y(a("mis-cuenta"),Oe?s.length&&!b?(s.length===1?"Una está solo en este equipo.":s.length+" están solo en este equipo.")+(p.length?" Lo demás, en la radio, en «"+Ft+"»":""):"Están en la\
 radio, en la carpeta «"+Ft+"»":""),ee.scrollTop=se,X(),Ue){let Be=[...ee.children].find(Ca=>Ca.dataset.k===Ue[0]),pa=Be&&[...Be.querySelectorAll("button")].find(Ca=>Ca.className===Ue[1]);pa&&pa.focus({preventScroll:!0})}}
a("a-mis").onclick=a("para-mis").onclick=()=>ta(),a("mis-x").onclick=ga,a("mis").addEventListener("click",s=>{s.target.id==="cb-mis"&&ga()}),a("mis-graba").onclick=()=>{ga(),e.grabar()},document.addEventListener("visibil\
itychange",()=>{!document.hidden&&!a("mis").hidden&&m==="cerrada"&&oa()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&m==="lista"&&p.some(s=>s.espera)&&a("ponle").hidden&&!e.oir().va()&&oa(!0)},2e4),setTimeout(()=>{
(w.emisiones||[]).some(s=>s.t&&!s.ok&&Date.now()-s.en>9e5&&Date.now()-s.en<3*864e5)&&m==="nada"&&oa(!0)},8e3);function je(s,v,R,ee){let ve="«"+v.titulo+"» quedó guardado en la radio."+(ee||"");R?(ta("m"+s.id),oa().then(
()=>qe(ve,!!ee))):(e.contarle(ve,!ee),a("mis").hidden||oa(!0))}async function ia(s){ta(),m!=="lista"&&(m==="cargando"?await q:await oa());let v=p.find(ee=>ee.id===s);if(!v)throw Object.assign(new Error("no"),{motivo:"no"});
I=v.k,!la(v)||la(v).pausa?Se(v):De();let R=[...a("mis-l").children].find(ee=>ee.dataset.k===v.k);return R&&R.scrollIntoView({block:"center"}),!0}return{abrir:ta,cerrar:ga,pide:V,enviar:G,buscar:le,oirlo:ia,abierta:()=>!a(
"mis").hidden||!a("ponle").hidden,subir:$,entreCanciones:oe,guardado:je,entrar:Ce,pintar:De,oido:U,tecla:s=>s.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(ga(),!0):(Y(),!0),_:()=>({estado:m,items:p.map(s=>({k:s.
k,tipo:s.tipo,t:s.t,id:s.id||null,s:Math.round(s.s),horas:ye(s).length})),filtro:b,oye:(e.oir().va()||{k:""}).k})}}var qi='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function ji({$:e,O:a,movil:o,motor:w,piezas:f,avisar:k,pintar:y,anota:u}){let m=null,
p=null,l=null,b=null,I=null,F=0,E=1,q=!1,T=e("m-otra"),fe=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),te=()=>{T.hidden=!fe,T.setAttribute("aria-pressed",String(
!!m)),T.textContent=m?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function V(){if(q)return;q=!0,w();let h=null;try{h=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(K){/NotAllowed|Abort/.test(K.name)||k("El navegador no dejó pasar el sonido de otra página.")}finally{q=!1}if(!h)return;let C=h.getAudioTracks()[0];if(!C){h.getTracks().forEach(K=>K.stop()),k("Esa pági\
na se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}G();let{ctx:x,maestro:O,G:ie}=f();m=h,l=ie(0),E=1,p=x.createMediaStreamSource(new MediaStream([
C])),p.connect(l),l.connect(O),b=x.createAnalyser(),b.fftSize=2048,I=new Float32Array(2048),p.connect(b),F=Date.now(),l.gain.setTargetAtTime(1,x.currentTime,.08),h.getTracks().forEach(K=>K.addEventListener("ended",()=>{m===
h&&(G(),k("Se quitó el sonido de la otra página."))})),u("otra",{}),te(),y()}function G(){if(!m)return;u("otra-fin",{});let h=m,C=p,x=l;m=p=l=b=null;try{x.gain.setTargetAtTime(0,x.context.currentTime,.03)}catch{}setTimeout(
()=>{try{C.disconnect(),x.disconnect()}catch{}h.getTracks().forEach(O=>O.stop())},160),te(),y()}function le(){b&&(b.getFloatTimeDomainData(I),I.some(h=>h>.0015||h<-.0015)&&(F=Date.now()))}function $(h){le();let C=h&&a.baja!==
!1?.18:1;!l||C===E||(E=C,l.gain.setTargetAtTime(C,l.context.currentTime,C<1?.09:.5))}return T.onclick=h=>{h.detail&&T.blur(),m?G():V()},te(),{nivelar:$,quitar:G,puesta:()=>!!m,suena:()=>!!m&&Date.now()-F<8e3,cuando:()=>m?
F:0,_:()=>({f:m,nivel:E,g:l&&l.gain.value})}}var po=1.4,Li=3,fn=12,Rt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),zi=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
mo=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ds=e=>e.charAt(0).toUpperCase()+e.slice(1),xs=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Di=e=>Ds(xs.reduce((a,[o,w])=>a.replace(o,w),e)),xi=e=>e+(e===1?" canción":" canciones"),bo=[[/alabanza/i,"Alabanza"],[/adoraci/i,
"Adoración"],[/separador|jingle|cuña/i,"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"],[/^mis grabaciones$/i,"Mis grabaciones"]],Ps=e=>{let a=bo.find(([o])=>o.test(e));
return a?a[1]:e},ho='<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dej\
ar cerrado</button></div>',vo='<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>',Pi=e=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${e.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${e.sigue}</button>
        </div>`,_i=e=>`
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
      </div>${qi}
      <div class="cb-m-guarda" id="cb-m-guarda" hidden><span></span><button type="button" class="cb-suave">Guardar en la radio</button></div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Oi=e=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${e.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${e.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Ri=e=>`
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
  </div></div>`;function Ni(e){let{$:a,I:o,CFG:w,O:f,recordar:k,motor:y,limpiarTitulo:u,movil:m}=e,p="/api/station/"+w.shortcode+"/",l=r=>r.f?r.u||(r.u=URL.createObjectURL(r.f)):r.e&&Pe.get(r.id)||p+"file/"+r.id+"/play",
b=(r,A,D)=>{let be=document.createElement(r);return A&&(be.className=A),D!=null&&(be.textContent=D),r==="button"&&(be.type="button"),be},I=(r,A)=>{r.textContent!==A&&(r.textContent=A)},F=null,E,q,T,fe,te,V,G=null,le=!1,$=!1,
h=1,C=0,x=(f.fila||[]).slice(),O=x.length?0:-1,ie=(r,A)=>(r==null?A:r)/100,K=(r,A,D)=>{let be=F.currentTime,P=r.gain,N=P.value;P.cancelScheduledValues(be),P.setValueAtTime(N,be),P.linearRampToValueAtTime(A,be+D)};function ye(r){
F=r.ctx,E=r.G(ie(f.volMus,60)),q=r.G(1),T=r.G(ie(f.volSep,80)),E.connect(q),[q,T].forEach(D=>{D.connect(r.maestro),D.connect(r.casa)});let A=(D,be)=>{let P=new Audio,N=r.G(be);P.preload="auto",F.createMediaElementSource(
P).connect(N),N.connect(D);try{P.load()}catch{}return{a:P,g:N,m:null,src:"",t:0,espera:!1}};fe=A(E,0),te=A(E,0),V=A(T,1),[fe,te].forEach(D=>{D.a.addEventListener("timeupdate",()=>{D===G&&!D.a.loop&&!D.a.paused&&!le&&We()&&
D.a.duration>20&&D.a.duration-D.a.currentTime<po+.8&&de(O+1)}),D.a.addEventListener("ended",()=>{D===G&&oe()}),D.a.addEventListener("error",()=>{D===G&&D.src&&D.m&&we(D)}),["playing","pause","waiting"].forEach(be=>D.a.addEventListener(
be,()=>{D===G&&(D.espera=be==="waiting",J())}))}),V.a.addEventListener("ended",()=>{C=0,He()}),V.a.addEventListener("error",()=>{!C||!V.src||(C=0,He(),pa())})}let We=()=>f.sola!==!1&&!!x[O+1]&&!e.hablaLuego()&&!oa(),oa=()=>{
let r=G&&G.m;return!!(r&&r.e)&&(r.e===2||e.hablando())},Ve=()=>!!(G&&G.m&&!G.a.paused&&!G.a.ended),Ee=()=>{Ve()&&!le&&Fe()};function de(r){let A=x[r];if(!A)return;y(),ra(),e.empieza(A);let D=G===fe?te:fe,be=G,P=Ve();clearTimeout(
D.t),le=$=!1,be&&(clearTimeout(be.t),K(be.g,0,P?po:.04),be.t=setTimeout(()=>{be.a.pause(),be.m=null,he()},P?po*1e3+80:60)),G=D,O=r,D.m=A,D.espera=!0,Se();let N=l(A);D.src!==N||D.a.error?(D.src=N,D.a.src=N):D.a.currentTime>
.2&&(D.a.currentTime=0),D.a.loop=Re(),K(D.g,1,P?.5:.05);let me=D.a.play();me&&me.catch(()=>{D===G&&J()}),d(),be||setTimeout(he,1500)}let Re=()=>!!f.repite&&!e.hablaLuego()&&!(G&&G.m&&G.m.e);function Z(){G&&(G.a.loop=Re()),
J()}function he(){if(!F||!G)return;let r=G===fe?te:fe,A=x[O+1];if(!A||!r.a.paused)return;let D=l(A);r.src!==D&&(r.src=D,r.a.src=D)}function Fe(){if(Ve()&&!le){let r=G;clearTimeout(r.t),K(r.g,0,.12),r.t=setTimeout(()=>r.a.
pause(),140);return}if(G&&G.m&&G.m===x[O]&&!G.a.ended&&!G.a.error){y(),e.empieza(G.m),clearTimeout(G.t),le=!1,K(G.g,1,.15);let r=G.a.play();r&&r.catch(()=>{}),J();return}de(Math.max(O,0))}function ae(){if(!Ve()||le)return;
let r=G;le=!0,clearTimeout(r.t),K(r.g,0,Li),r.t=setTimeout(()=>{r.a.pause(),r.m=null,le=!1,x[O+1]&&O++,Se(),d(),e.sinMusica()},Li*1e3+60),J()}function oe(){if(We()){de(O+1);return}G.m=null,x[O+1]?O++:$=!0,Se(),d(),e.sinMusica()}
function we(r){let A=r.m;if(r.m=null,r.src="",Ge="«"+A.t+"» no se pudo tocar.",Ne=Date.now()+6e3,A.id&&pa(),A.e){e.noSono(A);let D=e.hablaLuego()||A.e===2||e.hablando();if(x[O+1]&&O++,Se(),d(),D||f.sola===!1||!x[O]){e.
sinMusica();return}setTimeout(()=>{Ve()||de(O)},900);return}if(d(),e.hablaLuego()){e.sinMusica();return}f.sola!==!1&&setTimeout(()=>{if(Ve())return;let D=v.e==="cerrada"?x.findIndex((be,P)=>P>O&&!be.id):O+1;D>0&&x[D]&&de(
D)},900)}let Ge="",Ne=0;function ce(){if(ra(),la(),Ve()){clearTimeout(G.t),le=!1,K(G.g,0,.2);let r=G;r.t=setTimeout(()=>r.a.pause(),230)}C&&(C=0,V.a.pause(),He())}let Le=!1,H=!1;function Y(r){if(H=r,!F)return;let A=Math.
min(r&&f.baja!==!1?.18:1,C?.3:1,Le?.3:1);A!==h&&(q.gain.setTargetAtTime(A,F.currentTime,A<h?Le?.03:.09:.5),h=A);let D=ie(f.volSep,80)*(r&&f.baja!==!1?.5:1);D!==Qe&&(T.gain.setTargetAtTime(D,F.currentTime,.1),Qe=D)}let Qe=-1,
Q=r=>{Le!==r&&(Le=r,Y(H))};function Te(){if(!Ve()||le)return;let r=G;le=!0,clearTimeout(r.t),K(r.g,0,1.3),r.t=setTimeout(()=>{r.a.pause(),le=!1,J(),e.sinMusica()},1360),J()}function ge(){if(!Ve()||le)return!1;let r=G,A=r.
a,D=performance.now(),be=1500;le=!0,clearTimeout(r.t);let P=wa=>{A.preservesPitch=A.webkitPreservesPitch=A.mozPreservesPitch=wa};P(!1);let N=F.currentTime,me=r.g.gain;me.cancelScheduledValues(N),me.setValueAtTime(me.value,
N),me.setValueAtTime(1,N+be/1e3-.35),me.linearRampToValueAtTime(0,N+be/1e3);let ea=setInterval(()=>{let wa=(performance.now()-D)/be;if(wa<1&&G===r&&le){try{A.playbackRate=Math.max(.07,Math.pow(1-wa,1.25))}catch{}return}clearInterval(
ea);try{A.playbackRate=1}catch{}P(!0),!(wa<1)&&(A.pause(),r.m=null,le=!1,x[O+1]&&O++,Se(),d(),e.sinMusica())},16);return J(),!0}function $e(){let r=x[O];return Ve()&&!le?r:!r||$||r.id&&v.e==="cerrada"?null:(Fe(),r)}let Ze=()=>{
x[O+1]&&de(O+1)},da=0;function ca(r,A){y(),la();let D=$||Ve()&&!le?O+1:Math.max(O,0),be=Object.assign({},r,{e:A});x.splice(D,0,be),de(D),clearTimeout(da),da=setTimeout(()=>{if(G&&G.m===be&&G.a.currentTime<.3){let P=G;P.a.
pause(),we(P)}},7e3)}let la=()=>{for(let r=x.length-1;r>=0;r--)x[r].e&&ta(r)};function Se(){let r=x[O],A=x.filter(D=>D.e&&!(G&&G.m===D));A.length&&(A.forEach(D=>x.splice(x.indexOf(D),1)),O=x.includes(r)?x.indexOf(r):Math.
min(O,x.length-1),x.length||($=!1))}let i=r=>r.forEach(A=>{A&&A.id&&ia(A)}),U=()=>x.filter(r=>r.id&&!r.e).slice(0,80).map(({id:r,t:A,a:D,s:be,art:P})=>({id:r,t:A,a:D,s:be,art:P})),_=()=>{f.fila=U(),k()};function X(r){for(let A=x.
length-1;A>=0;A--)ta(A);r.forEach(A=>x.push(Object.assign({},A))),O=x.length?0:-1,$=!1,_(),he(),d()}function qe(r){x.push(r),O<0?O=0:$&&!Ve()&&(O=x.length-1,$=!1),_(),he(),d()}function Ce(r){for(let A of r){if(A.type&&!/^(audio|video)\//.
test(A.type))continue;let D={f:A,t:u(A.name.replace(/\.[^.]+$/,""))||A.name,a:"De este equipo",s:0},be=new Audio;be.preload="metadata",be.onloadedmetadata=()=>{isFinite(be.duration)&&(D.s=be.duration,d()),be.removeAttribute(
"src")},be.src=l(D),qe(D)}}function ta(r){let A=x[r];if(A){if(G&&G.m===A){let D=G;clearTimeout(D.t),le=!1,K(D.g,0,.3),D.m=null,D.t=setTimeout(()=>{D.a.pause(),Ve()||e.sinMusica()},320)}x.splice(r,1),A.u&&setTimeout(()=>URL.
revokeObjectURL(A.u),800),(r<O||O>=x.length)&&(O=x.length?Math.max(O-1,0):-1),_(),d()}}function ga(r,A){if(A<0||A>=x.length||A===r)return;let D=x[O],[be]=x.splice(r,1);x.splice(A,0,be),O=x.indexOf(D),_(),he(),B()}let ua=r=>ga(
r,r<O?O:O+1),L=r=>r.e===1?"Tu entrada":r.e?"Tu despedida":r.a,n=!1;function M(r,A,D){if(r.button)return;r.preventDefault();let be=r.currentTarget,P=[...a("lista").children],N=P.length>1?Math.abs(P[1].offsetTop-P[0].offsetTop):
A.offsetHeight,me=r.clientY,ea=D;n=!0;try{be.setPointerCapture(r.pointerId)}catch{}A.classList.add("cb-lleva");let wa=$a=>{let Da=$a.clientY-me;A.style.transform=`translateY(${Da}px)`,ea=Math.max(0,Math.min(P.length-1,D+
Math.round(Da/N))),P.forEach((Ya,at)=>{Ya!==A&&(Ya.style.transform=at>D&&at<=ea?`translateY(${-N}px)`:at<D&&at>=ea?`translateY(${N}px)`:"")})},ka=()=>{be.removeEventListener("pointermove",wa),n=!1,ea!==D?ga(D,ea):B()};be.
addEventListener("pointermove",wa),be.addEventListener("pointerup",ka,{once:!0}),be.addEventListener("pointercancel",ka,{once:!0})}function B(){if(n)return;let r=a("lista");r.textContent="",x.forEach((D,be)=>{let P=b("li",
be===O?"on":be<O?"ya":""),N=b("button","cb-mango"),me=b("button","cb-cancion"),ea=b("button","cb-x"),wa=b("span"),ka=be===O?"Ahora":be===O+1?"Sigue":"";N.innerHTML=o.mango,N.setAttribute("aria-label","Mover «"+D.t+"»: a\
rrastra, o usa las flechas"),N.onpointerdown=Da=>M(Da,P,be),N.onkeydown=Da=>{let Ya=Da.key==="ArrowUp"?-1:Da.key==="ArrowDown"?1:0;if(!Ya)return;Da.preventDefault(),ga(be,be+Ya);let at=r.children[Math.max(0,Math.min(x.length-
1,be+Ya))];at&&at.firstChild.focus()};let $a=b("small","",[L(D),D.s?Rt(D.s):""].filter(Boolean).join(" · "));if(ka&&$a.prepend(b("em","",ka)),wa.append(b("b","",D.t),$a),me.append(wa),me.setAttribute("aria-label","Tocar\
 ya «"+D.t+"»"),me.onclick=()=>de(be),ea.innerHTML=o.quitar,ea.setAttribute("aria-label","Quitar «"+D.t+"» de la fila"),ea.onclick=()=>{D.e===2&&e.sigue(),ta(be)},P.append(N,me),!ka&&x.length>2){let Da=b("button","cb\
-luego-b","Que siga");Da.setAttribute("aria-label","Que «"+D.t+"» sea la que sigue"),Da.onclick=()=>ua(be),P.append(Da)}P.append(ea),r.appendChild(P)});let A=x.reduce((D,be)=>D+(be.s||0),0);a("m-cabeza").hidden=!x.length,
I(a("m-total"),xi(x.length)+(A?" · "+zi(A):""))}function ne(){let r=x.filter(D=>D.f&&!D.id),A=a("m-guarda");A.hidden=!r.length||e.alAire(),!A.hidden&&(I(A.firstChild,r.length===1?"«"+r[0].t+"» es solo de este equipo: s\
e va al cerrar la Cabina.":r.length+" canciones son solo de este equipo: se van al cerrar la Cabina."),A.lastChild.onclick=()=>e.almacen().guardar(r.map(D=>D.f),D=>{r.forEach(be=>{let P=D.get(be.f);P&&Object.assign(be,{id:P.
id,t:P.t,a:P.a})}),_(),d()}))}function J(){ne();let r=x[O],A=Ve(),D=x[O+1];if(a("mini").hidden=!r||!(A||e.alAire()),a("plato").hidden=!r,a("m-vacia").hidden=!!r,!r)return;I(a("m-que"),r.t),I(a("m-quien"),Date.now()<Ne?Ge:
A&&G.espera?"Cargando…":le?"Bajando…":L(r)||"De la radio");let be=a("m-foto"),P=r.art||"/static/img/generic_song.jpg";be.dataset.de!==P&&(be.dataset.de=P,be.src=P);let N=a("m-play"),me=A&&!le;N.dataset.va!==String(me)&&
(N.dataset.va=String(me),N.firstChild.innerHTML=me?o.pausa:o.play,I(N.lastChild,me?"Pausa":"Tocar")),a("m-sigue").disabled=!x[O+1],a("m-parar").disabled=!me,a("m-repite").setAttribute("aria-pressed",String(!!f.repite));let ea=e.
despide()?"Al terminar se cierra tu programa":e.hablaLuego()?"Al terminar se abre tu micrófono":f.repite&&!r.e?"Se repite hasta que la pares":D?f.sola===!1||oa()?"Al terminar se detiene. Después: "+D.t:"Sigue: "+D.t:"N\
o hay otra después";I(a("m-luego"),ea);let wa=a("mini-play");wa.dataset.va!==String(me)&&(wa.dataset.va=String(me),wa.innerHTML=me?o.pausa:o.play,wa.setAttribute("aria-label",me?"Pausar la música":"Tocar la música")),
a("mini-otra").disabled=!D,I(a("mini-que"),r.t),ue=ea,ke()}let d=()=>{B(),J()},S=!1,ue="",pe=()=>Ve()&&isFinite(G.a.duration)?Math.max(0,G.a.duration-G.a.currentTime):0;function ke(){let r=x[O];if(r){let A=G&&G.m===r?G.a:
null,D=A&&isFinite(A.duration)&&A.duration?A.duration:r.s||0,be=A?A.currentTime:0,P=a("m-avance");S||(P.value=D?Math.round(be/D*1e3):0,I(a("m-va"),Rt(be)),I(a("m-falta"),"-"+Rt(D-be))),P.disabled=!A,I(a("mini-luego"),(Ve()?
"Quedan "+Rt(D-be):"En pausa")+" · "+ue),a("m-falta").dataset.tono=Ve()&&!f.repite&&D-be<20?"ojo":""}if(C){let A=a("pads").querySelector("[aria-pressed=true]"),D=V.a;A&&D.duration&&(A.querySelector("i").style.transform=
`scaleX(${D.currentTime/D.duration})`,I(A.querySelector("small"),"Quedan "+Math.ceil(D.duration-D.currentTime)+" s"))}}setInterval(ke,250);let Pe=new Map,Je=()=>(f.sep||[]).slice(0,fn);function He(){let r=a("pads"),A=Je();
r.textContent="",A.forEach((D,be)=>{let P=b("button","cb-pad");P.dataset.k=D.k||"",P.setAttribute("aria-pressed",String(C===D.id)),P.append(b("i"),b("b","",D.t),b("small","",[D.a,D.s?Math.round(D.s)+" s":""].filter(Boolean).
join(" · "))),be<9&&!m&&P.append(b("kbd","",String(be+1))),P.onclick=()=>ze(D),r.appendChild(P)}),a("s-volumen").hidden=!A.length,I(a("s-nota"),A.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararl\
o.":v.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":v.e==="lista"?"Elige los que quieras tener a mano.":v.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez\
.":"Trayendo los separadores de la radio…")}function ze(r){if(y(),clearTimeout(V.t),C===r.id){C=0,K(V.g,0,.25),V.t=setTimeout(()=>V.a.pause(),270),He();return}e.anota("separador",{t:r.t}),C=r.id,V.g.gain.cancelScheduledValues(
0),V.g.gain.value=1,V.src=Pe.get(r.id)||l(r),V.a.src=V.src;let A=V.a.play();A&&A.catch(()=>{}),He(),setTimeout(s,400)}let De=!1,je=new Set;async function ia(r){if(!(Pe.has(r.id)||je.has(r.id))){je.add(r.id);try{let A=await fetch(
p+"file/"+r.id+"/play");A.ok&&Pe.set(r.id,URL.createObjectURL(await A.blob()))}catch{}je.delete(r.id)}}async function s(){if(!(De||v.e!=="lista")){De=!0;for(let r of Je())await ia(r);De=!1}}let v={e:"nada",todas:[],grupos:[],
p:null},R=async r=>{let A=await fetch(p+r,{headers:{Accept:"application/json"}});if(A.status===401||A.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!A.ok)throw new Error(String(A.status));return A.
json()},ee=r=>{let A=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(r||"");if(!A)return{t:u(r)||"Separador",a:"",k:""};let D=mo(A[2]);return{t:Di(A[3]),a:Di(A[1]),k:/fuego/.test(D)?"fuego":/adorac/.test(D)?"adoracion":/alabanza/.
test(D)?"alabanza":""}};function ve(){return v.e==="cargando"||v.e==="lista"?v.p:(v.e="cargando",Me(),v.p=Promise.all([R("files"),R("playlists").catch(()=>[])]).then(([r,A])=>{let D=new Set(A.filter(N=>N.is_enabled&&N.description!==
Ot).map(N=>N.id)),be=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});v.todas=(Array.isArray(r)?r:r.rows||[]).map(N=>{let me=[...new Set((N.playlists||[]).filter(Ya=>!D.size||D.has(Ya.id)).map(Ya=>Ps(Ya.name)).concat(
/^10_programas\//i.test(N.path||"")?["Mis grabaciones"]:[]))],ea=/^10_programas\//i.test(N.path||""),wa=ea&&(fo(N.title)||N.title),ka=me.includes("Separadores")?ee(N.title):null,$a=wa||(ka?ka.t:u(N.title))||String(N.path||
"").split("/").pop().replace(/\.[^.]+$/,""),Da=wa?fo(N.title)?"En vivo":N.artist||"Tuyo":ka?ka.a:u(N.artist)||"";return{id:N.id,t:$a,a:Da,s:N.length||0,art:N.art?String(N.art).replace(/^https?:\/\/[^/]+/,""):"",g:me,k:ka?
ka.k:"",n:ka?N.artist||"":$a,q:mo([$a,Da,N.title,N.artist,N.album].concat(me).join(" "))}}).sort((N,me)=>be.compare(N.n,me.n));let P=new Map;v.todas.forEach(N=>N.g.forEach(me=>P.set(me,(P.get(me)||0)+1))),v.grupos=bo.map(
N=>N[1]).filter(N=>P.has(N)).concat([...P.keys()].filter(N=>!bo.some(me=>me[1]===N))).map(N=>[N,P.get(N)]),v.e="lista",f.sep||(f.sep=v.todas.filter(N=>N.g.includes("Separadores")).slice(0,8).map(ja),k())}).catch(r=>{v.e=
r.cerrada?"cerrada":"error"}).then(()=>{Me(),He()}))}let Ie=r=>qe({id:r.id,t:r.t,a:r.a,s:r.s}),se=r=>Je().some(A=>A.id===r),Oe=()=>Je().length<fn,Ue=r=>{f.sep=Je().filter(A=>A.id!==r),k(),He()};function ma(r){return!f.sep&&
v.e!=="error"&&v.e!=="cerrada"?(Promise.resolve(ve()).then(()=>{f.sep=f.sep||[],ma(r)}),!0):se(r.id)?!0:Oe()?(f.sep=Je().concat([ja(r)]),k(),He(),s(),!0):!1}let aa=()=>{v.e==="lista"&&(v.e="nada",ve())};function sa(r,A){
[...x,...Je()].forEach(D=>{D.id===r&&(D.t=A)}),_(),d(),He(),aa(),e.renombrada(r,A)}function Be(r){let A=[].concat(r);f.sep=Je().filter(D=>!A.includes(D.id)),k(),He();for(let D=x.length-1;D>=0;D--)A.includes(x[D].id)&&ta(
D);aa(),e.olvidadas(A)}function pa(){R("playlists").catch(r=>{if(!r.cerrada)return;let A=v.e==="cerrada";v.e="cerrada",He(),e.alAire()?A||e.cerrada():et("fila")})}let Ca=()=>{(v.e==="cerrada"||v.e==="error")&&(v.e="nada",
ve())};document.addEventListener("visibilitychange",()=>{!document.hidden&&v.e==="cerrada"&&Ca()});let ja=({id:r,t:A,a:D,s:be,k:P})=>({id:r,t:A,a:D,s:be,k:P}),Xa=()=>{try{return document.activeElement.matches("button:foc\
us-visible, a:focus-visible")}catch{return!1}},za="fila",Va="",Ea="",La=80,ba=null,_a=null;function rt(r,A,D){_a={titulo:r,id:A,fn:D},et("una")}function et(r){za=r,Va=r==="fila"?"":"Separadores",Ea="",La=80,a("busca").value=
"",a("bib").hidden&&(ba=Xa()?document.activeElement:null,e.atras.abrir(Fa)),a("bib-alm").hidden=r==="sep",I(a("bib-t"),r==="sep"?"Elige tus separadores":r==="una"?_a.titulo:"Canciones de la radio"),a("bib-borra").hidden=
r==="una",I(a("bib-listo"),r==="una"?"Dejarla como está":"Listo"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0,Ca(),ve(),Me(),a(m?"bib-x":"busca").focus({preventScroll:!0})}function Fa(){a("bib").hidden||(ra(),
a("bib").hidden=!0,e.tapar(!1),e.atras.cerrar(Fa),ba?ba.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur())}let c=r=>za==="una"?r.id===_a.id:za==="sep"?Je().some(A=>A.id===r.id):x.some(A=>A.id===
r.id);function j(r,A){let D=c(A);r.classList.toggle("on",D);let be=r.querySelector(".cb-signo");be.innerHTML=D?o.bien:o.mas,r.querySelector(".cb-cancion").setAttribute("aria-label",(za==="una"?D?"Dejar ":"Elegir ":za==="\
sep"?D?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+A.t+"»")}function W(r){let A=b("li"),D=b("button","cb-redondo cb-oir"),be=b("button","cb-cancion"),P=b("span");return A.dataset.id=r.id,D.innerHTML=Xe(r.id)?o.pausa:o.
play,D.setAttribute("aria-label","Oír antes «"+r.t+"», solo tú"),D.onclick=()=>Ye(r),P.append(b("b","",r.t),b("small","",[r.a,Rt(r.s)].filter(Boolean).join(" · "))),be.append(P,b("i","cb-signo")),be.onclick=()=>{if(za===
"una"){let N=_a.fn;Fa(),N({id:r.id,t:r.t,a:r.a,s:r.s,art:r.art});return}if(za==="fila")qe({id:r.id,t:r.t,a:r.a,s:r.s,art:r.art});else if(c(r))f.sep=Je().filter(N=>N.id!==r.id),k(),He();else if(Je().length>=fn){I(a("bib-c\
uenta"),`Caben ${fn}: quita uno para poner otro.`);return}else f.sep=Je().concat([ja(r)]),k(),He(),s();j(A,r),re()},A.append(D,be),j(A,r),A}function re(){let r=x.length,A=x.reduce((D,be)=>D+(be.s||0),0);I(a("bib-cuenta"),
v.e!=="lista"?"":za==="una"?"Toca la que quieras. Con ▶ la oyes antes, solo tú.":za==="sep"?Je().length+" de "+fn+" a mano":r?"En tu fila: "+xi(r)+" · "+zi(A):"Toca una canción para agregarla")}function Me(){if(a("b\
ib").hidden)return;let r=a("canciones"),A=a("bib-dice"),D=a("grupos"),be=v.e==="lista";if(r.textContent="",A.textContent="",D.textContent="",a("busca").disabled=!be,re(),!be){let me=b("p","",v.e==="cerrada"?"Para usar la\
s canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":v.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Tr\
ayendo las canciones de la radio…");if(A.appendChild(me),v.e==="cerrada"){let ea=b("a","cb-fuerte","Entrar al panel");ea.href="/login",ea.target="_blank",ea.rel="noopener",A.appendChild(ea)}if(v.e!=="cargando"){let ea=b(
"button","cb-suave",v.e==="cerrada"?"Ya entré":"Intentar otra vez");ea.onclick=()=>{Ca()},A.appendChild(ea)}return}za==="una"&&Va==="Separadores"&&!v.grupos.some(me=>me[0]===Va)&&(Va=""),[["",v.todas.length]].concat(v.grupos).
forEach(([me,ea])=>{let wa=b("button","",(me||"Todas")+" "+ea);wa.setAttribute("aria-pressed",String(me===Va)),wa.onclick=()=>{Va=me,La=80,Me(),r.scrollTop=0},D.appendChild(wa)});let P=mo(Ea).split(/\s+/).filter(Boolean),
N=v.todas.filter(me=>(!Va||me.g.includes(Va))&&P.every(ea=>me.q.includes(ea)));N.length||A.appendChild(b("p","",Ea?`No encuentro «${Ea}»${Va?" en "+Va:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),N.slice(
0,La).forEach(me=>r.appendChild(W(me))),r.dataset.hay=String(N.length>La)}a("canciones").addEventListener("scroll",r=>{let A=r.currentTarget;if(A.dataset.hay==="true"&&A.scrollTop+A.clientHeight>A.scrollHeight-500){let D=A.
scrollTop;La+=80,Me(),A.scrollTop=D}},{passive:!0});function xe(){a("canciones").querySelectorAll("li").forEach(r=>{let A=Xe(r.dataset.id);r.firstChild.innerHTML=A?o.pausa:o.play,r.firstChild.classList.toggle("on",A)})}let Xe=r=>e.
oir().es("c"+r)&&e.oir().suena();function Ye(r){let A=e.oir();if(Xe(r.id)){A.parar();return}A.tocar({k:"c"+r.id,t:r.t,a:r.a,foto:r.art,u:l(r),s:r.s}),I(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, sil\
encia antes tu micrófono.":"Oyes «"+r.t+"». Esto no sale al aire.")}function ra(){let r=e.oir(),A=r.va();A&&A.k[0]==="c"&&r.parar()}function ya(){if(a("bib").hidden)return;let r=e.oir().va();xe(),(!r||r.k[0]!=="c")&&re()}
a("m-vol").value=f.volMus==null?60:f.volMus,a("s-vol").value=f.volSep==null?80:f.volSep,a("m-baja").checked=f.baja!==!1,a("m-sola").checked=f.sola!==!1,a("m-play").onclick=Fe,a("m-sigue").onclick=()=>de(O+1),a("m-parar").
onclick=ae,a("m-repite").onclick=()=>{f.repite=!f.repite,k(),Z()},a("mini-play").onclick=Fe,a("mini-otra").onclick=()=>de(O+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=r=>{f.volMus=Number(r.target.value),
k(),F&&E.gain.setTargetAtTime(f.volMus/100,F.currentTime,.03)},a("s-vol").oninput=r=>{f.volSep=Number(r.target.value),k()},a("m-baja").onchange=r=>{f.baja=r.target.checked,k()},a("m-sola").onchange=r=>{f.sola=r.target.checked,
k(),J()},a("m-avance").oninput=r=>{let A=G&&G.a;if(!A||!isFinite(A.duration))return;S=!0;let D=Number(r.target.value)/1e3*A.duration;I(a("m-va"),Rt(D)),I(a("m-falta"),"-"+Rt(A.duration-D))},a("m-avance").onchange=r=>{let A=G&&
G.a;S=!1,A&&isFinite(A.duration)&&(A.currentTime=Math.min(Number(r.target.value)/1e3*A.duration,A.duration-1))},a("m-vaciar").onclick=()=>{let r=Ve()?G.m:null;for(let A=x.length-1;A>=0;A--)x[A]!==r&&ta(A);r||(O=-1,d())},
a("m-radio").onclick=()=>et("fila"),a("s-elige").onclick=()=>et("sep"),a("archivos").onchange=r=>{Ce(r.target.files),r.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=Fa,a("bib-sube").onclick=()=>{Fa(),e.almacen().
subir()},a("bib-borra").onclick=()=>{Fa(),e.almacen().ver(!0)},a("bib").addEventListener("click",r=>{r.target.id==="cb-bib"&&Fa()});let qa=0;a("busca").oninput=r=>{clearTimeout(qa);let A=r.target.value.trim();qa=setTimeout(
()=>{Ea=A,La=80,Me(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=r=>{r.key==="Enter"&&r.target.blur()},a("m-foto").onerror=r=>{let A=r.target;A.src.indexOf("generic_song")<0&&(A.src="/static/img/generic_song.j\
pg")};function na(r){if(!a("bib").hidden)return r.key==="Escape"?(Fa(),!0):!1;if(r.repeat&&/^[ 1-9]$/.test(r.key))return r.key===" "&&Xa()?!1:(r.preventDefault(),!0);if(r.key===" "&&x.length&&!Xa())return r.preventDefault(),
document.activeElement&&document.activeElement.blur(),Fe(),!0;let A=/^[1-9]$/.test(r.key)?Je()[Number(r.key)-1]:null;return A?(ze(A),!0):!1}return d(),He(),setTimeout(ve,700),{conectar:ye,nivelar:Y,agachar:Q,hacerSitio:Te,
frenar:ge,seguirla:$e,otra:Ze,alternar:Fe,pausar:Ee,oido:ya,callar:ce,alDia:Z,queda:pe,precargar:s,tecla:na,cerrar:Fa,abierta:()=>!a("bib").hidden,meter:Ie,cortina:ca,sinCortinas:la,traer:i,elegir:rt,ponerFila:X,fila:U,solas:()=>x.
filter(r=>!r.id).length,ponerSep:ma,quitarSep:Ue,tieneSep:se,hayHueco:Oe,refrescar:aa,renombrar:sa,olvidar:Be,cancion:()=>Ve()&&!le?G.m:null,separador:()=>C,_:()=>({lista:x.map(r=>r.t),e:x.map(r=>r.e||0),i:O,suena:Ve(),bib:v.
e,todas:v.todas.length,va:G?G.a.currentTime:0,nivel:h,guardados:Pe.size,plato:G===fe?"A":G===te?"B":""})}}var Vi="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",pn=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Bi=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Ii={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},_s=[["platillo","Platillo","",{}]],Ui=([e,a,o,w],f)=>Object.assign({id:e,
n:a,d:o,g:f},f==="fondos"?{fondo:!0}:{},w),zn=Object.keys(Ii).flatMap(e=>Ii[e].map(a=>Ui(a,e))).concat(_s.map(e=>Ui(e,"")));var yo='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Os='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',go=12,Rs=30*1048576,Hi=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${yo}Favoritos</button>${pn.map(([a,o,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${o}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${yo}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Os}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function $i(e){let{$:a,O:o,recordar:w,motor:f,movil:k}=e,
y=window.AF_SONIDOS||Vi,u=null,m,p,l,b,I,F=!1,E="",q=!1,T=[],fe=null,te=0,V=new Map,G=new Map,le=new Set,$=new Map,h=new Set,C=()=>o.favs||Bi,x=new Map(zn.map(L=>[L.id,L])),O=L=>x.get(L)||T.find(n=>n.id===L),ie=(L,n,M)=>{
let B=u.currentTime,ne=L.gain,J=ne.value;ne.cancelScheduledValues(B),ne.setValueAtTime(J,B),ne.linearRampToValueAtTime(n,B+M)},K=L=>Math.pow(L/80,1.5),ye=()=>K(o.volSon==null?80:o.volSon),We=()=>.55*K(o.volFon==null?80:o.
volFon);function oa(L,n){u=L.ctx,m=L.G,I=n,p=m(ye()),l=m(We()),b=m(1),p.connect(I),l.connect(b),b.connect(I);let M=m(1);return p.connect(M),b.connect(M),M}let Ve=L=>new Promise((n,M)=>{let B=u.decodeAudioData(L,n,M);B&&B.
then&&B.then(n,M)});async function Ee(L){if(L.mio)return L.blob.arrayBuffer();let n=y+(L.archivo||L.id)+".mp3",M=null;try{M=await caches.open("af-sonidos");let ne=await M.match(n);if(ne)return ne.arrayBuffer()}catch{}let B=await fetch(
n,{credentials:"omit"});if(!B.ok)throw new Error(String(B.status));return M&&M.put(n,B.clone()).catch(()=>{}),B.arrayBuffer()}function de(L){if(V.has(L)){let B=V.get(L);return V.delete(L),V.set(L,B),Promise.resolve(B)}if(G.
has(L))return G.get(L);let n=O(L),M=Ee(n).then(Ve).then(B=>{G.delete(L),h.delete(L),V.set(L,B);let ne=k?26:70;if(n.fondo)for(let J of V.keys())J!==L&&O(J)&&O(J).fondo&&!$.has(J)&&V.delete(J);for(let J of V.keys()){if(V.size<=
ne)break;!$.has(J)&&!C().includes(J)&&V.delete(J)}return B},B=>{throw G.delete(L),B});return G.set(L,M),M}let Re=0;function Z(){if(!u||Re)return;let L=C().concat(Q().map(n=>n.id),k?[]:zn.map(n=>n.id)).find(n=>{let M=O(n);
return M&&!M.fondo&&!V.has(n)&&!h.has(n)});L&&(Re=1,de(L).catch(()=>{h.add(L)}).then(()=>{Re=0,setTimeout(Z,30)}))}async function he(L){let n=O(L);if(n){if(f(),$.has(L)){n.remate&&!$.get(L).cae?we(L):oe(L);return}if(le.delete(
L)){Se(L);return}if(n.frena&&e.frenar&&!F&&e.frenar()){i(L,1.5);return}if(!V.has(L)){le.add(L),h.delete(L),Se(L);let M=Date.now();try{await de(L)}catch{let ne=le.delete(L);h.add(L),Se(L),ne&&la("«"+n.n+"» no se pudo baj\
ar. Revisa tu internet y tócalo otra vez.","mal");return}if(!le.delete(L))return;if(Date.now()-M>(n.fondo?9e3:2500)){Se(L),la("«"+n.n+"» ya está listo. Tócalo otra vez.");return}}Fe(n,V.get(L)),n.remate&&de(n.remate).
catch(()=>{})}}function Fe(L,n){!F&&!L.fondo&&e.anota("sonido",{t:L.n,g:L.mio?"Los míos":(pn.find(J=>J[0]===L.g)||[])[1]});let M=u.createBufferSource(),B=m(L.fondo?0:L.gana||1),ne={n:M,g:B,s:L,t:0};if(M.buffer=n,M.connect(
B),B.connect(L.fondo?l:p),L.vuelta||L.fondo){let[J,d]=L.vuelta||[0,n.duration];M.loop=!0,M.loopStart=J,M.loopEnd=d}if(L.fondo){for(let[J,d]of $)d.s.fondo&&oe(J,1.4);F||(e.calla(),o.ultFon=L.id,w()),ie(B,L.gana||1,.9),M.start(
0,L.vuelta?L.vuelta[0]:0)}else M.start(),M.loop||(ne.t=setTimeout(()=>ae(L.id,ne),n.duration*1e3),ne.cola=setTimeout(()=>{ne.cae=!0,Ne()},Math.max(150,(n.duration-Math.min(1.2,n.duration*.3))*1e3)));$.set(L.id,ne),ne.desde=
Date.now(),ne.dura=M.loop?0:n.duration,Ne(),Se(L.id),e.pintar()}let ae=(L,n)=>{if($.get(L)===n){$.delete(L);try{n.g.disconnect()}catch{}Ne(),Se(L),e.pintar()}};function oe(L,n){let M=$.get(L);if(!M)return;clearTimeout(M.
t),clearTimeout(M.cola);let B=n||(M.s.fondo?1.6:.16);ie(M.g,0,B),$.delete(L),setTimeout(()=>{try{M.n.stop(),M.g.disconnect()}catch{}},B*1e3+60),Ne(),Se(L),e.pintar()}function we(L){let n=O(L).remate;oe(L,.12),de(n).then(
M=>Fe(Object.assign({},O(n),{id:L}),M)).catch(()=>{})}let Ge=L=>{le.clear();for(let n of[...$.keys()])oe(n,L);$e()},Ne=()=>e.agachar(!F&&[...$.values()].some(L=>!L.s.fondo&&!L.cae));function ce(L){if(!u)return;let n=(L?.42:
1)*([...$.values()].some(M=>!M.s.fondo&&!M.cae)?.5:1);n!==fe&&(b.gain.setTargetAtTime(n,u.currentTime,fe==null||n<fe?.12:.6),fe=n)}let Le=()=>{for(let L of $.values())if(L.s.fondo)return L.s;return null},H=()=>O(o.ultFon)&&
O(o.ultFon).fondo?o.ultFon:"fondo-oracion";async function Y(){if(!Le()){let L=H(),n=await de(L);Le()||Fe(O(L),n)}return Le()}let Qe=L=>{let n=Le();n&&oe(n.id,L||1.6)};function Q(){return E==="favoritos"?C().map(O).filter(
Boolean):E==="mios"?T:zn.filter(L=>L.g===E)}let Te=L=>L.mio?"mio":(pn.find(n=>n[0]===L.g)||[])[2],ge=L=>le.has(L.id)?"Cargando…":h.has(L.id)?"No se pudo bajar":$.has(L.id)&&L.remate&&!$.get(L.id).cae?"Toca: platillo":$.
has(L.id)&&L.fondo?"Sonando":L.d||"";function $e(){let L=a("sonidos"),n=Q(),M=C();L.textContent="",L.dataset.elige=String(q),n.forEach((ne,J)=>{let d=document.createElement("button"),S=(pe,ke)=>{let Pe=document.createElement(
pe);return ke&&(Pe.textContent=ke),d.append(Pe),Pe};d.type="button",d.className="cb-pad",d.dataset.sonido=ne.id,d.dataset.k=Te(ne),ne.fondo&&(d.dataset.fondo=""),S("i"),S("b",ne.n),S("small");let ue=S("em");if(ue.innerHTML=
yo,ue.hidden=!M.includes(ne.id)||E==="favoritos",E==="favoritos"&&!k&&J<9&&!q&&S("kbd","⇧"+(J+1)),d.onclick=()=>q?_(ne.id):he(ne.id),L.append(d),q&&ne.mio){let pe=document.createElement("div");pe.className="cb-mio",pe.
innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[ke,Pe]=pe.
querySelectorAll("input");ke.value=ne.n,Pe.checked=!!ne.fondo,ke.onchange=()=>{ne.n=ke.value.trim()||ne.n,qe(ne)},Pe.onchange=()=>{oe(ne.id),ne.fondo=Pe.checked,qe(ne)},pe.lastChild.onclick=()=>Ce(ne),L.append(pe)}Se(ne.
id)});let B=E==="mios"&&!T.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":E==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una \
canción, el fondo se va.":q?"Toca los que quieras tener a mano. Hasta "+go+".":E==="favoritos"&&!n.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(da),ca(B),a("son-elige").setAttribute("ari\
a-pressed",String(q)),a("son-elige").lastChild.textContent=q?"Listo":E==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(ne=>ne.setAttribute("aria-pressed",String(ne.dataset.
grupo===E)))}let Ze="",da=0,ca=L=>{Ze=L;let n=a("son-nota");n.dataset.tono="",n.textContent=L,n.hidden=!L},la=(L,n)=>{let M=a("son-nota");M.hidden=!1,M.dataset.tono=n||"",M.textContent=L,clearTimeout(da),da=setTimeout(()=>ca(
Ze),6e3)};function Se(L){let n=a("sonidos").querySelector('[data-sonido="'+L+'"]'),M=O(L);if(!n||!M)return;let B=$.get(L),ne=n.firstChild;if(n.setAttribute("aria-pressed",String(!!B)),n.toggleAttribute("data-espera",le.has(
L)),n.toggleAttribute("data-sigue",!!B&&!B.dura),n.querySelector("small").textContent=ge(M),ne.style.transition="none",ne.style.transform="",B&&B.dura){let J=(Date.now()-B.desde)/1e3;ne.style.transform=`scaleX(${Math.min(
1,J/B.dura)})`,ne.offsetWidth,ne.style.transition="transform "+Math.max(0,B.dura-J)+"s linear",ne.style.transform="scaleX(1)"}}let i=(L,n)=>{let M=a("sonidos").querySelector('[data-sonido="'+L+'"]');M&&(M.setAttribute("a\
ria-pressed","true"),setTimeout(()=>Se(L),n*1e3))},U=L=>{E=L,o.grupoSon=L,w(),$e(),Z()};function _(L){let n=C().slice(),M=n.indexOf(L);if(M>=0)n.splice(M,1);else if(n.length>=go){la("Ya tienes "+go+". Quita uno para pone\
r otro.","ojo");return}else n.push(L);o.favs=n,w();let B=a("sonidos").scrollTop;$e(),a("sonidos").scrollTop=B}let X=(L,n)=>new Promise((M,B)=>{let ne=indexedDB.open("af-cabina",1);ne.onupgradeneeded=()=>ne.result.createObjectStore(
"sonidos",{keyPath:"id"}),ne.onerror=()=>B(ne.error),ne.onsuccess=()=>{let J=ne.result,d=J.transaction("sonidos",L),S=n(d.objectStore("sonidos"));d.oncomplete=()=>{J.close(),M(S&&S.result)},d.onabort=d.onerror=()=>{J.close(),
B(d.error)}}}),qe=({id:L,n,d:M,fondo:B,gana:ne,blob:J,cuando:d})=>X("readwrite",S=>S.put({id:L,n,d:M,fondo:B,gana:ne,blob:J,cuando:d,mio:!0})).catch(()=>la("No se pudo guardar en este equipo.","mal"));async function Ce(L){
oe(L.id),T=T.filter(n=>n!==L),V.delete(L.id),o.favs&&(o.favs=o.favs.filter(n=>n!==L.id),w()),$e(),await X("readwrite",n=>n.delete(L.id)).catch(()=>{})}function ta(L){let n=L.getChannelData(0),M=L.numberOfChannels>1?L.getChannelData(
1):n,B=Math.round(L.sampleRate*.4),ne=0,J=0;for(let d=0;d<n.length;d+=B>>1){let S=0,ue=Math.min(n.length,d+B);for(let pe=d;pe<ue;pe++){let ke=n[pe],Pe=M[pe];S+=ke*ke+Pe*Pe;let Je=Math.max(Math.abs(ke),Math.abs(Pe));Je>J&&
(J=Je)}ne=Math.max(ne,S/(2*B))}return Math.min(6,.26/(Math.sqrt(ne)+1e-6),1.3/(J+1e-6))}async function ga(L){f();let n=0,M=null;for(let B of L){if(B.size>Rs){la("«"+B.name+"» pesa demasiado: hasta 30 MB.","mal");continue}
la("Preparando «"+B.name+"»…");try{let ne=await Ve(await B.arrayBuffer()),J="mio-"+Date.now().toString(36)+n,d=(B.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);
M={id:J,n:d.charAt(0).toUpperCase()+d.slice(1),d:ne.duration<60?Math.max(1,Math.round(ne.duration))+" s":Math.round(ne.duration/60)+" min",fondo:ne.duration>45,gana:ta(ne),blob:B,cuando:Date.now(),mio:!0},await qe(M),T.push(
M),V.set(J,ne),n++}catch{la("«"+B.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}n&&(E="mios",o.grupoSon=E,w(),$e(),ua(),la(n===1?"«"+M.n+"» quedó en «Míos».":n+" sonidos quedaron en «M\
íos»."))}X("readonly",L=>L.getAll()).then(L=>{T=(L||[]).sort((n,M)=>n.cuando-M.cuando),$e()}).catch(()=>{});function ua(){let L=a("son-g"),n=L.querySelector("[aria-pressed=true]");n&&L.scrollTo({left:n.offsetLeft-L.offsetLeft-
(L.clientWidth-n.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(L=>{L.onclick=()=>{U(L.dataset.grupo),ua()}}),a("son-elige").onclick=()=>{q=!q,$e()},a("son-mas").querySelector(
"input").onchange=L=>{let n=[...L.target.files];L.target.value="",n.length&&ga(n)},a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=L=>{o.volSon=Number(L.target.value),w(),u&&p.gain.setTargetAtTime(ye(),u.currentTime,
.03)},a("e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=L=>{o.volFon=Number(L.target.value),w(),u&&l.gain.setTargetAtTime(We(),u.currentTime,.03)},E=["favoritos",...pn.map(L=>L[0])].includes(o.grupoSon)?o.grupoSon:
"favoritos",$e(),{conectar:oa,preparar:Z,tocar:he,parar:oe,pararTodo:Ge,pararFondo:Qe,nivelar:ce,fondo:Le,acompana:Y,alistarFondo:()=>de(H()).catch(()=>{}),suenan:()=>F?0:$.size,largo:()=>[...$.values()].some(L=>!L.dura||
L.dura>2.5),probar:L=>{F=L,Ge(.05)},favorito:L=>{let n=C()[L];n&&he(n)},_:()=>({vivos:[...$.keys()],hechos:V.size,pide:[...le],fallo:[...h],grupo:E,favs:C(),mios:T.map(L=>({id:L.id,n:L.n,gana:L.gana,fondo:L.fondo})),fondo:(Le()||
{}).id||"",volumen:p?p.gain.value:0,baja:b?b.gain.value:1})}}var Gi=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],Ns=["Suave","Normal","Fuerte"],Qi=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Hi(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Gi.map(([a,o,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${o}</b><small>${w}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${Ns.map((a,o)=>`<button type="button" data-fuerza="${o}" aria-pressed="false">${a}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Is=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,wo=new WeakMap;async function Fi(e){if(!wo.has(e)){let a=URL.createObjectURL(new Blob([Is],{type:"text/javas\
cript"}));wo.set(e,e.audioWorklet.addModule(a).finally(()=>URL.revokeObjectURL(a)))}return await wo.get(e),new AudioWorkletNode(e,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Us(e,a){let o=Math.
round(a*e.sampleRate),w=e.createBuffer(2,o,e.sampleRate);for(let f=0;f<2;f++){let k=w.getChannelData(f),y=0;for(let u=0;u<o;u++){let m=u/o,p=.5*Math.pow(1-m,1.5)+.05;y+=(Math.random()*2-1-y)*p,k[u]=y/Math.sqrt(p)*Math.pow(
10,-3*m)*Math.min(1,u/500)}}return w}function Vs(e){let a=e.sampleRate*3,o=e.createBuffer(1,a,e.sampleRate),w=o.getChannelData(0);for(let f=0;f<a;f++)w[f]=(Math.random()*2-1)*.1;for(let f=0;f<46;f++){let k=Math.floor(Math.
random()*(a-300)),y=Math.pow(Math.random(),3)*1.6+.25;for(let u=0;u<120;u++)w[k+u]+=(Math.random()*2-1)*y*Math.exp(-u/16)}return o}var Bs=e=>{let a=new Float32Array(1025);for(let o=0;o<1025;o++)a[o]=Math.tanh(e*(o/512-1))/
Math.tanh(e);return a};function Hs(e,a,o,w){let f=E=>{let q=e.createGain();return q.gain.value=E,q},k=f(1),y=f(1),u=[],m=(E,q,T,fe)=>{let te=e.createBiquadFilter();return te.type=E,te.frequency.value=q,T!=null&&(te.Q.value=
T),fe!=null&&(te.gain.value=fe),te},p=(...E)=>{E.reduce((q,T)=>(q.connect(T),T))},l=(E,q)=>{let T=e.createDynamicsCompressor();return T.threshold.value=E,T.knee.value=10,T.ratio.value=q,T.attack.value=.004,T.release.value=
.16,T},b=E=>{let q=e.createWaveShaper();return q.curve=Bs(E),q.oversample="2x",q},I=!1,F=.06;if(a==="locutor")p(k,m("lowshelf",160,null,[3,5,7][o]),m("peaking",390,1,[-2,-3,-4][o]),m("peaking",3300,.9,[2.5,4,5.5][o]),m("\
highshelf",9500,null,[1,2,3][o]),l(-30,4),f([.8,.72,.64][o]),y);else if(a==="templo"){I=!0,F=3.2;let E=e.createDelay(.1),q=e.createConvolver();E.delayTime.value=.022,q.buffer=Us(e,3),p(k,E,m("highpass",220),m("lowpass",5200),
q,f([.45,.85,1.5][o]),y)}else if(a==="eco"){I=!0,F=4;let E=e.createDelay(1),q=f([.3,.42,.55][o]),T=m("lowpass",3200),fe=m("highpass",240);E.delayTime.value=.33,p(k,T,fe,E,f([.34,.5,.68][o]),y),E.connect(q),q.connect(T)}else if(a===
"telefono")p(k,m("highpass",430),m("highpass",430),m("lowpass",3e3),m("lowpass",3e3),m("peaking",1700,1,5),l(-26,6),f([1.4,2.2,3.4][o]),b([1.2,2,3.2][o]),f([.66,.39,.26][o]),y);else if(a==="antigua"){let E=e.createDelay(
.05),q=e.createOscillator(),T=f(5e-4),fe=e.createBufferSource(),te=f([.1,.17,.28][o]),V=m("highpass",520);E.delayTime.value=.008,q.frequency.value=.9,q.connect(T),T.connect(E.delayTime),q.start(),fe.buffer=Vs(e),fe.loop=
!0,fe.start(),p(k,l(-28,5),f([1.8,2.8,4.4][o]),b([1.6,2.6,4][o]),E,V,m("highpass",520),m("lowpass",2500),m("lowpass",2500),m("peaking",1150,1.1,4),f([.56,.4,.31][o]),y),fe.connect(te),te.connect(V),u.push(q,fe)}else a===
"profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],p(k,w,m("lowshelf",170,null,3),m("peaking",2600,.8,3),f(.8),y),F=.08);return{e:k,s:y,seco:I,cola:F,quitar:()=>{u.forEach(E=>{try{E.stop()}catch{}});try{y.disconnect(),
a==="profunda"&&w.disconnect()}catch{}}}}function Wi({anota:e,$:a,O:o,recordar:w,motor:f,pintar:k,yo:y,movil:u,mesa:m}){let p=null,l,b,I,F,E,q=!1,T=0,fe=!1,te={id:o.voz==="locutor"?"locutor":"natural",rama:null,grave:null},
V={id:"natural",rama:null,grave:null},G=()=>q?V:te,le=$i({$:a,O:o,recordar:w,motor:f,movil:u,pintar:k,agachar:Z=>m().agachar(Z),frenar:()=>m().frenar(),calla:()=>m().hacerSitio(),anota:e}),$=(Z,he)=>a("p-voz").querySelectorAll(
Z).forEach(he),h=Z=>{let he=(o.fuerza||{})[Z];return he==null?1:he},C=(Z,he,Fe)=>{let ae=p.currentTime,oe=Z.gain,we=oe.value;oe.cancelScheduledValues(ae),oe.setValueAtTime(we,ae),oe.linearRampToValueAtTime(he,ae+Fe)};function x(Z){
p=Z.ctx,l=Z.G,b=l(1),te.seco=l(1),te.sale=l(1),I=l(1),F=l(1),E=l(1),V.seco=l(1),V.sale=l(0),b.connect(te.seco),te.seco.connect(te.sale),te.sale.connect(F),F.connect(E),V.seco.connect(V.sale),V.sale.connect(E),I.connect(Z.
maestro);let he=le.conectar(Z,I);return p.audioWorklet?Fi(p).then(Fe=>{te.grave=Fe,te.id==="profunda"&&ie(te)}).catch(O):O(),te.id!=="natural"&&ie(te),{entra:b,sale:te.sale,oreja:E,sonidos:he}}let O=()=>{fe=!0,$("[data-v\
oz=profunda]",Z=>{Z.hidden=!0}),G().id==="profunda"&&K("natural")};function ie(Z){if(!p)return;let he=Z.rama;if(Z.rama=null,he)try{C(he.e,0,.03),he.seco||C(he.s,0,.03),setTimeout(()=>{(!Z.rama||Z.rama.id!=="profunda"||he.
id!=="profunda")&&he.quitar();try{b.disconnect(he.e)}catch{}},he.cola*1e3+60)}catch{}if(Z.id!=="natural"&&(Z.id!=="profunda"||Z.grave)){if(he&&he.id==="profunda"&&Z.id==="profunda"){Z.rama=he,Z.grave.parameters.get("r").
value=[.87,.8,.73][h(Z.id)],C(he.e,1,.03),C(he.s,1,.03);return}Z.rama=Hs(p,Z.id,h(Z.id),Z.grave),Z.rama.id=Z.id,Z.rama.e.gain.value=0,b.connect(Z.rama.e),Z.rama.s.connect(Z.sale),C(Z.rama.e,1,.03)}C(Z.seco,!Z.rama||Z.rama.
seco?1:0,.03)}function K(Z){let he=G();Z===he.id||Z==="profunda"&&fe||(he.id=Z,q||(o.voz=Z,w()),ie(he),de(),k())}function ye(Z){if(Z!==q){if(f(),clearTimeout(T),le.probar(Z),q=Z,Z)V.id=te.id,b.connect(V.seco),!V.grave&&!fe&&
Fi(p).then(he=>{V.grave=he,q&&V.id==="profunda"&&ie(V)}).catch(()=>{}),ie(V),C(I,0,.01);else{V.id="natural",ie(V);try{b.disconnect(V.seco)}catch{}T=setTimeout(()=>C(I,1,.03),260)}C(V.sale,Z?1:0,.04),C(F,Z?0:1,.04),de(),k()}}
let We=()=>{let Z=V.id;ye(!1),K(Z)};function oa(Z,he){let Fe=0,ae=0,oe="",we=!1,Ge=0,Ne=0;Z.addEventListener("pointerdown",Le=>{Le.button||(f(),oe=G().id,we=!1,ae=performance.now(),Ge=Le.clientX,Ne=Le.clientY,clearTimeout(
Fe),Fe=setTimeout(()=>{we=!0,K(he)},Le.pointerType==="mouse"?0:80))});let ce=Le=>{if(!ae)return;clearTimeout(Fe);let H=performance.now()-ae>450;ae=0,Le.type==="pointercancel"?we&&K(oe):K(H?oe:oe===he?"natural":he)};Z.addEventListener(
"pointermove",Le=>{ae&&performance.now()-ae<350&&Math.hypot(Le.clientX-Ge,Le.clientY-Ne)>14&&ce({type:"pointercancel"})}),Z.addEventListener("pointerup",ce),Z.addEventListener("pointercancel",ce),Z.addEventListener("cont\
extmenu",Le=>Le.preventDefault()),Z.addEventListener("click",Le=>{Le.detail===0&&(f(),K(G().id===he?"natural":he))})}let Ve="";function Ee(Z){if(Z){if(Ve)return;Ve=G().id==="eco"?"natural":G().id,f(),K("eco")}else Ve&&(K(
Ve),Ve="")}function de(){let Z=y(),he=G();$("[data-voz]",Le=>Le.setAttribute("aria-pressed",String(Le.dataset.voz===he.id))),a("fuerza").hidden=he.id==="natural",$("[data-fuerza]",Le=>Le.setAttribute("aria-pressed",String(
Number(Le.dataset.fuerza)===h(he.id))));let Fe=a("e-prueba"),ae=a("e-sacar"),oe=q?Z.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":Z.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes\
 tú; los oyentes, no",we=Z.graba?"Ponerlo":"Sacar al aire",Ge=we+": "+Re(V.id);Fe.hidden=!Z.aire,Fe.firstChild.checked=q,Fe.dataset.si=String(q),a("p-efectos").dataset.prueba=a("p-voz").dataset.prueba=String(q),Fe.querySelector(
"small").textContent!==oe&&(Fe.querySelector("small").textContent=oe),ae.hidden=!q||V.id===te.id,ae.setAttribute("aria-label",Ge),ae.textContent!==we&&(ae.textContent=we);let Ne="Un toque lo deja puesto. Apretado, dura l\
o que aprietes."+(Z.aire||Z.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),ce=a("e-dice");ce.textContent!==Ne&&(ce.textContent=Ne),a("e-probar").hidden=Z.aire||!Z.abierto}$("[data-voz]",Z=>{
Z.dataset.voz==="natural"?Z.onclick=()=>K("natural"):oa(Z,Z.dataset.voz)}),$("[data-fuerza]",Z=>{Z.onclick=()=>{o.fuerza=Object.assign({},o.fuerza,{[G().id]:Number(Z.dataset.fuerza)}),w(),ie(G()),de()}}),a("e-prueba").firstChild.
onchange=Z=>ye(Z.target.checked),a("e-sacar").onclick=We;function Re(Z){return(Gi.find(he=>he[0]===Z)||[])[1]}return de(),{conectar:x,son:le,dejarPrueba:()=>{q&&ye(!1)},tecla:Ee,pintar:de,voz:K,activa:()=>te.id,nombre:()=>Re(
te.id),quitar:()=>{ye(!1),K("natural")},acabo:()=>{ye(!1),le.pararTodo(.3),te.id!=="locutor"&&K("natural")},_:()=>({activa:G().id,enAire:te.id,prueba:q,nivel:h(G().id),son:le._(),grave:!!te.grave,aire:I?I.gain.value:1})}}var $s=[1875,2344,2812],Eo=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Fs=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Ji=e=>new Promise(a=>setTimeout(a,e)),Yi=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Gs(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Eo.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function Zi({$:e,O:a,recordar:o,motor:w,suave:f,hoja:k,cerrarHoja:y,avisar:u,pintar:m,abrirMic:p,yo:l}){let b=null,I=null,F=null,E=null,q=!1,T=!1,fe=!1,te="",V="",G="",le=0,$=[],h=()=>a.
volOido==null?100:a.volOido,C=(Se,i)=>{Se.textContent!==i&&(Se.textContent=i)};function x(Se){b=Se.ctx,I=Se.G(1),F=Se.G(0),E=Se.G(h()/100);let i=Se.limitador();return Se.voz.connect(F),F.connect(I),I.connect(i),i.connect(
E),E.connect(b.destination),We(),I}function O(Se){Se=Se.filter(U=>U.kind==="audiooutput"&&U.label);let i=Se.find(U=>U.deviceId==="default");$=Se.filter(U=>U.deviceId&&!/^(default|communications)$/.test(U.deviceId)).map(U=>({
id:U.deviceId,t:U.label,n:Gs(U.label),base:!!i&&i.label.endsWith(U.label)})),We()}let ie=()=>$.find(Se=>Se.id===a.salida)||$.find(Se=>Se.base)||{id:"",t:"",n:""},K=()=>$.length>1&&!!(b&&b.setSinkId),ye=()=>[a.salida||""].
concat(l().mics.map(Se=>Se.id),$.map(Se=>Se.id)).join("|");async function We(){if(!b||!b.setSinkId)return;let Se=$.some(i=>i.id===a.salida)?a.salida:"";if(b.sinkId!==Se){try{await b.setSinkId(Se)}catch{if(Se)try{await b.
setSinkId("")}catch{}}b.state!=="running"&&b.resume().catch(()=>{})}}let oa=Se=>{Se.setSinkId&&$.some(i=>i.id===a.salida)&&Se.setSinkId(a.salida).catch(()=>{})};function Ve(Se,i){let U=(X,qe)=>{let Ce=document.createElement(
"option");Ce.value=X,Ce.textContent=qe,Se.appendChild(Ce)},_=$.find(X=>X.base);U("",_?_.n+" (la de este equipo)":"La de este equipo"),$.forEach(X=>{X!==_&&U(X.id,X.n)}),Se.value=$.some(X=>X.id===a.salida&&X!==_)?a.salida:
"",Se.onchange=async()=>{a.salida=Se.value,o(),te="",q&&f(F,0,.005),await We(),i()}}let Ee=()=>{let Se=l().flujo,i=Se&&Se.getAudioTracks()[0].getSettings().echoCancellation;return!!i&&i!=="false"},de=()=>T||q||!!a.oirme&&
!fe,Re=()=>{l().flujo&&a.modo!=="mesa"&&!Ee()&&!de()&&p(!0)};async function Z(Se){if(T||l().ocupado)return;if(q){a.oirme=!1,o(),Fe();return}a.oirme=!0,o(),T=!0,fe=!1,w(),m();let i="";try{if((!l().flujo||Ee())&&!await p(!!l().
flujo))return;i=l().fase==="lista"?await ae():te===ye()||Eo.test(ie().t)?"bien":"aire"}finally{T=!1,m()}i==="bien"?he():i==="bocina"?(fe=!0,Re(),Se?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):oe("bo\
cina")):i==="aire"?oe("aire"):Se||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function he(){l().flujo&&(q=!0,fe=!1,te=ye(),Y=Le=ge=Te=0,ce.length=0,f(F,1,.04),m(),
setTimeout(m,1600))}function Fe(){q=!1,F&&f(F,0,.008),m(),l().fase==="lista"&&Re()}async function ae(){for(let ua=0;ua<12&&!l().senal;ua++)await Ji(100);if(!l().senal)return"sordo";let Se=l().crudo,i=new Float32Array(Se.
frequencyBinCount),U=b.sampleRate/Se.fftSize,_=$s.map(ua=>Math.round(ua/U)),X=b.currentTime+.14,qe=[];Se.smoothingTimeConstant=0,_.forEach((ua,L)=>{let n=b.createOscillator(),M=b.createGain(),B=X+L*.17;n.frequency.value=
ua*U,M.gain.setValueAtTime(0,B),M.gain.linearRampToValueAtTime(.13,B+.012),M.gain.setValueAtTime(.13,B+.09),M.gain.exponentialRampToValueAtTime(4e-4,B+.27),n.connect(M),M.connect(b.destination),n.start(B),n.stop(B+.3)});
for(let ua=performance.now()+1250;performance.now()<ua;await Ji(15))Se.getFloatFrequencyData(i),qe.push({t:b.currentTime,nota:_.map(L=>Math.max(i[L-1],i[L],i[L+1])),lado:_.map(L=>Math.max(i[L-5],i[L+5]))});if(qe.length<20)
return"sordo";let Ce=ua=>ua.sort((L,n)=>L-n)[ua.length>>1],ta=a.fuga&&a.fuga.con===ye()?Math.min(-40,a.fuga.db+8):-66,ga=0;le=-99;for(let ua=0;ua<.6;ua+=.015){let L=_.map((n,M)=>{let B=X+M*.17+ua,ne=qe.filter(S=>S.t>=B+.02&&
S.t<=B+.1),J=qe.filter(S=>S.t>=B-.075&&S.t<=B-.01);if(!ne.length||!J.length)return 0;let d=Ce(ne.map(S=>S.nota[M]));return d>ta&&d-Ce(ne.map(S=>S.lado[M]))>8&&d-Ce(J.map(S=>S.nota[M]))>8?d:0}).filter(Boolean);L.length>ga&&
(ga=L.length,le=Math.min(...L),G=ga+" de 3, "+Math.round(le)+" dB, "+Math.round(ua*1e3)+" ms")}return ga||(G="ninguno"),ga>1?"bocina":"bien"}function oe(Se){let i=()=>{y(),a.oirme=!1,o()},U=()=>{y(),q&&(q=!1,f(F,0,.008)),
Z()},_=()=>{y(),fe=!1,Ee()?p(!0).then(he):he()},[X,qe,Ce]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tu\
s audífonos</b> y prueba otra vez.</p>",[["Ahora no",i],["Sí, son audífonos",()=>{a.fuga={con:ye(),db:Math.round(le)},o(),_()}],["Probar otra vez",U,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",l().fase==="gra\
ba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{i(),Re()}],["Sí, oírme",
_,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(l().fase==="lis\
ta"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",l().fase==="lista"?[["Cerrar",y],["Probar",U,"fuerte"]]:[["Entendido",y,"fuerte"]]]}[Se];k(X,qe+(K()?'<label>Por dónde escucho<select id="cb-salida">\
</select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),Ce),e("salida")&&Ve(e("salida"),()=>{(Se!=="aire"||Eo.test(ie().t))&&U()})}function we(){V||(V=ye()),q&&
f(F,0,.005)}function Ge(){let Se=V!==ye();if(V="",We(),!Se){q&&f(F,1,.05);return}let i=q;q=!1,te="",fe=!1,m(),l().fase==="lista"?a.oirme&&l().flujo&&setTimeout(()=>{!q&&a.oirme&&Z(!0)},700):i&&(u("Cambiaron tus audífonos\
. Cuando los tengas puestos, toca «Oírme»."),fe=!0,Re())}let Ne=new Float32Array(512),ce=[],Le=0,H=0,Y=0,Qe=0,Q=0,Te=0,ge=0;function $e(Se){if(!q){ce.length=0;return}let i=l().crudo;i.smoothingTimeConstant=0,i.getFloatFrequencyData(
Ne);let U=8,_=1e-12,X=0;for(let ta=8;ta<420;ta++)_+=Math.pow(10,Ne[ta]/10),Ne[ta]>Ne[U]&&(U=ta);let qe=10*Math.log10(_);if(Y){if(Se-Y>150&&(Q=Math.min(Q,qe)),Se-Y<560)return;if(Y=0,ce.length=0,Le=-30,Q>Qe-10){Te=Se+Math.
min(9e4,4e3*Math.pow(3,ge++)),f(F,1,.05);return}q=!1,fe=!0,te="",m(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Re();return}ce.push(qe),ce.length>12&&ce.shift(),Qe=ce.reduce((ta,ga)=>ta+
ga,0)/ce.length;for(let ta=U-2;ta<=U+2;ta++)X+=Math.pow(10,Ne[ta]/10);Le=Ne[U]>-34&&X>.8*_&&Math.abs(U-H)<2?Le+1:Math.min(Le,0),H=U;let Ce=Se>Te&&ce.length===12&&Qe>-42&&Math.max(...ce)-Math.min(...ce)<8;(Le>=4||Ce)&&(Ce||
(Qe=qe),Y=Se,Q=0,f(F,0,.004))}let Ze=()=>Fs.test(ie().t)||!!b&&(b.baseLatency||0)+(b.outputLatency||0)>.15;function da(){let Se=e("oirme"),i=l();Se.setAttribute("aria-checked",String(q)),Se.dataset.prueba=String(T),C(Se.
querySelector("b"),T?"Un momento…":q?"Te estás oyendo":"Oírme en mis audífonos"),C(Se.querySelector("small"),T?i.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":q?i.mudo?i.fase==="graba"?"Solo \
tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Ze()?"Sin cable te llega un poco tarde":i.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-ma\
s").hidden=!q&&h()===100,e("oido-no").hidden=!q}e("oirme").onclick=()=>Z(),e("oido-no").onclick=()=>oe("nada"),e("voido").value=h(),e("voido").oninput=Se=>{a.volOido=Number(Se.target.value),o(),E&&f(E,a.volOido/100,.03)};
let ca=null,la=null;return{conectar:x,leer:O,por:oa,oye:()=>q,sinEco:de,alternar:Z,antes:we,cambio:Ge,vigilar:$e,pintar:da,revisar:We,abierto:()=>{a.oirme&&!q&&l().fase==="lista"&&Z(!0)},cerrado:()=>{q=!1,F&&f(F,0,.008)},
_:()=>{I&&!ca&&(ca=b.createAnalyser(),ca.fftSize=2048,E.connect(ca),la=new Float32Array(2048));let Se=0;if(ca){ca.getFloatTimeDomainData(la);for(let i of la)Se=Math.max(Se,Math.abs(i))}return{si:q,probando:T,bocina:fe,eco:Ee(),
oye:Se,medida:G,sale:ie().n,salidas:$.map(i=>i.n)}}}}function Qs(){let a=new DataView(new ArrayBuffer(160044)),o=(w,f)=>{for(let k=0;k<f.length;k++)a.setUint8(w+k,f.charCodeAt(k))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Xi(e){let a=null,o=!1,w=null,f=0,k=0,y=0,u=null,m="",p=!1;function l(){if(!a){a=new Audio(URL.createObjectURL(Qs())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)});try{a.load()}catch{}}}function b(){l(),E=null,q=!1,m="",o=!0,a.play().catch(()=>{}),te()}let I=()=>{m="";let O=navigator.mediaSession;if(O)try{O.
metadata=null,O.playbackState="none",["play","pause","nexttrack"].forEach(ie=>O.setActionHandler(ie,null))}catch{}};function F(){o=!1,a&&a.pause(),G(),u=null,p=!1,I()}let E=null,q=!1,T=0;function fe(O,ie){if(o)return;let K=navigator.
mediaSession;if(ie){q&&a.pause(),E=null,q=!1,m="";return}if(!O){q?(q=!1,a.pause(),T=Date.now(),K&&(K.playbackState="paused")):E&&Date.now()-T>6e5&&(E=null,I());return}if(E=O,(!q||a.paused)&&(q=!0,l(),a.play().catch(()=>{})),
!K)return;K.playbackState="playing";let ye=O.t+"|"+O.a+"|"+!!O.otra;if(ye!==m){m=ye;try{K.metadata=new MediaMetadata({title:O.t,artist:O.a||"Avivando el Fuego Radio",album:"Cabina · Avivando el Fuego",artwork:[{src:O.foto||
e.foto}]});let We=()=>{E&&E.alterna(),setTimeout(e.otraVez,200)};K.setActionHandler("play",We),K.setActionHandler("pause",We),K.setActionHandler("nexttrack",O.otra?()=>E&&E.otra&&E.otra():null)}catch{}}}function te(){let O=navigator.
mediaSession;if(!O||!o)return;let ie=e.yo(),K=ie.pausa?"Grabación en pausa":ie.graba?"Estás grabando":"Estás al aire",ye=ie.pausa?"Toca para seguir":ie.cancion?"Suena «"+ie.cancion.t+"»":ie.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(K+ye!==m){m=K+ye;try{O.metadata=new MediaMetadata({title:K,artist:ye,album:"Avivando el Fuego Radio",artwork:[{src:ie.cancion&&ie.cancion.art||e.foto}]}),O.playbackState="playing";let We=()=>{
e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};O.setActionHandler("play",We),O.setActionHandler("pause",We),O.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function V(){try{let O=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),ie=new Worker(O);ie.onmessage=$,w=()=>{ie.terminate(),URL.revokeObjectURL(O)}}catch{let ie=setInterval($,200);w=()=>clearInterval(ie)}}let G=()=>{
w&&(w(),w=null)};function le(){let O=p&&e.son().fondo();u={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:O?O.n:"",fondoEn:O?Date.now():0,cedida:!1},f=0,y=Date.now(),p=!1,w||V()}function $(){let O=Date.now(),ie=e.yo();
if(!u||!ie.aire){G();return}e.mirar(),te();let K=Math.min(O-y,2e3);if(y=O,!ie.mudo&&!ie.voz&&(u.sinVoz+=K),!(u.cedida||ie.parado)){if(u.fondoEn&&ie.habla>u.fondoEn&&(u.fondoEn=0,u.fondo="",e.son().pararFondo(5)),ie.suena||
ie.voz){f=0,u.fondoEn&&!ie.voz&&!ie.abierto&&e.son().fondo()&&O-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=K,f=f||O,O-f>(e.movil?100:1500)&&O>k&&h(O,ie.abierto||ie.otra)}}
function h(O,ie){k=O+4e3,e.sinPrueba();let K=!ie&&u.canciones.length<40&&e.mesa().seguirla();if(K){u.canciones[u.canciones.length-1]!==K.t&&u.canciones.push(K.t),k=O+1500;return}let ye=u;e.son().acompana().then(We=>{u!==
ye||!We||(u.fondo=We.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===ye&&!u.cedida&&e.yo().aire&&!e.yo().abierto&&(u.cedida=!0,e.ceder())})}function C(){G();let O=u;if(u=null,!O)return null;if(O.cedida){let ie=()=>{p=!!e.son().
fondo(),e.retomar()};e.son().acompana().then(ie,ie)}else p=!!O.fondo&&!!e.son().fondo();return O}function x(){p&&(p=!1,e.son().pararFondo(5))}return{preparar:l,sostener:b,soltar:F,sosteniendo:()=>o,deAqui:fe,sostiene:()=>q,
rotular:te,sale:le,vuelve:C,habla:x,_:()=>({puesto:o,suena:!!a&&!a.paused,r:u,sueltaFondo:p,dicho:m,aqui:q})}}var it=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,mn=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Ws=location.
pathname.replace(/(\/dj).*$/,"$1"),Js="Cabina · Avivando el Fuego",Ki=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${it?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${it?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,Dn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Ys=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function er({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:f,alAire:k}){let y=()=>{e("app").hidden=
mn()};async function u(){let E=le=>a+"/icons/cabina/"+le,q=await Ys(E("cabina-192.png")),T=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(q&&(document.querySelectorAll('link[rel~="icon"], link[\
rel="apple-touch-icon"]').forEach(le=>le.remove()),Dn("link",{rel:"icon",type:"image/png",href:E("cabina-192.png")}),Dn("link",{rel:"apple-touch-icon",href:E("cabina-180.png")})),Dn("meta",{name:"apple-mobile-web-app-tit\
le",content:"Cabina"}),it||document.querySelector('link[rel="manifest"]'))return;let fe=(le,$,h)=>({src:le,sizes:$+"x"+$,type:"image/png",purpose:h||"any"}),te=location.origin+Ws,V=(document.querySelector('meta[name="the\
me-color"]')||{}).content||"#12061f",G=q?[fe(E("cabina-192.png"),192),fe(E("cabina-512.png"),512),fe(E("cabina-holgada-512.png"),512,"maskable")]:T?[fe(T,192)]:[];G.length&&Dn("link",{rel:"manifest",href:"data:applicatio\
n/manifest+json,"+encodeURIComponent(JSON.stringify({id:te,start_url:te,scope:te,name:Js,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:V,
theme_color:V,categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:G}))})}let m={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta \
misma página en <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar\
</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres punt\
os.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a l\
a derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-li\
sta"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábre\
la en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function p(){let E=window.__afInstallPrompt;if(E&&!it){window.__afInstallPrompt=null;try{await E.prompt(),await E.userChoice}catch{}y();return}let q=navigator.userAgent,
T=it?"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(q)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[fe,te]=m[it?
"iphone":/Android/.test(q)?"android":/Edg\//.test(q)?"edge":/Chrome\//.test(q)?"chrome":"otro"];o(fe,te+(te.includes("<ol")?T:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{y(),f("La Cabina y\
a está en tu equipo. Ábrela con su ícono.")});let l=0,b="Ya estás al aire",I=()=>Date.now()-l<15e3,F=()=>o(b,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",w,
"fuerte"]]);if(window.BroadcastChannel){let E=new BroadcastChannel("af:cabina"),q=!1;E.onmessage=T=>{if(T.data==="quien")k()&&E.postMessage("yo");else if(T.data==="yo"){let fe=!I();l=Date.now(),fe&&!k()&&F()}else T.data===
"ya"&&(l=0,!e("hoja").hidden&&e("hoja-t").textContent===b&&w())},E.postMessage("quien"),setInterval(()=>{let T=k();(T||q)&&E.postMessage(T?"yo":"ya"),q=T},3e3)}return e("app-poner").onclick=p,y(),u(),{enOtra:I,avisarOtra:F}}var ar={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},So=["guion","mensajes","reportes"],Ao=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${ar[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,tr=()=>Ao("guion","Abriendo tu guion…"),nr=()=>Ao("mensajes","Abr\
iendo los mensajes…"),or=()=>Ao("reportes","Abriendo tus reportes…");function ir(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,f=!1,k=0,y=0,u=0,m="",p=0,l={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function b($){let h=o[$];if(h&&!h.fallo)return;let C=a("p-"+$),x=C.querySelector(".cb-marco-dice");h&&h.f.remove();let O=document.createElement("iframe"),ie=o[$]={f:O,hola:!1,fallo:!1,t:0};O.title=ar[$],O.
allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",O.src=e.web+"/cabina/"+$+"?incrustado=cabina",x.hidden=!1,x.firstChild.textContent="Abriendo "+l[$]+"…",x.lastChild.hidden=!0;let K=()=>{ie.hola||o[$]!==
ie||(ie.fallo=!0,x.hidden=!1,x.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+l[$]+".",x.lastChild.hidden=!1)};ie.t=setTimeout(()=>{ie.cargo||K()},15e3),O.onload=()=>{fetch(
O.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ie.cargo=!0,ie.fallo=!1,x.hidden=!0,$==="mensajes"&&setTimeout(()=>{o[$]===ie&&!ie.hola&&(ie.sinHola=!0,fe())},2500)},()=>{clearTimeout(ie.t),K()})},C.append(O)}function I($,h){
b($);let C=o[$];C.hola=C.cargo=!1,C.f.src=e.web+"/cabina/"+$+h+"?incrustado=cabina"}let F=($,h)=>{let C=o[$];if(C&&(C.hola||h.tipo==="guarda"))try{C.f.contentWindow.postMessage(Object.assign({af:"cabina"},h),e.web)}catch{}};
window.addEventListener("message",$=>{if($.origin!==e.web||!$.data)return;let h=$.data.af,C=o[h];if(!C||$.source!==C.f.contentWindow)return;let x=$.data;if(x.tipo==="hola")C.hola=!0,C.fallo=!1,clearTimeout(C.t),a("p-"+h).
querySelector(".cb-marco-dice").hidden=!0,F(h,{tipo:"hola"}),F(h,te()),F(h,{tipo:"visible",si:e.seVe(h)}),h==="mensajes"&&fe(),e.hola&&e.hola(h);else if(h==="mensajes"&&x.tipo==="guardado"){let O=E.get(x.id);if(!O)return;
E.delete(x.id),clearTimeout(O.t),x.ok?O.si(x.datos):O.no({motivo:x.motivo||"no"})}else h==="reportes"&&x.tipo==="pide"?e.trae(String(x.que||""),x.datos||{}).then(O=>F(h,{tipo:"trae",id:x.id,ok:!0,datos:O}),O=>F(h,{tipo:"\
trae",id:x.id,ok:!1,motivo:O&&O.cerrada?"cerrada":O&&O.motivo||(navigator.onLine===!1?"red":"no")})):h==="guion"&&x.tipo==="voz"?(w=!!x.quiero,w&&F(h,{tipo:"voz",hablando:f})):h==="guion"&&x.tipo==="pantalla"?e.pantalla(
!!x.completa):h==="mensajes"&&x.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(x.cuantos)||0))):h==="mensajes"&&x.tipo==="ir"&&x.parte==="guion"&&(b("guion"),e.ver("guion"))}),So.forEach($=>{a("p-"+$).querySelector(
"[data-otra-vez]").onclick=()=>b($)});let E=new Map,q=0;function T($,h,C){return b("mensajes"),new Promise((x,O)=>{let ie=++q,K={si:x,no:O,que:$,datos:h,ida:!1};E.set(ie,K),fe(),K.t=setTimeout(()=>{E.delete(ie);let ye=o.
mensajes;O({motivo:ye&&ye.cargo&&!ye.hola?"sesion":"red"})},C||25e3)})}function fe(){let $=o.mensajes;$&&($.hola||$.sinHola)&&E.forEach((h,C)=>{h.ida||(h.ida=!0,F("mensajes",{tipo:"guarda",id:C,que:h.que,datos:h.datos}))})}
let te=()=>Object.assign({tipo:"estado"},e.yo());function V(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let $=e.yo(),h=[$.alAire,$.desde,$.microfono,$.cancion].join("|"),C=Date.now();if(h===m&&!($.cancion&&C-p>5e3))return;
m=h,p=C;let x=te();So.forEach(O=>F(O,x))}function G($){if(!w)return;let h=Date.now();$?(k=k||h,y=h):f||(k=0);let C=f;!f&&k&&h-k>=150?f=!0:f&&h-y>=700&&(f=!1,k=0),(f!==C||f&&h-u>1e3)&&(u=h,F("guion",{tipo:"voz",hablando:f}))}
function le($){for(let h of So){let C=$.includes(h),x=a("p-"+h);C&&b(h),x.dataset.si!==String(C)&&(x.dataset.si=String(C),x.setAttribute("aria-hidden",String(!C)),F(h,{tipo:"visible",si:C}))}}return{abrir:b,irA:I,mostrar:le,
estado:V,voz:G,correo:T,sesion:()=>{let $=o.mensajes;return!!($&&$.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:E.size,holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&
o.mensajes.hola),habla:f,quiereVoz:w})}}function rr(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(f){e.push(f),w()},cerrar(f){let k=e.lastIndexOf(f);k<0||(e.splice(k,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let y=!1;try{y=history.state&&history.state.af}catch{}y&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let f=e.pop();return f()===!1&&e.push(f),e.length&&
w(),!0},hay:()=>e.length}}var Pn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},wt=(e,a)=>e==="ogg"?.02:Pn[e].cuadro/a;async function Mo(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(cr(a,e))).supported)return a}catch{}return null}var cr=(e,a)=>({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Pn[e].
kbps*1e3});function Co(e,a,o,w){let f=0,k=new AudioEncoder({error:w,output:(y,u)=>{let m=u&&u.decoderConfig&&u.decoderConfig.description,p=new Uint8Array(y.byteLength);y.copyTo(p),o(p,m?new Uint8Array(m.buffer?m.buffer.slice(
m.byteOffset,m.byteOffset+m.byteLength):m.slice(0)):null)}});return k.configure(cr(e,a)),{poner(y){let u=y.length/2,m=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
f/a*1e6),data:y});f+=u,k.encode(m),m.close()},cola:()=>k.encodeQueueSize,turno:()=>new Promise(y=>{k.addEventListener("dequeue",y,{once:!0}),setTimeout(y,400)}),acabar:()=>k.flush().then(()=>{try{k.close()}catch{}}),cerrar:()=>{
try{k.close()}catch{}}}}function sr(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),f=Math.pow(w,.4996667741545416),k=1+a/o+a*a,y=[(w+f*a/o+a*a)/k,2*(a*a-w)/k,(w-f*a/
o+a*a)/k,2*(a*a-1)/k,(1-a/o+a*a)/k];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,m=1+a/u+a*a,p=[1,-2,1,2*(a*a-1)/m,(1-a/u+a*a)/m],l=new Float64Array(4);return b=>{let I=y[0]*b+l[0];return l[0]=y[1]*b-y[3]*
I+l[1],l[1]=y[2]*b-y[4]*I,b=I,I=p[0]*b+l[2],l[2]=p[1]*b-p[3]*I+l[3],l[3]=p[2]*b-p[4]*I,I}}function ko(e,a){let o=sr(a),w=sr(a),f=wt(e,a)*a,k=0,y=0,u=0,m=f,p=0,l={pico:[],fuerza:[],ahora:0,poner(b){let I=b.length/2;for(let F=0;F<
I;F++){let E=b[F],q=b[I+F],T=Math.max(E<0?-E:E,q<0?-q:q);T>k&&(k=T);let fe=o(E),te=w(q);y+=fe*fe+te*te,u++,p++,p>=m&&(l.pico.push(Zs(k)),l.fuerza.push(y/u),l.ahora=k,k=y=u=0,m+=f)}}};return l}var Zs=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),qo=e=>e?(e-255)/3:-90;function jo(e,a,o=0,w=e.length){let f=Math.max(1,Math.round(.4/a)),k=Math.max(1,Math.round(.1/a)),y=[],u=I=>-.691+10*Math.log10(I||1e-12);if(w-o<f){
let I=0;for(let F=o;F<w;F++)I+=e[F];return u(I/Math.max(1,w-o))}for(let I=o;I+f<=w;I+=k){let F=0;for(let E=0;E<f;E++)F+=e[I+E];y.push(F/f)}let m=I=>I.reduce((F,E)=>F+E,0)/I.length,p=y.filter(I=>u(I)>-70);if(!p.length)return-90;
let l=u(m(p))-10,b=p.filter(I=>u(I)>l);return u(m(b.length?b:p))}function ur(e,a){let o=0;for(let u of e)u>o&&(o=u);if(qo(o)<-50)return[0,e.length];let w=Math.max(117,o-114),f=u=>e[u]>w&&(e[u+1]>w||e[u-1]>w),k=0,y=e.length-
1;for(;k<y&&!f(k);)k++;for(;y>k&&!f(y);)y--;return[Math.max(0,k-Math.round(.12/a)),Math.min(e.length,y+1+Math.round(.35/a))]}function Xs(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),f=new Float32Array(o),k=new Float32Array(
o),y=new Float32Array(o).fill(1),u=new Float32Array(o).fill(1),m=0,p=o,l=1,b=1,I=-1,F=0;return(E,q,T,fe,te,V)=>{for(let G=0;G<T;G++){let le=Math.max(Math.abs(E[G]),Math.abs(q[G])),$=le>a?a/le:1;if(u[m]=$,$<=b)b=$,I=F+o;else if(F>=
I){b=1;for(let C=0;C<o;C++)u[C]<b&&(b=u[C]);I=b<1?F+1:F+o}l=b<l?b:l+(b-l)*w,p+=l-y[m],y[m]=l;let h=p/o;fe[V+G]=f[m]*h,te[V+G]=k[m]*h,f[m]=E[G],k[m]=q[G],m=(m+1)%o,F++}}}async function dr({f:e,hz:a,desc:o,tramos:w,gana:f,
cuadros:k,alir:y,sigue:u}){e==="ogg"&&(a=48e3);let m=Math.round(wt(e,a)*a),p=wt(e,a)*1e6,l=Math.round(a*.005),b=Math.round(a*.008),I=Xs(a,.89),F={datos:[],tam:[],desc:o},E=[],q=0,T=0,fe=[],te=null,V=0,G=l,le=0,$=0,h=0;for(let[
K,ye]of w){let We=Math.min(K,2);E.push({d:(q+We)*m,h:(q+We+ye-K)*m}),q+=We+ye-K,T+=(ye-K)*m}let C=K=>{te=te||K},x=Co(e,a,(K,ye)=>{F.tam.push(K.length),fe.push(K),ye&&(F.desc=ye),e==="m4a"&&fe.length>1500&&(F.datos.push(new Blob(
fe)),fe=[])},C),O=(K,ye,We)=>{let oa=new Float32Array(We),Ve=new Float32Array(We);I(K,ye,We,oa,Ve,0);let Ee=Math.min(G,We),de=Math.min(We-Ee,T-V);if(G-=Ee,de<=0)return;let Re=new Float32Array(de*2);Re.set(oa.subarray(Ee,
Ee+de)),Re.set(Ve.subarray(Ee,Ee+de),de),V+=de,x.poner(Re)},ie=new AudioDecoder({error:C,output:K=>{try{let ye=K.numberOfFrames,We=Math.round(K.timestamp*a/1e6),oa=new Float32Array(ye),Ve=new Float32Array(ye);for(K.copyTo(
oa,{planeIndex:0,format:"f32-planar"}),K.copyTo(Ve,{planeIndex:K.numberOfChannels>1?1:0,format:"f32-planar"});le<E.length&&E[le].h<=We;)le++;for(let Ee=le;Ee<E.length&&E[Ee].d<We+ye;Ee++){let de=E[Ee],Re=Math.max(0,de.d-
We),Z=Math.min(ye,de.h-We),he=de.h-de.d;if(!(Z<=Re)){for(let Fe=Re;Fe<Z;Fe++){let ae=We+Fe-de.d,oe=ae<b||he-ae<=b?Math.min(1,(ae+1)/b,(he-ae)/b)*f:f;oa[Fe]*=oe,Ve[Fe]*=oe}O(oa.subarray(Re,Z),Ve.subarray(Re,Z),Z-Re)}}}catch(ye){
C(ye)}finally{K.close()}}});ie.configure({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[K,ye]of w)for await(let We of k(K-Math.min(K,2),ye)){if(te||u&&!u())break;for(ie.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(h*p),duration:Math.round(p),data:We})),h++,ie.decodeQueueSize>40&&await new Promise(oa=>{ie.addEventListener("dequeue",oa,{once:!0}),setTimeout(oa,400)});x.cola()>40&&!te;)await x.turno();
y&&performance.now()-$>120&&($=performance.now(),y(h/q),await new Promise(oa=>setTimeout(oa)))}if(!te)try{await ie.flush()}catch(K){C(K)}try{ie.close()}catch{}if(te||u&&!u())throw x.cerrar(),te||new Error("parado");for(;V<
T;)O(new Float32Array(1024),new Float32Array(1024),1024);if(await x.acabar(),te)throw te;return F.datos=F.datos.concat(fe),F}var Mt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),fr=e=>new TextEncoder().encode(e),Tt=(...e)=>Uint8Array.
from(e),Zt=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,f)=>o.setUint16(f*2,w)),a},Ua=(...e)=>To(e),To=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},Dt=(...e)=>{let a=new Uint8Array(e.reduce((w,f)=>w+f.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Ia=(e,...a)=>{let o=Dt(...a);return Dt(Ua(o.length+8),Mt(e),
o)},lr=[65536,0,0,0,65536,0,0,0,1073741824],xn=48;function Lo({hz:e,desc:a,tam:o,partes:w,d:f={}}){let k=o.length,y=k*1024/e,u=Math.round(y*1e3),m=o.reduce((G,le)=>G+le,0),p=Math.round(m*8/Math.max(y,.1)),l=(G,le)=>Dt(Tt(
G,128,128,128,le.length),le),b=Ia("esds",Ua(0),l(3,Dt(Zt(1),Tt(0),l(4,Dt(Tt(64,21,0,0,0),Ua(Math.round(p*1.3),p),l(5,a))),l(6,Tt(2))))),I=Math.ceil(k/xn),F=k%xn,E=[];I-(F?1:0)>0&&E.push(1,xn,1),F&&E.push(I,F,1);let q=(G,le)=>le?
Ia(G,Ia("data",Ua(1,0),fr(le))):Tt(),T=Ia("udta",Ia("meta",Ua(0),Ia("hdlr",Ua(0,0),Mt("mdirappl"),Ua(0,0),Tt(0)),Ia("ilst",q("©nam",f.titulo),q("©ART",f.artista),q("©alb",f.album),q("©day",f.fecha)))),fe=G=>{let le=new Array(
I),$=G;for(let h=0,C=0;h<I;h++){le[h]=$;for(let x=0;x<xn&&C<k;x++)$+=o[C++]}return Ia("moov",Ia("mvhd",Ua(0,0,0,1e3,u,65536),Zt(256,0),Ua(0,0,...lr,0,0,0,0,0,0,2)),Ia("trak",Ia("tkhd",Ua(7,0,0,1,0,u,0,0),Zt(0,0,256,0),Ua(
...lr,0,0)),Ia("mdia",Ia("mdhd",Ua(0,0,0,e,k*1024),Zt(21956,0)),Ia("hdlr",Ua(0,0),Mt("soun"),Ua(0,0,0),Mt("Sonido\0")),Ia("minf",Ia("smhd",Ua(0,0)),Ia("dinf",Ia("dref",Ua(0,1),Ia("url ",Ua(1)))),Ia("stbl",Ia("stsd",Ua(0,
1),Ia("mp4a",Tt(0,0,0,0,0,0),Zt(1),Ua(0,0),Zt(2,16,0,0),Ua(e*65536),b)),Ia("stts",Ua(0,1,k,1024)),Ia("stsc",Ua(0,E.length/3,...E)),Ia("stsz",Ua(0,0,k),To(o)),Ia("stco",Ua(0,I),To(le)))))),T)},te=Ia("ftyp",Mt("M4A "),Ua(0),
Mt("M4A mp42isom")),V=te.length+fe(0).length+8;return new Blob([te,fe(V),Ua(m+8),Mt("mdat"),...w],{type:"audio/mp4"})}var Ks=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&2147483648?
o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function zo({hz:e,desc:a,cuadros:o,d:w={}}){let f=(Date.now()&2147483647)>>>0,k=[],y=0,u=(q,T,fe)=>{let te=[];for(let h of fe){let C=h.length;for(;C>=255;)te.push(255),C-=255;te.
push(C)}let V=new Uint8Array(27+te.length+fe.reduce((h,C)=>h+C.length,0)),G=new DataView(V.buffer);V.set(Mt("OggS")),V[5]=q,G.setUint32(6,T>>>0,!0),G.setUint32(10,Math.floor(T/4294967296),!0),G.setUint32(14,f,!0),G.setUint32(
18,y++,!0),V[26]=te.length,V.set(te,27);let le=27+te.length;for(let h of fe)V.set(h,le),le+=h.length;let $=0;for(let h=0;h<V.length;h++)$=($<<8^Ks[($>>>24^V[h])&255])>>>0;G.setUint32(22,$,!0),k.push(V)},m=q=>Tt(q&255,q>>
8&255,q>>16&255,q>>24&255),p=a&&a.length>=19?a[10]|a[11]<<8:312,l=q=>{let T=fr(q);return Dt(m(T.length),T)},b=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(q=>q[1]).map(q=>l(q[0]+"="+
q[1]));u(2,0,[Dt(Mt("OpusHead"),Tt(1,2,p&255,p>>8),m(e),Tt(0,0,0))]),u(0,0,[Dt(Mt("OpusTags"),l("Cabina"),m(b.length),...b)]);let I=[],F=0,E=0;return o.forEach((q,T)=>{let fe=Math.floor(q.length/255)+1;(F+fe>250||I.length>=
50)&&(u(0,E*960,I),I=[],F=0),I.push(q),F+=fe,E++,T===o.length-1&&u(4,E*960,I)}),new Blob(k,{type:"audio/ogg"})}var el=3,pr=90,al=3*3600,tl=-14,nl=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
a?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this\
.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`,br=e=>`
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${e.antena}En vivo</button><button type="button" data-para="grabar" aria-press\
ed="false">${e.punto}Grabar</button><button type="button" id="cb-para-mis">${e.disco}Programas</button></div>`,hr=e=>`
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${e.play}Oír el final\
</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`,vr='<butt\
on type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>',gr=e=>`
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
  </div></div>`;function ol(){let e={piezas:new Map,trozos:new Map},a=null,o=!1,w=()=>a||(a=new Promise((y,u)=>{let m=indexedDB.open("af-grabaciones",1);m.onerror=()=>u(m.error),m.onblocked=()=>u(new Error("ocupada")),m.
onupgradeneeded=()=>{m.result.createObjectStore("piezas",{keyPath:"id"}),m.result.createObjectStore("trozos",{keyPath:["id","k"]})},m.onsuccess=()=>{let p=m.result;p.onclose=()=>{a=null},p.onversionchange=()=>{p.close(),
a=null},y(p)}}).catch(y=>{throw a=null,y})),f=async(y,u,m)=>{let p=await w();return new Promise((l,b)=>{let I=p.transaction(y,u),F=m(I);I.oncomplete=()=>l(F&&F.result),I.onabort=I.onerror=()=>b(I.error||new Error("no se \
guardó"))})},k=y=>IDBKeyRange.bound([y,0],[y,1e9]);return{sinDisco:()=>o,pieza:y=>(o?Promise.resolve(e.piezas.set(y.id,y)):f(["piezas"],"readwrite",u=>u.objectStore("piezas").put(y))).catch(u=>{throw o=!0,e.piezas.set(y.
id,y),u}),trozo:(y,u)=>o?(e.trozos.set(y.id+":"+y.k,y),Promise.resolve()):f(["piezas","trozos"],"readwrite",m=>(m.objectStore("trozos").put(y),m.objectStore("piezas").put(u))),enMemoria(y){e.trozos.set(y.id+":"+y.k,y)},async piezas(){
let y=[];try{y=await f(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return y.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(y){let u=[];try{u=await f(["trozos"],"readonly",
p=>p.objectStore("trozos").getAll(k(y)))}catch{}let m=[...e.trozos.values()].filter(p=>p.id===y&&!u.some(l=>l.k===p.k));return u.concat(m).sort((p,l)=>p.k-l.k)},async borrar(y){e.piezas.delete(y),[...e.trozos.keys()].forEach(
u=>{u.indexOf(y+":")===0&&e.trozos.delete(u)});try{await f(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(k(y)),u.objectStore("piezas").delete(y)))}catch{}}}}var bn=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},hn=e=>e.reduce((a,[o,w])=>a+w-o,0);function Do(e,a,o){let w=[],f=0;for(let[k,y]of e){let u=Math.max(a-f,0),
m=Math.min(o-f,y-k);m>u&&w.push([k+u,k+m]),f+=y-k}return w}var mr=e=>e.reduce((a,[o,w])=>{let f=a[a.length-1];return w>o&&(f&&f[1]===o?f[1]=w:a.push([o,w])),a},[]);function yr(e){let{$:a,I:o,O:w,recordar:f}=e,k=ol(),y=(n,M)=>{
n.textContent!==M&&(n.textContent=M)},u=null,m="vivo",p=null,l=[],b=new WeakSet,I=!1;async function F(){if(!(I||u)){I=!0;try{await E()}finally{I=!1}}}async function E(){e.faltar("");let n=await q();if(!n)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let M=e.yo();if(!M.flujo&&!M.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?T(n):e.esperarVoz(()=>T(
n))}async function q(){let n=e.motor(),M=await Mo(n.sampleRate);if(M)return{ctx:n,f:M,hz:n.sampleRate};let B=await Mo(48e3);if(!B)return null;try{return p=p||new AudioContext({sampleRate:48e3}),{ctx:p,f:B,hz:48e3,puente:!0}}catch{
return null}}function T(n){let M=3,B=0;e.mesa().cerrar(),e.traer();let ne=e.entrada(),J=()=>{clearTimeout(B),e.pronto(!1),e.cerrarHoja()},d=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="\
cb-cuenta">3</p><p>Esto <b>no sale al aire</b>. '+(ne?"Primero suena tu entrada"+(d?", con tu micrófono cerrado.":" y tu micrófono se abre solo cuando acabe."):d?"Tu micrófono está cerrado: se graban la música y los so\
nidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(d?[["Abrir mi micrófono",()=>{J(),e.habla(),F()}]]:[]).concat(e.hayEntrada()?[[ne?"Sin la entrada":"Con mi entrada",
()=>{J(),e.cambiaEntrada(),F()}]]:[],[["Todavía no",J]]));let S=()=>{if(a("hoja").hidden){e.pronto(!1);return}let ue=a("cuenta");ue&&(ue.textContent=M),M-- >0?B=setTimeout(S,1e3):(J(),e.alistarEntrada(ne),fe(n))};S()}async function fe({
ctx:n,f:M,hz:B,puente:ne}){let J=new Date;e.faltar(""),e.motor(),ne&&n.resume().catch(()=>{});try{if(!b.has(n)){let S=URL.createObjectURL(new Blob([nl],{type:"text/javascript"}));await n.audioWorklet.addModule(S),URL.revokeObjectURL(
S),b.add(n)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let d=u={p:{id:"g"+J.getTime().toString(36),creada:J.getTime(),late:Date.now(),estado:"graba",
f:M,hz:B,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};d.mide=ko(M,B),d.cada=Math.round(el/wt(M,B)),V(d),d.nodo=new AudioWorkletNode(
n,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),d.nodo.port.onmessage=S=>{if(S.data==="fin"){d.fin&&d.fin();return}if(!d.cerrado){d.mide.poner(
S.data);try{d.com.poner(S.data)}catch(ue){G(d,ue)}}},d.nada=n.createGain(),d.nada.gain.value=0,d.de=ne?n.createMediaStreamSource(e.chorro()):e.nodo(),d.de.connect(d.nodo),d.nodo.connect(d.nada),d.nada.connect(n.destination),
e.fase("graba"),d.nodo.port.postMessage(1),e.ponerEntrada(),e.atras.abrir(te),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),k.pieza(d.p).catch(()=>le(d)),e.despierta(),e.pintar()}
let te=()=>(We(),!1),V=n=>{n.com=Co(n.p.f,n.p.hz,(M,B)=>{B&&!n.p.desc&&(n.p.desc=B),n.tam.push(M.length),n.buf.push(M),n.buf.length>=n.cada&&$(n)},M=>G(n,M))};function G(n,M){n.mal||u!==n||(n.mal=String(M&&M.message||M),
C().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function le(n){n.avisado||(n.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue,\
 pero no cierres la página hasta guardarla en la radio."))}function $(n){let M=n.buf.length;if(!M)return n.cola;for(;n.mide.pico.length<n.van+M;)n.mide.pico.push(0),n.mide.fuerza.push(0);let B=n.van,ne={id:n.p.id,k:n.k++,
d:B,b:new Blob(n.buf),tam:Uint16Array.from(n.tam.slice(B,B+M)),pico:Uint8Array.from(n.mide.pico.slice(B,B+M)),fuerza:Float32Array.from(n.mide.fuerza.slice(B,B+M))};n.buf=[],n.van+=M,n.p.n=n.van,n.p.late=Date.now(),n.lista||
(n.p.tramos[n.p.tramos.length-1][1]=n.van);let J=Object.assign({},n.p,{tramos:n.p.tramos.map(d=>d.slice())});return n.cola=n.cola.then(()=>k.trozo(ne,J)).catch(()=>{k.enMemoria(ne),le(n)}),n.cola}let h=()=>{if(!u)return 0;
let n=u.p.tramos,M=u.pausa?0:u.mide.pico.length-n[n.length-1][1];return(hn(n)+Math.max(0,M))*wt(u.p.f,u.p.hz)};async function C(){let n=u;if(n){if(n.pausa){for(;u===n&&!n.lista;)await new Promise(M=>setTimeout(M,40));return}
n.pausa=!0,n.cancion=!!e.mesa().cancion(),n.cancion&&e.mesa().alternar(),e.pintar(),ua(),await new Promise(M=>{n.fin=M,n.nodo.port.postMessage(0),setTimeout(M,400)}),n.fin=null,n.cerrado=!0;try{await n.com.acabar()}catch{}
n.mide.pico.length=n.mide.fuerza.length=Math.min(n.mide.pico.length,n.tam.length),$(n),n.p.tramos[n.p.tramos.length-1][1]=n.van,n.p.tramos=mr(n.p.tramos),n.p.tramos.length||(n.p.tramos=[[0,0]]),n.quitado=[],await n.cola,
n.lista=!0,ua(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}let x=!1;async function O(){if(!x){x=!0,ua();try{await ie()}finally{x=!1,ua()}}}async function ie(){let n=u;if(!n||!n.pausa||
!n.lista)return;he(),e.faltar("");let M=e.yo();if(!M.mudo&&(!M.flujo||Date.now()-M.conSenal>1500)&&!await e.abrirMic(!0))return u!==n?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra\
 vez, o toca «Seguir» y graba solo con música."));if(u!==n)return;let B=n.tam.length,ne=n.mide=ko(n.p.f,n.p.hz);ne.pico=new Array(B).fill(0),ne.fuerza=new Array(B).fill(0),V(n),n.p.tramos.push([B,B]),n.pausa=n.lista=n.
cerrado=!1,n.mal="",n.quitado=[],e.motor(),n.nodo.port.postMessage(1),n.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),n.cancion=!1,e.despierta(),e.pintar(),ua()}function K(n){let M=u;if(!M||!M.lista)return;he();let B=Math.
round(n/wt(M.p.f,M.p.hz)),ne=M.p.tramos,J=hn(ne);M.quitado.push(ne),M.p.tramos=Do(ne,0,Math.max(0,J-B)),M.p.tramos.length||(M.p.tramos=[[0,0]]),k.pieza(Object.assign({},M.p)).catch(()=>{}),ua(),e.pintar()}function ye(){let n=u;
!n||!n.quitado.length||(he(),n.p.tramos=n.quitado.pop(),k.pieza(Object.assign({},n.p)).catch(()=>{}),ua(),e.pintar())}async function We(){let n=u;if(!n)return;if(e.despide()){e.despideYa();return}if(await C(),u!==n)return;
let M=h(),B=()=>{e.cerrarHoja(),Ve(n)};if(M>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${bn(M)}</b>. Ya está guardada en este equipo.</p>${e.hayDespedida()?"<p>Con <b>Despedirme</b> se graba tu música de despe\
dida y termina sola.</p>":""}`,[["Seguir grabando",()=>{e.cerrarHoja(),O()}]].concat(e.hayDespedida()?[["Terminar ya",B],["Despedirme",()=>{e.cerrarHoja(),oa(n)},"fuerte"]]:[["Sí, terminar",B,"fuerte"]]));return}Ve(n)}async function oa(n){
e.voz(!0),await O(),u===n&&!n.pausa&&e.despedirse(async()=>{u===n&&(await C(),u===n&&Ve(n))})}async function Ve(n){he(),u=null,e.atras.cerrar(te);try{n.de.disconnect(n.nodo),n.nodo.disconnect(),n.nada.disconnect()}catch{}
n.com.cerrar();let M=hn(n.p.tramos)*wt(n.p.f,n.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),ua(),M<.5){await k.borrar(n.p.id),e.contarle("No quedó nada grabado.");return}n.p.estado=
"lista",n.p.tipo=M<=pr?"jingle":"programa",await k.pieza(n.p).catch(()=>{}),await ta(),ge(n.p)}function Ee(){!u||u.pausa||e.sigueFuera()||(u.sola=!0,C())}function de(){!u||!u.sola||(u.sola=!1,e.contarle(u.corto?"Otra apl\
icación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0),u.corto=
!1)}function Re(){!u||u.pausa||(u.sola=u.corto=document.hidden,C(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let Z=null;function he(){
let n=Z;if(n){Z=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect(),n.l.disconnect()}catch{}URL.revokeObjectURL(n.u),ua()}}function Fe(n,M,B,ne,J){he();let d=e.motor(),S=new Audio(URL.createObjectURL(n)),ue=d.createGain(),
pe=d.createDynamicsCompressor();pe.threshold.value=-2,pe.knee.value=0,pe.ratio.value=20,pe.attack.value=.002,pe.release.value=.1,ue.gain.value=Math.pow(10,(ne||0)/20),d.createMediaElementSource(S).connect(ue),ue.connect(
pe),pe.connect(e.casa());let ke=Z={a:S,g:ue,l:pe,u:S.src,t:0},Pe=()=>{Z===ke&&(he(),J&&J(null))};return S.onended=S.onerror=Pe,S.onloadedmetadata=()=>{M>0&&(S.currentTime=M)},ke.t=setInterval(()=>{Z===ke&&(S.currentTime>=
B-.02&&S.currentTime>M?Pe():J&&J(S.currentTime))},40),S.play().catch(Pe),ua(),ke}async function ae(n){let M=await k.trozos(n.id);if(!M.length&&n.n>0&&(await new Promise(ze=>setTimeout(ze,400)),M=await k.trozos(n.id),!M.length))
throw new Error("no se pudo leer");let B=[],ne=[],J=[],d=[];for(let ze of M){d.push(B.length);for(let De=0;De<ze.tam.length;De++)B.push(ze.tam[De]),ne.push(ze.pico[De]),J.push(ze.fuerza[De])}let S=mr(n.tramos.map(([ze,De])=>[
Math.min(ze,B.length),Math.min(De,B.length)]));!S.length&&B.length&&(S=n.tramos=[[0,B.length]]);let ue=ze=>[].concat(...S.map(([De,je])=>ze.slice(De,je))),pe=-1,ke=null,Pe=null;async function*Je(ze,De){let je=Math.max(0,
d.findIndex((ia,s)=>ze<(s+1<d.length?d[s+1]:B.length)));for(let ia=ze;ia<De;ia++){for(;je+1<d.length&&ia>=d[je+1];)je++;if(pe!==je){ke=new Uint8Array(await M[je].b.arrayBuffer()),Pe=[0];for(let v of M[je].tam)Pe.push(Pe[Pe.
length-1]+v);pe=je}let s=ia-d[je];yield ke.subarray(Pe[s],Pe[s+1])}}function He(ze){let De=[];for(let[je,ia]of ze)M.forEach((s,v)=>{let R=Math.max(je,d[v]),ee=Math.min(ia,d[v]+s.tam.length);if(ee<=R)return;let ve=0,Ie=0;
for(let se=0;se<ee-d[v];se++)se<R-d[v]&&(ve+=s.tam[se]),Ie+=s.tam[se];De.push(s.b.slice(ve,Ie))});return De}return{p:n,tam:B,tramos:S,pico:ue(ne),fuerza:ue(J),cuadros:Je,partes:He,seg:wt(n.f,n.hz)}}let oe=n=>({titulo:n.titulo||
Ne(n),artista:n.tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:n.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(n.creada-new Date(n.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function we(n,M,B){
let{f:ne,hz:J,desc:d}=n.p;if(ne==="m4a")return Lo({hz:J,desc:d,tam:[].concat(...M.map(([ue,pe])=>n.tam.slice(ue,pe))),partes:n.partes(M),d:B});let S=[];for(let[ue,pe]of M)for await(let ke of n.cuadros(ue,pe))S.push(ke.slice());
return zo({hz:J,desc:d,cuadros:S,d:B})}async function Ge(n,M,B,ne,J){let d=Do(n.tramos,M,B),S=oe(n.p),{f:ue,hz:pe,desc:ke}=n.p;if(Math.abs(ne)<1.2)return we(n,d,S);let Pe=await dr({f:ue,hz:pe,desc:ke,tramos:d,gana:Math.pow(
10,ne/20),cuadros:n.cuadros,alir:J});return ue==="m4a"?Lo({hz:pe,desc:Pe.desc||ke,tam:Pe.tam,partes:Pe.datos,d:S}):zo({hz:pe,desc:Pe.desc||ke,cuadros:Pe.datos,d:S})}let Ne=n=>{let M=new Date(n.creada),B=M.toLocaleDateString(
"es-US",{day:"numeric",month:"long"});return n.tipo==="jingle"?"Jingle del "+B+", "+M.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+B},ce=null,
Le=0,H=0,Y=0,Qe=new Map,Q=null,Te=0;a("ficha").addEventListener("click",n=>{Date.now()-Te<450&&(Te=Date.now(),n.stopPropagation(),n.preventDefault())},!0);async function ge(n){n.tipo||(n.tipo=hn(n.tramos)*wt(n.f,n.hz)<=pr?
"jingle":"programa");let M;try{M=await ae(n)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(ce=M,Q=null,!ce.pico.length){ce=null,
e.contarle("Esa grabación está vacía."),await k.borrar(n.id),ta();return}n.silencio==null&&(n.silencio=!0),n.pareja==null&&(n.pareja=!0),n.mano==null&&(n.mano=!0),Y=0,n.corte?[Le,H]=n.corte:$e(),a("f-nombre").value=n.
titulo||Ne(n),a("ficha").hidden=!1,Te=Date.now(),e.tapar(!0),e.atras.abrir(ca),a("f-cuerpo").scrollTop=0,la(),requestAnimationFrame(Se),a("f-x").focus({preventScroll:!0})}let $e=()=>{[Le,H]=ce.p.silencio?ur(ce.pico,ce.seg):
[0,ce.pico.length]},Ze=()=>{if(!ce.p.pareja)return 0;let n=jo(ce.fuerza,ce.seg,Le,H);return n<-60?0:Math.max(-12,Math.min(18,tl-n))};function da(){if(!a("ficha").hidden){if(he(),ce){ce.p.titulo=a("f-nombre").value.trim();
let n=Qe.get(ce.p.id);(!n||n.mal)&&k.pieza(ce.p).catch(()=>{})}ce=null,Q=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(ca)}}function ca(){let n=ce&&Qe.get(ce.p.id);da(),(!n||n.mal)&&e.contarle("Quedó solo en este \
equipo. Para que suene en la radio, ábrela en «Mis programas» y guárdala.",!0)}function la(){if(!ce)return;let n=ce.p,M=Qe.get(n.id),B=(H-Le)*ce.seg;y(a("f-dura")," de "+bn(B)),y(a("f-va"),bn(Math.max(0,Y-Le)*ce.seg)),
a("f-silen").checked=n.silencio,a("f-pareja").checked=n.pareja,a("f-suena").checked=!!n.suena,a("f-mano").checked=!!n.mano,a("f-jingle").hidden=n.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("fich\
a").querySelectorAll("[data-tipo]").forEach(ue=>ue.setAttribute("aria-pressed",String(ue.dataset.tipo===n.tipo))),a("f-oye").innerHTML=Z?o.pausa:o.play;let ne=ce.pico.length;[["f-de",Le],["f-a",H]].forEach(([ue,pe])=>{let ke=a(
ue);ke.style.left=pe/ne*100+"%",ke.setAttribute("aria-valuemin",0),ke.setAttribute("aria-valuemax",Math.round(ne*ce.seg)),ke.setAttribute("aria-valuenow",Math.round(pe*ce.seg)),ke.setAttribute("aria-valuetext",bn(pe*ce.seg))}),
a("f-aqui").style.left=Math.max(Le,Y)/ne*100+"%";let J=!!M&&!M.mal;a("f-cuerpo").dataset.ocupada=String(J);let d=a("f-guarda");d.disabled=J,y(d,J?"Guardando…":M?"Intentar otra vez":"Guardar en la radio");let S=a("f-dic\
e");S.hidden=!M,M&&(y(S,M.t),S.dataset.tono=M.mal?"mal":""),a("f-prog").hidden=!J,J&&(a("f-prog").firstChild.style.transform=`scaleX(${M.n||0})`)}function Se(){if(!ce)return;let n=a("f-pinta"),M=n.clientWidth,B=n.clientHeight,
ne=Math.min(window.devicePixelRatio||1,2),J=n.getContext("2d");n.width=M*ne,n.height=B*ne,J.setTransform(ne,0,0,ne,0,0);let d=ce.pico.length,S=Math.max(1,Math.floor(M/4)),ue=d/S;for(let pe=0;pe<S;pe++){let ke=0;for(let He=Math.
floor(pe*ue);He<Math.max(Math.floor(pe*ue)+1,Math.floor((pe+1)*ue))&&He<d;He++)ce.pico[He]>ke&&(ke=ce.pico[He]);let Pe=Math.max(2,Math.pow(Math.max(0,(qo(ke)+48)/48),1.3)*(B-8)),Je=(pe+.5)*ue;J.fillStyle=Je>=Le&&Je<=H?"#\
ffb347":"rgba(251,238,214,.2)",J.fillRect(pe*4+.5,(B-Pe)/2,3,Pe)}}let i=()=>{ce.p.corte=[Le,H],Y=Math.max(Le,Math.min(H,Y)),la(),Se()};function U(n,M){let B=Math.max(1,Math.round(.4/ce.seg));M=Math.round(Math.max(0,Math.
min(ce.pico.length,M))),n==="f-de"?Le=Math.min(M,H-B):H=Math.max(M,Le+B),Le=Math.max(0,Le),he(),i()}["f-de","f-a"].forEach(n=>{let M=a(n);M.addEventListener("pointerdown",B=>{if(!ce||B.button)return;B.preventDefault(),M.
focus({preventScroll:!0});try{M.setPointerCapture(B.pointerId)}catch{}let ne=a("f-onda").getBoundingClientRect(),J=S=>U(n,(S.clientX-ne.left)/ne.width*ce.pico.length),d=()=>{M.removeEventListener("pointermove",J)};M.addEventListener(
"pointermove",J),M.addEventListener("pointerup",d,{once:!0}),M.addEventListener("pointercancel",d,{once:!0})}),M.addEventListener("keydown",B=>{let ne={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[B.key];!ce||!ne||(B.
preventDefault(),U(n,(n==="f-de"?Le:H)+ne/ce.seg))})}),a("f-onda").addEventListener("click",n=>{if(!ce||n.target.closest(".cb-tope"))return;let M=a("f-onda").getBoundingClientRect();Y=Math.max(Le,Math.min(H,(n.clientX-M.
left)/M.width*ce.pico.length));let B=!!Z;he(),la(),B&&_()});async function _(){if(!ce)return;if(Z){he(),la();return}let n=ce;Q||(Q=await we(n,n.tramos,{})),ce===n&&((Y<Le||Y>=H-2)&&(Y=Le),Fe(Q,Y*n.seg,H*n.seg,Ze(),M=>{ce===
n&&(Y=M==null?Le:M/n.seg,la())}),la())}a("f-oye").onclick=_,a("f-desde").onclick=()=>ce&&U("f-de",Y),a("f-hasta").onclick=()=>ce&&U("f-a",Y),a("f-silen").onchange=n=>{ce.p.silencio=n.target.checked,he(),$e(),i(),n.target.
checked&&(ce.p.corte=null)},a("f-pareja").onchange=n=>{ce.p.pareja=n.target.checked,he(),la()},a("f-suena").onchange=n=>{ce.p.suena=n.target.checked},a("f-mano").onchange=n=>{ce.p.mano=n.target.checked},a("ficha").querySelectorAll(
"[data-tipo]").forEach(n=>{n.onclick=()=>{let M=a("f-nombre"),B=Ne(ce.p);ce.p.tipo=n.dataset.tipo,(!M.value.trim()||M.value===B)&&(M.value=Ne(ce.p)),la()}}),a("f-nombre").oninput=n=>{ce&&(ce.p.titulo=n.target.value.trim())},
a("f-x").onclick=()=>ca(),window.addEventListener("resize",()=>{ce&&Se()}),a("f-guarda").onclick=()=>{ce.p.titulo=a("f-nombre").value.trim()||Ne(ce.p),qe(ce,Le,H,Ze())},a("f-baja").onclick=async()=>{let n=ce,M=Ze(),B=Le,
ne=H;ce.p.titulo=a("f-nombre").value.trim()||Ne(ce.p),y(a("f-baja"),"Preparando…");try{let J=await Ge(n,B,ne,M),d=document.createElement("a");d.href=URL.createObjectURL(J),d.download=n.p.titulo.replace(/[\\/:*?"<>|]+/g,
" ").trim()+(n.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}y(a("f-baj\
a"),"Descargar")};let X=(n,M)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),ce&&ce.p.id===n.id){let B=k;da(),await B.
borrar(n.id)}else await k.borrar(n.id);await ta(),M&&M()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>X(ce.p),a("f-otra").onclick=()=>X(ce.p,()=>{ga("grabar"),F()});async function qe(n,M,B,ne){let J=n.
p;if(Qe.has(J.id)&&!Qe.get(J.id).mal)return;let d={t:"Preparando el sonido…",n:0,mal:!1};Qe.set(J.id,d),k.pieza(J).catch(()=>{}),he();let S="",ue=(pe,ke)=>{d.t=pe,d.n=ke,ce&&ce.p.id===J.id&&la(),e.programas().pintar()};
ue(d.t,0);try{d.blob||(d.blob=await Ge(n,M,B,ne,He=>ue("Preparando el sonido… "+Math.round(He*100)+" %",He*.3)));let pe=e.programas(),ke=(B-M)*n.seg,Pe=await pe.subir({blob:d.blob,tipo:J.tipo,titulo:J.titulo,artista:oe(
J).artista,creada:J.creada,ext:J.f,segundos:ke,alir:(He,ze)=>ue(ze||"Subiendo a la radio… "+Math.round(He*100)+" %",.3+He*.7)});e.guardada({creada:J.creada,id:Pe.id,s:ke}),J.tipo==="jingle"&&(J.suena&&await pe.entreCanciones(
Pe,!0).catch(()=>{S=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),J.mano&&e.mesa().ponerSep({id:Pe.id,t:J.titulo,a:"Tuyo",s:Math.round(ke),k:""}));let Je=ce&&ce.p.id===J.id;Je&&da(),await k.borrar(J.
id),Qe.delete(J.id),await ta(),pe.guardado(Pe,J,Je&&!e.yo().aire,S)}catch(pe){d.mal=!0,ue(pe&&pe.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salv\
o aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),pe&&pe.cerrada&&e.programas().entrar()}}
let Ce=0;async function ta(){let n=await k.piezas(),M=Date.now(),B=!1;for(let ne of n)if(ne.estado==="graba"&&!(u&&u.p.id===ne.id)){if(M-ne.late<2e4){clearTimeout(Ce),Ce=setTimeout(ta,21e3);continue}ne.estado="lista",ne.
cortada=B=!0,await k.pieza(ne).catch(()=>{})}return B&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),l=n.filter(ne=>ne.estado==="lista").sort((ne,J)=>J.creada-
ne.creada),e.programas().pintar(),ua(),l}function ga(n){m=n,document.getElementById("cb").dataset.para=n,a("para").querySelectorAll("[data-para]").forEach(M=>M.setAttribute("aria-pressed",String(M.dataset.para===n))),e.faltar(
""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(n=>{n.onclick=()=>ga(n.dataset.para)});function ua(){let n=u,M=a("g-pausa");if(M.hidden=!n,a("pausa").hidden=!n||!n.pausa||!n.lista,!n)return;let B=String(
n.pausa);M.dataset.cerrado!==B&&(M.dataset.cerrado=B,M.firstChild.innerHTML=n.pausa?o.punto:o.pausa),y(M.querySelector("b"),n.pausa?"Seguir":"Grabando"),y(M.querySelector("small"),n.pausa?"Llevas "+bn(Math.floor(h())):"T\
oca para pausar"),M.disabled=x||n.pausa&&!n.lista,a("g-dev").hidden=!n.quitado.length;let ne=a("g-oir");ne.dataset.va!==String(!!Z)&&(ne.dataset.va=String(!!Z),ne.innerHTML=(Z?o.pausa:o.play)+(Z?"Parar":"Oír el final"))}
a("g-pausa").onclick=()=>L(),a("g-dev").onclick=ye,a("pausa").querySelectorAll("[data-quita]").forEach(n=>{n.onclick=()=>K(Number(n.dataset.quita))}),a("g-oir").onclick=async()=>{let n=u;if(!n||!n.lista)return;if(Z){he();
return}let M=await ae(n.p),B=M.pico.length,ne=Math.max(0,B-Math.round(8/M.seg)),J=await we(M,Do(M.tramos,ne,B),{});u===n&&n.pausa&&Fe(J,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&h()>al){let n=u;e.contarle("Llegaste a tr\
es horas: la grabación se cerró sola. Está a salvo.",!0),C().then(()=>{u===n&&Ve(n)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),k.pieza(Object.assign({},u.p)).catch(()=>{}))},1e3),ta(),ua();let L=()=>u&&
u.pausa?O():C();return{empezar:F,terminar:We,alternar:L,sale:Ee,vuelve:de,corte:Re,refrescar:ta,dura:h,abrir:n=>{let M=l.find(B=>B.id===n);M&&ge(M)},borrar:X,para:()=>m,elegir:ga,graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a(
"ficha").hidden,oyendo:()=>Z&&ce?{t:a("f-nombre").value.trim()||"Tu grabación",alterna:_}:null,subiendo:()=>[...Qe.values()].some(n=>!n.mal),tecla:n=>n.key!=="Escape"||a("ficha").hidden?!1:(ca(),!0),piezas:()=>l.map(n=>({
id:n.id,t:n.titulo||Ne(n),creada:n.creada,s:(n.corte?n.corte[1]-n.corte[0]:hn(n.tramos))*wt(n.f,n.hz),cortada:!!n.cortada,trabajo:Qe.get(n.id)||null})),pintar:ua,_:()=>({para:m,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.
pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:ce&&{a:Le,b:H,n:ce.pico.length,gana:Ze(),volumen:jo(ce.fuerza,ce.seg,Le,H)},piezas:l.length,sinDisco:k.sinDisco()})}}var wr=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
ess([s]){if(!this.va)return!0;const t=s[0],h=s[1],a=t?t.length:128;for(let i=0;i<a;i++){if(this.junta[this.i++]=t?h?(t[i]+h[i])/2:t[i]:0,this.i<this.junta.length)continue;const e=this.junta;this.junta=new Float32Array(e.\
length),this.i=0,this.port.postMessage(e,[e.buffer])}return!0}}const GUARDA=1<<17;class Suena extends AudioWorkletProcessor{constructor(){super(),this.b=new Float32Array(GUARDA),this.llega=0,this.va=0,this.colchon=sample\
Rate*.14,this.suena=!1,this.sube=0,this.bien=0,this.salto=-1,this.cruce=0,this.port.onmessage=({data:s})=>{for(let t=0;t<s.length;t++)this.b[this.llega++&GUARDA-1]=s[t];this.llega-this.va>GUARDA-4096&&(this.va=this.llega\
-this.colchon)}}process(s,[t]){const h=t[0],a=GUARDA-1,i=this.llega-this.va;if(!this.suena){if(i<this.colchon)return!0;this.suena=!0,this.sube=0}this.cruce<=0&&i>this.colchon*2+sampleRate*.06&&(this.salto=this.llega-Math\
.round(this.colchon),this.cruce=1);for(let e=0;e<h.length;e++){const r=this.llega-this.va;if(r<1){this.colchon=Math.min(sampleRate*.6,this.colchon*1.35),this.suena=!1,this.bien=0,this.cruce=0;break}let o=this.b[this.va++\
&a];this.cruce>0&&(o=o*this.cruce+this.b[this.salto++&a]*(1-this.cruce),this.cruce-=1/480,this.cruce<=0&&(this.va=this.salto)),this.sube=Math.min(1,this.sube+.005),h[e]=o*Math.min(this.sube,r/200)}return this.bien+=h.len\
gth,this.bien>sampleRate*20&&(this.bien=0,this.colchon=Math.max(sampleRate*.1,this.colchon*.9)),!0}}registerProcessor("af-toma",Toma),registerProcessor("af-suena",Suena);
`;var On=40,Xt=48e3,xo=24e3,Tr={codec:"opus",sampleRate:Xt,numberOfChannels:1,bitrate:48e3,opus:{frameDuration:On*1e3}},Er=null,Mr=()=>Er||(Er=(async()=>{if(typeof AudioWorkletNode!="function")return 0;try{if(!("userAgentD\
ata"in navigator)||typeof AudioEncoder!="function"||typeof AudioDecoder!="function")return 1;let[e,a]=await Promise.all([AudioEncoder.isConfigSupported(Tr),AudioDecoder.isConfigSupported({codec:"opus",sampleRate:Xt,numberOfChannels:1})]);
return e.supported&&a.supported?2:1}catch{return 1}})()),Cr=e=>{let a=new Uint8Array(4+e.datos.length);return a.set([1,e.opus?1:0,e.n,e.cuenta&255]),a.set(e.datos,4),a},kr=e=>e.length<5||e[0]!==1||e[1]>1?null:{opus:e[1]===
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},_n=256;function qr(e,a){let o=e/a;if(o===1)return m=>m;let w=Math.min(1,a/e)*.9,f=Math.ceil(10/w),k=new Float32Array(2*f*(_n+1));for(let m=0;m<=_n;m++)for(let p=0;p<2*f;p++){let l=p-
f+1-m/_n,b=Math.PI*w*l;k[m*2*f+p]=Math.abs(l)<f?w*(b?Math.sin(b)/b:1)*(.5+.5*Math.cos(Math.PI*l/f)):0}let y=new Float32Array(f-1),u=f-1;return m=>{let p=new Float32Array(y.length+m.length);p.set(y),p.set(m,y.length);let l=new Float32Array(
Math.max(0,Math.ceil((p.length-f-u)/o)));for(let F=0;F<l.length;F++){let E=u+F*o,q=Math.floor(E),T=Math.round((E-q)*_n)*2*f,fe=q-f+1,te=0;for(let V=0;V<2*f;V++)te+=p[fe+V]*k[T+V];l[F]=te}let b=u+l.length*o,I=Math.floor(b)-
f+1;return y=p.slice(I),u=b-I,l}}var jr=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),rl=[-1,-1,-1,-1,2,4,6,8];function Lr(e,a){let o=jr[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+rl[a&7]))}function sl(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let f=jr[a.i],k=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,y=0;k<0&&(y=8,k=-k),k>=f&&(y|=4,k-=f),k>=f>>1&&(y|=2,k-=f>>1),k>=f>>2&&(y|=1),Lr(a,y),o[3+(w>>1)]|=w&1?y<<4:y}return o}function ll(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let f=e[3+(w>>1)];Lr(a,w&1?f>>4:f&15),o[w]=a.v/32768}return o}var Sr=null,Ar=null,zr=e=>(Ar!==
e&&(Ar=e,Sr=e.audioWorklet.addModule(URL.createObjectURL(new Blob([wr],{type:"text/javascript"})))),Sr);async function Dr(e,a,o){await zr(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),f={v:0,i:0},k=!1,y=!1,u=null,m=!1,p=0,l=null,b=new Float32Array(0),I=()=>{l=qr(e.sampleRate,y&&!m?Xt:xo),b=new Float32Array(0)};return w.port.onmessage=({data:F})=>{if(!k||!l)return;let E=y&&!m,q=(E?Xt:xo)*On/1e3,
T=l(F),fe=new Float32Array(b.length+T.length);fe.set(b),fe.set(T,b.length);let te=0;for(;te+q<=fe.length;te+=q){let V=fe.slice(te,te+q);if(!E){o({opus:!1,datos:sl(V,f)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:le=>{let $=new Uint8Array(le.byteLength);le.copyTo($),k&&o({opus:!0,datos:$})},error:()=>{m=!0,I()}}),u.configure(Tr));let G=new AudioData({format:"f32-planar",sampleRate:Xt,numberOfFrames:q,numberOfChannels:1,timestamp:p+=
On*1e3,data:V});u.encode(G),G.close()}b=fe.slice(te)},a.connect(w),w.connect(e.destination),{pon(F,E){F===k&&E===y||(y=E,k=F,F&&I(),w.port.postMessage(F))},quita(){k=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),u&&u.state!=="closed"&&u.close()}}}async function xr(e,a){await zr(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},f=null,k=0;o.connect(a);let y=(u,m)=>{let p=(w[m]||
(w[m]=qr(m,e.sampleRate)))(u);o.port.postMessage(p,[p.buffer])};return{llega(u){if(!u.opus)return y(ll(u.datos),xo);typeof AudioDecoder=="function"&&((!f||f.state!=="configured")&&(f=new AudioDecoder({output:m=>{let p=new Float32Array(
m.numberOfFrames),l=m.sampleRate;m.copyTo(p,{planeIndex:0,format:"f32-planar"}),m.close(),y(p,l)},error:()=>{}}),f.configure({codec:"opus",sampleRate:Xt,numberOfChannels:1})),f.decode(new EncodedAudioChunk({type:"key",timestamp:k+=
On*1e3,data:u.datos})))},quita(){o.disconnect(),f&&f.state!=="closed"&&f.close()}}}var cl={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},ul=1500,dl=12e3;function fl(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
f=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),k=f.exec(e),y={};(k&&k[1]||"").split(";").forEach(m=>{let[p,l]=m.trim().split("=");p&&(y[p]=l)}),Object.assign(y,a);let u="a=fmtp:"+w+" "+Object.keys(y).map(m=>m+"="+y[m]).join("\
;");return k?e.replace(f,u):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+u)}var pl={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Pr(e){let a=new Map,o=new Map,w=new Set,f=i=>o.set(i.id,{aire:i.aire,vol:i.vol}),k=null,y=null,u=!1,m=0,p=0,l=0,b=!0,I=0,F=!1,E=!1,q=null,T="",fe=0,te=Array.
from(crypto.getRandomValues(new Uint8Array(8)),i=>i.toString(16).padStart(2,"0")).join(""),V=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",G=i=>{y&&y.readyState===1&&y.send(JSON.stringify(i))},le=(i,U)=>G({t:"r",a:i,
r:U}),$=()=>[...a.values()].filter(i=>i.dentro);function h(i){i&&k&&i.codigo===k.codigo&&y||(k=i,F=!1,C(),i&&x(),e.cambio())}function C(){clearTimeout(l);let i=y;if(y=null,u=!1,i){i.onclose=i.onmessage=null;try{i.close()}catch{}}}
async function x(i){if(clearTimeout(l),!k||(I=await Mr(),!k||y))return;let U;try{U=new WebSocket(V())}catch{return O()}y=U,U.binaryType="arraybuffer",p=Date.now(),U.onopen=()=>G({t:"hola",soy:"cabina",codigo:k.codigo,llave:k.
llave,equipo:te,toma:!!i,dentro:$().map(_=>_.id)}),U.onmessage=({data:_})=>{if(p=Date.now(),y!==U||_===".")return;if(typeof _!="string"){$e(new Uint8Array(_));return}let X;try{X=JSON.parse(_)}catch{return}ie(X)},U.onclose=
_=>{y===U&&(y=null,u=!1,!F&&k&&O(_.code===1012?250:0),e.cambio())}}let O=i=>{clearTimeout(l),l=setTimeout(x,i||Math.min(15e3,500*Math.pow(1.8,m++)))};function ie(i){if(i.t==="hola")u=!0,m=0,b=i.pagina,oa(!0),ye="",$().forEach(
U=>{U.dicho=""}),e.cambio();else if(i.t==="gente")Ve(i.gente);else if(i.t==="salio")Z(i.id,"se fue");else if(i.t==="pagina")b=i.si;else if(i.t==="r"){let U=a.get(i.de);U&&Q(U,i.r||{})}else i.t==="no"&&(i.porque==="hay-ot\
ra"||i.porque==="otra"?(F=!0,i.porque==="otra"&&[...a.keys()].forEach(U=>Z(U,""))):(k=null,e.vencida()),e.cambio())}let K=null,ye="",We=()=>$().length>0||e.yo().fase!=="lista";function oa(i){let U=We();(i||U!==K)&&(K=U,G(
{t:"ocupada",si:U}))}function Ve(i){let U=new Set(i.map(_=>_.id));i.forEach(_=>{let X=a.get(_.id),qe=!X,Ce=o.get(_.id)||{aire:!0,vol:100};if(w.has(_.id)){if(_.dentro){G({t:"saca",id:_.id});return}w.delete(_.id)}X||(X={id:_.
id,desde:Date.now(),dentro:!1,aire:Ce.aire,vol:Ce.vol,mic:!0,mano:!1,pantalla:!0,camara:!1,n:_.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,ms:0},a.set(_.id,X)),Object.assign(X,{n:_.n,nombre:_.
nombre,aparato:_.aparato,r:_.r,ausente:0}),_.dentro&&!X.dentro?de(X):qe&&e.llego(X)}),a.forEach(_=>{U.has(_.id)||(_.dentro?_.ausente||(_.ausente=Date.now()):a.delete(_.id))}),e.cambio()}function Ee(i){let U=a.get(i);if(!(!U||
U.dentro)){if($().length>=4){e.lleno();return}w.delete(i),G({t:"deja",id:i}),de(U),e.cambio()}}function de(i){i.dentro=!0,i.sin=Date.now(),e.motor(),he(i),oa(),e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota(
"invitado-mic",{id:i.id,n:i.nombre,si:!1}),!i.pc&&(ce(i),Ze())}function Re(i){u?G({t:"saca",id:i}):w.add(i),o.delete(i),Z(i,"")}function Z(i,U){let _=a.get(i);if(_){if(a.delete(i),Ge(_),_.dentro){e.anota("invitado",{id:_.
id,n:_.nombre,si:!1}),e.anota("invitado-habla",{id:_.id,n:_.nombre,s:Math.round(_.hablo/1e3)}),_.dentro=!1,U&&e.seFue(_);let X=_.son;X&&(X.suave(X.vol,0,.05),setTimeout(()=>{[X.entra,X.grave,X.pareja,X.vol,X.puerta,X.fuera,
X.mezcla,X.limite].forEach(qe=>{try{qe.disconnect()}catch{}}),a.forEach(qe=>{if(qe.son)try{X.vol.disconnect(qe.son.mezcla)}catch{}}),ge(_);try{e.nodos().maestro.disconnect(X.fuera)}catch{}try{e.nodos().intimo.disconnect(
X.mezcla)}catch{}X.velo&&(X.velo.srcObject=null)},300))}$().length||(q&&Se(!1),E&&e.solo(_)),oa(),Ze(),e.cambio()}}function he(i){if(i.son)return;let U=e.nodos(),{ctx:_}=U,X=i.son={entra:U.G(1),grave:_.createBiquadFilter(),
pareja:_.createDynamicsCompressor(),vol:U.G(i.vol/100),puerta:U.G(0),fuera:U.G(1),mezcla:U.G(1),limite:U.limitador(),mide:_.createAnalyser(),porPagina:U.G(1),porDirecto:U.G(1),suave:(qe,Ce,ta=.03)=>qe.gain.setTargetAtTime(
Ce,_.currentTime,ta)};X.grave.type="highpass",X.grave.frequency.value=80,X.pareja.threshold.value=-26,X.pareja.knee.value=14,X.pareja.ratio.value=3,X.pareja.attack.value=.005,X.pareja.release.value=.25,X.mide.fftSize=1024,
X.porDirecto.connect(X.entra),X.porPagina.connect(X.entra),X.entra.connect(X.grave),X.grave.connect(X.pareja),X.pareja.connect(X.vol),X.vol.connect(X.mide),X.vol.connect(X.puerta),X.puerta.connect(U.bus),X.vol.connect(U.
casa),U.maestro.connect(X.fuera),X.fuera.connect(X.mezcla),U.intimo.connect(X.mezcla),X.mezcla.connect(X.limite),a.forEach(qe=>{qe!==i&&qe.son&&qe.dentro&&(X.vol.connect(qe.son.mezcla),qe.son.vol.connect(X.mezcla))}),X.sale=
_.createMediaStreamDestination(),X.limite.connect(X.sale),Fe()}function Fe(){let i=e.nodos(),U=e.yo();i&&($().forEach(_=>{let X=_.son;X&&(X.suave(X.puerta,_.aire&&!E?1:0,.015),X.suave(X.fuera,E?.3:1,.2))}),i.intimo.gain.
setTargetAtTime(E||U.fase==="lista"&&U.mudo?1:0,i.ctx.currentTime,.015),i.musica.gain.setTargetAtTime(E?.3:1,i.ctx.currentTime,.2))}function ae(i){E!==i&&(E=i,Fe(),e.anota("privado",{si:i}),Ze(),e.cambio())}function oe(i,U){
let _=a.get(i);!_||_.aire===U||(_.aire=U,f(_),Fe(),e.anota("invitado-mic",{id:i,n:_.nombre,si:U}),Ze(),e.cambio())}function we(i,U){let _=a.get(i);_&&(_.vol=U,f(_),_.son&&_.son.suave(_.son.vol,U/100))}function Ge(i){let U=i.
pc;if(i.pc=null,i.directo=!1,clearTimeout(i.reloj),i.reloj=0,U){U.onconnectionstatechange=U.ontrack=U.onicecandidate=null;try{U.close()}catch{}}if(i.src){try{i.src.disconnect()}catch{}i.src=null}i.cuadros=null,Ne(i)}function Ne(i){
let U=i.camara&&i.cuadros||null;i.imagen!==U&&(i.imagen=U,e.cambio())}function ce(i){if(Ge(i),!i.dentro||!u)return;let U=i.intentos=i.intentos%9e3+1,_=i.son,X;try{X=new RTCPeerConnection(cl)}catch{return}i.pc=X,i.intento=
U,i.espera=[],i.lista=!1,i.naciste=Date.now(),X.onicecandidate=ta=>{ta.candidate&&i.pc===X&&le(i.id,{k:"camino",n:U,c:ta.candidate.toJSON()})},X.ontrack=({track:ta})=>{let ga=new MediaStream([ta]);if(ta.kind==="audio"){if(_.
velo||(_.velo=new Audio,_.velo.muted=!0),_.velo.srcObject=ga,_.velo.play().catch(()=>{}),i.src)try{i.src.disconnect()}catch{}i.src=e.nodos().ctx.createMediaStreamSource(ga),i.src.connect(_.porDirecto)}else i.cuadros=ga,Ne(
i)},X.onconnectionstatechange=()=>{if(i.pc!==X)return;let ta=X.connectionState;ta==="connected"?(clearTimeout(i.reloj),i.falla=0,Y(i,!0)):ta==="disconnected"?(Y(i,!1),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===
X&&X.connectionState!=="connected"&&ce(i)},2500)):ta==="failed"&&(Y(i,!1),Le(i))};let qe=X.addTransceiver(_.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[_.sale.stream]}),Ce=X.addTransceiver("video",{direction:"\
sendrecv"});i.video=Ce.sender,q&&Ce.sender.replaceTrack(q.getVideoTracks()[0]).catch(()=>{}),X.createOffer().then(ta=>X.setLocalDescription(ta)).then(()=>{i.pc===X&&le(i.id,{k:"oferta",n:U,sdp:fl(X.localDescription.sdp,pl)})}).
catch(()=>Le(i)),H(qe.sender,128e3,"high"),H(Ce.sender,45e4,"low"),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===X&&X.connectionState!=="connected"&&Le(i)},dl)}function Le(i){clearTimeout(i.reloj),i.falla=(i.falla||
0)+1,i.reloj=setTimeout(()=>{a.get(i.id)===i&&i.dentro&&!i.directo&&ce(i)},Math.min(6e4,1e3*Math.pow(2,i.falla)))}async function H(i,U,_){try{let X=i.getParameters();(!X.encodings||!X.encodings.length)&&(X.encodings=[{}]),
Object.assign(X.encodings[0],{maxBitrate:U,priority:_,networkPriority:_}),await i.setParameters(X)}catch{}}function Y(i,U){i.directo!==U&&(i.sin=Date.now()),i.directo=U;let _=i.son;_&&_.suave(_.porPagina,U?0:1,.04),Te(i),
e.cambio()}function Qe(i,U){i.sordo!==!!U&&(i.sordo=!!U,i.dentro&&i.sordo&&e.sordo(i))}function Q(i,U){if(U.k==="respuesta"&&i.pc&&U.n===i.intento&&i.pc.signalingState==="have-local-offer"){let _=i.pc;_.setRemoteDescription(
{type:"answer",sdp:String(U.sdp)}).then(()=>{i.lista=!0,i.espera.splice(0).forEach(X=>_.addIceCandidate(X).catch(()=>{}))}).catch(()=>Le(i))}else if(U.k==="camino"&&i.pc&&U.n===i.intento)i.lista?i.pc.addIceCandidate(U.c).
catch(()=>{}):i.espera.length<60&&i.espera.push(U.c);else if(U.k==="otra")i.dentro&&Date.now()-(i.naciste||0)>2e3&&ce(i);else if(U.k==="soy")i.mic=U.mic!==!1,Qe(i,U.sordo),i.mano=!!U.mano,i.camara=!!U.camara,Ne(i),i.dicho=
"";else if(U.k==="mic")i.mic=!!U.si,Qe(i,U.sordo);else if(U.k==="mano")i.mano=!!U.si,i.mano&&e.mano(i);else if(U.k==="camara")i.camara=!!U.si,Ne(i);else if(U.k==="pantalla")i.pantalla=!!U.si;else return;e.cambio()}function Te(i){
let U=i.dentro&&!i.directo&&Date.now()-i.sin>ul&&u&&b&&i.r>0&&I>0;i.porPagina=U,U&&!i.toma&&(i.toma=1,Dr(e.nodos().ctx,i.son.limite,({opus:_,datos:X})=>{y&&y.readyState===1&&y.bufferedAmount<12e3&&y.send(Cr({opus:_,n:i.n,
cuenta:i.cuenta=(i.cuenta||0)+1,datos:X}))}).then(_=>{i.toma=_,Te(i)},()=>{i.toma=null})),i.toma&&i.toma.pon&&i.toma.pon(!!U,I===2&&i.r===2)}function ge(i){i.toma&&i.toma.quita&&i.toma.quita(),i.suelta&&i.suelta.quita&&i.
suelta.quita(),i.toma=i.suelta=null}function $e(i){let U=kr(i);if(!U)return;let _=null;a.forEach(X=>{X.n===U.n&&X.dentro&&(_=X)}),!(!_||!_.son)&&(_.trozos=(_.trozos||0)+1,_.trozoEn=Date.now(),_.suelta?_.suelta.llega&&_.suelta.
llega(U):(_.suelta=1,xr(e.nodos().ctx,_.son.porPagina).then(X=>{_.suelta=X},()=>{_.suelta=null})))}function Ze(){if(!u)return;let i=e.yo(),U=$(),_=i.fase==="aire"||i.fase==="volviendo"?"aire":i.fase==="graba"?"graba":"li\
sta";U.forEach(X=>{let qe={k:"estado",r:I,fase:_,pausa:!!i.pausa,pronto:i.pronto||"",corte:i.fase==="volviendo",privado:E&&_!=="lista",titulo:i.titulo,tu:X.aire&&!E,yo:{nombre:i.habla||"",micro:!!i.flujo&&(!i.mudo||E||_===
"lista"),camara:!!q},gente:U.filter(ta=>ta!==X).map(ta=>({id:ta.id,nombre:ta.nombre,micro:ta.mic&&ta.aire}))},Ce=JSON.stringify(qe)+i.plazo;Ce!==X.dicho&&(X.dicho=Ce,le(X.id,Object.assign(qe,{hace:i.hace,queda:i.queda})))})}
let da=new Float32Array(1024);function ca(){let i=Date.now(),U=!1;if(a.forEach(_=>{if(!_.dentro||!_.son)return;_.son.mide.getFloatTimeDomainData(da);let X=0;for(let Ce of da)X+=Ce*Ce;_.db=10*Math.log10(X/da.length+1e-10),
_.db>-40&&(i-_.habla<500&&(_.hablo+=Math.min(200,i-_.habla)),_.habla=i),i-_.habla<900&&_.aire&&!E&&(U=!0)}),i-fe>220&&a.size){fe=i;let _=e.yo(),X=$().filter(Ce=>i-Ce.habla<350).map(Ce=>Ce.id);_.nivel>-40&&(!_.mudo||E||_.
fase==="lista")&&X.push("yo");let qe=X.join();qe!==T&&(T=qe,$().forEach(Ce=>le(Ce.id,{k:"hablan",l:X.filter(ta=>ta!==Ce.id)})),e.hablan(X))}return U}setInterval(()=>{if(y&&y.readyState===1)if(Date.now()-p>24e3)try{y.close()}catch{}else
Date.now()-p>9e3&&y.send(".");a.size&&(oa(),Ze(),Fe(),a.forEach(i=>{i.dentro&&(Te(i),i.ausente&&!i.directo&&Date.now()-i.ausente>45e3?Z(i.id,"se cortó"):!i.pc&&!i.reloj&&u&&ce(i),i.directo&&i.pc&&Date.now()-(i.midio||0)>
3e3&&(i.midio=Date.now(),la(i)))}))},500);function la(i){i.pc.getStats().then(U=>{let _=0,X=0;U.forEach(qe=>{if(qe.type==="candidate-pair"&&qe.nominated&&qe.currentRoundTripTime&&(_=qe.currentRoundTripTime/2),qe.type==="\
inbound-rtp"&&qe.kind==="audio"&&qe.jitterBufferEmittedCount&&(X=qe.jitterBufferDelay/qe.jitterBufferEmittedCount),qe.type==="inbound-rtp"&&qe.kind==="audio"){let Ce=qe.packetsLost||0,ta=(qe.packetsReceived||0)+Ce;i.cuentas&&
ta>i.cuentas.t&&(i.pierde=(Ce-i.cuentas.p)/(ta-i.cuentas.t)),i.cuentas={p:Ce,t:ta}}}),i.ms=Math.round((_+X)*1e3)}).catch(()=>{})}async function Se(i){return i?(q=await navigator.mediaDevices.getUserMedia({video:{facingMode:"\
user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),q.getVideoTracks()[0].onended=()=>Se(!1)):(q&&q.getTracks().forEach(U=>U.stop()),q=null),$().forEach(U=>{U.video&&U.video.replaceTrack(q?q.getVideoTracks()[0]:
null).catch(()=>{})}),Ze(),e.cambio(),!0}return{pon:h,deja:Ee,saca:Re,aire:oe,volumen:we,ponPrivado:ae,ponCamara:Se,medir:ca,traer:()=>{F=!1,C(),x(!0),e.cambio()},baja:i=>{let U=a.get(i);U&&(U.mano=!1,le(i,{k:"mano",si:!1}),
e.cambio())},recado:(i,U)=>(i?[i]:$().map(_=>_.id)).forEach(_=>le(_,{k:"recado",x:U})),cambio:()=>{Fe(),Ze(),oa()},cuentas:()=>{$().forEach(i=>{e.anota("invitado-habla",{id:i.id,n:i.nombre,s:Math.round(i.hablo/1e3)}),i.hablo=
0})},empieza:()=>{$().forEach(i=>{i.hablo=0,e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota("invitado-mic",{id:i.id,n:i.nombre,si:!1})}),E&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:$,privado:()=>E,
camara:()=>q,invitacion:()=>k,estado:()=>({puesta:u,otra:F,pagina:b,misabe:I}),_:()=>({puesta:u,otra:F,pagina:b,misabe:I,privado:E,equipo:te,gente:[...a.values()].map(i=>({id:i.id,n:i.n,nombre:i.nombre,r:i.r,dentro:i.dentro,
directo:i.directo,porPagina:!!i.porPagina,trozos:i.trozos||0,db:Math.round(i.db),ms:i.ms,aire:i.aire,mic:i.mic,mano:i.mano,imagen:!!i.imagen,estado:i.pc&&i.pc.connectionState}))})}}var ml=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],bl=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],hl=["Vas tú","Espera un\
 momento","Queda un minuto","Ve terminando","Acércate al micrófono","Habla más suave"],Rn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true">${e}</svg>`,vl=Rn('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'),gl=Rn('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M1\
5.500 11l5.500-3.200v8.400L15.500 13z"/>'),yl=Rn('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0\
 1 2.600-1.500L8 16"/>'),wl=Rn('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>'),_r=e=>`
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${wl}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${gl}<span>Que te vean</\
span></button></div>
      </section>`,Or=e=>`
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${vl}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${e.atras}</button>`,Rr=`
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" d\
ata-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`,Nr=e=>`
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
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${hl.map(a=>`<button type="button">${a}</button>`).join("")}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`,Po=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Ir(e){let{$:a,I:o,hoja:w,cerrarHoja:f,tapar:k,atras:y,motor:u}=e,m=(H,Y)=>{H.textContent!==Y&&(H.textContent=Y)},p="",l=!1,
b=null,I=!1,F=new Set,E=Pr({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,cambio:()=>Z(),solo:H=>{b=null,E.ponPrivado(!1),e.yo().fase!=="lista"&&(e.silenciar(!0),e.contarle(H.nombre+" salió. Tu micrófono sigue ce\
rrado: tócalo para hablar."))},hablan:H=>ce(H),llego:H=>{e.timbre(),!e.yo().flujo&&!E.dentro().length&&u(),Z()},lleno:()=>e.contarle("Ya hay cuatro invitados. Saca a uno para que entre otro."),seFue:H=>e.contarle(H.nombre+
" salió del programa.",!0),mano:H=>{e.timbre(),e.contarle(H.nombre+" pide la palabra.",!0)},sordo:H=>e.contarle("El micrófono de "+H.nombre+" dejó de dar sonido. Su página le dice cómo conectarlo otra vez."),vencida:()=>e.
contarle("El enlace de tus invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),q="",T=()=>a("habla").value.trim().slice(0,40),fe=H=>(q=T(),q?Object.assign(H,{quien:q}):H),te=!1,V=()=>{te||E.invitacion()||
(te=!0,e.correo("invitacion",{ver:!0},6e4).then(H=>{H&&H.codigo&&!E.invitacion()&&E.pon(H)},()=>{}).then(()=>{te=!1}))};async function G(H){if(!l){l=!0,le("Preparando tu enlace…");try{E.pon(await e.correo("invitacion",
fe(H?{cambiar:!0}:{}),9e3)),l=!1,le(),H&&e.hizo("invito","Cambió el enlace de los invitados")}catch(Y){l=!1,le(Y&&Y.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":Y&&
Y.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",Y&&/sesion|no/.test(Y.motivo)?"sesion":"red")}}}function le(H,Y){
let Qe=E.invitacion(),Q=!!Qe&&!H,Te=a("invita-e"),ge=a("invita-c"),$e=a("invita-o"),Ze=a("invita-n"),da=a("invita-w");Te.dataset.tono=Y?"mal":Q?"bien":"";let ca=H||(Q?Qe.enlace.replace(/^https?:\/\//,""):"");if(Te.textContent!==
ca&&(Te.textContent=ca,Q)){let U=ca.indexOf("/")+1;Te.textContent=ca.slice(0,U),Te.append(document.createElement("wbr"),ca.slice(U))}if(ge.disabled=!Q&&!Y,da.hidden=!Q,a("invita-b").dataset.uno=String(!Q),m(ge,Y==="sesio\
n"?"Ir a «Mensajes»":Y?"Intentar otra vez":"Copiar el enlace"),ge.dataset.falla=Y||"",$e.hidden=!Q||!navigator.share,Ze.hidden=!Q,!Q)return;let la="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este en\
lace, escribe tu nombre y entra: "+Qe.enlace;da.href="https://wa.me/?text="+encodeURIComponent(la),da.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),$e.onclick=()=>navigator.share({text:la}).catch(()=>{});
let Se=new Date(Qe.vence);Ze.textContent="Sirve hasta el "+ml[Se.getDay()]+" "+Se.getDate()+" de "+bl[Se.getMonth()]+". ";let i=document.createElement("button");i.type="button",i.className="cb-enlace",i.textContent="Camb\
iar el enlace",i.onclick=$,Ze.append(i)}function $(){let H=E.dentro().map(Y=>Y.nombre);if(H.length){w("Ahora hay alguien contigo","<p></p><p>Mientras tanto nadie más entra sin que tú lo digas.</p>",[["Entendido",f,"fue\
rte"]]),a("hoja-c").firstChild.textContent="Si cambias el enlace, se le corta la conversación a "+Po(H)+". Cámbialo cuando terminen.";return}w("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no\
 podrá entrar.</p>",[["Dejarlo así",f,"",!0],["Sí, cambiarlo",()=>{f(),G(!0)},"fuerte"]])}function h(){a("invita").hidden&&(a("invita").hidden=!1,k(!0),y.abrir(C),le(),a("invita-x").focus({preventScroll:!0}),E.invitacion()?
E.invitacion().vence-Date.now()<864e5&&!E.dentro().length?G(!0):T()&&T()!==q&&e.correo("invitacion",fe({}),2e4).catch(()=>{q=""}):G())}function C(){a("invita").hidden||(a("invita").hidden=!0,y.cerrar(C),k(!1),a("a-inv").
focus({preventScroll:!0}))}a("a-inv").onclick=h,a("invita-x").onclick=C,a("invita-otra").lastElementChild.onclick=()=>{Ge=!1,E.traer()},a("invita-c").onclick=async()=>{let H=a("invita-c"),Y=H.dataset.falla;if(Y==="sesion"){
C(),e.aMensajes();return}if(Y){G();return}let Qe=E.invitacion().enlace,Q=!0;try{await navigator.clipboard.writeText(Qe)}catch{let ge=document.createElement("textarea");ge.value=Qe,ge.style.cssText="position:fixed;opacity\
:0",a("invita").append(ge),ge.select();try{Q=document.execCommand("copy")}catch{Q=!1}ge.remove()}m(H,Q?"Copiado":"No se pudo copiar"),Q&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>m(H,"Copiar el \
enlace"),1800)};let x=()=>E.gente().filter(H=>!H.dentro&&!F.has(H.id));function O(H){u();let Y=E.gente().find(Q=>Q.id===H);if(!Y)return;E.deja(H);let Qe=e.yo();Qe.flujo?(e.ecoDe(),I?e.contarle(Y.nombre+" ya está contigo.",
!0):(I=!0,e.contarle((Qe.fase==="aire"||Qe.fase==="graba"?Y.nombre+" ya está en el programa.":Y.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(Y.nombre+
" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let H=x()[0];H&&O(H.id)},a("llega-no").onclick=()=>{let H=x()[0];H&&(F.add(H.id),Z(),e.contarle(H.nombre+" sigue esperando. Lo deja\
s pasar desde la lista de invitados.",!0))};function ie(H){if(H!==E.privado())if(H)b=e.yo().mudo,E.ponPrivado(!0),e.silenciar(!0);else{let Y=b;b=null,E.ponPrivado(!1),e.silenciar(!!Y)}}a("inv-priv").onclick=()=>ie(!E.privado()),
a("secreto-no").onclick=()=>ie(!1),a("inv-cam").onclick=async()=>{let H=a("inv-cam");H.disabled=!0;try{await E.ponCamara(!E.camara())}catch(Y){e.contarle(Y&&/NotAllowed|Security/.test(Y.name)?"El navegador no dio permiso\
 para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}H.disabled=!1,Z()};function K(H){p=H,a("uno").hidden=!1,k(!0),y.abrir(ye),Ve(),a("uno-x").focus({preventScroll:!0})}function ye(){
a("uno").hidden||(p="",a("uno").hidden=!0,y.cerrar(ye),k(!1))}let We=H=>{let Y=e.yo(),Qe=Y.fase==="aire"||Y.fase==="volviendo"||Y.fase==="graba";return{va:Qe,graba:Y.fase==="graba",sale:Qe&&H.aire&&!E.privado()}};function oa(H){
let Y=We(H);return!H.directo&&!H.porPagina?"Conectando el sonido…":!H.pantalla&&H.aparato==="telefono"?"Salió de la página un momento":H.sordo?"Su micrófono dejó de dar sonido":H.mic?H.aire?E.privado()?"Solo lo oye\
s tú":Y.sale?Y.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":Y.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Ve(){if(!p)return;let H=E.gente().find($e=>$e.id===
p);if(!H||!H.dentro){ye();return}m(a("uno-i"),Ee(H.nombre)),m(a("uno-t"),H.nombre);let Y=H.directo?H.pierde>.06?"Su internet está fallando: puede oírse cortado.":H.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":H.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";m(a("uno-d"),oa(H)+". "+Y);let Qe=a("uno-v");document.activeElement!==Qe&&(Qe.value=H.vol);let Q=a("uno-m"),Te=H.
aire?"Cerrar su micrófono":"Abrir su micrófono",ge=H.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Q.dataset.t!==Te){Q.dataset.t=Te,Q.textContent=Te;let $e=document.createElement("small");$e.textContent=ge,Q.append($e)}
Q.setAttribute("aria-pressed",String(!H.aire))}a("uno-x").onclick=ye,a("uno-v").oninput=H=>E.volumen(p,Number(H.target.value)),a("uno-m").onclick=()=>{let H=E.gente().find(Y=>Y.id===p);H&&E.aire(p,!H.aire),Ve()},a("uno-a").
onclick=H=>{let Y=H.target.closest("button");if(!Y||Y.dataset.si)return;let Qe=Y.textContent;E.recado(p,Qe),Y.dataset.si="true",Y.textContent="Enviado",setTimeout(()=>{Y.textContent=Qe,delete Y.dataset.si},1600)},a("uno-\
s").onclick=()=>{let H=p,Y=E.gente().find(Qe=>Qe.id===H);Y&&(ye(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",f,"",!0],["Sí, sacar",()=>{f(),E.saca(H)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerr\
ar la conversación a "+Y.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let Ee=H=>(Array.from((H||"").trim())[0]||"·").toUpperCase(),de=new Map,Re=0,Z=()=>{if(Re)return;Re=1;let H=()=>{Re&&(Re=0,we())};
document.hidden||requestAnimationFrame(H),setTimeout(H,document.hidden?30:250)};function he(H){let Y=document.createElement("li");Y.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true">\
</i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${yl}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><b\
utton type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[Qe,Q,Te,ge]=Y.children,[$e,Ze]=ge.children;return Qe.onclick=()=>{H.dentro&&K(H.id)},Q.onclick=()=>E.
baja(H.id),Te.onclick=()=>E.aire(H.id,!H.aire),$e.onclick=()=>O(H.id),Ze.onclick=()=>E.saca(H.id),{li:Y,cuerpo:Qe,mano:Q,mic:Te,espera:ge,video:Qe.children[1],cara:Qe.children[0],b:Qe.querySelector("b"),s:Qe.querySelector(
"small")}}let Fe=window.matchMedia("(min-width: 900px)"),ae=document.createComment(" invitados ");a("inv").before(ae);function oe(){let H=a("inv"),Y=e.cb.querySelector(".cb-cuerpo");Fe.matches?H.parentNode!==Y&&Y.insertBefore(
H,Y.children[1]||null):H.previousSibling!==ae&&ae.after(H),H.querySelectorAll("video").forEach(Qe=>{Qe.srcObject&&Qe.play().catch(()=>{})})}oe(),Fe.addEventListener("change",()=>{oe(),Z()});function we(){let H=E.gente(),
Y=e.yo(),Qe=Y.fase==="aire"||Y.fase==="volviendo"||Y.fase==="graba",Q=E.dentro(),Te=E.estado(),ge=E.privado();F.forEach(i=>{H.some(U=>U.id===i)||F.delete(i)}),a("inv").hidden=!H.length,e.cb.dataset.invitados=String(Q.length),
e.cb.dataset.banda=String(!!H.length&&Fe.matches),e.cb.dataset.imagen=String(Q.some(i=>i.imagen));let $e=a("inv-l");$e.dataset.n=String(H.length),de.forEach((i,U)=>{H.some(_=>_.id===U)||(i.li.remove(),de.delete(U))}),H.sort(
(i,U)=>U.dentro-i.dentro||i.n-U.n).forEach((i,U)=>{let _=de.get(i.id);_||(_=he(i),de.set(i.id,_)),$e.children[U]!==_.li&&$e.insertBefore(_.li,$e.children[U]||null),m(_.b,i.nombre),m(_.cara,Ee(i.nombre)),m(_.s,i.dentro?oa(
i):"Quiere entrar"),_.li.dataset.dentro=String(i.dentro),_.li.dataset.sale=String(i.dentro&&We(i).sale),_.li.dataset.mal=String(i.dentro&&(!i.directo&&!i.porPagina||i.directo&&i.pierde>.06)),_.espera.hidden=i.dentro,_.mic.
hidden=!i.dentro,_.mano.hidden=!i.mano;let X=String(i.aire);_.mic.dataset.si!==X&&(_.mic.dataset.si=X,_.mic.innerHTML=i.aire?o.mic:o.micno),_.mic.setAttribute("aria-label",(i.aire?"Cerrar el micrófono de ":"Abrir el mic\
rófono de ")+i.nombre),_.cuerpo.setAttribute("aria-label",i.nombre+". "+_.s.textContent),_.cuerpo.disabled=!i.dentro;let qe=i.dentro&&i.imagen;_.li.dataset.video=String(!!qe),_.video.hidden=!qe,_.cara.hidden=!!qe,_.video.
srcObject!==(qe||null)&&(_.video.srcObject=qe||null,qe&&_.video.play().catch(()=>{}))});let Ze=a("inv-priv");Ze.hidden=!Qe||!Q.length||ge,a("inv-cam").hidden=!Q.length,a("inv-cam").setAttribute("aria-pressed",String(!!E.
camara())),m(a("inv-cam").querySelector("span"),E.camara()?"Apagar tu cámara":"Que te vean");let da=x(),ca=a("llega");ca.hidden=!da.length||Te.otra,da.length&&m(ca.firstChild,da.length>1?da[0].nombre+" y "+(da.length-1)+
" más quieren entrar":da[0].nombre+" quiere entrar"),a("secreto").hidden=!ge,ge&&m(a("secreto").firstChild,Y.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes: los oyentes no los oyen"),a(
"invita-otra").hidden=!Te.otra;let la=a("a-inv-t"),Se=E.invitacion();m(la,Te.otra?"Te esperan en tu otra Cabina abierta":Q.length?"Está contigo "+Po(Q.map(i=>i.nombre)):Se?"Tu enlace está listo. Nadie ha llegado todavía":
"Hablan juntos, cada uno desde donde esté"),Ve(),e.pintar(),Te.otra&&!Ge&&a("invita").hidden&&Ne()}let Ge=!1;function Ne(){e.yo().fase!=="lista"||!document.hasFocus()||(Ge=!0,w("Tus invitados están en otra pantalla","<\
p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",f],["Traerlos aquí",()=>{f(),Ge=!1,E.traer()},"fuerte"]]))}let ce=H=>{de.forEach((Qe,Q)=>Qe.li.toggleAttribute(
"data-habla",H.includes(Q)));let Y=E.dentro().filter(Qe=>H.includes(Qe.id)).map(Qe=>Qe.nombre);e.hablan(Y)},Le=H=>H.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(C(),!0):(ye(),!0);return["uno","invita"].forEach(
H=>a(H).addEventListener("click",Y=>{Y.target===a(H)&&(H==="uno"?ye:C)()})),Z(),{mira:V,medir:E.medir,cambio:()=>{E.cambio(),Z()},empieza:()=>{F.clear(),E.empieza()},cuentas:E.cuentas,privado:E.privado,secreto:ie,tecla:Le,
dentro:E.dentro,esperan:x,cuando:()=>E.privado()?0:Math.max(0,...E.dentro().filter(H=>H.aire).map(H=>H.habla||0)),acompanan:()=>!E.privado()&&E.dentro().some(H=>H.aire&&Date.now()-H.habla<6e3),nombres:()=>Po(E.dentro().filter(
H=>H.aire).map(H=>H.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:h,juntos:E,_:()=>Object.assign(E._(),{invitacion:!!E.invitacion(),esperan:x().length})}}var _o={hechos:4e3,oyentes:2e3,minutos:720},Ur=7*864e5;function El(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((f,k)=>{let y=indexedDB.open("af-diario",1);y.onerror=()=>k(y.error),y.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>y.result.createObjectStore(u,{keyPath:"clave"}))},y.onsuccess=()=>{let u=y.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},f(u)}}).catch(f=>{throw a=null,f})),
w=async(f,k,y)=>{let u=await o();return new Promise((m,p)=>{let l=u.transaction([f],k),b=y(l.objectStore(f));l.oncomplete=()=>m(b&&b.result),l.onabort=l.onerror=()=>p(l.error)})};return{pon:(f,k)=>w(f,"readwrite",y=>y.put(
k)).catch(()=>{e[f].set(k.clave,k)}),quita:(f,k)=>(e[f].delete(k),w(f,"readwrite",y=>y.delete(k)).catch(()=>{})),todos:async f=>{let k=[];try{k=await w(f,"readonly",y=>y.getAll())}catch{}return k.concat([...e[f].values()])}}}
var Vr=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),ht=e=>String(e||"").slice(0,160);function Br(e){let a=El(),o=null,w=null,f=0,k=0,y=0,u=0,m="",p=!1,l=null,b=()=>Date.
now()-o.empezo;function I(h,C){!o||o.hechos.length>=_o.hechos||o.hechos.push(C?[b(),h,C]:[b(),h])}let F=h=>({clave:h.clave,tipo:h.tipo,titulo:h.titulo,habla:h.habla,empezo:h.empezo,termino:h.termino,hechos:h.hechos,oyentes:h.
oyentes,minutos:Array.from(h.minutos,C=>(C||[0,0,0]).map(x=>Math.min(60,Math.round(x)))),aparato:h.aparato,grabacion:h.grabacion}),E=()=>{o&&(k=Date.now(),o.late=k,a.pon("programas",o))};async function q(h){y=Date.now();
try{return await e.correo("programa",F(h)),h.enviado=h.termino?h.termino:0,h.falla=0,!0}catch(C){return C&&C.motivo==="no"&&(h.falla=(h.falla||0)+1),!1}}function T(h,C){o={clave:Vr(),tipo:C,titulo:ht(h.titulo),habla:ht(h.
habla),empezo:h.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+"|"+
o.habla,caida:0,fuera:0,pausa:!1},m="",f=Date.now(),u=y=0,I("sale"),e.empieza(),E()}function fe(){let h=o;if(e.cuentas(),te(Object.assign(e.mira(),{cancion:null,fondo:null,fase:h.tipo==="vivo"?"aire":"graba",pausa:!1})),
I("termina",m?{porque:ht(m)}:null),h.termino=Date.now(),o=null,h.late=h.termino,h.termino-h.empezo<3e3){a.quita("programas",h.clave);return}a.pon("programas",h),l={clave:h.clave,ida:q(h).then(C=>(a.pon("programas",h),C))}}
function te(h){let C=w,x=Date.now(),O=h.flujo&&!h.mudo;O!==C.mic&&(C.mic=O,I("mic",{si:O}));let ie=h.cancion,K=ie?(ie.id||"")+"|"+ie.t:"";if(K!==C.cancion&&(C.cancion&&!K&&I("cancion-fin"),C.cancion=K,ie)){let oa={t:ht(ie.
t)};ie.a&&(oa.a=ht(ie.a)),ie.id&&!ie.f&&(oa.id=String(ie.id).slice(0,40)),ie.s&&(oa.s=Math.round(ie.s)),I("cancion",oa)}let ye=h.fondo?h.fondo.n:"";ye!==C.fondo&&(C.fondo=ye,ye?I("fondo",{t:ht(ye)}):I("fondo-fin")),h.efecto!==
C.efecto&&(C.efecto=h.efecto,I("voz",h.efecto?{t:ht(h.efecto)}:{}));let We=ht(h.titulo)+"|"+ht(h.habla);if(We!==C.titulo&&(C.titulo=We,o.titulo=ht(h.titulo),o.habla=ht(h.habla),I("titulo",{t:o.titulo,h:o.habla})),h.fase===
"volviendo"&&!C.caida)C.caida=x,C.cedio=h.cedida,I(h.cedida?"cede":"corte");else if(h.fase==="aire"&&C.caida){let oa=Math.round((x-C.caida)/1e3);C.caida=0,C.cedio?I("retoma"):I("vuelve",{s:oa})}h.fuera&&!C.fuera?(C.fuera=
x,I("fuera")):!h.fuera&&C.fuera&&(I("dentro",{s:Math.round((x-C.fuera)/1e3)}),C.fuera=0),h.pausa!==C.pausa&&(C.pausa=h.pausa,I(h.pausa?"pausa":"sigue"))}function V(){let h=Date.now(),C=e.mira(),x=C.fase==="aire"||C.fase===
"volviendo";if(!o)if(C.fase==="aire"||C.fase==="graba")T(C,C.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!x:C.fase!=="graba"){fe();return}te(C);let O=Math.min(3e3,h-f)/1e3,ie=Math.floor(b()/6e4);if(f=
h,ie>=0&&ie<_o.minutos&&!C.pausa&&C.fase!=="volviendo"){let ye=o.minutos[ie]||(o.minutos[ie]=[0,0,0]);C.habla1&&(ye[0]+=O),C.suena&&(ye[1]+=O),C.ellos&&(ye[2]+=O)}let K=o.oyentes[o.oyentes.length-1];o.tipo==="vivo"&&C.oyentes!=
null&&h-u>(K&&K[1]!==C.oyentes?3e3:3e4)&&o.oyentes.length<_o.oyentes&&(u=h,o.oyentes.push([b(),C.oyentes])),h-k>5e3&&E(),h-y>(y?6e4:4e3)&&b()>4e3&&q(o)}let G=0;function le(h,C,x){a.pon("hechos",{clave:Vr(),cuando:Date.now(),
que:h,texto:ht(C),datos:x||{}}),clearTimeout(G),G=setTimeout($,2500)}async function $(){if(!p){p=!0;try{let h=await a.todos("hechos");for(let C=0;C<h.length;C+=100){let x=h.slice(C,C+100);try{await e.correo("hechos",{hechos:x})}catch(O){
if(!O||O.motivo!=="no"||Date.now()-x[0].cuando<Ur)break}for(let O of x)await a.quita("hechos",O.clave)}for(let C of await a.todos("programas")){if(o&&C.clave===o.clave)continue;if(!C.termino){if(Date.now()-C.late<12e4)continue;
if(C.termino=C.late,C.hechos.push([C.termino-C.empezo,"termina",{porque:"Se cerró la página"}]),C.termino-C.empezo<3e3){await a.quita("programas",C.clave);continue}await a.pon("programas",C)}if(C.enviado){Date.now()-C.
termino>Ur&&await a.quita("programas",C.clave);continue}if(C.falla>4)continue;let x=await q(C);if(await a.pon("programas",C),!x)break}}finally{p=!1}}}return setTimeout($,15e3),setInterval($,5*6e4),window.addEventListener(
"online",()=>setTimeout($,4e3)),window.addEventListener("pagehide",E),{tic:V,anota:I,hizo:le,async reporte(){V();let h=l;return h&&await Promise.race([h.ida,new Promise(C=>setTimeout(C,7e3))])?h.clave:""},porque:h=>{m=h},
clave:()=>o?o.clave:"",async guardada({creada:h,id:C,s:x}){let O=(await a.todos("programas")).filter(ie=>ie.tipo==="grabado"&&Math.abs(ie.empezo-h)<2e4).sort((ie,K)=>Math.abs(ie.empezo-h)-Math.abs(K.empezo-h))[0];O&&(O.grabacion=
{id:C,s:Math.round(x)},await q(O),await a.pon("programas",O))},_:()=>({programa:o&&F(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:$})}}var Sl="11_Musica_subida",Hr="10_Programas/",Al=15,Tl=["lun","mar","mié","jue","vie","sáb","dom"],Ml=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Oo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=\
"2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Nn={salta:Oo('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'),sube:Oo('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'),ve:Oo(
'<path d="M9 5l7 7-7 7"/>')},$r=e=>`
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
    </section>`,Fr=e=>`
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
  </div></div>`,Kt=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Ro=e=>new Promise(a=>setTimeout(a,e)),ut=e=>e===1?"1 canción":e+" canciones",Cl=e=>{e=e.slice();for(let a=e.length-1;a>0;a--){
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function Gr(e){let{$:a,I:o,hoja:w,cerrarHoja:f,tapar:k,atras:y,pide:u,limpiarTitulo:m}=e,p=(c,j)=>{c.textContent!==j&&(c.textContent=j)},l=(c,j,W)=>{
let re=document.createElement(c);return j&&(re.className=j),W!=null&&(re.textContent=W),c==="button"&&(re.type="button"),re},b=(c,j,W)=>{let re=l("button",W||"cb-suave",c);return re.onclick=j,re},I="nada",F=[],E=[],q=null,
T=!1,fe=0,te=null,V=0,G=0,le=!1,$=c=>{let j=m(c&&(c.title||c.text)||""),W=m(c&&c.artist||"");return{t:j||W||"Sin nombre",a:j?W:""}},h=c=>Object.assign($(c.song),{id:(/queue\/(\d+)/.exec(c.links&&c.links.self||"")||[])[1],
va:!!c.sent_to_autodj,s:Number(c.duration)||0,en:Number(c.played_at)||0,de:c.playlist||"",pedida:!!c.is_request}),C=c=>String(c.description||"").startsWith(Ot),x=()=>E.filter(c=>!C(c)&&c.source!=="remote_url");async function O(c){
if(I==="cargando")return;let j=I;I!=="lista"&&(I="cargando",Ea());try{let[W,re,Me]=await Promise.all([u("queue"),c||!E.length?u("playlists"):null,u("status").catch(()=>null)]);F=ct(W).map(h),re&&(E=ct(re)),T=!!Me&&Me.backendRunning===
!1,I="lista",G=Date.now()}catch(W){I=W.cerrada?"cerrada":j==="lista"?"lista":"error"}Ea()}async function ie(c){return q&&!c||(q=ct(await u("files")).filter(j=>j.id&&j.path).map(j=>{let W=$(j);return{id:j.id,path:j.path,t:W.
t,a:W.a,s:Number(j.length)||0,en:Number(j.uploaded_at||j.mtime)||0,l:(j.playlists||[]).map(re=>re.id),deCarpeta:(j.playlists||[]).filter(re=>re.folder).map(re=>re.id),q:Kt([j.title,j.artist,j.album].join(" "))}}).sort((j,W)=>j.
t.localeCompare(W.t,"es"))),q}let K=(c,j)=>(Ze()&&!n?la:n?pe:oa)(c,j);async function ye(c){if(le)return!1;le=!0;let j=!1;Ea();try{let W=await c();j=!0,W&&K(W)}catch(W){W.cerrada?(e.entrar(),K("Entra al panel de la radio \
y vuelve a intentar.",!0)):K(W.mia?W.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return le=!1,await O(!0),setTimeout(()=>{pa()||O()},9e3),j}let We=c=>Object.
assign(new Error(c),{mia:!0});function oa(c,j){if(window.innerWidth<900||!e.seVe()){e.contarle(c,!j);return}te={t:c,mal:j},clearTimeout(V),V=setTimeout(()=>{te=null,Ea()},12e3),Ea()}let Ve=async c=>{let j=await u("files/\
batch",{method:"PUT",json:c});if(j&&j.success===!1)throw new Error((j.errors||[]).join(" "));return j},Ee=()=>{let c=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":c&&c.live&&c.live.is_live?c.live.streamer_name||
"otra persona":""},de=()=>{let c=e.np();return c&&c.now_playing?Object.assign($(c.now_playing.song),{de:c.now_playing.playlist||"",en:c.now_playing.played_at||0,s:c.now_playing.duration||0}):null},Re=()=>{let c=F.find(W=>W.
va),j=de();return c?"«"+c.t+"»":j&&!Ee()?"«"+j.t+"»":""};function Z(c){return ye(async()=>{let j=Ee();return await Ve({do:"queue",files:[c.path]}),e.hizo("cola","Puso «"+c.t+"» para que siguiera en la radio",{t:c.t}),
j==="yo"?"«"+c.t+"» suena cuando termines tu programa.":j?"«"+c.t+"» suena cuando termine el programa en vivo.":"«"+c.t+"» suena después de "+(Re()||"la que está sonando")+"."})}function he(c){let j=de();w("¿Pone\
rla ya?","<p></p>",[["No",f,"",!0],["Sí, ponerla ya",()=>{f(),ye(async()=>(await Ve({do:"immediate",files:[c.path]}),e.hizo("puso","Puso «"+c.t+"» en la radio al momento",{t:c.t}),"«"+c.t+"» entra en unos segundos."))},
"fuerte"]]),a("hoja-c").firstChild.textContent=(j?"Se corta «"+j.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+c.t+"»."}function Fe(){let c=de();w("¿Saltar esta canción?",
"<p></p>",[["Dejarla",f,"",!0],["Sí, saltarla",()=>{f(),ye(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",c?"Saltó «"+c.t+"»":"Saltó la canción que sonaba",c?{t:c.t}:{}),"Listo: en unos segundos e\
mpieza la que sigue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(c?" «"+c.t+"»":"")+" para todos los oyentes y empieza "+(F[0]?"«"+F[0].t+"».":"la que sigue.")}let ae=c=>ye(async()=>(await u("queue\
/"+c.id,{method:"DELETE"}),e.hizo("quito","Quitó «"+c.t+"» de lo que venía en la radio",{t:c.t}),"«"+c.t+"» ya no viene.")),oe=(c,j)=>ye(async()=>{let W=(await ie()).filter(Ye=>Ye.l.includes(c.id));if(!W.length)throw We(
"Esa lista todavía no tiene canciones.");let re=c.order==="sequential"?W.slice().sort((Ye,ra)=>Ye.path.localeCompare(ra.path)):Cl(W),Me=[],xe=0;if(c.order==="sequential"){let Ye=ct(await u("playlist/"+c.id+"/queue").catch(
()=>[])).map(ra=>W.find(ya=>ya.id===(ra.id||ra.media&&ra.media.id))).filter(Boolean);Ye.length&&(re=Ye)}for(let Ye of re){if(Me.length>=Al||xe>=j*60)break;Me.length&&xe+Ye.s>j*60+420||(Me.push(Ye),xe+=Ye.s)}await Ve({do:"\
queue",files:Me.map(Ye=>Ye.path).reverse()}),e.hizo("cola","Puso «"+c.name+"» por "+Pt(xe)+" en la radio",{lista:c.name,n:Me.length});let Xe=Ee();return"«"+c.name+"» suena "+Pt(xe)+" ("+ut(Me.length)+"), "+(Xe?"cuand\
o termine el programa en vivo.":"después de "+(Re()||"la que está sonando")+".")}),we=c=>Yt(c%100===59?(c+41)%2400:c),Ge=c=>Jt(Math.floor(c/60)%24,c%60),Ne=c=>{let j=(c.days||[]).map(Number).sort(),W=j.join("");return(!j.
length||j.length===7?"todos los días":W==="12345"?"de lunes a viernes":W==="67"?"sábados y domingos":ot(j.map(re=>(j.length>2?Tl:yt)[re-1])))+", "+Yt(c.start_time)+" a "+we(c.end_time)},ce=c=>{let j=c.schedule_items||[],
W={once_per_x_songs:"cada "+ut(c.play_per_songs||0),once_per_x_minutes:"cada "+c.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[c.type];return[W,j.length?Ne(j[0])+(j.length>1?" y "+(j.length-1)+" más":""):
W?"":"todo el día"].filter(Boolean).join(" · ")};function Le(c,j){let W=c.filter(Xe=>Xe.is_enabled&&!Xe.is_jingle&&Number(Xe.num_songs)&&/^(default|once_per_hour)$/.test(Xe.type||"default")),re=[];if(W.some(Xe=>(Xe.type||
"default")==="default"&&!(Xe.schedule_items||[]).length))return[];W.forEach(Xe=>(Xe.schedule_items||[]).forEach(Ye=>{let ra=qt(Ye.start_time),ya=qt(Ye.end_time);zt(Ye,j)&&re.push(ya>ra?[ra,ya+1]:[ra,1440]),ya<=ra&&zt(Ye,
j-1)&&re.push([0,ya+1])}));let Me=[],xe=0;return re.sort((Xe,Ye)=>Xe[0]-Ye[0]).forEach(([Xe,Ye])=>{Xe-xe>3&&Me.push([xe,Xe]),xe=Math.max(xe,Ye)}),1440-xe>3&&Me.push([xe,1440]),Me}let H=c=>c.some(([j,W])=>W-j>1435)?"en to\
do el día":ot(c.slice(0,4).map(([j,W])=>"de "+Ge(j)+" a "+Ge(W)));function Y(c,j,W){let re=Lt(Ka(e.zona()).d),Me=E.filter(Xe=>Xe!==c||j).map(Xe=>Xe===c?{...c,...j}:Xe),xe=[];for(let Xe=0;Xe<8&&!xe.length;Xe++){let Ye=Le(
E,re+Xe);xe=Le(Me,re+Xe).filter(([ra,ya])=>!Ye.some(([qa,na])=>qa<=ra&&na>=ya))}return xe.length?new Promise(Xe=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{f(),Xe(W())}],["Dejarla como está",
()=>{f(),Xe(!1)},"fuerte"]]),a("hoja-c").firstChild.textContent=pt("Con ese cambio no suena nada "+H(xe))}):W()}let Qe=(c,j)=>{let W=()=>ye(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{is_enabled:j}}),e.hizo("l\
ista",(j?"Encendió":"Apagó")+" la lista «"+c.name+"»",{lista:c.name,si:j}),j?"«"+c.name+"» ya entra en la radio.":"«"+c.name+"» ya no suena."));if(j&&!Number(c.num_songs)){K("Primero agrégale canciones.",!0);return}
j?W():Y(c,{is_enabled:!1},W)},Q=c=>{let j=l("button","cb-emi-sw");return j.setAttribute("role","switch"),j.setAttribute("aria-checked",String(!!c.is_enabled)),j.setAttribute("aria-label","«"+c.name+"» encendida"),j.append(
l("i")),j.disabled=le,j.onclick=()=>Qe(c,!c.is_enabled),j},Te=0,ge=null,$e=60,Ze=()=>!a("el").hidden,da=()=>E.find(c=>c.id===Te),ca=null;a("el-des").onclick=()=>{let c=ca;c&&ye(async()=>(await _(c.l,[c.x],!0),e.hizo("agr\
ego","Devolvió «"+c.x.t+"» a la lista «"+c.l.name+"»",{t:c.x.t,lista:c.l.name}),"«"+c.x.t+"» está otra vez en esta lista."))};function la(c,j){let W=a("el-dice");p(W,c),W.dataset.tono=j?"mal":"bien",ca=null,a("el\
-des").hidden=!0}function Se(c){Te=c,ge=null,$e=60,la(""),a("el").hidden=!1,k(!0),y.abrir(i),a("el-c").scrollTop=0,X(),a("el-x").focus({preventScroll:!0}),ie().then(X,()=>{})}function i(){a("el").hidden||(a("el").hidden=
!0,Te=0,ca=null,a("el-des").hidden=!0,De(),k(!1),y.cerrar(i),Ea())}let U=(c,j,W)=>Y(c,{schedule_items:j},()=>ye(async()=>{let re={schedule_items:j.map(xe=>({...xe,start_date:xe.start_date||null,end_date:xe.end_date||null,
days:(xe.days||[]).map(Number)}))};if(j.length||(re.backend_options=(c.backend_options||[]).filter(xe=>xe!=="interrupt")),await u("playlist/"+c.id,{method:"PUT",json:re}),((await u("playlist/"+c.id)).schedule_items||[]).
length!==j.length)throw We("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Cambió las horas de «"+c.name+"»: "+(j.length?ot(j.map(Ne)):"todo el día"),{lista:c.name}),W}));async function _(c,j,W){
let re=new Map;j.filter(Me=>!Me.deCarpeta.includes(c.id)).forEach(Me=>{let xe=Me.l.filter(Ye=>Ye!==c.id&&!Me.deCarpeta.includes(Ye)).concat(W?[c.id]:[]),Xe=xe.sort().join();re.has(Xe)||re.set(Xe,{q:xe,f:[]}),re.get(Xe).f.
push(Me)});for(let{q:Me,f:xe}of re.values())await Ve({do:"playlist",files:xe.map(Xe=>Xe.path),playlists:Me}),xe.forEach(Xe=>{Xe.l=Me.concat(Xe.deCarpeta.filter(Ye=>!Me.includes(Ye)))})}function X(){let c=da();if(!c||a("e\
l").hidden){!c&&Ze()&&i();return}let j=a("el-c"),W=j.scrollTop,re=c.schedule_items||[];p(a("el-t"),c.name),j.textContent="";let Me=l("p","cb-el-a");Me.append(l("span","",c.is_enabled?"Encendida: entra en la radio":"Apaga\
da: no suena"),Q(c)),j.append(Me);let xe=l("div","cb-el-s");xe.append(l("h3","","Ponerla ahora por un rato"));let Xe=l("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([N,me])=>{let ea=b(me,()=>oe(c,N));ea.disabled=
le||!Number(c.num_songs),Xe.append(ea)}),xe.append(Xe),c.is_jingle||j.append(xe);let Ye=l("div","cb-el-s");if(Ye.append(l("h3","","Cuándo suena")),c.type!=="default")Ye.append(l("p","cb-nota",pt("Suena "+ce(c))));else{let N=l(
"div","cb-tres cb-dos-t");if([["Todo el día",()=>{re.length?w("¿Que suene todo el día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",f],["Sí",()=>{f(),ge=null,U(c,[],"Ahora suena todo el dí\
a.")},"fuerte"]]):(ge=null,X())},!re.length&&!ge],["A ciertas horas",()=>{re.length||(ge=ge||qe(),X())},!!re.length||!!ge]].forEach(([me,ea,wa])=>{let ka=b(me,ea,"");ka.setAttribute("aria-pressed",String(wa)),N.append(ka)}),
Ye.append(N),re.length){let me=l("ul","cb-el-h");re.forEach((ea,wa)=>{let ka=l("li"),$a=l("button","cb-redondo");$a.innerHTML=o.quitar,$a.setAttribute("aria-label","Quitar "+Ne(ea)),$a.disabled=le,$a.onclick=()=>{re.length===
1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apagarla.</p>",[["Dejarla",f],["Que suene todo el día",()=>{f(),U(c,[],"Ahora suena todo el día.")}]]):U(c,re.filter((Ya,at)=>at!==
wa),"Listo: ya no suena a esa hora.")};let Da=Ne(ea);ka.append(l("span","",Da.charAt(0).toUpperCase()+Da.slice(1)),$a),me.append(ka)}),Ye.append(me)}ge?Ye.append(Ce(c,re)):re.length&&Ye.append(b("Agregar otras horas",()=>{
ge=qe(),X()}))}j.append(Ye);let ra=q?q.filter(N=>N.l.includes(c.id)):null,ya=l("div","cb-el-s");ya.append(l("h3","","Canciones"+(ra?" ("+ra.length+")":"")));let qa=l("div","cb-dos"),na=b("",()=>ke(c)),r=b("",()=>v(c.id));
na.innerHTML=o.mas+"Agregar",r.innerHTML=Nn.sube+"Subir de mi equipo",qa.append(na,r),ya.append(qa);let A=l("ul","cb-el-m");ra?ra.length?ra.slice(0,$e).forEach(N=>{let me=l("button","cb-redondo");me.innerHTML=o.quitar,me.
setAttribute("aria-label","Quitar «"+N.t+"» de la lista"),me.disabled=le||N.deCarpeta.includes(c.id),me.onclick=()=>ye(async()=>(await _(c,[N],!1),e.hizo("quito","Quitó «"+N.t+"» de la lista «"+c.name+"»",{t:N.t,lista:c.
name}),"«"+N.t+"» ya no está en esta lista. Sigue guardada en la radio.")).then(ea=>{ea&&Te===c.id&&(ca={l:c,x:N},a("el-des").hidden=!1)}),A.append(Je(N,me))}):A.append(l("li","cb-vacio","Todavía no tiene canciones.")):
A.append(l("li","cb-vacio","Trayendo sus canciones…")),ya.append(A),ra&&ra.length>$e&&ya.append(b("Ver más",()=>{$e+=100,X()})),j.append(ya);let D=l("p","cb-el-f"),be=b("Cambiar el nombre",()=>ga(c),"cb-enlace"),P=b("\
Borrar la lista",()=>L(c),"cb-enlace");D.append(be,P),j.append(D),j.scrollTop=W}let qe=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function Ce(c,j){let W=l("div","cb-el-n"),re=l("div","cb-dias");re.setAttribute("role",
"group"),re.setAttribute("aria-label","Qué días"),yt.forEach((r,A)=>{let D=b(r.slice(0,2).replace(/^./,be=>be.toUpperCase()),()=>{ge.d=ge.d.includes(A+1)?ge.d.filter(be=>be!==A+1):ge.d.concat([A+1]),D.setAttribute("ari\
a-pressed",String(ge.d.includes(A+1))),na()},"");D.setAttribute("aria-pressed",String(ge.d.includes(A+1))),D.setAttribute("aria-label",r),re.append(D)});let Me=l("div","cb-dos"),xe=(r,A)=>{let D=l("label","",r),be=l("inp\
ut");return be.type="time",be.value=ge[A],be.oninput=be.onchange=()=>{ge[A]=be.value,na()},D.append(be),D};Me.append(xe("Empieza","de"),xe("Termina","a"));let Xe=r=>{let[A,D]=String(r||"").split(":").map(Number);return isNaN(
A)||isNaN(D)?null:A*100+D},Ye=()=>({start_time:Xe(ge.de),end_time:Xe(ge.a),start_date:null,end_date:null,days:ge.d.length===7?[]:ge.d.slice().sort()}),ra=l("p","cb-frase"),ya=l("div","cb-dos"),qa=b("Guardar",()=>{let r=Ye();
U(c,j.concat([r]),pt("Listo: suena "+Ne(r))).then(A=>{A&&(ge=null,X())})},"cb-fuerte"),na=()=>{let r=Ye(),A=ge.d.length?r.start_time==null||r.end_time==null?"Elige las dos horas.":r.start_time===r.end_time?"Empieza y ter\
mina a la misma hora.":"":"Elige al menos un día.";p(ra,A||pt("Suena "+Ne(r)+(r.end_time<r.start_time?" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),ra.dataset.tono=A?"ojo":"",qa.disabled=le||!!A};
return ya.append(b("Cancelar",()=>{ge=null,X()}),qa),W.append(re,Me,ra,ya),na(),W}function ta(c,j,W){w(c,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",f],["Guarda\
r",()=>{let Me=a("nuevo").value.trim();Me&&(f(),W(Me))},"fuerte"]]);let re=a("nuevo");re.value=j,re.focus({preventScroll:!0})}let ga=c=>ta("Cambiar el nombre",c.name,j=>ye(async()=>(await u("playlist/"+c.id,{method:"PUT",
json:{name:j}}),e.hizo("lista","La lista «"+c.name+"» ahora se llama «"+j+"»",{lista:j}),"Ahora se llama «"+j+"»."))),ua=()=>ta("Crear una lista","",c=>ye(async()=>{let j=await u("playlists",{method:"POST",json:{name:c,
description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","\
Creó la lista «"+c+"»",{lista:c}),await O(!0);let W=E.find(re=>j&&re.id===j.id)||E.filter(re=>re.name===c).pop();return W&&Se(W.id),"«"+c+"» está creada y apagada. Agrégale canciones y enciéndela."})),L=c=>{w("¿B\
orrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{f(),Y(c,null,()=>ye(async()=>(await u("playlist/"+c.id,{method:"DELETE"}),e.hizo("\
borro","Borró la lista «"+c.name+"»",{lista:c.name}),q=null,i(),"La lista «"+c.name+"» se borró.")))}],["No borrarla",f,"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+c.name+"»"+(Number(c.num_songs)?
", con "+ut(Number(c.num_songs)):"")+" y sus horas."},n=!1,M=0,B="",ne=0,J=new Set,d=80,S=!1,ue=!1;function pe(c,j){let W=a("eb-dice");p(W,c),W.dataset.tono=j?"mal":"bien"}function ke(c,j,W){n=!0,S=!!j,ue=!!W,M=c?c.id:0,
B="",ne=0,J.clear(),d=80,a("eb-q").value="",p(a("eb-t"),c?"Agregar a «"+c.name+"»":S?"Almacén de música":"Poner otra"),pe(""),a("eb").hidden=!1,k(!0),y.abrir(Pe),He(),a("eb-l").scrollTop=0,(e.movil?a("eb-x"):a("eb-q")).
focus({preventScroll:!0}),ie(!c).then(He,re=>{re.cerrada?(Pe(),e.entrar()):pe("No se pudieron traer las canciones. Revisa el internet.",!0)})}function Pe(){a("eb").hidden||(a("eb").hidden=!0,n=!1,De(),k(!1),y.cerrar(Pe))}
function Je(c,...j){let W=l("li"),re=l("button","cb-redondo cb-oir"),Me=ze(c),xe=l("span","cb-emi-c");return re.innerHTML=Me?o.pausa:o.play,Me&&re.classList.add("on"),re.setAttribute("aria-label",(Me?"Parar «":"Oír solo\
 tú «")+c.t+"»"),re.onclick=()=>je(c),xe.append(l("b","",c.t),l("small","",[c.a,Gt(c.s)].filter(Boolean).join(" · "))),W.append(re,xe,...j),W}function He(){if(!n)return;let c=a("eb-l"),j=a("eb-g"),W=c.scrollTop;if(j.
textContent=c.textContent="",!q){c.append(l("li","cb-vacio","Trayendo las canciones de la radio…"));return}let re=E.find(r=>r.id===M),Me=S?q.filter(r=>!r.path.startsWith(Hr)):q,xe=r=>Me.filter(A=>A.l.includes(r)).length;
[["","Todas",Me.length]].concat(S?[["nuevas","Últimas",Math.min(40,Me.length)],["sueltas","Sin lista",Me.filter(r=>!r.l.length).length]].filter(r=>r[2]):[]).concat(x().filter(r=>r.id!==M).map(r=>[r.id,r.name,xe(r.id)]).
filter(r=>r[2])).forEach(([r,A,D])=>{let be=b(A+" "+D,()=>{B=r,d=80,c.scrollTop=0,He()},"");be.setAttribute("aria-pressed",String(B===r)),j.append(be)});let Xe=Kt(a("eb-q").value).split(/\s+/).filter(Boolean),Ye=B==="nue\
vas"?Me.slice().sort((r,A)=>A.en-r.en||A.id-r.id).slice(0,40):Me,ra=Ye.filter(r=>(!B||B==="nuevas"||(B==="sueltas"?!r.l.length:r.l.includes(B)))&&Xe.every(A=>r.q.includes(A)));if(ra.slice(0,d).forEach(r=>{if(ue){let N=J.
has(r.id),me=l("button","cb-redondo cb-emi-mar cb-emi-fuera");me.innerHTML=N?o.bote:"",me.setAttribute("aria-pressed",String(N)),me.setAttribute("aria-label",(N?"No eliminar":"Elegir")+" «"+r.t+"»"),me.onclick=()=>{N?J.
delete(r.id):J.add(r.id),He()},c.append(Je(r,me));return}if(re){let N=r.l.includes(re.id),me=J.has(r.id),ea=l("button","cb-redondo cb-emi-mar");ea.innerHTML=N||me?o.bien:o.mas,ea.disabled=N,ea.setAttribute("aria-pressed",
String(N||me)),ea.setAttribute("aria-label",N?"Ya está en la lista":(me?"Quitar":"Agregar")+" «"+r.t+"»"),ea.onclick=()=>{me?J.delete(r.id):J.add(r.id),He()},c.append(Je(r,ea));return}let A=ne===r.id,D=Je(r),be=D.children[1],
P=b("",()=>{ne=A?0:r.id,He()},"cb-emi-c");if(P.append(...be.childNodes),P.setAttribute("aria-expanded",String(A)),be.replaceWith(P),c.append(D),A){let N=l("div","cb-emi-o"),me=b("Que siga",()=>Z(r),"cb-fuerte"),ea=b("Pon\
erla ya",()=>he(r));if(me.disabled=ea.disabled=le,N.append(me),Ee()||N.append(ea),D.append(N),D.dataset.elegida="true",S){let wa=l("div","cb-emi-mas"),ka=b("Cambiar el nombre",()=>aa(r)),$a=ma(r,"Descargar","cb-suave"),Da=b(
"",()=>sa([r]),"cb-suave cb-emi-borra");Da.innerHTML=o.bote+"Eliminar de la radio",ka.disabled=Da.disabled=le,wa.append(ka,$a,Da),D.append(wa)}}}),ra.length>d){let r=l("li");r.append(b("Ver más",()=>{d+=100,He()})),c.append(
r)}ra.length||c.append(l("li","cb-vacio","No hay ninguna con ese nombre.")),c.scrollTop=W;let ya=J.size,qa=a("eb-ok"),na=a("eb-var");p(qa,re&&ya?"Agregar "+ya:ue&&ya?"Eliminar "+ya:"Listo"),qa.classList.toggle("cb-peligr\
o",ue&&ya>0),na.hidden=!S,na.setAttribute("aria-pressed",String(ue)),p(na,ue?"Dejar de elegir":"Elegir varias"),ue?pe(ya?"":"Marca las que quieras eliminar."):S?a("eb-dice").textContent||pe("Toca una para ver qué puedes \
hacer."):re?pe(ya?"":"Toca el + de las que quieras."):a("eb-dice").textContent||pe("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{d=80,a("eb-l").scrollTop=0,He()},a("eb-x").onclick=Pe,a("eb-var").onclick=()=>{
ue=!ue,J.clear(),ne=0,pe(""),He()},a("eb-ok").onclick=()=>{if(ue&&J.size){sa([...J].map(W=>q.find(re=>re.id===W)).filter(Boolean));return}let c=E.find(W=>W.id===M),j=[...J].map(W=>q.find(re=>re.id===W)).filter(Boolean);Pe(),
c&&j.length&&ye(async()=>(await _(c,j,!0),e.hizo("lista","Agregó "+ut(j.length)+" a la lista «"+c.name+"»",{lista:c.name,n:j.length}),j.length===1?"«"+j[0].t+"» ya está en la lista.":"Se agregaron "+ut(j.length)+"."))};
let ze=c=>e.oir().es("c"+c.id)&&e.oir().suena();function De(){let c=e.oir(),j=c.va();j&&j.k[0]==="c"&&c.parar()}function je(c){let j=e.oir();if(ze(c)){j.parar();return}j.tocar({k:"c"+c.id,t:c.t,a:c.a,u:"/api/station/"+e.
CFG.shortcode+"/file/"+c.id+"/play",s:c.s})}let ia=0;function s(c,j){let W=new Map;return c&&j.filter(re=>re.l.includes(c.id)).forEach(re=>{let Me=re.path.split("/").slice(0,-1).join("/");Me&&W.set(Me,(W.get(Me)||0)+1)}),
[...W].sort((re,Me)=>Me[1]-re[1]).map(re=>re[0])[0]||Sl}function v(c){ia=c||0,a("emi-file").value="",a("emi-file").click()}let R=c=>{ke(null,!0,c),E.length||O(!0)};async function ee(c,j,W,re){if(!E.length){if(K("Mirando \
tus listas…"),await O(!0),e.faltar(""),I==="cerrada"){e.entrar();return}if(!E.length){K("No se pudo mirar la radio. Revisa el internet e intenta otra vez.",!0);return}}if(e.yo().fase!=="lista"&&!ve){w(e.yo().fase==="gr\
aba"?"Estás grabando":"Estás al aire","<p>Subir música usa tu internet, y tu voz se puede cortar. Es mejor hacerlo cuando termines.</p>",[["Cuando termine",f,"",!0],["Subirla ahora",()=>{ve=!0,f(),ee(c,j,W,re)}]]);return}
ve=!1;let Me=x().filter(Ye=>!Ye.is_jingle).sort((Ye,ra)=>ra.is_enabled-Ye.is_enabled);w(c,'<p></p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",f],[W,()=>{let Ye=Number(a("aqui").value)||0;f(),re(Ye)},
"fuerte"]]),a("hoja-c").firstChild.textContent=j;let xe=a("aqui");Me.forEach(Ye=>{let ra=l("option","",Ye.name+(Ye.is_enabled?"":" (apagada)"));ra.value=Ye.id,xe.append(ra)});let Xe=l("option","","Ninguna por ahora");Xe.
value=0,xe.append(Xe)}let ve=!1,Ie=()=>ee("Añadir música a la radio","Queda guardada en la radio. Elige a qué lista va: así se sabe cuándo suena. Puedes añadir varias a la vez.","Elegir las canciones",v),se=(c,j)=>ee(
c.length===1?"Guardarla en la radio":"Guardarlas en la radio","Queda"+(c.length===1?"":"n")+" en el almacén de la radio, para usarla"+(c.length===1?"":"s")+" cuando quieras y desde cualquier equipo. Elige a qué lista va"+
(c.length===1?"":"n")+".","Guardar",W=>Ue(c,W).then(j));a("emi-file").onchange=()=>{let c=[...a("emi-file").files];c.length&&Ue(c,ia)};let Oe=0;async function Ue(c,j){let W=new Map,re=c.filter(xe=>(/^audio\//.test(xe.type)||
Ml.test(xe.name))&&xe.size<314572800),Me=E.find(xe=>xe.id===j);return re.length?(Oe++,await ye(async()=>{let xe=s(Me,await ie()),Xe=Object.assign([],{nombres:new Set}),Ye=[];for(let[ya,qa]of re.entries()){let na=re.length>
1?" ("+(ya+1)+" de "+re.length+")":"",r=qa.name.lastIndexOf("."),A=qa.name.slice(0,r).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",D=qa.name.slice(r).toLowerCase(),be="Subiendo «"+A.slice(0,
60)+"»"+na,P=Wt(A)+D;for(let N=2;q.some(me=>me.path===xe+"/"+P)||Xe.nombres.has(P);N++)P=Wt(A)+"-"+N+D;Xe.nombres.add(P),K(be+"…");try{await e.enviar(qa,xe,P,(wa,ka)=>K(ka||be+"… "+Math.round(wa*100)+" %"));let N=null;
for(let wa=0;wa<6&&!N;wa++)wa&&await Ro(700*wa),N=await e.buscar(xe,P);if(!N)throw new Error("no aparece");let me=String(N.media.title||""),ea=A.split(/\s+[-–]\s+/);(!me||Wt(me.replace(/\.\w{2,5}$/,""))===P.slice(0,-D.
length))&&await u("file/"+N.media.id,{method:"PUT",json:ea.length>1?{title:ea.slice(1).join(" - "),artist:ea[0]}:{title:A}}).catch(()=>{}),Xe.push(N.media.id),W.set(qa,N.media.id)}catch(N){if(N.cerrada)throw N;Ye.push(qa.
name)}}if(!Xe.length)throw We("No se pudo subir. Revisa el internet e intenta otra vez.");let ra=(await ie(!0)).filter(ya=>Xe.includes(ya.id));return W.forEach((ya,qa)=>W.set(qa,ra.find(na=>na.id===ya))),Me&&await _(Me,ra,
!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ut(Xe.length)+(Me?" a la lista «"+Me.name+"»":""),{n:Xe.length,lista:Me?Me.name:""}),(Xe.length===1?"«"+(ra[0]?ra[0].t:"La canción")+"» ya está en la radio":"Ya est\
án en la radio "+ut(Xe.length))+(Me?", en «"+Me.name+"»."+(Me.is_enabled?"":" Esa lista está apagada: enciéndela para que suene."):".")+(Ye.length?" No se pudo con "+ut(Ye.length)+".":"")}),Oe--,W):(K("Eso no es mús\
ica que la radio pueda tocar. Prueba con un MP3.",!0),W)}let ma=(c,j,W)=>{let re=l("a",W||"cb-enlace",j);return re.href="/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",re.download=(Wt(c.t)||"cancion")+(/\.\w{2,5}$/.
exec(c.path)||[".mp3"])[0],re};function aa(c){w("Cambiar el nombre",'<label>Canción<input id="cb-nuevo" type="text" maxlength="120" autocomplete="off"></label><label>Quién la canta<input id="cb-nuevo2" type="text" maxlen\
gth="120" autocomplete="off"></label>',[["Cancelar",f],["Guardar",()=>{let j=a("nuevo").value.trim(),W=a("nuevo2").value.trim();j&&(f(),ye(async()=>(await u("file/"+c.id,{method:"PUT",json:{title:j,artist:W}}),await ie(!0),
e.mesa().renombrar(c.id,j),"Ahora se llama «"+j+"».")))},"fuerte"]]),a("nuevo").value=c.t,a("nuevo2").value=c.a,a("nuevo").focus({preventScroll:!0})}function sa(c){if(!c.length||le)return;if(!E.length){K("Espera un mom\
ento: se está mirando la radio.",!0);return}let j=new Set(c.map(P=>P.id)),W=c.length===1?c[0]:null,re=q.filter(P=>!j.has(P.id)),Me=(P,N)=>Kt(P.t)===Kt(N.t)&&Kt(P.a)===Kt(N.a),xe=P=>re.some(N=>Me(N,P)),Xe=new Set(E.filter(
P=>P.is_enabled&&!P.is_jingle).map(P=>P.id));if(!re.some(P=>P.l.some(N=>Xe.has(N)))){w("No se puede eliminar","<p>La radio se quedaría sin música y en silencio. Añade otra primero.</p>",[["Entendido",f,"fuerte"]]);return}
let Ye=de(),ra=E.filter(P=>c.some(N=>N.l.includes(P.id))),ya=ra.filter(P=>!re.some(N=>N.l.includes(P.id))),qa=P=>ot(P.map(N=>"«"+N.name+"»")),na=e.mesa().cancion(),r=W?"No, dejarla":"No, dejarlas",A=[W?"Se borra del al\
macén de la radio, no solo de una lista.":"Se borran del almacén de la radio, no solo de una lista: "+ot(c.slice(0,5).map(P=>"«"+P.t+"»").concat(c.length>5?[c.length-5+" más"]:[]))+".",ra.length?(W?"Ya no sonará en ":
"Ya no sonarán en ")+qa(ra)+".":"",ya.length?(ya.length===1?"La lista ":"Las listas ")+qa(ya)+(ya.length===1?" se queda vacía.":" se quedan vacías."):"",na&&j.has(na.id)?"«"+na.t+"» está sonando en tu Cabina: se cort\
a.":Ye&&!Ee()&&c.some(P=>Me(Ye,P)&&!xe(P))?"«"+Ye.t+"» está sonando ahora en la radio: termina, y no vuelve a sonar.":"",W&&xe(W)?"Hay otra con el mismo nombre en la radio: esa se queda.":""].concat(c.filter(P=>e.usa(
P.id)).map(P=>(W?"Es ":"«"+P.t+"» es ")+e.usa(P.id)+" en «Tu programa»: tendrás que elegir otra.")).filter(Boolean),D=(P,N)=>{let me=a("hoja-c");me.prepend(...P.map(ea=>l("p","",ea))),N&&me.append(N)},be=()=>{a("seg\
uro").checked&&(f(),ye(async()=>{let P=0;for(let N of c){if(c.length>1&&K("Eliminando "+(P+1)+" de "+c.length+"…"),!xe(N))for(let me of F.filter(ea=>ea.id&&!ea.va&&Me(ea,N)))await u("queue/"+me.id,{method:"DELETE"}).catch(
()=>{});try{await u("file/"+N.id,{method:"DELETE"})}catch(me){if(me.estado!==404)throw P&&(q=null,e.mesa().olvidar(c.slice(0,P).map(ea=>ea.id)),J.clear(),ie().then(He,()=>{})),me}P++}return e.mesa().olvidar([...j]),J.clear(),
ue=!1,ne=0,await ie(!0),e.hizo("borro","Eliminó "+(W?"«"+W.t+"»":ut(c.length))+" de la radio para siempre",{t:W?W.t:"",n:c.length}),W?"«"+W.t+"» ya no está en la radio.":"Se eliminaron "+ut(c.length)+" de la radio."}))};
w(W?"¿Eliminar «"+W.t+"» de la radio?":"¿Eliminar "+ut(c.length)+" de la radio?","",[[r,f,"fuerte",!0],["Seguir",()=>{w("Se elimina"+(W?"":"n")+" para siempre",'<label class="cb-si cb-seguro"><input type="checkbox" i\
d="cb-seguro"><span>Sí, sé que no se puede'+(W?"":"n")+" recuperar</span></label>",[[r,f,"fuerte",!0],["Eliminar para siempre",be]]),D([W?"«"+W.t+"» desaparece de la radio y nadie la puede recuperar, ni tú. Si después\
 la quieres, hay que subirla otra vez.":"Esas "+ut(c.length)+" desaparecen de la radio y nadie las puede recuperar, ni tú. Si después las quieres, hay que subirlas otra vez."]);let P=a("hoja-b").lastChild;P.classList.add(
"cb-peligro"),P.disabled=!0,a("seguro").onchange=N=>{P.disabled=!N.target.checked}}]]),D(A,W?ma(W,"Guardar antes una copia en este equipo"):null)}function Be(){if(e.yo().fase!=="lista"){w("Estás al aire","<p>Para reinic\
iar la radio, termina primero tu programa.</p>",[["Entendido",f,"fuerte"]]);return}let c=Ee();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segundos y vuelve so\
la con su programación.</p>"+(c?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",f,"",!0],["Sí, reiniciarla",()=>{f(),ye(async()=>{oa("Reiniciando la radio…"),await u(
"restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Ro(4e3);for(let j=0;j<12;j++){let W=await u("status").catch(()=>null);if(W&&W.backendRunning&&W.frontendRunning)return"La radio ya volvió. Dale uno\
s segundos y debe sonar.";await Ro(2500)}throw We("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let pa=()=>!a("el").hidden||!a("eb").hidden,Ca=c=>{let j=Ka(e.zona(),new Date(c*1e3));return Jt(
Math.floor(j.m/60),j.m%60)};function ja(){let c=de(),j=Ee(),W=Date.now()/1e3;p(a("emi-t"),j==="yo"?"Tú, en vivo":c?c.t:"Mirando qué suena…"),p(a("emi-a"),j==="yo"?"La programación espera a que termines":c?[c.a,j?"en\
 vivo":c.de?"de «"+c.de+"»":""].filter(Boolean).join(" · "):"");let re=c&&!j?c.s:0,Me=re?Math.max(0,Math.min(re,W-c.en)):0,xe=a("emi-pr");xe.parentNode.hidden=!re,xe.style.transform=`scaleX(${re?Me/re:0})`,p(a("emi-r1"),
re?Gt(Me):""),p(a("emi-r2"),re?Gt(re):""),a("emi-r1").parentNode.hidden=!re;let Xe=a("emi-vivo");Xe.hidden=!j,j&&p(Xe,j==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu programa, usa «Música».":
"Está transmitiendo "+j+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!j;let Ye=e.oyentes();a("emi-n").hidden=!Ye,p(a("emi-n"),Ye),a("emi-salta").disabled=a("emi-pon").disabled=le||I!=="lista",Xa()}
function Xa(){let c=e.oir(),j=a("emi-oye"),W=c.radio()&&c.suena(),re=Ee()==="yo",Me=String(W);j.hidden=!c.hayRadio()||e.yo().fase==="graba"||e.yo().fase==="conectando",j.dataset.va!==Me&&(j.dataset.va=Me,j.setAttribute("\
aria-pressed",Me),j.firstChild.innerHTML=W?o.pausa:o.play),p(j.querySelector("b"),W?"Dejar de escuchar":re?"Oír cómo sale":"Escuchar la radio"),p(j.querySelector("small"),W?c.comoVa()||(re?"Así te oyen, entre 20 segund\
os y un minuto detrás":"Lo que cambies aquí lo oyes unos segundos después"):re?"Tu programa, como lo oyen todos":"Como la oyen todos ahora mismo"),a("emi-vol").hidden=!W||e.sinVolumen}let za="";function Va(){Xa();let c=e.
oir().va(),j=c?c.k+c.pausa:"";j!==za&&(za=j,He(),X())}a("emi-oye").onclick=()=>e.escuchar();{let c=a("emi-vol").querySelector("input");c.value=e.O.volRadio==null?100:e.O.volRadio,c.oninput=()=>e.oir().volumen(Number(c.value))}
function Ea(){let c=a("emi-dice"),j=a("p-radio");if(j.dataset.e=I==="cargando"&&E.length?"lista":I,c.textContent="",I==="cerrada"){c.append(l("p","cb-aviso","Para administrar la radio, entra una vez al panel en este nave\
gador y vuelve aquí."));let re=l("a","cb-fuerte","Entrar al panel");re.href="/login",re.target="_blank",re.rel="noopener",c.append(re,b("Ya entré",()=>{I="nada",O(!0)}))}else if(I==="error")c.append(l("p","cb-aviso","N\
o se pudo hablar con la radio. Revisa el internet."),b("Intentar otra vez",()=>{I="nada",O(!0)}));else if(I==="cargando"&&!E.length)c.append(l("p","cb-aviso","Mirando cómo está la radio…"));else if(te){let re=l("p","\
cb-aviso",te.t);re.dataset.tono=te.mal?"mal":"bien",c.append(re)}else if(T){let re=l("p","cb-aviso","La radio está apagada: no suena.");re.dataset.tono="mal",c.append(re,b("Encenderla",Be,"cb-fuerte"))}let W=q&&q.filter(
re=>!re.path.startsWith(Hr)).length;a("emi-cu").hidden=!W,p(a("emi-cu"),W?ut(W):""),ja(),(I==="lista"||E.length)&&(La(),ba(),_a()),X(),He()}function La(){let c=a("emi-cola");if(c.textContent="",!F.length){c.append(l("li",
"cb-vacio","La radio está eligiendo lo que sigue."));return}let j=Ee();F.forEach(W=>{let re=l("li"),Me=l("span","cb-emi-c");if(Me.append(l("b","",W.t),l("small","",[W.a,W.de?"«"+W.de+"»":W.pedida?"la pidió un oyente":
"la pusiste tú"].filter(Boolean).join(" · "))),re.append(l("time","",W.va?"Enseguida":W.en&&!j?Ca(W.en):"Después"),Me),!W.va&&W.id){let xe=l("button","cb-redondo");xe.innerHTML=o.quitar,xe.disabled=le,xe.setAttribute(
"aria-label","Quitar «"+W.t+"»"),xe.onclick=()=>ae(W),re.append(xe)}c.append(re)})}function ba(){let c=Ka(e.zona()),j=a("emi-dias"),W=a("emi-prog");if(j.dataset.de!==c.d+fe){j.dataset.de=c.d+fe,j.textContent="";for(let na=0;na<
7;na++){let r=At(c.d,na),A=b(na===0?"Hoy":na===1?"Mañana":yt[_t(r)-1].replace(/^./,D=>D.toUpperCase()),()=>{fe=na,ba()},"");A.setAttribute("aria-pressed",String(na===fe)),j.append(A)}}let re=Lt(c.d)+fe,Me=[];E.filter(na=>na.
is_enabled&&!na.is_jingle&&Number(na.num_songs)).forEach(na=>(na.schedule_items||[]).forEach(r=>{let A=qt(r.start_time),D=qt(r.end_time);zt(r,re)&&Me.push({l:na,p:A,q:D,x:r}),D<A&&D>0&&zt(r,re-1)&&Me.push({l:na,p:0,q:D,x:r,
sigue:!0})})),Me.sort((na,r)=>na.p-r.p||na.q-r.q),W.textContent="";let xe=Me.length;if(fe===0)for(let na=Me.length-1;na>=0;na--)Me[na].q>Me[na].p&&c.m>=Me[na].q+1&&Me.splice(na,1);Me.forEach(({l:na,p:r,q:A,x:D,sigue:be})=>{
let P=C(na),N=fe===0&&c.m>=r&&(c.m<A||A<r),me=b("",()=>P?e.misProgramas():Se(na.id),"cb-emi-p"),ea=l("span","cb-emi-c");ea.append(l("b","",na.name),l("small","",(P?"Tu programa":be?"Sigue desde anoche, hasta las "+we(jn(
A)):"Hasta las "+we(D.end_time))+(N?" · ahora":""))),me.append(l("time","",be?"12:00 a. m.":Yt(D.start_time)),ea),me.insertAdjacentHTML("beforeend",Nn.ve);let wa=l("li");N&&(wa.dataset.ya="true"),wa.append(me),W.append(
wa)}),Me.length||W.append(l("li","cb-vacio",xe?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Xe=x().filter(na=>na.is_enabled&&Number(na.num_songs)&&!(na.schedule_items||[]).length),
Ye=Xe.filter(na=>na.type==="default"&&!na.is_jingle).map(na=>"«"+na.name+"»"),ra=Xe.filter(na=>na.type!=="default"||na.is_jingle).map(na=>"«"+na.name+"» "+ce(na)),ya=Le(E,re),qa=a("emi-resto");qa.dataset.tono=ya.length?
"ojo":"",p(qa,[ya.length?pt("No hay ninguna lista "+H(ya))+" La radio se queda en silencio.":Ye.length?(xe?"El resto del día ":"Todo el día ")+(Ye.length>1?"se mezclan ":"suena ")+ot(Ye)+".":"",ra.length?pt((ya.length||
Ye.length?"También ":"Entre canciones ")+(ra.length>1?"suenan ":"suena ")+ot(ra)):""].filter(Boolean).join(" "))}function _a(){let c=a("emi-l");c.textContent="",x().sort((j,W)=>Number(W.is_enabled)-Number(j.is_enabled)||
j.name.localeCompare(W.name,"es")).forEach(j=>{let W=l("li"),re=b("",()=>Se(j.id),"cb-emi-n"),Me=ce(j);re.append(l("b","",j.name),l("small","",[ut(Number(j.num_songs)||0),j.total_length?Pt(j.total_length):"",j.is_enabled?
Me:"apagada"].filter(Boolean).join(" · "))),W.dataset.si=String(!!j.is_enabled),W.append(re,Q(j)),c.append(W)})}a("emi-salta").onclick=Fe,a("emi-pon").onclick=()=>ke(),a("emi-nueva").onclick=ua,a("emi-sube").onclick=Ie,
a("emi-guar").onclick=()=>R(),a("emi-reinicia").onclick=Be,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=i,["el","eb"].forEach(c=>a(c).addEventListener("click",j=>{j.target===a(c)&&(c==="el"?
i:Pe)()})),setInterval(()=>{document.hidden||!e.seVe()||(ja(),Date.now()-G>12e3&&I==="lista"&&!le&&!pa()&&(G=Date.now(),O(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&I===
"cerrada"&&e.seVe()&&(I="nada",O(!0))});let rt=c=>Math.floor(Date.parse(c)/1e3)||null,et=c=>new Date(c*1e3).toISOString();async function Fa(c,j){if(c==="historial")return ct(await u("history?start="+encodeURIComponent(et(
Number(j.desde)||0))+"&end="+encodeURIComponent(et(Number(j.hasta)||Date.now()/1e3)))).map(W=>Object.assign($(W.song),{cuando:W.played_at,dura:W.duration||0,lista:W.playlist||"",locutor:W.streamer||"",antes:W.listeners_start||
0,despues:W.listeners_end||0}));if(c==="transmisiones"){let[W,re]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),Me=new Map(ct(re).map(xe=>[String(xe.path).
split("/").pop(),xe]));return ct(W).map(xe=>{let Xe=rt(xe.timestampStart),Ye=xe.recording&&Me.get(xe.recording.path.split("/").pop()),ra=Ye&&!/^stream[\s_]+\d/i.test(Ye.title||"")?$(Ye):null;return{id:xe.id,desde:Xe,hasta:xe.
timestampEnd?rt(xe.timestampEnd):null,t:ra?ra.t:"",a:ra?ra.a:"",s:xe.streamer&&xe.streamer.display_name||"",archivo:Ye?Ye.id:null,programa:null}})}if(c==="oir"&&Number(j.archivo))return e.oirPrograma(Number(j.archivo));throw Object.
assign(new Error("no"),{motivo:"no"})}return{oido:Va,sube:()=>Oe>0,almacen:{subir:Ie,guardar:se,ver:R},abrir:()=>{fe=0,I!=="lista"||Date.now()-G>4e3?O(!0):Ea()},trae:Fa,abierta:pa,tecla:c=>c.key!=="Escape"?!1:a("eb").hidden?
a("el").hidden?!1:(i(),!0):(Pe(),!0),_:()=>({e:I,cola:F,listas:E.map(c=>({id:c.id,n:c.name,si:c.is_enabled,h:(c.schedule_items||[]).length,c:c.num_songs,o:c.backend_options})),todas:q?q.length:0,aviso:te,ocupado:le,una:Te})}}var Qr=e=>{e=Math.max(0,Math.floor(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Wr=e=>`
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${e.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${e.quitar}</button>
        </div>`;function Jr(e){let{$:a,I:o,O:w,recordar:f,CFG:k,limpiarTitulo:y}=e,u=(Ee,de)=>{Ee.textContent!==de&&(Ee.textContent=de)},m=null,p=null,l="",b=!1,I=0,F=e.radio?e.radio(()=>{p&&p.radio&&Ve()}):null;function E(){
if(m)return m;m=new Audio,m.preload="auto",m.setAttribute("playsinline","");let Ee=de=>()=>{p&&!p.radio&&m.getAttribute("src")&&de()};return["play","playing","pause","waiting","loadedmetadata","seeked"].forEach(de=>m.addEventListener(
de,Ee(Ve))),m.addEventListener("pause",Ee(C)),m.addEventListener("timeupdate",Ee(()=>{Date.now()-I>5e3&&(I=Date.now(),C(),K())})),m.addEventListener("ended",Ee(()=>{let de=p;h(de.k),te(),de.acaba&&de.acaba()})),m.addEventListener(
"error",Ee(()=>{let de=p;te(),de.falla&&de.falla()})),m}let q=()=>!!p&&(p.radio?F.sonando():!!m&&!m.paused&&!m.ended);function T(Ee){if(p&&p.k===Ee.k){fe();return}te(),p=Object.assign({},Ee),e.calla(),e.sesion();let de=E(),
Re=Ee.sigue&&w.oidos&&w.oidos[Ee.k];e.audifonos.por(de),de.volume=(w.volOido==null?100:w.volOido)/100,de.src=Ee.u,I=Date.now(),Re&&Re.s<(Ee.s||1e9)-20&&de.addEventListener("loadedmetadata",()=>{p&&p.k===Ee.k&&Re.s<de.duration-
10&&(de.currentTime=Re.s)},{once:!0});let Z=de.play();Z&&Z.catch(()=>Ve()),Ve()}function fe(){if(p){if(p.radio)F.sonando()?F.pause():le();else if(m.paused){e.calla(),e.sesion();let Ee=m.play();Ee&&Ee.catch(()=>Ve())}else
m.pause();Ve()}}function te(){let Ee=p;if(Ee){if(Ee.radio||C(),p=null,Ee.radio)F.pause();else{m.pause(),m.removeAttribute("src");try{m.load()}catch{}}e.sesion(),Ve()}}function V(Ee){if(!p||p.radio)return;let de=isFinite(
m.duration)&&m.duration?m.duration:p.s||0;m.currentTime=Math.max(0,de?Math.min(Ee,de-.5):Ee),Ve()}function G(){if(F){if(p&&p.radio){fe();return}te(),p={k:"radio",radio:!0},e.calla(),le(),Ve()}}function le(){e.sesion();let Ee=F.
audio();e.audifonos.por(Ee),$(),F.play()}function $(Ee){Ee!=null&&(w.volRadio=Ee,f()),F&&(F.audio().volume=(w.volRadio==null?100:w.volRadio)/100)}let h=Ee=>{w.oidos&&w.oidos[Ee]&&(delete w.oidos[Ee],f())};function C(){if(!p||
!p.sigue||!(m.duration>0))return;let Ee=Math.floor(m.currentTime);if(Ee<90||Ee>m.duration-30){Ee>m.duration-30&&h(p.k);return}let de=w.oidos=w.oidos||{};de[p.k]={s:Ee,en:Date.now()},Object.keys(de).sort((Re,Z)=>de[Z].en-
de[Re].en).slice(20).forEach(Re=>delete de[Re]),f()}let x=()=>{let Ee=e.np(),de=Ee&&Ee.now_playing&&Ee.now_playing.song;return{t:y(de&&de.title)||k.station,a:y(de&&de.artist),foto:de&&de.art}},O=(Ee,de)=>["play","pause",
"stop","seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(Re=>{try{Ee.setActionHandler(Re,de[Re]||null)}catch{}});function ie(){let Ee=navigator.mediaSession;if(!Ee)return;if(!p||e.yo().fase!=="li\
sta"){if(b&&(b=!1,l="",e.yo().fase==="lista")){O(Ee,{});try{Ee.metadata=null,Ee.playbackState="none",Ee.setPositionState&&Ee.setPositionState()}catch{}}return}let de=p.radio?x():p,Re=[p.k,de.t,de.a,de.foto].join("|");if(b=
!0,Re!==l){l=Re;try{let Fe=de.foto||k.logo;Ee.metadata=new MediaMetadata({title:de.t,artist:de.a||k.station,album:p.radio?"En vivo":"Cabina · Avivando el Fuego",artwork:[96,192,512].map(ae=>({src:Fe,sizes:ae+"x"+ae}))})}catch{}
let Z=()=>{q()||fe()},he=()=>{q()&&fe()};if(O(Ee,p.radio?{play:Z,pause:he,stop:he}:{play:Z,pause:he,stop:te,seekbackward:Fe=>V(m.currentTime-(Fe&&Fe.seekOffset||15)),seekforward:Fe=>V(m.currentTime+(Fe&&Fe.seekOffset||15)),
seekto:Fe=>{Fe&&Fe.seekTime!=null&&V(Fe.seekTime)}}),p.radio&&Ee.setPositionState)try{Ee.setPositionState()}catch{}}try{Ee.playbackState=q()?"playing":"paused"}catch{}K()}function K(){let Ee=navigator.mediaSession;if(!(!b||
!p||p.radio||!Ee||!Ee.setPositionState||!(m.duration>0)||!isFinite(m.duration)))try{Ee.setPositionState({duration:m.duration,position:Math.min(m.currentTime,m.duration),playbackRate:m.playbackRate||1})}catch{}}let ye={connecting:"\
Conectando…",buffering:"Cargando…",reconnecting:"Se cortó. Vuelve sola…",offline:"Sin internet. Vuelve sola.",tap:"Toca para seguir",paused:"En pausa",idle:"En pausa"},We=()=>F&&ye[F.estado()]||"";function oa(){ie();
let Ee=a("oye"),de=!p||p.radio&&e.conBoton();if(Ee.hidden!==de&&(Ee.hidden=de),de)return;let Re=q(),Z=a("oye-va"),he=/^(aire|volviendo)$/.test(e.yo().fase);if(Z.dataset.va!==String(Re)&&(Z.dataset.va=String(Re),Z.innerHTML=
Re?o.pausa:o.play,Z.setAttribute("aria-label",Re?"Pausar":"Seguir escuchando")),p.radio){let ae=x();u(a("oye-t"),he?"Así sale tu programa":"La radio"),u(a("oye-s"),We()||(he?"Entre 20 segundos y un minuto detrás":"«"+
ae.t+"»"));return}let Fe=isFinite(m.duration)&&m.duration?m.duration:p.s||0;u(a("oye-t"),p.t),u(a("oye-s"),(Re&&m.readyState<2?"Cargando…":Qr(m.currentTime)+(Fe?" de "+Qr(Fe):""))+" · solo tú")}function Ve(){oa(),e.
cambia()}return a("oye-va").onclick=fe,a("oye-x").onclick=te,setInterval(()=>{(p||b)&&oa()},500),window.addEventListener("pagehide",()=>{p&&!p.radio&&C()}),{tocar:T,alternar:fe,parar:te,ir:V,oirRadio:G,volumen:$,comoVa:We,
suena:q,pintar:oa,activo:()=>!!p,es:Ee=>!!p&&p.k===Ee,radio:()=>!!p&&!!p.radio,hayRadio:()=>!!F,va:()=>p&&!p.radio?{k:p.k,pausa:m.paused,en:m.currentTime,dura:isFinite(m.duration)&&m.duration?m.duration:p.s||0}:null,_:()=>({
k:p?p.k:"",suena:q(),estado:F?F.estado():"",en:p?(p.radio?F.audio():m).currentTime:0,dicho:l,mio:b,volumen:p&&!p.radio?m.volume:F&&p?F.audio().volume:null})}}var kl=[[0,"Sin hora de terminar"],[15,"15 minutos"],[30,"30 minutos"],[45,"45 minutos"],[60,"1 hora"],[90,"1 hora y media"],[120,"2 horas"],[180,"3 horas"],["hora","Hasta una hora…"]],In=(e,a,o)=>{let w=document.createElement(
e);return a&&(w.className=a),o!=null&&(w.textContent=o),e==="button"&&(w.type="button"),w},mt=(e,a)=>{e.textContent!==a&&(e.textContent=a)},Un=e=>{e=Math.max(0,Math.round(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%
60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Yr=e=>{let a=new Date(e),o=a.getHours();return(o%12||12)+":"+String(a.getMinutes()).padStart(2,"0")+(o<12?" a. m.":" p. m.")},vn=e=>e+(e===
1?" persona":" personas"),Zr=e=>`
        <div class="cb-ajustes">
          <label class="cb-aj"><span>Cuánto dura</span><select id="cb-dura">${kl.map(([a,o])=>`<option value="${a}">${o}</option>`).join("")}</select></label>
          <label class="cb-aj" id="cb-hasta-l" hidden><span>Termina a las</span><input id="cb-hasta" type="time"></label>
          ${[["entrada","Al empezar suena"],["despedida","Al terminar suena"]].map(([a,o])=>`<div class="cb-aj"><button type="button" data-cortina="${a}"><span>${o}</span><b>Nada</b></button><button type="button" class="\
cb-x" data-sin-cortina="${a}" hidden>${e.quitar}</button></div>`).join("")}
        </div>
        <p class="cb-nota" id="cb-cortinas" hidden></p>
        <p class="cb-armado" id="cb-armado" hidden><button type="button" class="cb-enlace" id="cb-arma"></button><span id="cb-arma-ya" hidden>Guardado en este equipo</span><button type="button" class="cb-enlace" id="cb-d\
esarma" hidden>Quitar</button></p>`,Xr='<button type="button" class="cb-queda" id="cb-queda" hidden><b></b><small></small></button>',Kr=e=>`
      <div class="cb-difunde" id="cb-difunde" role="group" aria-label="Avisa que estás en vivo" hidden><button type="button" class="cb-suave" id="cb-dif-avisa">Avisar a todos</button><button type="button" class="cb-suave\
" id="cb-dif-pasa">Compartir</button><button type="button" class="cb-x" id="cb-dif-x" aria-label="Quitar estos dos botones">${e.quitar}</button></div>`;function es(e){let{$:a,O:o,recordar:w,hoja:f,cerrarHoja:k}=e,y=e.yo,
u=0,m=0,p=!1,l=0,b="",I=()=>!!u&&/^(aire|volviendo|graba)$/.test(y().fase);function F(){let[ae,oe]=o.hasta.split(":").map(Number),we=new Date(u);return we.setHours(ae,oe,0,0),we.getTime()<u-5*6e4&&we.setDate(we.getDate()+
1),we.getTime()-u>12*36e5?0:we.getTime()}function E(){if(p||!I())return null;if(o.dura==="hora"){let oe=/^\d\d:\d\d$/.test(o.hasta||"")?F():0;return oe?oe+m-Date.now():null}let ae=Number(o.dura)||0;return ae?ae*6e4+m-y().
lleva:null}function q(){let ae=E(),oe=a("queda");if(oe.hidden=ae==null,ae==null){l=0,b&&(b="",e.cb.dataset.tiempo="");return}let we=ae/1e3,Ge=we<=0?"pasa":we<=60?"ya":we<=300?"poco":"",Ne=we<=0?3:we<=60?2:we<=300?1:0;Ge!==
b&&(b=Ge,e.cb.dataset.tiempo=b),mt(oe.firstChild,we<=0?"Te pasaste "+Un(-we):"Quedan "+Un(we)),mt(oe.lastChild,y().fase==="graba"&&o.dura!=="hora"?"de "+Un((Number(o.dura)*6e4+m)/1e3):(we<=0?"terminabas a las ":"terminas\
 a las ")+Yr(Date.now()+ae)),Ne>l&&e.contarle(Ne===3?"Se cumplió tu tiempo. Termina cuando quieras: nada se corta solo.":Ne===2?"Te queda 1 minuto.":"Te quedan "+Math.ceil(we/60)+" minutos.",!0),l=Ne}let T=ae=>{let oe=E();
oe!=null&&(m+=ae*6e4+(oe<0?-oe:0),k(),q(),e.cambio())};a("queda").onclick=()=>{let ae=E();ae!=null&&f("¿Necesitas más tiempo?","<p>"+(y().fase==="graba"&&o.dura!=="hora"?"":(ae<0?"Terminabas":"Terminas")+" a las <b>"+Yr(
Date.now()+ae)+"</b> ")+"Es solo para guiarte: el programa no se corta solo."+(e.acompanado()?" A tus invitados también les cambia.":"")+"</p>",[["5 minutos más",()=>T(5)],["15 minutos más",()=>T(15)],["Sin hora de te\
rminar",()=>{p=!0,k(),q(),e.cambio()}],["Así está bien",k,"fuerte"]])};function fe(){m=0,p=!1,w(),he(),q(),e.cambio()}a("dura").onchange=()=>{let ae=a("dura").value;o.dura=ae==="hora"?ae:Number(ae)||0,ae==="hora"&&!o.hasta&&
(o.hasta=String((new Date().getHours()+1)%24).padStart(2,"0")+":00"),fe()},a("hasta").onchange=()=>{a("hasta").value&&(o.hasta=a("hasta").value,fe())};let te=ae=>o[ae]&&o[ae].id?o[ae]:null,V={entrada:"Al empezar suena",despedida:"\
Al terminar suena"};e.cb.querySelectorAll("[data-cortina]").forEach(ae=>{let oe=ae.dataset.cortina;ae.onclick=()=>e.mesa().elegir(oe==="entrada"?"¿Qué suena al empezar?":"¿Qué suena al terminar?",te(oe)?te(oe).id:0,we=>{
o[oe]=we,w(),he()})}),e.cb.querySelectorAll("[data-sin-cortina]").forEach(ae=>{let oe=ae.dataset.sinCortina;ae.setAttribute("aria-label","Quitar: "+V[oe].toLowerCase()),ae.onclick=()=>{o[oe]=null,w(),he(),e.cb.querySelector(
`[data-cortina=${oe}]`).focus({preventScroll:!0})}});let G=e.web+"/radio",le=!1,$=0,h=()=>a("titulo").value.trim(),C=()=>a("habla").value.trim();function x(){let ae=y(),oe=ae.fase==="aire"&&ae.confirmada&&!le,we=a("difun\
de");if(we.hidden===oe&&(we.hidden=!oe),!oe)return;let Ge=a("dif-avisa");Ge.disabled=$>0,mt(Ge,$?"Avisaste a "+vn($):"Avisar a todos")}a("dif-x").onclick=()=>{le=!0,x()},a("dif-avisa").onclick=async()=>{f("Avisar que est\
ás en vivo",'<label>Aviso<input id="cb-av-t" type="text" maxlength="60" autocomplete="off"></label><label>Qué dice<input id="cb-av-x" type="text" maxlength="240" autocomplete="off"></label><p id="cb-av-dice" role="statu\
s">Mirando a cuántas personas les llega…</p>',[["Ahora no",k,"",!0],["Avisar",O,"fuerte"]]);let ae=h(),oe=C(),we="Estamos en vivo: "+ae;a("av-t").value=ae&&we.length<=60?we:"Estamos en vivo",a("av-x").value=(ae&&we.length>
60?ae+". ":"")+(oe?"Con "+oe+". ":"")+"Toca para escucharnos.";let Ge=a("hoja-b").lastChild,Ne=a("av-dice");Ge.disabled=!0;let ce;try{ce=await e.correo("alcance",{},12e3)}catch(Y){if(!Ne.isConnected)return;mt(Ne,Y&&Y.motivo===
"sesion"?"Entra primero a tu cuenta de la página, en «Mensajes». Después vuelve a tocar «Avisar a todos».":Y&&Y.motivo==="no"?"Tu cuenta no puede mandar avisos: los manda la Administración.":"No se pudo preguntar.\
 Revisa tu internet e intenta otra vez.");return}if(!Ne.isConnected)return;let Le=ce&&ce.todos||{personas:0,conAvisos:0},H=o.avisoEn?Math.round((Date.now()-o.avisoEn)/6e4):1e9;Ne.textContent="",Ne.append("Le llega a ",In(
"b","",vn(Le.personas))," en la campana de la página"+(Le.conAvisos?", y a "+Le.conAvisos+" también en su teléfono":"")+"."),H<180&&Ne.append(In("span","cb-av-ya","Ya avisaste hace "+(H<2?"un momento":H<60?H+" minutos":
H<120?"una hora":"dos horas")+".")),mt(Ge,H<180?"Avisar otra vez":"Avisar a "+vn(Le.personas)),Ge.disabled=!Le.personas};async function O(){let ae=a("av-t").value.trim(),oe=a("av-x").value.trim(),we=a("hoja-b").lastChild;
if(!ae||!oe){(a("av-t").value.trim()?a("av-x"):a("av-t")).focus();return}if(!we.disabled){we.disabled=!0,mt(we,"Avisando…");try{let Ge=await e.correo("aviso",{titulo:ae,texto:oe});$=Number(Ge&&Ge.personas)||1,o.avisoEn=
Date.now(),w(),e.hizo("aviso","Avisó a "+vn($)+" que estaba en vivo",{n:$}),a("av-t")&&k(),e.contarle("Listo: ya le avisaste a "+vn($)+".",!0),x()}catch(Ge){let Ne=Ge&&Ge.motivo==="no"?"Ese mismo aviso salió hace un mom\
ento. Espera diez minutos o cámbiale el texto.":"No se pudo mandar. Revisa tu internet e intenta otra vez.";if(!a("av-dice")){e.contarle(Ne);return}mt(a("av-dice"),Ne),we.disabled=!1,mt(we,"Intentar otra vez")}}}a("dif-\
pasa").onclick=()=>{let ae="Estamos en vivo en la Radio Avivando el Fuego"+(h()?": «"+h()+"»":"")+(C()?", con "+C():"")+". Escúchanos aquí: "+G;f("Compartir la radio",'<p>Este mensaje ya va con el enlace para oírte:<\
/p><p class="cb-pasa" id="cb-av-p"></p>',[["Copiar",async()=>{let we=[...a("hoja-b").children].find(Ge=>Ge.dataset.copia);try{await navigator.clipboard.writeText(ae),mt(we,"Copiado")}catch{let Ne=document.createRange();Ne.
selectNodeContents(a("av-p"));let ce=getSelection();ce.removeAllRanges(),ce.addRange(Ne),mt(we,"Cópialo de arriba")}}],["WhatsApp",()=>{k(),window.open("https://wa.me/?text="+encodeURIComponent(ae),"_blank","noopener")},
navigator.share?"":"fuerte"]].concat(navigator.share?[["Compartir…",()=>{k(),navigator.share({text:ae}).catch(()=>{})},"fuerte"]]:[])),a("av-p").textContent=ae,a("hoja-b").firstChild.dataset.copia="1"};let ie=()=>Array.
isArray(o.armados)?o.armados:[],K=()=>ie().find(ae=>ae.t===h()),ye=()=>({t:h(),h:C(),dura:o.dura||0,hasta:o.dura==="hora"&&o.hasta||"",entrada:te("entrada"),despedida:te("despedida"),fila:e.mesa().fila()}),We=ae=>(ae||[]).
map(oe=>oe.id).join(),oa=ae=>JSON.stringify([ae.h,ae.dura,ae.hasta,ae.entrada&&ae.entrada.id,ae.despedida&&ae.despedida.id,We(ae.fila)]),Ve=ae=>ae+(ae===1?" canción":" canciones");a("arma").onclick=()=>{let ae=ye(),oe=e.
mesa().solas();if(ae.t){if(!K()&&ie().length>=12){e.contarle("Ya tienes 12 programas guardados. Abre uno que ya no uses y toca «Quitar».");return}o.armados=[ae].concat(ie().filter(we=>we.t!==ae.t)),w(),he(),Z(),e.contarle(
"«"+ae.t+"» quedó guardado en este equipo"+(ae.fila.length?", con "+Ve(ae.fila.length):"")+". La próxima vez tócalo debajo de «Quién habla»."+(oe?" Lo que pusiste «De este equipo» no se guarda: añádelo antes a la\
 radio.":""),!oe)}},a("desarma").onclick=()=>{let ae=h();o.armados=ie().filter(oe=>oe.t!==ae),w(),he(),Z(),e.contarle("«"+ae+"» ya no está guardado.",!0)};function Ee(ae){a("titulo").value=ae.t,a("habla").value=ae.h||
"",Object.assign(o,{titulo:ae.t,habla:ae.h||"",dura:ae.dura||0,entrada:ae.entrada||null,despedida:ae.despedida||null}),ae.hasta&&(o.hasta=ae.hasta),w(),he(),Z();let oe=ae.fila||[],we=e.mesa().fila(),Ge=()=>{e.mesa().ponerFila(
oe),he()};if(!(!oe.length||We(oe)===We(we))){if(!we.length&&!e.mesa().solas()){Ge();return}f("¿Poner también su música?","<p></p>",[["Dejar la que tengo",k,"",!0],["Poner la suya",()=>{k(),Ge()},"fuerte"]]),a("hoja-c").
firstChild.textContent="«"+ae.t+"» tiene guardadas "+Ve(oe.length)+". Se cambian por lo que hay ahora en tu fila."}}let de=!1,Re=ae=>ae.t!==h()||oa(ae)!==oa(ye());function Z(){let ae=a("recientes"),oe=h(),we=ie().filter(
Re),Ge=(o.recientes||[]).filter(Ne=>Ne.t!==oe&&!we.some(ce=>ce.t===Ne.t)).slice(0,5);ae.textContent="",ae.hidden=!(we.length||Ge.length)||y().fase!=="lista",we.forEach(Ne=>{let ce=In("button","cb-guardada",Ne.t);ce.insertAdjacentHTML(
"afterbegin",e.I.estrella),ce.setAttribute("aria-label","Abrir «"+Ne.t+"», guardado con su música"),ce.onclick=()=>Ee(Ne),ae.append(ce)}),Ge.forEach(Ne=>{let ce=In("button","",Ne.t);ce.onclick=()=>{a("titulo").value=Ne.
t,a("habla").value=Ne.h||"",o.titulo=Ne.t,o.habla=Ne.h||"",w(),Z(),he()},ae.append(ce)})}function he(){a("dura").value=String(o.dura||0),a("hasta-l").hidden=o.dura!=="hora",document.activeElement!==a("hasta")&&(a("hasta").
value=o.hasta||"");for(let we of["entrada","despedida"]){let Ge=te(we),Ne=e.cb.querySelector(`[data-cortina=${we}]`);mt(Ne.lastChild,Ge?Ge.t+(Ge.s?" · "+Un(Ge.s):""):"Nada"),Ne.dataset.hay=String(!!Ge),e.cb.querySelector(
`[data-sin-cortina=${we}]`).hidden=!Ge}let ae=te("entrada"),oe=te("despedida");a("cortinas").hidden=!ae&&!oe,mt(a("cortinas"),[ae?"Tu micrófono se abre solo cuando acaba la entrada.":"",oe?"Al terminar, toca «Despedirme\
»: suena y el programa se cierra solo.":""].filter(Boolean).join(" ")),Fe(),x()}function Fe(){let ae=h(),oe=K(),we=!!oe&&!Re(oe);we!==de&&(de=we,Z()),a("armado").hidden=!ae||y().fase!=="lista",a("arma").hidden=!!we,mt(a(
"arma"),oe?"Guardar los cambios":"Guardar este programa para otra vez"),a("arma-ya").hidden=!we,a("desarma").hidden=!oe}return{pintar:he,fichas:Z,tic:q,queda:E,pintarArmado:Fe,difunde:x,entrada:()=>te("entrada"),despedida:()=>te(
"despedida"),plazo:()=>E()==null?"":[o.dura,o.hasta,m].join(),empezo:()=>{u=Date.now(),m=0,p=!1,l=0,le=!1,$=0,q(),x()},acabo:()=>{u=0,q(),x()},olvidar:ae=>{["entrada","despedida"].forEach(oe=>{te(oe)&&ae.includes(o[oe].id)&&
(o[oe]=null)}),o.armados=ie().map(oe=>Object.assign({},oe,{entrada:oe.entrada&&ae.includes(oe.entrada.id)?null:oe.entrada,despedida:oe.despedida&&ae.includes(oe.despedida.id)?null:oe.despedida,fila:(oe.fila||[]).filter(we=>!ae.
includes(we.id))})),w(),he()},renombrar:(ae,oe)=>{["entrada","despedida"].forEach(we=>{te(we)&&o[we].id===ae&&(o[we].t=oe)}),w(),he()},usa:ae=>["entrada","despedida"].filter(oe=>te(oe)&&o[oe].id===ae).map(oe=>"tu música \
de "+oe).join(" y "),_:()=>({queda:E(),tono:b,mas:m,sin:p,avisados:$,fuera:le,guardados:ie().map(ae=>ae.t)})}}var en="audio/webm;codecs=opus",as=[1e3,2e3,4e3,8e3,15e3],ql=600*1e3,ts=1600,jl=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,va={mic:'<\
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
6-.8z"/></svg>',puntos:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'},ns=e=>{e=Math.
max(0,Math.floor(e));let a=Math.floor(e/3600),o=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(o).padStart(2,"0")+":"+String(w).padStart(2,"0")},Ll=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.round(
e/1048576))+" MB",zl=(e,a)=>`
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
    <section class="cb-frente" aria-label="Estado y micrófono">${br(va)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>${Xr}
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
        <button type="button" class="cb-escucha" id="cb-escucha" aria-pressed="false" hidden><i>${va.play}</i><span>Escuchar la radio</span></button>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Kr(va)}${_r(va)}${Yi(va)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${va.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${va.atras}</button>
      <div class="cb-a-dos">${Or(va)}${Ai(va)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${ho}${Rr}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><but\
ton type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${va.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden\
="true"></i><span></span></button></div>${hr(va)}${Pi(va)}${Wr(va)}
        <div class="cb-mando">${vo}${vr}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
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
${_i(va)}
${tr()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${va.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${va.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Oi(va)}
${Qi(va)}
${nr()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${va.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>${Zr(va)}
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
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${Ki}
      </section>
    </div>
    <div class="cb-espacio">${$r(va)}
${or()}
    </div>
  </div>
${Ri(va)}${Ti(va)}${gr(va)}${Nr(va)}${Fr(va)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Dl=e=>it?`<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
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
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`,xl=(e,a)=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <li>En <b>Al empezar suena</b> eliges tu música de entrada: suena sola al salir al aire, y cuando acaba se abre tu micrófono. Si quieres hablar antes, encima de la música, abre tú el micrófono. Con invitados, mientra\
s suena conversan solo entre ustedes, y al acabar salen todos juntos.</li>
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
    ${Dl(a)}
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
</dd></dl>`]});function os({CFG:e,letras:a,donde:o,limpiarTitulo:w,movil:f,radio:k}){let y=document.getElementById("webdj-original");y&&(y.hidden=!0);let u=document.getElementById("footer");u&&(u.hidden=!0);let m=document.
createElement("div");m.innerHTML=zl(a,e).trim(),o.insertAdjacentElement("afterbegin",m.firstChild);let p=document.getElementById("cb"),l=t=>document.getElementById("cb-"+t),b={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{b=Object.assign(b,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in b&&(f?b.microfono=b.mic:b.mic&&b.vol>130&&(b.vol=100),delete b.mic);let I=()=>{let t={};
return Object.keys(b).forEach(g=>{t[g]=JSON.stringify(b[g])}),t},F=t=>{try{return JSON.parse(t||"{}")||{}}catch{return{}}},E=I();function q(){let t={};try{t=F(localStorage.getItem("af:cabina"))}catch{}let g=I();Object.keys(
g).forEach(z=>{g[z]!==E[z]&&(t[z]=b[z])}),E=g;try{localStorage.setItem("af:cabina",JSON.stringify(t))}catch{}}window.addEventListener("storage",t=>{if(t.key!=="af:cabina")return;let g=F(t.newValue);["emisiones","reciente\
s","oidos","armados"].forEach(z=>{z in g&&JSON.stringify(b[z])===E[z]&&(b[z]=g[z],E[z]=JSON.stringify(g[z]))})});let T="lista",fe=!1,te=!1,V=!1,G=0,le=0,$=null,h=null,C=null,x=null,O=!1,ie=null,K=!1,ye=0,We=0,oa=0,Ve=0,Ee=0,
de=!1,Re=0,Z=!1,he=null,Fe=null,ae=!1,oe=null,we=null,Ge=null,Ne=null,ce=!1,Le=-99,H="",Y=null,Qe,Q,Te,ge,$e,Ze,da,ca,la,Se,i,U,_,X,qe=f||it||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),
Ce=null,ta=null,ga=null,ua=0,L=0,n=!1,M,B=b.microfono||"",ne=0,J=0,d=!1,S=!1,ue="",pe=0,ke=new Set,Pe=new Float32Array(1024);function Je(){let t=navigator.audioSession;if(!t)return;let g=Ce||ua?"play-and-record":T!=="lis\
ta"||Na.activo()||pi()?"playback":"auto";if(t.type!==g)try{t.type=g}catch{}}function He(){if(Je(),!Y){Y=new(window.AudioContext||window.webkitAudioContext);let t=fa=>{let Ma=Y.createGain();return Ma.gain.value=fa,Ma},g=()=>{
let fa=Y.createDynamicsCompressor();return fa.threshold.value=-3,fa.knee.value=0,fa.ratio.value=20,fa.attack.value=.002,fa.release.value=.2,fa};Qe=t(1),Q=t(1),Te=t(0),$e=g(),Ze=Y.createMediaStreamDestination();try{Ze.channelCount=
2}catch{}Qe.connect(Q),Q.connect($e),$e.connect(Ze),da=t(b.vol/100),i=t(1),ca=Y.createBiquadFilter(),ca.type="highpass",ca.frequency.value=80,la=Y.createDynamicsCompressor(),la.threshold.value=-26,la.knee.value=14,la.ratio.
value=3,la.attack.value=.005,la.release.value=.25,U=Y.createAnalyser(),U.fftSize=1024,X=Y.createAnalyser(),X.fftSize=256,X.smoothingTimeConstant=.72,da.connect(U),da.connect(X);let z=Sa.conectar({ctx:Y,G:t,maestro:Qe});Se=
z.entra,z.sale.connect(i),i.connect(Qe);let Ae=h=Ba.conectar({ctx:Y,voz:z.oreja,G:t,limitador:g});z.oreja.connect(Te),ge=t(1),ge.connect(Ae),z.sonidos.connect(ge);let _e=t(1);_e.connect(ge),Ne={ctx:Y,bus:Q,casa:Ae,maestro:Qe,
intimo:Te,musica:_e,G:t,limitador:g},Za.preparar(),ze(),_=Y.createAnalyser(),_.fftSize=512,$e.connect(_),ha.conectar({ctx:Y,maestro:Qe,casa:_e,G:t});let Ke=Y.createConstantSource();Ke.offset.value=0,Ke.connect(Qe),Ke.start(),
setTimeout(Sa.son.preparar,f?600:1500)}return Y.state!=="running"&&Y.resume().catch(()=>{}),Y}function ze(){if(Y){try{da.disconnect(ca)}catch{}try{da.disconnect(Se)}catch{}ca.disconnect(),la.disconnect(),b.modo==="mesa"?
da.connect(Se):(da.connect(ca),ca.connect(la),la.connect(Se))}}let De=()=>(b.modo!=="mesa"||Ta.dentro().length>0)&&!Ba.sinEco(),je=(t,g,z=.02)=>{Y&&t.gain.setTargetAtTime(g,Y.currentTime,z)};function ia(t){if(ga)return ga;
let g,z=ga=new Promise(Ae=>{g=Ae});return s(t,z).then(g,()=>g(!1)),z}async function s(t,g){let z=()=>{ga===g&&(ga=null)};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Ga("Este navegador no deja \
usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),z(),!1;ua++,Je(),He(),xa(),!d&&!t&&Ga("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let Ae=setTimeout(()=>{z(),xa(),
Ga("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),_e=b.modo!=="mesa",Ke={echoCancellation:De()&&(f||"all"),noiseSuppression:_e,
autoGainControl:_e,channelCount:{ideal:_e?1:2}},fa=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:Ke})}catch(Aa){if(Ke.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(
Aa.name))throw Aa;return Ke.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:Ke})}};await aa();let Ma=sa();Ma?Ke.deviceId={exact:Ma.id}:B&&(Ke.deviceId={exact:B});try{let Aa;try{Aa=await fa()}catch(nt){if(!Ke.
deviceId||!/NotFound|Overconstrained/.test(nt.name))throw nt;B="",delete Ke.deviceId,Aa=await fa()}!f&&!Ke.deviceId&&(await aa(),Ma=sa(),Ma&&Oe(Aa.getAudioTracks()[0].label)!==Ma.n&&(Aa.getTracks().forEach(nt=>nt.stop()),
Ke.deviceId={exact:Ma.id},Aa=await fa()));let Pa=pa();v(),Ce=Aa,ta=Y.createMediaStreamSource(Aa),ta.connect(da),M=Y.createAnalyser(),M.fftSize=1024,ta.connect(M),ne=Date.now(),J=0;let Qa=Aa.getAudioTracks()[0];return T===
"lista"&&(R=null),Qa.addEventListener("ended",()=>{Ce===Aa&&(L=Date.now(),T!=="lista"&&!f&&!R&&(R={id:Ma&&Ma.id||B,n:pa()}),v(),Ba.cerrado(),Ga("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),xa(),T===
"graba"&&!K&&Ra.corte(),T!=="lista"&&ee())}),Ea=Date.now(),Va=-99,Pa!==pa()&&(n=!1),await Be(),!0}catch(Aa){let Pa=Aa&&Aa.name;return Ga(Pa==="NotAllowedError"||Pa==="SecurityError"?f?"El micrófono está bloqueado. Toca e\
l candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":Pa===
"NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":Pa==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a to\
car para intentar otra vez.","mal"),!1}finally{clearTimeout(Ae),z(),ua--,xa()}}function v(){if(ta){try{ta.disconnect()}catch{}ta=null}if(Ce){let t=Ce;Ce=null,t.getTracks().forEach(g=>g.stop())}Je()}let R=null;function ee(){
setTimeout(async()=>{if(qe&&document.hidden)return ee();if(!(Ce||T==="lista")){if(R&&(await aa(),!Ue.some(t=>ve(t)||!t.raro)))return l("falta").hidden&&gt("Se soltó tu micrófono y nadie te oye. Conéctalo: vuelve solo."),
ee();await ia()?Ie():ee()}},2500)}let ve=t=>!!R&&(t.id===R.id||t.n===R.n);function Ie(){if(!R||!Ce)return;let t=pa(),g=T==="graba";t===R.n?(R=null,gt("Volvió tu micrófono."+(g?" Toca «Seguir» cuando quieras.":K?"":" \
Ya te oyen otra vez."),!0)):R.dicho||(R.dicho=!0,gt("Se soltó «"+R.n+"». Mientras vuelve, "+(g?"puedes seguir con":"te oyen por")+" «"+t+"»."))}function se(){if(!R||T==="lista"||ga)return;let t=Ue.find(ve);!t||Ce&&pa()===
t.n||(B=t.id,ia(!0).then(g=>{g&&Ie()}))}let Oe=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),Ue=[],ma=0;
async function aa(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}Ba.leer(t),t=t.filter(z=>z.kind==="audioinput"&&z.label);let g=t.find(z=>z.deviceId==="default");Ue=t.filter(z=>z.deviceId&&!/^(default|communications)$/.
test(z.deviceId)).map(z=>({id:z.deviceId,n:Oe(z.label),raro:jl.test(z.label),equipo:!!g&&g.label.endsWith(z.label)})),Ue.sort((z,Ae)=>z.raro-Ae.raro||Ae.equipo-z.equipo)}let sa=()=>Ue.find(t=>t.id===B)||(f?null:Ue[0])||null;
async function Be(){if(await aa(),!Ue.length)return;let t=l("cual");t.textContent="";let g=(Ae,_e)=>{let Ke=document.createElement("option");Ke.value=Ae,Ke.textContent=_e,t.appendChild(Ke)};f&&g("","El de este equipo"),Ue.
forEach(Ae=>g(Ae.id,Ae.n+(Ae.equipo?" (el de este equipo)":Ae.raro?" · programa, no micrófono":"")));let z=Ce&&!f&&Ue.find(Ae=>Ae.n===pa());t.value=(z||sa()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&
navigator.mediaDevices.addEventListener("devicechange",()=>{Tn=!1,Ba.antes(),clearTimeout(ma),ma=setTimeout(async()=>{await aa(),await Be(),Ba.cambio(),se()},250)});let pa=()=>Ce?Oe(Ce.getAudioTracks()[0].label):"",Ca=!1,
ja=(t,g)=>{ue=t,Ca=!!g,pe=Date.now()+7e3,Ga(t,"ojo")};async function Xa(){if(d||f||T!=="lista")return;d=!0;let t=pa(),g=B;ke.add(t),Ga(`«${t}» no da sonido. Pruebo otro micrófono…`,"ojo");let z=new Set([t]);for(let{
id:Ae,n:_e}of Ue.slice())if(!(z.has(_e)||!Ce||T!=="lista")&&(z.add(_e),B=Ae,!!await ia())){for(let Ke=0;Ke<14&&!J;Ke++)await new Promise(fa=>setTimeout(fa,100));if(J){d=!1,ja(`«${t}» no da sonido, así que puse «${_e}\
». Habla para probarlo.`),Ba.abierto();return}ke.add(_e)}Ce&&T==="lista"&&(B=g,await ia()),d=!1,S=!0}let za=0,Va=-99,Ea=0,La=0,ba=0,_a=0,rt=0,et=()=>{U.getFloatTimeDomainData(Pe);let t=0,g=0;for(let z of Pe){t+=z*z;let Ae=Math.
abs(z);Ae>g&&(g=Ae)}return g>.985&&(La=Date.now()),10*Math.log10(t/Pe.length+1e-10)};function Fa(t){if(!(!Ce||Y.state!=="running")){M.getFloatTimeDomainData(Pe);for(let g of Pe)if(g>1e-5||g<-1e-5){!J&&b.microfono!==B&&(b.
microfono=B,q()),J=t;return}}}let c=it?!mn():!qe;function j(){if(!Ce||K||Y.state!=="running")return!1;let t=Ce.getAudioTracks()[0],g=Date.now()-Math.max(J,ne);return g<(document.hidden?400:700)||c&&!t.muted&&t.readyState===
"live"&&g<(qe?8e3:2e4)}let W=0;setInterval(re,100);function re(){if(!Y)return;let t=W=Date.now();T!=="lista"&&Y.state!=="running"&&t-za>1200&&(za=t,Ba.revisar(),Y.resume().catch(()=>{}),Ga("El sonido se detuvo. Lo estoy \
encendiendo otra vez…","mal")),C&&!C.solas&&Ta.dentro().length&&Ho();let g=T==="graba",z=g&&Ra.enPausa(),Ae=ce=Ta.medir(),_e=Ta.privado(),Ke=T==="lista"?"":Ta.nombres(),fa=[T,K,!!Ce,z].join();if(fa!==H&&(H=fa,Ta.cambio()),
Ae&&!ie&&Za.habla(),!Ce){Le=-99,ha.nivelar(Ae),st.nivelar(Ae),Sa.son.nivelar(Ae),vt.voz(!1),p.style.setProperty("--n",0),g&&!ga&&Ga(z?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abri\
r tu micrófono.","ojo");return}let Ma=Le=et();Fa(t);let Aa=t-Math.max(J,ne);g&&qe&&!K&&!z&&!ga&&J&&Aa>2e3&&Ra.corte(),!J&&Aa>1500&&!S&&!d&&!f&&T==="lista"&&Xa(),Va=Math.max(Va-1.1,Ma),Ma>-52&&(Ea=t),Ma>-38&&(ba=t,n=!0);
let Pa=!K&&t-ba<900;(Pa||st.suena())&&!ie&&Za.habla(),ha.nivelar(Pa||Ae),st.nivelar(Pa||Ae),Sa.son.nivelar(Pa||Ae),vt.voz(!K&&Ma>-38),Ba.vigilar(t),p.style.setProperty("--n",Math.max(0,Math.min(1,(Ma+58)/46)).toFixed(2));
let Qa=String(K&&T!=="lista"&&t-ba<700);p.dataset.habla!==Qa&&(p.dataset.habla=Qa);let nt=K&&T==="aire"&&qa<.01&&!ha.cancion()&&!ha.separador()&&!Sa.son.suenan()&&!st.suena();nt||(rt=t),!(be||ga||d||t-_a<700)&&(_a=t,z?Ga(
"En pausa: no se está grabando nada.","ojo"):K?Ga(t<pe&&Ca?ue:x?"Suena tu despedida. Al acabar se cierra solo. Si quieres seguir, abre tu micrófono.":C&&V&&ha.cancion()?_e?"Suena tu entrada. Mientras, hablan solo entre\
 ustedes. Cuando acabe se abren los micrófonos.":"Suena tu entrada. Tu micrófono se abre solo cuando acabe.":_e?g?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Ke?"T\
u micrófono está cerrado. Se oye a "+Ke+(ha.cancion()?" y la música.":"."):st.suena()?"Micrófono cerrado: se oye la otra página"+(ha.cancion()?" y la música.":"."):ha.cancion()?"Micrófono cerrado: solo se oye la mú\
sica.":Sa.son.fondo()&&Sa.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":nt?"Micrófono cerrado y sin música: la radio está en silencio.":g?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oy\
entes no te escuchan.",t-rt>4e3&&!Ke&&!_e?"mal":"ojo"):Aa>2500&&!(f&&J)?Ga(J?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono\
 tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<pe&&(Ca||!n)?Ga(ue,"ojo"):t-Ea>3500?Ga(T==="lista"?"Habla para probarlo: todavía no te oigo. Si \
ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-La<1800?Ga("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Va<-34?Ga("Se oye ba\
jito. Acércate o sube el volumen del micrófono.","ojo"):T==="volviendo"?Ga("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):Ga(T==="aire"?"Te están oyendo bien.":g?"Se está grabando bien.":Ra.
para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let Me=l("fuego"),xe=Me.getContext("2d"),Xe=new Uint8Array(128),Ye=window.matchMedia&&matchMedia("(p\
refers-reduced-motion: reduce)").matches,ra=0,ya=0,qa=0,na=l("nivel"),r=new Float32Array(72);function A(){let t=Me.clientWidth||260,g=Math.min(window.devicePixelRatio||1,2);ra=t,Me.width=Me.height=Math.round(t*g),xe.setTransform(
g,0,0,g,0,0)}function D(t){if(requestAnimationFrame(D),document.hidden||t-ya<32)return;ya=t,(!ra||Me.clientWidth!==ra)&&A();let g=ra/2,z=ra*.315,Ae=!!(Y&&Ce),_e=T==="aire";Ae&&X.getByteFrequencyData(Xe),xe.clearRect(0,0,
ra,ra),xe.lineCap="round";for(let Ke=0;Ke<72;Ke++){let fa=Math.abs((Ke+36)%72-36)/36,Ma=Ae?Math.pow(Xe[2+Math.floor(fa*58)]/255,1.5):0,Aa=Ye?.05:.05+.035*Math.sin(t/700+Ke*.7);r[Ke]+=(Math.max(Ma,Aa)-r[Ke])*.38;let Pa=Ke/
72*Math.PI*2+Math.PI/2,Qa=3+r[Ke]*ra*.15,nt=Math.cos(Pa),jt=Math.sin(Pa);xe.strokeStyle=K?"rgba(180,160,200,.35)":`hsla(${8+r[Ke]*42},100%,${46+r[Ke]*24}%,${Ae?.95:.4})`,xe.lineWidth=ra*.0135,xe.beginPath(),xe.moveTo(g+nt*
z,g+jt*z),xe.lineTo(g+nt*(z+Qa),g+jt*(z+Qa)),xe.stroke()}if(Y){_.getFloatTimeDomainData(Pe);let Ke=0;for(let fa=0;fa<512;fa++){let Ma=Math.abs(Pe[fa]);Ma>Ke&&(Ke=Ma)}qa=Math.max(Ke,qa*.9),na.style.transform=`scaleX(${Math.
min(1,Math.pow(qa,.6)).toFixed(3)})`}if(_e||T==="graba"&&!Ra.enPausa()){let Ke=.5+.5*Math.sin(t/420);xe.strokeStyle=`rgba(${_e?"255,70,20":"251,238,214"},${.25+Ke*.35})`,xe.lineWidth=2,xe.beginPath(),xe.arc(g,g,z-5,0,7),
xe.stroke()}}requestAnimationFrame(D);let be=null,P=null,N=t=>p.querySelectorAll("[data-grabarme]").forEach(g=>Ha(g,t));function me(){if(be||T!=="lista")return;if(P){P.pause(),P=null,xa();return}if(!Ce||!window.MediaRecorder)
return;let t=MediaRecorder.isTypeSupported(en)?en:"",g=new MediaRecorder(Ze.stream,t?{mimeType:t}:{}),z=[];be=g;let Ae=6,_e=()=>{be!==g||g.state==="inactive"||(N(Ae?"Habla ahora… "+Ae:"Un momento…"),Ga("Grabando tu p\
rueba. Solo la oyes tú.","bien"),Ae-- >0?setTimeout(_e,1e3):g.stop())};g.ondataavailable=Ke=>{Ke.data.size&&z.push(Ke.data)},g.onstop=()=>{if(be=null,g.callada||T!=="lista"){xa();return}let Ke=URL.createObjectURL(new Blob(
z,{type:g.mimeType})),fa=new Audio(Ke);P=fa,Ba.por(fa),fa.onended=fa.onpause=()=>{URL.revokeObjectURL(Ke),P===fa&&(P=null),xa()},fa.play().catch(()=>{P=null,xa()}),xa()},g.start(),_e()}let ea=()=>{if(be){be.callada=!0;try{
be.stop()}catch{}}P&&P.pause()},wa=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",ka=(t,g)=>JSON.stringify({type:"hello",data:{mime:en,user:t.u,password:t.p,audio:{channels:2,
bitrate:g}}});function $a(t,g){let z=String(t&&t.reason||"");return/auth/i.test(z)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(z)?{clave:!0,t:"Falta el usuari\
o o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(z)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:g?"La emisor\
a cortó la conexión"+(z?" («"+z+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let Da=()=>{let t=l("usuario").value.trim(),g=l("clave").value;return t&&g?{u:t,
p:g}:null};function Ya(){let t=Da();if(!t)return Vt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let g=l("comprobar");return g.disabled=!0,g.textContent="Comprobando…",Vt(""),new Promise(z=>{let Ae=!1,
_e=!1,Ke=0,fa=(Aa,Pa,Qa)=>{_e||(_e=!0,clearTimeout(Ke),g.disabled=!1,g.textContent="Comprobar la clave",ae=Aa,Vt(Pa,Qa),Aa&&at(t),xa(),z(Aa))},Ma;try{Ma=new WebSocket(wa(),"webcast")}catch{fa(!1,"No se pudo llegar a la e\
misora.","mal");return}Ke=setTimeout(()=>{try{Ma.close()}catch{}fa(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Ma.onopen=()=>{Ae=!0,Ma.send(ka(t,128)),setTimeout(()=>{Ma.readyState===1&&(fa(!0,"Clave cor\
recta. No salió nada al aire.","bien"),Ma.close(1e3))},ts)},Ma.onclose=Aa=>{let Pa=$a(Aa,Ae);fa(!1,Pa.t,"mal")}})}function at(t){if(b.usuario=t.u,q(),ae=!0,window.PasswordCredential&&navigator.credentials)try{navigator.
credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}let Vn=!1,an=0;async function ds(){let t=an;if(an=Date.now(),!(an-t<600||O)){if(T==="graba")
return Ra.terminar();if(T==="lista"&&Ra.para()==="grabar")return ea(),Ra.empezar();if(T!=="lista")return Qo();if(!Vn){Vn=!0;try{await fs()}finally{Vn=!1}}}}async function fs(){if(ft(""),yi.enOtra())return yi.avisarOtra();
if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(en))return ft(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador\
 no puede transmitir. Abre la cabina en Chrome.");if(He(),!l("titulo").value.trim())return ft("Ponle nombre a tu programa.","titulo");if(!Da())return ft("Falta tu clave de locutor.",l("usuario").value.trim()?"clave":"usu\
ario");Na.parar(),Za.sostener();let t=g=>(Za.soltar(),ft(g));if(!Ce){if(!await ia())return t("Primero hay que abrir el micrófono.");Ba.abierto()}if(ea(),oe&&oe.live&&oe.live.is_live&&(await It(),oe&&oe.live&&oe.live.is_live))
return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");lt(te),n||K?$n():Vo()}function Bn(){lt(!1),te&&Ce&&(v(),Ba.cerrado())}function Vo(t=$n,g="Salir así"){let z=0,Ae=Ke=>()=>{clearInterval(
z),Wa(),Ke()},_e=()=>{t===$n&&Za.soltar()};St("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otr\
o",Ae(()=>{_e(),ft("Elige otro micrófono y habla para probarlo.","cual")}),"",!0],[g,Ae(t)]]),z=setInterval(()=>{l("hoja").hidden?(clearInterval(z),_e()):n&&Ae(t)()},150)}let Hn=0;function $n(){let t=Oa.entrada();ha.traer(
[t,Oa.despedida()]);let g=K?5:3;T="conectando",ha.cerrar(),tt("mic"),xa(),window.scrollTo(0,0);let z=()=>St("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${g+1}</p><p>${t?"<b>Primero suena tu entrada.</b> "+(K?
"Tu micrófono está cerrado: lo abres cuando quieras hablar.":Ta.dentro().length?"Cuando acabe se abren solos tu micrófono y el de quien te acompaña.":"Tu micrófono se abre solo cuando acabe."):K?"<b>Entras con el mi\
crófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(K?[["Abrir mi micrófono",()=>{te=!1,lt(!1),z()}]]:[]).concat([["Todavía no",()=>{Date.
now()-an<600||(clearTimeout(Hn),Za.soltar(),T="lista",Bn(),Wa(),xa())}]]));z();let Ae=()=>{let _e=l("cuenta");if(_e&&(_e.textContent=g),g-- >0){Hn=setTimeout(Ae,1e3);return}ln=l("mic"),Wa(),Fe=Da(),ye=0,We=0,oa=0,Ee=0,de=
!1,on(),Bo(t),gn()};Ae()}function Bo(t){if(!t)return;let g=!K;g&&lt(!0),C={m:t,abre:g,ya:!1,solas:!1},Ta.dentro().length&&Ho()}function Ho(){C.solas=!0,Ta.privado()||Ta.secreto(!0)}function $o(){let t=C;C=null,t&&t.solas&&
!t.abre&&Ta.privado()&&Ta.secreto(!1)}function Fo(){!C||C.ya||(C.ya=!0,ha.cortina(C.m,1),V=C.abre,ha.alDia(),xa())}function gn(){clearTimeout(Ve),Ve=0;let t=Number(b.kbps)||128,g={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1,
dado:0,ido:0,idoEn:0};he=g,xa();try{g.ws=new WebSocket(wa(),"webcast")}catch{return yn(g,null)}let z=setTimeout(()=>{if(!g.abierto){try{g.ws.close()}catch{}yn(g,null)}},12e3);g.ws.onopen=()=>{if(clearTimeout(z),g.abierto=
!0,he!==g){g.ws.close(1e3);return}g.ws.send(ka(Fe,t)),g.rec=new MediaRecorder(Ze.stream,{mimeType:en,audioBitsPerSecond:t*1e3}),g.rec.ondataavailable=Ae=>{Ae.data.size&&g.ws.readyState===1&&(g.dado+=Ae.data.size,g.ws.send(
Ae.data))},g.rec.start(1e3),Fo(),setTimeout(()=>{he===g&&g.ws.readyState===1&&ps(g)},ts)},g.ws.onclose=Ae=>{clearTimeout(z),yn(g,Ae)}}function ps(t){t.seguro=!0;let g=T==="volviendo";if(T="aire",oa=0,on(),ye||(ye=Date.now()),
Za.sosteniendo()||Za.sostener(),at(Fe),Vt(""),Xo(),!g){Oa.empezo(),ys(),Ko(),b.emisiones=[{en:Date.now(),t:b.titulo,h:b.habla}].concat(b.emisiones||[]).slice(0,80),q();try{history.pushState({afCabina:1},"")}catch{}}Wn(),
ha.alDia(),xa(),setTimeout(It,4e3),Sa.son.alistarFondo(),document.hidden&&!ie&&(ie={en:Date.now(),reloj:Y.currentTime,cayo:!1},Za.sale())}function yn(t,g){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.
rec.stop()}catch{}if(he!==t||(he=null,fe))return;let z=$a(g,t.abierto);if(!ye||z.clave){wn(!!ye?z.t:""),z.clave&&(ae=!1,Vt(z.t,"mal")),ft(z.t,z.clave?"clave":"");return}if(ie&&(ie.cayo=!0),T="volviendo",de=!1,on(),oa||(oa=
Date.now(),We=0),Date.now()-oa>ql&&!ie){wn("Se perdió la conexión y no se pudo volver.");return}Ve=setTimeout(gn,as[Math.min(We++,as.length-1)]),xa()}window.addEventListener("online",()=>{T==="volviendo"&&!he&&!fe&&(clearTimeout(
Ve),gn()),Ta.mira()});let Go=0;function ms(){let t=Date.now(),g=t-Go>3e3,z=he;if(Go=t,T!=="aire"||!z||!z.ws)return;let Ae=z.ws.bufferedAmount,_e=z.dado-Ae;if(g||!z.idoEn||_e>z.ido||!Ae)z.ido=_e,z.idoEn=t;else if(t-z.idoEn>
(window.AF_ATASCO||2e4)){try{z.ws.close()}catch{}yn(z,null)}}function bs(){clearTimeout(Ve),Ve=0;let t=he;if(he=null,fe=!0,oa=0,T="volviendo",de=!1,on(),t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}
try{t.ws.close(1e3)}catch{}}xa()}function hs(){fe=!1,We=0,lt(!0),gn()}function Qo(){if(T==="conectando"){l("hoja").hidden||Wa(),wn("");return}if(x){Fn();return}let t=Oa.despedida(),g=()=>{Wa(),Wo(900)};St("¿Terminar la t\
ransmisión?",t?"<p>Con <b>Despedirme</b> se cierra tu micrófono, suena tu música de despedida y el programa termina solo.</p>":"<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Wa,"",!0]].concat(t?
[["Terminar ya",g],["Despedirme",()=>{Wa(),Jo(()=>Wo(1300))},"fuerte"]]:[["Sí, terminar",g,"fuerte"]]))}function Wo(t){O||(O=!0,je(Q,0,.25),setTimeout(()=>{O=!1,wn("fin"),je(Q,1)},t))}function Jo(t){let g=Oa.despedida();
if(!g){t();return}an=Date.now(),Ta.dentro().length&&!Ta.privado()&&Ta.secreto(!0),lt(!0),ha.cortina(g,2),x=t,ha.alDia(),xa()}let Fn=()=>{let t=x;x=null,t()};function wn(t){Et.porque(t==="fin"?"":t),x=C=null,Ta.privado()&&
Ta.secreto(!1),clearTimeout(Ve),clearTimeout(Hn),Ve=0;let g=ye?(Date.now()-ye)/1e3:0,z=he;if(he=null,Fe=null,g&&b.emisiones&&b.emisiones[0]&&(b.emisiones[0].fin=Date.now(),q()),z){if(z.fin=!0,z.rec&&z.rec.state!=="inacti\
ve")try{z.rec.stop()}catch{}try{z.ws.close(1e3)}catch{}}fe=!1,Za.soltar(),T="lista",ye=0,g&&(te=!1),Bn(),g?(ha.callar(),Sa.acabo(),st.quitar()):ha.sinCortinas(),Oa.acabo(),we&&(we.release().catch(()=>{}),we=null);let Ae=ws();
try{history.state&&history.state.afCabina&&history.back()}catch{}xa(),It(),g&&Ae.then(_e=>{Ge=_e,St(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su pro\
gramación.":t}${g>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${ns(g)}</dd>${Ee?`<dt>Máximo de oyentes</dt><dd>${Ee}</dd>`:""}${_e?`<dt>Tu copia</dt><dd\
>${Ll(_e.peso)}</dd>`:""}</dl>`,(_e?[["Descargar la copia",()=>{let Ke=document.createElement("a");Ke.href=_e.url,Ke.download=_e.nombre,document.body.appendChild(Ke),Ke.click(),Ke.remove()},"queda"]]:[]).concat([["Ver mi\
s programas",()=>{Wa(),dt.abrir()}]],g>15?[["Ver el reporte",vs]]:[],[["Listo",Wa,"fuerte"]]))})}function vs(){Wa();let t=Et.reporte();tt("reportes"),t.then(g=>{g&&p.dataset.vista==="reportes"&&vt.irA("reportes","/"+g)})}
let Nt=null,Yo="",tn=0,Zo=t=>{Yo=t.title+"|"+t.artist,tn=0,he&&he.ws&&he.ws.readyState===1&&he.ws.send(JSON.stringify({type:"metadata",data:t}))};function Xo(){let t=l("titulo").value.trim(),g=l("habla").value.trim();b.titulo=
t,b.habla=g,q(),Nt={title:t||"En vivo",artist:g||e.station},Zo(Nt)}function gs(){if(T!=="aire"||!Nt)return;let t=b.anuncia!==!1&&K&&ha.cancion(),g=t&&!t.e?{title:t.t,artist:t.f?e.station:t.a||e.station}:Nt;g.title+"|"+g.
artist===Yo?tn=0:tn?Date.now()-tn>1400&&Zo(g):tn=Date.now()}function Ko(){let t=l("titulo").value.trim(),g=l("habla").value.trim();t&&(b.recientes=[{t,h:g}].concat((b.recientes||[]).filter(z=>z.t!==t)).slice(0,5),q(),Gn())}
let Gn=()=>{Oa.fichas(),Oa.pintarArmado(),Oa.difunde()},En=null;function ys(){if(b.copia)try{let t=new MediaRecorder(Ze.stream,{mimeType:en,audioBitsPerSecond:128e3}),g=[];t.ondataavailable=z=>{z.data.size&&g.push(z.data)},
t.start(5e3),En={r:t,partes:g,t:l("titulo").value.trim(),d:new Date}}catch{En=null}}function ws(){let t=En;return En=null,t?(Ge&&(URL.revokeObjectURL(Ge.url),Ge=null),new Promise(g=>{let z=()=>{let Ae=new Blob(t.partes,{
type:"audio/webm"}),_e=t.d,Ke=fa=>String(fa).padStart(2,"0");g(Ae.size?{url:URL.createObjectURL(Ae),peso:Ae.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+_e.getFullYear()+"-"+Ke(_e.getMonth()+1)+
"-"+Ke(_e.getDate())+" "+Ke(_e.getHours())+"."+Ke(_e.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")z();else{t.r.onstop=z;try{t.r.stop()}catch{z()}}})):Promise.resolve(null)}let ei=0,ai=0,nn=0,on=()=>{Re=0,Z=!1},
ti=()=>{T==="aire"&&++Re>=(de?3:9)&&(de=!1,Z=!0,rn())},ni=()=>!!nn&&Date.now()-nn>2e4,Qn=()=>oe&&oe.listeners&&oe.listeners.current||0,oi=()=>Math.max(0,Qn()-(ni()?1:0)),ii=()=>{let t=Qn(),g=ni()&&t>0;return t===1?g?"1 o\
yente: tú":"1 oyente":t+" oyentes"+(g?", contigo":"")};function It(){return clearTimeout(ei),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store",signal:window.AbortSignal&&AbortSignal.timeout?AbortSignal.timeout(9e3):
void 0}).then(t=>t.ok?t.json():Promise.reject()).then(t=>{oe=t,ai=Date.now();let g=!!(t.live&&t.live.is_live);T==="aire"&&(Ee=Math.max(Ee,oi()),g?(de=!0,on()):ti()),l("oyentes").innerHTML=va.gente+" "+ii(),l("oyentes").hidden=
!1,rn()}).catch(()=>{oe=null,ti(),rn()}).then(()=>{ei=setTimeout(It,T==="aire"&&(!de||Re)?4e3:12e3)})}function rn(){let t=oe&&oe.now_playing&&oe.now_playing.song,g=l("suena");if(T==="graba")g.textContent="La radio sigue \
con lo suyo: esto no sale al aire.";else if(T==="aire")g.textContent=de?c?f||it?"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"La emisora confirma: estás en toda la radio. Puedes mirar otras\
 páginas.":"Estás en toda la radio. Si sales de aquí, tu música sigue.":Z?"No puedo confirmar que te oigan. Revisa tu internet: si se corta, vuelvo a entrar sola.":"Entrando… los oyentes te oirán en unos segundos.";else if(T===
"volviendo")g.textContent=fe?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(T==="conectando")g.textContent="Entrando a la emisora…";else if(!oe)g.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(oe.live&&oe.live.is_live)g.textContent="Ahora mismo hay alguien al aire: "+(w(t&&t.title)||"programa en v\
ivo");else{let z=Math.round((oe.now_playing&&oe.now_playing.remaining||0)-(Date.now()-ai)/1e3);Ha(g,"En la radio suena "+(w(t&&t.title)||"la programación")+(z>0?" · le quedan "+Math.floor(z/60)+":"+String(z%60).padStart(
2,"0"):""))}}async function Wn(){try{navigator.wakeLock&&T!=="lista"&&!we&&(we=await navigator.wakeLock.request("screen"),we.addEventListener("release",()=>{we=null}))}catch{}}document.addEventListener("visibilitychange",
()=>{if(T==="graba"&&Ra[document.hidden?"sale":"vuelve"](),document.hidden){(T==="aire"||T==="volviendo")&&Y&&(ie={en:Date.now(),reloj:Y.currentTime,cayo:!1},Za.sale());return}let t=ie;ie=null,Wn(),Y&&Y.state!=="running"&&
Y.resume().catch(()=>{}),T==="lista"?It():t&&Es(t)});let ri=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function si(){Ce&&!K&&setTimeout(()=>{T!=="lista"&&Ce&&!K&&!ga&&!document.hidden&&
(qe?Date.now()-J>1200||Ce.getAudioTracks()[0].muted:!j())&&ia(!0)},1300)}function Es(t){let g=(Date.now()-t.en)/1e3,z=Za.vuelve()||{canciones:[],nada:0},Ae=g-(Y.currentTime-t.reloj),_e=z.canciones,Ke="la radio siguió con\
 su programación.",fa=it&&!K&&z.sinVoz>3e3?mn()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+ri(z.sinVoz/1e3)+": otra aplicación usó el sonido, o no abr\
iste la Cabina en Safari.":"";if(si(),z.cedida){gt("Volviste al aire"+(Sa.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Ke+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){gt((T==="aire"?"Estás \
otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Ke,!0);return}if(Ae>7){gt("Sigues al aire. Tu teléfono detuvo la Cabina "+ri(Ae)+" y en ese rato "+Ke+fa,!0);return}g<3||!f&&!_e.length&&
!z.fondo&&!t.cerro||gt("Sigues al aire. "+(_e.length?"Mientras no estabas siguió tu música: «"+_e[_e.length-1]+"».":z.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":fa?"":"Nada se cortó.")+(K?
" Tu micrófono está cerrado.":fa),!0)}window.addEventListener("beforeunload",t=>{(T==="aire"||T==="volviendo"||T==="graba"||Ra.subiendo()||Ct.sube()||Ta.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.
addEventListener("popstate",()=>{if(!Jn.atras()&&(T==="aire"||T==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Qo()}});let Jn=rr(),Yn=t=>document.documentElement.classList.toggle("cb-tapado",t||!l("hoja").
hidden||ha.abierta()||Ra.abierta()||dt.abierta()||Ta.abierta()||Ct.abierta()),Sn=(t,g)=>Et.anota(t,g),ha=Ni({anota:Sn,$:l,I:va,CFG:e,O:b,recordar:q,motor:He,limpiarTitulo:w,movil:f,tapar:Yn,atras:Jn,almacen:()=>Ct.almacen,
ver:t=>tt(t),alAire:()=>T!=="lista",hablaLuego:()=>V&&no(),sinFonos:()=>T!=="lista"&&!!Ce&&!K&&!Ba.oye(),sinMusica:()=>Cs(),hablando:()=>!K,despide:()=>!!x,sigue:()=>oo(),noSono:t=>gt("«"+t.t+"», tu música de "+(t.e===
1?"entrada":"despedida")+", no se pudo tocar."),renombrada:(t,g)=>Oa.renombrar(t,g),olvidadas:t=>Oa.olvidar(t),empieza:t=>{(!t||t.e!==2)&&oo(),C&&C.ya&&(!t||t.e!==1)&&$o(),Sa.son.pararFondo(),T==="lista"&&Na.parar(),setTimeout(
Kn,60)},oir:()=>Na,cerrada:()=>St("Se cerró tu sesión del panel","<p>Por eso no suena la música de la radio. Ábrela, entra como siempre y vuelve aquí: "+(T==="graba"?"tu grabación":"tu programa")+" sigue.</p><p>Mie\
ntras tanto puedes poner música <b>de este equipo</b>.</p>",[["Ahora no",Wa,"",!0],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),Wa()},"fuerte"]])}),Zn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},
Ba=Zi({$:l,O:b,recordar:q,motor:He,suave:je,hoja:St,cerrarHoja:Wa,abrirMic:ia,avisar:t=>ja(t,!0),pintar:()=>xa(),yo:()=>({fase:T,mudo:K,flujo:Ce,crudo:M,senal:J,mics:Ue,ocupado:!!be||!!ga||d})}),Sa=Wi({anota:Sn,$:l,O:b,recordar:q,
motor:He,movil:f,mesa:()=>ha,pintar:()=>xa(),yo:()=>({aire:T!=="lista",graba:T==="graba",abierto:!!Ce,oye:Ba.oye()})}),Za=Xi({movil:qe,foto:e.logo,otraVez:()=>Kn(),mirar:()=>{Date.now()-W>150?re():(Fa(Date.now()),ce=Ta.medir())},
mesa:()=>ha,pausar:()=>Ra.alternar(),son:()=>Sa.son,sinPrueba:()=>Sa.dejarPrueba(),ceder:bs,retomar:hs,yo:()=>({aire:T==="aire"||T==="volviendo",graba:T==="graba",pausa:T==="graba"&&Ra.enPausa(),mudo:K,abierto:!qe&&!K&&(!!Ce||
Date.now()-L<1e4),parado:!!Y&&Y.state!=="running",voz:j()||Ta.acompanan(),habla:Math.max(Ce&&!K?ba:0,st.cuando(),Ta.cuando()),otra:st.puesta(),suena:!!ha.cancion()||!!ha.separador()||Sa.son.suenan()>0||st.suena(),cancion:ha.
cancion()})}),st=ji({$:l,O:b,movil:f,motor:He,piezas:()=>Ne,avisar:t=>ja(t,!0),pintar:()=>xa(),anota:Sn}),An=window.AF_WEB||e.webOrigin,vt=ir({$:l,web:An,ver:t=>tt(t),seVe:t=>(window.innerWidth<900||ao()?p.dataset.vista:
t==="guion"?p.dataset.centro:p.dataset.derecha)===t,sinLeer:Ss,hola:t=>{t==="mensajes"&&Ta.mira()},pantalla:t=>{p.dataset.pantalla=String(t),Mn()},trae:(t,g)=>Ct.trae(t,g),yo:()=>{let t=ha.cancion(),g=ha.queda();return{alAire:T===
"aire"||T==="volviendo",desde:ye||null,microfono:Ce?K?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&g?Math.round(g):null}}});function Ss(t){Xn=t,p.querySelectorAll(".cb-cuantos").forEach(g=>{g.hidden=!t,Ha(g,
t>99?"99+":String(t))}),l("ver-mens").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),hi()}let Xn=0,Ut={$:l,I:va,CFG:e,O:b,recordar:q,motor:He,movil:f,limpiarTitulo:w,hoja:St,cerrarHoja:Wa,tapar:Yn,atras:Jn,
faltar:t=>ft(t),contarle:(t,g)=>gt(t,!!g),pintar:()=>xa(),mesa:()=>ha,efectos:()=>Sa,audifonos:Ba,casa:()=>h,oir:()=>Na,escuchar:()=>di(),sinVolumen:it,usa:t=>Oa.usa(t)},dt=ki(Object.assign({hizo:(...t)=>Et.hizo(...t),grabadora:()=>Ra,
zona:()=>oe&&oe.station&&oe.station.timezone||"America/Chicago",aire:()=>T!=="lista"&&T!=="graba",grabar:()=>{tt("mic"),Ra.elegir("grabar"),window.scrollTo(0,0)}},Ut)),li=!1,Ra=yr(Object.assign({hayEntrada:()=>!!Oa.entrada(),
entrada:()=>b.entradaGraba===!1?null:Oa.entrada(),cambiaEntrada:()=>{b.entradaGraba=b.entradaGraba===!1,q()},alistarEntrada:Bo,ponerEntrada:Fo,hayDespedida:()=>!!Oa.despedida(),despedirse:Jo,despide:()=>!!x,despideYa:()=>{
je(Q,0,.25),setTimeout(()=>{x&&Fn(),je(Q,1)},350)},traer:()=>ha.traer([Oa.entrada(),Oa.despedida()]),pronto:t=>{li=t,t&&Na.parar(),Ta.cambio()},guardada:t=>Et.guardada(t),programas:()=>dt,abrirMic:t=>ia(t),voz:t=>lt(t),habla:()=>{
te=!1},despierta:()=>Wn(),sigueFuera:()=>c,esperarVoz:t=>Vo(t,"Grabar así"),nodo:()=>$e,chorro:()=>Ze.stream,yo:()=>({aire:T==="aire"||T==="volviendo",mudo:K,callado:te,flujo:Ce,oida:n,conSenal:J}),fase:t=>{t==="lista"&&
Ta.privado()&&Ta.secreto(!1),T=t,_a=0,t==="graba"?(Oa.empezo(),c&&Za.sostener()):t==="lista"&&(x=C=null,Oa.acabo(),Za.soltar(),st.quitar()),t==="graba"&&tt("mic"),Ta.cambio()},suelta:()=>{te=!1,Bn(),we&&(we.release().catch(
()=>{}),we=null)}},Ut)),Ta=Ir(Object.assign({cb:p,web:An,correo:(...t)=>vt.correo(...t),nodos:()=>Ne,anota:Sn,hizo:(...t)=>Et.hizo(...t),silenciar:t=>{let g=t?C:null,z=V;lt(t),g&&(C=g,V=z,ha.alDia(),xa())},aMensajes:()=>tt(
"mensajes"),yo:()=>({fase:T,mudo:K,flujo:Ce,pausa:T==="graba"&&Ra.enPausa(),pronto:T==="conectando"?"aire":li?"graba":"",titulo:b.titulo||"",habla:(b.habla||"").trim(),nivel:Le,hace:ci(),queda:Oa.queda(),plazo:Oa.plazo()}),
ecoDe:()=>{if(!Ce||ga||!De())return;Ce.getAudioTracks()[0].getSettings().echoCancellation===!1&&ia(!0)},timbre:()=>{Zn([90,60,90]),!(!Y||Y.state!=="running"||T!=="lista"&&!Ba.oye())&&[[784,0],[1047,.16]].forEach(([t,g])=>{
let z=Y.createOscillator(),Ae=Y.createGain(),_e=Y.currentTime+g;z.frequency.value=t,Ae.gain.setValueAtTime(0,_e),Ae.gain.linearRampToValueAtTime(.16,_e+.015),Ae.gain.exponentialRampToValueAtTime(.001,_e+.5),z.connect(Ae),
Ae.connect(h),z.start(_e),z.stop(_e+.55)})},hablan:t=>l("inv-on").toggleAttribute("data-habla",t.length>0)},Ut)),Et=Br({movil:f,correo:(...t)=>vt.correo(...t),empieza:()=>Ta.empieza(),cuentas:()=>Ta.cuentas(),mira:()=>({
fase:T,desde:ye,cedida:fe,flujo:!!Ce,mudo:K,pausa:T==="graba"&&Ra.enPausa(),fuera:!c&&!!ie,cancion:ha.cancion(),fondo:Sa.son.suenan()?Sa.son.fondo():null,efecto:Sa.activa()==="natural"?"":Sa.nombre(),titulo:Nt&&T!=="grab\
a"?Nt.title:b.titulo,habla:b.habla,habla1:!!Ce&&!K&&Date.now()-ba<900,suena:!!ha.cancion()||!!Sa.son.fondo()&&Sa.son.suenan()>0||st.suena(),ellos:ce,oyentes:oe&&oe.listeners?oi():null})}),ci=()=>T==="graba"?Math.round(Ra.
dura()*1e3):ye?Date.now()-ye:null,Oa=es(Object.assign({cb:p,web:An,correo:(...t)=>vt.correo(...t),hizo:(...t)=>Et.hizo(...t),cambio:()=>Ta.cambio(),acompanado:()=>Ta.dentro().length>0,yo:()=>({fase:T,confirmada:de,lleva:ci()||
0})},Ut)),Ct=Gr(Object.assign({pide:dt.pide,enviar:dt.enviar,buscar:dt.buscar,entrar:dt.entrar,misProgramas:t=>dt.abrir(t),oirPrograma:dt.oirlo,aReportes:()=>tt("reportes"),hizo:(...t)=>Et.hizo(...t),zona:()=>oe&&oe.station&&
oe.station.timezone||"America/Chicago",np:()=>oe,oyentes:()=>Qn()?ii():"",yo:()=>({fase:T}),seVe:()=>p.dataset.vista==="radio"},Ut)),Tn=!1,ui=()=>T==="aire"||T==="volviendo",Na=Jr(Object.assign({radio:k,sesion:()=>Je(),np:()=>oe,
yo:()=>({fase:T}),conBoton:()=>p.dataset.pantalla!=="true"&&(window.innerWidth>=900||["mic","radio"].includes(p.dataset.vista)),calla:()=>{T==="lista"&&(ha.pausar(),Sa.son.pararFondo())},cambia:()=>{!Na.radio()||!Na.suena()?
nn=0:nn||(nn=Date.now()),ha.oido(),dt.oido(),Ct.oido(),fi()}},Ut));function di(){if(Na.radio()&&Na.suena()){Na.parar();return}if(T==="lista"||!Ce||K||Ba.oye()||Tn){Na.oirRadio();return}St("¿Tienes puestos tus audífonos?",
"<p>Tu micrófono está abierto. Si la radio suena por los parlantes, el micrófono la recoge y tu programa se oye repetido.</p>",[["Ahora no",Wa],["Silenciarme y escuchar",()=>{Wa(),lt(!0),Na.oirRadio()}],["Sí, los teng\
o",()=>{Wa(),Tn=!0,Na.oirRadio()},"fuerte"]])}function fi(){let t=l("escucha"),g=Na.radio()&&Na.suena(),z=ui(),Ae=String(g);t.hidden=!Na.hayRadio()||T==="graba"||T==="conectando"||!!Na.va(),t.dataset.va!==Ae&&(t.dataset.
va=Ae,t.setAttribute("aria-pressed",Ae),t.firstChild.innerHTML=g?va.pausa:va.play),Ha(t.lastChild,g?Na.comoVa()||"Dejar de escuchar":z?"Oír cómo sale":"Escuchar la radio");let _e=z&&g&&!Na.comoVa();ge&&ge.calla!==_e&&(ge.
calla=_e,je(ge,_e?0:1,.12))}function pi(){if(T!=="lista")return null;let t=Ra.oyendo(),g=ha.cancion();if(t)return{t:t.t,a:"Tu grabación",alterna:t.alterna};if(g)return{t:g.t,a:g.a,foto:g.art,alterna:ha.alternar,otra:ha.
otra};let z=Sa.son.suenan()?Sa.son.fondo():null;return z?{t:z.n,a:"Fondo",alterna:()=>Sa.son.pararFondo()}:null}function Kn(){T==="lista"&&(Je(),Za.deAqui(pi(),Na.activo()))}l("escucha").onclick=()=>di();let Ha=(t,g)=>{t.
textContent!==g&&(t.textContent=g)};function Ga(t,g){let z=l("dice");Ha(z,t),z.dataset.tono=g||""}function Vt(t,g){let z=l("entrada-dice");z.hidden=!t,Ha(z,t),z.dataset.tono=g||""}let As={mic:"mic",cual:"mic",titulo:"pro\
grama",clave:"programa",usuario:"programa"},mi={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},eo="efectos";function tt(t){t==="sonidos"?t=eo:mi[t]==="sonidos"&&(eo=t);let g=mi[t]||t;t==="guion"||t===
"musica"?sn("centro",t):(t==="mensajes"||g==="sonidos")&&sn("derecha",t==="mensajes"?t:"sonidos"),p.dataset.vista!==t&&(p.dataset.vista=t,p.querySelectorAll("[data-ver]").forEach(z=>{z.dataset.ver===g?z.setAttribute("ari\
a-current","page"):z.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),p.querySelectorAll(".cb-lados button").forEach(z=>z.setAttribute("aria-pressed",String(z.dataset.lado===eo))),p.querySelectorAll(
"[data-espacio]").forEach(z=>{z.dataset.espacio===(ao()?t:"mic")?z.setAttribute("aria-current","page"):z.removeAttribute("aria-current")}),t==="separadores"&&ha.precargar(),t==="efectos"&&(He(),Sa.son.preparar()),t==="ra\
dio"&&Ct.abrir(),to(),Na.pintar()}function sn(t,g){p.dataset[t]=g,p.querySelectorAll("[data-"+t+"]").forEach(z=>{z!==p&&z.setAttribute("aria-pressed",String(z.dataset[t]===g))}),to()}function ao(){return p.dataset.vista===
"radio"||p.dataset.vista==="reportes"}let to=()=>{vt.mostrar(window.innerWidth<900||ao()?[p.dataset.vista]:[p.dataset.centro,p.dataset.derecha]),Mn()};function Mn(){let t=window.visualViewport,g=window.innerHeight,z=window.
innerWidth<900&&!!t&&t.scale<1.1&&g-t.height>130&&["guion","mensajes","reportes"].includes(p.dataset.vista);p.dataset.teclado=String(z);let Ae=z?t.offsetTop:p.querySelector(".cb-alto").getBoundingClientRect().bottom+window.
scrollY,_e=z?g-t.offsetTop-t.height:g-p.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;p.style.setProperty("--arriba",Math.round(p.dataset.pantalla==="true"&&!z?0:Ae)+"px"),p.style.setProperty("--abajo",
Math.round(Math.max(0,_e))+"px")}function ft(t,g){let z=l("falta");if(z.hidden=!t,z.dataset.bien="false",Ha(z,t),g){tt(window.innerWidth<900?As[g]:"mic");let Ae=l(g);Ae.scrollIntoView({block:"center",behavior:Ye?"auto":"\
smooth"}),setTimeout(()=>Ae.focus({preventScroll:!0}),Ye?0:350)}}let bi=0;function gt(t,g){ft(t),l("falta").dataset.bien=String(g),clearTimeout(bi),bi=setTimeout(()=>{l("falta").textContent===t&&ft("")},g?8e3:25e3)}let ln=null;
function St(t,g,z){let Ae=null;l("hoja").hidden&&(ln=document.activeElement),l("hoja-t").textContent=t,l("hoja-c").innerHTML=g;let _e=l("hoja-b");_e.textContent="",(z||[["Entendido",Wa,"fuerte"]]).forEach(([Ke,fa,Ma,Aa])=>{
let Pa=document.createElement("button");Aa&&(Ae=Pa),Pa.type="button",Pa.textContent=Ke,Pa.className=Ma==="fuerte"?"cb-fuerte":"cb-suave",Pa.onclick=fa,_e.appendChild(Pa)}),l("hoja").hidden=!1,document.documentElement.classList.
add("cb-tapado"),(Ae||_e.lastChild).focus({preventScroll:!0})}function Wa(){l("hoja").hidden=!0,Yn(!1),ln&&ln.focus&&ln.focus({preventScroll:!0})}function xa(){Je();let t=T==="aire",g=t||T==="volviendo",z=T==="graba",Ae=z&&
Ra.enPausa(),_e=Ra.para()==="grabar";p.dataset.fase!==T&&(p.dataset.fase=T,ha.alDia()),p.dataset.pausa=String(Ae),l("para").hidden=T!=="lista",p.dataset.mic=Ce?K?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",g),Ha(l("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:Ae?"En pausa":"Grabando"}[T]),l("reloj").hidden=!g&&!z;let Ke=l("mic");Ke.querySelector(".cb-\
i").innerHTML=(Ce?K:te)?va.micno:va.mic;let fa=ga?"Abriendo…":Ce?g||z?K?"Hablar":"Silenciar":"Cerrar":R&&T!=="lista"?"Buscando tu micrófono…":te||T!=="lista"?"Abrir micrófono":"Probar micrófono";Ha(Ke.querySelector(
"b"),fa),l("prueba").hidden=!Ce||T!=="lista"||_e,l("listos").hidden=T!=="lista"||_e,Ha(l("m-donde"),g?"Sale al aire":z?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),l("m-donde").classList.toggle("cb-sale",g||
z),be||N(P?"Parar la prueba":"Grabar 6 segundos y oírme");let Ma=l("aire");Ma.classList.toggle("cb-fin",T!=="lista"),Ha(Ma.querySelector("b"),T==="lista"?_e?"Empezar a grabar":"Salir al aire":T==="conectando"?"Cancelar":
x?"Terminar ya":"Terminar"),Ha(Ma.querySelector("small"),T==="lista"?_e?"No sale al aire":"Te escucharán en toda la radio":T==="conectando"?"Todavía no te oyen":x?"Suena tu despedida":z?"Para oírla y guardarla":"La ra\
dio sigue con su programación"),l("cambiar").hidden=!t,l("p-entrada").hidden=g,l("entrada-bien").hidden=!ae,["kbps","copia"].forEach(Qa=>{l(Qa).disabled=g}),p.querySelectorAll("[data-modo]").forEach(Qa=>Qa.setAttribute(
"aria-pressed",String(Qa.dataset.modo===b.modo))),Gn(),rn(),Ba.pintar(),Sa.pintar(),fi(),Na.pintar(),cn(),hi();let Aa=l("titulo").value.trim(),Pa=l("habla").value.trim();Ha(l("a-prog"),Aa?[Aa,Pa].filter(Boolean).join(" ·\
 "):"Nombre, quién habla y tu clave"),vt.estado()}let hi=()=>{let t=Ta.esperan(),g=(t.length?t[0].nombre+" quiere entrar · ":"")+(Xn?"("+Xn+") ":"")+(T==="aire"||T==="volviendo"?"● AL AIRE · Cabina":T==="graba"?"● G\
rabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==g&&(document.title=g)};function cn(){let t=Ms(),g=t!=null&&t<=10;if(g){if(le||(le=Date.now(),Zn([60,80,60])),t<=3.6&&ks(t),G&&Date.now()>=G){vi();return}}else
le&&(le=0,gi());p.querySelectorAll("[data-abre]").forEach(Ja=>{Ja.hidden=!g,g&&Ha(Ja.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let z=T==="graba",Ae=T==="aire"||T==="volviendo"||z,_e=ha.queda(),Ke=K&&
(_e>0||!!ha.cancion()),fa=K?"":Ce?!J&&Date.now()-ne>2500?"nada":"":ga?"":"sin";p.querySelectorAll("[data-llave]").forEach(Ja=>{Ja.hidden=!Ae;let xt=String(K);Ja.dataset.cerrado!==xt&&(Ja.dataset.cerrado=xt,Ja.firstChild.
innerHTML=K?va.micno:va.mic);let ro=Ta.privado();Ja.toggleAttribute("data-nadie",!!fa&&!ro),Ha(Ja.querySelector("b"),ro?"Hablan en privado":K?"Micrófono cerrado":fa==="sin"?"Sin micrófono":fa?"No entra tu voz":z?"Tu vo\
z se graba":"Te oyen"),Ha(Ja.querySelector("small"),ro?"Toca para volver al programa":K?"Toca para hablar":fa==="sin"?"Conéctalo: vuelve solo":fa?"Revisa tu micrófono":"Toca para silenciar tu voz")});let Ma=l("alfin"),
Aa=l("voz-on"),Pa=Sa.activa();if(Aa.hidden=Pa==="natural"||Pa==="locutor",Ma.hidden=!Ae||!K||g||!!x||!(Ke||V),Ma.setAttribute("aria-pressed",String(V)),Ha(Ma,(V?"Hablas al terminar":"Hablar al terminar")+(Aa.hidden?" la \
canción":"")+(V&&_e?" · "+Math.floor(_e/60)+":"+String(Math.floor(_e%60)).padStart(2,"0"):"")),!Aa.hidden){let Ja=Sa.nombre(),xt=/^voz/i.test(Ja)?Ja:"Voz: "+Ja;Aa.dataset.t!==xt&&(Aa.dataset.t=xt,Aa.innerHTML=xt+va.quitar,
Aa.setAttribute("aria-label",xt+". Quitar el efecto"))}x&&_e&&Ha(l("aire").querySelector("small"),"Tu despedida acaba en "+Math.floor(_e/60)+":"+String(Math.floor(_e%60)).padStart(2,"0"));let Qa=l("son-on"),nt=Sa.son.fondo();
if(Qa.hidden=!nt&&!Sa.son.largo(),!Qa.hidden){let Ja=nt?"Fondo: "+nt.n:"Parar sonidos";Qa.dataset.t!==Ja&&(Qa.dataset.t=Ja,Qa.innerHTML=Ja+va.quitar,Qa.setAttribute("aria-label",nt?Ja+". Quitar":Ja))}let jt=l("inv-on"),Bt=Ta.
dentro();jt.hidden=!Bt.length||p.dataset.vista==="mic"||window.innerWidth>=900,jt.hidden||(Ha(jt.firstChild,Array.from(Bt[0].nombre)[0].toUpperCase()),Ha(jt.lastChild,Bt.length>1?Bt[0].nombre+" y "+(Bt.length-1)+" más":
Bt[0].nombre));let qs=+!l("llega").hidden+ +!l("secreto").hidden;l("otra-on").hidden=!st.puesta(),l("chips").hidden=Ma.hidden&&Aa.hidden&&Qa.hidden&&jt.hidden&&!st.puesta(),p.dataset.extra=qs?"3":String(Math.min(3,(g?2:+!l(
"chips").hidden)+ +!l("mini").hidden+ +!l("oye").hidden))}setInterval(()=>{Et.tic(),ms(),Oa.tic(),Oa.difunde(),cn(),Za.rotular(),Kn(),vt.estado();let t=new Date;if(Ha(l("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).
padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),gs(),T==="lista"&&(rn(),Ts(),Oa.pintarArmado()),ye||T==="graba"){let Ae=ns(ye?(Date.now()-ye)/1e3:Ra.dura()),_e=Oa.queda();Ha(l("reloj"),Ae),Ha(l("vivito"),_e==null||_e>
3e5?Ae:l("queda").firstChild.textContent),ye||Ra.pintar()}let g=l("senal"),z=he&&he.ws?he.ws.bufferedAmount:0;if(g.hidden=T!=="aire",T==="aire"){let Ae=z>b.kbps*125*4;Ha(g,Z?"Sin confirmar":Ae?"Internet lento: puede cort\
arse":"Conexión buena"),g.dataset.tono=Ae||Z?"mal":"bien"}},500);function Ts(){let t=!!l("clave").value;try{t=t||l("clave").matches(":-webkit-autofill")}catch{}let g={mic:!!Ce&&n||te,titulo:!!l("titulo").value.trim(),clave:ae||
t&&!!l("usuario").value.trim()};p.querySelectorAll("[data-ir]").forEach(z=>{let Ae=String(g[z.dataset.ir]);z.dataset.si!==Ae&&(z.dataset.si=Ae,z.setAttribute("aria-label",z.textContent+(g[z.dataset.ir]?": listo":": falta")))})}
function lt(t){if(!t&&Ta.privado()&&(Ta.secreto(!1),!K))return;V=!1,C=null,t||(x=null),G=le=0,gi(),K=t,t||(ne=Date.now()),Y&&je(i,t?0:1,.012);let g=!t&&ui()&&!!Ce&&Na.radio()&&Na.suena()&&!Ba.oye()&&!Tn;g&&Na.parar(),_a=
0,ha.alDia(),xa(),!t&&qe&&si(),g&&ja("Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.",!0)}let no=()=>!document.hidden||Ba.oye(),Ms=()=>{if(!V||!K||!no())return null;if(G)
return Math.max(0,(G-Date.now())/1e3);let t=ha.queda();return t>0?t:null};function vi(){lt(!1),ja(T==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),Zn([220])}function oo(){
x&&(x=null,xa())}function Cs(){if(x){Sa.son.fondo()?oo():Fn();return}if(!V){$o();return}if(!no()){V=!1,C=null,ie&&(ie.cerro=!0),cn();return}C||le&&Date.now()-le>3500?vi():(G=Date.now()+5e3,le=le||Date.now(),cn())}function gi(){
if($){try{$.disconnect()}catch{}$=null}}function ks(t){$||!h||!Ba.oye()||($=Y.createGain(),$.gain.value=.14,$.connect(h),[3,2,1].forEach(g=>{let z=Y.currentTime+t-g;if(z<Y.currentTime)return;let Ae=Y.createOscillator(),_e=Y.
createGain();Ae.frequency.value=g>1?880:1320,_e.gain.setValueAtTime(0,z),_e.gain.linearRampToValueAtTime(1,z+.01),_e.gain.exponentialRampToValueAtTime(.001,z+.16),Ae.connect(_e),_e.connect($),Ae.start(z),Ae.stop(z+.18)}))}
p.querySelectorAll("[data-abre-ya]").forEach(t=>{t.onclick=()=>lt(!1)}),p.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{lt(!0),ja("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let io=()=>{
Ce?lt(!K):l("mic").click()};if(p.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=io}),l("inv-on").onclick=()=>tt("mic"),p.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>tt(t.dataset.espacio)}),l("alf\
in").onclick=()=>{V=!V,ha.alDia(),cn()},l("otra-on").onclick=()=>st.quitar(),l("voz-on").onclick=()=>Sa.quitar(),l("son-on").onclick=()=>{Sa.son.largo()&&!Sa.son.fondo()?Sa.son.pararTodo():Sa.son.pararFondo()},l("e-proba\
r").onclick=()=>me(),l("mic").onclick=async()=>{if(!Ce){await ia()&&(te=!1,T==="graba"&&lt(!1),xa(),Ga("Habla para probar: el fuego se mueve con tu voz.","bien"),Ba.abierto());return}if(T==="lista"){v(),Ba.cerrado(),te=!0,
Ga("Micrófono cerrado: si sales así, no te oyen."),xa();return}io()},l("aire").onclick=ds,l("grabarme").onclick=me,l("entrada").addEventListener("submit",t=>{t.preventDefault(),Ya()}),l("ver").onclick=t=>{let g=l("clav\
e"),z=g.type==="password";g.type=z?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(z)),t.currentTarget.setAttribute("aria-label",z?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(
t=>l(t).addEventListener("input",()=>{ae=!1,l("entrada-bien").hidden=!0,Vt(t==="usuario"&&/@/.test(l("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),ft("")})),l("titulo").addEventListener(
"input",()=>{b.titulo=l("titulo").value,q(),ft(""),Gn()}),l("habla").addEventListener("input",()=>{b.habla=l("habla").value,q(),Oa.pintarArmado()}),l("cambiar").onclick=()=>{Xo(),Ko(),b.emisiones&&b.emisiones[0]&&(Object.
assign(b.emisiones[0],{t:b.titulo,h:b.habla}),q());let t=l("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},l("cual").onchange=t=>{B=t.target.value,R=null,pe=0,S=
ke.has(t.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),Ce&&ia()},p.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=()=>{b.modo=t.dataset.modo,q(),ze(),xa(),
Ce&&ia()}}),l("vol").oninput=t=>{b.vol=Number(t.target.value),q(),Y&&je(da,b.vol/100)},l("kbps").onchange=t=>{b.kbps=Number(t.target.value),q()},l("copia").onchange=t=>{b.copia=t.target.checked,q()},l("anuncia").onchange=
t=>{b.anuncia=t.target.checked,q()},p.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>tt(t.dataset.ver)}),p.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>tt(t.dataset.lado)}),["centro","derecha"].
forEach(t=>p.querySelectorAll(".cb-pest [data-"+t+"]").forEach(g=>{g.onclick=()=>sn(t,g.dataset[t])})),p.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(
p.dataset.vista)&&(t.preventDefault(),tt("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Mn),g=p.querySelector(".cb-izq");t.observe(p.querySelector(".cb-barra")),t.observe(p.querySelector(".cb-alto")),new ResizeObserver(
()=>p.style.setProperty("--izq",g.offsetHeight+"px")).observe(g)}window.addEventListener("resize",to),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Mn)),p.querySelectorAll(
"[data-ir]").forEach(t=>{t.onclick=()=>{t.dataset.ir==="mic"?(tt("mic"),Ce||l("mic").click()):ft("",t.dataset.ir)}}),p.addEventListener("click",t=>{let g=t.target.closest("[data-hoja]");if(g){let[z,Ae]=xl(e,f)[g.dataset.
hoja];St(z,Ae)}else t.target.id==="cb-hoja"&&T!=="conectando"&&Wa()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!l("hoja").hidden&&T!=="conectando"){Wa();return}if(t.key==="Tab"&&!l("hoja").hidden){let Ae=[
...l("hoja").querySelectorAll("button, a[href], input, select, textarea")].filter(Ke=>!Ke.disabled&&Ke.offsetParent),_e=Ae.indexOf(document.activeElement);if(!Ae.length)return;(_e<0||_e===(t.shiftKey?0:Ae.length-1))&&(t.
preventDefault(),Ae[t.shiftKey?Ae.length-1:0].focus());return}if(l("hoja").hidden&&(Ra.tecla(t)||dt.tecla(t)||Ta.tecla(t)||Ct.tecla(t))||Ra.abierta()||dt.abierta()||Ta.abierta()||Ct.abierta())return;let g=/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&document.activeElement.type!=="range",z=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!g&&l("hoja").hidden;if((t.key==="m"||t.key==="M")&&z&&!t.repeat&&Ce&&T!=="lista"){io();return}if((t.key===
"p"||t.key==="P")&&z&&!t.repeat&&T==="graba"){Ra.alternar();return}if((t.key==="e"||t.key==="E")&&z&&Ce){Sa.tecla(!0);return}if(t.shiftKey&&z&&!t.repeat&&!ha.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),Sa.
son.favorito(Number(t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&l("hoja").hidden&&(ha.abierta()||!g)&&ha.tecla(t)||ha.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&l("hoja").hidden&&Ba.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&Sa.tecla(!1)}),window.addEventListener("blur",()=>Sa.tecla(!1)),Be(),l("titulo").value=
b.titulo||"",l("habla").value=b.habla||"",l("vol").value=b.vol,l("kbps").value=String(b.kbps),l("copia").checked=b.copia!==!1,l("anuncia").checked=b.anuncia!==!1,b.usuario&&(l("usuario").value=b.usuario,l("usuario").autocomplete=
"username",l("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&Ga("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo");let yi=er({$:l,WEB:An,hoja:St,cerrarHoja:Wa,avisar:t=>gt(t,!0),alAire:()=>T==="aire"||T==="volviendo"});it&&mn()&&gt("La abriste desde su ícono. Para seguir hablando mientras usas otras ap\
licaciones, ábrela en Safari.",!0),sn("centro","musica"),sn("derecha","sonidos"),xa(),Oa.pintar(),It(),setTimeout(()=>{vt.abrir("mensajes"),Ta.mira()},1200),window.__afCabina={fase:()=>T,mudo:()=>K,confirmada:()=>de,nivel:()=>Va,
sale:()=>qa,mesa:()=>ha._(),efectos:()=>Sa._(),parar:()=>Sa.son.pararTodo(.1),audifonos:()=>Ba._(),ausencia:()=>Za._(),marcos:()=>vt._(),grabadora:()=>Ra._(),programas:()=>dt._(),invitados:()=>Ta._(),diario:()=>Et._(),radio:()=>Ct.
_(),oir:()=>Na._(),programa:()=>Object.assign(Oa._(),{entrando:C&&Object.assign({},C),despide:!!x,alFin:V}),directo:()=>ge?ge.gain.value:null,opciones:()=>Object.assign({},b)}}var No="af:escribenos",Io="af:escribenos:mas";var is=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Pl="Escribe tu respuesta",_l={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},rs='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',Ol='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Rl='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',Nl='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',Il=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${Nl}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${is.map(([e,a])=>`<button type="button" data-tipo="${e}" aria-pressed="false">${a}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${rs}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Rl}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function ss(e){let a=document.documentElement,o={},w=Q=>{try{return localStorage.getItem(Q)||o[Q]||""}catch{return o[Q]||""}},f=(Q,Te)=>{o[Q]=Te;try{Te?localStorage.setItem(Q,Te):localStorage.removeItem(Q)}catch{}},
k=w(No),y={};try{y=JSON.parse(w(Io)||"{}")||{}}catch{}let u=Q=>{Object.assign(y,Q),f(Io,JSON.stringify(y))},m=null,p=!1,l="saludo",b={},I=new Map,F=0,E=new Set,q=0,T=!1,fe=!1,te=600,V=!0,G={},le=!1,$=null,h=Q=>m.querySelector(
Q),C=()=>window.innerWidth<760;function x(Q,Te,ge){let $e=new AbortController,Ze=setTimeout(()=>$e.abort(),15e3),da={};return k&&(da["X-Conversacion"]=k),Te&&(da["Content-Type"]="application/json"),fetch(e.api+(ge||""),{
method:Q,mode:"cors",credentials:"omit",cache:"no-store",headers:da,body:Te?JSON.stringify(Te):void 0,signal:$e.signal}).then(ca=>(ca.status===204?Promise.resolve({}):ca.json().catch(()=>({}))).then(la=>{if(!ca.ok){let Se=new Error(
la.message||"No se pudo. Prueba otra vez en un momento.");throw Se.suyo=!0,Se}return la})).finally(()=>clearTimeout(Ze))}let O=()=>{let Q=0;return I.forEach(Te=>{Q=Math.max(Q,Te.id)}),Q},ie=()=>{let Q=0;return I.forEach(
Te=>{!Te.mio&&Te.id>(y.visto||0)&&Q++}),Q};function K(Q,Te){Te&&(I=new Map);let ge=ie();if((Q.mensajes||[]).forEach($e=>I.set($e.id,$e)),F=Q.vistoHasta||0,E=new Set(Q.atendidos||[]),Q.maximo&&(te=Q.maximo),V=Q.abierto!==
!1,m){h(".af-c-saludo").textContent=Q.saludo||"";let $e=h(".af-c-preg"),Ze=$e.hidden?"":$e.querySelector("span").textContent;$e.hidden=!Q.pregunta||!V,$e.querySelector("span").textContent=Q.pregunta||"",!Q.pregunta&&l===
"opinion"&&Fe("saludo"),Q.pregunta&&Q.pregunta!==Ze&&p&&de(),!y.nombre&&Q.nombre&&u({nombre:Q.nombre,lugar:Q.lugar||""}),Re()}ie()>ge&&!p&&e.aviso("Te contestaron en la radio"),Z()}function ye(Q){if(clearTimeout(q),T||document.
hidden)return We();T=!0;let Te=O();x("GET",null,!Q&&Te?"?desde="+Te:"").then(ge=>{K(ge,Q),p&&Ve("")},ge=>{p&&Q&&!I.size&&Ve(navigator.onLine===!1?"Este equipo está sin internet.":ge.suyo?ge.message:"No se pudo abrir la \
conversación. Seguimos intentando.")}).then(()=>{T=!1,We()})}function We(){if(clearTimeout(q),document.hidden)return;let Q=p?6e3:k&&Date.now()-(y.escribio||0)<108e5?3e4:0;Q&&(q=setTimeout(ye,Q))}let oa=Q=>{let Te=new Date(
Q),ge=Te.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return Te.toDateString()===new Date().toDateString()?ge:Te.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+ge},Ve=Q=>{let Te=h(".af-c-\
mal");Te.hidden=!Q,Te.textContent=Q||""},Ee=()=>{let Q=h(".af-c-lista");return Q.scrollHeight-Q.scrollTop-Q.clientHeight<60},de=()=>{let Q=h(".af-c-lista");Q.scrollTop=Q.scrollHeight};function Re(){let Q=Ee(),Te=h(".af-c\
-mens"),ge=[...I.values()].sort((Ze,da)=>Ze.id-da.id),$e=JSON.stringify([ge.map(Ze=>Ze.id),F,[...E],G]);if(h(".af-c-fuera").hidden=!ge.length,h(".af-c-pie").hidden=!V,Te.dataset.huella!==$e){Te.dataset.huella=$e,Te.textContent=
"";for(let Ze of ge){let da=document.createElement("div"),ca=document.createElement("p"),la=document.createElement("small");if(da.className="af-c-m "+(Ze.mio?"mio":"suyo"),ca.textContent=Ze.texto,la.textContent=Ze.mio?[_l[Ze.
tipo]||"",oa(Ze.cuando),E.has(Ze.id)?"Atendido":Ze.id<=F?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+oa(Ze.cuando),da.append(ca,la),Te.append(da),G[Ze.id]){let Se=document.createElement("p");Se.className=
"af-c-urge",/988/.test(G[Ze.id])?Se.innerHTML=rs:Se.textContent=G[Ze.id],Te.append(Se)}}Q&&de()}}function Z(){let Q=document.getElementById("af-escribe"),Te=p?0:ie();if(!Q)return;Q.classList.toggle("af-nuevo",!!Te);let ge=Q.
querySelector("small"),$e=Te?"Te contestaron. Toca para leer":"Saluda o pide oración";ge.textContent!==$e&&(ge.textContent=$e)}function he(){let Q=document.getElementById("af-envivo"),Te=a.classList.contains("af-envivo")&&
Q&&!Q.hidden?[Q.querySelector("b"),Q.querySelector("span")].map(Ze=>Ze?Ze.textContent.trim():"").filter(Boolean).join(" · "):"",ge=Te?"En vivo: "+Te:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",$e=document.
getElementById("af-c-sub");$e.textContent!==ge&&($e.textContent=ge),m.classList.toggle("af-c-suena",e.sonando())}function Fe(Q){l=Q,m.querySelectorAll("[data-tipo]").forEach(ge=>ge.setAttribute("aria-pressed",String(ge.dataset.
tipo===Q)));let Te=is.find(ge=>ge[0]===Q);h("textarea").placeholder=Te?Te[2]:Pl,h(".af-c-pie > .af-c-urge").hidden=Q!=="oracion",h("select").value=b[Q]||(Q==="oracion"?"no":"nombre"),h(".af-c-preg").classList.toggle("on",
Q==="opinion"),Ee()&&requestAnimationFrame(de)}function ae(){let Q=y.sabe&&!le;h(".af-c-quien").hidden=!!Q,h(".af-c-soy").hidden=!Q,h(".af-c-soy span").textContent=[y.nombre,y.lugar].filter(Boolean).join(" · ")||"Escrib\
es sin nombre",h(".af-c-soy button").textContent=y.nombre?"Cambiar":"Poner mi nombre",h("[name=nombre]").value=y.nombre||"",h("[name=lugar]").value=y.lugar||""}function oe(){let Q=h("textarea");Q.style.height="auto",Q.style.
height=Math.min(Q.scrollHeight,132)+"px";let Te=Q.value.length,ge=h(".af-c-van");ge.hidden=Te<te-100,ge.textContent=Te>te?"Te pasaste por "+(Te-te)+" letras.":"Te quedan "+(te-Te)+" letras.",ge.classList.toggle("mucho",Te>
te)}function we(){let Q=window.visualViewport;if(!Q||!p)return;let Te=C()&&window.innerHeight-Q.height>130&&Q.scale<1.1;m.classList.toggle("af-c-teclado",Te),m.style.setProperty("--abajo",Te?Math.max(0,window.innerHeight-
Q.height-Q.offsetTop)+"px":"0px"),m.style.setProperty("--alto",Te?Math.round(Q.height-6)+"px":""),Te&&de()}function Ge(){let Q=h("textarea"),Te=Q.value.trim();if(fe)return;if(!Te){Ve("Escribe algo primero."),Q.focus();return}
if(Te.length>te)return;if(!k){let Ze=crypto.getRandomValues(new Uint8Array(32));k=btoa(String.fromCharCode(...Ze)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),f(No,k)}let ge=h("[name=nombre]").value.trim(),$e=h(
"[name=lugar]").value.trim();fe=!0,m.classList.add("af-c-manda"),Ve(""),x("POST",{texto:Te,tipo:l,nombre:ge,lugar:$e,lectura:h("select").value,web:h(".af-c-web").value}).then(Ze=>{Ze.mensaje&&(I.set(Ze.mensaje.id,Object.
assign({mio:!0,tipo:l,texto:Te,cuando:new Date().toISOString()},Ze.mensaje)),Ze.ayuda&&(G[Ze.mensaje.id]=Ze.ayuda)),Q.value="",u({escribio:Date.now(),nombre:ge,lugar:$e,sabe:!0}),le=!1,ae(),oe(),l==="opinion"&&Fe("saludo"),
Re(),de()},Ze=>Ve(Ze.suyo?Ze.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{fe=!1,m.classList.remove(
"af-c-manda"),We()})}function Ne(Q){let Te=h(".af-c-fuera");if(Q==="pide"){Te.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No<\
/button>',de();return}let ge=()=>{Te.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(Q==="no")return ge();x("DELETE").then(()=>{k="",f(No,""),y={},f(Io,""),I=new Map,G={},ge(),ae(),
Re(),Z(),e.aviso("Tu conversación se borró")},$e=>{ge(),Ve($e.suyo?$e.message:"No se pudo borrar. Prueba otra vez.")})}function ce(){let Q=document.createElement("div");Q.innerHTML=Il,m=Q.firstElementChild,document.body.
append(m);let Te=document.createElement("div");Te.id="af-c-sombra",Te.onclick=H,m.before(Te),m.addEventListener("click",ge=>{let $e=ge.target.closest("button");$e&&($e.classList.contains("af-c-x")?H():$e.classList.contains(
"af-c-radio")?(e.tocar(),setTimeout(he,300)):$e.dataset.tipo?(Fe($e.dataset.tipo),C()||h("textarea").focus()):$e.dataset.borra?Ne($e.dataset.borra):$e.parentNode.classList.contains("af-c-preg")?(Fe("opinion"),h("textarea").
focus()):$e.parentNode.classList.contains("af-c-soy")&&(le=!0,ae(),h("[name=nombre]").focus()))}),h("form").addEventListener("submit",ge=>{ge.preventDefault(),Ge()}),h("textarea").addEventListener("input",()=>{oe(),Ve("")}),
h("textarea").addEventListener("keydown",ge=>{ge.key==="Enter"&&!ge.shiftKey&&!ge.isComposing&&!C()&&(ge.preventDefault(),Ge())}),h("select").addEventListener("change",()=>{b[l]=h("select").value}),m.addEventListener("ke\
ydown",ge=>{ge.key==="Escape"&&(ge.stopPropagation(),H())}),window.visualViewport&&["resize","scroll"].forEach(ge=>window.visualViewport.addEventListener(ge,we)),Fe("saludo"),ae()}function Le(){if(p)return;m||ce(),$=document.
activeElement,p=!0;let Q=document.getElementById("af-toast");Q&&Q.classList.remove("show"),m.hidden=!1,a.classList.add("af-chat-abierto"),he(),Re(),de(),Z(),we(),C()?m.querySelector(".af-c-x").focus({preventScroll:!0}):h(
"textarea").focus(),Y(),ye(!0)}function H(){p&&(Y(),p=!1,m.hidden=!0,a.classList.remove("af-chat-abierto"),Z(),We(),$&&$.focus&&$.focus({preventScroll:!0}))}function Y(){let Q=O();Q>(y.visto||0)&&u({visto:Q})}function Qe(){
if(document.getElementById("af-escribe"))return;let Q=document.querySelector(".public-page .radio-control-play-button");if(!Q)return;let Te=document.createElement("button");Te.id="af-escribe",Te.type="button",Te.innerHTML=
Ol+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',Te.onclick=Le,Q.after(Te),Z()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(
q);return}(p||k&&Date.now()-(y.escribio||0)<108e5)&&ye()}),setInterval(()=>{p&&(he(),Y())},1e3),k&&ye(!0),{poner:Qe,abrir:Le,cerrar:H,abierta:()=>p,ocupado:()=>p||!!(m&&h("textarea").value.trim())}}var Uo="af:oyente",Ul="af:escribenos";var ls="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",cs=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>ls[o%ls.length]).join("")};function Vl(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function us(e){let a={},o=V=>{try{return localStorage.getItem(V)||a[V]||""}catch{return a[V]||""}},w=o(Uo),f="",k="",y=0,u=0,
m=0,p=0,l=!1,b=!navigator.webdriver&&!!window.fetch,I=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let F=()=>{if(!w){w=cs(32),a[Uo]=w;try{localStorage.setItem(Uo,w)}catch{}}return w},E=Vl(navigator.userAgent,navigator.maxTouchPoints||
0),q="";try{q=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function T(V,G){m=Date.now();let le={aparato:F(),rato:k,s:Math.round(y),zona:q,tipo:E.tipo,sistema:E.sistema,en:e.en(),fin:!!V};f&&(le.pase=f);let $=!G&&
!l?o(Ul):"",h={"Content-Type":"text/plain"};$&&(h["X-Conversacion"]=$);let C=k;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!$,headers:h,body:JSON.stringify(le)}).then(x=>{x.ok?
(I++,$&&C===k&&(l=!0)):(x.status===404||x.status===403)&&(b=!1)},()=>{})}catch{}}function fe(V){k&&m&&T(!0,V),k="",y=m=p=0,l=!1}function te(){if(!b)return;let V=Date.now();e.suena()?(k?y+=Math.min(6e4*1.5,V-u)/1e3:(k=cs(
16),y=0),p=0,(m?V-m>=6e4:y>=4)&&T()):k&&(p||(p=V),(!e.quiere()||V-p>9e4)&&fe()),u=V}return setInterval(te,1e3),window.addEventListener("pagehide",()=>{b&&(te(),fe(!0))}),{pase:V=>{let G=typeof V=="string"&&V.length<=200?
V:"";G&&G!==f&&(f=G,k&&m&&T())},_:()=>({rato:k,s:y,mando:m,mandados:I,conto:l,sirve:b,pase:!!f,aparato:E,zona:q})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="41";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var d="";try{var S=location.ancestorOrigins;S&&S.length&&(d=S[0])}catch{}if(!d)try{d=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(d)?d:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(d){d.preventDefault(),window.__afInstallPrompt=
d;var S=document.getElementById("af-cta-install");S&&S.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),f=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);f&&document.documentElement.classList.add("af-account");var k="Vol\
vemos en un momento";f||(function(){var d=window.vueComponent;function S(ue){return typeof ue!="function"?ue:function(pe,ke){try{ke.locale="es_ES",ke.localeShort="es",ke.localeWithDashes="es-US";var Pe=ke.componentProps&&
ke.componentProps.player;Pe&&!Pe.offlineText&&(Pe.offlineText=k)}catch{}return ue.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return d},set:function(ue){d=S(ue)}}),
d&&(window.vueComponent=d)}catch{}})();var y=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=y&&/[?&]original=1/.test(location.search),m=y&&!u,p=location.pathname.replace(/^\/public\/[^/]+\/?/,
"").replace(/\/$/,""),l=!f&&/^(embed|history|embed-requests)$/.test(p),b=!f&&/^(podcasts?|ondemand)(\/|$)/.test(p);if(l?document.documentElement.classList.add("af-widget"):b?document.documentElement.classList.add("af-seg\
unda"):!f&&!y&&document.documentElement.classList.add("af-radio"),p==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(m){document.documentElement.classList.add("af-cabina");var I=function(){
var d=document.getElementById("webdj");return d&&(d.id="webdj-original",d.hidden=!0),!!d};if(!I()){var F=new MutationObserver(function(){I()&&F.disconnect()});F.observe(document.documentElement,{childList:!0,subtree:!0})}}
var E=(function(){try{return window.self!==window.top}catch{return!0}})();E&&document.documentElement.classList.add("af-embedded");var q=!E&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.
navigator.standalone===!0);q&&document.documentElement.classList.add("af-standalone");var T=!1,fe=null,te="";if(E){window.addEventListener("message",function(d){if(!(d.source!==window.parent||d.origin!==e.webOrigin)){var S=d.
data;S&&S.af==="web"&&S.tipo==="hola"?T=!0:S&&S.af==="web"&&S.tipo==="pase"&&(te=S.pase,fe&&fe.pase(te))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function V(d){if(!T)return!1;try{return window.
parent.postMessage({af:"radio",tipo:"ir",ruta:d},e.webOrigin),!0}catch{return!1}}function G(d){try{window.open(d,"_blank","noopener")}catch{}}(function(){var d=document.querySelector('meta[name="theme-color"]');d||(d=document.
createElement("meta"),d.name="theme-color",document.head.appendChild(d)),d.content=e.themeColor,f||(document.title=y?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var le=(function(){
var d,S,ue,pe,ke=0,Pe=!1,Je=0,He=0,ze,De,je,ia,s,v=[],R=0,ee=.75,ve=.75,Ie=12,se=new Float32Array(Ie*3),Oe=1e3/30,Ue=!1,ma="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",aa=["\
precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ie+"];","float hash(vec2 p){return fract(sin(dot(p,vec\
2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,\
f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," fl\
oat t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ie+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0\
, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float l\
ick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec\
3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mi\
x(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);",
" col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function sa(Ea,La){var ba=S.createShader(Ea);return S.shaderSource(ba,La),S.compileShader(ba),S.getShaderParameter(ba,S.COMPILE_STATUS)?ba:(console.warn("[af13]",S.getShaderInfoLog(ba)),null)}function Be(){var Ea=sa(S.
VERTEX_SHADER,ma),La=sa(S.FRAGMENT_SHADER,aa);if(!Ea||!La||(ue=S.createProgram(),S.attachShader(ue,Ea),S.attachShader(ue,La),S.linkProgram(ue),!S.getProgramParameter(ue,S.LINK_STATUS)))return!1;S.useProgram(ue);var ba=S.
createBuffer();S.bindBuffer(S.ARRAY_BUFFER,ba),S.bufferData(S.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),S.STATIC_DRAW);var _a=S.getAttribLocation(ue,"p");return S.enableVertexAttribArray(_a),S.vertexAttribPointer(
_a,2,S.FLOAT,!1,0,0),ze=S.getUniformLocation(ue,"uTime"),De=S.getUniformLocation(ue,"uTrail"),je=S.getUniformLocation(ue,"uAspect"),ia=S.getUniformLocation(ue,"uBoost"),pe=S.createTexture(),S.bindTexture(S.TEXTURE_2D,pe),
S.texImage2D(S.TEXTURE_2D,0,S.RGBA,S.RGBA,S.UNSIGNED_BYTE,Ei()),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.
TEXTURE_MIN_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.uniform1i(S.getUniformLocation(ue,"uMask"),0),S.enable(S.BLEND),S.blendFunc(S.SRC_ALPHA,S.ONE_MINUS_SRC_ALPHA),!0}function pa(Ea){
if(s=Ea,d=document.createElement("canvas"),d.id="af-firetext-canvas",S=d.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!S||!Be())return S=null,!1;Ea.appendChild(d),Ca(),window.addEventListener("resize",
Ca,{passive:!0}),d.addEventListener("webglcontextlost",function(ba){ba.preventDefault(),Ue=!0,za(),s.classList.remove("af-arde")}),d.addEventListener("webglcontextrestored",function(){Ue=!1,Be()&&(Ca(),a?Va():document.hidden||
Xa())});function La(ba,_a){var rt=s.getBoundingClientRect(),et=(ba-rt.left)/rt.width,Fa=1-(_a-rt.top)/rt.height;et<-.1||et>1.1||Fa<-.1||Fa>1.1||(v.unshift({x:et,y:Fa,s:1}),v.length>Ie&&(v.length=Ie),R=performance.now())}
return window.addEventListener("pointermove",function(ba){La(ba.clientX,ba.clientY)},{passive:!0}),window.addEventListener("touchmove",function(ba){var _a=ba.touches[0];_a&&La(_a.clientX,_a.clientY)},{passive:!0}),!0}function Ca(){
if(d){var Ea=Math.min(window.devicePixelRatio||1,o?3:2),La=d.clientWidth||700,ba=d.clientHeight||350;d.width=Math.round(La*Ea),d.height=Math.round(ba*Ea),S.viewport(0,0,d.width,d.height),je&&(S.useProgram(ue),S.uniform1f(
je,La/ba))}}function ja(Ea){if(Pe&&(w?ke=setTimeout(function(){ja(performance.now())},50):ke=requestAnimationFrame(ja),!(!w&&Ea-He<Oe))){He=Ea,Je||(Je=Ea);var La=(Ea-Je)/1e3;ee+=(ve-ee)*.06,Ea-R>2200&&(v.unshift({x:.5+.38*
Math.sin(La*.5),y:.62+.18*Math.sin(La*.33+1.7),s:.6}),v.length>Ie&&(v.length=Ie));for(var ba=0;ba<Ie;ba++){var _a=v[ba];_a?(_a.s*=.945,se[ba*3]=_a.x,se[ba*3+1]=_a.y,se[ba*3+2]=_a.s):se[ba*3+2]=0}S.uniform1f(ze,La),S.uniform1f(
ia,ee),S.uniform3fv(De,se),S.drawArrays(S.TRIANGLE_STRIP,0,4),s.classList.add("af-arde")}}function Xa(){Pe||!S||Ue||(Pe=!0,He=0,w?ke=setTimeout(function(){ja(performance.now())},30):ke=requestAnimationFrame(ja))}function za(){
w||(Pe=!1,ke&&(cancelAnimationFrame(ke),clearTimeout(ke)),ke=0)}function Va(){!S||Ue||(S.uniform1f(ze,6),S.uniform1f(ia,.9),se[0]=.5,se[1]=.6,se[2]=.9,S.uniform3fv(De,se),S.drawArrays(S.TRIANGLE_STRIP,0,4),s.classList.add(
"af-arde"))}return{mount:function(Ea){Ea.setAttribute("role","img"),Ea.setAttribute("aria-label","Avivando el Fuego"),Ea.innerHTML=so("grande");var La=!1;try{La=pa(Ea)}catch{}La&&(a?Va():Xa())},play:function(){a||Xa()},pause:za,
setIntensity:function(Ea){ve=.55+Math.max(0,Math.min(1,Ea))*.75}}})(),$=(function(){var d=28,S=[],ue,pe=0,ke=!1,Pe=0;function Je(ze){ue=document.createElement("div"),ue.id="af-viz";for(var De=0;De<d;De++){var je=document.
createElement("span");je.className="af-viz-bar",ue.appendChild(je),S.push(je)}ze.appendChild(ue)}function He(){if(ke){var ze=0;Pe+=.06;for(var De=0;De<d;De++){var je=.45+.4*Math.sin(Pe+De*.5)*Math.sin(Pe*.7+De);je=.15+Math.
abs(je)*.85,S[De].style.transform="scaleY("+je.toFixed(3)+")",ze+=je}le.setIntensity(ze/d||0),w?pe=setTimeout(He,90):pe=requestAnimationFrame(He)}}return{mount:function(ze){Je(ze)},play:function(){ke||(ke=!0,He())},pause:function(){
w||(ke=!1,pe&&(cancelAnimationFrame(pe),clearTimeout(pe)),pe=0)}}})();function h(d){var S=document.createElement("div");return S.innerHTML=d.trim(),S.firstChild}var C='<svg viewBox="0 0 24 24" fill="none" stroke="current\
Color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',x='<svg viewBox="0 0 24 24" fill="\
none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5\
l6.8 4M15.4 6.5l-6.8 4"/></svg>',O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4\
"/><path d="M5 20h14"/></svg>',ie='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx\
="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',K='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke\
-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',ye='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></di\
v><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ie+'<span>Juegos</span></button><a\
 id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+C+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+x+'<span>Compartir</span></button><button id="af-cta-install" type="\
button">'+O+"<span>Instalar app</span></button></div></header>",We='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL A\
IRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitie\
ndo 24/7</b></div></div></div></div>',oa='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-\
muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button\
 class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <\
strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</stro\
ng> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <stron\
g>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Ve='<div id="af-timer" clas\
s="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><di\
v id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><\
button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Ee='<div id="af-toast" role="status" aria-live="polite\
"></div>',de='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i>\
</button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+C+'<span>Ministerio</span></a><button id="af-games-x" type="b\
utton" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',Re=(function(){var d=[1e3,2e3,4e3,8e3,15e3,3e4],S=12e3,ue=15e3,pe=2e4,ke="/listen/"+e.shortcode+"/",Pe="/hls/"+e.shortcode+
"/",Je={normal:[["mp3",ke+"radio.mp3"],["hls",Pe+"aac_hifi.m3u8"],["aac",ke+"ligero.aac"]],ligero:[["aac",ke+"ligero.aac"],["hls",Pe+"aac_lofi.m3u8"],["mp3",ke+"radio.mp3"]]},He=/Mobi|Android|iPhone|iPad/i.test(navigator.
userAgent)||navigator.maxTouchPoints>1?7e3:2500,ze={},De=0;(function(){try{var P=JSON.parse(localStorage.getItem("af:senal")||"null");P&&P.ua===navigator.userAgent&&P.no.forEach(function(N){ze[N]=2})}catch{}/\bEdg\/159\./.
test(navigator.userAgent)&&(ze.mp3=2)})();var je=null,ia=!1,s="idle",v=0,R=0,ee=0,ve=0,Ie=0,se=0,Oe=0,Ue=-1,ma=0,aa=Be(),sa=[];function Be(){try{var P=localStorage.getItem("af:calidad");if(P==="normal"||P==="ligero")return P}catch{}
var N=navigator.connection;return N&&(N.saveData||/(^|-)(2g|3g)$/.test(String(N.effectiveType||"")))?"ligero":"normal"}function pa(){for(var P=[],N=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.
origin:null].concat(e.servers),me=0;me<N.length;me++)N[me]&&P.indexOf(N[me])<0&&P.push(N[me]);return P}function Ca(){for(var P=Je[aa],N=0;N<P.length;N++)if(!ze[P[N][0]])return P[N];return ze={},P[0]}function ja(P){if(ia){
ze[Ca()[0]]=P;for(var N=0,me=Je[aa];N<me.length;N++)if(!ze[me[N][0]]){ba();return}W()}}function Xa(){var P=pa(),N=Ca(),me=P[R%P.length]+N[1];return N[0]==="hls"?me:me+"?af="+Date.now()}function za(P){s!==P&&(s=P,Va())}function Va(){
for(var P=0;P<sa.length;P++)try{sa[P](s)}catch{}}function Ea(){return d[Math.min(Math.max(v,1)-1,d.length-1)]}function La(){return je||(je=new Audio,je.preload="none",je.setAttribute("playsinline",""),je.addEventListener(
"playing",_a),je.addEventListener("timeupdate",et),je.addEventListener("waiting",c),je.addEventListener("stalled",c),je.addEventListener("progress",function(){!De&&je.readyState===0&&(De=setTimeout(function(){je.readyState===
0&&ja(2)},He))}),je.addEventListener("error",function(){je.getAttribute("src")&&(ia&&Ca()[0]==="hls"?ja(1):W())}),je.addEventListener("ended",function(){W()}),je.addEventListener("pause",re),ra(),je)}function ba(){if(clearTimeout(
ee),clearTimeout(ve),clearTimeout(De),ee=De=0,!!ia){if(La(),navigator.onLine===!1){za("offline");return}za(v?"reconnecting":"connecting"),ma=Date.now()+1500;try{je.pause()}catch{}je.src=Xa(),Oe=Date.now(),Ue=-1;var P=null;
try{P=je.play()}catch{}P&&P.catch&&P.catch(function(N){if(ia){var me=N&&N.name;if(me!=="AbortError"){if(me==="NotAllowedError"){za("tap");return}W()}}}),ve=setTimeout(W,ue),j()}}function _a(){clearTimeout(ve),Oe=Date.now(),
za("playing"),rt(),clearTimeout(Ie),v&&(Ie=setTimeout(function(){v=0,Va()},pe))}function rt(){var P=[];for(var N in ze)ze[N]===2&&P.push(N);try{P.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,
no:P}))}catch{}}function et(){var P=je.currentTime;P!==Ue&&(Ue=P,Oe=Date.now(),ia&&(s==="buffering"||s==="reconnecting"||s==="connecting")&&!je.paused&&za("playing"))}var Fa=0;function c(){Fa||!ia||s!=="playing"||je.readyState>
2||(Fa=setTimeout(function(){Fa=0,ia&&s==="playing"&&je.readyState<3&&za("buffering")},450))}function j(){clearInterval(se),se=setInterval(function(){if(!ia){clearInterval(se),se=0;return}(s==="playing"||s==="buffering")&&
Date.now()-Oe>S&&W()},2e3)}function W(){if(ia&&!(s==="reconnecting"&&ee)){clearTimeout(ve),clearTimeout(Ie),clearTimeout(De);for(var P in ze)ze[P]===1&&delete ze[P];if(v++,R++,navigator.onLine===!1){za("offline");return}
za("reconnecting"),ee=setTimeout(ba,Ea())}}function re(){!ia||Date.now()<ma||s==="reconnecting"&&ee||(clearTimeout(ve),v++,za("reconnecting"),ee=setTimeout(ba,v<=1?1500:Ea()))}function Me(){ia=!0,v=0,R=0,La(),ba(),D||(he.
manejar(),he.actualizar())}function xe(){if(ia=!1,clearTimeout(ee),clearTimeout(ve),clearTimeout(Ie),clearTimeout(De),clearInterval(se),ee=ve=Ie=se=0,je){ma=Date.now()+1500;try{je.pause()}catch{}je.removeAttribute("src");
try{je.load()}catch{}}za(je?"paused":"idle")}function Xe(){ia&&s!=="tap"?xe():Me()}function Ye(P){if(!(P!=="normal"&&P!=="ligero")){try{localStorage.setItem("af:calidad",P)}catch{}P!==aa&&(aa=P,R=0,ia&&(v=0,ba()),Va())}}
function ra(){if(!(!je||D)){var P=document.querySelector('.radio-control-volume-slider input[type="range"]');if(P){var N=Number(P.value)/(Number(P.max)||100);isFinite(N)&&(je.volume=Math.max(0,Math.min(1,N)))}var me=document.
querySelector(".radio-control-volume button");if(me){var ea=String(me.getAttribute("aria-label")||me.getAttribute("title")||"").toLowerCase();je.muted=!!ea&&!/^(silenciar|mute)/.test(ea)}}}function ya(P){var N=P.closest&&
P.closest(".dropdown");if(N){var me=N.querySelector(".dropdown-toggle"),ea=N.querySelector(".dropdown-menu");me&&(me.classList.remove("show"),me.setAttribute("aria-expanded","false")),ea&&ea.classList.remove("show")}}var qa={
connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function na(){var P=document.documentElement,
N=ia&&s!=="tap";P.classList.toggle("af-sonando",N),P.classList.toggle("af-ocupado",N&&s!=="playing");var me=document.querySelector(".radio-control-play-button");if(me){var ea=N?"Pausar la radio":"Escuchar la radio",wa=N?
s==="playing"?"Detener":s==="offline"?"Sin internet":s==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";me.getAttribute("data-af")!==wa&&me.setAttribute("data-af",wa),me.getAttribute("aria-label")!==ea&&(me.setAttribute(
"aria-label",ea),me.setAttribute("title",ea))}var ka=document.getElementById("af-estado"),$a=document.querySelector(".radio-controls");if(!ka&&$a&&(ka=h('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),$a.
insertAdjacentElement("afterend",ka)),ka){var Da=ia?s==="reconnecting"?v>2?"Se cortó la señal · reconectando sola (intento "+v+")…":"Se cortó la señal · volviendo a conectar…":qa[s]||"":"";ka.textContent!==Da&&
(ka.textContent=Da),ka.hidden=!Da}var Ya=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Ya&&Ya.firstChild&&Ya.firstChild.nodeType===3){var at=aa==="ligero"?"Ahorra datos":"Calidad normal";Ya.firstChild.
nodeValue!==at&&(Ya.firstChild.nodeValue=at)}}function r(){document.addEventListener("click",function(P){var N=P.target;if(!(!N||!N.closest)){if(N.closest(".radio-control-play-button")){P.preventDefault(),P.stopImmediatePropagation(),
Xe();return}var me=N.closest(".radio-control-select-stream .dropdown-item");if(me){P.preventDefault(),P.stopImmediatePropagation(),Ye(/ahorra|ligero|64\s?kbps|\.aac/i.test(me.textContent||"")?"ligero":"normal"),ya(me),na();
return}N.closest(".radio-control-volume button")&&setTimeout(ra,0)}},!0),document.addEventListener("input",function(P){P.target&&P.target.closest&&P.target.closest(".radio-control-volume-slider")&&ra()},!0),A(),sa.push(function(){
na(),he.actualizar()})}function A(){window.addEventListener("online",function(){ia&&s!=="playing"&&(v=Math.max(v,1),ba())}),window.addEventListener("offline",function(){ia&&s!=="playing"&&(clearTimeout(ee),ee=0,za("offli\
ne"))});function P(){document.hidden||!ia||(s==="reconnecting"||s==="offline"||je&&je.paused&&s!=="tap"||(s==="playing"||s==="buffering")&&Date.now()-Oe>S)&&(v=Math.max(v,1),ba())}document.addEventListener("visibilitycha\
nge",P),window.addEventListener("pageshow",P),window.addEventListener("focus",P)}var D=!1;function be(P){return D=!0,A(),sa.push(P),{play:Me,pause:xe,audio:La,sonando:function(){return ia&&s!=="tap"},estado:function(){return s}}}
return{instalar:r,prestar:be,play:Me,pause:xe,toggle:Xe,pintar:na,ponerCalidad:Ye,estado:function(){return s},sonando:function(){return ia&&s!=="tap"},calidad:function(){return aa},_audio:function(){return je},_intento:function(){
return v},_forma:function(){return Ca()[0]}}})();function Z(d){return String(d||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var he=(function(){var d="mediaSession"in navigator?navigator.mediaSession:null,S="",ue=null,pe=0;function ke(){if(!d)return;function ze(De,je){
try{d.setActionHandler(De,je)}catch{}}ze("play",function(){Re.play()}),ze("pause",function(){Re.pause()}),ze("stop",function(){Re.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(De){
ze(De,null)})}function Pe(){var ze=ce();return ue&&(!ze.title||ue.at>Date.now()-3e4)&&(ze={title:ue.title||ze.title,artist:ue.artist||ze.artist,art:ue.art||ze.art}),ze}function Je(){if(d){var ze=Pe(),De=Z(ze.title)||e.station,
je=Z(ze.artist)||(ze.title?e.station:e.tagline),ia=ze.art||e.logo,s=De+"|"+je+"|"+ia,v=d.metadata,R=!!v&&v.title===De&&v.artist===je&&!!v.artwork&&v.artwork.length===6;if((s!==S||!R)&&typeof window.MediaMetadata=="functi\
on")try{d.metadata=new window.MediaMetadata({title:De,artist:je,album:e.station,artwork:[96,128,192,256,384,512].map(function(ee){return{src:ia,sizes:ee+"x"+ee}})}),S=s}catch{}try{d.playbackState=Re.sonando()?"playing":Re.
estado()==="idle"?"none":"paused"}catch{}clearTimeout(pe),Re.sonando()&&(pe=setTimeout(He,2e4))}}function He(){!window.fetch||!Re.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(ze){return ze.
json()}).then(function(ze){var De=ze&&ze.now_playing&&ze.now_playing.song;De&&(ue={title:De.title||De.text||"",artist:De.artist||"",art:De.art||"",at:Date.now()})}).catch(function(){}).then(Je)}return{manejar:ke,actualizar:Je,
consultar:He}})();!f&&!y&&Re.instalar(),window.__afRadio=Re;function Fe(){var d=navigator.userAgent;return/iPhone|iPad|iPod/i.test(d)?"ios":/Android/i.test(d)?"android":"desktop"}var ae='<svg viewBox="0 0 24 24" fill="no\
ne" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',oe=(function(){
var d=0;function S(ze){var De=String(ze.title||ze.name||"").trim();return ze.type==="streamer"?/@/.test(De)||!De?"Programa en vivo":De:/^pr[eé]dicas programadas/i.test(De)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.
test(De)?"Adoración y ministración":/^alabanza y coros/i.test(De)?"Alabanza y coros":De}function ue(ze){return new Date(ze).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g,
" ")}function pe(ze){var De=new Date(ze),je=new Date,ia=new Date(Date.now()+864e5);return De.toDateString()===je.toDateString()?"Hoy":De.toDateString()===ia.toDateString()?"Mañana":De.toLocaleDateString("es-US",{weekday:"\
long"}).replace(/^./,function(s){return s.toUpperCase()})}function ke(ze){var De=[];return ze.slice().sort(function(je,ia){return je.start_timestamp-ia.start_timestamp}).forEach(function(je){var ia=je.start_timestamp*1e3,
s=Math.ceil(je.end_timestamp/300)*3e5,v=S(je),R=De[De.length-1];if(R&&R.n===v&&ia<=R.f+6e4){R.f=Math.max(R.f,s);return}De.push({n:v,a:ia,f:s,vivo:je.type==="streamer"})}),De}function Pe(ze){var De=document.getElementById(
"af-prog-lista"),je=Date.now(),ia="";De&&(De.textContent="",ke(ze).filter(function(s){return s.f>je}).forEach(function(s){var v=s.a<=je+6e4,R=v?"Ahora":pe(s.a);if(R!==ia){var ee=document.createElement("li");ee.className=
"af-dia",ee.textContent=R,De.appendChild(ee),ia=R}var ve=document.createElement("li"),Ie=document.createElement("b"),se=document.createElement("span");if(ve.className="af-bloque"+(v?" on":"")+(s.vivo?" vivo":""),Ie.textContent=
s.n,se.textContent=(v?"Hasta las ":ue(s.a)+" a ")+ue(s.f),ve.appendChild(Ie),ve.appendChild(se),v){var Oe=document.createElement("i");Oe.style.width=Math.min(100,Math.max(3,(je-s.a)/(s.f-s.a)*100))+"%",ve.appendChild(Oe)}
De.appendChild(ve)}),De.children.length||Je("Música cristiana las 24 horas."))}function Je(ze){var De=document.getElementById("af-prog-lista");if(De){De.textContent="";var je=document.createElement("li");je.className="a\
f-dia",je.textContent=ze,De.appendChild(je)}}function He(){Y("af-prog"),!(Date.now()-d<6e4)&&(d||Je("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(ze){
return ze.ok?ze.json():Promise.reject()}).then(function(ze){d=Date.now(),Pe(ze)}).catch(function(){d=0,Je("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:He}})(),we='<div id="af-prog" c\
lass="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog\
-lista"></ol></div></div>',Ge=null;function Ne(){if(!(f||u||document.getElementById("af-hero"))){var d=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(l){H(),setInterval(function(){
Re.pintar(),he.actualizar()},1500);return}if(m){os({CFG:e,letras:so("chico"),donde:d,limpiarTitulo:Z,movil:o,radio:Re.prestar});return}d.insertAdjacentElement("afterbegin",h(ye)),document.body.appendChild(h(we)),b&&document.
getElementById("af-hero").appendChild(h('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.appendChild(h(We)),document.body.appendChild(h(oa)),document.body.appendChild(h(Ve)),document.
body.appendChild(h(Ee)),E||document.body.appendChild(h(de)),le.mount(document.getElementById("af-firetext")),$.mount(document.getElementById("af-viz-mount")),a||$.play();var S=Fe(),ue=document.querySelector('.af-tab[data\
-tab="'+S+'"]'),pe=document.querySelector('.af-pane[data-pane="'+S+'"]');if(ue&&ue.classList.add("active"),pe&&pe.classList.add("active"),Ge=ss({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ca,sonando:function(){
return Re.sonando()},tocar:function(){Re.toggle()}}),fe=us({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escucha",quiere:function(){return Re.sonando()},suena:function(){return Re.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.
test(navigator.userAgent)?"app":T?"web":"radio"}}),te&&fe.pase(te),Te(),H(),J(),!E&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
ge.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ge.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.
pathname+location.search)}catch{}oe.abrir()}if(!E&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}q||Y("af-inst")}}}function ce(){function d(pe){var ke=document.
querySelector(pe);return ke?(ke.innerText||"").trim():""}var S=document.querySelector("img.album_art"),ue=d(".now-playing-title");return ue===k&&(ue=""),{title:ue,artist:d(".now-playing-artist"),art:S?S.src:""}}function Le(){
var d=ce();document.getElementById("af-np-art").src=d.art||"",document.getElementById("af-np-title").textContent=d.title||"—",document.getElementById("af-np-artist").textContent=d.artist||""}function H(){he.manejar(),he.
actualizar(),Re.pintar()}function Y(d){var S=document.getElementById(d);S&&(d==="af-np"&&(Le(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Le,1500)),S.classList.add("show"),document.body.style.
overflow="hidden")}function Qe(d){var S=document.getElementById(d);S&&(S.classList.remove("show"),document.body.style.overflow="",d==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function Q(){
window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),Y("af-inst")}function Te(){document.addEventListener("click",function(d){var S=d.
target.closest&&d.target.closest("a.album-art");if(S){d.preventDefault(),Y("af-np");return}if(d.target.closest&&d.target.closest("#af-cta-install")){if(d.preventDefault(),E){G(e.radioUrl+"#instalar");return}Q();return}if(d.
target.closest&&d.target.closest("#af-cta-share")){d.preventDefault(),Se();return}if(d.target.closest&&d.target.closest("#af-cta-games")){if(d.preventDefault(),V(e.webGames))return;if(E){G(e.radioUrl+"#juegos");return}ge.
open();return}if(d.target.closest&&d.target.closest("#af-cta-ministry")&&V(e.webMinistry)){d.preventDefault();return}if(d.target.closest&&d.target.closest("#af-games-x")){d.preventDefault(),ge.close(!0);return}if(d.target.
closest&&d.target.closest("#af-games-play")){d.preventDefault();var ue=document.querySelector(".radio-control-play-button");ue&&ue.click(),setTimeout(ge.sync,250);return}if(d.target.closest&&d.target.closest("#af-prog-ch\
ip")){d.preventDefault(),oe.abrir();return}if(d.target.closest&&d.target.closest("#af-timer-chip")){d.preventDefault();var pe=document.getElementById("af-timer-cancel");pe&&(pe.hidden=!qe.end),Y("af-timer");return}var ke=d.
target.closest&&d.target.closest(".af-opt");if(ke){B(parseInt(ke.getAttribute("data-min"),10));return}if(d.target.closest&&d.target.closest("#af-timer-cancel")){ne(!1);return}var Pe=d.target.getAttribute&&d.target.getAttribute(
"data-close");if(Pe){Qe(Pe);return}if(d.target.classList&&d.target.classList.contains("af-overlay")){Qe(d.target.id);return}var Je=d.target.getAttribute&&d.target.getAttribute("data-tab");if(Je){document.querySelectorAll(
".af-tab").forEach(function(ze){ze.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(ze){ze.classList.remove("active")}),d.target.classList.add("active");var He=document.querySelector('.\
af-pane[data-pane="'+Je+'"]');He&&He.classList.add("active")}}),document.addEventListener("keydown",function(d){d.key==="Escape"&&(Qe("af-np"),Qe("af-inst"),Qe("af-timer"))})}var ge=(function(){var d=null,S=!1,ue=0;function pe(){
if(d){var Je=Ce(),He=document.getElementById("af-games-play");He&&(He.classList.toggle("on",Je),He.setAttribute("aria-label",Je?"Pausar la radio":"Seguir la radio"));var ze=ce(),De=document.getElementById("af-games-np");
De&&(De.querySelector("span").textContent=Je?"La radio sigue sonando":"La radio está en pausa",De.querySelector("b").textContent=ze.title?ze.title+(ze.artist?" · "+ze.artist:""):"")}}function ke(){if(location.hostname!==
e.officialHost){location.href=e.radioUrl+"#juegos";return}if(d=d||document.getElementById("af-games"),!(!d||S)){var Je=document.getElementById("af-games-frame");if(!Je.firstChild){var He=document.createElement("iframe");
He.src=e.gamesUrl,He.title="Juegos del ministerio",He.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),He.setAttribute("allowfullscreen",""),Je.appendChild(He)}d.hidden=!1,S=!0,document.
documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}pe(),clearInterval(ue),ue=setInterval(pe,2e3)}}function Pe(Je){if(!(!d||!S)&&(d.hidden=!0,S=!1,document.documentElement.classList.
remove("af-games-open"),clearInterval(ue),ue=0,Je))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){S&&Pe(!1)}),{open:ke,close:Pe,sync:pe}})(),$e=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Ze(){for(var d=document.querySelectorAll(".radio-control-select-stream"),S=0;S<d.length;S++)for(var ue=document.createTreeWalker(
d[S],NodeFilter.SHOW_TEXT,null),pe;pe=ue.nextNode();){var ke=(pe.nodeValue||"").trim();if(ke){for(var Pe=0;Pe<$e.length;Pe++)if($e[Pe][0].test(ke)){ke!==$e[Pe][1]&&(pe.nodeValue=$e[Pe][1]);break}}}}var da=0;function ca(d){
var S=document.getElementById("af-toast");S&&(S.textContent=d,S.classList.add("show"),clearTimeout(da),da=setTimeout(function(){S.classList.remove("show")},3400))}function la(){var d=e.shareUrl.replace(/^https?:\/\//,"");
navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ca("Enlace copiado: "+d)},function(){ca("Comparte: "+d)}):ca("Comparte: "+d)}function Se(){var d={title:e.station,
text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(d).catch(function(S){(!S||S.name!=="AbortError")&&la()});return}la()}function i(){Ge&&Ge.poner();var d=document.querySelector(
".public-page .card .card-body.buttons");if(d){document.getElementById("af-next")||(d.insertAdjacentElement("afterbegin",h('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),U="",_()),document.getElementById(
"af-timer-chip")||(d.appendChild(h('<button id="af-timer-chip" type="button">'+K+"<span>Temporizador</span></button>")),n()),document.getElementById("af-prog-chip")||d.appendChild(h('<button id="af-prog-chip" type="butto\
n">'+ae+"<span>Programación</span></button>"));var S=d.querySelector('a:not([href$=".pls"]) span');S&&S.textContent!=="Historial"&&(S.textContent="Historial")}}var U="";function _(){document.hidden||!window.fetch||fetch(
"/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(d){return d.json()}).then(function(d){X.poner(d);var S=d&&!(d.live&&d.live.is_live)&&d.playing_next&&d.playing_next.song,ue=document.getElementById("af-nex\
t");if(ue){var pe=S?S.title?S.title+(S.artist?" · "+S.artist:""):S.text||"":"";pe&&pe!==U&&(ue.querySelector("b").textContent=pe,U=pe),ue.hidden=!pe}}).catch(function(){})}var X=(function(){var d="";function S(ue){var pe=ue&&
ue.live&&ue.live.is_live,ke=pe&&ue.now_playing&&ue.now_playing.song||{},Pe=pe&&!/@/.test(ue.live.streamer_name||"")?Z(ue.live.streamer_name):"",Je=pe?Z(ke.title):"",He=pe?Z(ke.artist):"";(/^en vivo\b/i.test(Je)||Je===e.station)&&
(Je="");var ze=pe?"v|"+Pe+"|"+Je+"|"+He:"";if(ze!==d){d=ze,document.documentElement.classList.toggle("af-envivo",!!pe);var De=document.querySelector("#af-live b"),je=document.getElementById("af-envivo"),ia=document.querySelector(
".af-np-live b");if(De&&(De.textContent=pe?"EN VIVO AHORA":"AL AIRE · 24/7"),ia&&(ia.textContent=pe?"EN VIVO AHORA":"AL AIRE"),je&&(je.textContent="",je.hidden=!pe,pe)){var s=document.createElement("b");s.textContent=Je||
"Estamos en vivo",je.appendChild(s);var v=He||Pe;if(v){var R=document.createElement("span");R.textContent="con "+v,je.appendChild(R)}}document.title=pe?"● En vivo: "+(Je||Pe||He||e.station):e.title}}return{poner:S}})();
(function(){if(f||y||!window.fetch)return;var d=Date.now(),S=!1;function ue(){return!Re.sonando()&&!(Ge&&Ge.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-\
open")}function pe(){S&&ue()&&!document.hidden&&(S=!1,location.reload())}function ke(Pe){if(!document.hidden){if(S){pe();return}Date.now()-d<Pe||(d=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(
function(Je){return Je.ok?Je.text():""}).then(function(Je){var He=/__afVersion\s*=\s*["']([^"']+)["']/.exec(Je);He&&He[1]!==window.__afVersion&&(S=!0,pe())}).catch(function(){}))}}document.addEventListener("visibilitycha\
nge",function(){ke(20*6e4)}),window.addEventListener("pageshow",function(Pe){ke(Pe.persisted?6e4:20*6e4)}),window.__afMirarVersion=ke})();var qe={end:0,iv:0};function Ce(){return Re.sonando()}function ta(){for(var d=document.
querySelectorAll("audio"),S=0;S<d.length;S++){var ue=d[S];if(ue.getAttribute("src")){var pe=!ue.paused;try{ue.pause()}catch{}ue.removeAttribute("src");try{ue.load()}catch{}pe&&!Re.sonando()&&Re.play()}}}function ga(){Re.
sonando()&&Re.pause()}function ua(d){return(d<10?"0":"")+d}function L(d){return d<60?d+" min":Math.floor(d/60)+" h"+(d%60?" "+d%60:"")}function n(){var d=document.getElementById("af-timer-chip");if(d){var S=d.querySelector(
"span"),ue=qe.end-Date.now();if(!qe.end||ue<=0){S.textContent="Temporizador",d.classList.remove("on"),d.setAttribute("aria-label","Temporizador para apagar la radio");return}var pe=Math.floor(ue/6e4),ke=Math.floor(ue%6e4/
1e3);S.textContent="Se apaga en "+pe+":"+ua(ke),d.classList.add("on"),d.setAttribute("aria-label","La radio se apaga en "+(pe+1)+" minutos. Toca para cambiarlo")}}function M(){if(qe.end&&Date.now()>=qe.end){ne(!0),ga(),ca(
"La radio se apagó. ¡Que descanses!");return}n()}function B(d){d&&(qe.end=Date.now()+d*6e4,clearInterval(qe.iv),qe.iv=setInterval(M,1e3),n(),Qe("af-timer"),ca("La radio se apagará en "+L(d)+"."))}function ne(d){qe.end=
0,clearInterval(qe.iv),qe.iv=0,n(),d||(Qe("af-timer"),ca("Temporizador quitado."))}function J(){Ze(),i();var d=!1,S=new MutationObserver(function(){d||(d=!0,setTimeout(function(){d=!1,Ze(),i(),ta(),Re.pintar(),he.actualizar()},
60))});S.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(_,3e4),window.addEventListener("pageshow",M),window.addEventListener("focus",M)}document.addEventListener(
"visibilitychange",function(){f||y||(document.hidden?(le.pause(),$.pause()):(le.play(),a||$.play(),_(),M()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ne):Ne()})();})();