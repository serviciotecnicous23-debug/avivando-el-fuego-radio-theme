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
1;b<p+400;b++)if(zt(e,b))for(let U=-1;U<2;U++){let G=U*1440+y-k;(G>=0?G<u:-G<m)&&zt(o,b+U)&&((b-p)*1440+k>f.m||(b+U-p)*1440+y>f.m)&&l.add(b)}return[...l]}function uo(e,a,o,w){if(!a.length)return[e];if(bt(e))return[];if(!bt(
o)){let k=a.map(Ln),y=dn(e).filter(u=>!k.includes(u));return y.length?[{...e,days:y}]:[]}let f=[e];for(let k of a){let y=f.pop(),u=Ci(k);if(f.push({...y,end_date:At(u,-1)}),y.end_date&&y.end_date<=u)break;f.push({...y,id:void 0,
start_date:At(u,1)})}return f=f.filter(k=>Mi(k,w)),f.length&&(f[0].id=e.id),f}function ki(e){let{$:a,I:o,O:w,recordar:f}=e,k="/api/station/"+e.CFG.shortcode+"/",y=(s,v)=>{s.textContent!==v&&(s.textContent=v)},u=(s,v,N)=>{
let ae=document.createElement(s);return v&&(ae.className=v),N!=null&&(ae.textContent=N),s==="button"&&(ae.type="button"),ae},m="nada",p=[],l=[],b="",U="",G="",E=null,q=null,T=0,de=40;async function oe(){let s=await fetch(
"/profile",{credentials:"same-origin"}),v=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await s.text());if(!v)throw Object.assign(new Error("sesión"),{cerrada:!0});return G=v[1]}async function R(s,v={},N){let ae={Accept:"appl\
ication/json"},he=!!v.method,Ue=v.cuerpo;v.json&&(ae["Content-Type"]="application/json",Ue=JSON.stringify(v.json)),he&&(ae["X-API-CSRF"]=G||await oe());let re=await fetch(k+s,{method:v.method||"GET",headers:ae,body:Ue,cache:"\
no-store"});if(re.status===401||re.status===403){if(he&&!N)return G="",R(s,v,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!re.ok){let Oe=await re.json().catch(()=>null);throw Object.assign(new Error(Oe&&
(Oe.formatted_message||Oe.message)||String(re.status)),{estado:re.status})}return v.crudo?re:re.status===204?null:re.json().catch(()=>null)}async function Q(s,v,N,ae){let he=Math.max(1,Math.ceil(s.size/Cn)),Ue="cabina-"+
Date.now().toString(36)+"-"+s.size,re=1,Oe=0,Ve=0;for(;re<=he;){let ma=s.slice((re-1)*Cn,Math.min(s.size,re*Cn)),ea=new FormData,ra={currentDirectory:v,flowChunkNumber:re,flowChunkSize:Cn,flowCurrentChunkSize:ma.size,flowTotalSize:s.
size,flowTotalChunks:he,flowIdentifier:Ue,flowFilename:N,flowRelativePath:N};Object.keys(ra).forEach($e=>ea.append($e,ra[$e])),ea.append("file_data",ma,N);try{let $e=await R("files/upload",{method:"POST",cuerpo:ea,crudo:!0});
if(re===he){if($e.status===204){if(++Ve>2)throw Object.assign(new Error("faltan partes"),{fijo:!0});re=1;continue}let pa=await $e.json().catch(()=>null);if(!pa||pa.success===!1)throw Object.assign(new Error(pa&&pa.message||
"la radio no lo aceptó"),{fijo:!0})}ae(re++/he),Oe=0}catch($e){if($e.cerrada||$e.fijo||navigator.onLine!==!1&&++Oe>5)throw $e;if(navigator.onLine===!1){ae((re-1)/he,"Sin internet: sigo en cuanto vuelva…");let pa=Date.
now();for(;navigator.onLine===!1;){if(Date.now()-pa>9e5)throw $e;await co(1e3)}}else await co(1200*Oe)}}}let le=async(s,v)=>ct(await R("files/list?currentDirectory="+encodeURIComponent(s)+"&flushCache=true&sort=timestamp\
&sortOrder=desc&per_page=50")).find(N=>String(N.path).split("/").pop()===v&&N.media&&N.media.id);async function F({blob:s,tipo:v,titulo:N,artista:ae,creada:he,ext:Ue,segundos:re,alir:Oe}){let Ve=new Date(he),ma=""+Ve.getFullYear()+
kt(Ve.getMonth()+1)+kt(Ve.getDate())+"-"+kt(Ve.getHours())+kt(Ve.getMinutes())+kt(Ve.getSeconds())+"_"+Wt(N)+"."+Ue,ea=js[v];await Q(s,ea,ma,Oe),Oe(1,"Comprobando que llegó entera…");let ra=null;for(let $e=0;$e<7&&!ra;$e++)
$e&&await co(900*$e),ra=await le(ea,ma).catch(pa=>{if(pa.cerrada)throw pa;return null});if(!ra)throw new Error("no aparece en la radio");if(ra.size&&Math.abs(ra.size-s.size)>4096&&Math.abs((ra.media.length||0)-re)>3)throw new Error(
"llegó incompleta");return ra.media.title!==N&&await R("file/"+ra.media.id,{method:"PUT",json:ae?{title:N,artist:ae}:{title:N}}).catch(()=>{}),m="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(v==="ji\
ngle"?"el jingle":"la grabación")+" «"+N+"»",{t:N,s:Math.round(re)}),{id:ra.media.id,t:N,s:re,tipo:v,listas:[]}}let h=s=>s.description===Ot,M=(s,v)=>!s.end_date||s.end_date>=v,P=()=>Ka(e.zona()).d,_=s=>(w.emisiones||[]).
find(v=>s>v.en-24e4&&s<Math.max(v.en+24e4,v.fin||0));function se(s,v){let N=[],ae=new Map,he=re=>!re||!re.title||un.test(re.title),Ue=(re,Oe)=>{let Ve=he(re)&&Oe&&_(Oe);return he(re)?Ve&&Ve.t?Ve.t+(Oe-Ve.en>24e4?" (sigue\
)":""):"":re.title};return ct(v).forEach(re=>{let Oe=re.recording,Ve=Date.parse(re.timestampStart),ma=re.timestampEnd?Date.parse(re.timestampEnd):0,ea=ma?(ma-Ve)/1e3:0;if(!Oe){(!ma||Date.now()-ma<6e5)&&N.push({k:"b"+re.id,
tipo:"vivo",t:ma?"Tu programa de hace un momento":"En vivo ahora",en:Ve,s:ea,espera:ma?"La radio lo está guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let ra=k+"streamer/"+re.streamer.
id+"/broadcast/"+re.id;ae.set(Oe.path.split("/").pop(),N.push({k:"b"+re.id,tipo:"vivo",en:Ve,s:ea,b:re.id,dj:re.streamer.id,peso:Oe.size,listas:[],t:Ue(null,Ve),toca:ra+"/download",ruta:Oe.path})-1)}),ct(s).forEach(re=>{
let Oe=String(re.path||""),Ve=Oe.split("/");if(Ve[0].toLowerCase()!==Ft.toLowerCase())return;let ma=Ve[Ve.length-1],ea=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(ma),ra=/^jingles$/i.test(Ve[1])?"jingle":/^en_vivo$/i.test(
Ve[1])?"vivo":"programa",$e=ae.get(ma),pa=$e==null?null:N[$e],Ca=pa||{k:"m"+re.id,tipo:ra,en:ea?new Date(+ea[1],ea[2]-1,+ea[3],+ea[4],+ea[5]).getTime():(re.uploaded_at||re.mtime||0)*1e3};pa||N.push(Ca),Object.assign(Ca,{
id:re.id,s:re.length||Ca.s||0,ruta:Oe,a:re.artist||"",crudo:Ca.tipo==="vivo"&&he(re),t:Ue(re,Ca.en)||Ca.t,toca:k+"file/"+re.id+"/play",listas:(re.playlists||[]).filter(ja=>!ja.folder).map(ja=>ja.id),deCarpeta:(re.playlists||
[]).filter(ja=>ja.folder).map(ja=>ja.id)})}),N.forEach(re=>{let Oe=Ka(e.zona(),new Date(re.en));re.dia=Oe.d,re.min=Oe.m,re.t||(re.t=re.tipo==="vivo"?"En vivo del "+qn(Oe.d,P()):"Grabación del "+qn(Oe.d,P()),re.sinNombre=
!0)}),N.sort((re,Oe)=>Oe.en-re.en)}async function X(){for(let s of p.slice()){let v=s.id&&s.crudo&&_(s.en);if(!(!v||!v.t)){s.crudo=!1;try{await R("file/"+s.id,{method:"PUT",json:{title:s.t,artist:v.h||e.CFG.station}}),v.
ok=1,f()}catch{}}}}let ye=s=>l.filter(v=>v.is_enabled&&h(v)&&(s.listas||[]).includes(v.id)),Qe=()=>l.find(s=>s.is_enabled&&s.is_jingle&&/separador|jingle/i.test(s.name))||l.find(s=>s.is_enabled&&s.is_jingle);async function ta(s){
if(m==="cargando")return q;let v=m;return m="cargando",(!s||v!=="lista")&&De(),q=(async()=>{try{let[N,ae,he]=await Promise.all([R("files?searchPhrase="+Ft),R("streamers/broadcasts?per_page=200"),R("playlists")]);l=ct(he),
p=se(N,ae),m="lista",we(),X()}catch(N){m=s&&v==="lista"&&!N.cerrada?"lista":N.cerrada?"cerrada":"error"}De()})(),q}function Be(s){let v=Ka(e.zona()),N=[];return ye(s).forEach(ae=>(ae.schedule_items||[]).filter(he=>M(he,v.
d)).forEach(he=>{let Ue=Ht(he,v.d),re=!bt(he)&&N.find(Oe=>Oe.l===ae&&Oe.t===Ue);re?re.xs.push(he):N.push({l:ae,t:Ue,xs:[he],no:""})})),N.forEach(ae=>{let he=ae.xs[0],Ue=[],re=Math.max(...ae.xs.map(Oe=>Oe.start_date?Lt(Oe.
start_date):0));if(!bt(he))for(let Oe=Lt(v.d)+(v.m>=qt(he.start_time)?1:0);Oe<re&&Ue.length<3;Oe++)dn(he).includes(Ln(Oe))&&!ae.xs.some(Ve=>zt(Ve,Oe))&&Ue.push(kn(Ci(Oe),v.d));Ue.length&&(ae.no=", menos "+ot(Ue))}),N}function we(){
if(fe)return;let s=At(P(),-1);l.filter(v=>v.description===lo||h(v)&&(v.num_songs===0||Array.isArray(v.schedule_items)&&v.schedule_items.every(N=>N.end_date&&N.end_date<s))).forEach(v=>{l=l.filter(N=>N!==v),R("playlist/"+
v.id,{method:"DELETE"}).catch(()=>{})})}let fe=0,Re=(s,v)=>({name:s,description:lo,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,
backend_options:["interrupt","single_track"],schedule_items:v}),ee=s=>s.map(({id:v,start_time:N,end_time:ae,start_date:he,end_date:Ue,days:re})=>({...v?{id:v}:{},start_time:N,end_time:ae,start_date:he||null,end_date:Ue||
null,days:(re||[]).map(Number),loop_once:!1}));async function ve(s,v){fe++;try{if(!s.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(s.sinNombre||s.crudo){let re=_(
s.en);await R("file/"+s.id,{method:"PUT",json:{title:s.t,artist:s.a&&!un.test(s.a)?s.a:re&&re.h||e.CFG.station}}),s.sinNombre=s.crudo=!1}let N=ye(s)[0],ae=Ka(e.zona());if(N){let re=await R("playlist/"+N.id),Oe=(re.schedule_items||
[]).flatMap(Ve=>uo(Ve,$t(Ve,s.s,v,s.s,ae),v,ae)).concat([v]);await R("playlist/"+N.id,{method:"PUT",json:{schedule_items:ee(Oe),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Ne(N.id,Oe.length);return}
let he=await R("playlists",{method:"POST",json:Re(s.t,ee([v]))}),Ue=he&&(he.id||he.data&&he.data.id);if(!Ue){let re=ct(await R("playlists")).filter(Oe=>Oe.description===lo&&Oe.name===s.t&&!Number(Oe.num_songs)).pop();Ue=
re&&re.id}if(!Ue)throw new Error("La radio no creó el horario.");try{await Ne(Ue,1),await R("file/"+s.id,{method:"PUT",json:{playlists:s.listas.concat([Ue])}}),await R("playlist/"+Ue,{method:"PUT",json:{is_enabled:!0,description:Ot}});
let re=await Ne(Ue,1);if(!re.is_enabled||!Number(re.num_songs))throw new Error("La radio no guardó el horario.")}catch(re){throw await R("playlist/"+Ue,{method:"DELETE"}).catch(()=>{}),re}}finally{fe--}}async function Ne(s,v){
let N=await R("playlist/"+s);if((N.schedule_items||[]).length<v)throw new Error("La radio no guardó la hora.");return N}async function sa(s,v){fe++;try{let N=await R("playlist/"+s.id),ae=v(N.schedule_items||[]);ae.length?
await R("playlist/"+s.id,{method:"PUT",json:{schedule_items:ee(ae)}}):await R("playlist/"+s.id,{method:"DELETE"})}catch(N){if(N.estado!==404)throw N}finally{fe--}}async function H(s,v){let N=Qe()||await R("playlists").then(
he=>(l=ct(he),Qe()));if(!N)throw new Error("No encuentro la lista de separadores.");let ae=(s.listas||[]).filter(he=>he!==N.id);v&&ae.push(N.id),await R("file/"+s.id,{method:"PUT",json:{playlists:ae}}),s.listas=ae}let ue=null,
Ae="semana",Ie=[6],te=!1,Me=null;function $(s){ue=s;let v=Ka(e.zona());Me=null,te=!1,Ae="semana",Ie=[_t(v.d)],a("ponle-f").min=v.d,a("ponle-f").value=At(v.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").
hidden=!s.sinNombre,a("ponle-nn").value="",a("ponle-nn").placeholder=s.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(Y),W(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function Y(){
a("ponle").hidden||(a("ponle").hidden=!0,ue=null,e.tapar(!1),e.atras.cerrar(Y))}function He(){let[s,v]=(a("ponle-h").value||"").split(":").map(Number),N=a("ponle-f").value;if(isNaN(s)||isNaN(v))return{falta:"Elige la hor\
a."};if(Ae==="vez"&&!N)return{falta:"Elige el día."};if(Ae==="semana"&&!Ie.length)return{falta:"Elige al menos un día de la semana."};let ae=Ka(e.zona()),he=s*60+v,Ue=Math.min(1435,Math.max(5,Math.ceil((ue.s/60+1)/5)*5)),
re={start_time:jn(he),end_time:jn((he+Ue)%1440),start_date:null,end_date:null,days:Ae==="semana"?Ie.slice().sort():[]};if(Ae==="vez"){if(N<ae.d||N===ae.d&&he<=ae.m)return{falta:"Esa hora ya pasó. Elige otra."};re.start_date=
re.end_date=N}else(ae.m-he+1440)%1440<=Ue&&(re.start_date=ae.m>=he?At(ae.d,1):ae.d);return{x:re}}function W(){if(!ue)return;let s=P(),v=a("ponle-ya"),N=Be(ue);y(a("ponle-n"),"«"+ue.t+"» · "+Pt(ue.s)),v.textContent="",
v.hidden=!N.length,N.forEach(ea=>{let ra=u("li"),$e=u("button","cb-redondo"),pa=ea.xs.map(Ca=>Ca.id);$e.innerHTML=o.quitar,$e.setAttribute("aria-label","Quitar "+ea.t),$e.disabled=te,$e.onclick=()=>Ye(async()=>(await sa(
ea.l,Ca=>Ca.filter(ja=>!pa.includes(ja.id))),e.hizo("quito","Quitó una hora de «"+ue.t+"»: "+ea.t,{t:ue.t}),"Listo: ya no sale a esa hora.")),ra.append(u("span","",ea.t+ea.no),$e),v.appendChild(ra)}),a("ponle").querySelectorAll(
"[data-cada]").forEach(ea=>ea.setAttribute("aria-pressed",String(ea.dataset.cada===Ae))),a("ponle-fl").hidden=Ae!=="vez",a("ponle-d").hidden=Ae!=="semana",a("ponle-d").querySelectorAll("button").forEach(ea=>ea.setAttribute(
"aria-pressed",String(Ie.includes(Number(ea.dataset.d)))));let ae=He(),he=a("ponle-dice"),Ue=a("ponle-si");if(Ue.disabled=te||!!ae.falta,y(Ue,te?"Guardando…":Me?ae.x&&bt(ae.x)&&!bt(Me[0].y[0])?"Cambiar ese día":"Cambi\
arlo por este":N.length?"Agregar esta hora":"Programar"),te)return;if(Me){y(he,ge(ae.x)),he.dataset.tono="ojo";return}if(he.dataset.tono=ae.falta?"ojo":"",ae.falta){y(he,ae.falta);return}let re=Ka(e.zona()),Oe=Mi(ae.x,re),
Ve=new Date().getTimezoneOffset()!==Ge()?", hora de la radio":"",ma=Ae==="vez"?kn(ae.x.start_date,re.d):Ae==="dia"?"todos los días":ae.x.days.join("")==="12345"?"de lunes a viernes":"cada "+ot(ae.x.days.map(ea=>yt[ea-1]));
y(he,pt("Sale "+ma+" a las "+Yt(ae.x.start_time)+Ve)+(Ae!=="vez"&&Oe?" La próxima: "+kn(Oe.d,re.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function Te(s,v){let N=Ka(e.zona()),ae=[];for(let he of l){
if(!he.is_enabled||!h(he)||(s.listas||[]).includes(he.id))continue;let Ue=(p.find(Oe=>(Oe.listas||[]).includes(he.id))||{}).s||Number(he.total_length)||3600,re=(he.schedule_items||[]).filter(Oe=>M(Oe,N.d)&&$t(Oe,Ue,v,s.s,
N).length);re.length&&ae.push({l:he,s:Ue,y:re})}return ae}function ge(s){let v=Ka(e.zona()),N=Ve=>Ve.replace(/^./,ma=>ma.toLowerCase()),ae="«"+Me[0].l.name+"»",{s:he,y:Ue}=Me[0];if(Me.length>1)return"A esa hora ya sale\
n "+ot(Me.map(Ve=>"«"+Ve.l.name+"»"))+". Si lo cambias, "+(bt(s)?"ese día sale este en su lugar.":"este ocupa su lugar.");if(bt(Ue[0]))return ae+" ya está para "+pt(N(Ht(Ue[0],v.d)))+" Si lo cambias, no sale.";if(bt(
s))return"A esa hora ya sale "+ae+". Si lo cambias, ese día sale este y después "+ae+" sigue como siempre.";let re=[...new Set(Ue.flatMap(Ve=>$t(Ve,he,s,ue.s,v).map(Ln)))].sort(),Oe=Me[0].l.schedule_items.some(Ve=>M(Ve,
v.d)&&uo(Ve,$t(Ve,he,s,ue.s,v),s,v).length);return"A esa hora ya sale "+ae+", "+pt(N(Ht(Ue[0],v.d)))+" Si lo cambias, "+(Oe?"ya no sale a esa hora"+(re.length>6?"":" los "+ot(re.map(Ve=>yt[Ve-1].replace(/o$/,"os")))):"se\
 queda sin hora")+"."}function Ge(){let s=new Date,v=Ka(e.zona(),s),N=Qt(v.d).getTime()+v.m*6e4;return Math.round((Math.floor(s/6e4)*6e4-N)/6e4)}async function Ye(s){te=!0,W();let v="",N=!1;try{v=await s()}catch(he){N=!0,
he.cerrada?(ke(),v="Entra al panel de la radio y vuelve a intentar."):v=/^(La radio|No encuentro)/.test(he.message)?he.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let ae=ue&&ue.k;return await ta(
!0),te=!1,Me=null,ae&&(ue=p.find(he=>he.k===ae)||ue),W(),ue&&(y(a("ponle-dice"),v),a("ponle-dice").dataset.tono=N?"mal":"bien"),!N}function da(){let s=He();if(s.falta||!ue)return;let v=ue,N=s.x,ae=Ka(e.zona()),he=ye(v).flatMap(
Ve=>Ve.schedule_items||[]).filter(Ve=>M(Ve,ae.d)&&$t(Ve,v.s,N,v.s,ae).length),Ue=he.length>0&&(bt(N)||dn(N).every(Ve=>he.some(ma=>!bt(ma)&&dn(ma).includes(Ve))));if(!Me){let Ve=Te(v,N);if(Ve.length){Me=Ve,W();return}if(Ue){
y(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let re=Me||[],Oe=a("ponle-nn").value.trim();v.sinNombre&&Oe&&(v.t=Oe),Ye(async()=>{Ue||await ve(v,N);for(let{l:Ve,s:ma}of re)
await sa(Ve,ea=>ea.flatMap(ra=>uo(ra,$t(ra,ma,N,v.s,ae),N,ae)));return e.hizo("programo","Programó «"+v.t+"»: "+Ht(N,P()),{t:v.t}),pt("Listo. "+Ht(N,P()))}).then(Ve=>{Ve&&(Y(),je(pt("«"+v.t+"» quedó programado: "+Ht(
N,P()).replace(/^./,ma=>ma.toLowerCase()))))})}yt.forEach((s,v)=>{let N=u("button","",s.slice(0,2).replace(/^./,ae=>ae.toUpperCase()));N.dataset.d=v+1,N.setAttribute("aria-label",s),N.onclick=()=>{Ie=Ie.includes(v+1)?Ie.
filter(ae=>ae!==v+1):Ie.concat([v+1]),Me=null,W()},a("ponle-d").appendChild(N)}),a("ponle").querySelectorAll("[data-cada]").forEach(s=>{s.onclick=()=>{Ae=s.dataset.cada,Me=null,W()}}),["ponle-f","ponle-h"].forEach(s=>{a(
s).oninput=a(s).onchange=()=>{Me=null,W()}}),a("ponle-no").onclick=Y,a("ponle-si").onclick=da,a("ponle").addEventListener("click",s=>{s.target.id==="cb-ponle"&&Y()});let ca=()=>e.oir().parar(),la=s=>{let v=e.oir().va();return v&&
v.k===s.k?v:null},Ee=s=>e.oir().tocar({k:s.k,t:s.t,a:s.a&&!un.test(s.a)?s.a:s.tipo==="vivo"?"En vivo":"",u:s.toca,s:s.s,sigue:!0,falla:()=>R("playlists").then(()=>je("No se pudo oír «"+s.t+"». Intenta otra vez.",!0),v=>{
v.cerrada?(m="cerrada",De(),a("mis").hidden&&ke()):je("No se pudo oír «"+s.t+"». Revisa el internet.",!0)})}),i="";function V(){let s=e.oir().va(),v=s?s.k+"|"+s.pausa:"";v!==i&&(i=v,a("mis").hidden||De())}let O=!1,K=()=>{
if(a("mis").hidden)return;let s=e.oir().va(),v=s&&a("mis-l").querySelector(".cb-mi-oye");if(!v)return;let N=s.dura||1;O||(v.querySelector("input").value=Math.round(s.en/N*1e3)),y(v.querySelector("small"),Gt(s.en)+" de "+
Gt(N))};setInterval(K,250);function je(s,v){E={t:s,mal:v},clearTimeout(T),T=setTimeout(()=>{E=null,De()},9e3),De(),a("mis").hidden&&e.contarle(s,!v)}function ke(){e.hoja("Entra al panel de la radio","<p>Tu sesión del pan\
el está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),e.cerrarHoja()},
"fuerte"]])}function aa(s){s&&(U=s,b=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(ga),a("mis-x").focus({preventScroll:!0})),de=40,e.grabadora().refrescar(),ta(m==="lista"&&!s),s&&m!=="lista"&&(a("mi\
s-l").scrollTop=0)}function ga(){a("mis").hidden||(a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(ga))}let ua=(s,v,N)=>{let ae=u("button",N||"cb-suave",s);return ae.onclick=v,ae},L=s=>[s.sinNombre?"":s.tipo==="vivo"?"En v\
ivo":s.tipo==="jingle"?"Jingle":"Grabado",(s.dia===P()?"hoy, ":s.sinNombre?yt[_t(s.dia)-1]+", ":yt[_t(s.dia)-1]+" "+qn(s.dia,P())+", ")+Jt(Math.floor(s.min/60),s.min%60),s.s?Pt(s.s):""].filter(Boolean).join(" · "),n=(()=>{
try{return!!navigator.share&&!!navigator.canShare&&navigator.canShare({files:[new File(["x"],"x.mp3",{type:"audio/mpeg"})]})}catch{return!1}})(),C={mp3:"audio/mpeg",m4a:"audio/mp4",mp4:"audio/mp4",aac:"audio/aac",ogg:"au\
dio/ogg",opus:"audio/ogg",flac:"audio/flac",wav:"audio/wav",webm:"audio/webm"},B=s=>(s.ruta.split(".").pop()||"mp3").toLowerCase(),ne=s=>s.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+B(s),Z=null,d=s=>!Z||Z.k!==s.k?"Compar\
tir":Z.f?"Enviar":"Trayéndolo… "+Math.round(Z.n*100)+" %";function S(s){let v=[...a("mis-l").children].find(ae=>ae.dataset.k===s.k),N=v&&v.querySelector("[data-manda]");N&&(y(N,d(s)),N.disabled=!!Z&&Z.k===s.k&&!Z.f,N.
classList.toggle("cb-fuerte",!!Z&&Z.k===s.k&&!!Z.f),N.classList.toggle("cb-suave",!(Z&&Z.k===s.k&&Z.f)))}async function ce(s){if(Z&&Z.k===s.k){Z.f&&pe(s);return}let v=Z={k:s.k,n:0,f:null};S(s);try{let ae=await fetch(s.toca,
{credentials:"same-origin"});if(!ae.ok)throw new Error(ae.status);let he=Number(ae.headers.get("content-length"))||0,Ue=[],re=0;if(ae.body){let Oe=ae.body.getReader();for(;;){let{done:Ve,value:ma}=await Oe.read();if(Ve)break;
if(Z!==v){Oe.cancel().catch(()=>{});return}Ue.push(ma),re+=ma.length,v.n=he?Math.min(.99,re/he):0,S(s)}}else Ue.push(await ae.blob());if(Z!==v)return;v.f=new File(Ue,ne(s),{type:C[B(s)]||"audio/mpeg"})}catch{Z===v&&(Z=null),
S(s),je("No se pudo traer «"+s.t+"». Revisa el internet.",!0);return}let N=navigator.userActivation;N&&N.isActive?pe(s):(S(s),je("Ya está listo. Toca «Enviar» y elige a quién."))}async function pe(s){let v=Z.f;try{
if(!navigator.canShare({files:[v]}))throw new Error("no");await navigator.share({files:[v],title:s.t}),e.hizo("comparte","Compartió «"+s.t+"»",{t:s.t})}catch(N){if(N&&N.name==="AbortError"){Z=null,S(s);return}if(N&&N.
name==="InvalidStateError")return;if(N&&N.name==="NotAllowedError"&&!Z.otra){Z.otra=!0,S(s),je("Ya está listo. Toca «Enviar» y elige a quién.");return}let ae=u("a");ae.href=URL.createObjectURL(v),ae.download=v.name,document.
body.append(ae),ae.click(),ae.remove(),setTimeout(()=>URL.revokeObjectURL(ae.href),6e4),je("Este equipo no deja enviar un archivo tan grande desde aquí. Se descargó: envíalo desde tus archivos.")}Z=null,S(s)}function qe(s){
let v=u("li"),N=u("div","cb-mi"),ae=la(s),he=u("button","cb-mi-t");if(v.dataset.k=s.k,v.dataset.tipo=s.tipo,he.append(u("b","",s.t),u("small","",L(s))),s.espera)return v.classList.add("cb-espera"),he.append(u("small","",
s.espera)),he.disabled=!0,N.append(he),v.append(N),v;let Ue=u("button","cb-redondo cb-oir"),re=u("button","cb-redondo cb-mi-m"),Oe=U===s.k,Ve=()=>{U=Oe?"":s.k,De()};if(Ue.innerHTML=ae&&!ae.pausa?o.pausa:o.play,Ue.setAttribute(
"aria-label",(ae&&!ae.pausa?"Pausar «":"Oír «")+s.t+"»"),Ue.onclick=()=>Ee(s),he.setAttribute("aria-expanded",String(Oe)),he.onclick=Ve,re.innerHTML=o.puntos,re.setAttribute("aria-label","Más opciones de «"+s.t+"»"),
re.setAttribute("aria-expanded",String(Oe)),re.onclick=Ve,N.append(Ue,he,re),v.append(N),ae){let ea=u("div","cb-mi-oye"),ra=u("input");ra.type="range",ra.min=0,ra.max=1e3,ra.value=0,ra.setAttribute("aria-label","Por dónd\
e va"),ra.oninput=()=>{O=!0},ra.onchange=()=>{O=!1;let $e=la(s);$e&&e.oir().ir(ra.value/1e3*$e.dura)},ea.append(ra,u("small","","0:00")),v.append(ea)}let ma=u("div","cb-mi-f");if(s.tipo==="jingle"){let ea=Qe(),ra=!!ea&&(s.
listas.includes(ea.id)||(s.deCarpeta||[]).includes(ea.id)),$e=ua("Suena entre canciones",()=>We($e,async()=>(await H(s,!ra),e.hizo("lista","«"+s.t+"» "+(ra?"ya no suena":"suena")+" entre canciones",{t:s.t}),ra?"«"+s.t+
"» ya no suena entre canciones.":"«"+s.t+"» va a sonar entre canciones."))),pa=e.mesa().tieneSep(s.id),Ca=ua("En mis separadores",()=>{if(pa)e.mesa().quitarSep(s.id);else if(!e.mesa().ponerSep({id:s.id,t:s.t,a:"Tuyo",
s:Math.round(s.s),k:""})){je("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}De()});$e.setAttribute("aria-pressed",String(ra)),Ca.setAttribute("aria-pressed",String(pa)),ma.append($e,Ca)}else{let ea=Be(
s),ra=ua("",()=>$(s));ra.innerHTML=o.hora,ra.append(u("span","",ea.length?ot(ea.slice(0,2).map(($e,pa)=>pa?$e.t.toLowerCase():$e.t))+(ea.length>2?" y más":""):"Programar")),ra.setAttribute("aria-label",ea.length?"Cambia\
r el horario de «"+s.t+"»":"Programar «"+s.t+"»"),ra.setAttribute("aria-pressed",String(!!ea.length)),ma.append(ra)}if(v.append(ma),Oe){let ea=u("div","cb-mi-mas"),ra=s.id?{id:s.id,t:s.t,a:s.a&&!un.test(s.a)?s.a:s.tipo===
"vivo"?"En vivo":"",s:s.s}:null;if(ra&&ea.append(ua("Cambiar el nombre",()=>Fe(s)),ua("Poner en mi fila",()=>{e.mesa().meter(ra),je("«"+s.t+"» está en tu fila de música.")})),n){let pa=ua(d(s),()=>ce(s),Z&&Z.k===s.k&&
Z.f?"cb-fuerte":"cb-suave");pa.dataset.manda="",pa.disabled=!!Z&&Z.k===s.k&&!Z.f,ea.append(pa)}let $e=u("a","cb-suave","Descargar");$e.href=s.toca,$e.download=ne(s),ea.append($e,ua("Borrar",()=>ze(s))),v.append(ea)}return v}
function Pe(s){let v=u("li","cb-local"),N=u("div","cb-mi"),ae=u("button","cb-mi-t"),he=s.trabajo;if(ae.append(u("b","",s.t),u("small","",he?he.t:"Solo en este equipo · "+Pt(s.s)+(s.cortada?" · se cerró la página mientra\
s grababas":""))),ae.onclick=()=>e.grabadora().abrir(s.id),N.append(ae,ua(he&&!he.mal?"Ver":"Abrir",ae.onclick,"cb-fuerte")),v.append(N),he&&!he.mal){let Ue=u("i","cb-progreso"),re=u("b");re.style.transform=`scaleX(${he.
n||0})`,Ue.append(re),v.append(Ue)}return v}async function We(s,v){s.disabled=!0;try{let N=await v();await ta(!0),je(N)}catch(N){s.disabled=!1,N.cerrada?ke():je("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function Fe(s){
e.hoja("Cambiar el nombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",
()=>{let N=a("nuevo").value.trim();N&&(e.cerrarHoja(),We({},async()=>{await R("file/"+s.id,{method:"PUT",json:{title:N}});for(let ae of ye(s))await R("playlist/"+ae.id,{method:"PUT",json:{name:N}});return e.mesa().renombrar(
s.id,N),"Ahora se llama «"+N+"»."}))},"fuerte"]]);let v=a("nuevo");v.value=s.t,v.focus({preventScroll:!0}),v.select(),v.onkeydown=N=>{N.key==="Enter"&&a("hoja-b").lastChild.click()}}function ze(s){let v=Be(s),N=u("p","",
"Se borra de la radio y no se puede recuperar."+(v.length?pt(" También deja de salir: "+ot(v.map(ae=>ae.t.toLowerCase()))):""));e.hoja("¿Borrar «"+s.t+"»?",N.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),la(s)&&ca(),
We({},async()=>{for(let ae of ye(s))await R("playlist/"+ae.id,{method:"DELETE"});return s.id&&await R("file/"+s.id,{method:"DELETE"}),s.b&&await R("streamer/"+s.dj+"/broadcast/"+s.b,{method:"DELETE"}),s.id&&e.mesa().olvidar(
s.id),e.hizo("borro","Borró «"+s.t+"» de la radio",{t:s.t}),U="","«"+s.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function De(){let s=e.grabadora()?e.grabadora().piezas():[],v=a("a-mis-t"),N=s.find($e=>$e.
trabajo&&!$e.trabajo.mal);if(y(v,N?N.trabajo.t:s.length?s.length===1?"Tienes una grabación sin guardar":"Tienes "+s.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("p\
ara-mis").dataset.falta=N?"sube":String(!!s.length),a("mis").hidden)return;let ae=a("mis-l"),he=a("mis-f"),Ue=a("mis-dice"),re=ae.scrollTop,Oe=m==="lista"||m==="cargando"&&p.length,Ve=document.activeElement&&ae.contains(
document.activeElement)?[document.activeElement.closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),Ue.textContent="",E){let $e=u("p","cb-aviso",E.t);$e.
dataset.tono=E.mal?"mal":"bien",Ue.append($e)}if(!Oe)if(Ue.append(u("p","",m==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":m==="error"?"No se pudo trae\
r la lista. Revisa el internet y vuelve a intentar.":"Trayendo tus programas de la radio…")),m==="cerrada"){let $e=u("a","cb-fuerte","Entrar al panel");$e.href="/login",$e.target="_blank",$e.rel="noopener",Ue.append($e,
ua("Ya entré",()=>ta()))}else m==="error"&&Ue.append(ua("Intentar otra vez",()=>ta()));let ma=$e=>Be($e).length>0||$e.tipo==="jingle"&&Qe()&&($e.listas||[]).includes(Qe().id),ea=($e,pa)=>!pa||(pa==="hora"?ma($e):$e.tipo===
pa),ra=Oe?p.filter($e=>ea($e,b)):[];if(he.textContent="",he.hidden=!Oe||!p.length,Ls.forEach(([$e,pa])=>{let Ca=p.filter(Xa=>ea(Xa,$e)).length+($e?0:s.length);if($e&&!Ca&&b!==$e)return;let ja=ua(pa+" "+Ca,()=>{b=$e,de=40,
ae.scrollTop=0,De()},"");ja.setAttribute("aria-pressed",String(b===$e)),he.append(ja)}),ae.textContent="",b||s.forEach($e=>ae.append(Pe($e))),ra.slice(0,de).forEach($e=>ae.append(qe($e))),ra.length>de){let $e=u("li");$e.
append(ua("Ver más",()=>{de+=40,De()})),ae.append($e)}if(Oe&&!ra.length&&!s.length&&ae.append(u("li","cb-vacio",b?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos,\
 y los que grabes también.")),y(a("mis-cuenta"),Oe?s.length&&!b?(s.length===1?"Una está solo en este equipo.":s.length+" están solo en este equipo.")+(p.length?" Lo demás, en la radio, en «"+Ft+"»":""):"Están en la\
 radio, en la carpeta «"+Ft+"»":""),ae.scrollTop=re,K(),Ve){let $e=[...ae.children].find(Ca=>Ca.dataset.k===Ve[0]),pa=$e&&[...$e.querySelectorAll("button")].find(Ca=>Ca.className===Ve[1]);pa&&pa.focus({preventScroll:!0})}}
a("a-mis").onclick=a("para-mis").onclick=()=>aa(),a("mis-x").onclick=ga,a("mis").addEventListener("click",s=>{s.target.id==="cb-mis"&&ga()}),a("mis-graba").onclick=()=>{ga(),e.grabar()},document.addEventListener("visibil\
itychange",()=>{!document.hidden&&!a("mis").hidden&&m==="cerrada"&&ta()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&m==="lista"&&p.some(s=>s.espera)&&a("ponle").hidden&&!e.oir().va()&&ta(!0)},2e4),setTimeout(()=>{
(w.emisiones||[]).some(s=>s.t&&!s.ok&&Date.now()-s.en>9e5&&Date.now()-s.en<3*864e5)&&m==="nada"&&ta(!0)},8e3);function Le(s,v,N,ae){let he="«"+v.titulo+"» quedó guardado en la radio."+(ae||"");N?(aa("m"+s.id),ta().then(
()=>je(he,!!ae))):(e.contarle(he,!ae),a("mis").hidden||ta(!0))}async function oa(s){aa(),m!=="lista"&&(m==="cargando"?await q:await ta());let v=p.find(ae=>ae.id===s);if(!v)throw Object.assign(new Error("no"),{motivo:"no"});
U=v.k,!la(v)||la(v).pausa?Ee(v):De();let N=[...a("mis-l").children].find(ae=>ae.dataset.k===v.k);return N&&N.scrollIntoView({block:"center"}),!0}return{abrir:aa,cerrar:ga,pide:R,enviar:Q,buscar:le,oirlo:oa,abierta:()=>!a(
"mis").hidden||!a("ponle").hidden,subir:F,entreCanciones:H,guardado:Le,entrar:ke,pintar:De,oido:V,tecla:s=>s.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(ga(),!0):(Y(),!0),_:()=>({estado:m,items:p.map(s=>({k:s.
k,tipo:s.tipo,t:s.t,id:s.id||null,s:Math.round(s.s),horas:ye(s).length})),filtro:b,oye:(e.oir().va()||{k:""}).k})}}var qi='<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';function ji({$:e,O:a,movil:o,motor:w,piezas:f,avisar:k,pintar:y,anota:u}){let m=null,
p=null,l=null,b=null,U=null,G=0,E=1,q=!1,T=e("m-otra"),de=!o&&/Chrome\//.test(navigator.userAgent)&&!!(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia),oe=()=>{T.hidden=!de,T.setAttribute("aria-pressed",String(
!!m)),T.textContent=m?"Quitar el sonido de la otra página":"Pasar el sonido de otra página"};async function R(){if(q)return;q=!0,w();let h=null;try{h=await navigator.mediaDevices.getDisplayMedia({video:{displaySurface:"\
browser",width:32,height:32,frameRate:1},audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"exclude",monitorTypeSurfaces:"exclude",selfBrowserSurface:"exclude",surfaceSwitching:"\
exclude"})}catch(X){/NotAllowed|Abort/.test(X.name)||k("El navegador no dejó pasar el sonido de otra página.")}finally{q=!1}if(!h)return;let M=h.getAudioTracks()[0];if(!M){h.getTracks().forEach(X=>X.stop()),k("Esa pági\
na se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».");return}Q();let{ctx:P,maestro:_,G:se}=f();m=h,l=se(0),E=1,p=P.createMediaStreamSource(new MediaStream([
M])),p.connect(l),l.connect(_),b=P.createAnalyser(),b.fftSize=2048,U=new Float32Array(2048),p.connect(b),G=Date.now(),l.gain.setTargetAtTime(1,P.currentTime,.08),h.getTracks().forEach(X=>X.addEventListener("ended",()=>{m===
h&&(Q(),k("Se quitó el sonido de la otra página."))})),u("otra",{}),oe(),y()}function Q(){if(!m)return;u("otra-fin",{});let h=m,M=p,P=l;m=p=l=b=null;try{P.gain.setTargetAtTime(0,P.context.currentTime,.03)}catch{}setTimeout(
()=>{try{M.disconnect(),P.disconnect()}catch{}h.getTracks().forEach(_=>_.stop())},160),oe(),y()}function le(){b&&(b.getFloatTimeDomainData(U),U.some(h=>h>.0015||h<-.0015)&&(G=Date.now()))}function F(h){le();let M=h&&a.baja!==
!1?.18:1;!l||M===E||(E=M,l.gain.setTargetAtTime(M,l.context.currentTime,M<1?.09:.5))}return T.onclick=h=>{h.detail&&T.blur(),m?Q():R()},oe(),{nivelar:F,quitar:Q,puesta:()=>!!m,suena:()=>!!m&&Date.now()-G<8e3,cuando:()=>m?
G:0,_:()=>({f:m,nivel:E,g:l&&l.gain.value})}}var po=1.4,Li=3,fn=12,Rt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),zi=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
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
b=(r,A,D)=>{let be=document.createElement(r);return A&&(be.className=A),D!=null&&(be.textContent=D),r==="button"&&(be.type="button"),be},U=(r,A)=>{r.textContent!==A&&(r.textContent=A)},G=null,E,q,T,de,oe,R,Q=null,le=!1,F=!1,
h=1,M=0,P=(f.fila||[]).slice(),_=P.length?0:-1,se=(r,A)=>(r==null?A:r)/100,X=(r,A,D)=>{let be=G.currentTime,x=r.gain,I=x.value;x.cancelScheduledValues(be),x.setValueAtTime(I,be),x.linearRampToValueAtTime(A,be+D)};function ye(r){
G=r.ctx,E=r.G(se(f.volMus,60)),q=r.G(1),T=r.G(se(f.volSep,80)),E.connect(q),[q,T].forEach(D=>{D.connect(r.maestro),D.connect(r.casa)});let A=(D,be)=>{let x=new Audio,I=r.G(be);x.preload="auto",G.createMediaElementSource(
x).connect(I),I.connect(D);try{x.load()}catch{}return{a:x,g:I,m:null,src:"",t:0,espera:!1}};de=A(E,0),oe=A(E,0),R=A(T,1),[de,oe].forEach(D=>{D.a.addEventListener("timeupdate",()=>{D===Q&&!D.a.loop&&!D.a.paused&&!le&&Qe()&&
D.a.duration>20&&D.a.duration-D.a.currentTime<po+.8&&fe(_+1)}),D.a.addEventListener("ended",()=>{D===Q&&H()}),D.a.addEventListener("error",()=>{D===Q&&D.src&&D.m&&ue(D)}),["playing","pause","waiting"].forEach(be=>D.a.addEventListener(
be,()=>{D===Q&&(D.espera=be==="waiting",Z())}))}),R.a.addEventListener("ended",()=>{M=0,Fe()}),R.a.addEventListener("error",()=>{!M||!R.src||(M=0,Fe(),pa())})}let Qe=()=>f.sola!==!1&&!!P[_+1]&&!e.hablaLuego()&&!ta(),ta=()=>{
let r=Q&&Q.m;return!!(r&&r.e)&&(r.e===2||e.hablando())},Be=()=>!!(Q&&Q.m&&!Q.a.paused&&!Q.a.ended),we=()=>{Be()&&!le&&Ne()};function fe(r){let A=P[r];if(!A)return;y(),ia(),e.empieza(A);let D=Q===de?oe:de,be=Q,x=Be();clearTimeout(
D.t),le=F=!1,be&&(clearTimeout(be.t),X(be.g,0,x?po:.04),be.t=setTimeout(()=>{be.a.pause(),be.m=null,ve()},x?po*1e3+80:60)),Q=D,_=r,D.m=A,D.espera=!0,Ee();let I=l(A);D.src!==I||D.a.error?(D.src=I,D.a.src=I):D.a.currentTime>
.2&&(D.a.currentTime=0),D.a.loop=Re(),X(D.g,1,x?.5:.05);let me=D.a.play();me&&me.catch(()=>{D===Q&&Z()}),d(),be||setTimeout(ve,1500)}let Re=()=>!!f.repite&&!e.hablaLuego()&&!(Q&&Q.m&&Q.m.e);function ee(){Q&&(Q.a.loop=Re()),
Z()}function ve(){if(!G||!Q)return;let r=Q===de?oe:de,A=P[_+1];if(!A||!r.a.paused)return;let D=l(A);r.src!==D&&(r.src=D,r.a.src=D)}function Ne(){if(Be()&&!le){let r=Q;clearTimeout(r.t),X(r.g,0,.12),r.t=setTimeout(()=>r.a.
pause(),140);return}if(Q&&Q.m&&Q.m===P[_]&&!Q.a.ended&&!Q.a.error){y(),e.empieza(Q.m),clearTimeout(Q.t),le=!1,X(Q.g,1,.15);let r=Q.a.play();r&&r.catch(()=>{}),Z();return}fe(Math.max(_,0))}function sa(){if(!Be()||le)return;
let r=Q;le=!0,clearTimeout(r.t),X(r.g,0,Li),r.t=setTimeout(()=>{r.a.pause(),r.m=null,le=!1,P[_+1]&&_++,Ee(),d(),e.sinMusica()},Li*1e3+60),Z()}function H(){if(Qe()){fe(_+1);return}Q.m=null,P[_+1]?_++:F=!0,Ee(),d(),e.sinMusica()}
function ue(r){let A=r.m;if(r.m=null,r.src="",Ae="«"+A.t+"» no se pudo tocar.",Ie=Date.now()+6e3,A.id&&pa(),A.e){e.noSono(A);let D=e.hablaLuego()||A.e===2||e.hablando();if(P[_+1]&&_++,Ee(),d(),D||f.sola===!1||!P[_]){e.
sinMusica();return}setTimeout(()=>{Be()||fe(_)},900);return}if(d(),e.hablaLuego()){e.sinMusica();return}f.sola!==!1&&setTimeout(()=>{if(Be())return;let D=v.e==="cerrada"?P.findIndex((be,x)=>x>_&&!be.id):_+1;D>0&&P[D]&&fe(
D)},900)}let Ae="",Ie=0;function te(){if(ia(),la(),Be()){clearTimeout(Q.t),le=!1,X(Q.g,0,.2);let r=Q;r.t=setTimeout(()=>r.a.pause(),230)}M&&(M=0,R.a.pause(),Fe())}let Me=!1,$=!1;function Y(r){if($=r,!G)return;let A=Math.
min(r&&f.baja!==!1?.18:1,M?.3:1,Me?.3:1);A!==h&&(q.gain.setTargetAtTime(A,G.currentTime,A<h?Me?.03:.09:.5),h=A);let D=se(f.volSep,80)*(r&&f.baja!==!1?.5:1);D!==He&&(T.gain.setTargetAtTime(D,G.currentTime,.1),He=D)}let He=-1,
W=r=>{Me!==r&&(Me=r,Y($))};function Te(){if(!Be()||le)return;let r=Q;le=!0,clearTimeout(r.t),X(r.g,0,1.3),r.t=setTimeout(()=>{r.a.pause(),le=!1,Z(),e.sinMusica()},1360),Z()}function ge(){if(!Be()||le)return!1;let r=Q,A=r.
a,D=performance.now(),be=1500;le=!0,clearTimeout(r.t);let x=wa=>{A.preservesPitch=A.webkitPreservesPitch=A.mozPreservesPitch=wa};x(!1);let I=G.currentTime,me=r.g.gain;me.cancelScheduledValues(I),me.setValueAtTime(me.value,
I),me.setValueAtTime(1,I+be/1e3-.35),me.linearRampToValueAtTime(0,I+be/1e3);let Ke=setInterval(()=>{let wa=(performance.now()-D)/be;if(wa<1&&Q===r&&le){try{A.playbackRate=Math.max(.07,Math.pow(1-wa,1.25))}catch{}return}clearInterval(
Ke);try{A.playbackRate=1}catch{}x(!0),!(wa<1)&&(A.pause(),r.m=null,le=!1,P[_+1]&&_++,Ee(),d(),e.sinMusica())},16);return Z(),!0}function Ge(){let r=P[_];return Be()&&!le?r:!r||F||r.id&&v.e==="cerrada"?null:(Ne(),r)}let Ye=()=>{
P[_+1]&&fe(_+1)},da=0;function ca(r,A){y(),la();let D=F||Be()&&!le?_+1:Math.max(_,0),be=Object.assign({},r,{e:A});P.splice(D,0,be),fe(D),clearTimeout(da),da=setTimeout(()=>{if(Q&&Q.m===be&&Q.a.currentTime<.3){let x=Q;x.a.
pause(),ue(x)}},7e3)}let la=()=>{for(let r=P.length-1;r>=0;r--)P[r].e&&aa(r)};function Ee(){let r=P[_],A=P.filter(D=>D.e&&!(Q&&Q.m===D));A.length&&(A.forEach(D=>P.splice(P.indexOf(D),1)),_=P.includes(r)?P.indexOf(r):Math.
min(_,P.length-1),P.length||(F=!1))}let i=r=>r.forEach(A=>{A&&A.id&&oa(A)}),V=()=>P.filter(r=>r.id&&!r.e).slice(0,80).map(({id:r,t:A,a:D,s:be,art:x})=>({id:r,t:A,a:D,s:be,art:x})),O=()=>{f.fila=V(),k()};function K(r){for(let A=P.
length-1;A>=0;A--)aa(A);r.forEach(A=>P.push(Object.assign({},A))),_=P.length?0:-1,F=!1,O(),ve(),d()}function je(r){P.push(r),_<0?_=0:F&&!Be()&&(_=P.length-1,F=!1),O(),ve(),d()}function ke(r){for(let A of r){if(A.type&&!/^(audio|video)\//.
test(A.type))continue;let D={f:A,t:u(A.name.replace(/\.[^.]+$/,""))||A.name,a:"De este equipo",s:0},be=new Audio;be.preload="metadata",be.onloadedmetadata=()=>{isFinite(be.duration)&&(D.s=be.duration,d()),be.removeAttribute(
"src")},be.src=l(D),je(D)}}function aa(r){let A=P[r];if(A){if(Q&&Q.m===A){let D=Q;clearTimeout(D.t),le=!1,X(D.g,0,.3),D.m=null,D.t=setTimeout(()=>{D.a.pause(),Be()||e.sinMusica()},320)}P.splice(r,1),A.u&&setTimeout(()=>URL.
revokeObjectURL(A.u),800),(r<_||_>=P.length)&&(_=P.length?Math.max(_-1,0):-1),O(),d()}}function ga(r,A){if(A<0||A>=P.length||A===r)return;let D=P[_],[be]=P.splice(r,1);P.splice(A,0,be),_=P.indexOf(D),O(),ve(),B()}let ua=r=>ga(
r,r<_?_:_+1),L=r=>r.e===1?"Tu entrada":r.e?"Tu despedida":r.a,n=!1;function C(r,A,D){if(r.button)return;r.preventDefault();let be=r.currentTarget,x=[...a("lista").children],I=x.length>1?Math.abs(x[1].offsetTop-x[0].offsetTop):
A.offsetHeight,me=r.clientY,Ke=D;n=!0;try{be.setPointerCapture(r.pointerId)}catch{}A.classList.add("cb-lleva");let wa=$a=>{let Da=$a.clientY-me;A.style.transform=`translateY(${Da}px)`,Ke=Math.max(0,Math.min(x.length-1,D+
Math.round(Da/I))),x.forEach((Ya,at)=>{Ya!==A&&(Ya.style.transform=at>D&&at<=Ke?`translateY(${-I}px)`:at<D&&at>=Ke?`translateY(${I}px)`:"")})},ka=()=>{be.removeEventListener("pointermove",wa),n=!1,Ke!==D?ga(D,Ke):B()};be.
addEventListener("pointermove",wa),be.addEventListener("pointerup",ka,{once:!0}),be.addEventListener("pointercancel",ka,{once:!0})}function B(){if(n)return;let r=a("lista");r.textContent="",P.forEach((D,be)=>{let x=b("li",
be===_?"on":be<_?"ya":""),I=b("button","cb-mango"),me=b("button","cb-cancion"),Ke=b("button","cb-x"),wa=b("span"),ka=be===_?"Ahora":be===_+1?"Sigue":"";I.innerHTML=o.mango,I.setAttribute("aria-label","Mover «"+D.t+"»: a\
rrastra, o usa las flechas"),I.onpointerdown=Da=>C(Da,x,be),I.onkeydown=Da=>{let Ya=Da.key==="ArrowUp"?-1:Da.key==="ArrowDown"?1:0;if(!Ya)return;Da.preventDefault(),ga(be,be+Ya);let at=r.children[Math.max(0,Math.min(P.length-
1,be+Ya))];at&&at.firstChild.focus()};let $a=b("small","",[L(D),D.s?Rt(D.s):""].filter(Boolean).join(" · "));if(ka&&$a.prepend(b("em","",ka)),wa.append(b("b","",D.t),$a),me.append(wa),me.setAttribute("aria-label","Tocar\
 ya «"+D.t+"»"),me.onclick=()=>fe(be),Ke.innerHTML=o.quitar,Ke.setAttribute("aria-label","Quitar «"+D.t+"» de la fila"),Ke.onclick=()=>{D.e===2&&e.sigue(),aa(be)},x.append(I,me),!ka&&P.length>2){let Da=b("button","cb\
-luego-b","Que siga");Da.setAttribute("aria-label","Que «"+D.t+"» sea la que sigue"),Da.onclick=()=>ua(be),x.append(Da)}x.append(Ke),r.appendChild(x)});let A=P.reduce((D,be)=>D+(be.s||0),0);a("m-cabeza").hidden=!P.length,
U(a("m-total"),xi(P.length)+(A?" · "+zi(A):""))}function ne(){let r=P.filter(D=>D.f&&!D.id),A=a("m-guarda");A.hidden=!r.length||e.alAire(),!A.hidden&&(U(A.firstChild,r.length===1?"«"+r[0].t+"» es solo de este equipo: s\
e va al cerrar la Cabina.":r.length+" canciones son solo de este equipo: se van al cerrar la Cabina."),A.lastChild.onclick=()=>e.almacen().guardar(r.map(D=>D.f),D=>{r.forEach(be=>{let x=D.get(be.f);x&&Object.assign(be,{id:x.
id,t:x.t,a:x.a})}),O(),d()}))}function Z(){ne();let r=P[_],A=Be(),D=P[_+1];if(a("mini").hidden=!r||!(A||e.alAire()),a("plato").hidden=!r,a("m-vacia").hidden=!!r,!r)return;U(a("m-que"),r.t),U(a("m-quien"),Date.now()<Ie?Ae:
A&&Q.espera?"Cargando…":le?"Bajando…":L(r)||"De la radio");let be=a("m-foto"),x=r.art||"/static/img/generic_song.jpg";be.dataset.de!==x&&(be.dataset.de=x,be.src=x);let I=a("m-play"),me=A&&!le;I.dataset.va!==String(me)&&
(I.dataset.va=String(me),I.firstChild.innerHTML=me?o.pausa:o.play,U(I.lastChild,me?"Pausa":"Tocar")),a("m-sigue").disabled=!P[_+1],a("m-parar").disabled=!me,a("m-repite").setAttribute("aria-pressed",String(!!f.repite));let Ke=e.
despide()?"Al terminar se cierra tu programa":e.hablaLuego()?"Al terminar se abre tu micrófono":f.repite&&!r.e?"Se repite hasta que la pares":D?f.sola===!1||ta()?"Al terminar se detiene. Después: "+D.t:"Sigue: "+D.t:"N\
o hay otra después";U(a("m-luego"),Ke);let wa=a("mini-play");wa.dataset.va!==String(me)&&(wa.dataset.va=String(me),wa.innerHTML=me?o.pausa:o.play,wa.setAttribute("aria-label",me?"Pausar la música":"Tocar la música")),
a("mini-otra").disabled=!D,U(a("mini-que"),r.t),ce=Ke,qe()}let d=()=>{B(),Z()},S=!1,ce="",pe=()=>Be()&&isFinite(Q.a.duration)?Math.max(0,Q.a.duration-Q.a.currentTime):0;function qe(){let r=P[_];if(r){let A=Q&&Q.m===r?Q.a:
null,D=A&&isFinite(A.duration)&&A.duration?A.duration:r.s||0,be=A?A.currentTime:0,x=a("m-avance");S||(x.value=D?Math.round(be/D*1e3):0,U(a("m-va"),Rt(be)),U(a("m-falta"),"-"+Rt(D-be))),x.disabled=!A,U(a("mini-luego"),(Be()?
"Quedan "+Rt(D-be):"En pausa")+" · "+ce),a("m-falta").dataset.tono=Be()&&!f.repite&&D-be<20?"ojo":""}if(M){let A=a("pads").querySelector("[aria-pressed=true]"),D=R.a;A&&D.duration&&(A.querySelector("i").style.transform=
`scaleX(${D.currentTime/D.duration})`,U(A.querySelector("small"),"Quedan "+Math.ceil(D.duration-D.currentTime)+" s"))}}setInterval(qe,250);let Pe=new Map,We=()=>(f.sep||[]).slice(0,fn);function Fe(){let r=a("pads"),A=We();
r.textContent="",A.forEach((D,be)=>{let x=b("button","cb-pad");x.dataset.k=D.k||"",x.setAttribute("aria-pressed",String(M===D.id)),x.append(b("i"),b("b","",D.t),b("small","",[D.a,D.s?Math.round(D.s)+" s":""].filter(Boolean).
join(" · "))),be<9&&!m&&x.append(b("kbd","",String(be+1))),x.onclick=()=>ze(D),r.appendChild(x)}),a("s-volumen").hidden=!A.length,U(a("s-nota"),A.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararl\
o.":v.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":v.e==="lista"?"Elige los que quieras tener a mano.":v.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez\
.":"Trayendo los separadores de la radio…")}function ze(r){if(y(),clearTimeout(R.t),M===r.id){M=0,X(R.g,0,.25),R.t=setTimeout(()=>R.a.pause(),270),Fe();return}e.anota("separador",{t:r.t}),M=r.id,R.g.gain.cancelScheduledValues(
0),R.g.gain.value=1,R.src=Pe.get(r.id)||l(r),R.a.src=R.src;let A=R.a.play();A&&A.catch(()=>{}),Fe(),setTimeout(s,400)}let De=!1,Le=new Set;async function oa(r){if(!(Pe.has(r.id)||Le.has(r.id))){Le.add(r.id);try{let A=await fetch(
p+"file/"+r.id+"/play");A.ok&&Pe.set(r.id,URL.createObjectURL(await A.blob()))}catch{}Le.delete(r.id)}}async function s(){if(!(De||v.e!=="lista")){De=!0;for(let r of We())await oa(r);De=!1}}let v={e:"nada",todas:[],grupos:[],
p:null},N=async r=>{let A=await fetch(p+r,{headers:{Accept:"application/json"}});if(A.status===401||A.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!A.ok)throw new Error(String(A.status));return A.
json()},ae=r=>{let A=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(r||"");if(!A)return{t:u(r)||"Separador",a:"",k:""};let D=mo(A[2]);return{t:Di(A[3]),a:Di(A[1]),k:/fuego/.test(D)?"fuego":/adorac/.test(D)?"adoracion":/alabanza/.
test(D)?"alabanza":""}};function he(){return v.e==="cargando"||v.e==="lista"?v.p:(v.e="cargando",Ce(),v.p=Promise.all([N("files"),N("playlists").catch(()=>[])]).then(([r,A])=>{let D=new Set(A.filter(I=>I.is_enabled&&I.description!==
Ot).map(I=>I.id)),be=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});v.todas=(Array.isArray(r)?r:r.rows||[]).map(I=>{let me=[...new Set((I.playlists||[]).filter(Ya=>!D.size||D.has(Ya.id)).map(Ya=>Ps(Ya.name)).concat(
/^10_programas\//i.test(I.path||"")?["Mis grabaciones"]:[]))],Ke=/^10_programas\//i.test(I.path||""),wa=Ke&&(fo(I.title)||I.title),ka=me.includes("Separadores")?ae(I.title):null,$a=wa||(ka?ka.t:u(I.title))||String(I.path||
"").split("/").pop().replace(/\.[^.]+$/,""),Da=wa?fo(I.title)?"En vivo":I.artist||"Tuyo":ka?ka.a:u(I.artist)||"";return{id:I.id,t:$a,a:Da,s:I.length||0,art:I.art?String(I.art).replace(/^https?:\/\/[^/]+/,""):"",g:me,k:ka?
ka.k:"",n:ka?I.artist||"":$a,q:mo([$a,Da,I.title,I.artist,I.album].concat(me).join(" "))}}).sort((I,me)=>be.compare(I.n,me.n));let x=new Map;v.todas.forEach(I=>I.g.forEach(me=>x.set(me,(x.get(me)||0)+1))),v.grupos=bo.map(
I=>I[1]).filter(I=>x.has(I)).concat([...x.keys()].filter(I=>!bo.some(me=>me[1]===I))).map(I=>[I,x.get(I)]),v.e="lista",f.sep||(f.sep=v.todas.filter(I=>I.g.includes("Separadores")).slice(0,8).map(ja),k())}).catch(r=>{v.e=
r.cerrada?"cerrada":"error"}).then(()=>{Ce(),Fe()}))}let Ue=r=>je({id:r.id,t:r.t,a:r.a,s:r.s}),re=r=>We().some(A=>A.id===r),Oe=()=>We().length<fn,Ve=r=>{f.sep=We().filter(A=>A.id!==r),k(),Fe()};function ma(r){return!f.sep&&
v.e!=="error"&&v.e!=="cerrada"?(Promise.resolve(he()).then(()=>{f.sep=f.sep||[],ma(r)}),!0):re(r.id)?!0:Oe()?(f.sep=We().concat([ja(r)]),k(),Fe(),s(),!0):!1}let ea=()=>{v.e==="lista"&&(v.e="nada",he())};function ra(r,A){
[...P,...We()].forEach(D=>{D.id===r&&(D.t=A)}),O(),d(),Fe(),ea(),e.renombrada(r,A)}function $e(r){let A=[].concat(r);f.sep=We().filter(D=>!A.includes(D.id)),k(),Fe();for(let D=P.length-1;D>=0;D--)A.includes(P[D].id)&&aa(
D);ea(),e.olvidadas(A)}function pa(){N("playlists").catch(r=>{if(!r.cerrada)return;let A=v.e==="cerrada";v.e="cerrada",Fe(),e.alAire()?A||e.cerrada():et("fila")})}let Ca=()=>{(v.e==="cerrada"||v.e==="error")&&(v.e="nada",
he())};document.addEventListener("visibilitychange",()=>{!document.hidden&&v.e==="cerrada"&&Ca()});let ja=({id:r,t:A,a:D,s:be,k:x})=>({id:r,t:A,a:D,s:be,k:x}),Xa=()=>{try{return document.activeElement.matches("button:foc\
us-visible, a:focus-visible")}catch{return!1}},za="fila",Va="",Ea="",La=80,ba=null,_a=null;function rt(r,A,D){_a={titulo:r,id:A,fn:D},et("una")}function et(r){za=r,Va=r==="fila"?"":"Separadores",Ea="",La=80,a("busca").value=
"",a("bib").hidden&&(ba=Xa()?document.activeElement:null,e.atras.abrir(Fa)),a("bib-alm").hidden=r==="sep",U(a("bib-t"),r==="sep"?"Elige tus separadores":r==="una"?_a.titulo:"Canciones de la radio"),a("bib-borra").hidden=
r==="una",U(a("bib-listo"),r==="una"?"Dejarla como está":"Listo"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0,Ca(),he(),Ce(),a(m?"bib-x":"busca").focus({preventScroll:!0})}function Fa(){a("bib").hidden||(ia(),
a("bib").hidden=!0,e.tapar(!1),e.atras.cerrar(Fa),ba?ba.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur())}let c=r=>za==="una"?r.id===_a.id:za==="sep"?We().some(A=>A.id===r.id):P.some(A=>A.id===
r.id);function j(r,A){let D=c(A);r.classList.toggle("on",D);let be=r.querySelector(".cb-signo");be.innerHTML=D?o.bien:o.mas,r.querySelector(".cb-cancion").setAttribute("aria-label",(za==="una"?D?"Dejar ":"Elegir ":za==="\
sep"?D?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+A.t+"»")}function J(r){let A=b("li"),D=b("button","cb-redondo cb-oir"),be=b("button","cb-cancion"),x=b("span");return A.dataset.id=r.id,D.innerHTML=Ze(r.id)?o.pausa:o.
play,D.setAttribute("aria-label","Oír antes «"+r.t+"», solo tú"),D.onclick=()=>Je(r),x.append(b("b","",r.t),b("small","",[r.a,Rt(r.s)].filter(Boolean).join(" · "))),be.append(x,b("i","cb-signo")),be.onclick=()=>{if(za===
"una"){let I=_a.fn;Fa(),I({id:r.id,t:r.t,a:r.a,s:r.s,art:r.art});return}if(za==="fila")je({id:r.id,t:r.t,a:r.a,s:r.s,art:r.art});else if(c(r))f.sep=We().filter(I=>I.id!==r.id),k(),Fe();else if(We().length>=fn){U(a("bib-c\
uenta"),`Caben ${fn}: quita uno para poner otro.`);return}else f.sep=We().concat([ja(r)]),k(),Fe(),s();j(A,r),ie()},A.append(D,be),j(A,r),A}function ie(){let r=P.length,A=P.reduce((D,be)=>D+(be.s||0),0);U(a("bib-cuenta"),
v.e!=="lista"?"":za==="una"?"Toca la que quieras. Con ▶ la oyes antes, solo tú.":za==="sep"?We().length+" de "+fn+" a mano":r?"En tu fila: "+xi(r)+" · "+zi(A):"Toca una canción para agregarla")}function Ce(){if(a("b\
ib").hidden)return;let r=a("canciones"),A=a("bib-dice"),D=a("grupos"),be=v.e==="lista";if(r.textContent="",A.textContent="",D.textContent="",a("busca").disabled=!be,ie(),!be){let me=b("p","",v.e==="cerrada"?"Para usar la\
s canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":v.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Tr\
ayendo las canciones de la radio…");if(A.appendChild(me),v.e==="cerrada"){let Ke=b("a","cb-fuerte","Entrar al panel");Ke.href="/login",Ke.target="_blank",Ke.rel="noopener",A.appendChild(Ke)}if(v.e!=="cargando"){let Ke=b(
"button","cb-suave",v.e==="cerrada"?"Ya entré":"Intentar otra vez");Ke.onclick=()=>{Ca()},A.appendChild(Ke)}return}za==="una"&&Va==="Separadores"&&!v.grupos.some(me=>me[0]===Va)&&(Va=""),[["",v.todas.length]].concat(v.grupos).
forEach(([me,Ke])=>{let wa=b("button","",(me||"Todas")+" "+Ke);wa.setAttribute("aria-pressed",String(me===Va)),wa.onclick=()=>{Va=me,La=80,Ce(),r.scrollTop=0},D.appendChild(wa)});let x=mo(Ea).split(/\s+/).filter(Boolean),
I=v.todas.filter(me=>(!Va||me.g.includes(Va))&&x.every(Ke=>me.q.includes(Ke)));I.length||A.appendChild(b("p","",Ea?`No encuentro «${Ea}»${Va?" en "+Va:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),I.slice(
0,La).forEach(me=>r.appendChild(J(me))),r.dataset.hay=String(I.length>La)}a("canciones").addEventListener("scroll",r=>{let A=r.currentTarget;if(A.dataset.hay==="true"&&A.scrollTop+A.clientHeight>A.scrollHeight-500){let D=A.
scrollTop;La+=80,Ce(),A.scrollTop=D}},{passive:!0});function xe(){a("canciones").querySelectorAll("li").forEach(r=>{let A=Ze(r.dataset.id);r.firstChild.innerHTML=A?o.pausa:o.play,r.firstChild.classList.toggle("on",A)})}let Ze=r=>e.
oir().es("c"+r)&&e.oir().suena();function Je(r){let A=e.oir();if(Ze(r.id)){A.parar();return}A.tocar({k:"c"+r.id,t:r.t,a:r.a,foto:r.art,u:l(r),s:r.s}),U(a("bib-cuenta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, sil\
encia antes tu micrófono.":"Oyes «"+r.t+"». Esto no sale al aire.")}function ia(){let r=e.oir(),A=r.va();A&&A.k[0]==="c"&&r.parar()}function ya(){if(a("bib").hidden)return;let r=e.oir().va();xe(),(!r||r.k[0]!=="c")&&ie()}
a("m-vol").value=f.volMus==null?60:f.volMus,a("s-vol").value=f.volSep==null?80:f.volSep,a("m-baja").checked=f.baja!==!1,a("m-sola").checked=f.sola!==!1,a("m-play").onclick=Ne,a("m-sigue").onclick=()=>fe(_+1),a("m-parar").
onclick=sa,a("m-repite").onclick=()=>{f.repite=!f.repite,k(),ee()},a("mini-play").onclick=Ne,a("mini-otra").onclick=()=>fe(_+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=r=>{f.volMus=Number(r.target.value),
k(),G&&E.gain.setTargetAtTime(f.volMus/100,G.currentTime,.03)},a("s-vol").oninput=r=>{f.volSep=Number(r.target.value),k()},a("m-baja").onchange=r=>{f.baja=r.target.checked,k()},a("m-sola").onchange=r=>{f.sola=r.target.checked,
k(),Z()},a("m-avance").oninput=r=>{let A=Q&&Q.a;if(!A||!isFinite(A.duration))return;S=!0;let D=Number(r.target.value)/1e3*A.duration;U(a("m-va"),Rt(D)),U(a("m-falta"),"-"+Rt(A.duration-D))},a("m-avance").onchange=r=>{let A=Q&&
Q.a;S=!1,A&&isFinite(A.duration)&&(A.currentTime=Math.min(Number(r.target.value)/1e3*A.duration,A.duration-1))},a("m-vaciar").onclick=()=>{let r=Be()?Q.m:null;for(let A=P.length-1;A>=0;A--)P[A]!==r&&aa(A);r||(_=-1,d())},
a("m-radio").onclick=()=>et("fila"),a("s-elige").onclick=()=>et("sep"),a("archivos").onchange=r=>{ke(r.target.files),r.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=Fa,a("bib-sube").onclick=()=>{Fa(),e.almacen().
subir()},a("bib-borra").onclick=()=>{Fa(),e.almacen().ver(!0)},a("bib").addEventListener("click",r=>{r.target.id==="cb-bib"&&Fa()});let qa=0;a("busca").oninput=r=>{clearTimeout(qa);let A=r.target.value.trim();qa=setTimeout(
()=>{Ea=A,La=80,Ce(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=r=>{r.key==="Enter"&&r.target.blur()},a("m-foto").onerror=r=>{let A=r.target;A.src.indexOf("generic_song")<0&&(A.src="/static/img/generic_song.j\
pg")};function na(r){if(!a("bib").hidden)return r.key==="Escape"?(Fa(),!0):!1;if(r.repeat&&/^[ 1-9]$/.test(r.key))return r.key===" "&&Xa()?!1:(r.preventDefault(),!0);if(r.key===" "&&P.length&&!Xa())return r.preventDefault(),
document.activeElement&&document.activeElement.blur(),Ne(),!0;let A=/^[1-9]$/.test(r.key)?We()[Number(r.key)-1]:null;return A?(ze(A),!0):!1}return d(),Fe(),setTimeout(he,700),{conectar:ye,nivelar:Y,agachar:W,hacerSitio:Te,
frenar:ge,seguirla:Ge,otra:Ye,alternar:Ne,pausar:we,oido:ya,callar:te,alDia:ee,queda:pe,precargar:s,tecla:na,cerrar:Fa,abierta:()=>!a("bib").hidden,meter:Ue,cortina:ca,sinCortinas:la,traer:i,elegir:rt,ponerFila:K,fila:V,
solas:()=>P.filter(r=>!r.id).length,ponerSep:ma,quitarSep:Ve,tieneSep:re,hayHueco:Oe,refrescar:ea,renombrar:ra,olvidar:$e,cancion:()=>Be()&&!le?Q.m:null,separador:()=>M,_:()=>({lista:P.map(r=>r.t),e:P.map(r=>r.e||0),i:_,
suena:Be(),bib:v.e,todas:v.todas.length,va:Q?Q.a.currentTime:0,nivel:h,guardados:Pe.size,plato:Q===de?"A":Q===oe?"B":""})}}var Vi="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",pn=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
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
y=window.AF_SONIDOS||Vi,u=null,m,p,l,b,U,G=!1,E="",q=!1,T=[],de=null,oe=0,R=new Map,Q=new Map,le=new Set,F=new Map,h=new Set,M=()=>o.favs||Bi,P=new Map(zn.map(L=>[L.id,L])),_=L=>P.get(L)||T.find(n=>n.id===L),se=(L,n,C)=>{
let B=u.currentTime,ne=L.gain,Z=ne.value;ne.cancelScheduledValues(B),ne.setValueAtTime(Z,B),ne.linearRampToValueAtTime(n,B+C)},X=L=>Math.pow(L/80,1.5),ye=()=>X(o.volSon==null?80:o.volSon),Qe=()=>.55*X(o.volFon==null?80:o.
volFon);function ta(L,n){u=L.ctx,m=L.G,U=n,p=m(ye()),l=m(Qe()),b=m(1),p.connect(U),l.connect(b),b.connect(U);let C=m(1);return p.connect(C),b.connect(C),C}let Be=L=>new Promise((n,C)=>{let B=u.decodeAudioData(L,n,C);B&&B.
then&&B.then(n,C)});async function we(L){if(L.mio)return L.blob.arrayBuffer();let n=y+(L.archivo||L.id)+".mp3",C=null;try{C=await caches.open("af-sonidos");let ne=await C.match(n);if(ne)return ne.arrayBuffer()}catch{}let B=await fetch(
n,{credentials:"omit"});if(!B.ok)throw new Error(String(B.status));return C&&C.put(n,B.clone()).catch(()=>{}),B.arrayBuffer()}function fe(L){if(R.has(L)){let B=R.get(L);return R.delete(L),R.set(L,B),Promise.resolve(B)}if(Q.
has(L))return Q.get(L);let n=_(L),C=we(n).then(Be).then(B=>{Q.delete(L),h.delete(L),R.set(L,B);let ne=k?26:70;if(n.fondo)for(let Z of R.keys())Z!==L&&_(Z)&&_(Z).fondo&&!F.has(Z)&&R.delete(Z);for(let Z of R.keys()){if(R.size<=
ne)break;!F.has(Z)&&!M().includes(Z)&&R.delete(Z)}return B},B=>{throw Q.delete(L),B});return Q.set(L,C),C}let Re=0;function ee(){if(!u||Re)return;let L=M().concat(W().map(n=>n.id),k?[]:zn.map(n=>n.id)).find(n=>{let C=_(n);
return C&&!C.fondo&&!R.has(n)&&!h.has(n)});L&&(Re=1,fe(L).catch(()=>{h.add(L)}).then(()=>{Re=0,setTimeout(ee,30)}))}async function ve(L){let n=_(L);if(n){if(f(),F.has(L)){n.remate&&!F.get(L).cae?ue(L):H(L);return}if(le.delete(
L)){Ee(L);return}if(n.frena&&e.frenar&&!G&&e.frenar()){i(L,1.5);return}if(!R.has(L)){le.add(L),h.delete(L),Ee(L);let C=Date.now();try{await fe(L)}catch{let ne=le.delete(L);h.add(L),Ee(L),ne&&la("«"+n.n+"» no se pudo baj\
ar. Revisa tu internet y tócalo otra vez.","mal");return}if(!le.delete(L))return;if(Date.now()-C>(n.fondo?9e3:2500)){Ee(L),la("«"+n.n+"» ya está listo. Tócalo otra vez.");return}}Ne(n,R.get(L)),n.remate&&fe(n.remate).
catch(()=>{})}}function Ne(L,n){!G&&!L.fondo&&e.anota("sonido",{t:L.n,g:L.mio?"Los míos":(pn.find(Z=>Z[0]===L.g)||[])[1]});let C=u.createBufferSource(),B=m(L.fondo?0:L.gana||1),ne={n:C,g:B,s:L,t:0};if(C.buffer=n,C.connect(
B),B.connect(L.fondo?l:p),L.vuelta||L.fondo){let[Z,d]=L.vuelta||[0,n.duration];C.loop=!0,C.loopStart=Z,C.loopEnd=d}if(L.fondo){for(let[Z,d]of F)d.s.fondo&&H(Z,1.4);G||(e.calla(),o.ultFon=L.id,w()),se(B,L.gana||1,.9),C.start(
0,L.vuelta?L.vuelta[0]:0)}else C.start(),C.loop||(ne.t=setTimeout(()=>sa(L.id,ne),n.duration*1e3),ne.cola=setTimeout(()=>{ne.cae=!0,Ie()},Math.max(150,(n.duration-Math.min(1.2,n.duration*.3))*1e3)));F.set(L.id,ne),ne.desde=
Date.now(),ne.dura=C.loop?0:n.duration,Ie(),Ee(L.id),e.pintar()}let sa=(L,n)=>{if(F.get(L)===n){F.delete(L);try{n.g.disconnect()}catch{}Ie(),Ee(L),e.pintar()}};function H(L,n){let C=F.get(L);if(!C)return;clearTimeout(C.t),
clearTimeout(C.cola);let B=n||(C.s.fondo?1.6:.16);se(C.g,0,B),F.delete(L),setTimeout(()=>{try{C.n.stop(),C.g.disconnect()}catch{}},B*1e3+60),Ie(),Ee(L),e.pintar()}function ue(L){let n=_(L).remate;H(L,.12),fe(n).then(C=>Ne(
Object.assign({},_(n),{id:L}),C)).catch(()=>{})}let Ae=L=>{le.clear();for(let n of[...F.keys()])H(n,L);Ge()},Ie=()=>e.agachar(!G&&[...F.values()].some(L=>!L.s.fondo&&!L.cae));function te(L){if(!u)return;let n=(L?.42:1)*([
...F.values()].some(C=>!C.s.fondo&&!C.cae)?.5:1);n!==de&&(b.gain.setTargetAtTime(n,u.currentTime,de==null||n<de?.12:.6),de=n)}let Me=()=>{for(let L of F.values())if(L.s.fondo)return L.s;return null},$=()=>_(o.ultFon)&&_(
o.ultFon).fondo?o.ultFon:"fondo-oracion";async function Y(){if(!Me()){let L=$(),n=await fe(L);Me()||Ne(_(L),n)}return Me()}let He=L=>{let n=Me();n&&H(n.id,L||1.6)};function W(){return E==="favoritos"?M().map(_).filter(Boolean):
E==="mios"?T:zn.filter(L=>L.g===E)}let Te=L=>L.mio?"mio":(pn.find(n=>n[0]===L.g)||[])[2],ge=L=>le.has(L.id)?"Cargando…":h.has(L.id)?"No se pudo bajar":F.has(L.id)&&L.remate&&!F.get(L.id).cae?"Toca: platillo":F.has(L.id)&&
L.fondo?"Sonando":L.d||"";function Ge(){let L=a("sonidos"),n=W(),C=M();L.textContent="",L.dataset.elige=String(q),n.forEach((ne,Z)=>{let d=document.createElement("button"),S=(pe,qe)=>{let Pe=document.createElement(pe);return qe&&
(Pe.textContent=qe),d.append(Pe),Pe};d.type="button",d.className="cb-pad",d.dataset.sonido=ne.id,d.dataset.k=Te(ne),ne.fondo&&(d.dataset.fondo=""),S("i"),S("b",ne.n),S("small");let ce=S("em");if(ce.innerHTML=yo,ce.hidden=
!C.includes(ne.id)||E==="favoritos",E==="favoritos"&&!k&&Z<9&&!q&&S("kbd","⇧"+(Z+1)),d.onclick=()=>q?O(ne.id):ve(ne.id),L.append(d),q&&ne.mio){let pe=document.createElement("div");pe.className="cb-mio",pe.innerHTML='<i\
nput type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[qe,Pe]=pe.querySelectorAll(
"input");qe.value=ne.n,Pe.checked=!!ne.fondo,qe.onchange=()=>{ne.n=qe.value.trim()||ne.n,je(ne)},Pe.onchange=()=>{H(ne.id),ne.fondo=Pe.checked,je(ne)},pe.lastChild.onclick=()=>ke(ne),L.append(pe)}Ee(ne.id)});let B=E==="m\
ios"&&!T.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":E==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo \
se va.":q?"Toca los que quieras tener a mano. Hasta "+go+".":E==="favoritos"&&!n.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(da),ca(B),a("son-elige").setAttribute("aria-pressed",String(q)),
a("son-elige").lastChild.textContent=q?"Listo":E==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(ne=>ne.setAttribute("aria-pressed",String(ne.dataset.grupo===E)))}let Ye="",
da=0,ca=L=>{Ye=L;let n=a("son-nota");n.dataset.tono="",n.textContent=L,n.hidden=!L},la=(L,n)=>{let C=a("son-nota");C.hidden=!1,C.dataset.tono=n||"",C.textContent=L,clearTimeout(da),da=setTimeout(()=>ca(Ye),6e3)};function Ee(L){
let n=a("sonidos").querySelector('[data-sonido="'+L+'"]'),C=_(L);if(!n||!C)return;let B=F.get(L),ne=n.firstChild;if(n.setAttribute("aria-pressed",String(!!B)),n.toggleAttribute("data-espera",le.has(L)),n.toggleAttribute(
"data-sigue",!!B&&!B.dura),n.querySelector("small").textContent=ge(C),ne.style.transition="none",ne.style.transform="",B&&B.dura){let Z=(Date.now()-B.desde)/1e3;ne.style.transform=`scaleX(${Math.min(1,Z/B.dura)})`,ne.offsetWidth,
ne.style.transition="transform "+Math.max(0,B.dura-Z)+"s linear",ne.style.transform="scaleX(1)"}}let i=(L,n)=>{let C=a("sonidos").querySelector('[data-sonido="'+L+'"]');C&&(C.setAttribute("aria-pressed","true"),setTimeout(
()=>Ee(L),n*1e3))},V=L=>{E=L,o.grupoSon=L,w(),Ge(),ee()};function O(L){let n=M().slice(),C=n.indexOf(L);if(C>=0)n.splice(C,1);else if(n.length>=go){la("Ya tienes "+go+". Quita uno para poner otro.","ojo");return}else n.push(
L);o.favs=n,w();let B=a("sonidos").scrollTop;Ge(),a("sonidos").scrollTop=B}let K=(L,n)=>new Promise((C,B)=>{let ne=indexedDB.open("af-cabina",1);ne.onupgradeneeded=()=>ne.result.createObjectStore("sonidos",{keyPath:"id"}),
ne.onerror=()=>B(ne.error),ne.onsuccess=()=>{let Z=ne.result,d=Z.transaction("sonidos",L),S=n(d.objectStore("sonidos"));d.oncomplete=()=>{Z.close(),C(S&&S.result)},d.onabort=d.onerror=()=>{Z.close(),B(d.error)}}}),je=({id:L,
n,d:C,fondo:B,gana:ne,blob:Z,cuando:d})=>K("readwrite",S=>S.put({id:L,n,d:C,fondo:B,gana:ne,blob:Z,cuando:d,mio:!0})).catch(()=>la("No se pudo guardar en este equipo.","mal"));async function ke(L){H(L.id),T=T.filter(n=>n!==
L),R.delete(L.id),o.favs&&(o.favs=o.favs.filter(n=>n!==L.id),w()),Ge(),await K("readwrite",n=>n.delete(L.id)).catch(()=>{})}function aa(L){let n=L.getChannelData(0),C=L.numberOfChannels>1?L.getChannelData(1):n,B=Math.round(
L.sampleRate*.4),ne=0,Z=0;for(let d=0;d<n.length;d+=B>>1){let S=0,ce=Math.min(n.length,d+B);for(let pe=d;pe<ce;pe++){let qe=n[pe],Pe=C[pe];S+=qe*qe+Pe*Pe;let We=Math.max(Math.abs(qe),Math.abs(Pe));We>Z&&(Z=We)}ne=Math.max(
ne,S/(2*B))}return Math.min(6,.26/(Math.sqrt(ne)+1e-6),1.3/(Z+1e-6))}async function ga(L){f();let n=0,C=null;for(let B of L){if(B.size>Rs){la("«"+B.name+"» pesa demasiado: hasta 30 MB.","mal");continue}la("Preparando «"+
B.name+"»…");try{let ne=await Be(await B.arrayBuffer()),Z="mio-"+Date.now().toString(36)+n,d=(B.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);C={id:Z,n:d.charAt(
0).toUpperCase()+d.slice(1),d:ne.duration<60?Math.max(1,Math.round(ne.duration))+" s":Math.round(ne.duration/60)+" min",fondo:ne.duration>45,gana:aa(ne),blob:B,cuando:Date.now(),mio:!0},await je(C),T.push(C),R.set(Z,ne),
n++}catch{la("«"+B.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}n&&(E="mios",o.grupoSon=E,w(),Ge(),ua(),la(n===1?"«"+C.n+"» quedó en «Míos».":n+" sonidos quedaron en «Míos»."))}K("\
readonly",L=>L.getAll()).then(L=>{T=(L||[]).sort((n,C)=>n.cuando-C.cuando),Ge()}).catch(()=>{});function ua(){let L=a("son-g"),n=L.querySelector("[aria-pressed=true]");n&&L.scrollTo({left:n.offsetLeft-L.offsetLeft-(L.clientWidth-
n.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(L=>{L.onclick=()=>{V(L.dataset.grupo),ua()}}),a("son-elige").onclick=()=>{q=!q,Ge()},a("son-mas").querySelector("input").onchange=
L=>{let n=[...L.target.files];L.target.value="",n.length&&ga(n)},a("e-vol").value=o.volSon==null?80:o.volSon,a("e-vol").oninput=L=>{o.volSon=Number(L.target.value),w(),u&&p.gain.setTargetAtTime(ye(),u.currentTime,.03)},a(
"e-fon").value=o.volFon==null?80:o.volFon,a("e-fon").oninput=L=>{o.volFon=Number(L.target.value),w(),u&&l.gain.setTargetAtTime(Qe(),u.currentTime,.03)},E=["favoritos",...pn.map(L=>L[0])].includes(o.grupoSon)?o.grupoSon:"\
favoritos",Ge(),{conectar:ta,preparar:ee,tocar:ve,parar:H,pararTodo:Ae,pararFondo:He,nivelar:te,fondo:Me,acompana:Y,alistarFondo:()=>fe($()).catch(()=>{}),suenan:()=>G?0:F.size,largo:()=>[...F.values()].some(L=>!L.dura||
L.dura>2.5),probar:L=>{G=L,Ae(.05)},favorito:L=>{let n=M()[L];n&&ve(n)},_:()=>({vivos:[...F.keys()],hechos:R.size,pide:[...le],fallo:[...h],grupo:E,favs:M(),mios:T.map(L=>({id:L.id,n:L.n,gana:L.gana,fondo:L.fondo})),fondo:(Me()||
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
Math.tanh(e);return a};function Hs(e,a,o,w){let f=E=>{let q=e.createGain();return q.gain.value=E,q},k=f(1),y=f(1),u=[],m=(E,q,T,de)=>{let oe=e.createBiquadFilter();return oe.type=E,oe.frequency.value=q,T!=null&&(oe.Q.value=
T),de!=null&&(oe.gain.value=de),oe},p=(...E)=>{E.reduce((q,T)=>(q.connect(T),T))},l=(E,q)=>{let T=e.createDynamicsCompressor();return T.threshold.value=E,T.knee.value=10,T.ratio.value=q,T.attack.value=.004,T.release.value=
.16,T},b=E=>{let q=e.createWaveShaper();return q.curve=Bs(E),q.oversample="2x",q},U=!1,G=.06;if(a==="locutor")p(k,m("lowshelf",160,null,[3,5,7][o]),m("peaking",390,1,[-2,-3,-4][o]),m("peaking",3300,.9,[2.5,4,5.5][o]),m("\
highshelf",9500,null,[1,2,3][o]),l(-30,4),f([.8,.72,.64][o]),y);else if(a==="templo"){U=!0,G=3.2;let E=e.createDelay(.1),q=e.createConvolver();E.delayTime.value=.022,q.buffer=Us(e,3),p(k,E,m("highpass",220),m("lowpass",5200),
q,f([.45,.85,1.5][o]),y)}else if(a==="eco"){U=!0,G=4;let E=e.createDelay(1),q=f([.3,.42,.55][o]),T=m("lowpass",3200),de=m("highpass",240);E.delayTime.value=.33,p(k,T,de,E,f([.34,.5,.68][o]),y),E.connect(q),q.connect(T)}else if(a===
"telefono")p(k,m("highpass",430),m("highpass",430),m("lowpass",3e3),m("lowpass",3e3),m("peaking",1700,1,5),l(-26,6),f([1.4,2.2,3.4][o]),b([1.2,2,3.2][o]),f([.66,.39,.26][o]),y);else if(a==="antigua"){let E=e.createDelay(
.05),q=e.createOscillator(),T=f(5e-4),de=e.createBufferSource(),oe=f([.1,.17,.28][o]),R=m("highpass",520);E.delayTime.value=.008,q.frequency.value=.9,q.connect(T),T.connect(E.delayTime),q.start(),de.buffer=Vs(e),de.loop=
!0,de.start(),p(k,l(-28,5),f([1.8,2.8,4.4][o]),b([1.6,2.6,4][o]),E,R,m("highpass",520),m("lowpass",2500),m("lowpass",2500),m("peaking",1150,1.1,4),f([.56,.4,.31][o]),y),de.connect(oe),oe.connect(R),u.push(q,de)}else a===
"profunda"&&(w.parameters.get("r").value=[.87,.8,.73][o],p(k,w,m("lowshelf",170,null,3),m("peaking",2600,.8,3),f(.8),y),G=.08);return{e:k,s:y,seco:U,cola:G,quitar:()=>{u.forEach(E=>{try{E.stop()}catch{}});try{y.disconnect(),
a==="profunda"&&w.disconnect()}catch{}}}}function Wi({anota:e,$:a,O:o,recordar:w,motor:f,pintar:k,yo:y,movil:u,mesa:m}){let p=null,l,b,U,G,E,q=!1,T=0,de=!1,oe={id:o.voz==="locutor"?"locutor":"natural",rama:null,grave:null},
R={id:"natural",rama:null,grave:null},Q=()=>q?R:oe,le=$i({$:a,O:o,recordar:w,motor:f,movil:u,pintar:k,agachar:ee=>m().agachar(ee),frenar:()=>m().frenar(),calla:()=>m().hacerSitio(),anota:e}),F=(ee,ve)=>a("p-voz").querySelectorAll(
ee).forEach(ve),h=ee=>{let ve=(o.fuerza||{})[ee];return ve==null?1:ve},M=(ee,ve,Ne)=>{let sa=p.currentTime,H=ee.gain,ue=H.value;H.cancelScheduledValues(sa),H.setValueAtTime(ue,sa),H.linearRampToValueAtTime(ve,sa+Ne)};function P(ee){
p=ee.ctx,l=ee.G,b=l(1),oe.seco=l(1),oe.sale=l(1),U=l(1),G=l(1),E=l(1),R.seco=l(1),R.sale=l(0),b.connect(oe.seco),oe.seco.connect(oe.sale),oe.sale.connect(G),G.connect(E),R.seco.connect(R.sale),R.sale.connect(E),U.connect(
ee.maestro);let ve=le.conectar(ee,U);return p.audioWorklet?Fi(p).then(Ne=>{oe.grave=Ne,oe.id==="profunda"&&se(oe)}).catch(_):_(),oe.id!=="natural"&&se(oe),{entra:b,sale:oe.sale,oreja:E,sonidos:ve}}let _=()=>{de=!0,F("[da\
ta-voz=profunda]",ee=>{ee.hidden=!0}),Q().id==="profunda"&&X("natural")};function se(ee){if(!p)return;let ve=ee.rama;if(ee.rama=null,ve)try{M(ve.e,0,.03),ve.seco||M(ve.s,0,.03),setTimeout(()=>{(!ee.rama||ee.rama.id!=="pr\
ofunda"||ve.id!=="profunda")&&ve.quitar();try{b.disconnect(ve.e)}catch{}},ve.cola*1e3+60)}catch{}if(ee.id!=="natural"&&(ee.id!=="profunda"||ee.grave)){if(ve&&ve.id==="profunda"&&ee.id==="profunda"){ee.rama=ve,ee.grave.parameters.
get("r").value=[.87,.8,.73][h(ee.id)],M(ve.e,1,.03),M(ve.s,1,.03);return}ee.rama=Hs(p,ee.id,h(ee.id),ee.grave),ee.rama.id=ee.id,ee.rama.e.gain.value=0,b.connect(ee.rama.e),ee.rama.s.connect(ee.sale),M(ee.rama.e,1,.03)}M(
ee.seco,!ee.rama||ee.rama.seco?1:0,.03)}function X(ee){let ve=Q();ee===ve.id||ee==="profunda"&&de||(ve.id=ee,q||(o.voz=ee,w()),se(ve),fe(),k())}function ye(ee){if(ee!==q){if(f(),clearTimeout(T),le.probar(ee),q=ee,ee)R.id=
oe.id,b.connect(R.seco),!R.grave&&!de&&Fi(p).then(ve=>{R.grave=ve,q&&R.id==="profunda"&&se(R)}).catch(()=>{}),se(R),M(U,0,.01);else{R.id="natural",se(R);try{b.disconnect(R.seco)}catch{}T=setTimeout(()=>M(U,1,.03),260)}M(
R.sale,ee?1:0,.04),M(G,ee?0:1,.04),fe(),k()}}let Qe=()=>{let ee=R.id;ye(!1),X(ee)};function ta(ee,ve){let Ne=0,sa=0,H="",ue=!1,Ae=0,Ie=0;ee.addEventListener("pointerdown",Me=>{Me.button||(f(),H=Q().id,ue=!1,sa=performance.
now(),Ae=Me.clientX,Ie=Me.clientY,clearTimeout(Ne),Ne=setTimeout(()=>{ue=!0,X(ve)},Me.pointerType==="mouse"?0:80))});let te=Me=>{if(!sa)return;clearTimeout(Ne);let $=performance.now()-sa>450;sa=0,Me.type==="pointercancel"?
ue&&X(H):X($?H:H===ve?"natural":ve)};ee.addEventListener("pointermove",Me=>{sa&&performance.now()-sa<350&&Math.hypot(Me.clientX-Ae,Me.clientY-Ie)>14&&te({type:"pointercancel"})}),ee.addEventListener("pointerup",te),ee.addEventListener(
"pointercancel",te),ee.addEventListener("contextmenu",Me=>Me.preventDefault()),ee.addEventListener("click",Me=>{Me.detail===0&&(f(),X(Q().id===ve?"natural":ve))})}let Be="";function we(ee){if(ee){if(Be)return;Be=Q().id===
"eco"?"natural":Q().id,f(),X("eco")}else Be&&(X(Be),Be="")}function fe(){let ee=y(),ve=Q();F("[data-voz]",Me=>Me.setAttribute("aria-pressed",String(Me.dataset.voz===ve.id))),a("fuerza").hidden=ve.id==="natural",F("[data-\
fuerza]",Me=>Me.setAttribute("aria-pressed",String(Number(Me.dataset.fuerza)===h(ve.id))));let Ne=a("e-prueba"),sa=a("e-sacar"),H=q?ee.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":ee.
graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",ue=ee.graba?"Ponerlo":"Sacar al aire",Ae=ue+": "+Re(R.id);Ne.hidden=!ee.aire,Ne.firstChild.checked=q,Ne.dataset.si=String(q),a("p-efectos").dataset.
prueba=a("p-voz").dataset.prueba=String(q),Ne.querySelector("small").textContent!==H&&(Ne.querySelector("small").textContent=H),sa.hidden=!q||R.id===oe.id,sa.setAttribute("aria-label",Ae),sa.textContent!==ue&&(sa.textContent=
ue);let Ie="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(ee.aire||ee.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),te=a("e-dice");te.textContent!==Ie&&(te.textContent=Ie),a("e\
-probar").hidden=ee.aire||!ee.abierto}F("[data-voz]",ee=>{ee.dataset.voz==="natural"?ee.onclick=()=>X("natural"):ta(ee,ee.dataset.voz)}),F("[data-fuerza]",ee=>{ee.onclick=()=>{o.fuerza=Object.assign({},o.fuerza,{[Q().id]:Number(
ee.dataset.fuerza)}),w(),se(Q()),fe()}}),a("e-prueba").firstChild.onchange=ee=>ye(ee.target.checked),a("e-sacar").onclick=Qe;function Re(ee){return(Gi.find(ve=>ve[0]===ee)||[])[1]}return fe(),{conectar:P,son:le,dejarPrueba:()=>{
q&&ye(!1)},tecla:we,pintar:fe,voz:X,activa:()=>oe.id,nombre:()=>Re(oe.id),quitar:()=>{ye(!1),X("natural")},acabo:()=>{ye(!1),le.pararTodo(.3),oe.id!=="locutor"&&X("natural")},_:()=>({activa:Q().id,enAire:oe.id,prueba:q,nivel:h(
Q().id),son:le._(),grave:!!oe.grave,aire:U?U.gain.value:1})}}var $s=[1875,2344,2812],Eo=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Fs=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Ji=e=>new Promise(a=>setTimeout(a,e)),Yi=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Gs(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),o=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+o:(Eo.test(o)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(o)?"Parlantes":o)+(w?" · "+w:"")}function Zi({$:e,O:a,recordar:o,motor:w,suave:f,hoja:k,cerrarHoja:y,avisar:u,pintar:m,abrirMic:p,yo:l}){let b=null,U=null,G=null,E=null,q=!1,T=!1,de=!1,oe="",R="",Q="",le=0,F=[],h=()=>a.
volOido==null?100:a.volOido,M=(Ee,i)=>{Ee.textContent!==i&&(Ee.textContent=i)};function P(Ee){b=Ee.ctx,U=Ee.G(1),G=Ee.G(0),E=Ee.G(h()/100);let i=Ee.limitador();return Ee.voz.connect(G),G.connect(U),U.connect(i),i.connect(
E),E.connect(b.destination),Qe(),U}function _(Ee){Ee=Ee.filter(V=>V.kind==="audiooutput"&&V.label);let i=Ee.find(V=>V.deviceId==="default");F=Ee.filter(V=>V.deviceId&&!/^(default|communications)$/.test(V.deviceId)).map(V=>({
id:V.deviceId,t:V.label,n:Gs(V.label),base:!!i&&i.label.endsWith(V.label)})),Qe()}let se=()=>F.find(Ee=>Ee.id===a.salida)||F.find(Ee=>Ee.base)||{id:"",t:"",n:""},X=()=>F.length>1&&!!(b&&b.setSinkId),ye=()=>[a.salida||""].
concat(l().mics.map(Ee=>Ee.id),F.map(Ee=>Ee.id)).join("|");async function Qe(){if(!b||!b.setSinkId)return;let Ee=F.some(i=>i.id===a.salida)?a.salida:"";if(b.sinkId!==Ee){try{await b.setSinkId(Ee)}catch{if(Ee)try{await b.
setSinkId("")}catch{}}b.state!=="running"&&b.resume().catch(()=>{})}}let ta=Ee=>{Ee.setSinkId&&F.some(i=>i.id===a.salida)&&Ee.setSinkId(a.salida).catch(()=>{})};function Be(Ee,i){let V=(K,je)=>{let ke=document.createElement(
"option");ke.value=K,ke.textContent=je,Ee.appendChild(ke)},O=F.find(K=>K.base);V("",O?O.n+" (la de este equipo)":"La de este equipo"),F.forEach(K=>{K!==O&&V(K.id,K.n)}),Ee.value=F.some(K=>K.id===a.salida&&K!==O)?a.salida:
"",Ee.onchange=async()=>{a.salida=Ee.value,o(),oe="",q&&f(G,0,.005),await Qe(),i()}}let we=()=>{let Ee=l().flujo,i=Ee&&Ee.getAudioTracks()[0].getSettings().echoCancellation;return!!i&&i!=="false"},fe=()=>T||q||!!a.oirme&&
!de,Re=()=>{l().flujo&&a.modo!=="mesa"&&!we()&&!fe()&&p(!0)};async function ee(Ee){if(T||l().ocupado)return;if(q){a.oirme=!1,o(),Ne();return}a.oirme=!0,o(),T=!0,de=!1,w(),m();let i="";try{if((!l().flujo||we())&&!await p(
!!l().flujo))return;i=l().fase==="lista"?await sa():oe===ye()||Eo.test(se().t)?"bien":"aire"}finally{T=!1,m()}i==="bien"?ve():i==="bocina"?(de=!0,Re(),Ee?u("Eso suena por la bocina. Conecta tus audífonos para oírte."):
H("bocina")):i==="aire"?H("aire"):Ee||u("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function ve(){l().flujo&&(q=!0,de=!1,oe=ye(),Y=Me=ge=Te=0,te.length=0,f(G,1,.04),
m(),setTimeout(m,1600))}function Ne(){q=!1,G&&f(G,0,.008),m(),l().fase==="lista"&&Re()}async function sa(){for(let ua=0;ua<12&&!l().senal;ua++)await Ji(100);if(!l().senal)return"sordo";let Ee=l().crudo,i=new Float32Array(
Ee.frequencyBinCount),V=b.sampleRate/Ee.fftSize,O=$s.map(ua=>Math.round(ua/V)),K=b.currentTime+.14,je=[];Ee.smoothingTimeConstant=0,O.forEach((ua,L)=>{let n=b.createOscillator(),C=b.createGain(),B=K+L*.17;n.frequency.value=
ua*V,C.gain.setValueAtTime(0,B),C.gain.linearRampToValueAtTime(.13,B+.012),C.gain.setValueAtTime(.13,B+.09),C.gain.exponentialRampToValueAtTime(4e-4,B+.27),n.connect(C),C.connect(b.destination),n.start(B),n.stop(B+.3)});
for(let ua=performance.now()+1250;performance.now()<ua;await Ji(15))Ee.getFloatFrequencyData(i),je.push({t:b.currentTime,nota:O.map(L=>Math.max(i[L-1],i[L],i[L+1])),lado:O.map(L=>Math.max(i[L-5],i[L+5]))});if(je.length<20)
return"sordo";let ke=ua=>ua.sort((L,n)=>L-n)[ua.length>>1],aa=a.fuga&&a.fuga.con===ye()?Math.min(-40,a.fuga.db+8):-66,ga=0;le=-99;for(let ua=0;ua<.6;ua+=.015){let L=O.map((n,C)=>{let B=K+C*.17+ua,ne=je.filter(S=>S.t>=B+.02&&
S.t<=B+.1),Z=je.filter(S=>S.t>=B-.075&&S.t<=B-.01);if(!ne.length||!Z.length)return 0;let d=ke(ne.map(S=>S.nota[C]));return d>aa&&d-ke(ne.map(S=>S.lado[C]))>8&&d-ke(Z.map(S=>S.nota[C]))>8?d:0}).filter(Boolean);L.length>ga&&
(ga=L.length,le=Math.min(...L),Q=ga+" de 3, "+Math.round(le)+" dB, "+Math.round(ua*1e3)+" ms")}return ga||(Q="ninguno"),ga>1?"bocina":"bien"}function H(Ee){let i=()=>{y(),a.oirme=!1,o()},V=()=>{y(),q&&(q=!1,f(G,0,.008)),
ee()},O=()=>{y(),de=!1,we()?p(!0).then(ve):ve()},[K,je,ke]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta t\
us audífonos</b> y prueba otra vez.</p>",[["Ahora no",i],["Sí, son audífonos",()=>{a.fuga={con:ye(),db:Math.round(le)},o(),O()}],["Probar otra vez",V,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",l().fase==="gr\
aba"?"<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{i(),Re()}],["Sí, oírme",
O,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(l().fase==="lis\
ta"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",l().fase==="lista"?[["Cerrar",y],["Probar",V,"fuerte"]]:[["Entendido",y,"fuerte"]]]}[Ee];k(K,je+(X()?'<label>Por dónde escucho<select id="cb-salida">\
</select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),ke),e("salida")&&Be(e("salida"),()=>{(Ee!=="aire"||Eo.test(se().t))&&V()})}function ue(){R||(R=ye()),q&&
f(G,0,.005)}function Ae(){let Ee=R!==ye();if(R="",Qe(),!Ee){q&&f(G,1,.05);return}let i=q;q=!1,oe="",de=!1,m(),l().fase==="lista"?a.oirme&&l().flujo&&setTimeout(()=>{!q&&a.oirme&&ee(!0)},700):i&&(u("Cambiaron tus audífono\
s. Cuando los tengas puestos, toca «Oírme»."),de=!0,Re())}let Ie=new Float32Array(512),te=[],Me=0,$=0,Y=0,He=0,W=0,Te=0,ge=0;function Ge(Ee){if(!q){te.length=0;return}let i=l().crudo;i.smoothingTimeConstant=0,i.getFloatFrequencyData(
Ie);let V=8,O=1e-12,K=0;for(let aa=8;aa<420;aa++)O+=Math.pow(10,Ie[aa]/10),Ie[aa]>Ie[V]&&(V=aa);let je=10*Math.log10(O);if(Y){if(Ee-Y>150&&(W=Math.min(W,je)),Ee-Y<560)return;if(Y=0,te.length=0,Me=-30,W>He-10){Te=Ee+Math.
min(9e4,4e3*Math.pow(3,ge++)),f(G,1,.05);return}q=!1,de=!0,oe="",m(),u("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Re();return}te.push(je),te.length>12&&te.shift(),He=te.reduce((aa,ga)=>aa+
ga,0)/te.length;for(let aa=V-2;aa<=V+2;aa++)K+=Math.pow(10,Ie[aa]/10);Me=Ie[V]>-34&&K>.8*O&&Math.abs(V-$)<2?Me+1:Math.min(Me,0),$=V;let ke=Ee>Te&&te.length===12&&He>-42&&Math.max(...te)-Math.min(...te)<8;(Me>=4||ke)&&(ke||
(He=je),Y=Ee,W=0,f(G,0,.004))}let Ye=()=>Fs.test(se().t)||!!b&&(b.baseLatency||0)+(b.outputLatency||0)>.15;function da(){let Ee=e("oirme"),i=l();Ee.setAttribute("aria-checked",String(q)),Ee.dataset.prueba=String(T),M(Ee.
querySelector("b"),T?"Un momento…":q?"Te estás oyendo":"Oírme en mis audífonos"),M(Ee.querySelector("small"),T?i.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":q?i.mudo?i.fase==="graba"?"Solo \
tú: tu voz no se graba":"Solo tú: los oyentes no te escuchan":Ye()?"Sin cable te llega un poco tarde":i.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-ma\
s").hidden=!q&&h()===100,e("oido-no").hidden=!q}e("oirme").onclick=()=>ee(),e("oido-no").onclick=()=>H("nada"),e("voido").value=h(),e("voido").oninput=Ee=>{a.volOido=Number(Ee.target.value),o(),E&&f(E,a.volOido/100,.03)};
let ca=null,la=null;return{conectar:P,leer:_,por:ta,oye:()=>q,sinEco:fe,alternar:ee,antes:ue,cambio:Ae,vigilar:Ge,pintar:da,revisar:Qe,abierto:()=>{a.oirme&&!q&&l().fase==="lista"&&ee(!0)},cerrado:()=>{q=!1,G&&f(G,0,.008)},
_:()=>{U&&!ca&&(ca=b.createAnalyser(),ca.fftSize=2048,E.connect(ca),la=new Float32Array(2048));let Ee=0;if(ca){ca.getFloatTimeDomainData(la);for(let i of la)Ee=Math.max(Ee,Math.abs(i))}return{si:q,probando:T,bocina:de,eco:we(),
oye:Ee,medida:Q,sale:se().n,salidas:F.map(i=>i.n)}}}}function Qs(){let a=new DataView(new ArrayBuffer(160044)),o=(w,f)=>{for(let k=0;k<f.length;k++)a.setUint8(w+k,f.charCodeAt(k))};o(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),o(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),o(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(66*Math.sin(2*
Math.PI*20*w/8e3)),!0);return new Blob([a.buffer],{type:"audio/wav"})}function Xi(e){let a=null,o=!1,w=null,f=0,k=0,y=0,u=null,m="",p=!1;function l(){if(!a){a=new Audio(URL.createObjectURL(Qs())),a.loop=!0,a.addEventListener(
"pause",()=>{o&&setTimeout(()=>{o&&a.paused&&a.play().catch(()=>{})},250)});try{a.load()}catch{}}}function b(){l(),E=null,q=!1,m="",o=!0,a.play().catch(()=>{}),oe()}let U=()=>{m="";let _=navigator.mediaSession;if(_)try{_.
metadata=null,_.playbackState="none",["play","pause","nexttrack"].forEach(se=>_.setActionHandler(se,null))}catch{}};function G(){o=!1,a&&a.pause(),Q(),u=null,p=!1,U()}let E=null,q=!1,T=0;function de(_,se){if(o)return;let X=navigator.
mediaSession;if(se){q&&a.pause(),E=null,q=!1,m="";return}if(!_){q?(q=!1,a.pause(),T=Date.now(),X&&(X.playbackState="paused")):E&&Date.now()-T>6e5&&(E=null,U());return}if(E=_,(!q||a.paused)&&(q=!0,l(),a.play().catch(()=>{})),
!X)return;X.playbackState="playing";let ye=_.t+"|"+_.a+"|"+!!_.otra;if(ye!==m){m=ye;try{X.metadata=new MediaMetadata({title:_.t,artist:_.a||"Avivando el Fuego Radio",album:"Cabina · Avivando el Fuego",artwork:[{src:_.foto||
e.foto}]});let Qe=()=>{E&&E.alterna(),setTimeout(e.otraVez,200)};X.setActionHandler("play",Qe),X.setActionHandler("pause",Qe),X.setActionHandler("nexttrack",_.otra?()=>E&&E.otra&&E.otra():null)}catch{}}}function oe(){let _=navigator.
mediaSession;if(!_||!o)return;let se=e.yo(),X=se.pausa?"Grabación en pausa":se.graba?"Estás grabando":"Estás al aire",ye=se.pausa?"Toca para seguir":se.cancion?"Suena «"+se.cancion.t+"»":se.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(X+ye!==m){m=X+ye;try{_.metadata=new MediaMetadata({title:X,artist:ye,album:"Avivando el Fuego Radio",artwork:[{src:se.cancion&&se.cancion.art||e.foto}]}),_.playbackState="playing";let Qe=()=>{
e.yo().graba?e.pausar():e.mesa().alternar(),a.play().catch(()=>{})};_.setActionHandler("play",Qe),_.setActionHandler("pause",Qe),_.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function R(){try{let _=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),se=new Worker(_);se.onmessage=F,w=()=>{se.terminate(),URL.revokeObjectURL(_)}}catch{let se=setInterval(F,200);w=()=>clearInterval(se)}}let Q=()=>{
w&&(w(),w=null)};function le(){let _=p&&e.son().fondo();u={en:Date.now(),nada:0,sinVoz:0,canciones:[],fondo:_?_.n:"",fondoEn:_?Date.now():0,cedida:!1},f=0,y=Date.now(),p=!1,w||R()}function F(){let _=Date.now(),se=e.yo();
if(!u||!se.aire){Q();return}e.mirar(),oe();let X=Math.min(_-y,2e3);if(y=_,!se.mudo&&!se.voz&&(u.sinVoz+=X),!(u.cedida||se.parado)){if(u.fondoEn&&se.habla>u.fondoEn&&(u.fondoEn=0,u.fondo="",e.son().pararFondo(5)),se.suena||
se.voz){f=0,u.fondoEn&&!se.voz&&!se.abierto&&e.son().fondo()&&_-u.fondoEn>(window.AF_RATO||18e4)&&(u.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}u.nada+=X,f=f||_,_-f>(e.movil?100:1500)&&_>k&&h(_,se.abierto||se.otra)}}
function h(_,se){k=_+4e3,e.sinPrueba();let X=!se&&u.canciones.length<40&&e.mesa().seguirla();if(X){u.canciones[u.canciones.length-1]!==X.t&&u.canciones.push(X.t),k=_+1500;return}let ye=u;e.son().acompana().then(Qe=>{u!==
ye||!Qe||(u.fondo=Qe.n,u.fondoEn=u.fondoEn||Date.now())},()=>{u===ye&&!u.cedida&&e.yo().aire&&!e.yo().abierto&&(u.cedida=!0,e.ceder())})}function M(){Q();let _=u;if(u=null,!_)return null;if(_.cedida){let se=()=>{p=!!e.son().
fondo(),e.retomar()};e.son().acompana().then(se,se)}else p=!!_.fondo&&!!e.son().fondo();return _}function P(){p&&(p=!1,e.son().pararFondo(5))}return{preparar:l,sostener:b,soltar:G,sosteniendo:()=>o,deAqui:de,sostiene:()=>q,
rotular:oe,sale:le,vuelve:M,habla:P,_:()=>({puesto:o,suena:!!a&&!a.paused,r:u,sueltaFondo:p,dicho:m,aqui:q})}}var it=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,mn=()=>navigator.standalone===!0||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches),Ws=location.
pathname.replace(/(\/dj).*$/,"$1"),Js="Cabina · Avivando el Fuego",Ki=`
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${it?"Dejar la Cabina en mi pantalla de inicio":"Poner la Cabina como aplicación"}</button>
        <p class="cb-nota">${it?"Un ícono para abrirla de un toque.":"Con su ícono y su propia ventana, como los demás programas."}</p></div>`,Dn=(e,a)=>{let o=document.createElement(e);return Object.assign(o,a),document.
head.appendChild(o),o},Ys=e=>new Promise(a=>{let o=new Image;o.onload=()=>a(!0),o.onerror=()=>a(!1),o.src=e,setTimeout(()=>a(!1),4e3)});function er({$:e,WEB:a,hoja:o,cerrarHoja:w,avisar:f,alAire:k}){let y=()=>{e("app").hidden=
mn()};async function u(){let E=le=>a+"/icons/cabina/"+le,q=await Ys(E("cabina-192.png")),T=(document.querySelector('link[rel="icon"][sizes="192x192"]')||{}).href;if(q&&(document.querySelectorAll('link[rel~="icon"], link[\
rel="apple-touch-icon"]').forEach(le=>le.remove()),Dn("link",{rel:"icon",type:"image/png",href:E("cabina-192.png")}),Dn("link",{rel:"apple-touch-icon",href:E("cabina-180.png")})),Dn("meta",{name:"apple-mobile-web-app-tit\
le",content:"Cabina"}),it||document.querySelector('link[rel="manifest"]'))return;let de=(le,F,h)=>({src:le,sizes:F+"x"+F,type:"image/png",purpose:h||"any"}),oe=location.origin+Ws,R=(document.querySelector('meta[name="the\
me-color"]')||{}).content||"#12061f",Q=q?[de(E("cabina-192.png"),192),de(E("cabina-512.png"),512),de(E("cabina-holgada-512.png"),512,"maskable")]:T?[de(T,192)]:[];Q.length&&Dn("link",{rel:"manifest",href:"data:applicatio\
n/manifest+json,"+encodeURIComponent(JSON.stringify({id:oe,start_url:oe,scope:oe,name:Js,short_name:"Cabina",description:"Para transmitir y grabar programas de la radio.",lang:"es",display:"standalone",background_color:R,
theme_color:R,categories:["music"],launch_handler:{client_mode:"focus-existing"},icons:Q}))})}let m={iphone:["La Cabina en tu iPhone",`<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent)?"<li>Abre esta \
misma página en <b>Safari</b>.</li>":""}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar\
</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],edge:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a la derecha, toca los tres punt\
os.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],chrome:["La Cabina como aplicación",'<ol class="cb-lista"><li>Arriba a l\
a derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],android:["La Cabina como aplicación",'<ol class="cb-li\
sta"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],otro:["La Cabina como aplicación","<p>Este navegador no la deja instalar. Ábre\
la en Edge o en Chrome y vuelve a tocar aquí.</p>"]};async function p(){let E=window.__afInstallPrompt;if(E&&!it){window.__afInstallPrompt=null;try{await E.prompt(),await E.userChoice}catch{}y();return}let q=navigator.userAgent,
T=it?"":"<p>Si ya la pusiste, ábrela con su ícono."+(/Android/.test(q)?"":" Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.")+"</p>",[de,oe]=m[it?
"iphone":/Android/.test(q)?"android":/Edg\//.test(q)?"edge":/Chrome\//.test(q)?"chrome":"otro"];o(de,oe+(oe.includes("<ol")?T:""),[["Entendido",w,"fuerte"]])}window.addEventListener("appinstalled",()=>{y(),f("La Cabina y\
a está en tu equipo. Ábrela con su ícono.")});let l=0,b="Ya estás al aire",U=()=>Date.now()-l<15e3,G=()=>o(b,"<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>",[["Entendido",w,
"fuerte"]]);if(window.BroadcastChannel){let E=new BroadcastChannel("af:cabina"),q=!1;E.onmessage=T=>{if(T.data==="quien")k()&&E.postMessage("yo");else if(T.data==="yo"){let de=!U();l=Date.now(),de&&!k()&&G()}else T.data===
"ya"&&(l=0,!e("hoja").hidden&&e("hoja-t").textContent===b&&w())},E.postMessage("quien"),setInterval(()=>{let T=k();(T||q)&&E.postMessage(T?"yo":"ya"),q=T},3e3)}return e("app-poner").onclick=p,y(),u(),{enOtra:U,avisarOtra:G}}var ar={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},So=["guion","mensajes","reportes"],Ao=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${ar[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,tr=()=>Ao("guion","Abriendo tu guion…"),nr=()=>Ao("mensajes","Abr\
iendo los mensajes…"),or=()=>Ao("reportes","Abriendo tus reportes…");function ir(e){let{$:a}=e,o={guion:null,mensajes:null,reportes:null},w=!1,f=!1,k=0,y=0,u=0,m="",p=0,l={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function b(F){let h=o[F];if(h&&!h.fallo)return;let M=a("p-"+F),P=M.querySelector(".cb-marco-dice");h&&h.f.remove();let _=document.createElement("iframe"),se=o[F]={f:_,hola:!1,fallo:!1,t:0};_.title=ar[F],_.
allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",_.src=e.web+"/cabina/"+F+"?incrustado=cabina",P.hidden=!1,P.firstChild.textContent="Abriendo "+l[F]+"…",P.lastChild.hidden=!0;let X=()=>{se.hola||o[F]!==
se||(se.fallo=!0,P.hidden=!1,P.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+l[F]+".",P.lastChild.hidden=!1)};se.t=setTimeout(()=>{se.cargo||X()},15e3),_.onload=()=>{fetch(
_.src,{mode:"no-cors",credentials:"omit"}).then(()=>{se.cargo=!0,se.fallo=!1,P.hidden=!0,F==="mensajes"&&setTimeout(()=>{o[F]===se&&!se.hola&&(se.sinHola=!0,de())},2500)},()=>{clearTimeout(se.t),X()})},M.append(_)}function U(F,h){
b(F);let M=o[F];M.hola=M.cargo=!1,M.f.src=e.web+"/cabina/"+F+h+"?incrustado=cabina"}let G=(F,h)=>{let M=o[F];if(M&&(M.hola||h.tipo==="guarda"))try{M.f.contentWindow.postMessage(Object.assign({af:"cabina"},h),e.web)}catch{}};
window.addEventListener("message",F=>{if(F.origin!==e.web||!F.data)return;let h=F.data.af,M=o[h];if(!M||F.source!==M.f.contentWindow)return;let P=F.data;if(P.tipo==="hola")M.hola=!0,M.fallo=!1,clearTimeout(M.t),a("p-"+h).
querySelector(".cb-marco-dice").hidden=!0,G(h,{tipo:"hola"}),G(h,oe()),G(h,{tipo:"visible",si:e.seVe(h)}),h==="mensajes"&&de(),e.hola&&e.hola(h);else if(h==="mensajes"&&P.tipo==="guardado"){let _=E.get(P.id);if(!_)return;
E.delete(P.id),clearTimeout(_.t),P.ok?_.si(P.datos):_.no({motivo:P.motivo||"no"})}else h==="reportes"&&P.tipo==="pide"?e.trae(String(P.que||""),P.datos||{}).then(_=>G(h,{tipo:"trae",id:P.id,ok:!0,datos:_}),_=>G(h,{tipo:"\
trae",id:P.id,ok:!1,motivo:_&&_.cerrada?"cerrada":_&&_.motivo||(navigator.onLine===!1?"red":"no")})):h==="guion"&&P.tipo==="voz"?(w=!!P.quiero,w&&G(h,{tipo:"voz",hablando:f})):h==="guion"&&P.tipo==="pantalla"?e.pantalla(
!!P.completa):h==="mensajes"&&P.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(P.cuantos)||0))):h==="mensajes"&&P.tipo==="ir"&&P.parte==="guion"&&(b("guion"),e.ver("guion"))}),So.forEach(F=>{a("p-"+F).querySelector(
"[data-otra-vez]").onclick=()=>b(F)});let E=new Map,q=0;function T(F,h,M){return b("mensajes"),new Promise((P,_)=>{let se=++q,X={si:P,no:_,que:F,datos:h,ida:!1};E.set(se,X),de(),X.t=setTimeout(()=>{E.delete(se);let ye=o.
mensajes;_({motivo:ye&&ye.cargo&&!ye.hola?"sesion":"red"})},M||25e3)})}function de(){let F=o.mensajes;F&&(F.hola||F.sinHola)&&E.forEach((h,M)=>{h.ida||(h.ida=!0,G("mensajes",{tipo:"guarda",id:M,que:h.que,datos:h.datos}))})}
let oe=()=>Object.assign({tipo:"estado"},e.yo());function R(){if(!o.guion&&!o.mensajes&&!o.reportes)return;let F=e.yo(),h=[F.alAire,F.desde,F.microfono,F.cancion].join("|"),M=Date.now();if(h===m&&!(F.cancion&&M-p>5e3))return;
m=h,p=M;let P=oe();So.forEach(_=>G(_,P))}function Q(F){if(!w)return;let h=Date.now();F?(k=k||h,y=h):f||(k=0);let M=f;!f&&k&&h-k>=150?f=!0:f&&h-y>=700&&(f=!1,k=0),(f!==M||f&&h-u>1e3)&&(u=h,G("guion",{tipo:"voz",hablando:f}))}
function le(F){for(let h of So){let M=F.includes(h),P=a("p-"+h);M&&b(h),P.dataset.si!==String(M)&&(P.dataset.si=String(M),P.setAttribute("aria-hidden",String(!M)),G(h,{tipo:"visible",si:M}))}}return{abrir:b,irA:U,mostrar:le,
estado:R,voz:Q,correo:T,sesion:()=>{let F=o.mensajes;return!!(F&&F.hola)},_:()=>({guion:!!o.guion,mensajes:!!o.mensajes,reportes:!!(o.reportes&&o.reportes.hola),cartas:E.size,holaG:!!(o.guion&&o.guion.hola),holaM:!!(o.mensajes&&
o.mensajes.hola),habla:f,quiereVoz:w})}}function rr(){let e=[],a=!1,o=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(f){e.push(f),w()},cerrar(f){let k=e.lastIndexOf(f);k<0||(e.splice(k,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let y=!1;try{y=history.state&&history.state.af}catch{}y&&(o++,setTimeout(()=>{o=0},700),history.back())},0))},atras(){if(o)return o--,!0;if(!e.length)return a=!1,!1;a=!1;let f=e.pop();return f()===!1&&e.push(f),e.length&&
w(),!0},hay:()=>e.length}}var Pn={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},wt=(e,a)=>e==="ogg"?.02:Pn[e].cuadro/a;async function Mo(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(cr(a,e))).supported)return a}catch{}return null}var cr=(e,a)=>({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,bitrate:Pn[e].
kbps*1e3});function Co(e,a,o,w){let f=0,k=new AudioEncoder({error:w,output:(y,u)=>{let m=u&&u.decoderConfig&&u.decoderConfig.description,p=new Uint8Array(y.byteLength);y.copyTo(p),o(p,m?new Uint8Array(m.buffer?m.buffer.slice(
m.byteOffset,m.byteOffset+m.byteLength):m.slice(0)):null)}});return k.configure(cr(e,a)),{poner(y){let u=y.length/2,m=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:u,timestamp:Math.round(
f/a*1e6),data:y});f+=u,k.encode(m),m.close()},cola:()=>k.encodeQueueSize,turno:()=>new Promise(y=>{k.addEventListener("dequeue",y,{once:!0}),setTimeout(y,400)}),acabar:()=>k.flush().then(()=>{try{k.close()}catch{}}),cerrar:()=>{
try{k.close()}catch{}}}}function sr(e){let a=Math.tan(Math.PI*1681.974450955533/e),o=.7071752369554196,w=Math.pow(10,3.999843853973347/20),f=Math.pow(w,.4996667741545416),k=1+a/o+a*a,y=[(w+f*a/o+a*a)/k,2*(a*a-w)/k,(w-f*a/
o+a*a)/k,2*(a*a-1)/k,(1-a/o+a*a)/k];a=Math.tan(Math.PI*38.13547087602444/e);let u=.5003270373238773,m=1+a/u+a*a,p=[1,-2,1,2*(a*a-1)/m,(1-a/u+a*a)/m],l=new Float64Array(4);return b=>{let U=y[0]*b+l[0];return l[0]=y[1]*b-y[3]*
U+l[1],l[1]=y[2]*b-y[4]*U,b=U,U=p[0]*b+l[2],l[2]=p[1]*b-p[3]*U+l[3],l[3]=p[2]*b-p[4]*U,U}}function ko(e,a){let o=sr(a),w=sr(a),f=wt(e,a)*a,k=0,y=0,u=0,m=f,p=0,l={pico:[],fuerza:[],ahora:0,poner(b){let U=b.length/2;for(let G=0;G<
U;G++){let E=b[G],q=b[U+G],T=Math.max(E<0?-E:E,q<0?-q:q);T>k&&(k=T);let de=o(E),oe=w(q);y+=de*de+oe*oe,u++,p++,p>=m&&(l.pico.push(Zs(k)),l.fuerza.push(y/u),l.ahora=k,k=y=u=0,m+=f)}}};return l}var Zs=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),qo=e=>e?(e-255)/3:-90;function jo(e,a,o=0,w=e.length){let f=Math.max(1,Math.round(.4/a)),k=Math.max(1,Math.round(.1/a)),y=[],u=U=>-.691+10*Math.log10(U||1e-12);if(w-o<f){
let U=0;for(let G=o;G<w;G++)U+=e[G];return u(U/Math.max(1,w-o))}for(let U=o;U+f<=w;U+=k){let G=0;for(let E=0;E<f;E++)G+=e[U+E];y.push(G/f)}let m=U=>U.reduce((G,E)=>G+E,0)/U.length,p=y.filter(U=>u(U)>-70);if(!p.length)return-90;
let l=u(m(p))-10,b=p.filter(U=>u(U)>l);return u(m(b.length?b:p))}function ur(e,a){let o=0;for(let u of e)u>o&&(o=u);if(qo(o)<-50)return[0,e.length];let w=Math.max(117,o-114),f=u=>e[u]>w&&(e[u+1]>w||e[u-1]>w),k=0,y=e.length-
1;for(;k<y&&!f(k);)k++;for(;y>k&&!f(y);)y--;return[Math.max(0,k-Math.round(.12/a)),Math.min(e.length,y+1+Math.round(.35/a))]}function Xs(e,a){let o=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),f=new Float32Array(o),k=new Float32Array(
o),y=new Float32Array(o).fill(1),u=new Float32Array(o).fill(1),m=0,p=o,l=1,b=1,U=-1,G=0;return(E,q,T,de,oe,R)=>{for(let Q=0;Q<T;Q++){let le=Math.max(Math.abs(E[Q]),Math.abs(q[Q])),F=le>a?a/le:1;if(u[m]=F,F<=b)b=F,U=G+o;else if(G>=
U){b=1;for(let M=0;M<o;M++)u[M]<b&&(b=u[M]);U=b<1?G+1:G+o}l=b<l?b:l+(b-l)*w,p+=l-y[m],y[m]=l;let h=p/o;de[R+Q]=f[m]*h,oe[R+Q]=k[m]*h,f[m]=E[Q],k[m]=q[Q],m=(m+1)%o,G++}}}async function dr({f:e,hz:a,desc:o,tramos:w,gana:f,
cuadros:k,alir:y,sigue:u}){e==="ogg"&&(a=48e3);let m=Math.round(wt(e,a)*a),p=wt(e,a)*1e6,l=Math.round(a*.005),b=Math.round(a*.008),U=Xs(a,.89),G={datos:[],tam:[],desc:o},E=[],q=0,T=0,de=[],oe=null,R=0,Q=l,le=0,F=0,h=0;for(let[
X,ye]of w){let Qe=Math.min(X,2);E.push({d:(q+Qe)*m,h:(q+Qe+ye-X)*m}),q+=Qe+ye-X,T+=(ye-X)*m}let M=X=>{oe=oe||X},P=Co(e,a,(X,ye)=>{G.tam.push(X.length),de.push(X),ye&&(G.desc=ye),e==="m4a"&&de.length>1500&&(G.datos.push(new Blob(
de)),de=[])},M),_=(X,ye,Qe)=>{let ta=new Float32Array(Qe),Be=new Float32Array(Qe);U(X,ye,Qe,ta,Be,0);let we=Math.min(Q,Qe),fe=Math.min(Qe-we,T-R);if(Q-=we,fe<=0)return;let Re=new Float32Array(fe*2);Re.set(ta.subarray(we,
we+fe)),Re.set(Be.subarray(we,we+fe),fe),R+=fe,P.poner(Re)},se=new AudioDecoder({error:M,output:X=>{try{let ye=X.numberOfFrames,Qe=Math.round(X.timestamp*a/1e6),ta=new Float32Array(ye),Be=new Float32Array(ye);for(X.copyTo(
ta,{planeIndex:0,format:"f32-planar"}),X.copyTo(Be,{planeIndex:X.numberOfChannels>1?1:0,format:"f32-planar"});le<E.length&&E[le].h<=Qe;)le++;for(let we=le;we<E.length&&E[we].d<Qe+ye;we++){let fe=E[we],Re=Math.max(0,fe.d-
Qe),ee=Math.min(ye,fe.h-Qe),ve=fe.h-fe.d;if(!(ee<=Re)){for(let Ne=Re;Ne<ee;Ne++){let sa=Qe+Ne-fe.d,H=sa<b||ve-sa<=b?Math.min(1,(sa+1)/b,(ve-sa)/b)*f:f;ta[Ne]*=H,Be[Ne]*=H}_(ta.subarray(Re,ee),Be.subarray(Re,ee),ee-Re)}}}catch(ye){
M(ye)}finally{X.close()}}});se.configure({codec:Pn[e].codec,sampleRate:a,numberOfChannels:2,...o?{description:o}:{}});for(let[X,ye]of w)for await(let Qe of k(X-Math.min(X,2),ye)){if(oe||u&&!u())break;for(se.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(h*p),duration:Math.round(p),data:Qe})),h++,se.decodeQueueSize>40&&await new Promise(ta=>{se.addEventListener("dequeue",ta,{once:!0}),setTimeout(ta,400)});P.cola()>40&&!oe;)await P.turno();
y&&performance.now()-F>120&&(F=performance.now(),y(h/q),await new Promise(ta=>setTimeout(ta)))}if(!oe)try{await se.flush()}catch(X){M(X)}try{se.close()}catch{}if(oe||u&&!u())throw P.cerrar(),oe||new Error("parado");for(;R<
T;)_(new Float32Array(1024),new Float32Array(1024),1024);if(await P.acabar(),oe)throw oe;return G.datos=G.datos.concat(de),G}var Mt=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),fr=e=>new TextEncoder().encode(e),Tt=(...e)=>Uint8Array.
from(e),Zt=(...e)=>{let a=new Uint8Array(e.length*2),o=new DataView(a.buffer);return e.forEach((w,f)=>o.setUint16(f*2,w)),a},Ua=(...e)=>To(e),To=e=>{let a=new Uint8Array(e.length*4),o=new DataView(a.buffer);for(let w=0;w<
e.length;w++)o.setUint32(w*4,e[w]);return a},Dt=(...e)=>{let a=new Uint8Array(e.reduce((w,f)=>w+f.length,0)),o=0;for(let w of e)a.set(w,o),o+=w.length;return a},Ia=(e,...a)=>{let o=Dt(...a);return Dt(Ua(o.length+8),Mt(e),
o)},lr=[65536,0,0,0,65536,0,0,0,1073741824],xn=48;function Lo({hz:e,desc:a,tam:o,partes:w,d:f={}}){let k=o.length,y=k*1024/e,u=Math.round(y*1e3),m=o.reduce((Q,le)=>Q+le,0),p=Math.round(m*8/Math.max(y,.1)),l=(Q,le)=>Dt(Tt(
Q,128,128,128,le.length),le),b=Ia("esds",Ua(0),l(3,Dt(Zt(1),Tt(0),l(4,Dt(Tt(64,21,0,0,0),Ua(Math.round(p*1.3),p),l(5,a))),l(6,Tt(2))))),U=Math.ceil(k/xn),G=k%xn,E=[];U-(G?1:0)>0&&E.push(1,xn,1),G&&E.push(U,G,1);let q=(Q,le)=>le?
Ia(Q,Ia("data",Ua(1,0),fr(le))):Tt(),T=Ia("udta",Ia("meta",Ua(0),Ia("hdlr",Ua(0,0),Mt("mdirappl"),Ua(0,0),Tt(0)),Ia("ilst",q("©nam",f.titulo),q("©ART",f.artista),q("©alb",f.album),q("©day",f.fecha)))),de=Q=>{let le=new Array(
U),F=Q;for(let h=0,M=0;h<U;h++){le[h]=F;for(let P=0;P<xn&&M<k;P++)F+=o[M++]}return Ia("moov",Ia("mvhd",Ua(0,0,0,1e3,u,65536),Zt(256,0),Ua(0,0,...lr,0,0,0,0,0,0,2)),Ia("trak",Ia("tkhd",Ua(7,0,0,1,0,u,0,0),Zt(0,0,256,0),Ua(
...lr,0,0)),Ia("mdia",Ia("mdhd",Ua(0,0,0,e,k*1024),Zt(21956,0)),Ia("hdlr",Ua(0,0),Mt("soun"),Ua(0,0,0),Mt("Sonido\0")),Ia("minf",Ia("smhd",Ua(0,0)),Ia("dinf",Ia("dref",Ua(0,1),Ia("url ",Ua(1)))),Ia("stbl",Ia("stsd",Ua(0,
1),Ia("mp4a",Tt(0,0,0,0,0,0),Zt(1),Ua(0,0),Zt(2,16,0,0),Ua(e*65536),b)),Ia("stts",Ua(0,1,k,1024)),Ia("stsc",Ua(0,E.length/3,...E)),Ia("stsz",Ua(0,0,k),To(o)),Ia("stco",Ua(0,U),To(le)))))),T)},oe=Ia("ftyp",Mt("M4A "),Ua(0),
Mt("M4A mp42isom")),R=oe.length+de(0).length+8;return new Blob([oe,de(R),Ua(m+8),Mt("mdat"),...w],{type:"audio/mp4"})}var Ks=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let o=a<<24;for(let w=0;w<8;w++)o=o&2147483648?
o<<1^79764919:o<<1;e[a]=o>>>0}return e})();function zo({hz:e,desc:a,cuadros:o,d:w={}}){let f=(Date.now()&2147483647)>>>0,k=[],y=0,u=(q,T,de)=>{let oe=[];for(let h of de){let M=h.length;for(;M>=255;)oe.push(255),M-=255;oe.
push(M)}let R=new Uint8Array(27+oe.length+de.reduce((h,M)=>h+M.length,0)),Q=new DataView(R.buffer);R.set(Mt("OggS")),R[5]=q,Q.setUint32(6,T>>>0,!0),Q.setUint32(10,Math.floor(T/4294967296),!0),Q.setUint32(14,f,!0),Q.setUint32(
18,y++,!0),R[26]=oe.length,R.set(oe,27);let le=27+oe.length;for(let h of de)R.set(h,le),le+=h.length;let F=0;for(let h=0;h<R.length;h++)F=(F<<8^Ks[(F>>>24^R[h])&255])>>>0;Q.setUint32(22,F,!0),k.push(R)},m=q=>Tt(q&255,q>>
8&255,q>>16&255,q>>24&255),p=a&&a.length>=19?a[10]|a[11]<<8:312,l=q=>{let T=fr(q);return Dt(m(T.length),T)},b=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(q=>q[1]).map(q=>l(q[0]+"="+
q[1]));u(2,0,[Dt(Mt("OpusHead"),Tt(1,2,p&255,p>>8),m(e),Tt(0,0,0))]),u(0,0,[Dt(Mt("OpusTags"),l("Cabina"),m(b.length),...b)]);let U=[],G=0,E=0;return o.forEach((q,T)=>{let de=Math.floor(q.length/255)+1;(G+de>250||U.length>=
50)&&(u(0,E*960,U),U=[],G=0),U.push(q),G+=de,E++,T===o.length-1&&u(4,E*960,U)}),new Blob(k,{type:"audio/ogg"})}var el=3,pr=90,al=3*3600,tl=-14,nl=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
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
a=null},y(p)}}).catch(y=>{throw a=null,y})),f=async(y,u,m)=>{let p=await w();return new Promise((l,b)=>{let U=p.transaction(y,u),G=m(U);U.oncomplete=()=>l(G&&G.result),U.onabort=U.onerror=()=>b(U.error||new Error("no se \
guardó"))})},k=y=>IDBKeyRange.bound([y,0],[y,1e9]);return{sinDisco:()=>o,pieza:y=>(o?Promise.resolve(e.piezas.set(y.id,y)):f(["piezas"],"readwrite",u=>u.objectStore("piezas").put(y))).catch(u=>{throw o=!0,e.piezas.set(y.
id,y),u}),trozo:(y,u)=>o?(e.trozos.set(y.id+":"+y.k,y),Promise.resolve()):f(["piezas","trozos"],"readwrite",m=>(m.objectStore("trozos").put(y),m.objectStore("piezas").put(u))),enMemoria(y){e.trozos.set(y.id+":"+y.k,y)},async piezas(){
let y=[];try{y=await f(["piezas"],"readonly",u=>u.objectStore("piezas").getAll())}catch{}return y.filter(u=>!e.piezas.has(u.id)).concat([...e.piezas.values()])},async trozos(y){let u=[];try{u=await f(["trozos"],"readonly",
p=>p.objectStore("trozos").getAll(k(y)))}catch{}let m=[...e.trozos.values()].filter(p=>p.id===y&&!u.some(l=>l.k===p.k));return u.concat(m).sort((p,l)=>p.k-l.k)},async borrar(y){e.piezas.delete(y),[...e.trozos.keys()].forEach(
u=>{u.indexOf(y+":")===0&&e.trozos.delete(u)});try{await f(["piezas","trozos"],"readwrite",u=>(u.objectStore("trozos").delete(k(y)),u.objectStore("piezas").delete(y)))}catch{}}}}var bn=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},hn=e=>e.reduce((a,[o,w])=>a+w-o,0);function Do(e,a,o){let w=[],f=0;for(let[k,y]of e){let u=Math.max(a-f,0),
m=Math.min(o-f,y-k);m>u&&w.push([k+u,k+m]),f+=y-k}return w}var mr=e=>e.reduce((a,[o,w])=>{let f=a[a.length-1];return w>o&&(f&&f[1]===o?f[1]=w:a.push([o,w])),a},[]);function yr(e){let{$:a,I:o,O:w,recordar:f}=e,k=ol(),y=(n,C)=>{
n.textContent!==C&&(n.textContent=C)},u=null,m="vivo",p=null,l=[],b=new WeakSet,U=!1;async function G(){if(!(U||u)){U=!0;try{await E()}finally{U=!1}}}async function E(){e.faltar("");let n=await q();if(!n)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let C=e.yo();if(!C.flujo&&!C.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?T(n):e.esperarVoz(()=>T(
n))}async function q(){let n=e.motor(),C=await Mo(n.sampleRate);if(C)return{ctx:n,f:C,hz:n.sampleRate};let B=await Mo(48e3);if(!B)return null;try{return p=p||new AudioContext({sampleRate:48e3}),{ctx:p,f:B,hz:48e3,puente:!0}}catch{
return null}}function T(n){let C=3,B=0;e.mesa().cerrar(),e.traer();let ne=e.entrada(),Z=()=>{clearTimeout(B),e.pronto(!1),e.cerrarHoja()},d=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="\
cb-cuenta">3</p><p>Esto <b>no sale al aire</b>. '+(ne?"Primero suena tu entrada"+(d?", con tu micrófono cerrado.":" y tu micrófono se abre solo cuando acabe."):d?"Tu micrófono está cerrado: se graban la música y los so\
nidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(d?[["Abrir mi micrófono",()=>{Z(),e.habla(),G()}]]:[]).concat(e.hayEntrada()?[[ne?"Sin la entrada":"Con mi entrada",
()=>{Z(),e.cambiaEntrada(),G()}]]:[],[["Todavía no",Z]]));let S=()=>{if(a("hoja").hidden){e.pronto(!1);return}let ce=a("cuenta");ce&&(ce.textContent=C),C-- >0?B=setTimeout(S,1e3):(Z(),e.alistarEntrada(ne),de(n))};S()}async function de({
ctx:n,f:C,hz:B,puente:ne}){let Z=new Date;e.faltar(""),e.motor(),ne&&n.resume().catch(()=>{});try{if(!b.has(n)){let S=URL.createObjectURL(new Blob([nl],{type:"text/javascript"}));await n.audioWorklet.addModule(S),URL.revokeObjectURL(
S),b.add(n)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let d=u={p:{id:"g"+Z.getTime().toString(36),creada:Z.getTime(),late:Date.now(),estado:"graba",
f:C,hz:B,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};d.mide=ko(C,B),d.cada=Math.round(el/wt(C,B)),R(d),d.nodo=new AudioWorkletNode(
n,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),d.nodo.port.onmessage=S=>{if(S.data==="fin"){d.fin&&d.fin();return}if(!d.cerrado){d.mide.poner(
S.data);try{d.com.poner(S.data)}catch(ce){Q(d,ce)}}},d.nada=n.createGain(),d.nada.gain.value=0,d.de=ne?n.createMediaStreamSource(e.chorro()):e.nodo(),d.de.connect(d.nodo),d.nodo.connect(d.nada),d.nada.connect(n.destination),
e.fase("graba"),d.nodo.port.postMessage(1),e.ponerEntrada(),e.atras.abrir(oe),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),k.pieza(d.p).catch(()=>le(d)),e.despierta(),e.pintar()}
let oe=()=>(Qe(),!1),R=n=>{n.com=Co(n.p.f,n.p.hz,(C,B)=>{B&&!n.p.desc&&(n.p.desc=B),n.tam.push(C.length),n.buf.push(C),n.buf.length>=n.cada&&F(n)},C=>Q(n,C))};function Q(n,C){n.mal||u!==n||(n.mal=String(C&&C.message||C),
M().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function le(n){n.avisado||(n.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue,\
 pero no cierres la página hasta guardarla en la radio."))}function F(n){let C=n.buf.length;if(!C)return n.cola;for(;n.mide.pico.length<n.van+C;)n.mide.pico.push(0),n.mide.fuerza.push(0);let B=n.van,ne={id:n.p.id,k:n.k++,
d:B,b:new Blob(n.buf),tam:Uint16Array.from(n.tam.slice(B,B+C)),pico:Uint8Array.from(n.mide.pico.slice(B,B+C)),fuerza:Float32Array.from(n.mide.fuerza.slice(B,B+C))};n.buf=[],n.van+=C,n.p.n=n.van,n.p.late=Date.now(),n.lista||
(n.p.tramos[n.p.tramos.length-1][1]=n.van);let Z=Object.assign({},n.p,{tramos:n.p.tramos.map(d=>d.slice())});return n.cola=n.cola.then(()=>k.trozo(ne,Z)).catch(()=>{k.enMemoria(ne),le(n)}),n.cola}let h=()=>{if(!u)return 0;
let n=u.p.tramos,C=u.pausa?0:u.mide.pico.length-n[n.length-1][1];return(hn(n)+Math.max(0,C))*wt(u.p.f,u.p.hz)};async function M(){let n=u;if(n){if(n.pausa){for(;u===n&&!n.lista;)await new Promise(C=>setTimeout(C,40));return}
n.pausa=!0,n.cancion=!!e.mesa().cancion(),n.cancion&&e.mesa().alternar(),e.pintar(),ua(),await new Promise(C=>{n.fin=C,n.nodo.port.postMessage(0),setTimeout(C,400)}),n.fin=null,n.cerrado=!0;try{await n.com.acabar()}catch{}
n.mide.pico.length=n.mide.fuerza.length=Math.min(n.mide.pico.length,n.tam.length),F(n),n.p.tramos[n.p.tramos.length-1][1]=n.van,n.p.tramos=mr(n.p.tramos),n.p.tramos.length||(n.p.tramos=[[0,0]]),n.quitado=[],await n.cola,
n.lista=!0,ua(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}let P=!1;async function _(){if(!P){P=!0,ua();try{await se()}finally{P=!1,ua()}}}async function se(){let n=u;if(!n||!n.pausa||
!n.lista)return;ve(),e.faltar("");let C=e.yo();if(!C.mudo&&(!C.flujo||Date.now()-C.conSenal>1500)&&!await e.abrirMic(!0))return u!==n?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra\
 vez, o toca «Seguir» y graba solo con música."));if(u!==n)return;let B=n.tam.length,ne=n.mide=ko(n.p.f,n.p.hz);ne.pico=new Array(B).fill(0),ne.fuerza=new Array(B).fill(0),R(n),n.p.tramos.push([B,B]),n.pausa=n.lista=n.
cerrado=!1,n.mal="",n.quitado=[],e.motor(),n.nodo.port.postMessage(1),n.cancion&&!e.mesa().cancion()&&e.mesa().alternar(),n.cancion=!1,e.despierta(),e.pintar(),ua()}function X(n){let C=u;if(!C||!C.lista)return;ve();let B=Math.
round(n/wt(C.p.f,C.p.hz)),ne=C.p.tramos,Z=hn(ne);C.quitado.push(ne),C.p.tramos=Do(ne,0,Math.max(0,Z-B)),C.p.tramos.length||(C.p.tramos=[[0,0]]),k.pieza(Object.assign({},C.p)).catch(()=>{}),ua(),e.pintar()}function ye(){let n=u;
!n||!n.quitado.length||(ve(),n.p.tramos=n.quitado.pop(),k.pieza(Object.assign({},n.p)).catch(()=>{}),ua(),e.pintar())}async function Qe(){let n=u;if(!n)return;if(e.despide()){e.despideYa();return}if(await M(),u!==n)return;
let C=h(),B=()=>{e.cerrarHoja(),Be(n)};if(C>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${bn(C)}</b>. Ya está guardada en este equipo.</p>${e.hayDespedida()?"<p>Con <b>Despedirme</b> se graba tu música de despe\
dida y termina sola.</p>":""}`,[["Seguir grabando",()=>{e.cerrarHoja(),_()}]].concat(e.hayDespedida()?[["Terminar ya",B],["Despedirme",()=>{e.cerrarHoja(),ta(n)},"fuerte"]]:[["Sí, terminar",B,"fuerte"]]));return}Be(n)}async function ta(n){
e.voz(!0),await _(),u===n&&!n.pausa&&e.despedirse(async()=>{u===n&&(await M(),u===n&&Be(n))})}async function Be(n){ve(),u=null,e.atras.cerrar(oe);try{n.de.disconnect(n.nodo),n.nodo.disconnect(),n.nada.disconnect()}catch{}
n.com.cerrar();let C=hn(n.p.tramos)*wt(n.p.f,n.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),ua(),C<.5){await k.borrar(n.p.id),e.contarle("No quedó nada grabado.");return}n.p.estado=
"lista",n.p.tipo=C<=pr?"jingle":"programa",await k.pieza(n.p).catch(()=>{}),await aa(),ge(n.p)}function we(){!u||u.pausa||e.sigueFuera()||(u.sola=!0,M())}function fe(){!u||!u.sola||(u.sola=!1,e.contarle(u.corto?"Otra apl\
icación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».":"La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0),u.corto=
!1)}function Re(){!u||u.pausa||(u.sola=u.corto=document.hidden,M(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando»."))}let ee=null;function ve(){
let n=ee;if(n){ee=null,clearInterval(n.t),n.a.pause();try{n.g.disconnect(),n.l.disconnect()}catch{}URL.revokeObjectURL(n.u),ua()}}function Ne(n,C,B,ne,Z){ve();let d=e.motor(),S=new Audio(URL.createObjectURL(n)),ce=d.createGain(),
pe=d.createDynamicsCompressor();pe.threshold.value=-2,pe.knee.value=0,pe.ratio.value=20,pe.attack.value=.002,pe.release.value=.1,ce.gain.value=Math.pow(10,(ne||0)/20),d.createMediaElementSource(S).connect(ce),ce.connect(
pe),pe.connect(e.casa());let qe=ee={a:S,g:ce,l:pe,u:S.src,t:0},Pe=()=>{ee===qe&&(ve(),Z&&Z(null))};return S.onended=S.onerror=Pe,S.onloadedmetadata=()=>{C>0&&(S.currentTime=C)},qe.t=setInterval(()=>{ee===qe&&(S.currentTime>=
B-.02&&S.currentTime>C?Pe():Z&&Z(S.currentTime))},40),S.play().catch(Pe),ua(),qe}async function sa(n){let C=await k.trozos(n.id);if(!C.length&&n.n>0&&(await new Promise(ze=>setTimeout(ze,400)),C=await k.trozos(n.id),!C.length))
throw new Error("no se pudo leer");let B=[],ne=[],Z=[],d=[];for(let ze of C){d.push(B.length);for(let De=0;De<ze.tam.length;De++)B.push(ze.tam[De]),ne.push(ze.pico[De]),Z.push(ze.fuerza[De])}let S=mr(n.tramos.map(([ze,De])=>[
Math.min(ze,B.length),Math.min(De,B.length)]));!S.length&&B.length&&(S=n.tramos=[[0,B.length]]);let ce=ze=>[].concat(...S.map(([De,Le])=>ze.slice(De,Le))),pe=-1,qe=null,Pe=null;async function*We(ze,De){let Le=Math.max(0,
d.findIndex((oa,s)=>ze<(s+1<d.length?d[s+1]:B.length)));for(let oa=ze;oa<De;oa++){for(;Le+1<d.length&&oa>=d[Le+1];)Le++;if(pe!==Le){qe=new Uint8Array(await C[Le].b.arrayBuffer()),Pe=[0];for(let v of C[Le].tam)Pe.push(Pe[Pe.
length-1]+v);pe=Le}let s=oa-d[Le];yield qe.subarray(Pe[s],Pe[s+1])}}function Fe(ze){let De=[];for(let[Le,oa]of ze)C.forEach((s,v)=>{let N=Math.max(Le,d[v]),ae=Math.min(oa,d[v]+s.tam.length);if(ae<=N)return;let he=0,Ue=0;
for(let re=0;re<ae-d[v];re++)re<N-d[v]&&(he+=s.tam[re]),Ue+=s.tam[re];De.push(s.b.slice(he,Ue))});return De}return{p:n,tam:B,tramos:S,pico:ce(ne),fuerza:ce(Z),cuadros:We,partes:Fe,seg:wt(n.f,n.hz)}}let H=n=>({titulo:n.titulo||
Ie(n),artista:n.tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:n.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(n.creada-new Date(n.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function ue(n,C,B){
let{f:ne,hz:Z,desc:d}=n.p;if(ne==="m4a")return Lo({hz:Z,desc:d,tam:[].concat(...C.map(([ce,pe])=>n.tam.slice(ce,pe))),partes:n.partes(C),d:B});let S=[];for(let[ce,pe]of C)for await(let qe of n.cuadros(ce,pe))S.push(qe.slice());
return zo({hz:Z,desc:d,cuadros:S,d:B})}async function Ae(n,C,B,ne,Z){let d=Do(n.tramos,C,B),S=H(n.p),{f:ce,hz:pe,desc:qe}=n.p;if(Math.abs(ne)<1.2)return ue(n,d,S);let Pe=await dr({f:ce,hz:pe,desc:qe,tramos:d,gana:Math.pow(
10,ne/20),cuadros:n.cuadros,alir:Z});return ce==="m4a"?Lo({hz:pe,desc:Pe.desc||qe,tam:Pe.tam,partes:Pe.datos,d:S}):zo({hz:pe,desc:Pe.desc||qe,cuadros:Pe.datos,d:S})}let Ie=n=>{let C=new Date(n.creada),B=C.toLocaleDateString(
"es-US",{day:"numeric",month:"long"});return n.tipo==="jingle"?"Jingle del "+B+", "+C.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+B},te=null,
Me=0,$=0,Y=0,He=new Map,W=null,Te=0;a("ficha").addEventListener("click",n=>{Date.now()-Te<450&&(Te=Date.now(),n.stopPropagation(),n.preventDefault())},!0);async function ge(n){n.tipo||(n.tipo=hn(n.tramos)*wt(n.f,n.hz)<=pr?
"jingle":"programa");let C;try{C=await sa(n)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(te=C,W=null,!te.pico.length){te=null,
e.contarle("Esa grabación está vacía."),await k.borrar(n.id),aa();return}n.silencio==null&&(n.silencio=!0),n.pareja==null&&(n.pareja=!0),n.mano==null&&(n.mano=!0),Y=0,n.corte?[Me,$]=n.corte:Ge(),a("f-nombre").value=n.
titulo||Ie(n),a("ficha").hidden=!1,Te=Date.now(),e.tapar(!0),e.atras.abrir(ca),a("f-cuerpo").scrollTop=0,la(),requestAnimationFrame(Ee),a("f-x").focus({preventScroll:!0})}let Ge=()=>{[Me,$]=te.p.silencio?ur(te.pico,te.seg):
[0,te.pico.length]},Ye=()=>{if(!te.p.pareja)return 0;let n=jo(te.fuerza,te.seg,Me,$);return n<-60?0:Math.max(-12,Math.min(18,tl-n))};function da(){if(!a("ficha").hidden){if(ve(),te){te.p.titulo=a("f-nombre").value.trim();
let n=He.get(te.p.id);(!n||n.mal)&&k.pieza(te.p).catch(()=>{})}te=null,W=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(ca)}}function ca(){let n=te&&He.get(te.p.id);da(),(!n||n.mal)&&e.contarle("Quedó solo en este \
equipo. Para que suene en la radio, ábrela en «Mis programas» y guárdala.",!0)}function la(){if(!te)return;let n=te.p,C=He.get(n.id),B=($-Me)*te.seg;y(a("f-dura")," de "+bn(B)),y(a("f-va"),bn(Math.max(0,Y-Me)*te.seg)),
a("f-silen").checked=n.silencio,a("f-pareja").checked=n.pareja,a("f-suena").checked=!!n.suena,a("f-mano").checked=!!n.mano,a("f-jingle").hidden=n.tipo!=="jingle",a("f-mano").parentNode.hidden=!e.mesa().hayHueco(),a("fich\
a").querySelectorAll("[data-tipo]").forEach(ce=>ce.setAttribute("aria-pressed",String(ce.dataset.tipo===n.tipo))),a("f-oye").innerHTML=ee?o.pausa:o.play;let ne=te.pico.length;[["f-de",Me],["f-a",$]].forEach(([ce,pe])=>{let qe=a(
ce);qe.style.left=pe/ne*100+"%",qe.setAttribute("aria-valuemin",0),qe.setAttribute("aria-valuemax",Math.round(ne*te.seg)),qe.setAttribute("aria-valuenow",Math.round(pe*te.seg)),qe.setAttribute("aria-valuetext",bn(pe*te.seg))}),
a("f-aqui").style.left=Math.max(Me,Y)/ne*100+"%";let Z=!!C&&!C.mal;a("f-cuerpo").dataset.ocupada=String(Z);let d=a("f-guarda");d.disabled=Z,y(d,Z?"Guardando…":C?"Intentar otra vez":"Guardar en la radio");let S=a("f-dic\
e");S.hidden=!C,C&&(y(S,C.t),S.dataset.tono=C.mal?"mal":""),a("f-prog").hidden=!Z,Z&&(a("f-prog").firstChild.style.transform=`scaleX(${C.n||0})`)}function Ee(){if(!te)return;let n=a("f-pinta"),C=n.clientWidth,B=n.clientHeight,
ne=Math.min(window.devicePixelRatio||1,2),Z=n.getContext("2d");n.width=C*ne,n.height=B*ne,Z.setTransform(ne,0,0,ne,0,0);let d=te.pico.length,S=Math.max(1,Math.floor(C/4)),ce=d/S;for(let pe=0;pe<S;pe++){let qe=0;for(let Fe=Math.
floor(pe*ce);Fe<Math.max(Math.floor(pe*ce)+1,Math.floor((pe+1)*ce))&&Fe<d;Fe++)te.pico[Fe]>qe&&(qe=te.pico[Fe]);let Pe=Math.max(2,Math.pow(Math.max(0,(qo(qe)+48)/48),1.3)*(B-8)),We=(pe+.5)*ce;Z.fillStyle=We>=Me&&We<=$?"#\
ffb347":"rgba(251,238,214,.2)",Z.fillRect(pe*4+.5,(B-Pe)/2,3,Pe)}}let i=()=>{te.p.corte=[Me,$],Y=Math.max(Me,Math.min($,Y)),la(),Ee()};function V(n,C){let B=Math.max(1,Math.round(.4/te.seg));C=Math.round(Math.max(0,Math.
min(te.pico.length,C))),n==="f-de"?Me=Math.min(C,$-B):$=Math.max(C,Me+B),Me=Math.max(0,Me),ve(),i()}["f-de","f-a"].forEach(n=>{let C=a(n);C.addEventListener("pointerdown",B=>{if(!te||B.button)return;B.preventDefault(),C.
focus({preventScroll:!0});try{C.setPointerCapture(B.pointerId)}catch{}let ne=a("f-onda").getBoundingClientRect(),Z=S=>V(n,(S.clientX-ne.left)/ne.width*te.pico.length),d=()=>{C.removeEventListener("pointermove",Z)};C.addEventListener(
"pointermove",Z),C.addEventListener("pointerup",d,{once:!0}),C.addEventListener("pointercancel",d,{once:!0})}),C.addEventListener("keydown",B=>{let ne={ArrowLeft:-.1,ArrowRight:.1,PageDown:-2,PageUp:2}[B.key];!te||!ne||(B.
preventDefault(),V(n,(n==="f-de"?Me:$)+ne/te.seg))})}),a("f-onda").addEventListener("click",n=>{if(!te||n.target.closest(".cb-tope"))return;let C=a("f-onda").getBoundingClientRect();Y=Math.max(Me,Math.min($,(n.clientX-C.
left)/C.width*te.pico.length));let B=!!ee;ve(),la(),B&&O()});async function O(){if(!te)return;if(ee){ve(),la();return}let n=te;W||(W=await ue(n,n.tramos,{})),te===n&&((Y<Me||Y>=$-2)&&(Y=Me),Ne(W,Y*n.seg,$*n.seg,Ye(),C=>{
te===n&&(Y=C==null?Me:C/n.seg,la())}),la())}a("f-oye").onclick=O,a("f-desde").onclick=()=>te&&V("f-de",Y),a("f-hasta").onclick=()=>te&&V("f-a",Y),a("f-silen").onchange=n=>{te.p.silencio=n.target.checked,ve(),Ge(),i(),n.target.
checked&&(te.p.corte=null)},a("f-pareja").onchange=n=>{te.p.pareja=n.target.checked,ve(),la()},a("f-suena").onchange=n=>{te.p.suena=n.target.checked},a("f-mano").onchange=n=>{te.p.mano=n.target.checked},a("ficha").querySelectorAll(
"[data-tipo]").forEach(n=>{n.onclick=()=>{let C=a("f-nombre"),B=Ie(te.p);te.p.tipo=n.dataset.tipo,(!C.value.trim()||C.value===B)&&(C.value=Ie(te.p)),la()}}),a("f-nombre").oninput=n=>{te&&(te.p.titulo=n.target.value.trim())},
a("f-x").onclick=()=>ca(),window.addEventListener("resize",()=>{te&&Ee()}),a("f-guarda").onclick=()=>{te.p.titulo=a("f-nombre").value.trim()||Ie(te.p),je(te,Me,$,Ye())},a("f-baja").onclick=async()=>{let n=te,C=Ye(),B=Me,
ne=$;te.p.titulo=a("f-nombre").value.trim()||Ie(te.p),y(a("f-baja"),"Preparando…");try{let Z=await Ae(n,B,ne,C),d=document.createElement("a");d.href=URL.createObjectURL(Z),d.download=n.p.titulo.replace(/[\\/:*?"<>|]+/g,
" ").trim()+(n.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(d.href),6e4)}catch{e.contarle("No se pudo preparar el archivo. Intenta otra vez.")}y(a("f-baj\
a"),"Descargar")};let K=(n,C)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{if(e.cerrarHoja(),te&&te.p.id===n.id){let B=k;da(),await B.
borrar(n.id)}else await k.borrar(n.id);await aa(),C&&C()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>K(te.p),a("f-otra").onclick=()=>K(te.p,()=>{ga("grabar"),G()});async function je(n,C,B,ne){let Z=n.
p;if(He.has(Z.id)&&!He.get(Z.id).mal)return;let d={t:"Preparando el sonido…",n:0,mal:!1};He.set(Z.id,d),k.pieza(Z).catch(()=>{}),ve();let S="",ce=(pe,qe)=>{d.t=pe,d.n=qe,te&&te.p.id===Z.id&&la(),e.programas().pintar()};
ce(d.t,0);try{d.blob||(d.blob=await Ae(n,C,B,ne,Fe=>ce("Preparando el sonido… "+Math.round(Fe*100)+" %",Fe*.3)));let pe=e.programas(),qe=(B-C)*n.seg,Pe=await pe.subir({blob:d.blob,tipo:Z.tipo,titulo:Z.titulo,artista:H(
Z).artista,creada:Z.creada,ext:Z.f,segundos:qe,alir:(Fe,ze)=>ce(ze||"Subiendo a la radio… "+Math.round(Fe*100)+" %",.3+Fe*.7)});e.guardada({creada:Z.creada,id:Pe.id,s:qe}),Z.tipo==="jingle"&&(Z.suena&&await pe.entreCanciones(
Pe,!0).catch(()=>{S=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),Z.mano&&e.mesa().ponerSep({id:Pe.id,t:Z.titulo,a:"Tuyo",s:Math.round(qe),k:""}));let We=te&&te.p.id===Z.id;We&&da(),await k.borrar(Z.
id),He.delete(Z.id),await aa(),pe.guardado(Pe,Z,We&&!e.yo().aire,S)}catch(pe){d.mal=!0,ce(pe&&pe.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salv\
o aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),pe&&pe.cerrada&&e.programas().entrar()}}
let ke=0;async function aa(){let n=await k.piezas(),C=Date.now(),B=!1;for(let ne of n)if(ne.estado==="graba"&&!(u&&u.p.id===ne.id)){if(C-ne.late<2e4){clearTimeout(ke),ke=setTimeout(aa,21e3);continue}ne.estado="lista",ne.
cortada=B=!0,await k.pieza(ne).catch(()=>{})}return B&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),l=n.filter(ne=>ne.estado==="lista").sort((ne,Z)=>Z.creada-
ne.creada),e.programas().pintar(),ua(),l}function ga(n){m=n,document.getElementById("cb").dataset.para=n,a("para").querySelectorAll("[data-para]").forEach(C=>C.setAttribute("aria-pressed",String(C.dataset.para===n))),e.faltar(
""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(n=>{n.onclick=()=>ga(n.dataset.para)});function ua(){let n=u,C=a("g-pausa");if(C.hidden=!n,a("pausa").hidden=!n||!n.pausa||!n.lista,!n)return;let B=String(
n.pausa);C.dataset.cerrado!==B&&(C.dataset.cerrado=B,C.firstChild.innerHTML=n.pausa?o.punto:o.pausa),y(C.querySelector("b"),n.pausa?"Seguir":"Grabando"),y(C.querySelector("small"),n.pausa?"Llevas "+bn(Math.floor(h())):"T\
oca para pausar"),C.disabled=P||n.pausa&&!n.lista,a("g-dev").hidden=!n.quitado.length;let ne=a("g-oir");ne.dataset.va!==String(!!ee)&&(ne.dataset.va=String(!!ee),ne.innerHTML=(ee?o.pausa:o.play)+(ee?"Parar":"Oír el final"))}
a("g-pausa").onclick=()=>L(),a("g-dev").onclick=ye,a("pausa").querySelectorAll("[data-quita]").forEach(n=>{n.onclick=()=>X(Number(n.dataset.quita))}),a("g-oir").onclick=async()=>{let n=u;if(!n||!n.lista)return;if(ee){ve();
return}let C=await sa(n.p),B=C.pico.length,ne=Math.max(0,B-Math.round(8/C.seg)),Z=await ue(C,Do(C.tramos,ne,B),{});u===n&&n.pausa&&Ne(Z,0,1e9,0)},setInterval(()=>{if(u&&!u.pausa&&h()>al){let n=u;e.contarle("Llegaste a tr\
es horas: la grabación se cerró sola. Está a salvo.",!0),M().then(()=>{u===n&&Be(n)})}u&&u.lista&&Date.now()-u.latio>8e3&&(u.latio=u.p.late=Date.now(),k.pieza(Object.assign({},u.p)).catch(()=>{}))},1e3),aa(),ua();let L=()=>u&&
u.pausa?_():M();return{empezar:G,terminar:Qe,alternar:L,sale:we,vuelve:fe,corte:Re,refrescar:aa,dura:h,abrir:n=>{let C=l.find(B=>B.id===n);C&&ge(C)},borrar:K,para:()=>m,elegir:ga,graba:()=>!!u,enPausa:()=>!!u&&u.pausa,abierta:()=>!a(
"ficha").hidden,oyendo:()=>ee&&te?{t:a("f-nombre").value.trim()||"Tu grabación",alterna:O}:null,subiendo:()=>[...He.values()].some(n=>!n.mal),tecla:n=>n.key!=="Escape"||a("ficha").hidden?!1:(ca(),!0),piezas:()=>l.map(n=>({
id:n.id,t:n.titulo||Ie(n),creada:n.creada,s:(n.corte?n.corte[1]-n.corte[0]:hn(n.tramos))*wt(n.f,n.hz),cortada:!!n.cortada,trabajo:He.get(n.id)||null})),pintar:ua,_:()=>({para:m,va:u&&{f:u.p.f,hz:u.p.hz,n:u.tam.length,pausa:u.
pausa,lista:u.lista,tramos:u.p.tramos,mal:u.mal},z:te&&{a:Me,b:$,n:te.pico.length,gana:Ye(),volumen:jo(te.fuerza,te.seg,Me,$)},piezas:l.length,sinDisco:k.sinDisco()})}}var wr=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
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
Math.max(0,Math.ceil((p.length-f-u)/o)));for(let G=0;G<l.length;G++){let E=u+G*o,q=Math.floor(E),T=Math.round((E-q)*_n)*2*f,de=q-f+1,oe=0;for(let R=0;R<2*f;R++)oe+=p[de+R]*k[T+R];l[G]=oe}let b=u+l.length*o,U=Math.floor(b)-
f+1;return y=p.slice(U),u=b-U,l}}var jr=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),rl=[-1,-1,-1,-1,2,4,6,8];function Lr(e,a){let o=jr[e.i],w=(o>>3)+(a&4?o:0)+(a&2?o>>1:0)+(a&1?o>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+rl[a&7]))}function sl(e,a){let o=new Uint8Array(3+Math.ceil(e.length/2));new DataView(o.buffer).setInt16(0,a.v,!0),o[2]=a.i;for(let w=0;w<e.length;w++){
let f=jr[a.i],k=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,y=0;k<0&&(y=8,k=-k),k>=f&&(y|=4,k-=f),k>=f>>1&&(y|=2,k-=f>>1),k>=f>>2&&(y|=1),Lr(a,y),o[3+(w>>1)]|=w&1?y<<4:y}return o}function ll(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},o=new Float32Array((e.length-3)*2);for(let w=0;w<o.length;w++){let f=e[3+(w>>1)];Lr(a,w&1?f>>4:f&15),o[w]=a.v/32768}return o}var Sr=null,Ar=null,zr=e=>(Ar!==
e&&(Ar=e,Sr=e.audioWorklet.addModule(URL.createObjectURL(new Blob([wr],{type:"text/javascript"})))),Sr);async function Dr(e,a,o){await zr(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),f={v:0,i:0},k=!1,y=!1,u=null,m=!1,p=0,l=null,b=new Float32Array(0),U=()=>{l=qr(e.sampleRate,y&&!m?Xt:xo),b=new Float32Array(0)};return w.port.onmessage=({data:G})=>{if(!k||!l)return;let E=y&&!m,q=(E?Xt:xo)*On/1e3,
T=l(G),de=new Float32Array(b.length+T.length);de.set(b),de.set(T,b.length);let oe=0;for(;oe+q<=de.length;oe+=q){let R=de.slice(oe,oe+q);if(!E){o({opus:!1,datos:sl(R,f)});continue}(!u||u.state!=="configured")&&(u=new AudioEncoder(
{output:le=>{let F=new Uint8Array(le.byteLength);le.copyTo(F),k&&o({opus:!0,datos:F})},error:()=>{m=!0,U()}}),u.configure(Tr));let Q=new AudioData({format:"f32-planar",sampleRate:Xt,numberOfFrames:q,numberOfChannels:1,timestamp:p+=
On*1e3,data:R});u.encode(Q),Q.close()}b=de.slice(oe)},a.connect(w),w.connect(e.destination),{pon(G,E){G===k&&E===y||(y=E,k=G,G&&U(),w.port.postMessage(G))},quita(){k=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),u&&u.state!=="closed"&&u.close()}}}async function xr(e,a){await zr(e);let o=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},f=null,k=0;o.connect(a);let y=(u,m)=>{let p=(w[m]||
(w[m]=qr(m,e.sampleRate)))(u);o.port.postMessage(p,[p.buffer])};return{llega(u){if(!u.opus)return y(ll(u.datos),xo);typeof AudioDecoder=="function"&&((!f||f.state!=="configured")&&(f=new AudioDecoder({output:m=>{let p=new Float32Array(
m.numberOfFrames),l=m.sampleRate;m.copyTo(p,{planeIndex:0,format:"f32-planar"}),m.close(),y(p,l)},error:()=>{}}),f.configure({codec:"opus",sampleRate:Xt,numberOfChannels:1})),f.decode(new EncodedAudioChunk({type:"key",timestamp:k+=
On*1e3,data:u.datos})))},quita(){o.disconnect(),f&&f.state!=="closed"&&f.close()}}}var cl={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},ul=1500,dl=12e3;function fl(e,a){let o=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!o)return e;let w=o[1],
f=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),k=f.exec(e),y={};(k&&k[1]||"").split(";").forEach(m=>{let[p,l]=m.trim().split("=");p&&(y[p]=l)}),Object.assign(y,a);let u="a=fmtp:"+w+" "+Object.keys(y).map(m=>m+"="+y[m]).join("\
;");return k?e.replace(f,u):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+u)}var pl={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Pr(e){let a=new Map,o=new Map,w=new Set,f=i=>o.set(i.id,{aire:i.aire,vol:i.vol}),k=null,y=null,u=!1,m=0,p=0,l=0,b=!0,U=0,G=!1,E=!1,q=null,T="",de=0,oe=Array.
from(crypto.getRandomValues(new Uint8Array(8)),i=>i.toString(16).padStart(2,"0")).join(""),R=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",Q=i=>{y&&y.readyState===1&&y.send(JSON.stringify(i))},le=(i,V)=>Q({t:"r",a:i,
r:V}),F=()=>[...a.values()].filter(i=>i.dentro);function h(i){i&&k&&i.codigo===k.codigo&&y||(k=i,G=!1,M(),i&&P(),e.cambio())}function M(){clearTimeout(l);let i=y;if(y=null,u=!1,i){i.onclose=i.onmessage=null;try{i.close()}catch{}}}
async function P(i){if(clearTimeout(l),!k||(U=await Mr(),!k||y))return;let V;try{V=new WebSocket(R())}catch{return _()}y=V,V.binaryType="arraybuffer",p=Date.now(),V.onopen=()=>Q({t:"hola",soy:"cabina",codigo:k.codigo,llave:k.
llave,equipo:oe,toma:!!i,dentro:F().map(O=>O.id)}),V.onmessage=({data:O})=>{if(p=Date.now(),y!==V||O===".")return;if(typeof O!="string"){Ge(new Uint8Array(O));return}let K;try{K=JSON.parse(O)}catch{return}se(K)},V.onclose=
O=>{y===V&&(y=null,u=!1,!G&&k&&_(O.code===1012?250:0),e.cambio())}}let _=i=>{clearTimeout(l),l=setTimeout(P,i||Math.min(15e3,500*Math.pow(1.8,m++)))};function se(i){if(i.t==="hola")u=!0,m=0,b=i.pagina,ta(!0),ye="",F().forEach(
V=>{V.dicho=""}),e.cambio();else if(i.t==="gente")Be(i.gente);else if(i.t==="salio")ee(i.id,"se fue");else if(i.t==="pagina")b=i.si;else if(i.t==="r"){let V=a.get(i.de);V&&W(V,i.r||{})}else i.t==="no"&&(i.porque==="hay-o\
tra"||i.porque==="otra"?(G=!0,i.porque==="otra"&&[...a.keys()].forEach(V=>ee(V,""))):(k=null,e.vencida()),e.cambio())}let X=null,ye="",Qe=()=>F().length>0||e.yo().fase!=="lista";function ta(i){let V=Qe();(i||V!==X)&&(X=V,
Q({t:"ocupada",si:V}))}function Be(i){let V=new Set(i.map(O=>O.id));i.forEach(O=>{let K=a.get(O.id),je=!K,ke=o.get(O.id)||{aire:!0,vol:100};if(w.has(O.id)){if(O.dentro){Q({t:"saca",id:O.id});return}w.delete(O.id)}K||(K={
id:O.id,desde:Date.now(),dentro:!1,aire:ke.aire,vol:ke.vol,mic:!0,mano:!1,pantalla:!0,camara:!1,n:O.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,ms:0},a.set(O.id,K)),Object.assign(K,{n:O.n,nombre:O.
nombre,aparato:O.aparato,r:O.r,ausente:0}),O.dentro&&!K.dentro?fe(K):je&&e.llego(K)}),a.forEach(O=>{V.has(O.id)||(O.dentro?O.ausente||(O.ausente=Date.now()):a.delete(O.id))}),e.cambio()}function we(i){let V=a.get(i);if(!(!V||
V.dentro)){if(F().length>=4){e.lleno();return}w.delete(i),Q({t:"deja",id:i}),fe(V),e.cambio()}}function fe(i){i.dentro=!0,i.sin=Date.now(),e.motor(),ve(i),ta(),e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota(
"invitado-mic",{id:i.id,n:i.nombre,si:!1}),!i.pc&&(te(i),Ye())}function Re(i){u?Q({t:"saca",id:i}):w.add(i),o.delete(i),ee(i,"")}function ee(i,V){let O=a.get(i);if(O){if(a.delete(i),Ae(O),O.dentro){e.anota("invitado",{id:O.
id,n:O.nombre,si:!1}),e.anota("invitado-habla",{id:O.id,n:O.nombre,s:Math.round(O.hablo/1e3)}),O.dentro=!1,V&&e.seFue(O);let K=O.son;K&&(K.suave(K.vol,0,.05),setTimeout(()=>{[K.entra,K.grave,K.pareja,K.vol,K.puerta,K.fuera,
K.mezcla,K.limite].forEach(je=>{try{je.disconnect()}catch{}}),a.forEach(je=>{if(je.son)try{K.vol.disconnect(je.son.mezcla)}catch{}}),ge(O);try{e.nodos().maestro.disconnect(K.fuera)}catch{}try{e.nodos().intimo.disconnect(
K.mezcla)}catch{}K.velo&&(K.velo.srcObject=null)},300))}F().length||(q&&Ee(!1),E&&e.solo(O)),ta(),Ye(),e.cambio()}}function ve(i){if(i.son)return;let V=e.nodos(),{ctx:O}=V,K=i.son={entra:V.G(1),grave:O.createBiquadFilter(),
pareja:O.createDynamicsCompressor(),vol:V.G(i.vol/100),puerta:V.G(0),fuera:V.G(1),mezcla:V.G(1),limite:V.limitador(),mide:O.createAnalyser(),porPagina:V.G(1),porDirecto:V.G(1),suave:(je,ke,aa=.03)=>je.gain.setTargetAtTime(
ke,O.currentTime,aa)};K.grave.type="highpass",K.grave.frequency.value=80,K.pareja.threshold.value=-26,K.pareja.knee.value=14,K.pareja.ratio.value=3,K.pareja.attack.value=.005,K.pareja.release.value=.25,K.mide.fftSize=1024,
K.porDirecto.connect(K.entra),K.porPagina.connect(K.entra),K.entra.connect(K.grave),K.grave.connect(K.pareja),K.pareja.connect(K.vol),K.vol.connect(K.mide),K.vol.connect(K.puerta),K.puerta.connect(V.bus),K.vol.connect(V.
casa),V.maestro.connect(K.fuera),K.fuera.connect(K.mezcla),V.intimo.connect(K.mezcla),K.mezcla.connect(K.limite),a.forEach(je=>{je!==i&&je.son&&je.dentro&&(K.vol.connect(je.son.mezcla),je.son.vol.connect(K.mezcla))}),K.sale=
O.createMediaStreamDestination(),K.limite.connect(K.sale),Ne()}function Ne(){let i=e.nodos(),V=e.yo();i&&(F().forEach(O=>{let K=O.son;K&&(K.suave(K.puerta,O.aire&&!E?1:0,.015),K.suave(K.fuera,E?.3:1,.2))}),i.intimo.gain.
setTargetAtTime(E||V.fase==="lista"&&V.mudo?1:0,i.ctx.currentTime,.015),i.musica.gain.setTargetAtTime(E?.3:1,i.ctx.currentTime,.2))}function sa(i){E!==i&&(E=i,Ne(),e.anota("privado",{si:i}),Ye(),e.cambio())}function H(i,V){
let O=a.get(i);!O||O.aire===V||(O.aire=V,f(O),Ne(),e.anota("invitado-mic",{id:i,n:O.nombre,si:V}),Ye(),e.cambio())}function ue(i,V){let O=a.get(i);O&&(O.vol=V,f(O),O.son&&O.son.suave(O.son.vol,V/100))}function Ae(i){let V=i.
pc;if(i.pc=null,i.directo=!1,clearTimeout(i.reloj),i.reloj=0,V){V.onconnectionstatechange=V.ontrack=V.onicecandidate=null;try{V.close()}catch{}}if(i.src){try{i.src.disconnect()}catch{}i.src=null}i.cuadros=null,Ie(i)}function Ie(i){
let V=i.camara&&i.cuadros||null;i.imagen!==V&&(i.imagen=V,e.cambio())}function te(i){if(Ae(i),!i.dentro||!u)return;let V=i.intentos=i.intentos%9e3+1,O=i.son,K;try{K=new RTCPeerConnection(cl)}catch{return}i.pc=K,i.intento=
V,i.espera=[],i.lista=!1,i.naciste=Date.now(),K.onicecandidate=aa=>{aa.candidate&&i.pc===K&&le(i.id,{k:"camino",n:V,c:aa.candidate.toJSON()})},K.ontrack=({track:aa})=>{let ga=new MediaStream([aa]);if(aa.kind==="audio"){if(O.
velo||(O.velo=new Audio,O.velo.muted=!0),O.velo.srcObject=ga,O.velo.play().catch(()=>{}),i.src)try{i.src.disconnect()}catch{}i.src=e.nodos().ctx.createMediaStreamSource(ga),i.src.connect(O.porDirecto)}else i.cuadros=ga,Ie(
i)},K.onconnectionstatechange=()=>{if(i.pc!==K)return;let aa=K.connectionState;aa==="connected"?(clearTimeout(i.reloj),i.falla=0,Y(i,!0)):aa==="disconnected"?(Y(i,!1),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===
K&&K.connectionState!=="connected"&&te(i)},2500)):aa==="failed"&&(Y(i,!1),Me(i))};let je=K.addTransceiver(O.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[O.sale.stream]}),ke=K.addTransceiver("video",{direction:"\
sendrecv"});i.video=ke.sender,q&&ke.sender.replaceTrack(q.getVideoTracks()[0]).catch(()=>{}),K.createOffer().then(aa=>K.setLocalDescription(aa)).then(()=>{i.pc===K&&le(i.id,{k:"oferta",n:V,sdp:fl(K.localDescription.sdp,pl)})}).
catch(()=>Me(i)),$(je.sender,128e3,"high"),$(ke.sender,45e4,"low"),clearTimeout(i.reloj),i.reloj=setTimeout(()=>{i.pc===K&&K.connectionState!=="connected"&&Me(i)},dl)}function Me(i){clearTimeout(i.reloj),i.falla=(i.falla||
0)+1,i.reloj=setTimeout(()=>{a.get(i.id)===i&&i.dentro&&!i.directo&&te(i)},Math.min(6e4,1e3*Math.pow(2,i.falla)))}async function $(i,V,O){try{let K=i.getParameters();(!K.encodings||!K.encodings.length)&&(K.encodings=[{}]),
Object.assign(K.encodings[0],{maxBitrate:V,priority:O,networkPriority:O}),await i.setParameters(K)}catch{}}function Y(i,V){i.directo!==V&&(i.sin=Date.now()),i.directo=V;let O=i.son;O&&O.suave(O.porPagina,V?0:1,.04),Te(i),
e.cambio()}function He(i,V){i.sordo!==!!V&&(i.sordo=!!V,i.dentro&&i.sordo&&e.sordo(i))}function W(i,V){if(V.k==="respuesta"&&i.pc&&V.n===i.intento&&i.pc.signalingState==="have-local-offer"){let O=i.pc;O.setRemoteDescription(
{type:"answer",sdp:String(V.sdp)}).then(()=>{i.lista=!0,i.espera.splice(0).forEach(K=>O.addIceCandidate(K).catch(()=>{}))}).catch(()=>Me(i))}else if(V.k==="camino"&&i.pc&&V.n===i.intento)i.lista?i.pc.addIceCandidate(V.c).
catch(()=>{}):i.espera.length<60&&i.espera.push(V.c);else if(V.k==="otra")i.dentro&&Date.now()-(i.naciste||0)>2e3&&te(i);else if(V.k==="soy")i.mic=V.mic!==!1,He(i,V.sordo),i.mano=!!V.mano,i.camara=!!V.camara,Ie(i),i.dicho=
"";else if(V.k==="mic")i.mic=!!V.si,He(i,V.sordo);else if(V.k==="mano")i.mano=!!V.si,i.mano&&e.mano(i);else if(V.k==="camara")i.camara=!!V.si,Ie(i);else if(V.k==="pantalla")i.pantalla=!!V.si;else return;e.cambio()}function Te(i){
let V=i.dentro&&!i.directo&&Date.now()-i.sin>ul&&u&&b&&i.r>0&&U>0;i.porPagina=V,V&&!i.toma&&(i.toma=1,Dr(e.nodos().ctx,i.son.limite,({opus:O,datos:K})=>{y&&y.readyState===1&&y.bufferedAmount<12e3&&y.send(Cr({opus:O,n:i.n,
cuenta:i.cuenta=(i.cuenta||0)+1,datos:K}))}).then(O=>{i.toma=O,Te(i)},()=>{i.toma=null})),i.toma&&i.toma.pon&&i.toma.pon(!!V,U===2&&i.r===2)}function ge(i){i.toma&&i.toma.quita&&i.toma.quita(),i.suelta&&i.suelta.quita&&i.
suelta.quita(),i.toma=i.suelta=null}function Ge(i){let V=kr(i);if(!V)return;let O=null;a.forEach(K=>{K.n===V.n&&K.dentro&&(O=K)}),!(!O||!O.son)&&(O.trozos=(O.trozos||0)+1,O.trozoEn=Date.now(),O.suelta?O.suelta.llega&&O.suelta.
llega(V):(O.suelta=1,xr(e.nodos().ctx,O.son.porPagina).then(K=>{O.suelta=K},()=>{O.suelta=null})))}function Ye(){if(!u)return;let i=e.yo(),V=F(),O=i.fase==="aire"||i.fase==="volviendo"?"aire":i.fase==="graba"?"graba":"li\
sta";V.forEach(K=>{let je={k:"estado",r:U,fase:O,pausa:!!i.pausa,pronto:i.pronto||"",corte:i.fase==="volviendo",privado:E&&O!=="lista",titulo:i.titulo,tu:K.aire&&!E,yo:{nombre:i.habla||"",micro:!!i.flujo&&(!i.mudo||E||O===
"lista"),camara:!!q},gente:V.filter(aa=>aa!==K).map(aa=>({id:aa.id,nombre:aa.nombre,micro:aa.mic&&aa.aire}))},ke=JSON.stringify(je)+i.plazo;ke!==K.dicho&&(K.dicho=ke,le(K.id,Object.assign(je,{hace:i.hace,queda:i.queda})))})}
let da=new Float32Array(1024);function ca(){let i=Date.now(),V=!1;if(a.forEach(O=>{if(!O.dentro||!O.son)return;O.son.mide.getFloatTimeDomainData(da);let K=0;for(let ke of da)K+=ke*ke;O.db=10*Math.log10(K/da.length+1e-10),
O.db>-40&&(i-O.habla<500&&(O.hablo+=Math.min(200,i-O.habla)),O.habla=i),i-O.habla<900&&O.aire&&!E&&(V=!0)}),i-de>220&&a.size){de=i;let O=e.yo(),K=F().filter(ke=>i-ke.habla<350).map(ke=>ke.id);O.nivel>-40&&(!O.mudo||E||O.
fase==="lista")&&K.push("yo");let je=K.join();je!==T&&(T=je,F().forEach(ke=>le(ke.id,{k:"hablan",l:K.filter(aa=>aa!==ke.id)})),e.hablan(K))}return V}setInterval(()=>{if(y&&y.readyState===1)if(Date.now()-p>24e3)try{y.close()}catch{}else
Date.now()-p>9e3&&y.send(".");a.size&&(ta(),Ye(),Ne(),a.forEach(i=>{i.dentro&&(Te(i),i.ausente&&!i.directo&&Date.now()-i.ausente>45e3?ee(i.id,"se cortó"):!i.pc&&!i.reloj&&u&&te(i),i.directo&&i.pc&&Date.now()-(i.midio||0)>
3e3&&(i.midio=Date.now(),la(i)))}))},500);function la(i){i.pc.getStats().then(V=>{let O=0,K=0;V.forEach(je=>{if(je.type==="candidate-pair"&&je.nominated&&je.currentRoundTripTime&&(O=je.currentRoundTripTime/2),je.type==="\
inbound-rtp"&&je.kind==="audio"&&je.jitterBufferEmittedCount&&(K=je.jitterBufferDelay/je.jitterBufferEmittedCount),je.type==="inbound-rtp"&&je.kind==="audio"){let ke=je.packetsLost||0,aa=(je.packetsReceived||0)+ke;i.cuentas&&
aa>i.cuentas.t&&(i.pierde=(ke-i.cuentas.p)/(aa-i.cuentas.t)),i.cuentas={p:ke,t:aa}}}),i.ms=Math.round((O+K)*1e3)}).catch(()=>{})}async function Ee(i){return i?(q=await navigator.mediaDevices.getUserMedia({video:{facingMode:"\
user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),q.getVideoTracks()[0].onended=()=>Ee(!1)):(q&&q.getTracks().forEach(V=>V.stop()),q=null),F().forEach(V=>{V.video&&V.video.replaceTrack(q?q.getVideoTracks()[0]:
null).catch(()=>{})}),Ye(),e.cambio(),!0}return{pon:h,deja:we,saca:Re,aire:H,volumen:ue,ponPrivado:sa,ponCamara:Ee,medir:ca,traer:()=>{G=!1,M(),P(!0),e.cambio()},baja:i=>{let V=a.get(i);V&&(V.mano=!1,le(i,{k:"mano",si:!1}),
e.cambio())},recado:(i,V)=>(i?[i]:F().map(O=>O.id)).forEach(O=>le(O,{k:"recado",x:V})),cambio:()=>{Ne(),Ye(),ta()},cuentas:()=>{F().forEach(i=>{e.anota("invitado-habla",{id:i.id,n:i.nombre,s:Math.round(i.hablo/1e3)}),i.hablo=
0})},empieza:()=>{F().forEach(i=>{i.hablo=0,e.anota("invitado",{id:i.id,n:i.nombre,si:!0}),i.aire||e.anota("invitado-mic",{id:i.id,n:i.nombre,si:!1})}),E&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:F,privado:()=>E,
camara:()=>q,invitacion:()=>k,estado:()=>({puesta:u,otra:G,pagina:b,misabe:U}),_:()=>({puesta:u,otra:G,pagina:b,misabe:U,privado:E,equipo:oe,gente:[...a.values()].map(i=>({id:i.id,n:i.n,nombre:i.nombre,r:i.r,dentro:i.dentro,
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
  </div></div>`,Po=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function Ir(e){let{$:a,I:o,hoja:w,cerrarHoja:f,tapar:k,atras:y,motor:u}=e,m=($,Y)=>{$.textContent!==Y&&($.textContent=Y)},p="",l=!1,
b=null,U=!1,G=new Set,E=Pr({web:e.web,motor:u,nodos:e.nodos,yo:e.yo,anota:e.anota,cambio:()=>ee(),solo:$=>{b=null,E.ponPrivado(!1),e.yo().fase!=="lista"&&(e.silenciar(!0),e.contarle($.nombre+" salió. Tu micrófono sigue c\
errado: tócalo para hablar."))},hablan:$=>te($),llego:$=>{e.timbre(),!e.yo().flujo&&!E.dentro().length&&u(),ee()},lleno:()=>e.contarle("Ya hay cuatro invitados. Saca a uno para que entre otro."),seFue:$=>e.contarle($.nombre+
" salió del programa.",!0),mano:$=>{e.timbre(),e.contarle($.nombre+" pide la palabra.",!0)},sordo:$=>e.contarle("El micrófono de "+$.nombre+" dejó de dar sonido. Su página le dice cómo conectarlo otra vez."),vencida:()=>e.
contarle("El enlace de tus invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),q="",T=()=>a("habla").value.trim().slice(0,40),de=$=>(q=T(),q?Object.assign($,{quien:q}):$),oe=!1,R=()=>{oe||E.invitacion()||
(oe=!0,e.correo("invitacion",{ver:!0},6e4).then($=>{$&&$.codigo&&!E.invitacion()&&E.pon($)},()=>{}).then(()=>{oe=!1}))};async function Q($){if(!l){l=!0,le("Preparando tu enlace…");try{E.pon(await e.correo("invitacion",
de($?{cambiar:!0}:{}),9e3)),l=!1,le(),$&&e.hizo("invito","Cambió el enlace de los invitados")}catch(Y){l=!1,le(Y&&Y.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":Y&&
Y.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",Y&&/sesion|no/.test(Y.motivo)?"sesion":"red")}}}function le($,Y){
let He=E.invitacion(),W=!!He&&!$,Te=a("invita-e"),ge=a("invita-c"),Ge=a("invita-o"),Ye=a("invita-n"),da=a("invita-w");Te.dataset.tono=Y?"mal":W?"bien":"";let ca=$||(W?He.enlace.replace(/^https?:\/\//,""):"");if(Te.textContent!==
ca&&(Te.textContent=ca,W)){let V=ca.indexOf("/")+1;Te.textContent=ca.slice(0,V),Te.append(document.createElement("wbr"),ca.slice(V))}if(ge.disabled=!W&&!Y,da.hidden=!W,a("invita-b").dataset.uno=String(!W),m(ge,Y==="sesio\
n"?"Ir a «Mensajes»":Y?"Intentar otra vez":"Copiar el enlace"),ge.dataset.falla=Y||"",Ge.hidden=!W||!navigator.share,Ye.hidden=!W,!W)return;let la="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este en\
lace, escribe tu nombre y entra: "+He.enlace;da.href="https://wa.me/?text="+encodeURIComponent(la),da.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),Ge.onclick=()=>navigator.share({text:la}).catch(()=>{});
let Ee=new Date(He.vence);Ye.textContent="Sirve hasta el "+ml[Ee.getDay()]+" "+Ee.getDate()+" de "+bl[Ee.getMonth()]+". ";let i=document.createElement("button");i.type="button",i.className="cb-enlace",i.textContent="Camb\
iar el enlace",i.onclick=F,Ye.append(i)}function F(){let $=E.dentro().map(Y=>Y.nombre);if($.length){w("Ahora hay alguien contigo","<p></p><p>Mientras tanto nadie más entra sin que tú lo digas.</p>",[["Entendido",f,"fue\
rte"]]),a("hoja-c").firstChild.textContent="Si cambias el enlace, se le corta la conversación a "+Po($)+". Cámbialo cuando terminen.";return}w("¿Cambiar el enlace?","<p>El de ahora deja de servir: quien lo tenga ya no\
 podrá entrar.</p>",[["Dejarlo así",f,"",!0],["Sí, cambiarlo",()=>{f(),Q(!0)},"fuerte"]])}function h(){a("invita").hidden&&(a("invita").hidden=!1,k(!0),y.abrir(M),le(),a("invita-x").focus({preventScroll:!0}),E.invitacion()?
E.invitacion().vence-Date.now()<864e5&&!E.dentro().length?Q(!0):T()&&T()!==q&&e.correo("invitacion",de({}),2e4).catch(()=>{q=""}):Q())}function M(){a("invita").hidden||(a("invita").hidden=!0,y.cerrar(M),k(!1),a("a-inv").
focus({preventScroll:!0}))}a("a-inv").onclick=h,a("invita-x").onclick=M,a("invita-otra").lastElementChild.onclick=()=>{Ae=!1,E.traer()},a("invita-c").onclick=async()=>{let $=a("invita-c"),Y=$.dataset.falla;if(Y==="sesion"){
M(),e.aMensajes();return}if(Y){Q();return}let He=E.invitacion().enlace,W=!0;try{await navigator.clipboard.writeText(He)}catch{let ge=document.createElement("textarea");ge.value=He,ge.style.cssText="position:fixed;opacity\
:0",a("invita").append(ge),ge.select();try{W=document.execCommand("copy")}catch{W=!1}ge.remove()}m($,W?"Copiado":"No se pudo copiar"),W&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>m($,"Copiar el \
enlace"),1800)};let P=()=>E.gente().filter($=>!$.dentro&&!G.has($.id));function _($){u();let Y=E.gente().find(W=>W.id===$);if(!Y)return;E.deja($);let He=e.yo();He.flujo?(e.ecoDe(),U?e.contarle(Y.nombre+" ya está contigo.",
!0):(U=!0,e.contarle((He.fase==="aire"||He.fase==="graba"?Y.nombre+" ya está en el programa.":Y.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):e.contarle(Y.nombre+
" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let $=P()[0];$&&_($.id)},a("llega-no").onclick=()=>{let $=P()[0];$&&(G.add($.id),ee(),e.contarle($.nombre+" sigue esperando. Lo dej\
as pasar desde la lista de invitados.",!0))};function se($){if($!==E.privado())if($)b=e.yo().mudo,E.ponPrivado(!0),e.silenciar(!0);else{let Y=b;b=null,E.ponPrivado(!1),e.silenciar(!!Y)}}a("inv-priv").onclick=()=>se(!E.privado()),
a("secreto-no").onclick=()=>se(!1),a("inv-cam").onclick=async()=>{let $=a("inv-cam");$.disabled=!0;try{await E.ponCamara(!E.camara())}catch(Y){e.contarle(Y&&/NotAllowed|Security/.test(Y.name)?"El navegador no dio permiso\
 para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}$.disabled=!1,ee()};function X($){p=$,a("uno").hidden=!1,k(!0),y.abrir(ye),Be(),a("uno-x").focus({preventScroll:!0})}function ye(){
a("uno").hidden||(p="",a("uno").hidden=!0,y.cerrar(ye),k(!1))}let Qe=$=>{let Y=e.yo(),He=Y.fase==="aire"||Y.fase==="volviendo"||Y.fase==="graba";return{va:He,graba:Y.fase==="graba",sale:He&&$.aire&&!E.privado()}};function ta($){
let Y=Qe($);return!$.directo&&!$.porPagina?"Conectando el sonido…":!$.pantalla&&$.aparato==="telefono"?"Salió de la página un momento":$.sordo?"Su micrófono dejó de dar sonido":$.mic?$.aire?E.privado()?"Solo lo oye\
s tú":Y.sale?Y.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":Y.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Be(){if(!p)return;let $=E.gente().find(Ge=>Ge.id===
p);if(!$||!$.dentro){ye();return}m(a("uno-i"),we($.nombre)),m(a("uno-t"),$.nombre);let Y=$.directo?$.pierde>.06?"Su internet está fallando: puede oírse cortado.":$.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":$.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";m(a("uno-d"),ta($)+". "+Y);let He=a("uno-v");document.activeElement!==He&&(He.value=$.vol);let W=a("uno-m"),Te=$.
aire?"Cerrar su micrófono":"Abrir su micrófono",ge=$.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(W.dataset.t!==Te){W.dataset.t=Te,W.textContent=Te;let Ge=document.createElement("small");Ge.textContent=ge,W.append(Ge)}
W.setAttribute("aria-pressed",String(!$.aire))}a("uno-x").onclick=ye,a("uno-v").oninput=$=>E.volumen(p,Number($.target.value)),a("uno-m").onclick=()=>{let $=E.gente().find(Y=>Y.id===p);$&&E.aire(p,!$.aire),Be()},a("uno-a").
onclick=$=>{let Y=$.target.closest("button");if(!Y||Y.dataset.si)return;let He=Y.textContent;E.recado(p,He),Y.dataset.si="true",Y.textContent="Enviado",setTimeout(()=>{Y.textContent=He,delete Y.dataset.si},1600)},a("uno-\
s").onclick=()=>{let $=p,Y=E.gente().find(He=>He.id===$);Y&&(ye(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",f,"",!0],["Sí, sacar",()=>{f(),E.saca($)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le va a cerr\
ar la conversación a "+Y.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let we=$=>(Array.from(($||"").trim())[0]||"·").toUpperCase(),fe=new Map,Re=0,ee=()=>{if(Re)return;Re=1;let $=()=>{Re&&(Re=0,ue())};
document.hidden||requestAnimationFrame($),setTimeout($,document.hidden?30:250)};function ve($){let Y=document.createElement("li");Y.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true">\
</i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${yl}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><b\
utton type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[He,W,Te,ge]=Y.children,[Ge,Ye]=ge.children;return He.onclick=()=>{$.dentro&&X($.id)},W.onclick=()=>E.
baja($.id),Te.onclick=()=>E.aire($.id,!$.aire),Ge.onclick=()=>_($.id),Ye.onclick=()=>E.saca($.id),{li:Y,cuerpo:He,mano:W,mic:Te,espera:ge,video:He.children[1],cara:He.children[0],b:He.querySelector("b"),s:He.querySelector(
"small")}}let Ne=window.matchMedia("(min-width: 900px)"),sa=document.createComment(" invitados ");a("inv").before(sa);function H(){let $=a("inv"),Y=e.cb.querySelector(".cb-cuerpo");Ne.matches?$.parentNode!==Y&&Y.insertBefore(
$,Y.children[1]||null):$.previousSibling!==sa&&sa.after($),$.querySelectorAll("video").forEach(He=>{He.srcObject&&He.play().catch(()=>{})})}H(),Ne.addEventListener("change",()=>{H(),ee()});function ue(){let $=E.gente(),Y=e.
yo(),He=Y.fase==="aire"||Y.fase==="volviendo"||Y.fase==="graba",W=E.dentro(),Te=E.estado(),ge=E.privado();G.forEach(i=>{$.some(V=>V.id===i)||G.delete(i)}),a("inv").hidden=!$.length,e.cb.dataset.invitados=String(W.length),
e.cb.dataset.banda=String(!!$.length&&Ne.matches),e.cb.dataset.imagen=String(W.some(i=>i.imagen));let Ge=a("inv-l");Ge.dataset.n=String($.length),fe.forEach((i,V)=>{$.some(O=>O.id===V)||(i.li.remove(),fe.delete(V))}),$.sort(
(i,V)=>V.dentro-i.dentro||i.n-V.n).forEach((i,V)=>{let O=fe.get(i.id);O||(O=ve(i),fe.set(i.id,O)),Ge.children[V]!==O.li&&Ge.insertBefore(O.li,Ge.children[V]||null),m(O.b,i.nombre),m(O.cara,we(i.nombre)),m(O.s,i.dentro?ta(
i):"Quiere entrar"),O.li.dataset.dentro=String(i.dentro),O.li.dataset.sale=String(i.dentro&&Qe(i).sale),O.li.dataset.mal=String(i.dentro&&(!i.directo&&!i.porPagina||i.directo&&i.pierde>.06)),O.espera.hidden=i.dentro,O.mic.
hidden=!i.dentro,O.mano.hidden=!i.mano;let K=String(i.aire);O.mic.dataset.si!==K&&(O.mic.dataset.si=K,O.mic.innerHTML=i.aire?o.mic:o.micno),O.mic.setAttribute("aria-label",(i.aire?"Cerrar el micrófono de ":"Abrir el mic\
rófono de ")+i.nombre),O.cuerpo.setAttribute("aria-label",i.nombre+". "+O.s.textContent),O.cuerpo.disabled=!i.dentro;let je=i.dentro&&i.imagen;O.li.dataset.video=String(!!je),O.video.hidden=!je,O.cara.hidden=!!je,O.video.
srcObject!==(je||null)&&(O.video.srcObject=je||null,je&&O.video.play().catch(()=>{}))});let Ye=a("inv-priv");Ye.hidden=!He||!W.length||ge,a("inv-cam").hidden=!W.length,a("inv-cam").setAttribute("aria-pressed",String(!!E.
camara())),m(a("inv-cam").querySelector("span"),E.camara()?"Apagar tu cámara":"Que te vean");let da=P(),ca=a("llega");ca.hidden=!da.length||Te.otra,da.length&&m(ca.firstChild,da.length>1?da[0].nombre+" y "+(da.length-1)+
" más quieren entrar":da[0].nombre+" quiere entrar"),a("secreto").hidden=!ge,ge&&m(a("secreto").firstChild,Y.fase==="graba"?"Solo entre ustedes: no se graba lo que dicen":"Solo entre ustedes: los oyentes no los oyen"),a(
"invita-otra").hidden=!Te.otra;let la=a("a-inv-t"),Ee=E.invitacion();m(la,Te.otra?"Te esperan en tu otra Cabina abierta":W.length?"Está contigo "+Po(W.map(i=>i.nombre)):Ee?"Tu enlace está listo. Nadie ha llegado todavía":
"Hablan juntos, cada uno desde donde esté"),Be(),e.pintar(),Te.otra&&!Ae&&a("invita").hidden&&Ie()}let Ae=!1;function Ie(){e.yo().fase!=="lista"||!document.hasFocus()||(Ae=!0,w("Tus invitados están en otra pantalla","<\
p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",f],["Traerlos aquí",()=>{f(),Ae=!1,E.traer()},"fuerte"]]))}let te=$=>{fe.forEach((He,W)=>He.li.toggleAttribute(
"data-habla",$.includes(W)));let Y=E.dentro().filter(He=>$.includes(He.id)).map(He=>He.nombre);e.hablan(Y)},Me=$=>$.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(M(),!0):(ye(),!0);return["uno","invita"].forEach(
$=>a($).addEventListener("click",Y=>{Y.target===a($)&&($==="uno"?ye:M)()})),ee(),{mira:R,medir:E.medir,cambio:()=>{E.cambio(),ee()},empieza:()=>{G.clear(),E.empieza()},cuentas:E.cuentas,privado:E.privado,secreto:se,tecla:Me,
dentro:E.dentro,esperan:P,cuando:()=>E.privado()?0:Math.max(0,...E.dentro().filter($=>$.aire).map($=>$.habla||0)),acompanan:()=>!E.privado()&&E.dentro().some($=>$.aire&&Date.now()-$.habla<6e3),nombres:()=>Po(E.dentro().filter(
$=>$.aire).map($=>$.nombre)),abierta:()=>!a("invita").hidden||!a("uno").hidden,abrir:h,juntos:E,_:()=>Object.assign(E._(),{invitacion:!!E.invitacion(),esperan:P().length})}}var _o={hechos:4e3,oyentes:2e3,minutos:720},Ur=7*864e5;function El(){let e={programas:new Map,hechos:new Map},a=null,o=()=>a||(a=new Promise((f,k)=>{let y=indexedDB.open("af-diario",1);y.onerror=()=>k(y.error),y.onupgradeneeded=
()=>{["programas","hechos"].forEach(u=>y.result.createObjectStore(u,{keyPath:"clave"}))},y.onsuccess=()=>{let u=y.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),a=null},f(u)}}).catch(f=>{throw a=null,f})),
w=async(f,k,y)=>{let u=await o();return new Promise((m,p)=>{let l=u.transaction([f],k),b=y(l.objectStore(f));l.oncomplete=()=>m(b&&b.result),l.onabort=l.onerror=()=>p(l.error)})};return{pon:(f,k)=>w(f,"readwrite",y=>y.put(
k)).catch(()=>{e[f].set(k.clave,k)}),quita:(f,k)=>(e[f].delete(k),w(f,"readwrite",y=>y.delete(k)).catch(()=>{})),todos:async f=>{let k=[];try{k=await w(f,"readonly",y=>y.getAll())}catch{}return k.concat([...e[f].values()])}}}
var Vr=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),ht=e=>String(e||"").slice(0,160);function Br(e){let a=El(),o=null,w=null,f=0,k=0,y=0,u=0,m="",p=!1,l=null,b=()=>Date.
now()-o.empezo;function U(h,M){!o||o.hechos.length>=_o.hechos||o.hechos.push(M?[b(),h,M]:[b(),h])}let G=h=>({clave:h.clave,tipo:h.tipo,titulo:h.titulo,habla:h.habla,empezo:h.empezo,termino:h.termino,hechos:h.hechos,oyentes:h.
oyentes,minutos:Array.from(h.minutos,M=>(M||[0,0,0]).map(P=>Math.min(60,Math.round(P)))),aparato:h.aparato,grabacion:h.grabacion}),E=()=>{o&&(k=Date.now(),o.late=k,a.pon("programas",o))};async function q(h){y=Date.now();
try{return await e.correo("programa",G(h)),h.enviado=h.termino?h.termino:0,h.falla=0,!0}catch(M){return M&&M.motivo==="no"&&(h.falla=(h.falla||0)+1),!1}}function T(h,M){o={clave:Vr(),tipo:M,titulo:ht(h.titulo),habla:ht(h.
habla),empezo:h.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:o.titulo+"|"+
o.habla,caida:0,fuera:0,pausa:!1},m="",f=Date.now(),u=y=0,U("sale"),e.empieza(),E()}function de(){let h=o;if(e.cuentas(),oe(Object.assign(e.mira(),{cancion:null,fondo:null,fase:h.tipo==="vivo"?"aire":"graba",pausa:!1})),
U("termina",m?{porque:ht(m)}:null),h.termino=Date.now(),o=null,h.late=h.termino,h.termino-h.empezo<3e3){a.quita("programas",h.clave);return}a.pon("programas",h),l={clave:h.clave,ida:q(h).then(M=>(a.pon("programas",h),M))}}
function oe(h){let M=w,P=Date.now(),_=h.flujo&&!h.mudo;_!==M.mic&&(M.mic=_,U("mic",{si:_}));let se=h.cancion,X=se?(se.id||"")+"|"+se.t:"";if(X!==M.cancion&&(M.cancion&&!X&&U("cancion-fin"),M.cancion=X,se)){let ta={t:ht(se.
t)};se.a&&(ta.a=ht(se.a)),se.id&&!se.f&&(ta.id=String(se.id).slice(0,40)),se.s&&(ta.s=Math.round(se.s)),U("cancion",ta)}let ye=h.fondo?h.fondo.n:"";ye!==M.fondo&&(M.fondo=ye,ye?U("fondo",{t:ht(ye)}):U("fondo-fin")),h.efecto!==
M.efecto&&(M.efecto=h.efecto,U("voz",h.efecto?{t:ht(h.efecto)}:{}));let Qe=ht(h.titulo)+"|"+ht(h.habla);if(Qe!==M.titulo&&(M.titulo=Qe,o.titulo=ht(h.titulo),o.habla=ht(h.habla),U("titulo",{t:o.titulo,h:o.habla})),h.fase===
"volviendo"&&!M.caida)M.caida=P,M.cedio=h.cedida,U(h.cedida?"cede":"corte");else if(h.fase==="aire"&&M.caida){let ta=Math.round((P-M.caida)/1e3);M.caida=0,M.cedio?U("retoma"):U("vuelve",{s:ta})}h.fuera&&!M.fuera?(M.fuera=
P,U("fuera")):!h.fuera&&M.fuera&&(U("dentro",{s:Math.round((P-M.fuera)/1e3)}),M.fuera=0),h.pausa!==M.pausa&&(M.pausa=h.pausa,U(h.pausa?"pausa":"sigue"))}function R(){let h=Date.now(),M=e.mira(),P=M.fase==="aire"||M.fase===
"volviendo";if(!o)if(M.fase==="aire"||M.fase==="graba")T(M,M.fase==="graba"?"grabado":"vivo");else return;if(o.tipo==="vivo"?!P:M.fase!=="graba"){de();return}oe(M);let _=Math.min(3e3,h-f)/1e3,se=Math.floor(b()/6e4);if(f=
h,se>=0&&se<_o.minutos&&!M.pausa&&M.fase!=="volviendo"){let ye=o.minutos[se]||(o.minutos[se]=[0,0,0]);M.habla1&&(ye[0]+=_),M.suena&&(ye[1]+=_),M.ellos&&(ye[2]+=_)}let X=o.oyentes[o.oyentes.length-1];o.tipo==="vivo"&&M.oyentes!=
null&&h-u>(X&&X[1]!==M.oyentes?3e3:3e4)&&o.oyentes.length<_o.oyentes&&(u=h,o.oyentes.push([b(),M.oyentes])),h-k>5e3&&E(),h-y>(y?6e4:4e3)&&b()>4e3&&q(o)}let Q=0;function le(h,M,P){a.pon("hechos",{clave:Vr(),cuando:Date.now(),
que:h,texto:ht(M),datos:P||{}}),clearTimeout(Q),Q=setTimeout(F,2500)}async function F(){if(!p){p=!0;try{let h=await a.todos("hechos");for(let M=0;M<h.length;M+=100){let P=h.slice(M,M+100);try{await e.correo("hechos",{hechos:P})}catch(_){
if(!_||_.motivo!=="no"||Date.now()-P[0].cuando<Ur)break}for(let _ of P)await a.quita("hechos",_.clave)}for(let M of await a.todos("programas")){if(o&&M.clave===o.clave)continue;if(!M.termino){if(Date.now()-M.late<12e4)continue;
if(M.termino=M.late,M.hechos.push([M.termino-M.empezo,"termina",{porque:"Se cerró la página"}]),M.termino-M.empezo<3e3){await a.quita("programas",M.clave);continue}await a.pon("programas",M)}if(M.enviado){Date.now()-M.
termino>Ur&&await a.quita("programas",M.clave);continue}if(M.falla>4)continue;let P=await q(M);if(await a.pon("programas",M),!P)break}}finally{p=!1}}}return setTimeout(F,15e3),setInterval(F,5*6e4),window.addEventListener(
"online",()=>setTimeout(F,4e3)),window.addEventListener("pagehide",E),{tic:R,anota:U,hizo:le,async reporte(){R();let h=l;return h&&await Promise.race([h.ida,new Promise(M=>setTimeout(M,7e3))])?h.clave:""},porque:h=>{m=h},
clave:()=>o?o.clave:"",async guardada({creada:h,id:M,s:P}){let _=(await a.todos("programas")).filter(se=>se.tipo==="grabado"&&Math.abs(se.empezo-h)<2e4).sort((se,X)=>Math.abs(se.empezo-h)-Math.abs(X.empezo-h))[0];_&&(_.grabacion=
{id:M,s:Math.round(P)},await q(_),await a.pon("programas",_))},_:()=>({programa:o&&G(o),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:F})}}var Sl="11_Musica_subida",Hr="10_Programas/",Al=15,Tl=["lun","mar","mié","jue","vie","sáb","dom"],Ml=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Oo=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=\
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
let o=Math.floor(Math.random()*(a+1));[e[a],e[o]]=[e[o],e[a]]}return e};function Gr(e){let{$:a,I:o,hoja:w,cerrarHoja:f,tapar:k,atras:y,pide:u,limpiarTitulo:m}=e,p=(c,j)=>{c.textContent!==j&&(c.textContent=j)},l=(c,j,J)=>{
let ie=document.createElement(c);return j&&(ie.className=j),J!=null&&(ie.textContent=J),c==="button"&&(ie.type="button"),ie},b=(c,j,J)=>{let ie=l("button",J||"cb-suave",c);return ie.onclick=j,ie},U="nada",G=[],E=[],q=null,
T=!1,de=0,oe=null,R=0,Q=0,le=!1,F=c=>{let j=m(c&&(c.title||c.text)||""),J=m(c&&c.artist||"");return{t:j||J||"Sin nombre",a:j?J:""}},h=c=>Object.assign(F(c.song),{id:(/queue\/(\d+)/.exec(c.links&&c.links.self||"")||[])[1],
va:!!c.sent_to_autodj,s:Number(c.duration)||0,en:Number(c.played_at)||0,de:c.playlist||"",pedida:!!c.is_request}),M=c=>String(c.description||"").startsWith(Ot),P=()=>E.filter(c=>!M(c)&&c.source!=="remote_url");async function _(c){
if(U==="cargando")return;let j=U;U!=="lista"&&(U="cargando",Ea());try{let[J,ie,Ce]=await Promise.all([u("queue"),c||!E.length?u("playlists"):null,u("status").catch(()=>null)]);G=ct(J).map(h),ie&&(E=ct(ie)),T=!!Ce&&Ce.backendRunning===
!1,U="lista",Q=Date.now()}catch(J){U=J.cerrada?"cerrada":j==="lista"?"lista":"error"}Ea()}async function se(c){return q&&!c||(q=ct(await u("files")).filter(j=>j.id&&j.path).map(j=>{let J=F(j);return{id:j.id,path:j.path,t:J.
t,a:J.a,s:Number(j.length)||0,en:Number(j.uploaded_at||j.mtime)||0,l:(j.playlists||[]).map(ie=>ie.id),deCarpeta:(j.playlists||[]).filter(ie=>ie.folder).map(ie=>ie.id),q:Kt([j.title,j.artist,j.album].join(" "))}}).sort((j,J)=>j.
t.localeCompare(J.t,"es"))),q}let X=(c,j)=>(Ye()&&!n?la:n?pe:ta)(c,j);async function ye(c){if(le)return!1;le=!0;let j=!1;Ea();try{let J=await c();j=!0,J&&X(J)}catch(J){J.cerrada?(e.entrar(),X("Entra al panel de la radio \
y vuelve a intentar.",!0)):X(J.mia?J.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return le=!1,await _(!0),setTimeout(()=>{pa()||_()},9e3),j}let Qe=c=>Object.
assign(new Error(c),{mia:!0});function ta(c,j){if(window.innerWidth<900||!e.seVe()){e.contarle(c,!j);return}oe={t:c,mal:j},clearTimeout(R),R=setTimeout(()=>{oe=null,Ea()},12e3),Ea()}let Be=async c=>{let j=await u("files/\
batch",{method:"PUT",json:c});if(j&&j.success===!1)throw new Error((j.errors||[]).join(" "));return j},we=()=>{let c=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":c&&c.live&&c.live.is_live?c.live.streamer_name||
"otra persona":""},fe=()=>{let c=e.np();return c&&c.now_playing?Object.assign(F(c.now_playing.song),{de:c.now_playing.playlist||"",en:c.now_playing.played_at||0,s:c.now_playing.duration||0}):null},Re=()=>{let c=G.find(J=>J.
va),j=fe();return c?"«"+c.t+"»":j&&!we()?"«"+j.t+"»":""};function ee(c){return ye(async()=>{let j=we();return await Be({do:"queue",files:[c.path]}),e.hizo("cola","Puso «"+c.t+"» para que siguiera en la radio",{t:c.
t}),j==="yo"?"«"+c.t+"» suena cuando termines tu programa.":j?"«"+c.t+"» suena cuando termine el programa en vivo.":"«"+c.t+"» suena después de "+(Re()||"la que está sonando")+"."})}function ve(c){let j=fe();w("¿\
Ponerla ya?","<p></p>",[["No",f,"",!0],["Sí, ponerla ya",()=>{f(),ye(async()=>(await Be({do:"immediate",files:[c.path]}),e.hizo("puso","Puso «"+c.t+"» en la radio al momento",{t:c.t}),"«"+c.t+"» entra en unos segundo\
s."))},"fuerte"]]),a("hoja-c").firstChild.textContent=(j?"Se corta «"+j.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+c.t+"»."}function Ne(){let c=fe();w("¿Saltar esta ca\
nción?","<p></p>",[["Dejarla",f,"",!0],["Sí, saltarla",()=>{f(),ye(async()=>(await u("backend/skip",{method:"POST"}),e.hizo("salto",c?"Saltó «"+c.t+"»":"Saltó la canción que sonaba",c?{t:c.t}:{}),"Listo: en unos s\
egundos empieza la que sigue."))},"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(c?" «"+c.t+"»":"")+" para todos los oyentes y empieza "+(G[0]?"«"+G[0].t+"».":"la que sigue.")}let sa=c=>ye(async()=>(await u(
"queue/"+c.id,{method:"DELETE"}),e.hizo("quito","Quitó «"+c.t+"» de lo que venía en la radio",{t:c.t}),"«"+c.t+"» ya no viene.")),H=(c,j)=>ye(async()=>{let J=(await se()).filter(Je=>Je.l.includes(c.id));if(!J.length)
throw Qe("Esa lista todavía no tiene canciones.");let ie=c.order==="sequential"?J.slice().sort((Je,ia)=>Je.path.localeCompare(ia.path)):Cl(J),Ce=[],xe=0;if(c.order==="sequential"){let Je=ct(await u("playlist/"+c.id+"/qu\
eue").catch(()=>[])).map(ia=>J.find(ya=>ya.id===(ia.id||ia.media&&ia.media.id))).filter(Boolean);Je.length&&(ie=Je)}for(let Je of ie){if(Ce.length>=Al||xe>=j*60)break;Ce.length&&xe+Je.s>j*60+420||(Ce.push(Je),xe+=Je.s)}await Be(
{do:"queue",files:Ce.map(Je=>Je.path).reverse()}),e.hizo("cola","Puso «"+c.name+"» por "+Pt(xe)+" en la radio",{lista:c.name,n:Ce.length});let Ze=we();return"«"+c.name+"» suena "+Pt(xe)+" ("+ut(Ce.length)+"), "+(Ze?"\
cuando termine el programa en vivo.":"después de "+(Re()||"la que está sonando")+".")}),ue=c=>Yt(c%100===59?(c+41)%2400:c),Ae=c=>Jt(Math.floor(c/60)%24,c%60),Ie=c=>{let j=(c.days||[]).map(Number).sort(),J=j.join("");return(!j.
length||j.length===7?"todos los días":J==="12345"?"de lunes a viernes":J==="67"?"sábados y domingos":ot(j.map(ie=>(j.length>2?Tl:yt)[ie-1])))+", "+Yt(c.start_time)+" a "+ue(c.end_time)},te=c=>{let j=c.schedule_items||[],
J={once_per_x_songs:"cada "+ut(c.play_per_songs||0),once_per_x_minutes:"cada "+c.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[c.type];return[J,j.length?Ie(j[0])+(j.length>1?" y "+(j.length-1)+" más":""):
J?"":"todo el día"].filter(Boolean).join(" · ")};function Me(c,j){let J=c.filter(Ze=>Ze.is_enabled&&!Ze.is_jingle&&Number(Ze.num_songs)&&/^(default|once_per_hour)$/.test(Ze.type||"default")),ie=[];if(J.some(Ze=>(Ze.type||
"default")==="default"&&!(Ze.schedule_items||[]).length))return[];J.forEach(Ze=>(Ze.schedule_items||[]).forEach(Je=>{let ia=qt(Je.start_time),ya=qt(Je.end_time);zt(Je,j)&&ie.push(ya>ia?[ia,ya+1]:[ia,1440]),ya<=ia&&zt(Je,
j-1)&&ie.push([0,ya+1])}));let Ce=[],xe=0;return ie.sort((Ze,Je)=>Ze[0]-Je[0]).forEach(([Ze,Je])=>{Ze-xe>3&&Ce.push([xe,Ze]),xe=Math.max(xe,Je)}),1440-xe>3&&Ce.push([xe,1440]),Ce}let $=c=>c.some(([j,J])=>J-j>1435)?"en to\
do el día":ot(c.slice(0,4).map(([j,J])=>"de "+Ae(j)+" a "+Ae(J)));function Y(c,j,J){let ie=Lt(Ka(e.zona()).d),Ce=E.filter(Ze=>Ze!==c||j).map(Ze=>Ze===c?{...c,...j}:Ze),xe=[];for(let Ze=0;Ze<8&&!xe.length;Ze++){let Je=Me(
E,ie+Ze);xe=Me(Ce,ie+Ze).filter(([ia,ya])=>!Je.some(([qa,na])=>qa<=ia&&na>=ya))}return xe.length?new Promise(Ze=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{f(),Ze(J())}],["Dejarla como está",
()=>{f(),Ze(!1)},"fuerte"]]),a("hoja-c").firstChild.textContent=pt("Con ese cambio no suena nada "+$(xe))}):J()}let He=(c,j)=>{let J=()=>ye(async()=>(await u("playlist/"+c.id,{method:"PUT",json:{is_enabled:j}}),e.hizo("l\
ista",(j?"Encendió":"Apagó")+" la lista «"+c.name+"»",{lista:c.name,si:j}),j?"«"+c.name+"» ya entra en la radio.":"«"+c.name+"» ya no suena."));if(j&&!Number(c.num_songs)){X("Primero agrégale canciones.",!0);return}
j?J():Y(c,{is_enabled:!1},J)},W=c=>{let j=l("button","cb-emi-sw");return j.setAttribute("role","switch"),j.setAttribute("aria-checked",String(!!c.is_enabled)),j.setAttribute("aria-label","«"+c.name+"» encendida"),j.append(
l("i")),j.disabled=le,j.onclick=()=>He(c,!c.is_enabled),j},Te=0,ge=null,Ge=60,Ye=()=>!a("el").hidden,da=()=>E.find(c=>c.id===Te),ca=null;a("el-des").onclick=()=>{let c=ca;c&&ye(async()=>(await O(c.l,[c.x],!0),e.hizo("agr\
ego","Devolvió «"+c.x.t+"» a la lista «"+c.l.name+"»",{t:c.x.t,lista:c.l.name}),"«"+c.x.t+"» está otra vez en esta lista."))};function la(c,j){let J=a("el-dice");p(J,c),J.dataset.tono=j?"mal":"bien",ca=null,a("el\
-des").hidden=!0}function Ee(c){Te=c,ge=null,Ge=60,la(""),a("el").hidden=!1,k(!0),y.abrir(i),a("el-c").scrollTop=0,K(),a("el-x").focus({preventScroll:!0}),se().then(K,()=>{})}function i(){a("el").hidden||(a("el").hidden=
!0,Te=0,ca=null,a("el-des").hidden=!0,De(),k(!1),y.cerrar(i),Ea())}let V=(c,j,J)=>Y(c,{schedule_items:j},()=>ye(async()=>{let ie={schedule_items:j.map(xe=>({...xe,start_date:xe.start_date||null,end_date:xe.end_date||null,
days:(xe.days||[]).map(Number)}))};if(j.length||(ie.backend_options=(c.backend_options||[]).filter(xe=>xe!=="interrupt")),await u("playlist/"+c.id,{method:"PUT",json:ie}),((await u("playlist/"+c.id)).schedule_items||[]).
length!==j.length)throw Qe("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Cambió las horas de «"+c.name+"»: "+(j.length?ot(j.map(Ie)):"todo el día"),{lista:c.name}),J}));async function O(c,j,J){
let ie=new Map;j.filter(Ce=>!Ce.deCarpeta.includes(c.id)).forEach(Ce=>{let xe=Ce.l.filter(Je=>Je!==c.id&&!Ce.deCarpeta.includes(Je)).concat(J?[c.id]:[]),Ze=xe.sort().join();ie.has(Ze)||ie.set(Ze,{q:xe,f:[]}),ie.get(Ze).f.
push(Ce)});for(let{q:Ce,f:xe}of ie.values())await Be({do:"playlist",files:xe.map(Ze=>Ze.path),playlists:Ce}),xe.forEach(Ze=>{Ze.l=Ce.concat(Ze.deCarpeta.filter(Je=>!Ce.includes(Je)))})}function K(){let c=da();if(!c||a("e\
l").hidden){!c&&Ye()&&i();return}let j=a("el-c"),J=j.scrollTop,ie=c.schedule_items||[];p(a("el-t"),c.name),j.textContent="";let Ce=l("p","cb-el-a");Ce.append(l("span","",c.is_enabled?"Encendida: entra en la radio":"Apaga\
da: no suena"),W(c)),j.append(Ce);let xe=l("div","cb-el-s");xe.append(l("h3","","Ponerla ahora por un rato"));let Ze=l("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([I,me])=>{let Ke=b(me,()=>H(c,I));Ke.disabled=
le||!Number(c.num_songs),Ze.append(Ke)}),xe.append(Ze),c.is_jingle||j.append(xe);let Je=l("div","cb-el-s");if(Je.append(l("h3","","Cuándo suena")),c.type!=="default")Je.append(l("p","cb-nota",pt("Suena "+te(c))));else{let I=l(
"div","cb-tres cb-dos-t");if([["Todo el día",()=>{ie.length?w("¿Que suene todo el día?","<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",f],["Sí",()=>{f(),ge=null,V(c,[],"Ahora suena todo el dí\
a.")},"fuerte"]]):(ge=null,K())},!ie.length&&!ge],["A ciertas horas",()=>{ie.length||(ge=ge||je(),K())},!!ie.length||!!ge]].forEach(([me,Ke,wa])=>{let ka=b(me,Ke,"");ka.setAttribute("aria-pressed",String(wa)),I.append(ka)}),
Je.append(I),ie.length){let me=l("ul","cb-el-h");ie.forEach((Ke,wa)=>{let ka=l("li"),$a=l("button","cb-redondo");$a.innerHTML=o.quitar,$a.setAttribute("aria-label","Quitar "+Ie(Ke)),$a.disabled=le,$a.onclick=()=>{ie.length===
1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes apagarla.</p>",[["Dejarla",f],["Que suene todo el día",()=>{f(),V(c,[],"Ahora suena todo el día.")}]]):V(c,ie.filter((Ya,at)=>at!==
wa),"Listo: ya no suena a esa hora.")};let Da=Ie(Ke);ka.append(l("span","",Da.charAt(0).toUpperCase()+Da.slice(1)),$a),me.append(ka)}),Je.append(me)}ge?Je.append(ke(c,ie)):ie.length&&Je.append(b("Agregar otras horas",()=>{
ge=je(),K()}))}j.append(Je);let ia=q?q.filter(I=>I.l.includes(c.id)):null,ya=l("div","cb-el-s");ya.append(l("h3","","Canciones"+(ia?" ("+ia.length+")":"")));let qa=l("div","cb-dos"),na=b("",()=>qe(c)),r=b("",()=>v(c.id));
na.innerHTML=o.mas+"Agregar",r.innerHTML=Nn.sube+"Subir de mi equipo",qa.append(na,r),ya.append(qa);let A=l("ul","cb-el-m");ia?ia.length?ia.slice(0,Ge).forEach(I=>{let me=l("button","cb-redondo");me.innerHTML=o.quitar,me.
setAttribute("aria-label","Quitar «"+I.t+"» de la lista"),me.disabled=le||I.deCarpeta.includes(c.id),me.onclick=()=>ye(async()=>(await O(c,[I],!1),e.hizo("quito","Quitó «"+I.t+"» de la lista «"+c.name+"»",{t:I.t,lista:c.
name}),"«"+I.t+"» ya no está en esta lista. Sigue guardada en la radio.")).then(Ke=>{Ke&&Te===c.id&&(ca={l:c,x:I},a("el-des").hidden=!1)}),A.append(We(I,me))}):A.append(l("li","cb-vacio","Todavía no tiene canciones.")):
A.append(l("li","cb-vacio","Trayendo sus canciones…")),ya.append(A),ia&&ia.length>Ge&&ya.append(b("Ver más",()=>{Ge+=100,K()})),j.append(ya);let D=l("p","cb-el-f"),be=b("Cambiar el nombre",()=>ga(c),"cb-enlace"),x=b("\
Borrar la lista",()=>L(c),"cb-enlace");D.append(be,x),j.append(D),j.scrollTop=J}let je=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});function ke(c,j){let J=l("div","cb-el-n"),ie=l("div","cb-dias");ie.setAttribute("role",
"group"),ie.setAttribute("aria-label","Qué días"),yt.forEach((r,A)=>{let D=b(r.slice(0,2).replace(/^./,be=>be.toUpperCase()),()=>{ge.d=ge.d.includes(A+1)?ge.d.filter(be=>be!==A+1):ge.d.concat([A+1]),D.setAttribute("ari\
a-pressed",String(ge.d.includes(A+1))),na()},"");D.setAttribute("aria-pressed",String(ge.d.includes(A+1))),D.setAttribute("aria-label",r),ie.append(D)});let Ce=l("div","cb-dos"),xe=(r,A)=>{let D=l("label","",r),be=l("inp\
ut");return be.type="time",be.value=ge[A],be.oninput=be.onchange=()=>{ge[A]=be.value,na()},D.append(be),D};Ce.append(xe("Empieza","de"),xe("Termina","a"));let Ze=r=>{let[A,D]=String(r||"").split(":").map(Number);return isNaN(
A)||isNaN(D)?null:A*100+D},Je=()=>({start_time:Ze(ge.de),end_time:Ze(ge.a),start_date:null,end_date:null,days:ge.d.length===7?[]:ge.d.slice().sort()}),ia=l("p","cb-frase"),ya=l("div","cb-dos"),qa=b("Guardar",()=>{let r=Je();
V(c,j.concat([r]),pt("Listo: suena "+Ie(r))).then(A=>{A&&(ge=null,K())})},"cb-fuerte"),na=()=>{let r=Je(),A=ge.d.length?r.start_time==null||r.end_time==null?"Elige las dos horas.":r.start_time===r.end_time?"Empieza y ter\
mina a la misma hora.":"":"Elige al menos un día.";p(ia,A||pt("Suena "+Ie(r)+(r.end_time<r.start_time?" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),ia.dataset.tono=A?"ojo":"",qa.disabled=le||!!A};
return ya.append(b("Cancelar",()=>{ge=null,K()}),qa),J.append(ie,Ce,ia,ya),na(),J}function aa(c,j,J){w(c,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",f],["Guarda\
r",()=>{let Ce=a("nuevo").value.trim();Ce&&(f(),J(Ce))},"fuerte"]]);let ie=a("nuevo");ie.value=j,ie.focus({preventScroll:!0})}let ga=c=>aa("Cambiar el nombre",c.name,j=>ye(async()=>(await u("playlist/"+c.id,{method:"PUT",
json:{name:j}}),e.hizo("lista","La lista «"+c.name+"» ahora se llama «"+j+"»",{lista:j}),"Ahora se llama «"+j+"»."))),ua=()=>aa("Crear una lista","",c=>ye(async()=>{let j=await u("playlists",{method:"POST",json:{name:c,
description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","\
Creó la lista «"+c+"»",{lista:c}),await _(!0);let J=E.find(ie=>j&&ie.id===j.id)||E.filter(ie=>ie.name===c).pop();return J&&Ee(J.id),"«"+c+"» está creada y apagada. Agrégale canciones y enciéndela."})),L=c=>{w("¿B\
orrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, borrarla",()=>{f(),Y(c,null,()=>ye(async()=>(await u("playlist/"+c.id,{method:"DELETE"}),e.hizo("\
borro","Borró la lista «"+c.name+"»",{lista:c.name}),q=null,i(),"La lista «"+c.name+"» se borró.")))}],["No borrarla",f,"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+c.name+"»"+(Number(c.num_songs)?
", con "+ut(Number(c.num_songs)):"")+" y sus horas."},n=!1,C=0,B="",ne=0,Z=new Set,d=80,S=!1,ce=!1;function pe(c,j){let J=a("eb-dice");p(J,c),J.dataset.tono=j?"mal":"bien"}function qe(c,j,J){n=!0,S=!!j,ce=!!J,C=c?c.id:0,
B="",ne=0,Z.clear(),d=80,a("eb-q").value="",p(a("eb-t"),c?"Agregar a «"+c.name+"»":S?"Almacén de música":"Poner otra"),pe(""),a("eb").hidden=!1,k(!0),y.abrir(Pe),Fe(),a("eb-l").scrollTop=0,(e.movil?a("eb-x"):a("eb-q")).
focus({preventScroll:!0}),se(!c).then(Fe,ie=>{ie.cerrada?(Pe(),e.entrar()):pe("No se pudieron traer las canciones. Revisa el internet.",!0)})}function Pe(){a("eb").hidden||(a("eb").hidden=!0,n=!1,De(),k(!1),y.cerrar(Pe))}
function We(c,...j){let J=l("li"),ie=l("button","cb-redondo cb-oir"),Ce=ze(c),xe=l("span","cb-emi-c");return ie.innerHTML=Ce?o.pausa:o.play,Ce&&ie.classList.add("on"),ie.setAttribute("aria-label",(Ce?"Parar «":"Oír solo\
 tú «")+c.t+"»"),ie.onclick=()=>Le(c),xe.append(l("b","",c.t),l("small","",[c.a,Gt(c.s)].filter(Boolean).join(" · "))),J.append(ie,xe,...j),J}function Fe(){if(!n)return;let c=a("eb-l"),j=a("eb-g"),J=c.scrollTop;if(j.
textContent=c.textContent="",!q){c.append(l("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ie=E.find(r=>r.id===C),Ce=S?q.filter(r=>!r.path.startsWith(Hr)):q,xe=r=>Ce.filter(A=>A.l.includes(r)).length;
[["","Todas",Ce.length]].concat(S?[["nuevas","Últimas",Math.min(40,Ce.length)],["sueltas","Sin lista",Ce.filter(r=>!r.l.length).length]].filter(r=>r[2]):[]).concat(P().filter(r=>r.id!==C).map(r=>[r.id,r.name,xe(r.id)]).
filter(r=>r[2])).forEach(([r,A,D])=>{let be=b(A+" "+D,()=>{B=r,d=80,c.scrollTop=0,Fe()},"");be.setAttribute("aria-pressed",String(B===r)),j.append(be)});let Ze=Kt(a("eb-q").value).split(/\s+/).filter(Boolean),Je=B==="nue\
vas"?Ce.slice().sort((r,A)=>A.en-r.en||A.id-r.id).slice(0,40):Ce,ia=Je.filter(r=>(!B||B==="nuevas"||(B==="sueltas"?!r.l.length:r.l.includes(B)))&&Ze.every(A=>r.q.includes(A)));if(ia.slice(0,d).forEach(r=>{if(ce){let I=Z.
has(r.id),me=l("button","cb-redondo cb-emi-mar cb-emi-fuera");me.innerHTML=I?o.bote:"",me.setAttribute("aria-pressed",String(I)),me.setAttribute("aria-label",(I?"No eliminar":"Elegir")+" «"+r.t+"»"),me.onclick=()=>{I?Z.
delete(r.id):Z.add(r.id),Fe()},c.append(We(r,me));return}if(ie){let I=r.l.includes(ie.id),me=Z.has(r.id),Ke=l("button","cb-redondo cb-emi-mar");Ke.innerHTML=I||me?o.bien:o.mas,Ke.disabled=I,Ke.setAttribute("aria-pressed",
String(I||me)),Ke.setAttribute("aria-label",I?"Ya está en la lista":(me?"Quitar":"Agregar")+" «"+r.t+"»"),Ke.onclick=()=>{me?Z.delete(r.id):Z.add(r.id),Fe()},c.append(We(r,Ke));return}let A=ne===r.id,D=We(r),be=D.children[1],
x=b("",()=>{ne=A?0:r.id,Fe()},"cb-emi-c");if(x.append(...be.childNodes),x.setAttribute("aria-expanded",String(A)),be.replaceWith(x),c.append(D),A){let I=l("div","cb-emi-o"),me=b("Que siga",()=>ee(r),"cb-fuerte"),Ke=b("Po\
nerla ya",()=>ve(r));if(me.disabled=Ke.disabled=le,I.append(me),we()||I.append(Ke),D.append(I),D.dataset.elegida="true",S){let wa=l("div","cb-emi-mas"),ka=b("Cambiar el nombre",()=>ea(r)),$a=ma(r,"Descargar","cb-suave"),
Da=b("",()=>ra([r]),"cb-suave cb-emi-borra");Da.innerHTML=o.bote+"Eliminar de la radio",ka.disabled=Da.disabled=le,wa.append(ka,$a,Da),D.append(wa)}}}),ia.length>d){let r=l("li");r.append(b("Ver más",()=>{d+=100,Fe()})),
c.append(r)}ia.length||c.append(l("li","cb-vacio","No hay ninguna con ese nombre.")),c.scrollTop=J;let ya=Z.size,qa=a("eb-ok"),na=a("eb-var");p(qa,ie&&ya?"Agregar "+ya:ce&&ya?"Eliminar "+ya:"Listo"),qa.classList.toggle("\
cb-peligro",ce&&ya>0),na.hidden=!S,na.setAttribute("aria-pressed",String(ce)),p(na,ce?"Dejar de elegir":"Elegir varias"),ce?pe(ya?"":"Marca las que quieras eliminar."):S?a("eb-dice").textContent||pe("Toca una para ver qu\
é puedes hacer."):ie?pe(ya?"":"Toca el + de las que quieras."):a("eb-dice").textContent||pe("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{d=80,a("eb-l").scrollTop=0,Fe()},a("eb-x").onclick=Pe,a("eb-var").
onclick=()=>{ce=!ce,Z.clear(),ne=0,pe(""),Fe()},a("eb-ok").onclick=()=>{if(ce&&Z.size){ra([...Z].map(J=>q.find(ie=>ie.id===J)).filter(Boolean));return}let c=E.find(J=>J.id===C),j=[...Z].map(J=>q.find(ie=>ie.id===J)).filter(
Boolean);Pe(),c&&j.length&&ye(async()=>(await O(c,j,!0),e.hizo("lista","Agregó "+ut(j.length)+" a la lista «"+c.name+"»",{lista:c.name,n:j.length}),j.length===1?"«"+j[0].t+"» ya está en la lista.":"Se agregaron "+ut(
j.length)+"."))};let ze=c=>e.oir().es("c"+c.id)&&e.oir().suena();function De(){let c=e.oir(),j=c.va();j&&j.k[0]==="c"&&c.parar()}function Le(c){let j=e.oir();if(ze(c)){j.parar();return}j.tocar({k:"c"+c.id,t:c.t,a:c.a,u:"\
/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",s:c.s})}let oa=0;function s(c,j){let J=new Map;return c&&j.filter(ie=>ie.l.includes(c.id)).forEach(ie=>{let Ce=ie.path.split("/").slice(0,-1).join("/");Ce&&J.set(Ce,(J.
get(Ce)||0)+1)}),[...J].sort((ie,Ce)=>Ce[1]-ie[1]).map(ie=>ie[0])[0]||Sl}function v(c){oa=c||0,a("emi-file").value="",a("emi-file").click()}let N=c=>{qe(null,!0,c),E.length||_(!0)};async function ae(c,j,J,ie){if(!E.length){
if(X("Mirando tus listas…"),await _(!0),e.faltar(""),U==="cerrada"){e.entrar();return}if(!E.length){X("No se pudo mirar la radio. Revisa el internet e intenta otra vez.",!0);return}}if(e.yo().fase!=="lista"&&!he){w(e.yo().
fase==="graba"?"Estás grabando":"Estás al aire","<p>Subir música usa tu internet, y tu voz se puede cortar. Es mejor hacerlo cuando termines.</p>",[["Cuando termine",f,"",!0],["Subirla ahora",()=>{he=!0,f(),ae(c,j,J,ie)}]]);
return}he=!1;let Ce=P().filter(Je=>!Je.is_jingle).sort((Je,ia)=>ia.is_enabled-Je.is_enabled);w(c,'<p></p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",f],[J,()=>{let Je=Number(a("aqui").value)||0;f(),ie(
Je)},"fuerte"]]),a("hoja-c").firstChild.textContent=j;let xe=a("aqui");Ce.forEach(Je=>{let ia=l("option","",Je.name+(Je.is_enabled?"":" (apagada)"));ia.value=Je.id,xe.append(ia)});let Ze=l("option","","Ninguna por ahora");
Ze.value=0,xe.append(Ze)}let he=!1,Ue=()=>ae("Añadir música a la radio","Queda guardada en la radio. Elige a qué lista va: así se sabe cuándo suena. Puedes añadir varias a la vez.","Elegir las canciones",v),re=(c,j)=>ae(
c.length===1?"Guardarla en la radio":"Guardarlas en la radio","Queda"+(c.length===1?"":"n")+" en el almacén de la radio, para usarla"+(c.length===1?"":"s")+" cuando quieras y desde cualquier equipo. Elige a qué lista va"+
(c.length===1?"":"n")+".","Guardar",J=>Ve(c,J).then(j));a("emi-file").onchange=()=>{let c=[...a("emi-file").files];c.length&&Ve(c,oa)};let Oe=0;async function Ve(c,j){let J=new Map,ie=c.filter(xe=>(/^audio\//.test(xe.type)||
Ml.test(xe.name))&&xe.size<314572800),Ce=E.find(xe=>xe.id===j);return ie.length?(Oe++,await ye(async()=>{let xe=s(Ce,await se()),Ze=Object.assign([],{nombres:new Set}),Je=[];for(let[ya,qa]of ie.entries()){let na=ie.length>
1?" ("+(ya+1)+" de "+ie.length+")":"",r=qa.name.lastIndexOf("."),A=qa.name.slice(0,r).normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",D=qa.name.slice(r).toLowerCase(),be="Subiendo «"+A.slice(0,
60)+"»"+na,x=Wt(A)+D;for(let I=2;q.some(me=>me.path===xe+"/"+x)||Ze.nombres.has(x);I++)x=Wt(A)+"-"+I+D;Ze.nombres.add(x),X(be+"…");try{await e.enviar(qa,xe,x,(wa,ka)=>X(ka||be+"… "+Math.round(wa*100)+" %"));let I=null;
for(let wa=0;wa<6&&!I;wa++)wa&&await Ro(700*wa),I=await e.buscar(xe,x);if(!I)throw new Error("no aparece");let me=String(I.media.title||""),Ke=A.split(/\s+[-–]\s+/);(!me||Wt(me.replace(/\.\w{2,5}$/,""))===x.slice(0,-D.
length))&&await u("file/"+I.media.id,{method:"PUT",json:Ke.length>1?{title:Ke.slice(1).join(" - "),artist:Ke[0]}:{title:A}}).catch(()=>{}),Ze.push(I.media.id),J.set(qa,I.media.id)}catch(I){if(I.cerrada)throw I;Je.push(qa.
name)}}if(!Ze.length)throw Qe("No se pudo subir. Revisa el internet e intenta otra vez.");let ia=(await se(!0)).filter(ya=>Ze.includes(ya.id));return J.forEach((ya,qa)=>J.set(qa,ia.find(na=>na.id===ya))),Ce&&await O(Ce,ia,
!0),e.mesa().refrescar(),e.hizo("subio","Subió "+ut(Ze.length)+(Ce?" a la lista «"+Ce.name+"»":""),{n:Ze.length,lista:Ce?Ce.name:""}),(Ze.length===1?"«"+(ia[0]?ia[0].t:"La canción")+"» ya está en la radio":"Ya est\
án en la radio "+ut(Ze.length))+(Ce?", en «"+Ce.name+"»."+(Ce.is_enabled?"":" Esa lista está apagada: enciéndela para que suene."):".")+(Je.length?" No se pudo con "+ut(Je.length)+".":"")}),Oe--,J):(X("Eso no es mús\
ica que la radio pueda tocar. Prueba con un MP3.",!0),J)}let ma=(c,j,J)=>{let ie=l("a",J||"cb-enlace",j);return ie.href="/api/station/"+e.CFG.shortcode+"/file/"+c.id+"/play",ie.download=(Wt(c.t)||"cancion")+(/\.\w{2,5}$/.
exec(c.path)||[".mp3"])[0],ie};function ea(c){w("Cambiar el nombre",'<label>Canción<input id="cb-nuevo" type="text" maxlength="120" autocomplete="off"></label><label>Quién la canta<input id="cb-nuevo2" type="text" maxlen\
gth="120" autocomplete="off"></label>',[["Cancelar",f],["Guardar",()=>{let j=a("nuevo").value.trim(),J=a("nuevo2").value.trim();j&&(f(),ye(async()=>(await u("file/"+c.id,{method:"PUT",json:{title:j,artist:J}}),await se(!0),
e.mesa().renombrar(c.id,j),"Ahora se llama «"+j+"».")))},"fuerte"]]),a("nuevo").value=c.t,a("nuevo2").value=c.a,a("nuevo").focus({preventScroll:!0})}function ra(c){if(!c.length||le)return;if(!E.length){X("Espera un mom\
ento: se está mirando la radio.",!0);return}let j=new Set(c.map(x=>x.id)),J=c.length===1?c[0]:null,ie=q.filter(x=>!j.has(x.id)),Ce=(x,I)=>Kt(x.t)===Kt(I.t)&&Kt(x.a)===Kt(I.a),xe=x=>ie.some(I=>Ce(I,x)),Ze=new Set(E.filter(
x=>x.is_enabled&&!x.is_jingle).map(x=>x.id));if(!ie.some(x=>x.l.some(I=>Ze.has(I)))){w("No se puede eliminar","<p>La radio se quedaría sin música y en silencio. Añade otra primero.</p>",[["Entendido",f,"fuerte"]]);return}
let Je=fe(),ia=E.filter(x=>c.some(I=>I.l.includes(x.id))),ya=ia.filter(x=>!ie.some(I=>I.l.includes(x.id))),qa=x=>ot(x.map(I=>"«"+I.name+"»")),na=e.mesa().cancion(),r=J?"No, dejarla":"No, dejarlas",A=[J?"Se borra del al\
macén de la radio, no solo de una lista.":"Se borran del almacén de la radio, no solo de una lista: "+ot(c.slice(0,5).map(x=>"«"+x.t+"»").concat(c.length>5?[c.length-5+" más"]:[]))+".",ia.length?(J?"Ya no sonará en ":
"Ya no sonarán en ")+qa(ia)+".":"",ya.length?(ya.length===1?"La lista ":"Las listas ")+qa(ya)+(ya.length===1?" se queda vacía.":" se quedan vacías."):"",na&&j.has(na.id)?"«"+na.t+"» está sonando en tu Cabina: se cort\
a.":Je&&!we()&&c.some(x=>Ce(Je,x)&&!xe(x))?"«"+Je.t+"» está sonando ahora en la radio: termina, y no vuelve a sonar.":"",J&&xe(J)?"Hay otra con el mismo nombre en la radio: esa se queda.":""].concat(c.filter(x=>e.usa(
x.id)).map(x=>(J?"Es ":"«"+x.t+"» es ")+e.usa(x.id)+" en «Tu programa»: tendrás que elegir otra.")).filter(Boolean),D=(x,I)=>{let me=a("hoja-c");me.prepend(...x.map(Ke=>l("p","",Ke))),I&&me.append(I)},be=()=>{a("seg\
uro").checked&&(f(),ye(async()=>{let x=0;for(let I of c){if(c.length>1&&X("Eliminando "+(x+1)+" de "+c.length+"…"),!xe(I))for(let me of G.filter(Ke=>Ke.id&&!Ke.va&&Ce(Ke,I)))await u("queue/"+me.id,{method:"DELETE"}).catch(
()=>{});try{await u("file/"+I.id,{method:"DELETE"})}catch(me){if(me.estado!==404)throw x&&(q=null,e.mesa().olvidar(c.slice(0,x).map(Ke=>Ke.id)),Z.clear(),se().then(Fe,()=>{})),me}x++}return e.mesa().olvidar([...j]),Z.clear(),
ce=!1,ne=0,await se(!0),e.hizo("borro","Eliminó "+(J?"«"+J.t+"»":ut(c.length))+" de la radio para siempre",{t:J?J.t:"",n:c.length}),J?"«"+J.t+"» ya no está en la radio.":"Se eliminaron "+ut(c.length)+" de la radio."}))};
w(J?"¿Eliminar «"+J.t+"» de la radio?":"¿Eliminar "+ut(c.length)+" de la radio?","",[[r,f,"fuerte",!0],["Seguir",()=>{w("Se elimina"+(J?"":"n")+" para siempre",'<label class="cb-si cb-seguro"><input type="checkbox" i\
d="cb-seguro"><span>Sí, sé que no se puede'+(J?"":"n")+" recuperar</span></label>",[[r,f,"fuerte",!0],["Eliminar para siempre",be]]),D([J?"«"+J.t+"» desaparece de la radio y nadie la puede recuperar, ni tú. Si después\
 la quieres, hay que subirla otra vez.":"Esas "+ut(c.length)+" desaparecen de la radio y nadie las puede recuperar, ni tú. Si después las quieres, hay que subirlas otra vez."]);let x=a("hoja-b").lastChild;x.classList.add(
"cb-peligro"),x.disabled=!0,a("seguro").onchange=I=>{x.disabled=!I.target.checked}}]]),D(A,J?ma(J,"Guardar antes una copia en este equipo"):null)}function $e(){if(e.yo().fase!=="lista"){w("Estás al aire","<p>Para reinic\
iar la radio, termina primero tu programa.</p>",[["Entendido",f,"fuerte"]]);return}let c=we();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segundos y vuelve so\
la con su programación.</p>"+(c?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",f,"",!0],["Sí, reiniciarla",()=>{f(),ye(async()=>{ta("Reiniciando la radio…"),await u(
"restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Ro(4e3);for(let j=0;j<12;j++){let J=await u("status").catch(()=>null);if(J&&J.backendRunning&&J.frontendRunning)return"La radio ya volvió. Dale uno\
s segundos y debe sonar.";await Ro(2500)}throw Qe("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let pa=()=>!a("el").hidden||!a("eb").hidden,Ca=c=>{let j=Ka(e.zona(),new Date(c*1e3));return Jt(
Math.floor(j.m/60),j.m%60)};function ja(){let c=fe(),j=we(),J=Date.now()/1e3;p(a("emi-t"),j==="yo"?"Tú, en vivo":c?c.t:"Mirando qué suena…"),p(a("emi-a"),j==="yo"?"La programación espera a que termines":c?[c.a,j?"en\
 vivo":c.de?"de «"+c.de+"»":""].filter(Boolean).join(" · "):"");let ie=c&&!j?c.s:0,Ce=ie?Math.max(0,Math.min(ie,J-c.en)):0,xe=a("emi-pr");xe.parentNode.hidden=!ie,xe.style.transform=`scaleX(${ie?Ce/ie:0})`,p(a("emi-r1"),
ie?Gt(Ce):""),p(a("emi-r2"),ie?Gt(ie):""),a("emi-r1").parentNode.hidden=!ie;let Ze=a("emi-vivo");Ze.hidden=!j,j&&p(Ze,j==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu programa, usa «Música».":
"Está transmitiendo "+j+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!j;let Je=e.oyentes();a("emi-n").hidden=!Je,p(a("emi-n"),Je),a("emi-salta").disabled=a("emi-pon").disabled=le||U!=="lista",Xa()}
function Xa(){let c=e.oir(),j=a("emi-oye"),J=c.radio()&&c.suena(),ie=we()==="yo",Ce=String(J);j.hidden=!c.hayRadio()||e.yo().fase==="graba"||e.yo().fase==="conectando",j.dataset.va!==Ce&&(j.dataset.va=Ce,j.setAttribute("\
aria-pressed",Ce),j.firstChild.innerHTML=J?o.pausa:o.play),p(j.querySelector("b"),J?"Dejar de escuchar":ie?"Oír cómo sale":"Escuchar la radio"),p(j.querySelector("small"),J?c.comoVa()||(ie?"Así te oyen, entre 20 segund\
os y un minuto detrás":"Lo que cambies aquí lo oyes unos segundos después"):ie?"Tu programa, como lo oyen todos":"Como la oyen todos ahora mismo"),a("emi-vol").hidden=!J||e.sinVolumen}let za="";function Va(){Xa();let c=e.
oir().va(),j=c?c.k+c.pausa:"";j!==za&&(za=j,Fe(),K())}a("emi-oye").onclick=()=>e.escuchar();{let c=a("emi-vol").querySelector("input");c.value=e.O.volRadio==null?100:e.O.volRadio,c.oninput=()=>e.oir().volumen(Number(c.value))}
function Ea(){let c=a("emi-dice"),j=a("p-radio");if(j.dataset.e=U==="cargando"&&E.length?"lista":U,c.textContent="",U==="cerrada"){c.append(l("p","cb-aviso","Para administrar la radio, entra una vez al panel en este nave\
gador y vuelve aquí."));let ie=l("a","cb-fuerte","Entrar al panel");ie.href="/login",ie.target="_blank",ie.rel="noopener",c.append(ie,b("Ya entré",()=>{U="nada",_(!0)}))}else if(U==="error")c.append(l("p","cb-aviso","N\
o se pudo hablar con la radio. Revisa el internet."),b("Intentar otra vez",()=>{U="nada",_(!0)}));else if(U==="cargando"&&!E.length)c.append(l("p","cb-aviso","Mirando cómo está la radio…"));else if(oe){let ie=l("p","\
cb-aviso",oe.t);ie.dataset.tono=oe.mal?"mal":"bien",c.append(ie)}else if(T){let ie=l("p","cb-aviso","La radio está apagada: no suena.");ie.dataset.tono="mal",c.append(ie,b("Encenderla",$e,"cb-fuerte"))}let J=q&&q.filter(
ie=>!ie.path.startsWith(Hr)).length;a("emi-cu").hidden=!J,p(a("emi-cu"),J?ut(J):""),ja(),(U==="lista"||E.length)&&(La(),ba(),_a()),K(),Fe()}function La(){let c=a("emi-cola");if(c.textContent="",!G.length){c.append(l("li",
"cb-vacio","La radio está eligiendo lo que sigue."));return}let j=we();G.forEach(J=>{let ie=l("li"),Ce=l("span","cb-emi-c");if(Ce.append(l("b","",J.t),l("small","",[J.a,J.de?"«"+J.de+"»":J.pedida?"la pidió un oyente":
"la pusiste tú"].filter(Boolean).join(" · "))),ie.append(l("time","",J.va?"Enseguida":J.en&&!j?Ca(J.en):"Después"),Ce),!J.va&&J.id){let xe=l("button","cb-redondo");xe.innerHTML=o.quitar,xe.disabled=le,xe.setAttribute(
"aria-label","Quitar «"+J.t+"»"),xe.onclick=()=>sa(J),ie.append(xe)}c.append(ie)})}function ba(){let c=Ka(e.zona()),j=a("emi-dias"),J=a("emi-prog");if(j.dataset.de!==c.d+de){j.dataset.de=c.d+de,j.textContent="";for(let na=0;na<
7;na++){let r=At(c.d,na),A=b(na===0?"Hoy":na===1?"Mañana":yt[_t(r)-1].replace(/^./,D=>D.toUpperCase()),()=>{de=na,ba()},"");A.setAttribute("aria-pressed",String(na===de)),j.append(A)}}let ie=Lt(c.d)+de,Ce=[];E.filter(na=>na.
is_enabled&&!na.is_jingle&&Number(na.num_songs)).forEach(na=>(na.schedule_items||[]).forEach(r=>{let A=qt(r.start_time),D=qt(r.end_time);zt(r,ie)&&Ce.push({l:na,p:A,q:D,x:r}),D<A&&D>0&&zt(r,ie-1)&&Ce.push({l:na,p:0,q:D,x:r,
sigue:!0})})),Ce.sort((na,r)=>na.p-r.p||na.q-r.q),J.textContent="";let xe=Ce.length;if(de===0)for(let na=Ce.length-1;na>=0;na--)Ce[na].q>Ce[na].p&&c.m>=Ce[na].q+1&&Ce.splice(na,1);Ce.forEach(({l:na,p:r,q:A,x:D,sigue:be})=>{
let x=M(na),I=de===0&&c.m>=r&&(c.m<A||A<r),me=b("",()=>x?e.misProgramas():Ee(na.id),"cb-emi-p"),Ke=l("span","cb-emi-c");Ke.append(l("b","",na.name),l("small","",(x?"Tu programa":be?"Sigue desde anoche, hasta las "+ue(jn(
A)):"Hasta las "+ue(D.end_time))+(I?" · ahora":""))),me.append(l("time","",be?"12:00 a. m.":Yt(D.start_time)),Ke),me.insertAdjacentHTML("beforeend",Nn.ve);let wa=l("li");I&&(wa.dataset.ya="true"),wa.append(me),J.append(
wa)}),Ce.length||J.append(l("li","cb-vacio",xe?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ze=P().filter(na=>na.is_enabled&&Number(na.num_songs)&&!(na.schedule_items||[]).length),
Je=Ze.filter(na=>na.type==="default"&&!na.is_jingle).map(na=>"«"+na.name+"»"),ia=Ze.filter(na=>na.type!=="default"||na.is_jingle).map(na=>"«"+na.name+"» "+te(na)),ya=Me(E,ie),qa=a("emi-resto");qa.dataset.tono=ya.length?
"ojo":"",p(qa,[ya.length?pt("No hay ninguna lista "+$(ya))+" La radio se queda en silencio.":Je.length?(xe?"El resto del día ":"Todo el día ")+(Je.length>1?"se mezclan ":"suena ")+ot(Je)+".":"",ia.length?pt((ya.length||
Je.length?"También ":"Entre canciones ")+(ia.length>1?"suenan ":"suena ")+ot(ia)):""].filter(Boolean).join(" "))}function _a(){let c=a("emi-l");c.textContent="",P().sort((j,J)=>Number(J.is_enabled)-Number(j.is_enabled)||
j.name.localeCompare(J.name,"es")).forEach(j=>{let J=l("li"),ie=b("",()=>Ee(j.id),"cb-emi-n"),Ce=te(j);ie.append(l("b","",j.name),l("small","",[ut(Number(j.num_songs)||0),j.total_length?Pt(j.total_length):"",j.is_enabled?
Ce:"apagada"].filter(Boolean).join(" · "))),J.dataset.si=String(!!j.is_enabled),J.append(ie,W(j)),c.append(J)})}a("emi-salta").onclick=Ne,a("emi-pon").onclick=()=>qe(),a("emi-nueva").onclick=ua,a("emi-sube").onclick=Ue,
a("emi-guar").onclick=()=>N(),a("emi-reinicia").onclick=$e,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=i,["el","eb"].forEach(c=>a(c).addEventListener("click",j=>{j.target===a(c)&&(c==="el"?
i:Pe)()})),setInterval(()=>{document.hidden||!e.seVe()||(ja(),Date.now()-Q>12e3&&U==="lista"&&!le&&!pa()&&(Q=Date.now(),_(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&U===
"cerrada"&&e.seVe()&&(U="nada",_(!0))});let rt=c=>Math.floor(Date.parse(c)/1e3)||null,et=c=>new Date(c*1e3).toISOString();async function Fa(c,j){if(c==="historial")return ct(await u("history?start="+encodeURIComponent(et(
Number(j.desde)||0))+"&end="+encodeURIComponent(et(Number(j.hasta)||Date.now()/1e3)))).map(J=>Object.assign(F(J.song),{cuando:J.played_at,dura:J.duration||0,lista:J.playlist||"",locutor:J.streamer||"",antes:J.listeners_start||
0,despues:J.listeners_end||0}));if(c==="transmisiones"){let[J,ie]=await Promise.all([u("streamers/broadcasts?per_page=300"),u("files?searchPhrase=10_Programas").catch(()=>[])]),Ce=new Map(ct(ie).map(xe=>[String(xe.path).
split("/").pop(),xe]));return ct(J).map(xe=>{let Ze=rt(xe.timestampStart),Je=xe.recording&&Ce.get(xe.recording.path.split("/").pop()),ia=Je&&!/^stream[\s_]+\d/i.test(Je.title||"")?F(Je):null;return{id:xe.id,desde:Ze,hasta:xe.
timestampEnd?rt(xe.timestampEnd):null,t:ia?ia.t:"",a:ia?ia.a:"",s:xe.streamer&&xe.streamer.display_name||"",archivo:Je?Je.id:null,programa:null}})}if(c==="oir"&&Number(j.archivo))return e.oirPrograma(Number(j.archivo));throw Object.
assign(new Error("no"),{motivo:"no"})}return{oido:Va,sube:()=>Oe>0,almacen:{subir:Ue,guardar:re,ver:N},abrir:()=>{de=0,U!=="lista"||Date.now()-Q>4e3?_(!0):Ea()},trae:Fa,abierta:pa,tecla:c=>c.key!=="Escape"?!1:a("eb").hidden?
a("el").hidden?!1:(i(),!0):(Pe(),!0),_:()=>({e:U,cola:G,listas:E.map(c=>({id:c.id,n:c.name,si:c.is_enabled,h:(c.schedule_items||[]).length,c:c.num_songs,o:c.backend_options})),todas:q?q.length:0,aviso:oe,ocupado:le,una:Te})}}var Qr=e=>{e=Math.max(0,Math.floor(e||0));let a=Math.floor(e/3600),o=Math.floor(e/60)%60;return(a?a+":"+String(o).padStart(2,"0"):o)+":"+String(e%60).padStart(2,"0")},Wr=e=>`
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${e.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${e.quitar}</button>
        </div>`;function Jr(e){let{$:a,I:o,O:w,recordar:f,CFG:k,limpiarTitulo:y}=e,u=(we,fe)=>{we.textContent!==fe&&(we.textContent=fe)},m=null,p=null,l="",b=!1,U=0,G=e.radio?e.radio(()=>{p&&p.radio&&Be()}):null;function E(){
if(m)return m;m=new Audio,m.preload="auto",m.setAttribute("playsinline","");let we=fe=>()=>{p&&!p.radio&&m.getAttribute("src")&&fe()};return["play","playing","pause","waiting","loadedmetadata","seeked"].forEach(fe=>m.addEventListener(
fe,we(Be))),m.addEventListener("pause",we(M)),m.addEventListener("timeupdate",we(()=>{Date.now()-U>5e3&&(U=Date.now(),M(),X())})),m.addEventListener("ended",we(()=>{let fe=p;h(fe.k),oe(),fe.acaba&&fe.acaba()})),m.addEventListener(
"error",we(()=>{let fe=p;oe(),fe.falla&&fe.falla()})),m}let q=()=>!!p&&(p.radio?G.sonando():!!m&&!m.paused&&!m.ended);function T(we){if(p&&p.k===we.k){de();return}oe(),p=Object.assign({},we),e.calla(),e.sesion();let fe=E(),
Re=we.sigue&&w.oidos&&w.oidos[we.k];e.audifonos.por(fe),fe.volume=(w.volOido==null?100:w.volOido)/100,fe.src=we.u,U=Date.now(),Re&&Re.s<(we.s||1e9)-20&&fe.addEventListener("loadedmetadata",()=>{p&&p.k===we.k&&Re.s<fe.duration-
10&&(fe.currentTime=Re.s)},{once:!0});let ee=fe.play();ee&&ee.catch(()=>Be()),Be()}function de(){if(p){if(p.radio)G.sonando()?G.pause():le();else if(m.paused){e.calla(),e.sesion();let we=m.play();we&&we.catch(()=>Be())}else
m.pause();Be()}}function oe(){let we=p;if(we){if(we.radio||M(),p=null,we.radio)G.pause();else{m.pause(),m.removeAttribute("src");try{m.load()}catch{}}e.sesion(),Be()}}function R(we){if(!p||p.radio)return;let fe=isFinite(
m.duration)&&m.duration?m.duration:p.s||0;m.currentTime=Math.max(0,fe?Math.min(we,fe-.5):we),Be()}function Q(){if(G){if(p&&p.radio){de();return}oe(),p={k:"radio",radio:!0},e.calla(),le(),Be()}}function le(){e.sesion();let we=G.
audio();e.audifonos.por(we),F(),G.play()}function F(we){we!=null&&(w.volRadio=we,f()),G&&(G.audio().volume=(w.volRadio==null?100:w.volRadio)/100)}let h=we=>{w.oidos&&w.oidos[we]&&(delete w.oidos[we],f())};function M(){if(!p||
!p.sigue||!(m.duration>0))return;let we=Math.floor(m.currentTime);if(we<90||we>m.duration-30){we>m.duration-30&&h(p.k);return}let fe=w.oidos=w.oidos||{};fe[p.k]={s:we,en:Date.now()},Object.keys(fe).sort((Re,ee)=>fe[ee].en-
fe[Re].en).slice(20).forEach(Re=>delete fe[Re]),f()}let P=()=>{let we=e.np(),fe=we&&we.now_playing&&we.now_playing.song;return{t:y(fe&&fe.title)||k.station,a:y(fe&&fe.artist),foto:fe&&fe.art}},_=(we,fe)=>["play","pause",
"stop","seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(Re=>{try{we.setActionHandler(Re,fe[Re]||null)}catch{}});function se(){let we=navigator.mediaSession;if(!we)return;if(!p||e.yo().fase!=="li\
sta"){if(b&&(b=!1,l="",e.yo().fase==="lista")){_(we,{});try{we.metadata=null,we.playbackState="none",we.setPositionState&&we.setPositionState()}catch{}}return}let fe=p.radio?P():p,Re=[p.k,fe.t,fe.a,fe.foto].join("|");if(b=
!0,Re!==l){l=Re;try{let Ne=fe.foto||k.logo;we.metadata=new MediaMetadata({title:fe.t,artist:fe.a||k.station,album:p.radio?"En vivo":"Cabina · Avivando el Fuego",artwork:[96,192,512].map(sa=>({src:Ne,sizes:sa+"x"+sa}))})}catch{}
let ee=()=>{q()||de()},ve=()=>{q()&&de()};if(_(we,p.radio?{play:ee,pause:ve,stop:ve}:{play:ee,pause:ve,stop:oe,seekbackward:Ne=>R(m.currentTime-(Ne&&Ne.seekOffset||15)),seekforward:Ne=>R(m.currentTime+(Ne&&Ne.seekOffset||
15)),seekto:Ne=>{Ne&&Ne.seekTime!=null&&R(Ne.seekTime)}}),p.radio&&we.setPositionState)try{we.setPositionState()}catch{}}try{we.playbackState=q()?"playing":"paused"}catch{}X()}function X(){let we=navigator.mediaSession;if(!(!b||
!p||p.radio||!we||!we.setPositionState||!(m.duration>0)||!isFinite(m.duration)))try{we.setPositionState({duration:m.duration,position:Math.min(m.currentTime,m.duration),playbackRate:m.playbackRate||1})}catch{}}let ye={connecting:"\
Conectando…",buffering:"Cargando…",reconnecting:"Se cortó. Vuelve sola…",offline:"Sin internet. Vuelve sola.",tap:"Toca para seguir",paused:"En pausa",idle:"En pausa"},Qe=()=>G&&ye[G.estado()]||"";function ta(){se();
let we=a("oye"),fe=!p||p.radio&&e.conBoton();if(we.hidden!==fe&&(we.hidden=fe),fe)return;let Re=q(),ee=a("oye-va"),ve=/^(aire|volviendo)$/.test(e.yo().fase);if(ee.dataset.va!==String(Re)&&(ee.dataset.va=String(Re),ee.innerHTML=
Re?o.pausa:o.play,ee.setAttribute("aria-label",Re?"Pausar":"Seguir escuchando")),p.radio){let sa=P();u(a("oye-t"),ve?"Así sale tu programa":"La radio"),u(a("oye-s"),Qe()||(ve?"Entre 20 segundos y un minuto detrás":"«"+
sa.t+"»"));return}let Ne=isFinite(m.duration)&&m.duration?m.duration:p.s||0;u(a("oye-t"),p.t),u(a("oye-s"),(Re&&m.readyState<2?"Cargando…":Qr(m.currentTime)+(Ne?" de "+Qr(Ne):""))+" · solo tú")}function Be(){ta(),e.
cambia()}return a("oye-va").onclick=de,a("oye-x").onclick=oe,setInterval(()=>{(p||b)&&ta()},500),window.addEventListener("pagehide",()=>{p&&!p.radio&&M()}),{tocar:T,alternar:de,parar:oe,ir:R,oirRadio:Q,volumen:F,comoVa:Qe,
suena:q,pintar:ta,activo:()=>!!p,es:we=>!!p&&p.k===we,radio:()=>!!p&&!!p.radio,hayRadio:()=>!!G,va:()=>p&&!p.radio?{k:p.k,pausa:m.paused,en:m.currentTime,dura:isFinite(m.duration)&&m.duration?m.duration:p.s||0}:null,_:()=>({
k:p?p.k:"",suena:q(),estado:G?G.estado():"",en:p?(p.radio?G.audio():m).currentTime:0,dicho:l,mio:b,volumen:p&&!p.radio?m.volume:G&&p?G.audio().volume:null})}}var kl=[[0,"Sin hora de terminar"],[15,"15 minutos"],[30,"30 minutos"],[45,"45 minutos"],[60,"1 hora"],[90,"1 hora y media"],[120,"2 horas"],[180,"3 horas"],["hora","Hasta una hora…"]],In=(e,a,o)=>{let w=document.createElement(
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
u=0,m=0,p=!1,l=0,b="",U=()=>!!u&&/^(aire|volviendo|graba)$/.test(y().fase);function G(){let[H,ue]=o.hasta.split(":").map(Number),Ae=new Date(u);return Ae.setHours(H,ue,0,0),Ae.getTime()<u-5*6e4&&Ae.setDate(Ae.getDate()+1),
Ae.getTime()-u>12*36e5?0:Ae.getTime()}function E(){if(p||!U())return null;if(o.dura==="hora"){let ue=/^\d\d:\d\d$/.test(o.hasta||"")?G():0;return ue?ue+m-Date.now():null}let H=Number(o.dura)||0;return H?H*6e4+m-y().lleva:
null}function q(){let H=E(),ue=a("queda");if(ue.hidden=H==null,H==null){l=0,b&&(b="",e.cb.dataset.tiempo="");return}let Ae=H/1e3,Ie=Ae<=0?"pasa":Ae<=60?"ya":Ae<=300?"poco":"",te=Ae<=0?3:Ae<=60?2:Ae<=300?1:0;Ie!==b&&(b=Ie,
e.cb.dataset.tiempo=b),mt(ue.firstChild,Ae<=0?"Te pasaste "+Un(-Ae):"Quedan "+Un(Ae)),mt(ue.lastChild,y().fase==="graba"&&o.dura!=="hora"?"de "+Un((Number(o.dura)*6e4+m)/1e3):(Ae<=0?"terminabas a las ":"terminas a las ")+
Yr(Date.now()+H)),te>l&&e.contarle(te===3?"Se cumplió tu tiempo. Termina cuando quieras: nada se corta solo.":te===2?"Te queda 1 minuto.":"Te quedan "+Math.ceil(Ae/60)+" minutos.",!0),l=te}let T=H=>{let ue=E();ue!=null&&
(m+=H*6e4+(ue<0?-ue:0),k(),q(),e.cambio())};a("queda").onclick=()=>{let H=E();H!=null&&f("¿Necesitas más tiempo?","<p>"+(y().fase==="graba"&&o.dura!=="hora"?"":(H<0?"Terminabas":"Terminas")+" a las <b>"+Yr(Date.now()+H)+
"</b> ")+"Es solo para guiarte: el programa no se corta solo."+(e.acompanado()?" A tus invitados también les cambia.":"")+"</p>",[["5 minutos más",()=>T(5)],["15 minutos más",()=>T(15)],["Sin hora de terminar",()=>{p=
!0,k(),q(),e.cambio()}],["Así está bien",k,"fuerte"]])};function de(){m=0,p=!1,w(),Ne(),q(),e.cambio()}let oe=()=>{if(!/^\d\d:\d\d$/.test(o.hasta||""))return!1;let[H,ue]=o.hasta.split(":").map(Number),Ae=new Date(Date.
now()),Ie=(H*60+ue-Ae.getHours()*60-Ae.getMinutes()+1440)%1440;return Ie>=15&&Ie<=720};a("dura").onchange=()=>{let H=a("dura").value;o.dura=H==="hora"?H:Number(H)||0,H==="hora"&&!oe()&&(o.hasta=String(new Date(Date.now()+
80*6e4).getHours()).padStart(2,"0")+":00"),de()},a("hasta").onchange=()=>{a("hasta").value&&(o.hasta=a("hasta").value,de())};let R=H=>o[H]&&o[H].id?o[H]:null,Q={entrada:"Al empezar suena",despedida:"Al terminar suena"};e.
cb.querySelectorAll("[data-cortina]").forEach(H=>{let ue=H.dataset.cortina;H.onclick=()=>e.mesa().elegir(ue==="entrada"?"¿Qué suena al empezar?":"¿Qué suena al terminar?",R(ue)?R(ue).id:0,Ae=>{o[ue]=Ae,w(),Ne()})}),e.
cb.querySelectorAll("[data-sin-cortina]").forEach(H=>{let ue=H.dataset.sinCortina;H.setAttribute("aria-label","Quitar: "+Q[ue].toLowerCase()),H.onclick=()=>{o[ue]=null,w(),Ne(),e.cb.querySelector(`[data-cortina=${ue}]`).
focus({preventScroll:!0})}});let le=e.web+"/radio",F=!1,h=0,M=()=>a("titulo").value.trim(),P=()=>a("habla").value.trim();function _(){let H=y(),ue=H.fase==="aire"&&H.confirmada&&!F,Ae=a("difunde");if(Ae.hidden===ue&&(Ae.
hidden=!ue),!ue)return;let Ie=a("dif-avisa");Ie.disabled=h>0,mt(Ie,h?"Avisaste a "+vn(h):"Avisar a todos")}a("dif-x").onclick=()=>{F=!0,_()},a("dif-avisa").onclick=async()=>{f("Avisar que estás en vivo",'<label>Aviso<in\
put id="cb-av-t" type="text" maxlength="60" autocomplete="off"></label><label>Qué dice<input id="cb-av-x" type="text" maxlength="240" autocomplete="off"></label><p id="cb-av-dice" role="status">Mirando a cuántas personas\
 les llega…</p>',[["Ahora no",k,"",!0],["Avisar",se,"fuerte"]]);let H=M(),ue=P(),Ae="Estamos en vivo: "+H;a("av-t").value=H&&Ae.length<=60?Ae:"Estamos en vivo",a("av-x").value=(H&&Ae.length>60?H+". ":"")+(ue?"Con "+ue+
". ":"")+"Toca para escucharnos.";let Ie=a("hoja-b").lastChild,te=a("av-dice");Ie.disabled=!0;let Me;try{Me=await e.correo("alcance",{},12e3)}catch(He){if(!te.isConnected)return;mt(te,He&&He.motivo==="sesion"?"Entra prim\
ero a tu cuenta de la página, en «Mensajes». Después vuelve a tocar «Avisar a todos».":He&&He.motivo==="no"?"Tu cuenta no puede mandar avisos: los manda la Administración.":"No se pudo preguntar. Revisa tu interne\
t e intenta otra vez.");return}if(!te.isConnected)return;let $=Me&&Me.todos||{personas:0,conAvisos:0},Y=o.avisoEn?Math.round((Date.now()-o.avisoEn)/6e4):1e9;te.textContent="",te.append("Le llega a ",In("b","",vn($.personas)),
" en la campana de la página"+($.conAvisos?", y a "+$.conAvisos+" también en su teléfono":"")+"."),Y<180&&te.append(In("span","cb-av-ya","Ya avisaste hace "+(Y<2?"un momento":Y<60?Y+" minutos":Y<120?"una hora":"dos ho\
ras")+".")),mt(Ie,Y<180?"Avisar otra vez":"Avisar a "+vn($.personas)),Ie.disabled=!$.personas};async function se(){let H=a("av-t").value.trim(),ue=a("av-x").value.trim(),Ae=a("hoja-b").lastChild;if(!H||!ue){(a("av-t").value.
trim()?a("av-x"):a("av-t")).focus();return}if(!Ae.disabled){Ae.disabled=!0,mt(Ae,"Avisando…");try{let Ie=await e.correo("aviso",{titulo:H,texto:ue});h=Number(Ie&&Ie.personas)||1,o.avisoEn=Date.now(),w(),e.hizo("aviso",
"Avisó a "+vn(h)+" que estaba en vivo",{n:h}),a("av-t")&&k(),e.contarle("Listo: ya le avisaste a "+vn(h)+".",!0),_()}catch(Ie){let te=Ie&&Ie.motivo==="no"?"Ese mismo aviso salió hace un momento. Espera diez minutos o cá\
mbiale el texto.":"No se pudo mandar. Revisa tu internet e intenta otra vez.";if(!a("av-dice")){e.contarle(te);return}mt(a("av-dice"),te),Ae.disabled=!1,mt(Ae,"Intentar otra vez")}}}a("dif-pasa").onclick=()=>{let H="Esta\
mos en vivo en la Radio Avivando el Fuego"+(M()?": «"+M()+"»":"")+(P()?", con "+P():"")+". Escúchanos aquí: "+le;f("Compartir la radio",'<p>Este mensaje ya va con el enlace para oírte:</p><p class="cb-pasa" id="cb-av\
-p"></p>',[["Copiar",async()=>{let Ae=[...a("hoja-b").children].find(Ie=>Ie.dataset.copia);try{await navigator.clipboard.writeText(H),mt(Ae,"Copiado")}catch{let te=document.createRange();te.selectNodeContents(a("av-p"));
let Me=getSelection();Me.removeAllRanges(),Me.addRange(te),mt(Ae,"Cópialo de arriba")}}],["WhatsApp",()=>{k(),window.open("https://wa.me/?text="+encodeURIComponent(H),"_blank","noopener")},navigator.share?"":"fuerte"]].
concat(navigator.share?[["Compartir…",()=>{k(),navigator.share({text:H}).catch(()=>{})},"fuerte"]]:[])),a("av-p").textContent=H,a("hoja-b").firstChild.dataset.copia="1"};let X=()=>Array.isArray(o.armados)?o.armados:[],
ye=()=>X().find(H=>H.t===M()),Qe=()=>({t:M(),h:P(),dura:o.dura||0,hasta:o.dura==="hora"&&o.hasta||"",entrada:R("entrada"),despedida:R("despedida"),fila:e.mesa().fila()}),ta=H=>(H||[]).map(ue=>ue.id).join(),Be=H=>JSON.stringify(
[H.h,H.dura,H.hasta,H.entrada&&H.entrada.id,H.despedida&&H.despedida.id,ta(H.fila)]),we=H=>H+(H===1?" canción":" canciones");a("arma").onclick=()=>{let H=Qe(),ue=e.mesa().solas();if(H.t){if(!ye()&&X().length>=12){e.contarle(
"Ya tienes 12 programas guardados. Abre uno que ya no uses y toca «Quitar».");return}o.armados=[H].concat(X().filter(Ae=>Ae.t!==H.t)),w(),Ne(),ve(),e.contarle("«"+H.t+"» quedó guardado en este equipo"+(H.fila.length?
", con "+we(H.fila.length):"")+". La próxima vez tócalo debajo de «Quién habla»."+(ue?" Lo que pusiste «De este equipo» no se guarda: añádelo antes a la radio.":""),!ue)}},a("desarma").onclick=()=>{let H=M();o.armados=
X().filter(ue=>ue.t!==H),w(),Ne(),ve(),e.contarle("«"+H+"» ya no está guardado.",!0)};function fe(H){a("titulo").value=H.t,a("habla").value=H.h||"",Object.assign(o,{titulo:H.t,habla:H.h||"",dura:H.dura||0,entrada:H.entrada||
null,despedida:H.despedida||null}),H.hasta&&(o.hasta=H.hasta),w(),Ne(),ve();let ue=H.fila||[],Ae=e.mesa().fila(),Ie=()=>{e.mesa().ponerFila(ue),Ne()};if(!(!ue.length||ta(ue)===ta(Ae))){if(!Ae.length&&!e.mesa().solas()){Ie();
return}f("¿Poner también su música?","<p></p>",[["Dejar la que tengo",k,"",!0],["Poner la suya",()=>{k(),Ie()},"fuerte"]]),a("hoja-c").firstChild.textContent="«"+H.t+"» tiene guardadas "+we(ue.length)+". Se cambian \
por lo que hay ahora en tu fila."}}let Re=!1,ee=H=>H.t!==M()||Be(H)!==Be(Qe());function ve(){let H=a("recientes"),ue=M(),Ae=X().filter(ee),Ie=(o.recientes||[]).filter(te=>te.t!==ue&&!Ae.some(Me=>Me.t===te.t)).slice(0,5);
H.textContent="",H.hidden=!(Ae.length||Ie.length)||y().fase!=="lista",Ae.forEach(te=>{let Me=In("button","cb-guardada",te.t);Me.insertAdjacentHTML("afterbegin",e.I.estrella),Me.setAttribute("aria-label","Abrir «"+te.t+"\
», guardado con su música"),Me.onclick=()=>fe(te),H.append(Me)}),Ie.forEach(te=>{let Me=In("button","",te.t);Me.onclick=()=>{a("titulo").value=te.t,a("habla").value=te.h||"",o.titulo=te.t,o.habla=te.h||"",w(),ve(),Ne()},
H.append(Me)})}function Ne(){a("dura").value=String(o.dura||0),a("hasta-l").hidden=o.dura!=="hora",document.activeElement!==a("hasta")&&(a("hasta").value=o.hasta||"");for(let Ae of["entrada","despedida"]){let Ie=R(Ae),te=e.
cb.querySelector(`[data-cortina=${Ae}]`);mt(te.lastChild,Ie?Ie.t+(Ie.s?" · "+Un(Ie.s):""):"Nada"),te.dataset.hay=String(!!Ie),e.cb.querySelector(`[data-sin-cortina=${Ae}]`).hidden=!Ie}let H=R("entrada"),ue=R("despedida");
a("cortinas").hidden=!H&&!ue,mt(a("cortinas"),[H?"Tu micrófono se abre solo cuando acaba la entrada.":"",ue?"Al terminar, toca «Despedirme»: suena y el programa se cierra solo.":""].filter(Boolean).join(" ")),sa(),_()}
function sa(){let H=M(),ue=ye(),Ae=!!ue&&!ee(ue);Ae!==Re&&(Re=Ae,ve()),a("armado").hidden=!H||y().fase!=="lista",a("arma").hidden=!!Ae,mt(a("arma"),ue?"Guardar los cambios":"Guardar este programa para otra vez"),a("arma-\
ya").hidden=!Ae,a("desarma").hidden=!ue}return{pintar:Ne,fichas:ve,tic:q,queda:E,pintarArmado:sa,difunde:_,entrada:()=>R("entrada"),despedida:()=>R("despedida"),plazo:()=>E()==null?"":[o.dura,o.hasta,m].join(),empezo:()=>{
u=Date.now(),m=0,p=!1,l=0,F=!1,h=0,q(),_()},acabo:()=>{u=0,q(),_()},olvidar:H=>{["entrada","despedida"].forEach(ue=>{R(ue)&&H.includes(o[ue].id)&&(o[ue]=null)}),o.armados=X().map(ue=>Object.assign({},ue,{entrada:ue.entrada&&
H.includes(ue.entrada.id)?null:ue.entrada,despedida:ue.despedida&&H.includes(ue.despedida.id)?null:ue.despedida,fila:(ue.fila||[]).filter(Ae=>!H.includes(Ae.id))})),w(),Ne()},renombrar:(H,ue)=>{["entrada","despedida"].forEach(
Ae=>{R(Ae)&&o[Ae].id===H&&(o[Ae].t=ue)}),w(),Ne()},usa:H=>["entrada","despedida"].filter(ue=>R(ue)&&o[ue].id===H).map(ue=>"tu música de "+ue).join(" y "),_:()=>({queda:E(),tono:b,mas:m,sin:p,avisados:h,fuera:F,guardados:X().
map(H=>H.t)})}}var en="audio/webm;codecs=opus",as=[1e3,2e3,4e3,8e3,15e3],ql=600*1e3,ts=1600,jl=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,va={mic:'<\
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
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{b=Object.assign(b,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in b&&(f?b.microfono=b.mic:b.mic&&b.vol>130&&(b.vol=100),delete b.mic);let U=()=>{let t={};
return Object.keys(b).forEach(g=>{t[g]=JSON.stringify(b[g])}),t},G=t=>{try{return JSON.parse(t||"{}")||{}}catch{return{}}},E=U();function q(){let t={};try{t=G(localStorage.getItem("af:cabina"))}catch{}let g=U();Object.keys(
g).forEach(z=>{g[z]!==E[z]&&(t[z]=b[z])}),E=g;try{localStorage.setItem("af:cabina",JSON.stringify(t))}catch{}}window.addEventListener("storage",t=>{if(t.key!=="af:cabina")return;let g=G(t.newValue);["emisiones","reciente\
s","oidos","armados"].forEach(z=>{z in g&&JSON.stringify(b[z])===E[z]&&(b[z]=g[z],E[z]=JSON.stringify(g[z]))})});let T="lista",de=!1,oe=!1,R=!1,Q=0,le=0,F=null,h=null,M=null,P=null,_=!1,se=null,X=!1,ye=0,Qe=0,ta=0,Be=0,we=0,
fe=!1,Re=0,ee=!1,ve=null,Ne=null,sa=!1,H=null,ue=null,Ae=null,Ie=null,te=!1,Me=-99,$="",Y=null,He,W,Te,ge,Ge,Ye,da,ca,la,Ee,i,V,O,K,je=f||it||/^Linux (arm|aarch)/i.test(navigator.platform)&&!/CrOS/.test(navigator.userAgent),
ke=null,aa=null,ga=null,ua=0,L=0,n=!1,C,B=b.microfono||"",ne=0,Z=0,d=!1,S=!1,ce="",pe=0,qe=new Set,Pe=new Float32Array(1024);function We(){let t=navigator.audioSession;if(!t)return;let g=ke||ua?"play-and-record":T!=="lis\
ta"||Na.activo()||pi()?"playback":"auto";if(t.type!==g)try{t.type=g}catch{}}function Fe(){if(We(),!Y){Y=new(window.AudioContext||window.webkitAudioContext);let t=fa=>{let Ma=Y.createGain();return Ma.gain.value=fa,Ma},g=()=>{
let fa=Y.createDynamicsCompressor();return fa.threshold.value=-3,fa.knee.value=0,fa.ratio.value=20,fa.attack.value=.002,fa.release.value=.2,fa};He=t(1),W=t(1),Te=t(0),Ge=g(),Ye=Y.createMediaStreamDestination();try{Ye.channelCount=
2}catch{}He.connect(W),W.connect(Ge),Ge.connect(Ye),da=t(b.vol/100),i=t(1),ca=Y.createBiquadFilter(),ca.type="highpass",ca.frequency.value=80,la=Y.createDynamicsCompressor(),la.threshold.value=-26,la.knee.value=14,la.ratio.
value=3,la.attack.value=.005,la.release.value=.25,V=Y.createAnalyser(),V.fftSize=1024,K=Y.createAnalyser(),K.fftSize=256,K.smoothingTimeConstant=.72,da.connect(V),da.connect(K);let z=Sa.conectar({ctx:Y,G:t,maestro:He});Ee=
z.entra,z.sale.connect(i),i.connect(He);let Se=h=Ba.conectar({ctx:Y,voz:z.oreja,G:t,limitador:g});z.oreja.connect(Te),ge=t(1),ge.connect(Se),z.sonidos.connect(ge);let _e=t(1);_e.connect(ge),Ie={ctx:Y,bus:W,casa:Se,maestro:He,
intimo:Te,musica:_e,G:t,limitador:g},Za.preparar(),ze(),O=Y.createAnalyser(),O.fftSize=512,Ge.connect(O),ha.conectar({ctx:Y,maestro:He,casa:_e,G:t});let Xe=Y.createConstantSource();Xe.offset.value=0,Xe.connect(He),Xe.start(),
setTimeout(Sa.son.preparar,f?600:1500)}return Y.state!=="running"&&Y.resume().catch(()=>{}),Y}function ze(){if(Y){try{da.disconnect(ca)}catch{}try{da.disconnect(Ee)}catch{}ca.disconnect(),la.disconnect(),b.modo==="mesa"?
da.connect(Ee):(da.connect(ca),ca.connect(la),la.connect(Ee))}}let De=()=>(b.modo!=="mesa"||Ta.dentro().length>0)&&!Ba.sinEco(),Le=(t,g,z=.02)=>{Y&&t.gain.setTargetAtTime(g,Y.currentTime,z)};function oa(t){if(ga)return ga;
let g,z=ga=new Promise(Se=>{g=Se});return s(t,z).then(g,()=>g(!1)),z}async function s(t,g){let z=()=>{ga===g&&(ga=null)};if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return Ga("Este navegador no deja \
usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),z(),!1;ua++,We(),Fe(),xa(),!d&&!t&&Ga("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let Se=setTimeout(()=>{z(),xa(),
Ga("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),_e=b.modo!=="mesa",Xe={echoCancellation:De()&&(f||"all"),noiseSuppression:_e,
autoGainControl:_e,channelCount:{ideal:_e?1:2}},fa=async()=>{try{return await navigator.mediaDevices.getUserMedia({audio:Xe})}catch(Aa){if(Xe.echoCancellation!=="all"||/NotAllowed|Security|NotFound|Overconstrained/.test(
Aa.name))throw Aa;return Xe.echoCancellation=!0,navigator.mediaDevices.getUserMedia({audio:Xe})}};await ea();let Ma=ra();Ma?Xe.deviceId={exact:Ma.id}:B&&(Xe.deviceId={exact:B});try{let Aa;try{Aa=await fa()}catch(nt){if(!Xe.
deviceId||!/NotFound|Overconstrained/.test(nt.name))throw nt;B="",delete Xe.deviceId,Aa=await fa()}!f&&!Xe.deviceId&&(await ea(),Ma=ra(),Ma&&Oe(Aa.getAudioTracks()[0].label)!==Ma.n&&(Aa.getTracks().forEach(nt=>nt.stop()),
Xe.deviceId={exact:Ma.id},Aa=await fa()));let Pa=pa();v(),ke=Aa,aa=Y.createMediaStreamSource(Aa),aa.connect(da),C=Y.createAnalyser(),C.fftSize=1024,aa.connect(C),ne=Date.now(),Z=0;let Qa=Aa.getAudioTracks()[0];return T===
"lista"&&(N=null),Qa.addEventListener("ended",()=>{ke===Aa&&(L=Date.now(),T!=="lista"&&!f&&!N&&(N={id:Ma&&Ma.id||B,n:pa()}),v(),Ba.cerrado(),Ga("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),xa(),T===
"graba"&&!X&&Ra.corte(),T!=="lista"&&ae())}),Ea=Date.now(),Va=-99,Pa!==pa()&&(n=!1),await $e(),!0}catch(Aa){let Pa=Aa&&Aa.name;return Ga(Pa==="NotAllowedError"||Pa==="SecurityError"?f?"El micrófono está bloqueado. Toca e\
l candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":Pa===
"NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":Pa==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a to\
car para intentar otra vez.","mal"),!1}finally{clearTimeout(Se),z(),ua--,xa()}}function v(){if(aa){try{aa.disconnect()}catch{}aa=null}if(ke){let t=ke;ke=null,t.getTracks().forEach(g=>g.stop())}We()}let N=null;function ae(){
setTimeout(async()=>{if(je&&document.hidden)return ae();if(!(ke||T==="lista")){if(N&&(await ea(),!Ve.some(t=>he(t)||!t.raro)))return l("falta").hidden&&gt("Se soltó tu micrófono y nadie te oye. Conéctalo: vuelve solo."),
ae();await oa()?Ue():ae()}},2500)}let he=t=>!!N&&(t.id===N.id||t.n===N.n);function Ue(){if(!N||!ke)return;let t=pa(),g=T==="graba";t===N.n?(N=null,gt("Volvió tu micrófono."+(g?" Toca «Seguir» cuando quieras.":X?"":" \
Ya te oyen otra vez."),!0)):N.dicho||(N.dicho=!0,gt("Se soltó «"+N.n+"». Mientras vuelve, "+(g?"puedes seguir con":"te oyen por")+" «"+t+"»."))}function re(){if(!N||T==="lista"||ga)return;let t=Ve.find(he);!t||ke&&pa()===
t.n||(B=t.id,oa(!0).then(g=>{g&&Ue()}))}let Oe=t=>t.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),Ve=[],ma=0;
async function ea(){let t=[];try{t=await navigator.mediaDevices.enumerateDevices()}catch{}Ba.leer(t),t=t.filter(z=>z.kind==="audioinput"&&z.label);let g=t.find(z=>z.deviceId==="default");Ve=t.filter(z=>z.deviceId&&!/^(default|communications)$/.
test(z.deviceId)).map(z=>({id:z.deviceId,n:Oe(z.label),raro:jl.test(z.label),equipo:!!g&&g.label.endsWith(z.label)})),Ve.sort((z,Se)=>z.raro-Se.raro||Se.equipo-z.equipo)}let ra=()=>Ve.find(t=>t.id===B)||(f?null:Ve[0])||null;
async function $e(){if(await ea(),!Ve.length)return;let t=l("cual");t.textContent="";let g=(Se,_e)=>{let Xe=document.createElement("option");Xe.value=Se,Xe.textContent=_e,t.appendChild(Xe)};f&&g("","El de este equipo"),Ve.
forEach(Se=>g(Se.id,Se.n+(Se.equipo?" (el de este equipo)":Se.raro?" · programa, no micrófono":"")));let z=ke&&!f&&Ve.find(Se=>Se.n===pa());t.value=(z||ra()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&
navigator.mediaDevices.addEventListener("devicechange",()=>{Tn=!1,Ba.antes(),clearTimeout(ma),ma=setTimeout(async()=>{await ea(),await $e(),Ba.cambio(),re()},250)});let pa=()=>ke?Oe(ke.getAudioTracks()[0].label):"",Ca=!1,
ja=(t,g)=>{ce=t,Ca=!!g,pe=Date.now()+7e3,Ga(t,"ojo")};async function Xa(){if(d||f||T!=="lista")return;d=!0;let t=pa(),g=B;qe.add(t),Ga(`«${t}» no da sonido. Pruebo otro micrófono…`,"ojo");let z=new Set([t]);for(let{
id:Se,n:_e}of Ve.slice())if(!(z.has(_e)||!ke||T!=="lista")&&(z.add(_e),B=Se,!!await oa())){for(let Xe=0;Xe<14&&!Z;Xe++)await new Promise(fa=>setTimeout(fa,100));if(Z){d=!1,ja(`«${t}» no da sonido, así que puse «${_e}\
». Habla para probarlo.`),Ba.abierto();return}qe.add(_e)}ke&&T==="lista"&&(B=g,await oa()),d=!1,S=!0}let za=0,Va=-99,Ea=0,La=0,ba=0,_a=0,rt=0,et=()=>{V.getFloatTimeDomainData(Pe);let t=0,g=0;for(let z of Pe){t+=z*z;let Se=Math.
abs(z);Se>g&&(g=Se)}return g>.985&&(La=Date.now()),10*Math.log10(t/Pe.length+1e-10)};function Fa(t){if(!(!ke||Y.state!=="running")){C.getFloatTimeDomainData(Pe);for(let g of Pe)if(g>1e-5||g<-1e-5){!Z&&b.microfono!==B&&(b.
microfono=B,q()),Z=t;return}}}let c=it?!mn():!je;function j(){if(!ke||X||Y.state!=="running")return!1;let t=ke.getAudioTracks()[0],g=Date.now()-Math.max(Z,ne);return g<(document.hidden?400:700)||c&&!t.muted&&t.readyState===
"live"&&g<(je?8e3:2e4)}let J=0;setInterval(ie,100);function ie(){if(!Y)return;let t=J=Date.now();T!=="lista"&&Y.state!=="running"&&t-za>1200&&(za=t,Ba.revisar(),Y.resume().catch(()=>{}),Ga("El sonido se detuvo. Lo estoy \
encendiendo otra vez…","mal")),M&&!M.solas&&Ta.dentro().length&&Ho();let g=T==="graba",z=g&&Ra.enPausa(),Se=te=Ta.medir(),_e=Ta.privado(),Xe=T==="lista"?"":Ta.nombres(),fa=[T,X,!!ke,z].join();if(fa!==$&&($=fa,Ta.cambio()),
Se&&!se&&Za.habla(),!ke){Me=-99,ha.nivelar(Se),st.nivelar(Se),Sa.son.nivelar(Se),vt.voz(!1),p.style.setProperty("--n",0),g&&!ga&&Ga(z?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abri\
r tu micrófono.","ojo");return}let Ma=Me=et();Fa(t);let Aa=t-Math.max(Z,ne);g&&je&&!X&&!z&&!ga&&Z&&Aa>2e3&&Ra.corte(),!Z&&Aa>1500&&!S&&!d&&!f&&T==="lista"&&Xa(),Va=Math.max(Va-1.1,Ma),Ma>-52&&(Ea=t),Ma>-38&&(ba=t,n=!0);
let Pa=!X&&t-ba<900;(Pa||st.suena())&&!se&&Za.habla(),ha.nivelar(Pa||Se),st.nivelar(Pa||Se),Sa.son.nivelar(Pa||Se),vt.voz(!X&&Ma>-38),Ba.vigilar(t),p.style.setProperty("--n",Math.max(0,Math.min(1,(Ma+58)/46)).toFixed(2));
let Qa=String(X&&T!=="lista"&&t-ba<700);p.dataset.habla!==Qa&&(p.dataset.habla=Qa);let nt=X&&T==="aire"&&qa<.01&&!ha.cancion()&&!ha.separador()&&!Sa.son.suenan()&&!st.suena();nt||(rt=t),!(be||ga||d||t-_a<700)&&(_a=t,z?Ga(
"En pausa: no se está grabando nada.","ojo"):X?Ga(t<pe&&Ca?ce:P?"Suena tu despedida. Al acabar se cierra solo. Si quieres seguir, abre tu micrófono.":M&&R&&ha.cancion()?_e?"Suena tu entrada. Mientras, hablan solo entre\
 ustedes. Cuando acabe se abren los micrófonos.":"Suena tu entrada. Tu micrófono se abre solo cuando acabe.":_e?g?"Hablan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Xe?"T\
u micrófono está cerrado. Se oye a "+Xe+(ha.cancion()?" y la música.":"."):st.suena()?"Micrófono cerrado: se oye la otra página"+(ha.cancion()?" y la música.":"."):ha.cancion()?"Micrófono cerrado: solo se oye la mú\
sica.":Sa.son.fondo()&&Sa.son.suenan()?"Micrófono cerrado: solo se oye el fondo.":nt?"Micrófono cerrado y sin música: la radio está en silencio.":g?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oy\
entes no te escuchan.",t-rt>4e3&&!Xe&&!_e?"mal":"ojo"):Aa>2500&&!(f&&Z)?Ga(Z?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono\
 tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):t<pe&&(Ca||!n)?Ga(ce,"ojo"):t-Ea>3500?Ga(T==="lista"?"Habla para probarlo: todavía no te oigo. Si \
ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):t-La<1800?Ga("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Va<-34?Ga("Se oye ba\
jito. Acércate o sube el volumen del micrófono.","ojo"):T==="volviendo"?Ga("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):Ga(T==="aire"?"Te están oyendo bien.":g?"Se está grabando bien.":Ra.
para()==="grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))}let Ce=l("fuego"),xe=Ce.getContext("2d"),Ze=new Uint8Array(128),Je=window.matchMedia&&matchMedia("(p\
refers-reduced-motion: reduce)").matches,ia=0,ya=0,qa=0,na=l("nivel"),r=new Float32Array(72);function A(){let t=Ce.clientWidth||260,g=Math.min(window.devicePixelRatio||1,2);ia=t,Ce.width=Ce.height=Math.round(t*g),xe.setTransform(
g,0,0,g,0,0)}function D(t){if(requestAnimationFrame(D),document.hidden||t-ya<32)return;ya=t,(!ia||Ce.clientWidth!==ia)&&A();let g=ia/2,z=ia*.315,Se=!!(Y&&ke),_e=T==="aire";Se&&K.getByteFrequencyData(Ze),xe.clearRect(0,0,
ia,ia),xe.lineCap="round";for(let Xe=0;Xe<72;Xe++){let fa=Math.abs((Xe+36)%72-36)/36,Ma=Se?Math.pow(Ze[2+Math.floor(fa*58)]/255,1.5):0,Aa=Je?.05:.05+.035*Math.sin(t/700+Xe*.7);r[Xe]+=(Math.max(Ma,Aa)-r[Xe])*.38;let Pa=Xe/
72*Math.PI*2+Math.PI/2,Qa=3+r[Xe]*ia*.15,nt=Math.cos(Pa),jt=Math.sin(Pa);xe.strokeStyle=X?"rgba(180,160,200,.35)":`hsla(${8+r[Xe]*42},100%,${46+r[Xe]*24}%,${Se?.95:.4})`,xe.lineWidth=ia*.0135,xe.beginPath(),xe.moveTo(g+nt*
z,g+jt*z),xe.lineTo(g+nt*(z+Qa),g+jt*(z+Qa)),xe.stroke()}if(Y){O.getFloatTimeDomainData(Pe);let Xe=0;for(let fa=0;fa<512;fa++){let Ma=Math.abs(Pe[fa]);Ma>Xe&&(Xe=Ma)}qa=Math.max(Xe,qa*.9),na.style.transform=`scaleX(${Math.
min(1,Math.pow(qa,.6)).toFixed(3)})`}if(_e||T==="graba"&&!Ra.enPausa()){let Xe=.5+.5*Math.sin(t/420);xe.strokeStyle=`rgba(${_e?"255,70,20":"251,238,214"},${.25+Xe*.35})`,xe.lineWidth=2,xe.beginPath(),xe.arc(g,g,z-5,0,7),
xe.stroke()}}requestAnimationFrame(D);let be=null,x=null,I=t=>p.querySelectorAll("[data-grabarme]").forEach(g=>Ha(g,t));function me(){if(be||T!=="lista")return;if(x){x.pause(),x=null,xa();return}if(!ke||!window.MediaRecorder)
return;let t=MediaRecorder.isTypeSupported(en)?en:"",g=new MediaRecorder(Ye.stream,t?{mimeType:t}:{}),z=[];be=g;let Se=6,_e=()=>{be!==g||g.state==="inactive"||(I(Se?"Habla ahora… "+Se:"Un momento…"),Ga("Grabando tu p\
rueba. Solo la oyes tú.","bien"),Se-- >0?setTimeout(_e,1e3):g.stop())};g.ondataavailable=Xe=>{Xe.data.size&&z.push(Xe.data)},g.onstop=()=>{if(be=null,g.callada||T!=="lista"){xa();return}let Xe=URL.createObjectURL(new Blob(
z,{type:g.mimeType})),fa=new Audio(Xe);x=fa,Ba.por(fa),fa.onended=fa.onpause=()=>{URL.revokeObjectURL(Xe),x===fa&&(x=null),xa()},fa.play().catch(()=>{x=null,xa()}),xa()},g.start(),_e()}let Ke=()=>{if(be){be.callada=!0;try{
be.stop()}catch{}}x&&x.pause()},wa=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",ka=(t,g)=>JSON.stringify({type:"hello",data:{mime:en,user:t.u,password:t.p,audio:{channels:2,
bitrate:g}}});function $a(t,g){let z=String(t&&t.reason||"");return/auth/i.test(z)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(z)?{clave:!0,t:"Falta el usuari\
o o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(z)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:g?"La emisor\
a cortó la conexión"+(z?" («"+z+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let Da=()=>{let t=l("usuario").value.trim(),g=l("clave").value;return t&&g?{u:t,
p:g}:null};function Ya(){let t=Da();if(!t)return Vt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let g=l("comprobar");return g.disabled=!0,g.textContent="Comprobando…",Vt(""),new Promise(z=>{let Se=!1,
_e=!1,Xe=0,fa=(Aa,Pa,Qa)=>{_e||(_e=!0,clearTimeout(Xe),g.disabled=!1,g.textContent="Comprobar la clave",sa=Aa,Vt(Pa,Qa),Aa&&at(t),xa(),z(Aa))},Ma;try{Ma=new WebSocket(wa(),"webcast")}catch{fa(!1,"No se pudo llegar a la e\
misora.","mal");return}Xe=setTimeout(()=>{try{Ma.close()}catch{}fa(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Ma.onopen=()=>{Se=!0,Ma.send(ka(t,128)),setTimeout(()=>{Ma.readyState===1&&(fa(!0,"Clave cor\
recta. No salió nada al aire.","bien"),Ma.close(1e3))},ts)},Ma.onclose=Aa=>{let Pa=$a(Aa,Se);fa(!1,Pa.t,"mal")}})}function at(t){if(b.usuario=t.u,q(),sa=!0,window.PasswordCredential&&navigator.credentials)try{navigator.
credentials.store(new window.PasswordCredential({id:t.u,password:t.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}let Vn=!1,an=0;async function ds(){let t=an;if(an=Date.now(),!(an-t<600||_)){if(T==="graba")
return Ra.terminar();if(T==="lista"&&Ra.para()==="grabar")return Ke(),Ra.empezar();if(T!=="lista")return Qo();if(!Vn){Vn=!0;try{await fs()}finally{Vn=!1}}}}async function fs(){if(ft(""),yi.enOtra())return yi.avisarOtra();
if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(en))return ft(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador\
 no puede transmitir. Abre la cabina en Chrome.");if(Fe(),!l("titulo").value.trim())return ft("Ponle nombre a tu programa.","titulo");if(!Da())return ft("Falta tu clave de locutor.",l("usuario").value.trim()?"clave":"usu\
ario");Na.parar(),Za.sostener();let t=g=>(Za.soltar(),ft(g));if(!ke){if(!await oa())return t("Primero hay que abrir el micrófono.");Ba.abierto()}if(Ke(),H&&H.live&&H.live.is_live&&(await It(),H&&H.live&&H.live.is_live))
return t("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");lt(oe),n||X?$n():Vo()}function Bn(){lt(!1),oe&&ke&&(v(),Ba.cerrado())}function Vo(t=$n,g="Salir así"){let z=0,Se=Xe=>()=>{clearInterval(
z),Wa(),Xe()},_e=()=>{t===$n&&Za.soltar()};St("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otr\
o",Se(()=>{_e(),ft("Elige otro micrófono y habla para probarlo.","cual")}),"",!0],[g,Se(t)]]),z=setInterval(()=>{l("hoja").hidden?(clearInterval(z),_e()):n&&Se(t)()},150)}let Hn=0;function $n(){let t=Oa.entrada();ha.traer(
[t,Oa.despedida()]);let g=X?5:3;T="conectando",ha.cerrar(),tt("mic"),xa(),window.scrollTo(0,0);let z=()=>St("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${g+1}</p><p>${t?"<b>Primero suena tu entrada.</b> "+(X?
"Tu micrófono está cerrado: lo abres cuando quieras hablar.":Ta.dentro().length?"Cuando acabe se abren solos tu micrófono y el de quien te acompaña.":"Tu micrófono se abre solo cuando acabe."):X?"<b>Entras con el mi\
crófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(X?[["Abrir mi micrófono",()=>{oe=!1,lt(!1),z()}]]:[]).concat([["Todavía no",()=>{Date.
now()-an<600||(clearTimeout(Hn),Za.soltar(),T="lista",Bn(),Wa(),xa())}]]));z();let Se=()=>{let _e=l("cuenta");if(_e&&(_e.textContent=g),g-- >0){Hn=setTimeout(Se,1e3);return}ln=l("mic"),Wa(),Ne=Da(),ye=0,Qe=0,ta=0,we=0,fe=
!1,on(),Bo(t),gn()};Se()}function Bo(t){if(!t)return;let g=!X;g&&lt(!0),M={m:t,abre:g,ya:!1,solas:!1},Ta.dentro().length&&Ho()}function Ho(){M.solas=!0,Ta.privado()||Ta.secreto(!0)}function $o(){let t=M;M=null,t&&t.solas&&
!t.abre&&Ta.privado()&&Ta.secreto(!1)}function Fo(){!M||M.ya||(M.ya=!0,ha.cortina(M.m,1),R=M.abre,ha.alDia(),xa())}function gn(){clearTimeout(Be),Be=0;let t=Number(b.kbps)||128,g={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1,
dado:0,ido:0,idoEn:0};ve=g,xa();try{g.ws=new WebSocket(wa(),"webcast")}catch{return yn(g,null)}let z=setTimeout(()=>{if(!g.abierto){try{g.ws.close()}catch{}yn(g,null)}},12e3);g.ws.onopen=()=>{if(clearTimeout(z),g.abierto=
!0,ve!==g){g.ws.close(1e3);return}g.ws.send(ka(Ne,t)),g.rec=new MediaRecorder(Ye.stream,{mimeType:en,audioBitsPerSecond:t*1e3}),g.rec.ondataavailable=Se=>{Se.data.size&&g.ws.readyState===1&&(g.dado+=Se.data.size,g.ws.send(
Se.data))},g.rec.start(1e3),Fo(),setTimeout(()=>{ve===g&&g.ws.readyState===1&&ps(g)},ts)},g.ws.onclose=Se=>{clearTimeout(z),yn(g,Se)}}function ps(t){t.seguro=!0;let g=T==="volviendo";if(T="aire",ta=0,on(),ye||(ye=Date.now()),
Za.sosteniendo()||Za.sostener(),at(Ne),Vt(""),Xo(),!g){Oa.empezo(),ys(),Ko(),b.emisiones=[{en:Date.now(),t:b.titulo,h:b.habla}].concat(b.emisiones||[]).slice(0,80),q();try{history.pushState({afCabina:1},"")}catch{}}Wn(),
ha.alDia(),xa(),setTimeout(It,4e3),Sa.son.alistarFondo(),document.hidden&&!se&&(se={en:Date.now(),reloj:Y.currentTime,cayo:!1},Za.sale())}function yn(t,g){if(t.fin)return;if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.
rec.stop()}catch{}if(ve!==t||(ve=null,de))return;let z=$a(g,t.abierto);if(!ye||z.clave){wn(!!ye?z.t:""),z.clave&&(sa=!1,Vt(z.t,"mal")),ft(z.t,z.clave?"clave":"");return}if(se&&(se.cayo=!0),T="volviendo",fe=!1,on(),ta||(ta=
Date.now(),Qe=0),Date.now()-ta>ql&&!se){wn("Se perdió la conexión y no se pudo volver.");return}Be=setTimeout(gn,as[Math.min(Qe++,as.length-1)]),xa()}window.addEventListener("online",()=>{T==="volviendo"&&!ve&&!de&&(clearTimeout(
Be),gn()),Ta.mira()});let Go=0;function ms(){let t=Date.now(),g=t-Go>3e3,z=ve;if(Go=t,T!=="aire"||!z||!z.ws)return;let Se=z.ws.bufferedAmount,_e=z.dado-Se;if(g||!z.idoEn||_e>z.ido||!Se)z.ido=_e,z.idoEn=t;else if(t-z.idoEn>
(window.AF_ATASCO||2e4)){try{z.ws.close()}catch{}yn(z,null)}}function bs(){clearTimeout(Be),Be=0;let t=ve;if(ve=null,de=!0,ta=0,T="volviendo",fe=!1,on(),t){if(t.fin=!0,t.rec&&t.rec.state!=="inactive")try{t.rec.stop()}catch{}
try{t.ws.close(1e3)}catch{}}xa()}function hs(){de=!1,Qe=0,lt(!0),gn()}function Qo(){if(T==="conectando"){l("hoja").hidden||Wa(),wn("");return}if(P){Fn();return}let t=Oa.despedida(),g=()=>{Wa(),Wo(900)};St("¿Terminar la t\
ransmisión?",t?"<p>Con <b>Despedirme</b> se cierra tu micrófono, suena tu música de despedida y el programa termina solo.</p>":"<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Wa,"",!0]].concat(t?
[["Terminar ya",g],["Despedirme",()=>{Wa(),Jo(()=>Wo(1300))},"fuerte"]]:[["Sí, terminar",g,"fuerte"]]))}function Wo(t){_||(_=!0,Le(W,0,.25),setTimeout(()=>{_=!1,wn("fin"),Le(W,1)},t))}function Jo(t){let g=Oa.despedida();
if(!g){t();return}an=Date.now(),Ta.dentro().length&&!Ta.privado()&&Ta.secreto(!0),lt(!0),ha.cortina(g,2),P=t,ha.alDia(),xa()}let Fn=()=>{let t=P;P=null,t()};function wn(t){Et.porque(t==="fin"?"":t),P=M=null,Ta.privado()&&
Ta.secreto(!1),clearTimeout(Be),clearTimeout(Hn),Be=0;let g=ye?(Date.now()-ye)/1e3:0,z=ve;if(ve=null,Ne=null,g&&b.emisiones&&b.emisiones[0]&&(b.emisiones[0].fin=Date.now(),q()),z){if(z.fin=!0,z.rec&&z.rec.state!=="inacti\
ve")try{z.rec.stop()}catch{}try{z.ws.close(1e3)}catch{}}de=!1,Za.soltar(),T="lista",ye=0,g&&(oe=!1),Bn(),g?(ha.callar(),Sa.acabo(),st.quitar()):ha.sinCortinas(),Oa.acabo(),ue&&(ue.release().catch(()=>{}),ue=null);let Se=ws();
try{history.state&&history.state.afCabina&&history.back()}catch{}xa(),It(),g&&Se.then(_e=>{Ae=_e,St(t==="fin"?"Programa terminado":"Se cortó el programa",`<p>${t==="fin"?"Gracias por servir. La radio ya sigue con su pro\
gramación.":t}${g>15?" Lo que salió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${ns(g)}</dd>${we?`<dt>Máximo de oyentes</dt><dd>${we}</dd>`:""}${_e?`<dt>Tu copia</dt><dd\
>${Ll(_e.peso)}</dd>`:""}</dl>`,(_e?[["Descargar la copia",()=>{let Xe=document.createElement("a");Xe.href=_e.url,Xe.download=_e.nombre,document.body.appendChild(Xe),Xe.click(),Xe.remove()},"queda"]]:[]).concat([["Ver mi\
s programas",()=>{Wa(),dt.abrir()}]],g>15?[["Ver el reporte",vs]]:[],[["Listo",Wa,"fuerte"]]))})}function vs(){Wa();let t=Et.reporte();tt("reportes"),t.then(g=>{g&&p.dataset.vista==="reportes"&&vt.irA("reportes","/"+g)})}
let Nt=null,Yo="",tn=0,Zo=t=>{Yo=t.title+"|"+t.artist,tn=0,ve&&ve.ws&&ve.ws.readyState===1&&ve.ws.send(JSON.stringify({type:"metadata",data:t}))};function Xo(){let t=l("titulo").value.trim(),g=l("habla").value.trim();b.titulo=
t,b.habla=g,q(),Nt={title:t||"En vivo",artist:g||e.station},Zo(Nt)}function gs(){if(T!=="aire"||!Nt)return;let t=b.anuncia!==!1&&X&&ha.cancion(),g=t&&!t.e?{title:t.t,artist:t.f?e.station:t.a||e.station}:Nt;g.title+"|"+g.
artist===Yo?tn=0:tn?Date.now()-tn>1400&&Zo(g):tn=Date.now()}function Ko(){let t=l("titulo").value.trim(),g=l("habla").value.trim();t&&(b.recientes=[{t,h:g}].concat((b.recientes||[]).filter(z=>z.t!==t)).slice(0,5),q(),Gn())}
let Gn=()=>{Oa.fichas(),Oa.pintarArmado(),Oa.difunde()},En=null;function ys(){if(b.copia)try{let t=new MediaRecorder(Ye.stream,{mimeType:en,audioBitsPerSecond:128e3}),g=[];t.ondataavailable=z=>{z.data.size&&g.push(z.data)},
t.start(5e3),En={r:t,partes:g,t:l("titulo").value.trim(),d:new Date}}catch{En=null}}function ws(){let t=En;return En=null,t?(Ae&&(URL.revokeObjectURL(Ae.url),Ae=null),new Promise(g=>{let z=()=>{let Se=new Blob(t.partes,{
type:"audio/webm"}),_e=t.d,Xe=fa=>String(fa).padStart(2,"0");g(Se.size?{url:URL.createObjectURL(Se),peso:Se.size,nombre:(t.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+_e.getFullYear()+"-"+Xe(_e.getMonth()+1)+
"-"+Xe(_e.getDate())+" "+Xe(_e.getHours())+"."+Xe(_e.getMinutes())+".webm"}:null)};if(t.r.state==="inactive")z();else{t.r.onstop=z;try{t.r.stop()}catch{z()}}})):Promise.resolve(null)}let ei=0,ai=0,nn=0,on=()=>{Re=0,ee=!1},
ti=()=>{T==="aire"&&++Re>=(fe?3:9)&&(fe=!1,ee=!0,rn())},ni=()=>!!nn&&Date.now()-nn>2e4,Qn=()=>H&&H.listeners&&H.listeners.current||0,oi=()=>Math.max(0,Qn()-(ni()?1:0)),ii=()=>{let t=Qn(),g=ni()&&t>0;return t===1?g?"1 oye\
nte: tú":"1 oyente":t+" oyentes"+(g?", contigo":"")};function It(){return clearTimeout(ei),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store",signal:window.AbortSignal&&AbortSignal.timeout?AbortSignal.timeout(9e3):void 0}).
then(t=>t.ok?t.json():Promise.reject()).then(t=>{H=t,ai=Date.now();let g=!!(t.live&&t.live.is_live);T==="aire"&&(we=Math.max(we,oi()),g?(fe=!0,on()):ti()),l("oyentes").innerHTML=va.gente+" "+ii(),l("oyentes").hidden=!1,rn()}).
catch(()=>{H=null,ti(),rn()}).then(()=>{ei=setTimeout(It,T==="aire"&&(!fe||Re)?4e3:12e3)})}function rn(){let t=H&&H.now_playing&&H.now_playing.song,g=l("suena");if(T==="graba")g.textContent="La radio sigue con lo suyo: e\
sto no sale al aire.";else if(T==="aire")g.textContent=fe?c?f||it?"Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.":"La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.":"\
Estás en toda la radio. Si sales de aquí, tu música sigue.":ee?"No puedo confirmar que te oigan. Revisa tu internet: si se corta, vuelvo a entrar sola.":"Entrando… los oyentes te oirán en unos segundos.";else if(T===
"volviendo")g.textContent=de?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(T==="conectando")g.textContent="Entrando a la emisora…";else if(!H)g.textContent=
navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(H.live&&H.live.is_live)g.textContent="Ahora mismo hay alguien al aire: "+(w(t&&t.title)||"programa en viv\
o");else{let z=Math.round((H.now_playing&&H.now_playing.remaining||0)-(Date.now()-ai)/1e3);Ha(g,"En la radio suena "+(w(t&&t.title)||"la programación")+(z>0?" · le quedan "+Math.floor(z/60)+":"+String(z%60).padStart(2,
"0"):""))}}async function Wn(){try{navigator.wakeLock&&T!=="lista"&&!ue&&(ue=await navigator.wakeLock.request("screen"),ue.addEventListener("release",()=>{ue=null}))}catch{}}document.addEventListener("visibilitychange",()=>{
if(T==="graba"&&Ra[document.hidden?"sale":"vuelve"](),document.hidden){(T==="aire"||T==="volviendo")&&Y&&(se={en:Date.now(),reloj:Y.currentTime,cayo:!1},Za.sale());return}let t=se;se=null,Wn(),Y&&Y.state!=="running"&&Y.resume().
catch(()=>{}),T==="lista"?It():t&&Es(t)});let ri=t=>t<60?Math.round(t)+" segundos":Math.floor(t/60)+" min "+Math.round(t%60)+" s";function si(){ke&&!X&&setTimeout(()=>{T!=="lista"&&ke&&!X&&!ga&&!document.hidden&&(je?Date.
now()-Z>1200||ke.getAudioTracks()[0].muted:!j())&&oa(!0)},1300)}function Es(t){let g=(Date.now()-t.en)/1e3,z=Za.vuelve()||{canciones:[],nada:0},Se=g-(Y.currentTime-t.reloj),_e=z.canciones,Xe="la radio siguió con su progr\
amación.",fa=it&&!X&&z.sinVoz>3e3?mn()?" Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.":" Tu voz se cortó "+ri(z.sinVoz/1e3)+": otra aplicación usó el sonido, o no abriste la C\
abina en Safari.":"";if(si(),z.cedida){gt("Volviste al aire"+(Sa.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Xe+" Abre tu micrófono para hablar.",!0);return}if(t.cayo){gt((T==="aire"?"Estás otra vez \
al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Xe,!0);return}if(Se>7){gt("Sigues al aire. Tu teléfono detuvo la Cabina "+ri(Se)+" y en ese rato "+Xe+fa,!0);return}g<3||!f&&!_e.length&&!z.fondo&&
!t.cerro||gt("Sigues al aire. "+(_e.length?"Mientras no estabas siguió tu música: «"+_e[_e.length-1]+"».":z.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":fa?"":"Nada se cortó.")+(X?" Tu micr\
ófono está cerrado.":fa),!0)}window.addEventListener("beforeunload",t=>{(T==="aire"||T==="volviendo"||T==="graba"||Ra.subiendo()||Ct.sube()||Ta.dentro().length)&&(t.preventDefault(),t.returnValue="")}),window.addEventListener(
"popstate",()=>{if(!Jn.atras()&&(T==="aire"||T==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Qo()}});let Jn=rr(),Yn=t=>document.documentElement.classList.toggle("cb-tapado",t||!l("hoja").hidden||ha.abierta()||
Ra.abierta()||dt.abierta()||Ta.abierta()||Ct.abierta()),Sn=(t,g)=>Et.anota(t,g),ha=Ni({anota:Sn,$:l,I:va,CFG:e,O:b,recordar:q,motor:Fe,limpiarTitulo:w,movil:f,tapar:Yn,atras:Jn,almacen:()=>Ct.almacen,ver:t=>tt(t),alAire:()=>T!==
"lista",hablaLuego:()=>R&&no(),sinFonos:()=>T!=="lista"&&!!ke&&!X&&!Ba.oye(),sinMusica:()=>Cs(),hablando:()=>!X,despide:()=>!!P,sigue:()=>oo(),noSono:t=>gt("«"+t.t+"», tu música de "+(t.e===1?"entrada":"despedida")+",\
 no se pudo tocar."),renombrada:(t,g)=>Oa.renombrar(t,g),olvidadas:t=>Oa.olvidar(t),empieza:t=>{(!t||t.e!==2)&&oo(),M&&M.ya&&(!t||t.e!==1)&&$o(),Sa.son.pararFondo(),T==="lista"&&Na.parar(),setTimeout(Kn,60)},oir:()=>Na,cerrada:()=>St(
"Se cerró tu sesión del panel","<p>Por eso no suena la música de la radio. Ábrela, entra como siempre y vuelve aquí: "+(T==="graba"?"tu grabación":"tu programa")+" sigue.</p><p>Mientras tanto puedes poner música <b\
>de este equipo</b>.</p>",[["Ahora no",Wa,"",!0],["Abrir el panel",()=>{window.open("/login","_blank","noopener"),Wa()},"fuerte"]])}),Zn=t=>{try{navigator.vibrate&&navigator.vibrate(t)}catch{}},Ba=Zi({$:l,O:b,recordar:q,
motor:Fe,suave:Le,hoja:St,cerrarHoja:Wa,abrirMic:oa,avisar:t=>ja(t,!0),pintar:()=>xa(),yo:()=>({fase:T,mudo:X,flujo:ke,crudo:C,senal:Z,mics:Ve,ocupado:!!be||!!ga||d})}),Sa=Wi({anota:Sn,$:l,O:b,recordar:q,motor:Fe,movil:f,
mesa:()=>ha,pintar:()=>xa(),yo:()=>({aire:T!=="lista",graba:T==="graba",abierto:!!ke,oye:Ba.oye()})}),Za=Xi({movil:je,foto:e.logo,otraVez:()=>Kn(),mirar:()=>{Date.now()-J>150?ie():(Fa(Date.now()),te=Ta.medir())},mesa:()=>ha,
pausar:()=>Ra.alternar(),son:()=>Sa.son,sinPrueba:()=>Sa.dejarPrueba(),ceder:bs,retomar:hs,yo:()=>({aire:T==="aire"||T==="volviendo",graba:T==="graba",pausa:T==="graba"&&Ra.enPausa(),mudo:X,abierto:!je&&!X&&(!!ke||Date.now()-
L<1e4),parado:!!Y&&Y.state!=="running",voz:j()||Ta.acompanan(),habla:Math.max(ke&&!X?ba:0,st.cuando(),Ta.cuando()),otra:st.puesta(),suena:!!ha.cancion()||!!ha.separador()||Sa.son.suenan()>0||st.suena(),cancion:ha.cancion()})}),
st=ji({$:l,O:b,movil:f,motor:Fe,piezas:()=>Ie,avisar:t=>ja(t,!0),pintar:()=>xa(),anota:Sn}),An=window.AF_WEB||e.webOrigin,vt=ir({$:l,web:An,ver:t=>tt(t),seVe:t=>(window.innerWidth<900||ao()?p.dataset.vista:t==="guion"?p.
dataset.centro:p.dataset.derecha)===t,sinLeer:Ss,hola:t=>{t==="mensajes"&&Ta.mira()},pantalla:t=>{p.dataset.pantalla=String(t),Mn()},trae:(t,g)=>Ct.trae(t,g),yo:()=>{let t=ha.cancion(),g=ha.queda();return{alAire:T==="air\
e"||T==="volviendo",desde:ye||null,microfono:ke?X?"cerrado":"abierto":"apagado",cancion:t?t.t:null,quedan:t&&g?Math.round(g):null}}});function Ss(t){Xn=t,p.querySelectorAll(".cb-cuantos").forEach(g=>{g.hidden=!t,Ha(g,t>99?
"99+":String(t))}),l("ver-mens").setAttribute("aria-label",t?"Mensajes, "+t+" sin leer":"Mensajes"),hi()}let Xn=0,Ut={$:l,I:va,CFG:e,O:b,recordar:q,motor:Fe,movil:f,limpiarTitulo:w,hoja:St,cerrarHoja:Wa,tapar:Yn,atras:Jn,
faltar:t=>ft(t),contarle:(t,g)=>gt(t,!!g),pintar:()=>xa(),mesa:()=>ha,efectos:()=>Sa,audifonos:Ba,casa:()=>h,oir:()=>Na,escuchar:()=>di(),sinVolumen:it,usa:t=>Oa.usa(t)},dt=ki(Object.assign({hizo:(...t)=>Et.hizo(...t),grabadora:()=>Ra,
zona:()=>H&&H.station&&H.station.timezone||"America/Chicago",aire:()=>T!=="lista"&&T!=="graba",grabar:()=>{tt("mic"),Ra.elegir("grabar"),window.scrollTo(0,0)}},Ut)),li=!1,Ra=yr(Object.assign({hayEntrada:()=>!!Oa.entrada(),
entrada:()=>b.entradaGraba===!1?null:Oa.entrada(),cambiaEntrada:()=>{b.entradaGraba=b.entradaGraba===!1,q()},alistarEntrada:Bo,ponerEntrada:Fo,hayDespedida:()=>!!Oa.despedida(),despedirse:Jo,despide:()=>!!P,despideYa:()=>{
Le(W,0,.25),setTimeout(()=>{P&&Fn(),Le(W,1)},350)},traer:()=>ha.traer([Oa.entrada(),Oa.despedida()]),pronto:t=>{li=t,t&&Na.parar(),Ta.cambio()},guardada:t=>Et.guardada(t),programas:()=>dt,abrirMic:t=>oa(t),voz:t=>lt(t),habla:()=>{
oe=!1},despierta:()=>Wn(),sigueFuera:()=>c,esperarVoz:t=>Vo(t,"Grabar así"),nodo:()=>Ge,chorro:()=>Ye.stream,yo:()=>({aire:T==="aire"||T==="volviendo",mudo:X,callado:oe,flujo:ke,oida:n,conSenal:Z}),fase:t=>{t==="lista"&&
Ta.privado()&&Ta.secreto(!1),T=t,_a=0,t==="graba"?(Oa.empezo(),c&&Za.sostener()):t==="lista"&&(P=M=null,Oa.acabo(),Za.soltar(),st.quitar()),t==="graba"&&tt("mic"),Ta.cambio()},suelta:()=>{oe=!1,Bn(),ue&&(ue.release().catch(
()=>{}),ue=null)}},Ut)),Ta=Ir(Object.assign({cb:p,web:An,correo:(...t)=>vt.correo(...t),nodos:()=>Ie,anota:Sn,hizo:(...t)=>Et.hizo(...t),silenciar:t=>{let g=t?M:null,z=R;lt(t),g&&(M=g,R=z,ha.alDia(),xa())},aMensajes:()=>tt(
"mensajes"),yo:()=>({fase:T,mudo:X,flujo:ke,pausa:T==="graba"&&Ra.enPausa(),pronto:T==="conectando"?"aire":li?"graba":"",titulo:b.titulo||"",habla:(b.habla||"").trim(),nivel:Me,hace:ci(),queda:Oa.queda(),plazo:Oa.plazo()}),
ecoDe:()=>{if(!ke||ga||!De())return;ke.getAudioTracks()[0].getSettings().echoCancellation===!1&&oa(!0)},timbre:()=>{Zn([90,60,90]),!(!Y||Y.state!=="running"||T!=="lista"&&!Ba.oye())&&[[784,0],[1047,.16]].forEach(([t,g])=>{
let z=Y.createOscillator(),Se=Y.createGain(),_e=Y.currentTime+g;z.frequency.value=t,Se.gain.setValueAtTime(0,_e),Se.gain.linearRampToValueAtTime(.16,_e+.015),Se.gain.exponentialRampToValueAtTime(.001,_e+.5),z.connect(Se),
Se.connect(h),z.start(_e),z.stop(_e+.55)})},hablan:t=>l("inv-on").toggleAttribute("data-habla",t.length>0)},Ut)),Et=Br({movil:f,correo:(...t)=>vt.correo(...t),empieza:()=>Ta.empieza(),cuentas:()=>Ta.cuentas(),mira:()=>({
fase:T,desde:ye,cedida:de,flujo:!!ke,mudo:X,pausa:T==="graba"&&Ra.enPausa(),fuera:!c&&!!se,cancion:ha.cancion(),fondo:Sa.son.suenan()?Sa.son.fondo():null,efecto:Sa.activa()==="natural"?"":Sa.nombre(),titulo:Nt&&T!=="grab\
a"?Nt.title:b.titulo,habla:b.habla,habla1:!!ke&&!X&&Date.now()-ba<900,suena:!!ha.cancion()||!!Sa.son.fondo()&&Sa.son.suenan()>0||st.suena(),ellos:te,oyentes:H&&H.listeners?oi():null})}),ci=()=>T==="graba"?Math.round(Ra.dura()*
1e3):ye?Date.now()-ye:null,Oa=es(Object.assign({cb:p,web:An,correo:(...t)=>vt.correo(...t),hizo:(...t)=>Et.hizo(...t),cambio:()=>Ta.cambio(),acompanado:()=>Ta.dentro().length>0,yo:()=>({fase:T,confirmada:fe,lleva:ci()||0})},
Ut)),Ct=Gr(Object.assign({pide:dt.pide,enviar:dt.enviar,buscar:dt.buscar,entrar:dt.entrar,misProgramas:t=>dt.abrir(t),oirPrograma:dt.oirlo,aReportes:()=>tt("reportes"),hizo:(...t)=>Et.hizo(...t),zona:()=>H&&H.station&&H.
station.timezone||"America/Chicago",np:()=>H,oyentes:()=>Qn()?ii():"",yo:()=>({fase:T}),seVe:()=>p.dataset.vista==="radio"},Ut)),Tn=!1,ui=()=>T==="aire"||T==="volviendo",Na=Jr(Object.assign({radio:k,sesion:()=>We(),np:()=>H,
yo:()=>({fase:T}),conBoton:()=>p.dataset.pantalla!=="true"&&(window.innerWidth>=900||["mic","radio"].includes(p.dataset.vista)),calla:()=>{T==="lista"&&(ha.pausar(),Sa.son.pararFondo())},cambia:()=>{!Na.radio()||!Na.suena()?
nn=0:nn||(nn=Date.now()),ha.oido(),dt.oido(),Ct.oido(),fi()}},Ut));function di(){if(Na.radio()&&Na.suena()){Na.parar();return}if(T==="lista"||!ke||X||Ba.oye()||Tn){Na.oirRadio();return}St("¿Tienes puestos tus audífonos?",
"<p>Tu micrófono está abierto. Si la radio suena por los parlantes, el micrófono la recoge y tu programa se oye repetido.</p>",[["Ahora no",Wa],["Silenciarme y escuchar",()=>{Wa(),lt(!0),Na.oirRadio()}],["Sí, los teng\
o",()=>{Wa(),Tn=!0,Na.oirRadio()},"fuerte"]])}function fi(){let t=l("escucha"),g=Na.radio()&&Na.suena(),z=ui(),Se=String(g);t.hidden=!Na.hayRadio()||T==="graba"||T==="conectando"||!!Na.va(),t.dataset.va!==Se&&(t.dataset.
va=Se,t.setAttribute("aria-pressed",Se),t.firstChild.innerHTML=g?va.pausa:va.play),Ha(t.lastChild,g?Na.comoVa()||"Dejar de escuchar":z?"Oír cómo sale":"Escuchar la radio");let _e=z&&g&&!Na.comoVa();ge&&ge.calla!==_e&&(ge.
calla=_e,Le(ge,_e?0:1,.12))}function pi(){if(T!=="lista")return null;let t=Ra.oyendo(),g=ha.cancion();if(t)return{t:t.t,a:"Tu grabación",alterna:t.alterna};if(g)return{t:g.t,a:g.a,foto:g.art,alterna:ha.alternar,otra:ha.
otra};let z=Sa.son.suenan()?Sa.son.fondo():null;return z?{t:z.n,a:"Fondo",alterna:()=>Sa.son.pararFondo()}:null}function Kn(){T==="lista"&&(We(),Za.deAqui(pi(),Na.activo()))}l("escucha").onclick=()=>di();let Ha=(t,g)=>{t.
textContent!==g&&(t.textContent=g)};function Ga(t,g){let z=l("dice");Ha(z,t),z.dataset.tono=g||""}function Vt(t,g){let z=l("entrada-dice");z.hidden=!t,Ha(z,t),z.dataset.tono=g||""}let As={mic:"mic",cual:"mic",titulo:"pro\
grama",clave:"programa",usuario:"programa"},mi={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},eo="efectos";function tt(t){t==="sonidos"?t=eo:mi[t]==="sonidos"&&(eo=t);let g=mi[t]||t;t==="guion"||t===
"musica"?sn("centro",t):(t==="mensajes"||g==="sonidos")&&sn("derecha",t==="mensajes"?t:"sonidos"),p.dataset.vista!==t&&(p.dataset.vista=t,p.querySelectorAll("[data-ver]").forEach(z=>{z.dataset.ver===g?z.setAttribute("ari\
a-current","page"):z.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),p.querySelectorAll(".cb-lados button").forEach(z=>z.setAttribute("aria-pressed",String(z.dataset.lado===eo))),p.querySelectorAll(
"[data-espacio]").forEach(z=>{z.dataset.espacio===(ao()?t:"mic")?z.setAttribute("aria-current","page"):z.removeAttribute("aria-current")}),t==="separadores"&&ha.precargar(),t==="efectos"&&(Fe(),Sa.son.preparar()),t==="ra\
dio"&&Ct.abrir(),to(),Na.pintar()}function sn(t,g){p.dataset[t]=g,p.querySelectorAll("[data-"+t+"]").forEach(z=>{z!==p&&z.setAttribute("aria-pressed",String(z.dataset[t]===g))}),to()}function ao(){return p.dataset.vista===
"radio"||p.dataset.vista==="reportes"}let to=()=>{vt.mostrar(window.innerWidth<900||ao()?[p.dataset.vista]:[p.dataset.centro,p.dataset.derecha]),Mn()};function Mn(){let t=window.visualViewport,g=window.innerHeight,z=window.
innerWidth<900&&!!t&&t.scale<1.1&&g-t.height>130&&["guion","mensajes","reportes"].includes(p.dataset.vista);p.dataset.teclado=String(z);let Se=z?t.offsetTop:p.querySelector(".cb-alto").getBoundingClientRect().bottom+window.
scrollY,_e=z?g-t.offsetTop-t.height:g-p.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;p.style.setProperty("--arriba",Math.round(p.dataset.pantalla==="true"&&!z?0:Se)+"px"),p.style.setProperty("--abajo",
Math.round(Math.max(0,_e))+"px")}function ft(t,g){let z=l("falta");if(z.hidden=!t,z.dataset.bien="false",Ha(z,t),g){tt(window.innerWidth<900?As[g]:"mic");let Se=l(g);Se.scrollIntoView({block:"center",behavior:Je?"auto":"\
smooth"}),setTimeout(()=>Se.focus({preventScroll:!0}),Je?0:350)}}let bi=0;function gt(t,g){ft(t),l("falta").dataset.bien=String(g),clearTimeout(bi),bi=setTimeout(()=>{l("falta").textContent===t&&ft("")},g?8e3:25e3)}let ln=null;
function St(t,g,z){let Se=null;l("hoja").hidden&&(ln=document.activeElement),l("hoja-t").textContent=t,l("hoja-c").innerHTML=g;let _e=l("hoja-b");_e.textContent="",(z||[["Entendido",Wa,"fuerte"]]).forEach(([Xe,fa,Ma,Aa])=>{
let Pa=document.createElement("button");Aa&&(Se=Pa),Pa.type="button",Pa.textContent=Xe,Pa.className=Ma==="fuerte"?"cb-fuerte":"cb-suave",Pa.onclick=fa,_e.appendChild(Pa)}),l("hoja").hidden=!1,document.documentElement.classList.
add("cb-tapado"),(Se||_e.lastChild).focus({preventScroll:!0})}function Wa(){l("hoja").hidden=!0,Yn(!1),ln&&ln.focus&&ln.focus({preventScroll:!0})}function xa(){We();let t=T==="aire",g=t||T==="volviendo",z=T==="graba",Se=z&&
Ra.enPausa(),_e=Ra.para()==="grabar";p.dataset.fase!==T&&(p.dataset.fase=T,ha.alDia()),p.dataset.pausa=String(Se),l("para").hidden=T!=="lista",p.dataset.mic=ke?X?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",g),Ha(l("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…",graba:Se?"En pausa":"Grabando"}[T]),l("reloj").hidden=!g&&!z;let Xe=l("mic");Xe.querySelector(".cb-\
i").innerHTML=(ke?X:oe)?va.micno:va.mic;let fa=ga?"Abriendo…":ke?g||z?X?"Hablar":"Silenciar":"Cerrar":N&&T!=="lista"?"Buscando tu micrófono…":oe||T!=="lista"?"Abrir micrófono":"Probar micrófono";Ha(Xe.querySelector(
"b"),fa),l("prueba").hidden=!ke||T!=="lista"||_e,l("listos").hidden=T!=="lista"||_e,Ha(l("m-donde"),g?"Sale al aire":z?"Queda en tu grabación":"Fuera del aire solo la oyes tú"),l("m-donde").classList.toggle("cb-sale",g||
z),be||I(x?"Parar la prueba":"Grabar 6 segundos y oírme");let Ma=l("aire");Ma.classList.toggle("cb-fin",T!=="lista"),Ha(Ma.querySelector("b"),T==="lista"?_e?"Empezar a grabar":"Salir al aire":T==="conectando"?"Cancelar":
P?"Terminar ya":"Terminar"),Ha(Ma.querySelector("small"),T==="lista"?_e?"No sale al aire":"Te escucharán en toda la radio":T==="conectando"?"Todavía no te oyen":P?"Suena tu despedida":z?"Para oírla y guardarla":"La ra\
dio sigue con su programación"),l("cambiar").hidden=!t,l("p-entrada").hidden=g,l("entrada-bien").hidden=!sa,["kbps","copia"].forEach(Qa=>{l(Qa).disabled=g}),p.querySelectorAll("[data-modo]").forEach(Qa=>Qa.setAttribute(
"aria-pressed",String(Qa.dataset.modo===b.modo))),Gn(),rn(),Ba.pintar(),Sa.pintar(),fi(),Na.pintar(),cn(),hi();let Aa=l("titulo").value.trim(),Pa=l("habla").value.trim();Ha(l("a-prog"),Aa?[Aa,Pa].filter(Boolean).join(" ·\
 "):"Nombre, quién habla y tu clave"),vt.estado()}let hi=()=>{let t=Ta.esperan(),g=(t.length?t[0].nombre+" quiere entrar · ":"")+(Xn?"("+Xn+") ":"")+(T==="aire"||T==="volviendo"?"● AL AIRE · Cabina":T==="graba"?"● G\
rabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==g&&(document.title=g)};function cn(){let t=Ms(),g=t!=null&&t<=10;if(g){if(le||(le=Date.now(),Zn([60,80,60])),t<=3.6&&ks(t),Q&&Date.now()>=Q){vi();return}}else
le&&(le=0,gi());p.querySelectorAll("[data-abre]").forEach(Ja=>{Ja.hidden=!g,g&&Ha(Ja.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(t)))});let z=T==="graba",Se=T==="aire"||T==="volviendo"||z,_e=ha.queda(),Xe=X&&
(_e>0||!!ha.cancion()),fa=X?"":ke?!Z&&Date.now()-ne>2500?"nada":"":ga?"":"sin";p.querySelectorAll("[data-llave]").forEach(Ja=>{Ja.hidden=!Se;let xt=String(X);Ja.dataset.cerrado!==xt&&(Ja.dataset.cerrado=xt,Ja.firstChild.
innerHTML=X?va.micno:va.mic);let ro=Ta.privado();Ja.toggleAttribute("data-nadie",!!fa&&!ro),Ha(Ja.querySelector("b"),ro?"Hablan en privado":X?"Micrófono cerrado":fa==="sin"?"Sin micrófono":fa?"No entra tu voz":z?"Tu vo\
z se graba":"Te oyen"),Ha(Ja.querySelector("small"),ro?"Toca para volver al programa":X?"Toca para hablar":fa==="sin"?"Conéctalo: vuelve solo":fa?"Revisa tu micrófono":"Toca para silenciar tu voz")});let Ma=l("alfin"),
Aa=l("voz-on"),Pa=Sa.activa();if(Aa.hidden=Pa==="natural"||Pa==="locutor",Ma.hidden=!Se||!X||g||!!P||!(Xe||R),Ma.setAttribute("aria-pressed",String(R)),Ha(Ma,(R?"Hablas al terminar":"Hablar al terminar")+(Aa.hidden?" la \
canción":"")+(R&&_e?" · "+Math.floor(_e/60)+":"+String(Math.floor(_e%60)).padStart(2,"0"):"")),!Aa.hidden){let Ja=Sa.nombre(),xt=/^voz/i.test(Ja)?Ja:"Voz: "+Ja;Aa.dataset.t!==xt&&(Aa.dataset.t=xt,Aa.innerHTML=xt+va.quitar,
Aa.setAttribute("aria-label",xt+". Quitar el efecto"))}P&&_e&&Ha(l("aire").querySelector("small"),"Tu despedida acaba en "+Math.floor(_e/60)+":"+String(Math.floor(_e%60)).padStart(2,"0"));let Qa=l("son-on"),nt=Sa.son.fondo();
if(Qa.hidden=!nt&&!Sa.son.largo(),!Qa.hidden){let Ja=nt?"Fondo: "+nt.n:"Parar sonidos";Qa.dataset.t!==Ja&&(Qa.dataset.t=Ja,Qa.innerHTML=Ja+va.quitar,Qa.setAttribute("aria-label",nt?Ja+". Quitar":Ja))}let jt=l("inv-on"),Bt=Ta.
dentro();jt.hidden=!Bt.length||p.dataset.vista==="mic"||window.innerWidth>=900,jt.hidden||(Ha(jt.firstChild,Array.from(Bt[0].nombre)[0].toUpperCase()),Ha(jt.lastChild,Bt.length>1?Bt[0].nombre+" y "+(Bt.length-1)+" más":
Bt[0].nombre));let qs=+!l("llega").hidden+ +!l("secreto").hidden;l("otra-on").hidden=!st.puesta(),l("chips").hidden=Ma.hidden&&Aa.hidden&&Qa.hidden&&jt.hidden&&!st.puesta(),p.dataset.extra=qs?"3":String(Math.min(3,(g?2:+!l(
"chips").hidden)+ +!l("mini").hidden+ +!l("oye").hidden))}setInterval(()=>{Et.tic(),ms(),Oa.tic(),Oa.difunde(),cn(),Za.rotular(),Kn(),vt.estado();let t=new Date;if(Ha(l("hora"),(t.getHours()%12||12)+":"+String(t.getMinutes()).
padStart(2,"0")+(t.getHours()<12?" a. m.":" p. m.")),gs(),T==="lista"&&(rn(),Ts(),Oa.pintarArmado()),ye||T==="graba"){let Se=ns(ye?(Date.now()-ye)/1e3:Ra.dura()),_e=Oa.queda();Ha(l("reloj"),Se),Ha(l("vivito"),_e==null||_e>
3e5?Se:l("queda").firstChild.textContent),ye||Ra.pintar()}let g=l("senal"),z=ve&&ve.ws?ve.ws.bufferedAmount:0;if(g.hidden=T!=="aire",T==="aire"){let Se=z>b.kbps*125*4;Ha(g,ee?"Sin confirmar":Se?"Internet lento: puede cor\
tarse":"Conexión buena"),g.dataset.tono=Se||ee?"mal":"bien"}},500);function Ts(){let t=!!l("clave").value;try{t=t||l("clave").matches(":-webkit-autofill")}catch{}let g={mic:!!ke&&n||oe,titulo:!!l("titulo").value.trim(),
clave:sa||t&&!!l("usuario").value.trim()};p.querySelectorAll("[data-ir]").forEach(z=>{let Se=String(g[z.dataset.ir]);z.dataset.si!==Se&&(z.dataset.si=Se,z.setAttribute("aria-label",z.textContent+(g[z.dataset.ir]?": listo":
": falta")))})}function lt(t){if(!t&&Ta.privado()&&(Ta.secreto(!1),!X))return;R=!1,M=null,t||(P=null),Q=le=0,gi(),X=t,t||(ne=Date.now()),Y&&Le(i,t?0:1,.012);let g=!t&&ui()&&!!ke&&Na.radio()&&Na.suena()&&!Ba.oye()&&!Tn;g&&
Na.parar(),_a=0,ha.alDia(),xa(),!t&&je&&si(),g&&ja("Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.",!0)}let no=()=>!document.hidden||Ba.oye(),Ms=()=>{if(!R||!X||!no())return null;
if(Q)return Math.max(0,(Q-Date.now())/1e3);let t=ha.queda();return t>0?t:null};function vi(){lt(!1),ja(T==="graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),Zn([220])}
function oo(){P&&(P=null,xa())}function Cs(){if(P){Sa.son.fondo()?oo():Fn();return}if(!R){$o();return}if(!no()){R=!1,M=null,se&&(se.cerro=!0),cn();return}M||le&&Date.now()-le>3500?vi():(Q=Date.now()+5e3,le=le||Date.now(),
cn())}function gi(){if(F){try{F.disconnect()}catch{}F=null}}function ks(t){F||!h||!Ba.oye()||(F=Y.createGain(),F.gain.value=.14,F.connect(h),[3,2,1].forEach(g=>{let z=Y.currentTime+t-g;if(z<Y.currentTime)return;let Se=Y.
createOscillator(),_e=Y.createGain();Se.frequency.value=g>1?880:1320,_e.gain.setValueAtTime(0,z),_e.gain.linearRampToValueAtTime(1,z+.01),_e.gain.exponentialRampToValueAtTime(.001,z+.16),Se.connect(_e),_e.connect(F),Se.start(
z),Se.stop(z+.18)}))}p.querySelectorAll("[data-abre-ya]").forEach(t=>{t.onclick=()=>lt(!1)}),p.querySelectorAll("[data-abre-no]").forEach(t=>{t.onclick=()=>{lt(!0),ja("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",
!0)}});let io=()=>{ke?lt(!X):l("mic").click()};if(p.querySelectorAll("[data-llave]").forEach(t=>{t.onclick=io}),l("inv-on").onclick=()=>tt("mic"),p.querySelectorAll("[data-espacio]").forEach(t=>{t.onclick=()=>tt(t.dataset.
espacio)}),l("alfin").onclick=()=>{R=!R,ha.alDia(),cn()},l("otra-on").onclick=()=>st.quitar(),l("voz-on").onclick=()=>Sa.quitar(),l("son-on").onclick=()=>{Sa.son.largo()&&!Sa.son.fondo()?Sa.son.pararTodo():Sa.son.pararFondo()},
l("e-probar").onclick=()=>me(),l("mic").onclick=async()=>{if(!ke){await oa()&&(oe=!1,T==="graba"&&lt(!1),xa(),Ga("Habla para probar: el fuego se mueve con tu voz.","bien"),Ba.abierto());return}if(T==="lista"){v(),Ba.cerrado(),
oe=!0,Ga("Micrófono cerrado: si sales así, no te oyen."),xa();return}io()},l("aire").onclick=ds,l("grabarme").onclick=me,l("entrada").addEventListener("submit",t=>{t.preventDefault(),Ya()}),l("ver").onclick=t=>{let g=l(
"clave"),z=g.type==="password";g.type=z?"text":"password",t.currentTarget.setAttribute("aria-pressed",String(z)),t.currentTarget.setAttribute("aria-label",z?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(
t=>l(t).addEventListener("input",()=>{sa=!1,l("entrada-bien").hidden=!0,Vt(t==="usuario"&&/@/.test(l("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),ft("")})),l("titulo").addEventListener(
"input",()=>{b.titulo=l("titulo").value,q(),ft(""),Gn()}),l("habla").addEventListener("input",()=>{b.habla=l("habla").value,q(),Oa.pintarArmado()}),l("cambiar").onclick=()=>{Xo(),Ko(),b.emisiones&&b.emisiones[0]&&(Object.
assign(b.emisiones[0],{t:b.titulo,h:b.habla}),q());let t=l("cambiar");t.textContent="Cambiado",setTimeout(()=>{t.textContent="Cambiar lo que ven los oyentes"},1800)},l("cual").onchange=t=>{B=t.target.value,N=null,pe=0,S=
qe.has(t.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),ke&&oa()},p.querySelectorAll("[data-modo]").forEach(t=>{t.onclick=()=>{b.modo=t.dataset.modo,q(),ze(),xa(),
ke&&oa()}}),l("vol").oninput=t=>{b.vol=Number(t.target.value),q(),Y&&Le(da,b.vol/100)},l("kbps").onchange=t=>{b.kbps=Number(t.target.value),q()},l("copia").onchange=t=>{b.copia=t.target.checked,q()},l("anuncia").onchange=
t=>{b.anuncia=t.target.checked,q()},p.querySelectorAll("[data-ver]").forEach(t=>{t.onclick=()=>tt(t.dataset.ver)}),p.querySelectorAll(".cb-lados button").forEach(t=>{t.onclick=()=>tt(t.dataset.lado)}),["centro","derecha"].
forEach(t=>p.querySelectorAll(".cb-pest [data-"+t+"]").forEach(g=>{g.onclick=()=>sn(t,g.dataset[t])})),p.querySelector(".cb-alto a").addEventListener("click",t=>{window.innerWidth<900&&["programa","radio","reportes"].includes(
p.dataset.vista)&&(t.preventDefault(),tt("mic"))}),window.ResizeObserver){let t=new ResizeObserver(Mn),g=p.querySelector(".cb-izq");t.observe(p.querySelector(".cb-barra")),t.observe(p.querySelector(".cb-alto")),new ResizeObserver(
()=>p.style.setProperty("--izq",g.offsetHeight+"px")).observe(g)}window.addEventListener("resize",to),window.visualViewport&&["resize","scroll"].forEach(t=>window.visualViewport.addEventListener(t,Mn)),p.querySelectorAll(
"[data-ir]").forEach(t=>{t.onclick=()=>{t.dataset.ir==="mic"?(tt("mic"),ke||l("mic").click()):ft("",t.dataset.ir)}}),p.addEventListener("click",t=>{let g=t.target.closest("[data-hoja]");if(g){let[z,Se]=xl(e,f)[g.dataset.
hoja];St(z,Se)}else t.target.id==="cb-hoja"&&T!=="conectando"&&Wa()}),document.addEventListener("keydown",t=>{if(t.key==="Escape"&&!l("hoja").hidden&&T!=="conectando"){Wa();return}if(t.key==="Tab"&&!l("hoja").hidden){let Se=[
...l("hoja").querySelectorAll("button, a[href], input, select, textarea")].filter(Xe=>!Xe.disabled&&Xe.offsetParent),_e=Se.indexOf(document.activeElement);if(!Se.length)return;(_e<0||_e===(t.shiftKey?0:Se.length-1))&&(t.
preventDefault(),Se[t.shiftKey?Se.length-1:0].focus());return}if(l("hoja").hidden&&(Ra.tecla(t)||dt.tecla(t)||Ta.tecla(t)||Ct.tecla(t))||Ra.abierta()||dt.abierta()||Ta.abierta()||Ct.abierta())return;let g=/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&document.activeElement.type!=="range",z=!t.ctrlKey&&!t.metaKey&&!t.altKey&&!g&&l("hoja").hidden;if((t.key==="m"||t.key==="M")&&z&&!t.repeat&&ke&&T!=="lista"){io();return}if((t.key===
"p"||t.key==="P")&&z&&!t.repeat&&T==="graba"){Ra.alternar();return}if((t.key==="e"||t.key==="E")&&z&&ke){Sa.tecla(!0);return}if(t.shiftKey&&z&&!t.repeat&&!ha.abierta()&&/^Digit[1-9]$/.test(t.code)){t.preventDefault(),Sa.
son.favorito(Number(t.code.slice(5))-1);return}!t.ctrlKey&&!t.metaKey&&!t.altKey&&l("hoja").hidden&&(ha.abierta()||!g)&&ha.tecla(t)||ha.abierta()||(t.key==="o"||t.key==="O")&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&l("hoja").hidden&&Ba.alternar()}),document.addEventListener("keyup",t=>{(t.key==="e"||t.key==="E")&&Sa.tecla(!1)}),window.addEventListener("blur",()=>Sa.tecla(!1)),$e(),l("titulo").value=
b.titulo||"",l("habla").value=b.habla||"",l("vol").value=b.vol,l("kbps").value=String(b.kbps),l("copia").checked=b.copia!==!1,l("anuncia").checked=b.anuncia!==!1,b.usuario&&(l("usuario").value=b.usuario,l("usuario").autocomplete=
"username",l("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&Ga("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo");let yi=er({$:l,WEB:An,hoja:St,cerrarHoja:Wa,avisar:t=>gt(t,!0),alAire:()=>T==="aire"||T==="volviendo"});it&&mn()&&gt("La abriste desde su ícono. Para seguir hablando mientras usas otras ap\
licaciones, ábrela en Safari.",!0),sn("centro","musica"),sn("derecha","sonidos"),xa(),Oa.pintar(),It(),setTimeout(()=>{vt.abrir("mensajes"),Ta.mira()},1200),window.__afCabina={fase:()=>T,mudo:()=>X,confirmada:()=>fe,nivel:()=>Va,
sale:()=>qa,mesa:()=>ha._(),efectos:()=>Sa._(),parar:()=>Sa.son.pararTodo(.1),audifonos:()=>Ba._(),ausencia:()=>Za._(),marcos:()=>vt._(),grabadora:()=>Ra._(),programas:()=>dt._(),invitados:()=>Ta._(),diario:()=>Et._(),radio:()=>Ct.
_(),oir:()=>Na._(),programa:()=>Object.assign(Oa._(),{entrando:M&&Object.assign({},M),despide:!!P,alFin:R}),directo:()=>ge?ge.gain.value:null,opciones:()=>Object.assign({},b)}}var No="af:escribenos",Io="af:escribenos:mas";var is=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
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
</section>`;function ss(e){let a=document.documentElement,o={},w=W=>{try{return localStorage.getItem(W)||o[W]||""}catch{return o[W]||""}},f=(W,Te)=>{o[W]=Te;try{Te?localStorage.setItem(W,Te):localStorage.removeItem(W)}catch{}},
k=w(No),y={};try{y=JSON.parse(w(Io)||"{}")||{}}catch{}let u=W=>{Object.assign(y,W),f(Io,JSON.stringify(y))},m=null,p=!1,l="saludo",b={},U=new Map,G=0,E=new Set,q=0,T=!1,de=!1,oe=600,R=!0,Q={},le=!1,F=null,h=W=>m.querySelector(
W),M=()=>window.innerWidth<760;function P(W,Te,ge){let Ge=new AbortController,Ye=setTimeout(()=>Ge.abort(),15e3),da={};return k&&(da["X-Conversacion"]=k),Te&&(da["Content-Type"]="application/json"),fetch(e.api+(ge||""),{
method:W,mode:"cors",credentials:"omit",cache:"no-store",headers:da,body:Te?JSON.stringify(Te):void 0,signal:Ge.signal}).then(ca=>(ca.status===204?Promise.resolve({}):ca.json().catch(()=>({}))).then(la=>{if(!ca.ok){let Ee=new Error(
la.message||"No se pudo. Prueba otra vez en un momento.");throw Ee.suyo=!0,Ee}return la})).finally(()=>clearTimeout(Ye))}let _=()=>{let W=0;return U.forEach(Te=>{W=Math.max(W,Te.id)}),W},se=()=>{let W=0;return U.forEach(
Te=>{!Te.mio&&Te.id>(y.visto||0)&&W++}),W};function X(W,Te){Te&&(U=new Map);let ge=se();if((W.mensajes||[]).forEach(Ge=>U.set(Ge.id,Ge)),G=W.vistoHasta||0,E=new Set(W.atendidos||[]),W.maximo&&(oe=W.maximo),R=W.abierto!==
!1,m){h(".af-c-saludo").textContent=W.saludo||"";let Ge=h(".af-c-preg"),Ye=Ge.hidden?"":Ge.querySelector("span").textContent;Ge.hidden=!W.pregunta||!R,Ge.querySelector("span").textContent=W.pregunta||"",!W.pregunta&&l===
"opinion"&&Ne("saludo"),W.pregunta&&W.pregunta!==Ye&&p&&fe(),!y.nombre&&W.nombre&&u({nombre:W.nombre,lugar:W.lugar||""}),Re()}se()>ge&&!p&&e.aviso("Te contestaron en la radio"),ee()}function ye(W){if(clearTimeout(q),T||document.
hidden)return Qe();T=!0;let Te=_();P("GET",null,!W&&Te?"?desde="+Te:"").then(ge=>{X(ge,W),p&&Be("")},ge=>{p&&W&&!U.size&&Be(navigator.onLine===!1?"Este equipo está sin internet.":ge.suyo?ge.message:"No se pudo abrir la \
conversación. Seguimos intentando.")}).then(()=>{T=!1,Qe()})}function Qe(){if(clearTimeout(q),document.hidden)return;let W=p?6e3:k&&Date.now()-(y.escribio||0)<108e5?3e4:0;W&&(q=setTimeout(ye,W))}let ta=W=>{let Te=new Date(
W),ge=Te.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return Te.toDateString()===new Date().toDateString()?ge:Te.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+ge},Be=W=>{let Te=h(".af-c-\
mal");Te.hidden=!W,Te.textContent=W||""},we=()=>{let W=h(".af-c-lista");return W.scrollHeight-W.scrollTop-W.clientHeight<60},fe=()=>{let W=h(".af-c-lista");W.scrollTop=W.scrollHeight};function Re(){let W=we(),Te=h(".af-c\
-mens"),ge=[...U.values()].sort((Ye,da)=>Ye.id-da.id),Ge=JSON.stringify([ge.map(Ye=>Ye.id),G,[...E],Q]);if(h(".af-c-fuera").hidden=!ge.length,h(".af-c-pie").hidden=!R,Te.dataset.huella!==Ge){Te.dataset.huella=Ge,Te.textContent=
"";for(let Ye of ge){let da=document.createElement("div"),ca=document.createElement("p"),la=document.createElement("small");if(da.className="af-c-m "+(Ye.mio?"mio":"suyo"),ca.textContent=Ye.texto,la.textContent=Ye.mio?[_l[Ye.
tipo]||"",ta(Ye.cuando),E.has(Ye.id)?"Atendido":Ye.id<=G?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+ta(Ye.cuando),da.append(ca,la),Te.append(da),Q[Ye.id]){let Ee=document.createElement("p");Ee.className=
"af-c-urge",/988/.test(Q[Ye.id])?Ee.innerHTML=rs:Ee.textContent=Q[Ye.id],Te.append(Ee)}}W&&fe()}}function ee(){let W=document.getElementById("af-escribe"),Te=p?0:se();if(!W)return;W.classList.toggle("af-nuevo",!!Te);let ge=W.
querySelector("small"),Ge=Te?"Te contestaron. Toca para leer":"Saluda o pide oración";ge.textContent!==Ge&&(ge.textContent=Ge)}function ve(){let W=document.getElementById("af-envivo"),Te=a.classList.contains("af-envivo")&&
W&&!W.hidden?[W.querySelector("b"),W.querySelector("span")].map(Ye=>Ye?Ye.textContent.trim():"").filter(Boolean).join(" · "):"",ge=Te?"En vivo: "+Te:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",Ge=document.
getElementById("af-c-sub");Ge.textContent!==ge&&(Ge.textContent=ge),m.classList.toggle("af-c-suena",e.sonando())}function Ne(W){l=W,m.querySelectorAll("[data-tipo]").forEach(ge=>ge.setAttribute("aria-pressed",String(ge.dataset.
tipo===W)));let Te=is.find(ge=>ge[0]===W);h("textarea").placeholder=Te?Te[2]:Pl,h(".af-c-pie > .af-c-urge").hidden=W!=="oracion",h("select").value=b[W]||(W==="oracion"?"no":"nombre"),h(".af-c-preg").classList.toggle("on",
W==="opinion"),we()&&requestAnimationFrame(fe)}function sa(){let W=y.sabe&&!le;h(".af-c-quien").hidden=!!W,h(".af-c-soy").hidden=!W,h(".af-c-soy span").textContent=[y.nombre,y.lugar].filter(Boolean).join(" · ")||"Escrib\
es sin nombre",h(".af-c-soy button").textContent=y.nombre?"Cambiar":"Poner mi nombre",h("[name=nombre]").value=y.nombre||"",h("[name=lugar]").value=y.lugar||""}function H(){let W=h("textarea");W.style.height="auto",W.style.
height=Math.min(W.scrollHeight,132)+"px";let Te=W.value.length,ge=h(".af-c-van");ge.hidden=Te<oe-100,ge.textContent=Te>oe?"Te pasaste por "+(Te-oe)+" letras.":"Te quedan "+(oe-Te)+" letras.",ge.classList.toggle("mucho",Te>
oe)}function ue(){let W=window.visualViewport;if(!W||!p)return;let Te=M()&&window.innerHeight-W.height>130&&W.scale<1.1;m.classList.toggle("af-c-teclado",Te),m.style.setProperty("--abajo",Te?Math.max(0,window.innerHeight-
W.height-W.offsetTop)+"px":"0px"),m.style.setProperty("--alto",Te?Math.round(W.height-6)+"px":""),Te&&fe()}function Ae(){let W=h("textarea"),Te=W.value.trim();if(de)return;if(!Te){Be("Escribe algo primero."),W.focus();return}
if(Te.length>oe)return;if(!k){let Ye=crypto.getRandomValues(new Uint8Array(32));k=btoa(String.fromCharCode(...Ye)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),f(No,k)}let ge=h("[name=nombre]").value.trim(),Ge=h(
"[name=lugar]").value.trim();de=!0,m.classList.add("af-c-manda"),Be(""),P("POST",{texto:Te,tipo:l,nombre:ge,lugar:Ge,lectura:h("select").value,web:h(".af-c-web").value}).then(Ye=>{Ye.mensaje&&(U.set(Ye.mensaje.id,Object.
assign({mio:!0,tipo:l,texto:Te,cuando:new Date().toISOString()},Ye.mensaje)),Ye.ayuda&&(Q[Ye.mensaje.id]=Ye.ayuda)),W.value="",u({escribio:Date.now(),nombre:ge,lugar:Ge,sabe:!0}),le=!1,sa(),H(),l==="opinion"&&Ne("saludo"),
Re(),fe()},Ye=>Be(Ye.suyo?Ye.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{de=!1,m.classList.remove(
"af-c-manda"),Qe()})}function Ie(W){let Te=h(".af-c-fuera");if(W==="pide"){Te.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No<\
/button>',fe();return}let ge=()=>{Te.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(W==="no")return ge();P("DELETE").then(()=>{k="",f(No,""),y={},f(Io,""),U=new Map,Q={},ge(),sa(),
Re(),ee(),e.aviso("Tu conversación se borró")},Ge=>{ge(),Be(Ge.suyo?Ge.message:"No se pudo borrar. Prueba otra vez.")})}function te(){let W=document.createElement("div");W.innerHTML=Il,m=W.firstElementChild,document.body.
append(m);let Te=document.createElement("div");Te.id="af-c-sombra",Te.onclick=$,m.before(Te),m.addEventListener("click",ge=>{let Ge=ge.target.closest("button");Ge&&(Ge.classList.contains("af-c-x")?$():Ge.classList.contains(
"af-c-radio")?(e.tocar(),setTimeout(ve,300)):Ge.dataset.tipo?(Ne(Ge.dataset.tipo),M()||h("textarea").focus()):Ge.dataset.borra?Ie(Ge.dataset.borra):Ge.parentNode.classList.contains("af-c-preg")?(Ne("opinion"),h("textarea").
focus()):Ge.parentNode.classList.contains("af-c-soy")&&(le=!0,sa(),h("[name=nombre]").focus()))}),h("form").addEventListener("submit",ge=>{ge.preventDefault(),Ae()}),h("textarea").addEventListener("input",()=>{H(),Be("")}),
h("textarea").addEventListener("keydown",ge=>{ge.key==="Enter"&&!ge.shiftKey&&!ge.isComposing&&!M()&&(ge.preventDefault(),Ae())}),h("select").addEventListener("change",()=>{b[l]=h("select").value}),m.addEventListener("ke\
ydown",ge=>{ge.key==="Escape"&&(ge.stopPropagation(),$())}),window.visualViewport&&["resize","scroll"].forEach(ge=>window.visualViewport.addEventListener(ge,ue)),Ne("saludo"),sa()}function Me(){if(p)return;m||te(),F=document.
activeElement,p=!0;let W=document.getElementById("af-toast");W&&W.classList.remove("show"),m.hidden=!1,a.classList.add("af-chat-abierto"),ve(),Re(),fe(),ee(),ue(),M()?m.querySelector(".af-c-x").focus({preventScroll:!0}):
h("textarea").focus(),Y(),ye(!0)}function $(){p&&(Y(),p=!1,m.hidden=!0,a.classList.remove("af-chat-abierto"),ee(),Qe(),F&&F.focus&&F.focus({preventScroll:!0}))}function Y(){let W=_();W>(y.visto||0)&&u({visto:W})}function He(){
if(document.getElementById("af-escribe"))return;let W=document.querySelector(".public-page .radio-control-play-button");if(!W)return;let Te=document.createElement("button");Te.id="af-escribe",Te.type="button",Te.innerHTML=
Ol+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',Te.onclick=Me,W.after(Te),ee()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(
q);return}(p||k&&Date.now()-(y.escribio||0)<108e5)&&ye()}),setInterval(()=>{p&&(ve(),Y())},1e3),k&&ye(!0),{poner:He,abrir:Me,cerrar:$,abierta:()=>p,ocupado:()=>p||!!(m&&h("textarea").value.trim())}}var Uo="af:oyente",Ul="af:escribenos";var ls="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",cs=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,o=>ls[o%ls.length]).join("")};function Vl(e,a){let o=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:o||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:o?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function us(e){let a={},o=R=>{try{return localStorage.getItem(R)||a[R]||""}catch{return a[R]||""}},w=o(Uo),f="",k="",y=0,u=0,
m=0,p=0,l=!1,b=!navigator.webdriver&&!!window.fetch,U=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let G=()=>{if(!w){w=cs(32),a[Uo]=w;try{localStorage.setItem(Uo,w)}catch{}}return w},E=Vl(navigator.userAgent,navigator.maxTouchPoints||
0),q="";try{q=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function T(R,Q){m=Date.now();let le={aparato:G(),rato:k,s:Math.round(y),zona:q,tipo:E.tipo,sistema:E.sistema,en:e.en(),fin:!!R};f&&(le.pase=f);let F=!Q&&
!l?o(Ul):"",h={"Content-Type":"text/plain"};F&&(h["X-Conversacion"]=F);let M=k;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!F,headers:h,body:JSON.stringify(le)}).then(P=>{P.ok?
(U++,F&&M===k&&(l=!0)):(P.status===404||P.status===403)&&(b=!1)},()=>{})}catch{}}function de(R){k&&m&&T(!0,R),k="",y=m=p=0,l=!1}function oe(){if(!b)return;let R=Date.now();e.suena()?(k?y+=Math.min(6e4*1.5,R-u)/1e3:(k=cs(
16),y=0),p=0,(m?R-m>=6e4:y>=4)&&T()):k&&(p||(p=R),(!e.quiere()||R-p>9e4)&&de()),u=R}return setInterval(oe,1e3),window.addEventListener("pagehide",()=>{b&&(oe(),de(!0))}),{pase:R=>{let Q=typeof R=="string"&&R.length<=200?
R:"";Q&&Q!==f&&(f=Q,k&&m&&T())},_:()=>({rato:k,s:y,mando:m,mandados:U,conto:l,sirve:b,pase:!!f,aparato:E,zona:q})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="41";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var d="";try{var S=location.ancestorOrigins;S&&S.length&&(d=S[0])}catch{}if(!d)try{d=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(d)?d:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(d){d.preventDefault(),window.__afInstallPrompt=
d;var S=document.getElementById("af-cta-install");S&&S.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),f=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);f&&document.documentElement.classList.add("af-account");var k="Vol\
vemos en un momento";f||(function(){var d=window.vueComponent;function S(ce){return typeof ce!="function"?ce:function(pe,qe){try{qe.locale="es_ES",qe.localeShort="es",qe.localeWithDashes="es-US";var Pe=qe.componentProps&&
qe.componentProps.player;Pe&&!Pe.offlineText&&(Pe.offlineText=k)}catch{}return ce.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return d},set:function(ce){d=S(ce)}}),
d&&(window.vueComponent=d)}catch{}})();var y=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),u=y&&/[?&]original=1/.test(location.search),m=y&&!u,p=location.pathname.replace(/^\/public\/[^/]+\/?/,
"").replace(/\/$/,""),l=!f&&/^(embed|history|embed-requests)$/.test(p),b=!f&&/^(podcasts?|ondemand)(\/|$)/.test(p);if(l?document.documentElement.classList.add("af-widget"):b?document.documentElement.classList.add("af-seg\
unda"):!f&&!y&&document.documentElement.classList.add("af-radio"),p==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(m){document.documentElement.classList.add("af-cabina");var U=function(){
var d=document.getElementById("webdj");return d&&(d.id="webdj-original",d.hidden=!0),!!d};if(!U()){var G=new MutationObserver(function(){U()&&G.disconnect()});G.observe(document.documentElement,{childList:!0,subtree:!0})}}
var E=(function(){try{return window.self!==window.top}catch{return!0}})();E&&document.documentElement.classList.add("af-embedded");var q=!E&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.
navigator.standalone===!0);q&&document.documentElement.classList.add("af-standalone");var T=!1,de=null,oe="";if(E){window.addEventListener("message",function(d){if(!(d.source!==window.parent||d.origin!==e.webOrigin)){var S=d.
data;S&&S.af==="web"&&S.tipo==="hola"?T=!0:S&&S.af==="web"&&S.tipo==="pase"&&(oe=S.pase,de&&de.pase(oe))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function R(d){if(!T)return!1;try{return window.
parent.postMessage({af:"radio",tipo:"ir",ruta:d},e.webOrigin),!0}catch{return!1}}function Q(d){try{window.open(d,"_blank","noopener")}catch{}}(function(){var d=document.querySelector('meta[name="theme-color"]');d||(d=document.
createElement("meta"),d.name="theme-color",document.head.appendChild(d)),d.content=e.themeColor,f||(document.title=y?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var le=(function(){
var d,S,ce,pe,qe=0,Pe=!1,We=0,Fe=0,ze,De,Le,oa,s,v=[],N=0,ae=.75,he=.75,Ue=12,re=new Float32Array(Ue*3),Oe=1e3/30,Ve=!1,ma="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ea=["\
precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ue+"];","float hash(vec2 p){return fract(sin(dot(p,vec\
2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,\
f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," fl\
oat t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ue+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0\
, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float l\
ick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec\
3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mi\
x(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);",
" col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function ra(Ea,La){var ba=S.createShader(Ea);return S.shaderSource(ba,La),S.compileShader(ba),S.getShaderParameter(ba,S.COMPILE_STATUS)?ba:(console.warn("[af13]",S.getShaderInfoLog(ba)),null)}function $e(){var Ea=ra(S.
VERTEX_SHADER,ma),La=ra(S.FRAGMENT_SHADER,ea);if(!Ea||!La||(ce=S.createProgram(),S.attachShader(ce,Ea),S.attachShader(ce,La),S.linkProgram(ce),!S.getProgramParameter(ce,S.LINK_STATUS)))return!1;S.useProgram(ce);var ba=S.
createBuffer();S.bindBuffer(S.ARRAY_BUFFER,ba),S.bufferData(S.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),S.STATIC_DRAW);var _a=S.getAttribLocation(ce,"p");return S.enableVertexAttribArray(_a),S.vertexAttribPointer(
_a,2,S.FLOAT,!1,0,0),ze=S.getUniformLocation(ce,"uTime"),De=S.getUniformLocation(ce,"uTrail"),Le=S.getUniformLocation(ce,"uAspect"),oa=S.getUniformLocation(ce,"uBoost"),pe=S.createTexture(),S.bindTexture(S.TEXTURE_2D,pe),
S.texImage2D(S.TEXTURE_2D,0,S.RGBA,S.RGBA,S.UNSIGNED_BYTE,Ei()),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_S,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_WRAP_T,S.CLAMP_TO_EDGE),S.texParameteri(S.TEXTURE_2D,S.
TEXTURE_MIN_FILTER,S.LINEAR),S.texParameteri(S.TEXTURE_2D,S.TEXTURE_MAG_FILTER,S.LINEAR),S.uniform1i(S.getUniformLocation(ce,"uMask"),0),S.enable(S.BLEND),S.blendFunc(S.SRC_ALPHA,S.ONE_MINUS_SRC_ALPHA),!0}function pa(Ea){
if(s=Ea,d=document.createElement("canvas"),d.id="af-firetext-canvas",S=d.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!S||!$e())return S=null,!1;Ea.appendChild(d),Ca(),window.addEventListener("resize",
Ca,{passive:!0}),d.addEventListener("webglcontextlost",function(ba){ba.preventDefault(),Ve=!0,za(),s.classList.remove("af-arde")}),d.addEventListener("webglcontextrestored",function(){Ve=!1,$e()&&(Ca(),a?Va():document.hidden||
Xa())});function La(ba,_a){var rt=s.getBoundingClientRect(),et=(ba-rt.left)/rt.width,Fa=1-(_a-rt.top)/rt.height;et<-.1||et>1.1||Fa<-.1||Fa>1.1||(v.unshift({x:et,y:Fa,s:1}),v.length>Ue&&(v.length=Ue),N=performance.now())}
return window.addEventListener("pointermove",function(ba){La(ba.clientX,ba.clientY)},{passive:!0}),window.addEventListener("touchmove",function(ba){var _a=ba.touches[0];_a&&La(_a.clientX,_a.clientY)},{passive:!0}),!0}function Ca(){
if(d){var Ea=Math.min(window.devicePixelRatio||1,o?3:2),La=d.clientWidth||700,ba=d.clientHeight||350;d.width=Math.round(La*Ea),d.height=Math.round(ba*Ea),S.viewport(0,0,d.width,d.height),Le&&(S.useProgram(ce),S.uniform1f(
Le,La/ba))}}function ja(Ea){if(Pe&&(w?qe=setTimeout(function(){ja(performance.now())},50):qe=requestAnimationFrame(ja),!(!w&&Ea-Fe<Oe))){Fe=Ea,We||(We=Ea);var La=(Ea-We)/1e3;ae+=(he-ae)*.06,Ea-N>2200&&(v.unshift({x:.5+.38*
Math.sin(La*.5),y:.62+.18*Math.sin(La*.33+1.7),s:.6}),v.length>Ue&&(v.length=Ue));for(var ba=0;ba<Ue;ba++){var _a=v[ba];_a?(_a.s*=.945,re[ba*3]=_a.x,re[ba*3+1]=_a.y,re[ba*3+2]=_a.s):re[ba*3+2]=0}S.uniform1f(ze,La),S.uniform1f(
oa,ae),S.uniform3fv(De,re),S.drawArrays(S.TRIANGLE_STRIP,0,4),s.classList.add("af-arde")}}function Xa(){Pe||!S||Ve||(Pe=!0,Fe=0,w?qe=setTimeout(function(){ja(performance.now())},30):qe=requestAnimationFrame(ja))}function za(){
w||(Pe=!1,qe&&(cancelAnimationFrame(qe),clearTimeout(qe)),qe=0)}function Va(){!S||Ve||(S.uniform1f(ze,6),S.uniform1f(oa,.9),re[0]=.5,re[1]=.6,re[2]=.9,S.uniform3fv(De,re),S.drawArrays(S.TRIANGLE_STRIP,0,4),s.classList.add(
"af-arde"))}return{mount:function(Ea){Ea.setAttribute("role","img"),Ea.setAttribute("aria-label","Avivando el Fuego"),Ea.innerHTML=so("grande");var La=!1;try{La=pa(Ea)}catch{}La&&(a?Va():Xa())},play:function(){a||Xa()},pause:za,
setIntensity:function(Ea){he=.55+Math.max(0,Math.min(1,Ea))*.75}}})(),F=(function(){var d=28,S=[],ce,pe=0,qe=!1,Pe=0;function We(ze){ce=document.createElement("div"),ce.id="af-viz";for(var De=0;De<d;De++){var Le=document.
createElement("span");Le.className="af-viz-bar",ce.appendChild(Le),S.push(Le)}ze.appendChild(ce)}function Fe(){if(qe){var ze=0;Pe+=.06;for(var De=0;De<d;De++){var Le=.45+.4*Math.sin(Pe+De*.5)*Math.sin(Pe*.7+De);Le=.15+Math.
abs(Le)*.85,S[De].style.transform="scaleY("+Le.toFixed(3)+")",ze+=Le}le.setIntensity(ze/d||0),w?pe=setTimeout(Fe,90):pe=requestAnimationFrame(Fe)}}return{mount:function(ze){We(ze)},play:function(){qe||(qe=!0,Fe())},pause:function(){
w||(qe=!1,pe&&(cancelAnimationFrame(pe),clearTimeout(pe)),pe=0)}}})();function h(d){var S=document.createElement("div");return S.innerHTML=d.trim(),S.firstChild}var M='<svg viewBox="0 0 24 24" fill="none" stroke="current\
Color" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',P='<svg viewBox="0 0 24 24" fill="\
none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5\
l6.8 4M15.4 6.5l-6.8 4"/></svg>',_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4\
"/><path d="M5 20h14"/></svg>',se='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx\
="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',X='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke\
-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',ye='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></di\
v><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+se+'<span>Juegos</span></button><a\
 id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+M+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+P+'<span>Compartir</span></button><button id="af-cta-install" type="\
button">'+_+"<span>Instalar app</span></button></div></header>",Qe='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL A\
IRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitie\
ndo 24/7</b></div></div></div></div>',ta='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-\
muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button\
 class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <\
strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</stro\
ng> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <stron\
g>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Be='<div id="af-timer" clas\
s="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><di\
v id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><\
button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',we='<div id="af-toast" role="status" aria-live="polite\
"></div>',fe='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i>\
</button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+M+'<span>Ministerio</span></a><button id="af-games-x" type="b\
utton" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',Re=(function(){var d=[1e3,2e3,4e3,8e3,15e3,3e4],S=12e3,ce=15e3,pe=2e4,qe="/listen/"+e.shortcode+"/",Pe="/hls/"+e.shortcode+
"/",We={normal:[["mp3",qe+"radio.mp3"],["hls",Pe+"aac_hifi.m3u8"],["aac",qe+"ligero.aac"]],ligero:[["aac",qe+"ligero.aac"],["hls",Pe+"aac_lofi.m3u8"],["mp3",qe+"radio.mp3"]]},Fe=/Mobi|Android|iPhone|iPad/i.test(navigator.
userAgent)||navigator.maxTouchPoints>1?7e3:2500,ze={},De=0;(function(){try{var x=JSON.parse(localStorage.getItem("af:senal")||"null");x&&x.ua===navigator.userAgent&&x.no.forEach(function(I){ze[I]=2})}catch{}/\bEdg\/159\./.
test(navigator.userAgent)&&(ze.mp3=2)})();var Le=null,oa=!1,s="idle",v=0,N=0,ae=0,he=0,Ue=0,re=0,Oe=0,Ve=-1,ma=0,ea=$e(),ra=[];function $e(){try{var x=localStorage.getItem("af:calidad");if(x==="normal"||x==="ligero")return x}catch{}
var I=navigator.connection;return I&&(I.saveData||/(^|-)(2g|3g)$/.test(String(I.effectiveType||"")))?"ligero":"normal"}function pa(){for(var x=[],I=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.
origin:null].concat(e.servers),me=0;me<I.length;me++)I[me]&&x.indexOf(I[me])<0&&x.push(I[me]);return x}function Ca(){for(var x=We[ea],I=0;I<x.length;I++)if(!ze[x[I][0]])return x[I];return ze={},x[0]}function ja(x){if(oa){
ze[Ca()[0]]=x;for(var I=0,me=We[ea];I<me.length;I++)if(!ze[me[I][0]]){ba();return}J()}}function Xa(){var x=pa(),I=Ca(),me=x[N%x.length]+I[1];return I[0]==="hls"?me:me+"?af="+Date.now()}function za(x){s!==x&&(s=x,Va())}function Va(){
for(var x=0;x<ra.length;x++)try{ra[x](s)}catch{}}function Ea(){return d[Math.min(Math.max(v,1)-1,d.length-1)]}function La(){return Le||(Le=new Audio,Le.preload="none",Le.setAttribute("playsinline",""),Le.addEventListener(
"playing",_a),Le.addEventListener("timeupdate",et),Le.addEventListener("waiting",c),Le.addEventListener("stalled",c),Le.addEventListener("progress",function(){!De&&Le.readyState===0&&(De=setTimeout(function(){Le.readyState===
0&&ja(2)},Fe))}),Le.addEventListener("error",function(){Le.getAttribute("src")&&(oa&&Ca()[0]==="hls"?ja(1):J())}),Le.addEventListener("ended",function(){J()}),Le.addEventListener("pause",ie),ia(),Le)}function ba(){if(clearTimeout(
ae),clearTimeout(he),clearTimeout(De),ae=De=0,!!oa){if(La(),navigator.onLine===!1){za("offline");return}za(v?"reconnecting":"connecting"),ma=Date.now()+1500;try{Le.pause()}catch{}Le.src=Xa(),Oe=Date.now(),Ve=-1;var x=null;
try{x=Le.play()}catch{}x&&x.catch&&x.catch(function(I){if(oa){var me=I&&I.name;if(me!=="AbortError"){if(me==="NotAllowedError"){za("tap");return}J()}}}),he=setTimeout(J,ce),j()}}function _a(){clearTimeout(he),Oe=Date.now(),
za("playing"),rt(),clearTimeout(Ue),v&&(Ue=setTimeout(function(){v=0,Va()},pe))}function rt(){var x=[];for(var I in ze)ze[I]===2&&x.push(I);try{x.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,
no:x}))}catch{}}function et(){var x=Le.currentTime;x!==Ve&&(Ve=x,Oe=Date.now(),oa&&(s==="buffering"||s==="reconnecting"||s==="connecting")&&!Le.paused&&za("playing"))}var Fa=0;function c(){Fa||!oa||s!=="playing"||Le.readyState>
2||(Fa=setTimeout(function(){Fa=0,oa&&s==="playing"&&Le.readyState<3&&za("buffering")},450))}function j(){clearInterval(re),re=setInterval(function(){if(!oa){clearInterval(re),re=0;return}(s==="playing"||s==="buffering")&&
Date.now()-Oe>S&&J()},2e3)}function J(){if(oa&&!(s==="reconnecting"&&ae)){clearTimeout(he),clearTimeout(Ue),clearTimeout(De);for(var x in ze)ze[x]===1&&delete ze[x];if(v++,N++,navigator.onLine===!1){za("offline");return}
za("reconnecting"),ae=setTimeout(ba,Ea())}}function ie(){!oa||Date.now()<ma||s==="reconnecting"&&ae||(clearTimeout(he),v++,za("reconnecting"),ae=setTimeout(ba,v<=1?1500:Ea()))}function Ce(){oa=!0,v=0,N=0,La(),ba(),D||(ve.
manejar(),ve.actualizar())}function xe(){if(oa=!1,clearTimeout(ae),clearTimeout(he),clearTimeout(Ue),clearTimeout(De),clearInterval(re),ae=he=Ue=re=0,Le){ma=Date.now()+1500;try{Le.pause()}catch{}Le.removeAttribute("src");
try{Le.load()}catch{}}za(Le?"paused":"idle")}function Ze(){oa&&s!=="tap"?xe():Ce()}function Je(x){if(!(x!=="normal"&&x!=="ligero")){try{localStorage.setItem("af:calidad",x)}catch{}x!==ea&&(ea=x,N=0,oa&&(v=0,ba()),Va())}}
function ia(){if(!(!Le||D)){var x=document.querySelector('.radio-control-volume-slider input[type="range"]');if(x){var I=Number(x.value)/(Number(x.max)||100);isFinite(I)&&(Le.volume=Math.max(0,Math.min(1,I)))}var me=document.
querySelector(".radio-control-volume button");if(me){var Ke=String(me.getAttribute("aria-label")||me.getAttribute("title")||"").toLowerCase();Le.muted=!!Ke&&!/^(silenciar|mute)/.test(Ke)}}}function ya(x){var I=x.closest&&
x.closest(".dropdown");if(I){var me=I.querySelector(".dropdown-toggle"),Ke=I.querySelector(".dropdown-menu");me&&(me.classList.remove("show"),me.setAttribute("aria-expanded","false")),Ke&&Ke.classList.remove("show")}}var qa={
connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function na(){var x=document.documentElement,
I=oa&&s!=="tap";x.classList.toggle("af-sonando",I),x.classList.toggle("af-ocupado",I&&s!=="playing");var me=document.querySelector(".radio-control-play-button");if(me){var Ke=I?"Pausar la radio":"Escuchar la radio",wa=I?
s==="playing"?"Detener":s==="offline"?"Sin internet":s==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";me.getAttribute("data-af")!==wa&&me.setAttribute("data-af",wa),me.getAttribute("aria-label")!==Ke&&(me.setAttribute(
"aria-label",Ke),me.setAttribute("title",Ke))}var ka=document.getElementById("af-estado"),$a=document.querySelector(".radio-controls");if(!ka&&$a&&(ka=h('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),$a.
insertAdjacentElement("afterend",ka)),ka){var Da=oa?s==="reconnecting"?v>2?"Se cortó la señal · reconectando sola (intento "+v+")…":"Se cortó la señal · volviendo a conectar…":qa[s]||"":"";ka.textContent!==Da&&
(ka.textContent=Da),ka.hidden=!Da}var Ya=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Ya&&Ya.firstChild&&Ya.firstChild.nodeType===3){var at=ea==="ligero"?"Ahorra datos":"Calidad normal";Ya.firstChild.
nodeValue!==at&&(Ya.firstChild.nodeValue=at)}}function r(){document.addEventListener("click",function(x){var I=x.target;if(!(!I||!I.closest)){if(I.closest(".radio-control-play-button")){x.preventDefault(),x.stopImmediatePropagation(),
Ze();return}var me=I.closest(".radio-control-select-stream .dropdown-item");if(me){x.preventDefault(),x.stopImmediatePropagation(),Je(/ahorra|ligero|64\s?kbps|\.aac/i.test(me.textContent||"")?"ligero":"normal"),ya(me),na();
return}I.closest(".radio-control-volume button")&&setTimeout(ia,0)}},!0),document.addEventListener("input",function(x){x.target&&x.target.closest&&x.target.closest(".radio-control-volume-slider")&&ia()},!0),A(),ra.push(function(){
na(),ve.actualizar()})}function A(){window.addEventListener("online",function(){oa&&s!=="playing"&&(v=Math.max(v,1),ba())}),window.addEventListener("offline",function(){oa&&s!=="playing"&&(clearTimeout(ae),ae=0,za("offli\
ne"))});function x(){document.hidden||!oa||(s==="reconnecting"||s==="offline"||Le&&Le.paused&&s!=="tap"||(s==="playing"||s==="buffering")&&Date.now()-Oe>S)&&(v=Math.max(v,1),ba())}document.addEventListener("visibilitycha\
nge",x),window.addEventListener("pageshow",x),window.addEventListener("focus",x)}var D=!1;function be(x){return D=!0,A(),ra.push(x),{play:Ce,pause:xe,audio:La,sonando:function(){return oa&&s!=="tap"},estado:function(){return s}}}
return{instalar:r,prestar:be,play:Ce,pause:xe,toggle:Ze,pintar:na,ponerCalidad:Je,estado:function(){return s},sonando:function(){return oa&&s!=="tap"},calidad:function(){return ea},_audio:function(){return Le},_intento:function(){
return v},_forma:function(){return Ca()[0]}}})();function ee(d){return String(d||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var ve=(function(){var d="mediaSession"in navigator?navigator.mediaSession:null,S="",ce=null,pe=0;function qe(){if(!d)return;function ze(De,Le){
try{d.setActionHandler(De,Le)}catch{}}ze("play",function(){Re.play()}),ze("pause",function(){Re.pause()}),ze("stop",function(){Re.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(De){
ze(De,null)})}function Pe(){var ze=te();return ce&&(!ze.title||ce.at>Date.now()-3e4)&&(ze={title:ce.title||ze.title,artist:ce.artist||ze.artist,art:ce.art||ze.art}),ze}function We(){if(d){var ze=Pe(),De=ee(ze.title)||e.station,
Le=ee(ze.artist)||(ze.title?e.station:e.tagline),oa=ze.art||e.logo,s=De+"|"+Le+"|"+oa,v=d.metadata,N=!!v&&v.title===De&&v.artist===Le&&!!v.artwork&&v.artwork.length===6;if((s!==S||!N)&&typeof window.MediaMetadata=="funct\
ion")try{d.metadata=new window.MediaMetadata({title:De,artist:Le,album:e.station,artwork:[96,128,192,256,384,512].map(function(ae){return{src:oa,sizes:ae+"x"+ae}})}),S=s}catch{}try{d.playbackState=Re.sonando()?"playing":
Re.estado()==="idle"?"none":"paused"}catch{}clearTimeout(pe),Re.sonando()&&(pe=setTimeout(Fe,2e4))}}function Fe(){!window.fetch||!Re.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(ze){return ze.
json()}).then(function(ze){var De=ze&&ze.now_playing&&ze.now_playing.song;De&&(ce={title:De.title||De.text||"",artist:De.artist||"",art:De.art||"",at:Date.now()})}).catch(function(){}).then(We)}return{manejar:qe,actualizar:We,
consultar:Fe}})();!f&&!y&&Re.instalar(),window.__afRadio=Re;function Ne(){var d=navigator.userAgent;return/iPhone|iPad|iPod/i.test(d)?"ios":/Android/i.test(d)?"android":"desktop"}var sa='<svg viewBox="0 0 24 24" fill="no\
ne" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',H=(function(){
var d=0;function S(ze){var De=String(ze.title||ze.name||"").trim();return ze.type==="streamer"?/@/.test(De)||!De?"Programa en vivo":De:/^pr[eé]dicas programadas/i.test(De)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.
test(De)?"Adoración y ministración":/^alabanza y coros/i.test(De)?"Alabanza y coros":De}function ce(ze){return new Date(ze).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g,
" ")}function pe(ze){var De=new Date(ze),Le=new Date,oa=new Date(Date.now()+864e5);return De.toDateString()===Le.toDateString()?"Hoy":De.toDateString()===oa.toDateString()?"Mañana":De.toLocaleDateString("es-US",{weekday:"\
long"}).replace(/^./,function(s){return s.toUpperCase()})}function qe(ze){var De=[];return ze.slice().sort(function(Le,oa){return Le.start_timestamp-oa.start_timestamp}).forEach(function(Le){var oa=Le.start_timestamp*1e3,
s=Math.ceil(Le.end_timestamp/300)*3e5,v=S(Le),N=De[De.length-1];if(N&&N.n===v&&oa<=N.f+6e4){N.f=Math.max(N.f,s);return}De.push({n:v,a:oa,f:s,vivo:Le.type==="streamer"})}),De}function Pe(ze){var De=document.getElementById(
"af-prog-lista"),Le=Date.now(),oa="";De&&(De.textContent="",qe(ze).filter(function(s){return s.f>Le}).forEach(function(s){var v=s.a<=Le+6e4,N=v?"Ahora":pe(s.a);if(N!==oa){var ae=document.createElement("li");ae.className=
"af-dia",ae.textContent=N,De.appendChild(ae),oa=N}var he=document.createElement("li"),Ue=document.createElement("b"),re=document.createElement("span");if(he.className="af-bloque"+(v?" on":"")+(s.vivo?" vivo":""),Ue.textContent=
s.n,re.textContent=(v?"Hasta las ":ce(s.a)+" a ")+ce(s.f),he.appendChild(Ue),he.appendChild(re),v){var Oe=document.createElement("i");Oe.style.width=Math.min(100,Math.max(3,(Le-s.a)/(s.f-s.a)*100))+"%",he.appendChild(Oe)}
De.appendChild(he)}),De.children.length||We("Música cristiana las 24 horas."))}function We(ze){var De=document.getElementById("af-prog-lista");if(De){De.textContent="";var Le=document.createElement("li");Le.className="a\
f-dia",Le.textContent=ze,De.appendChild(Le)}}function Fe(){Y("af-prog"),!(Date.now()-d<6e4)&&(d||We("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(ze){
return ze.ok?ze.json():Promise.reject()}).then(function(ze){d=Date.now(),Pe(ze)}).catch(function(){d=0,We("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:Fe}})(),ue='<div id="af-prog" c\
lass="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog\
-lista"></ol></div></div>',Ae=null;function Ie(){if(!(f||u||document.getElementById("af-hero"))){var d=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(l){$(),setInterval(function(){
Re.pintar(),ve.actualizar()},1500);return}if(m){os({CFG:e,letras:so("chico"),donde:d,limpiarTitulo:ee,movil:o,radio:Re.prestar});return}d.insertAdjacentElement("afterbegin",h(ye)),document.body.appendChild(h(ue)),b&&document.
getElementById("af-hero").appendChild(h('<a id="af-volver" href="/public/'+e.shortcode+'">Volver a la radio</a>')),document.body.appendChild(h(Qe)),document.body.appendChild(h(ta)),document.body.appendChild(h(Be)),document.
body.appendChild(h(we)),E||document.body.appendChild(h(fe)),le.mount(document.getElementById("af-firetext")),F.mount(document.getElementById("af-viz-mount")),a||F.play();var S=Ne(),ce=document.querySelector('.af-tab[data\
-tab="'+S+'"]'),pe=document.querySelector('.af-pane[data-pane="'+S+'"]');if(ce&&ce.classList.add("active"),pe&&pe.classList.add("active"),Ae=ss({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:ca,sonando:function(){
return Re.sonando()},tocar:function(){Re.toggle()}}),de=us({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escucha",quiere:function(){return Re.sonando()},suena:function(){return Re.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.
test(navigator.userAgent)?"app":T?"web":"radio"}}),oe&&de.pase(oe),Te(),$(),Z(),!E&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
ge.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ae.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.
pathname+location.search)}catch{}H.abrir()}if(!E&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}q||Y("af-inst")}}}function te(){function d(pe){var qe=document.
querySelector(pe);return qe?(qe.innerText||"").trim():""}var S=document.querySelector("img.album_art"),ce=d(".now-playing-title");return ce===k&&(ce=""),{title:ce,artist:d(".now-playing-artist"),art:S?S.src:""}}function Me(){
var d=te();document.getElementById("af-np-art").src=d.art||"",document.getElementById("af-np-title").textContent=d.title||"—",document.getElementById("af-np-artist").textContent=d.artist||""}function $(){ve.manejar(),ve.
actualizar(),Re.pintar()}function Y(d){var S=document.getElementById(d);S&&(d==="af-np"&&(Me(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Me,1500)),S.classList.add("show"),document.body.style.
overflow="hidden")}function He(d){var S=document.getElementById(d);S&&(S.classList.remove("show"),document.body.style.overflow="",d==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function W(){
window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),Y("af-inst")}function Te(){document.addEventListener("click",function(d){var S=d.
target.closest&&d.target.closest("a.album-art");if(S){d.preventDefault(),Y("af-np");return}if(d.target.closest&&d.target.closest("#af-cta-install")){if(d.preventDefault(),E){Q(e.radioUrl+"#instalar");return}W();return}if(d.
target.closest&&d.target.closest("#af-cta-share")){d.preventDefault(),Ee();return}if(d.target.closest&&d.target.closest("#af-cta-games")){if(d.preventDefault(),R(e.webGames))return;if(E){Q(e.radioUrl+"#juegos");return}ge.
open();return}if(d.target.closest&&d.target.closest("#af-cta-ministry")&&R(e.webMinistry)){d.preventDefault();return}if(d.target.closest&&d.target.closest("#af-games-x")){d.preventDefault(),ge.close(!0);return}if(d.target.
closest&&d.target.closest("#af-games-play")){d.preventDefault();var ce=document.querySelector(".radio-control-play-button");ce&&ce.click(),setTimeout(ge.sync,250);return}if(d.target.closest&&d.target.closest("#af-prog-ch\
ip")){d.preventDefault(),H.abrir();return}if(d.target.closest&&d.target.closest("#af-timer-chip")){d.preventDefault();var pe=document.getElementById("af-timer-cancel");pe&&(pe.hidden=!je.end),Y("af-timer");return}var qe=d.
target.closest&&d.target.closest(".af-opt");if(qe){B(parseInt(qe.getAttribute("data-min"),10));return}if(d.target.closest&&d.target.closest("#af-timer-cancel")){ne(!1);return}var Pe=d.target.getAttribute&&d.target.getAttribute(
"data-close");if(Pe){He(Pe);return}if(d.target.classList&&d.target.classList.contains("af-overlay")){He(d.target.id);return}var We=d.target.getAttribute&&d.target.getAttribute("data-tab");if(We){document.querySelectorAll(
".af-tab").forEach(function(ze){ze.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(ze){ze.classList.remove("active")}),d.target.classList.add("active");var Fe=document.querySelector('.\
af-pane[data-pane="'+We+'"]');Fe&&Fe.classList.add("active")}}),document.addEventListener("keydown",function(d){d.key==="Escape"&&(He("af-np"),He("af-inst"),He("af-timer"))})}var ge=(function(){var d=null,S=!1,ce=0;function pe(){
if(d){var We=ke(),Fe=document.getElementById("af-games-play");Fe&&(Fe.classList.toggle("on",We),Fe.setAttribute("aria-label",We?"Pausar la radio":"Seguir la radio"));var ze=te(),De=document.getElementById("af-games-np");
De&&(De.querySelector("span").textContent=We?"La radio sigue sonando":"La radio está en pausa",De.querySelector("b").textContent=ze.title?ze.title+(ze.artist?" · "+ze.artist:""):"")}}function qe(){if(location.hostname!==
e.officialHost){location.href=e.radioUrl+"#juegos";return}if(d=d||document.getElementById("af-games"),!(!d||S)){var We=document.getElementById("af-games-frame");if(!We.firstChild){var Fe=document.createElement("iframe");
Fe.src=e.gamesUrl,Fe.title="Juegos del ministerio",Fe.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),Fe.setAttribute("allowfullscreen",""),We.appendChild(Fe)}d.hidden=!1,S=!0,document.
documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}pe(),clearInterval(ce),ce=setInterval(pe,2e3)}}function Pe(We){if(!(!d||!S)&&(d.hidden=!0,S=!1,document.documentElement.classList.
remove("af-games-open"),clearInterval(ce),ce=0,We))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){S&&Pe(!1)}),{open:qe,close:Pe,sync:pe}})(),Ge=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Ye(){for(var d=document.querySelectorAll(".radio-control-select-stream"),S=0;S<d.length;S++)for(var ce=document.createTreeWalker(
d[S],NodeFilter.SHOW_TEXT,null),pe;pe=ce.nextNode();){var qe=(pe.nodeValue||"").trim();if(qe){for(var Pe=0;Pe<Ge.length;Pe++)if(Ge[Pe][0].test(qe)){qe!==Ge[Pe][1]&&(pe.nodeValue=Ge[Pe][1]);break}}}}var da=0;function ca(d){
var S=document.getElementById("af-toast");S&&(S.textContent=d,S.classList.add("show"),clearTimeout(da),da=setTimeout(function(){S.classList.remove("show")},3400))}function la(){var d=e.shareUrl.replace(/^https?:\/\//,"");
navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){ca("Enlace copiado: "+d)},function(){ca("Comparte: "+d)}):ca("Comparte: "+d)}function Ee(){var d={title:e.station,
text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(d).catch(function(S){(!S||S.name!=="AbortError")&&la()});return}la()}function i(){Ae&&Ae.poner();var d=document.querySelector(
".public-page .card .card-body.buttons");if(d){document.getElementById("af-next")||(d.insertAdjacentElement("afterbegin",h('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),V="",O()),document.getElementById(
"af-timer-chip")||(d.appendChild(h('<button id="af-timer-chip" type="button">'+X+"<span>Temporizador</span></button>")),n()),document.getElementById("af-prog-chip")||d.appendChild(h('<button id="af-prog-chip" type="butto\
n">'+sa+"<span>Programación</span></button>"));var S=d.querySelector('a:not([href$=".pls"]) span');S&&S.textContent!=="Historial"&&(S.textContent="Historial")}}var V="";function O(){document.hidden||!window.fetch||fetch(
"/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(d){return d.json()}).then(function(d){K.poner(d);var S=d&&!(d.live&&d.live.is_live)&&d.playing_next&&d.playing_next.song,ce=document.getElementById("af-nex\
t");if(ce){var pe=S?S.title?S.title+(S.artist?" · "+S.artist:""):S.text||"":"";pe&&pe!==V&&(ce.querySelector("b").textContent=pe,V=pe),ce.hidden=!pe}}).catch(function(){})}var K=(function(){var d="";function S(ce){var pe=ce&&
ce.live&&ce.live.is_live,qe=pe&&ce.now_playing&&ce.now_playing.song||{},Pe=pe&&!/@/.test(ce.live.streamer_name||"")?ee(ce.live.streamer_name):"",We=pe?ee(qe.title):"",Fe=pe?ee(qe.artist):"";(/^en vivo\b/i.test(We)||We===
e.station)&&(We="");var ze=pe?"v|"+Pe+"|"+We+"|"+Fe:"";if(ze!==d){d=ze,document.documentElement.classList.toggle("af-envivo",!!pe);var De=document.querySelector("#af-live b"),Le=document.getElementById("af-envivo"),oa=document.
querySelector(".af-np-live b");if(De&&(De.textContent=pe?"EN VIVO AHORA":"AL AIRE · 24/7"),oa&&(oa.textContent=pe?"EN VIVO AHORA":"AL AIRE"),Le&&(Le.textContent="",Le.hidden=!pe,pe)){var s=document.createElement("b");s.
textContent=We||"Estamos en vivo",Le.appendChild(s);var v=Fe||Pe;if(v){var N=document.createElement("span");N.textContent="con "+v,Le.appendChild(N)}}document.title=pe?"● En vivo: "+(We||Pe||Fe||e.station):e.title}}return{
poner:S}})();(function(){if(f||y||!window.fetch)return;var d=Date.now(),S=!1;function ce(){return!Re.sonando()&&!(Ae&&Ae.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains(
"af-games-open")}function pe(){S&&ce()&&!document.hidden&&(S=!1,location.reload())}function qe(Pe){if(!document.hidden){if(S){pe();return}Date.now()-d<Pe||(d=Date.now(),fetch(location.pathname+location.search,{cache:"no-\
store"}).then(function(We){return We.ok?We.text():""}).then(function(We){var Fe=/__afVersion\s*=\s*["']([^"']+)["']/.exec(We);Fe&&Fe[1]!==window.__afVersion&&(S=!0,pe())}).catch(function(){}))}}document.addEventListener(
"visibilitychange",function(){qe(20*6e4)}),window.addEventListener("pageshow",function(Pe){qe(Pe.persisted?6e4:20*6e4)}),window.__afMirarVersion=qe})();var je={end:0,iv:0};function ke(){return Re.sonando()}function aa(){
for(var d=document.querySelectorAll("audio"),S=0;S<d.length;S++){var ce=d[S];if(ce.getAttribute("src")){var pe=!ce.paused;try{ce.pause()}catch{}ce.removeAttribute("src");try{ce.load()}catch{}pe&&!Re.sonando()&&Re.play()}}}
function ga(){Re.sonando()&&Re.pause()}function ua(d){return(d<10?"0":"")+d}function L(d){return d<60?d+" min":Math.floor(d/60)+" h"+(d%60?" "+d%60:"")}function n(){var d=document.getElementById("af-timer-chip");if(d){var S=d.
querySelector("span"),ce=je.end-Date.now();if(!je.end||ce<=0){S.textContent="Temporizador",d.classList.remove("on"),d.setAttribute("aria-label","Temporizador para apagar la radio");return}var pe=Math.floor(ce/6e4),qe=Math.
floor(ce%6e4/1e3);S.textContent="Se apaga en "+pe+":"+ua(qe),d.classList.add("on"),d.setAttribute("aria-label","La radio se apaga en "+(pe+1)+" minutos. Toca para cambiarlo")}}function C(){if(je.end&&Date.now()>=je.end){
ne(!0),ga(),ca("La radio se apagó. ¡Que descanses!");return}n()}function B(d){d&&(je.end=Date.now()+d*6e4,clearInterval(je.iv),je.iv=setInterval(C,1e3),n(),He("af-timer"),ca("La radio se apagará en "+L(d)+"."))}function ne(d){
je.end=0,clearInterval(je.iv),je.iv=0,n(),d||(He("af-timer"),ca("Temporizador quitado."))}function Z(){Ye(),i();var d=!1,S=new MutationObserver(function(){d||(d=!0,setTimeout(function(){d=!1,Ye(),i(),aa(),Re.pintar(),ve.
actualizar()},60))});S.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(O,3e4),window.addEventListener("pageshow",C),window.addEventListener("focus",C)}
document.addEventListener("visibilitychange",function(){f||y||(document.hidden?(le.pause(),F.pause()):(le.play(),a||F.play(),O(),C()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ie):Ie()})();})();