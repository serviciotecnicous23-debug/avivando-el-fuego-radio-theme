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
0,-1).join(", ")+" y "+e[e.length-1];var lr=(e,a,i)=>e+"-"+dt(a)+"-"+dt(i),xt=e=>{let[a,i,w]=e.split("-").map(Number);return new Date(Date.UTC(a,i-1,w))},it=(e,a)=>{let i=xt(e);return i.setUTCDate(i.getUTCDate()+a),lr(i.getUTCFullYear(),i.getUTCMonth()+1,i.
getUTCDate())},Tt=e=>(xt(e).getUTCDay()+6)%7+1,tn=(e,a)=>e===a?"hoy":e===it(a,1)?"mañana":"el "+at[Tt(e)-1]+" "+nn(e,a),nn=(e,a)=>{let[i,w,s]=e.split("-").map(Number);return s+" de "+vo[w-1]+(a&&Math.abs(xt(a)-xt(e))>26e9?
" de "+i:"")};function Ua(e,a=new Date){let i={};try{new Intl.DateTimeFormat("en-US",{timeZone:e||void 0,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(a).forEach(
w=>{i[w.type]=w.value})}catch{return Ua("",a)}return{d:i.year+"-"+i.month+"-"+i.day,m:Number(i.hour)%24*60+Number(i.minute)}}var on=/stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;function qn(e){let a=on.exec(
e||"");return a?"En vivo del "+Number(a[3])+" de "+vo[Number(a[2])-1]+", "+Dt(Number(a[4]),Number(a[5])):""}function wo(e,a){let i=ft(e.start_time),w=a.m<i?a.d:it(a.d,1);e.start_date&&e.start_date>w&&(w=e.start_date);for(let s=0;s<
8;s++,w=it(w,1)){if(e.end_date&&w>e.end_date)return null;if(!e.days||!e.days.length||e.days.map(Number).includes(Tt(w)))return{d:w,m:i}}return null}var Ya=e=>!!e.start_date&&e.start_date===e.end_date;function qt(e,a){let i=_t(
e.start_time),w=(e.days||[]).map(Number).sort();if(Ya(e)){let s=tn(e.start_date,a).replace(/^el /,"");return s.charAt(0).toUpperCase()+s.slice(1)+", "+i}return(!w.length||w.length===7?"Cada día":w.join("")==="12345"?"De\
 lunes a viernes":"Cada "+Wa(w.map(s=>at[s-1])))+", "+i}var ht=e=>Math.round(xt(e)/864e5),Eo=e=>new Date(e*864e5).toISOString().slice(0,10),sn=e=>(e+3)%7+1,$t=e=>e.days&&e.days.length?e.days.map(Number):[1,2,3,4,5,6,7],vt=(e,a)=>(!e.
start_date||a>=ht(e.start_date))&&(!e.end_date||a<=ht(e.end_date))&&$t(e).includes(sn(a));function Lt(e,a,i,w,s){let j=ft(e.start_time),E=ft(i.start_time),c=Math.max(1,a/60-2),b=Math.max(1,w/60-2),u=ht(s.d),p=new Set;for(let T=u-
1;T<u+400;T++)if(vt(e,T))for(let m=-1;m<2;m++){let W=m*1440+E-j;(W>=0?W<c:-W<b)&&vt(i,T+m)&&((T-u)*1440+j>s.m||(T+m-u)*1440+E>s.m)&&p.add(T)}return[...p]}function kn(e,a,i,w){if(!a.length)return[e];if(Ya(e))return[];if(!Ya(
i)){let j=a.map(sn),E=$t(e).filter(c=>!j.includes(c));return E.length?[{...e,days:E}]:[]}let s=[e];for(let j of a){let E=s.pop(),c=Eo(j);if(s.push({...E,end_date:it(c,-1)}),E.end_date&&E.end_date<=c)break;s.push({...E,id:void 0,
start_date:it(c,1)})}return s=s.filter(j=>wo(j,w)),s.length&&(s[0].id=e.id),s}function So(e){let{$:a,I:i,O:w,recordar:s}=e,j="/api/station/"+e.CFG.shortcode+"/",E=(t,d)=>{t.textContent!==d&&(t.textContent=d)},c=(t,d,S)=>{
let A=document.createElement(t);return d&&(A.className=d),S!=null&&(A.textContent=S),t==="button"&&(A.type="button"),A},b="nada",u=[],p=[],T="",m="",W="",C=null,I=null,Se=0,ue=40;async function ne(){let t=await fetch("/p\
rofile",{credentials:"same-origin"}),d=/"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await t.text());if(!d)throw Object.assign(new Error("sesión"),{cerrada:!0});return W=d[1]}async function O(t,d={},S){let A={Accept:"applicat\
ion/json"},B=!!d.method,oe=d.cuerpo;d.json&&(A["Content-Type"]="application/json",oe=JSON.stringify(d.json)),B&&(A["X-API-CSRF"]=W||await ne());let $=await fetch(j+t,{method:d.method||"GET",headers:A,body:oe,cache:"no-st\
ore"});if($.status===401||$.status===403){if(B&&!S)return W="",O(t,d,!0);throw Object.assign(new Error("sesión"),{cerrada:!0})}if(!$.ok){let H=await $.json().catch(()=>null);throw Object.assign(new Error(H&&(H.formatted_message||
H.message)||String($.status)),{estado:$.status})}return d.crudo?$:$.status===204?null:$.json().catch(()=>null)}async function K(t,d,S,A){let B=Math.max(1,Math.ceil(t.size/an)),oe="cabina-"+Date.now().toString(36)+"-"+t.size,
$=1,H=0,X=0;for(;$<=B;){let pe=t.slice(($-1)*an,Math.min(t.size,$*an)),Ee=new FormData,me={currentDirectory:d,flowChunkNumber:$,flowChunkSize:an,flowCurrentChunkSize:pe.size,flowTotalSize:t.size,flowTotalChunks:B,flowIdentifier:oe,
flowFilename:S,flowRelativePath:S};Object.keys(me).forEach(se=>Ee.append(se,me[se])),Ee.append("file_data",pe,S);try{let se=await O("files/upload",{method:"POST",cuerpo:Ee,crudo:!0});if($===B){if(se.status===204){if(++X>
2)throw Object.assign(new Error("faltan partes"),{fijo:!0});$=1;continue}let Ze=await se.json().catch(()=>null);if(!Ze||Ze.success===!1)throw Object.assign(new Error(Ze&&Ze.message||"la radio no lo aceptó"),{fijo:!0})}A(
$++/B),H=0}catch(se){if(se.cerrada||se.fijo||navigator.onLine!==!1&&++H>5)throw se;if(navigator.onLine===!1){A(($-1)/B,"Sin internet: sigo en cuanto vuelva…");let Ze=Date.now();for(;navigator.onLine===!1;){if(Date.now()-
Ze>9e5)throw se;await jn(1e3)}}else await jn(1200*H)}}}let x=async(t,d)=>Fa(await O("files/list?currentDirectory="+encodeURIComponent(t)+"&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50")).find(S=>String(S.path).
split("/").pop()===d&&S.media&&S.media.id);async function R({blob:t,tipo:d,titulo:S,artista:A,creada:B,ext:oe,segundos:$,alir:H}){let X=new Date(B),pe=""+X.getFullYear()+dt(X.getMonth()+1)+dt(X.getDate())+"-"+dt(X.getHours())+
dt(X.getMinutes())+dt(X.getSeconds())+"_"+Gt(S)+"."+oe,Ee=rr[d];await K(t,Ee,pe,H),H(1,"Comprobando que llegó entera…");let me=null;for(let se=0;se<7&&!me;se++)se&&await jn(900*se),me=await x(Ee,pe).catch(Ze=>{if(Ze.cerrada)
throw Ze;return null});if(!me)throw new Error("no aparece en la radio");if(me.size&&Math.abs(me.size-t.size)>4096&&Math.abs((me.media.length||0)-$)>3)throw new Error("llegó incompleta");return me.media.title!==S&&await O(
"file/"+me.media.id,{method:"PUT",json:A?{title:S,artist:A}:{title:S}}).catch(()=>{}),b="nada",e.mesa().refrescar(),e.hizo("grabo","Guardó en la radio "+(d==="jingle"?"el jingle":"la grabación")+" «"+S+"»",{t:S,s:Math.
round($)}),{id:me.media.id,t:S,s:$,tipo:d,listas:[]}}let y=t=>t.description===At,D=(t,d)=>!t.end_date||t.end_date>=d,re=()=>Ua(e.zona()).d,Ae=t=>(w.emisiones||[]).find(d=>t>d.en-24e4&&t<Math.max(d.en+24e4,d.fin||0));function ae(t,d){
let S=[],A=new Map,B=$=>!$||!$.title||on.test($.title),oe=($,H)=>{let X=B($)&&H&&Ae(H);return B($)?X&&X.t?X.t+(H-X.en>24e4?" (sigue)":""):"":$.title};return Fa(d).forEach($=>{let H=$.recording,X=Date.parse($.timestampStart),
pe=$.timestampEnd?Date.parse($.timestampEnd):0,Ee=pe?(pe-X)/1e3:0;if(!H){(!pe||Date.now()-pe<6e5)&&S.push({k:"b"+$.id,tipo:"vivo",t:pe?"Tu programa de hace un momento":"En vivo ahora",en:X,s:Ee,espera:pe?"La radio lo est\
á guardando. Aparece aquí en un minuto.":"Se está grabando en la radio."});return}let me=j+"streamer/"+$.streamer.id+"/broadcast/"+$.id;A.set(H.path.split("/").pop(),S.push({k:"b"+$.id,tipo:"vivo",en:X,s:Ee,b:$.id,dj:$.
streamer.id,peso:H.size,listas:[],t:oe(null,X),toca:me+"/download",ruta:H.path})-1)}),Fa(t).forEach($=>{let H=String($.path||""),X=H.split("/");if(X[0].toLowerCase()!==Ft.toLowerCase())return;let pe=X[X.length-1],Ee=/(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.
exec(pe),me=/^jingles$/i.test(X[1])?"jingle":/^en_vivo$/i.test(X[1])?"vivo":"programa",se=A.get(pe),Ze=se==null?null:S[se],oa=Ze||{k:"m"+$.id,tipo:me,en:Ee?new Date(+Ee[1],Ee[2]-1,+Ee[3],+Ee[4],+Ee[5]).getTime():($.uploaded_at||
$.mtime||0)*1e3};Ze||S.push(oa),Object.assign(oa,{id:$.id,s:$.length||oa.s||0,ruta:H,a:$.artist||"",crudo:oa.tipo==="vivo"&&B($),t:oe($,oa.en)||oa.t,toca:j+"file/"+$.id+"/play",listas:($.playlists||[]).filter(da=>!da.folder).
map(da=>da.id),deCarpeta:($.playlists||[]).filter(da=>da.folder).map(da=>da.id)})}),S.forEach($=>{let H=Ua(e.zona(),new Date($.en));$.dia=H.d,$.min=H.m,$.t||($.t=$.tipo==="vivo"?"En vivo del "+nn(H.d,re()):"Grabación del\
 "+nn(H.d,re()),$.sinNombre=!0)}),S.sort(($,H)=>H.en-$.en)}async function Z(){for(let t of u.slice()){let d=t.id&&t.crudo&&Ae(t.en);if(!(!d||!d.t)){t.crudo=!1;try{await O("file/"+t.id,{method:"PUT",json:{title:t.t,artist:d.
h||e.CFG.station}}),d.ok=1,s()}catch{}}}}let qe=t=>p.filter(d=>d.is_enabled&&y(d)&&(t.listas||[]).includes(d.id)),$e=()=>p.find(t=>t.is_enabled&&t.is_jingle&&/separador|jingle/i.test(t.name))||p.find(t=>t.is_enabled&&t.is_jingle);
async function Re(t){if(b==="cargando")return I;let d=b;return b="cargando",(!t||d!=="lista")&&Y(),I=(async()=>{try{let[S,A,B]=await Promise.all([O("files?searchPhrase="+Ft),O("streamers/broadcasts?per_page=200"),O("play\
lists")]);p=Fa(B),u=ae(S,A),b="lista",_e(),Z()}catch(S){b=t&&d==="lista"&&!S.cerrada?"lista":S.cerrada?"cerrada":"error"}Y()})(),I}function aa(t){let d=Ua(e.zona()),S=[];return qe(t).forEach(A=>(A.schedule_items||[]).filter(
B=>D(B,d.d)).forEach(B=>{let oe=qt(B,d.d),$=!Ya(B)&&S.find(H=>H.l===A&&H.t===oe);$?$.xs.push(B):S.push({l:A,t:oe,xs:[B],no:""})})),S.forEach(A=>{let B=A.xs[0],oe=[],$=Math.max(...A.xs.map(H=>H.start_date?ht(H.start_date):
0));if(!Ya(B))for(let H=ht(d.d)+(d.m>=ft(B.start_time)?1:0);H<$&&oe.length<3;H++)$t(B).includes(sn(H))&&!A.xs.some(X=>vt(X,H))&&oe.push(tn(Eo(H),d.d));oe.length&&(A.no=", menos "+Wa(oe))}),S}function _e(){if(Pe)return;let t=it(
re(),-1);p.filter(d=>d.description===Cn||y(d)&&(d.num_songs===0||Array.isArray(d.schedule_items)&&d.schedule_items.every(S=>S.end_date&&S.end_date<t))).forEach(d=>{p=p.filter(S=>S!==d),O("playlist/"+d.id,{method:"DELETE"}).
catch(()=>{})})}let Pe=0,Be=(t,d)=>({name:t,description:Cn,type:"default",source:"songs",order:"sequential",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,include_in_on_demand:!1,avoid_duplicates:!1,backend_options:[
"interrupt","single_track"],schedule_items:d}),te=t=>t.map(({id:d,start_time:S,end_time:A,start_date:B,end_date:oe,days:$})=>({...d?{id:d}:{},start_time:S,end_time:A,start_date:B||null,end_date:oe||null,days:($||[]).map(
Number),loop_once:!1}));async function xe(t,d){Pe++;try{if(!t.id)throw new Error("La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.");if(t.sinNombre||t.crudo){let $=Ae(t.en);await O("file/"+t.
id,{method:"PUT",json:{title:t.t,artist:t.a&&!on.test(t.a)?t.a:$&&$.h||e.CFG.station}}),t.sinNombre=t.crudo=!1}let S=qe(t)[0],A=Ua(e.zona());if(S){let $=await O("playlist/"+S.id),H=($.schedule_items||[]).flatMap(X=>kn(X,
Lt(X,t.s,d,t.s,A),d,A)).concat([d]);await O("playlist/"+S.id,{method:"PUT",json:{schedule_items:te(H),backend_options:["interrupt","single_track"],is_enabled:!0}}),await Te(S.id,H.length);return}let B=await O("playlists",
{method:"POST",json:Be(t.t,te([d]))}),oe=B&&(B.id||B.data&&B.data.id);if(!oe){let $=Fa(await O("playlists")).filter(H=>H.description===Cn&&H.name===t.t&&!Number(H.num_songs)).pop();oe=$&&$.id}if(!oe)throw new Error("La r\
adio no creó el horario.");try{await Te(oe,1),await O("file/"+t.id,{method:"PUT",json:{playlists:t.listas.concat([oe])}}),await O("playlist/"+oe,{method:"PUT",json:{is_enabled:!0,description:At}});let $=await Te(oe,1);if(!$.
is_enabled||!Number($.num_songs))throw new Error("La radio no guardó el horario.")}catch($){throw await O("playlist/"+oe,{method:"DELETE"}).catch(()=>{}),$}}finally{Pe--}}async function Te(t,d){let S=await O("playlist/"+
t);if((S.schedule_items||[]).length<d)throw new Error("La radio no guardó la hora.");return S}async function ra(t,d){Pe++;try{let S=await O("playlist/"+t.id),A=d(S.schedule_items||[]);A.length?await O("playlist/"+t.id,{
method:"PUT",json:{schedule_items:te(A)}}):await O("playlist/"+t.id,{method:"DELETE"})}catch(S){if(S.estado!==404)throw S}finally{Pe--}}async function Ye(t,d){let S=$e()||await O("playlists").then(B=>(p=Fa(B),$e()));if(!S)
throw new Error("No encuentro la lista de separadores.");let A=(t.listas||[]).filter(B=>B!==S.id);d&&A.push(S.id),await O("file/"+t.id,{method:"PUT",json:{playlists:A}}),t.listas=A}let ie=null,Ue="semana",Ge=[6],Qe=!1,L=null;
function we(t){ie=t;let d=Ua(e.zona());L=null,Qe=!1,Ue="semana",Ge=[Tt(d.d)],a("ponle-f").min=d.d,a("ponle-f").value=it(d.d,1),a("ponle-h").value||(a("ponle-h").value="19:00"),a("ponle-nl").hidden=!t.sinNombre,a("ponle-n\
n").value="",a("ponle-nn").placeholder=t.t,a("ponle").hidden=!1,e.tapar(!0),e.atras.abrir(De),F(),a("ponle").querySelector(".cb-papel").scrollTop=0,a("ponle-no").focus({preventScroll:!0})}function De(){a("ponle").hidden||
(a("ponle").hidden=!0,ie=null,e.tapar(!1),e.atras.cerrar(De))}function Je(){let[t,d]=(a("ponle-h").value||"").split(":").map(Number),S=a("ponle-f").value;if(isNaN(t)||isNaN(d))return{falta:"Elige la hora."};if(Ue==="vez"&&
!S)return{falta:"Elige el día."};if(Ue==="semana"&&!Ge.length)return{falta:"Elige al menos un día de la semana."};let A=Ua(e.zona()),B=t*60+d,oe=Math.min(1435,Math.max(5,Math.ceil((ie.s/60+1)/5)*5)),$={start_time:rn(B),
end_time:rn((B+oe)%1440),start_date:null,end_date:null,days:Ue==="semana"?Ge.slice().sort():[]};if(Ue==="vez"){if(S<A.d||S===A.d&&B<=A.m)return{falta:"Esa hora ya pasó. Elige otra."};$.start_date=$.end_date=S}else(A.m-B+
1440)%1440<=oe&&($.start_date=A.m>=B?it(A.d,1):A.d);return{x:$}}function F(){if(!ie)return;let t=re(),d=a("ponle-ya"),S=aa(ie);E(a("ponle-n"),"«"+ie.t+"» · "+St(ie.s)),d.textContent="",d.hidden=!S.length,S.forEach(Ee=>{
let me=c("li"),se=c("button","cb-redondo"),Ze=Ee.xs.map(oa=>oa.id);se.innerHTML=i.quitar,se.setAttribute("aria-label","Quitar "+Ee.t),se.disabled=Qe,se.onclick=()=>He(async()=>(await ra(Ee.l,oa=>oa.filter(da=>!Ze.includes(
da.id))),e.hizo("quito","Quitó una hora de «"+ie.t+"»: "+Ee.t,{t:ie.t}),"Listo: ya no sale a esa hora.")),me.append(c("span","",Ee.t+Ee.no),se),d.appendChild(me)}),a("ponle").querySelectorAll("[data-cada]").forEach(Ee=>Ee.
setAttribute("aria-pressed",String(Ee.dataset.cada===Ue))),a("ponle-fl").hidden=Ue!=="vez",a("ponle-d").hidden=Ue!=="semana",a("ponle-d").querySelectorAll("button").forEach(Ee=>Ee.setAttribute("aria-pressed",String(Ge.includes(
Number(Ee.dataset.d)))));let A=Je(),B=a("ponle-dice"),oe=a("ponle-si");if(oe.disabled=Qe||!!A.falta,E(oe,Qe?"Guardando…":L?A.x&&Ya(A.x)&&!Ya(L[0].y[0])?"Cambiar ese día":"Cambiarlo por este":S.length?"Agregar esta hor\
a":"Programar"),Qe)return;if(L){E(B,de(A.x)),B.dataset.tono="ojo";return}if(B.dataset.tono=A.falta?"ojo":"",A.falta){E(B,A.falta);return}let $=Ua(e.zona()),H=wo(A.x,$),X=new Date().getTimezoneOffset()!==le()?", hora de l\
a radio":"",pe=Ue==="vez"?tn(A.x.start_date,$.d):Ue==="dia"?"todos los días":A.x.days.join("")==="12345"?"de lunes a viernes":"cada "+Wa(A.x.days.map(Ee=>at[Ee-1]));E(B,Qa("Sale "+pe+" a las "+_t(A.x.start_time)+X)+(Ue!==
"vez"&&H?" La próxima: "+tn(H.d,$.d)+".":"")+" Si a esa hora estás en vivo, sale cuando termines.")}function be(t,d){let S=Ua(e.zona()),A=[];for(let B of p){if(!B.is_enabled||!y(B)||(t.listas||[]).includes(B.id))continue;
let oe=(u.find(H=>(H.listas||[]).includes(B.id))||{}).s||Number(B.total_length)||3600,$=(B.schedule_items||[]).filter(H=>D(H,S.d)&&Lt(H,oe,d,t.s,S).length);$.length&&A.push({l:B,s:oe,y:$})}return A}function de(t){let d=Ua(
e.zona()),S=X=>X.replace(/^./,pe=>pe.toLowerCase()),A="«"+L[0].l.name+"»",{s:B,y:oe}=L[0];if(L.length>1)return"A esa hora ya salen "+Wa(L.map(X=>"«"+X.l.name+"»"))+". Si lo cambias, "+(Ya(t)?"ese día sale este en su \
lugar.":"este ocupa su lugar.");if(Ya(oe[0]))return A+" ya está para "+Qa(S(qt(oe[0],d.d)))+" Si lo cambias, no sale.";if(Ya(t))return"A esa hora ya sale "+A+". Si lo cambias, ese día sale este y después "+A+" sigue c\
omo siempre.";let $=[...new Set(oe.flatMap(X=>Lt(X,B,t,ie.s,d).map(sn)))].sort(),H=L[0].l.schedule_items.some(X=>D(X,d.d)&&kn(X,Lt(X,B,t,ie.s,d),t,d).length);return"A esa hora ya sale "+A+", "+Qa(S(qt(oe[0],d.d)))+" Si l\
o cambias, "+(H?"ya no sale a esa hora"+($.length>6?"":" los "+Wa($.map(X=>at[X-1].replace(/o$/,"os")))):"se queda sin hora")+"."}function le(){let t=new Date,d=Ua(e.zona(),t),S=xt(d.d).getTime()+d.m*6e4;return Math.round(
(Math.floor(t/6e4)*6e4-S)/6e4)}async function He(t){Qe=!0,F();let d="",S=!1;try{d=await t()}catch(B){S=!0,B.cerrada?(la(),d="Entra al panel de la radio y vuelve a intentar."):d=/^(La radio|No encuentro)/.test(B.message)?
B.message:"No se pudo guardar en la radio. Revisa el internet e intenta otra vez."}let A=ie&&ie.k;return await Re(!0),Qe=!1,L=null,A&&(ie=u.find(B=>B.k===A)||ie),F(),ie&&(E(a("ponle-dice"),d),a("ponle-dice").dataset.tono=
S?"mal":"bien"),!S}function r(){let t=Je();if(t.falta||!ie)return;let d=ie,S=t.x,A=Ua(e.zona()),B=qe(d).flatMap(X=>X.schedule_items||[]).filter(X=>D(X,A.d)&&Lt(X,d.s,S,d.s,A).length),oe=B.length>0&&(Ya(S)||$t(S).every(X=>B.
some(pe=>!Ya(pe)&&$t(pe).includes(X))));if(!L){let X=be(d,S);if(X.length){L=X,F();return}if(oe){E(a("ponle-dice"),"Este programa ya sale a esa hora."),a("ponle-dice").dataset.tono="ojo";return}}let $=L||[],H=a("ponle-nn").
value.trim();d.sinNombre&&H&&(d.t=H),He(async()=>{oe||await xe(d,S);for(let{l:X,s:pe}of $)await ra(X,Ee=>Ee.flatMap(me=>kn(me,Lt(me,pe,S,d.s,A),S,A)));return e.hizo("programo","Programó «"+d.t+"»: "+qt(S,re()),{t:d.t}),
Qa("Listo. "+qt(S,re()))}).then(X=>{X&&(De(),je(Qa("«"+d.t+"» quedó programado: "+qt(S,re()).replace(/^./,pe=>pe.toLowerCase()))))})}at.forEach((t,d)=>{let S=c("button","",t.slice(0,2).replace(/^./,A=>A.toUpperCase()));
S.dataset.d=d+1,S.setAttribute("aria-label",t),S.onclick=()=>{Ge=Ge.includes(d+1)?Ge.filter(A=>A!==d+1):Ge.concat([d+1]),L=null,F()},a("ponle-d").appendChild(S)}),a("ponle").querySelectorAll("[data-cada]").forEach(t=>{t.
onclick=()=>{Ue=t.dataset.cada,L=null,F()}}),["ponle-f","ponle-h"].forEach(t=>{a(t).oninput=a(t).onchange=()=>{L=null,F()}}),a("ponle-no").onclick=De,a("ponle-si").onclick=r,a("ponle").addEventListener("click",t=>{t.target.
id==="cb-ponle"&&De()});let _=null;function U(){let t=_;if(t){_=null,clearInterval(t.t),t.a.pause();try{t.g.disconnect()}catch{}t.a.removeAttribute("src"),Y()}}function v(t){if(_&&_.k===t.k){_.a.paused?_.a.play().catch(()=>{}):
_.a.pause(),Y();return}U();let d=e.motor(),S=new Audio,A=d.createGain();d.createMediaElementSource(S).connect(A),A.connect(e.casa()),S.src=t.toca;let B=_={k:t.k,a:S,g:A,t:0,s:t.s};S.onended=U,S.onplay=S.onpause=()=>{_===
B&&Y()},S.onerror=()=>{_===B&&(U(),O("playlists").then(()=>je("No se pudo oír «"+t.t+"». Intenta otra vez.",!0),oe=>{oe.cerrada&&(b="cerrada",Y())}))},B.t=setInterval(he,250),S.play().catch(()=>{}),Y()}let fe=!1,he=()=>{
if(!_)return;let t=a("mis-l").querySelector(".cb-mi-oye");if(!t)return;let d=isFinite(_.a.duration)&&_.a.duration?_.a.duration:_.s||1;fe||(t.querySelector("input").value=Math.round(_.a.currentTime/d*1e3)),E(t.querySelector(
"small"),zt(_.a.currentTime)+" de "+zt(d))};function je(t,d){C={t,mal:d},clearTimeout(Se),Se=setTimeout(()=>{C=null,Y()},9e3),Y(),a("mis").hidden&&e.contarle(t,!d)}function la(){e.hoja("Entra al panel de la radio","<p>Tu\
 sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>",[["Ahora no",e.cerrarHoja],["Abrir el panel",()=>{window.open("/login","_blank","noo\
pener"),e.cerrarHoja()},"fuerte"]])}function na(t){t&&(m=t,T=""),a("mis").hidden&&(a("mis").hidden=!1,e.tapar(!0),e.atras.abrir(ua),a("mis-x").focus({preventScroll:!0})),ue=40,e.grabadora().refrescar(),Re(b==="lista"&&!t),
t&&b!=="lista"&&(a("mis-l").scrollTop=0)}function ua(){a("mis").hidden||(U(),a("mis").hidden=!0,e.tapar(!1),e.atras.cerrar(ua))}let o=(t,d,S)=>{let A=c("button",S||"cb-suave",t);return A.onclick=d,A},V=t=>[t.sinNombre?"":
t.tipo==="vivo"?"En vivo":t.tipo==="jingle"?"Jingle":"Grabado",(t.dia===re()?"hoy, ":t.sinNombre?at[Tt(t.dia)-1]+", ":at[Tt(t.dia)-1]+" "+nn(t.dia,re())+", ")+Dt(Math.floor(t.min/60),t.min%60),t.s?St(t.s):""].filter(Boolean).
join(" · ");function ce(t){let d=c("li"),S=c("div","cb-mi"),A=_&&_.k===t.k,B=c("button","cb-mi-t");if(d.dataset.k=t.k,d.dataset.tipo=t.tipo,B.append(c("b","",t.t),c("small","",V(t))),t.espera)return d.classList.add("cb-\
espera"),B.append(c("small","",t.espera)),B.disabled=!0,S.append(B),d.append(S),d;let oe=c("button","cb-redondo cb-oir"),$=c("button","cb-redondo cb-mi-m"),H=m===t.k,X=()=>{m=H?"":t.k,Y()};if(oe.innerHTML=A&&!_.a.paused?
i.pausa:i.play,oe.setAttribute("aria-label",(A&&!_.a.paused?"Pausar «":"Oír «")+t.t+"»"),oe.onclick=()=>v(t),B.setAttribute("aria-expanded",String(H)),B.onclick=X,$.innerHTML=i.puntos,$.setAttribute("aria-label","Más\
 opciones de «"+t.t+"»"),$.setAttribute("aria-expanded",String(H)),$.onclick=X,S.append(oe,B,$),d.append(S),A){let Ee=c("div","cb-mi-oye"),me=c("input");me.type="range",me.min=0,me.max=1e3,me.value=0,me.setAttribute("a\
ria-label","Por dónde va"),me.oninput=()=>{fe=!0},me.onchange=()=>{fe=!1;let se=_&&isFinite(_.a.duration)?_.a.duration:t.s;_&&(_.a.currentTime=me.value/1e3*se)},Ee.append(me,c("small","","0:00")),d.append(Ee)}let pe=c("\
div","cb-mi-f");if(t.tipo==="jingle"){let Ee=$e(),me=!!Ee&&(t.listas.includes(Ee.id)||(t.deCarpeta||[]).includes(Ee.id)),se=o("Suena entre canciones",()=>q(se,async()=>(await Ye(t,!me),e.hizo("lista","«"+t.t+"» "+(me?"\
ya no suena":"suena")+" entre canciones",{t:t.t}),me?"«"+t.t+"» ya no suena entre canciones.":"«"+t.t+"» va a sonar entre canciones."))),Ze=e.mesa().tieneSep(t.id),oa=o("En mis separadores",()=>{if(Ze)e.mesa().quitarSep(
t.id);else if(!e.mesa().ponerSep({id:t.id,t:t.t,a:"Tuyo",s:Math.round(t.s),k:""})){je("Ya tienes 12 separadores a mano. Quita uno para poner este.",!0);return}Y()});se.setAttribute("aria-pressed",String(me)),oa.setAttribute(
"aria-pressed",String(Ze)),pe.append(se,oa)}else{let Ee=aa(t),me=o("",()=>we(t));me.innerHTML=i.hora,me.append(c("span","",Ee.length?Wa(Ee.slice(0,2).map((se,Ze)=>Ze?se.t.toLowerCase():se.t))+(Ee.length>2?" y más":""):"\
Programar")),me.setAttribute("aria-label",Ee.length?"Cambiar el horario de «"+t.t+"»":"Programar «"+t.t+"»"),me.setAttribute("aria-pressed",String(!!Ee.length)),pe.append(me)}if(d.append(pe),H){let Ee=c("div","cb-mi-\
mas"),me=t.id?{id:t.id,t:t.t,a:t.a&&!on.test(t.a)?t.a:t.tipo==="vivo"?"En vivo":"",s:t.s}:null;me&&Ee.append(o("Cambiar el nombre",()=>N(t)),o("Poner en mi fila",()=>{e.mesa().meter(me),je("«"+t.t+"» está en tu fila de \
música.")}));let se=c("a","cb-suave","Descargar");se.href=t.toca,se.download=t.t.replace(/[\\/:*?"<>|]+/g," ").trim()+"."+(t.ruta.split(".").pop()||"mp3"),Ee.append(se,o("Borrar",()=>J(t))),d.append(Ee)}return d}function h(t){
let d=c("li","cb-local"),S=c("div","cb-mi"),A=c("button","cb-mi-t"),B=t.trabajo;if(A.append(c("b","",t.t),c("small","",B?B.t:"Solo en este equipo · "+St(t.s)+(t.cortada?" · se cerró la página mientras grababas":""))),
A.onclick=()=>e.grabadora().abrir(t.id),S.append(A,o(B&&!B.mal?"Ver":"Abrir",A.onclick,"cb-fuerte")),d.append(S),B&&!B.mal){let oe=c("i","cb-progreso"),$=c("b");$.style.transform=`scaleX(${B.n||0})`,oe.append($),d.append(
oe)}return d}async function q(t,d){t.disabled=!0;try{let S=await d();await Re(!0),je(S)}catch(S){t.disabled=!1,S.cerrada?la():je("No se pudo cambiar en la radio. Intenta otra vez.",!0)}}function N(t){e.hoja("Cambiar el n\
ombre",'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>',[["Cancelar",e.cerrarHoja],["Guardar",()=>{let S=a("nuevo").
value.trim();S&&(e.cerrarHoja(),q({},async()=>{await O("file/"+t.id,{method:"PUT",json:{title:S}});for(let A of qe(t))await O("playlist/"+A.id,{method:"PUT",json:{name:S}});return e.mesa().renombrar(t.id,S),"Ahora se lla\
ma «"+S+"»."}))},"fuerte"]]);let d=a("nuevo");d.value=t.t,d.focus({preventScroll:!0}),d.select(),d.onkeydown=S=>{S.key==="Enter"&&a("hoja-b").lastChild.click()}}function J(t){let d=aa(t),S=c("p","","Se borra de la radi\
o y no se puede recuperar."+(d.length?Qa(" También deja de salir: "+Wa(d.map(A=>A.t.toLowerCase()))):""));e.hoja("¿Borrar «"+t.t+"»?",S.outerHTML,[["Sí, borrar",()=>{e.cerrarHoja(),_&&_.k===t.k&&U(),q({},async()=>{for(let A of qe(
t))await O("playlist/"+A.id,{method:"DELETE"});return t.id&&await O("file/"+t.id,{method:"DELETE"}),t.b&&await O("streamer/"+t.dj+"/broadcast/"+t.b,{method:"DELETE"}),t.id&&e.mesa().olvidar(t.id),e.hizo("borro","Borró «"+
t.t+"» de la radio",{t:t.t}),m="","«"+t.t+"» se borró."})}],["No borrar",e.cerrarHoja,"fuerte"]])}function Y(){let t=e.grabadora()?e.grabadora().piezas():[],d=a("a-mis-t"),S=t.find(se=>se.trabajo&&!se.trabajo.mal);if(E(
d,S?S.trabajo.t:t.length?t.length===1?"Tienes una grabación sin guardar":"Tienes "+t.length+" grabaciones sin guardar":"Los que ya salieron y los que grabas"),a("a-mis").dataset.falta=a("para-mis").dataset.falta=S?"sube":
String(!!t.length),a("mis").hidden)return;let A=a("mis-l"),B=a("mis-f"),oe=a("mis-dice"),$=A.scrollTop,H=b==="lista"||b==="cargando"&&u.length,X=document.activeElement&&A.contains(document.activeElement)?[document.activeElement.
closest("li").dataset.k,document.activeElement.className]:null;if(a("mis-graba").hidden=e.aire()||e.grabadora().graba(),oe.textContent="",C){let se=c("p","cb-aviso",C.t);se.dataset.tono=C.mal?"mal":"bien",oe.append(se)}if(!H)
if(oe.append(c("p","",b==="cerrada"?"Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.":b==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":
"Trayendo tus programas de la radio…")),b==="cerrada"){let se=c("a","cb-fuerte","Entrar al panel");se.href="/login",se.target="_blank",se.rel="noopener",oe.append(se,o("Ya entré",()=>Re()))}else b==="error"&&oe.append(
o("Intentar otra vez",()=>Re()));let pe=se=>aa(se).length>0||se.tipo==="jingle"&&$e()&&(se.listas||[]).includes($e().id),Ee=(se,Ze)=>!Ze||(Ze==="hora"?pe(se):se.tipo===Ze),me=H?u.filter(se=>Ee(se,T)):[];if(B.textContent=
"",B.hidden=!H||!u.length,sr.forEach(([se,Ze])=>{let oa=u.filter(Sa=>Ee(Sa,se)).length;if(se&&!oa&&T!==se)return;let da=o(Ze+" "+oa,()=>{T=se,ue=40,A.scrollTop=0,Y()},"");da.setAttribute("aria-pressed",String(T===se)),B.
append(da)}),A.textContent="",T||t.forEach(se=>A.append(h(se))),me.slice(0,ue).forEach(se=>A.append(ce(se))),me.length>ue){let se=c("li");se.append(o("Ver más",()=>{ue+=40,Y()})),A.append(se)}if(H&&!me.length&&!t.length&&
A.append(c("li","cb-vacio",T?"Aquí no hay ninguno todavía.":"Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.")),E(a("mis-cuenta"),H?"Están en la radio, en la carpeta\
 «"+Ft+"»":""),A.scrollTop=$,he(),X){let se=[...A.children].find(oa=>oa.dataset.k===X[0]),Ze=se&&[...se.querySelectorAll("button")].find(oa=>oa.className===X[1]);Ze&&Ze.focus({preventScroll:!0})}}a("a-mis").onclick=a("\
para-mis").onclick=()=>na(),a("mis-x").onclick=ua,a("mis").addEventListener("click",t=>{t.target.id==="cb-mis"&&ua()}),a("mis-graba").onclick=()=>{ua(),e.grabar()},document.addEventListener("visibilitychange",()=>{!document.
hidden&&!a("mis").hidden&&b==="cerrada"&&Re()}),setInterval(()=>{!a("mis").hidden&&!document.hidden&&b==="lista"&&u.some(t=>t.espera)&&a("ponle").hidden&&!_&&Re(!0)},2e4),setTimeout(()=>{(w.emisiones||[]).some(t=>t.t&&!t.
ok&&Date.now()-t.en>9e5&&Date.now()-t.en<3*864e5)&&b==="nada"&&Re(!0)},8e3);function Ce(t,d,S,A){let B="«"+d.titulo+"» quedó guardado en la radio."+(A||"");S?(na("m"+t.id),Re().then(()=>je(B,!!A))):(e.contarle(B,!A),a(
"mis").hidden||Re(!0))}async function g(t){na(),b!=="lista"&&(b==="cargando"?await I:await Re());let d=u.find(A=>A.id===t);if(!d)throw Object.assign(new Error("no"),{motivo:"no"});m=d.k,v(d);let S=[...a("mis-l").children].
find(A=>A.dataset.k===d.k);return S&&S.scrollIntoView({block:"center"}),!0}return{abrir:na,cerrar:ua,pide:O,enviar:K,buscar:x,oirlo:g,abierta:()=>!a("mis").hidden||!a("ponle").hidden,subir:R,entreCanciones:Ye,guardado:Ce,
entrar:la,pintar:Y,tecla:t=>t.key!=="Escape"?!1:a("ponle").hidden?a("mis").hidden?!1:(ua(),!0):(De(),!0),_:()=>({estado:b,items:u.map(t=>({k:t.k,tipo:t.tipo,t:t.t,id:t.id||null,s:Math.round(t.s),horas:qe(t).length})),filtro:T,
oye:_?_.k:""})}}var Ln=1.4,To=3,Qt=12,Mt=e=>(e=Math.max(0,Math.round(e||0)),Math.floor(e/60)+":"+String(e%60).padStart(2,"0")),Ao=e=>{let a=Math.max(1,Math.round(e/60));return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60+" min":"")},
zn=e=>String(e||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),cr=e=>e.charAt(0).toUpperCase()+e.slice(1),ur=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"J\
esús"],[/\bdios\b/gi,"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,
"Angélica"],[/\bsenor\b/gi,"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Mo=e=>cr(ur.reduce((a,[i,w])=>a.replace(i,w),e)),Co=e=>e+(e===1?" canción":" canciones"),xn=[[/alabanza/i,"Alabanza"],[/adoraci/i,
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
  </div></div>`;function zo(e){let{$:a,I:i,CFG:w,O:s,recordar:j,motor:E,limpiarTitulo:c,movil:b}=e,u="/api/station/"+w.shortcode+"/",p=f=>f.f?f.u||(f.u=URL.createObjectURL(f.f)):u+"file/"+f.id+"/play",T=(f,k,Q)=>{let ge=document.
createElement(f);return k&&(ge.className=k),Q!=null&&(ge.textContent=Q),f==="button"&&(ge.type="button"),ge},m=(f,k)=>{f.textContent!==k&&(f.textContent=k)},W=null,C,I,Se,ue,ne,O,K,x=null,R=!1,y=!1,D=1,re=0,Ae=0,ae=(s.fila||
[]).slice(),Z=ae.length?0:-1,qe=(f,k)=>(f==null?k:f)/100,$e=(f,k,Q)=>{let ge=W.currentTime,ze=f.gain,ke=ze.value;ze.cancelScheduledValues(ge),ze.setValueAtTime(ke,ge),ze.linearRampToValueAtTime(k,ge+Q)};function Re(f){W=
f.ctx,C=f.G(qe(s.volMus,60)),I=f.G(1),Se=f.G(qe(s.volSep,80)),C.connect(I),[I,Se].forEach(Q=>{Q.connect(f.maestro),Q.connect(f.casa)});let k=(Q,ge)=>{let ze=new Audio,ke=f.G(ge);ze.preload="auto",W.createMediaElementSource(
ze).connect(ke),ke.connect(Q);try{ze.load()}catch{}return{a:ze,g:ke,m:null,src:"",t:0,espera:!1}};ue=k(C,0),ne=k(C,0),O=k(Se,1),K=k(f.casa,1),[ue,ne].forEach(Q=>{Q.a.addEventListener("timeupdate",()=>{Q===x&&!Q.a.loop&&!Q.
a.paused&&!R&&aa()&&Q.a.duration>20&&Q.a.duration-Q.a.currentTime<Ln+.8&&Pe(Z+1)}),Q.a.addEventListener("ended",()=>{Q===x&&Ye()}),Q.a.addEventListener("error",()=>{Q===x&&Q.src&&Q.m&&ie(Q)}),["playing","pause","waiting"].
forEach(ge=>Q.a.addEventListener(ge,()=>{Q===x&&(Q.espera=ge==="waiting",ua())}))}),O.a.addEventListener("ended",()=>{re=0,Y()}),O.a.addEventListener("error",()=>{!re||!O.src||(re=0,Y(),Ze())}),K.a.addEventListener("ende\
d",()=>Le())}let aa=()=>s.sola!==!1&&!!ae[Z+1]&&!e.hablaLuego(),_e=()=>!!(x&&x.m&&!x.a.paused&&!x.a.ended);function Pe(f){let k=ae[f];if(!k)return;E(),Le(),e.empieza();let Q=x===ue?ne:ue,ge=x,ze=_e();clearTimeout(Q.t),R=
y=!1,ge&&(clearTimeout(ge.t),$e(ge.g,0,ze?Ln:.04),ge.t=setTimeout(()=>{ge.a.pause(),ge.m=null,xe()},ze?Ln*1e3+80:60)),x=Q,Z=f,Q.m=k,Q.espera=!0;let ke=p(k);Q.src!==ke||Q.a.error?(Q.src=ke,Q.a.src=ke):Q.a.currentTime>.2&&
(Q.a.currentTime=0),Q.a.loop=Be(),$e(Q.g,1,ze?.5:.05);let Xe=Q.a.play();Xe&&Xe.catch(()=>{Q===x&&ua()}),o(),ge||setTimeout(xe,1500)}let Be=()=>!!s.repite&&!e.hablaLuego();function te(){x&&(x.a.loop=Be()),ua()}function xe(){
if(!W||!x)return;let f=x===ue?ne:ue,k=ae[Z+1];if(!k||!f.a.paused)return;let Q=p(k);f.src!==Q&&(f.src=Q,f.a.src=Q)}function Te(){if(_e()&&!R){let f=x;clearTimeout(f.t),$e(f.g,0,.12),f.t=setTimeout(()=>f.a.pause(),140);return}
if(x&&x.m&&x.m===ae[Z]&&!x.a.ended&&!x.a.error){E(),e.empieza(),clearTimeout(x.t),R=!1,$e(x.g,1,.15);let f=x.a.play();f&&f.catch(()=>{}),ua();return}Pe(Math.max(Z,0))}function ra(){if(!_e()||R)return;let f=x;R=!0,clearTimeout(
f.t),$e(f.g,0,To),f.t=setTimeout(()=>{f.a.pause(),f.m=null,R=!1,ae[Z+1]&&Z++,o(),e.sinMusica()},To*1e3+60),ua()}function Ye(){if(aa()){Pe(Z+1);return}x.m=null,ae[Z+1]?Z++:y=!0,o(),e.sinMusica()}function ie(f){let k=f.m;if(f.
m=null,f.src="",Ue="«"+k.t+"» no se pudo tocar.",Ge=Date.now()+6e3,k.id&&Ze(),o(),e.hablaLuego()){e.sinMusica();return}s.sola!==!1&&ae[Z+1]&&d.e!=="cerrada"&&setTimeout(()=>{!_e()&&ae[Z+1]&&Pe(Z+1)},900)}let Ue="",Ge=0;
function Qe(){if(Le(),_e()){clearTimeout(x.t),R=!1,$e(x.g,0,.2);let f=x;f.t=setTimeout(()=>f.a.pause(),230)}re&&(re=0,O.a.pause(),Y())}let L=!1,we=!1;function De(f){if(we=f,!W)return;let k=Math.min(f&&s.baja!==!1?.18:1,re?
.3:1,L?.3:1);k!==D&&(I.gain.setTargetAtTime(k,W.currentTime,k<D?L?.03:.09:.5),D=k);let Q=qe(s.volSep,80)*(f&&s.baja!==!1?.5:1);Q!==Je&&(Se.gain.setTargetAtTime(Q,W.currentTime,.1),Je=Q)}let Je=-1,F=f=>{L!==f&&(L=f,De(we))};
function be(){if(!_e()||R)return;let f=x;R=!0,clearTimeout(f.t),$e(f.g,0,1.3),f.t=setTimeout(()=>{f.a.pause(),R=!1,ua(),e.sinMusica()},1360),ua()}function de(){if(!_e()||R)return!1;let f=x,k=f.a,Q=performance.now(),ge=1500;
R=!0,clearTimeout(f.t);let ze=ha=>{k.preservesPitch=k.webkitPreservesPitch=k.mozPreservesPitch=ha};ze(!1);let ke=W.currentTime,Xe=f.g.gain;Xe.cancelScheduledValues(ke),Xe.setValueAtTime(Xe.value,ke),Xe.setValueAtTime(1,ke+
ge/1e3-.35),Xe.linearRampToValueAtTime(0,ke+ge/1e3);let ma=setInterval(()=>{let ha=(performance.now()-Q)/ge;if(ha<1&&x===f&&R){try{k.playbackRate=Math.max(.07,Math.pow(1-ha,1.25))}catch{}return}clearInterval(ma);try{k.playbackRate=
1}catch{}ze(!0),!(ha<1)&&(k.pause(),f.m=null,R=!1,ae[Z+1]&&Z++,o(),e.sinMusica())},16);return ua(),!0}function le(){let f=ae[Z];return _e()&&!R?f:!f||y||f.id&&d.e==="cerrada"?null:(Te(),f)}let He=()=>{ae[Z+1]&&Pe(Z+1)},r=()=>{
s.fila=ae.filter(f=>f.id).slice(0,80).map(({id:f,t:k,a:Q,s:ge,art:ze})=>({id:f,t:k,a:Q,s:ge,art:ze})),j()};function _(f){ae.push(f),Z<0?Z=0:y&&!_e()&&(Z=ae.length-1,y=!1),r(),xe(),o()}function U(f){for(let k of f){if(k.type&&
!/^(audio|video)\//.test(k.type))continue;let Q={f:k,t:c(k.name.replace(/\.[^.]+$/,""))||k.name,a:"De este equipo",s:0},ge=new Audio;ge.preload="metadata",ge.onloadedmetadata=()=>{isFinite(ge.duration)&&(Q.s=ge.duration,
o()),ge.removeAttribute("src")},ge.src=p(Q),_(Q)}}function v(f){let k=ae[f];if(k){if(x&&x.m===k){let Q=x;clearTimeout(Q.t),R=!1,$e(Q.g,0,.3),Q.m=null,Q.t=setTimeout(()=>{Q.a.pause(),_e()||e.sinMusica()},320)}ae.splice(f,
1),k.u&&setTimeout(()=>URL.revokeObjectURL(k.u),800),(f<Z||Z>=ae.length)&&(Z=ae.length?Math.max(Z-1,0):-1),r(),o()}}function fe(f,k){if(k<0||k>=ae.length||k===f)return;let Q=ae[Z],[ge]=ae.splice(f,1);ae.splice(k,0,ge),Z=
ae.indexOf(Q),r(),xe(),na()}let he=f=>fe(f,f<Z?Z:Z+1),je=!1;function la(f,k,Q){if(f.button)return;f.preventDefault();let ge=f.currentTarget,ze=[...a("lista").children],ke=ze.length>1?Math.abs(ze[1].offsetTop-ze[0].offsetTop):
k.offsetHeight,Xe=f.clientY,ma=Q;je=!0;try{ge.setPointerCapture(f.pointerId)}catch{}k.classList.add("cb-lleva");let ha=Ia=>{let Da=Ia.clientY-Xe;k.style.transform=`translateY(${Da}px)`,ma=Math.max(0,Math.min(ze.length-1,
Q+Math.round(Da/ke))),ze.forEach((Ba,Ja)=>{Ba!==k&&(Ba.style.transform=Ja>Q&&Ja<=ma?`translateY(${-ke}px)`:Ja<Q&&Ja>=ma?`translateY(${ke}px)`:"")})},Ca=()=>{ge.removeEventListener("pointermove",ha),je=!1,ma!==Q?fe(Q,ma):
na()};ge.addEventListener("pointermove",ha),ge.addEventListener("pointerup",Ca,{once:!0}),ge.addEventListener("pointercancel",Ca,{once:!0})}function na(){if(je)return;let f=a("lista");f.textContent="",ae.forEach((Q,ge)=>{
let ze=T("li",ge===Z?"on":ge<Z?"ya":""),ke=T("button","cb-mango"),Xe=T("button","cb-cancion"),ma=T("button","cb-x"),ha=T("span"),Ca=ge===Z?"Ahora":ge===Z+1?"Sigue":"";ke.innerHTML=i.mango,ke.setAttribute("aria-label","Mo\
ver «"+Q.t+"»: arrastra, o usa las flechas"),ke.onpointerdown=Da=>la(Da,ze,ge),ke.onkeydown=Da=>{let Ba=Da.key==="ArrowUp"?-1:Da.key==="ArrowDown"?1:0;if(!Ba)return;Da.preventDefault(),fe(ge,ge+Ba);let Ja=f.children[Math.
max(0,Math.min(ae.length-1,ge+Ba))];Ja&&Ja.firstChild.focus()};let Ia=T("small","",[Q.a,Q.s?Mt(Q.s):""].filter(Boolean).join(" · "));if(Ca&&Ia.prepend(T("em","",Ca)),ha.append(T("b","",Q.t),Ia),Xe.append(ha),Xe.setAttribute(
"aria-label","Tocar ya «"+Q.t+"»"),Xe.onclick=()=>Pe(ge),ma.innerHTML=i.quitar,ma.setAttribute("aria-label","Quitar «"+Q.t+"» de la fila"),ma.onclick=()=>v(ge),ze.append(ke,Xe),!Ca&&ae.length>2){let Da=T("button","cb\
-luego-b","Que siga");Da.setAttribute("aria-label","Que «"+Q.t+"» sea la que sigue"),Da.onclick=()=>he(ge),ze.append(Da)}ze.append(ma),f.appendChild(ze)});let k=ae.reduce((Q,ge)=>Q+(ge.s||0),0);a("m-cabeza").hidden=!ae.
length,m(a("m-total"),Co(ae.length)+(k?" · "+Ao(k):""))}function ua(){let f=ae[Z],k=_e(),Q=ae[Z+1];if(a("mini").hidden=!f||!(k||e.alAire()),a("plato").hidden=!f,a("m-vacia").hidden=!!f,!f)return;m(a("m-que"),f.t),m(a("m\
-quien"),Date.now()<Ge?Ue:k&&x.espera?"Cargando…":R?"Bajando…":f.a||"De la radio");let ge=a("m-foto"),ze=f.art||"/static/img/generic_song.jpg";ge.dataset.de!==ze&&(ge.dataset.de=ze,ge.src=ze);let ke=a("m-play"),Xe=k&&
!R;ke.dataset.va!==String(Xe)&&(ke.dataset.va=String(Xe),ke.firstChild.innerHTML=Xe?i.pausa:i.play,m(ke.lastChild,Xe?"Pausa":"Tocar")),a("m-sigue").disabled=!ae[Z+1],a("m-parar").disabled=!Xe,a("m-repite").setAttribute("\
aria-pressed",String(!!s.repite));let ma=e.hablaLuego()?"Al terminar se abre tu micrófono":s.repite?"Se repite hasta que la pares":Q?s.sola===!1?"Al terminar se detiene. Después: "+Q.t:"Sigue: "+Q.t:"No hay otra despué\
s";m(a("m-luego"),ma);let ha=a("mini-play");ha.dataset.va!==String(Xe)&&(ha.dataset.va=String(Xe),ha.innerHTML=Xe?i.pausa:i.play,ha.setAttribute("aria-label",Xe?"Pausar la música":"Tocar la música")),a("mini-otra").disabled=
!Q,m(a("mini-que"),f.t),ce=ma,q()}let o=()=>{na(),ua()},V=!1,ce="",h=()=>_e()&&isFinite(x.a.duration)?Math.max(0,x.a.duration-x.a.currentTime):0;function q(){let f=ae[Z];if(f){let k=x&&x.m===f?x.a:null,Q=k&&isFinite(k.duration)&&
k.duration?k.duration:f.s||0,ge=k?k.currentTime:0,ze=a("m-avance");V||(ze.value=Q?Math.round(ge/Q*1e3):0,m(a("m-va"),Mt(ge)),m(a("m-falta"),"-"+Mt(Q-ge))),ze.disabled=!k,m(a("mini-luego"),(_e()?"Quedan "+Mt(Q-ge):"En pau\
sa")+" · "+ce),a("m-falta").dataset.tono=_e()&&!s.repite&&Q-ge<20?"ojo":""}if(re){let k=a("pads").querySelector("[aria-pressed=true]"),Q=O.a;k&&Q.duration&&(k.querySelector("i").style.transform=`scaleX(${Q.currentTime/Q.
duration})`,m(k.querySelector("small"),"Quedan "+Math.ceil(Q.duration-Q.currentTime)+" s"))}}setInterval(q,250);let N=new Map,J=()=>(s.sep||[]).slice(0,Qt);function Y(){let f=a("pads"),k=J();f.textContent="",k.forEach((Q,ge)=>{
let ze=T("button","cb-pad");ze.dataset.k=Q.k||"",ze.setAttribute("aria-pressed",String(re===Q.id)),ze.append(T("i"),T("b","",Q.t),T("small","",[Q.a,Q.s?Math.round(Q.s)+" s":""].filter(Boolean).join(" · "))),ge<9&&!b&&ze.
append(T("kbd","",String(ge+1))),ze.onclick=()=>Ce(Q),f.appendChild(ze)}),a("s-volumen").hidden=!k.length,m(a("s-nota"),k.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":d.e==="cerrada"?"En\
tra al panel en este navegador para traer los separadores de la radio.":d.e==="lista"?"Elige los que quieras tener a mano.":d.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los sepa\
radores de la radio…")}function Ce(f){if(E(),clearTimeout(O.t),re===f.id){re=0,$e(O.g,0,.25),O.t=setTimeout(()=>O.a.pause(),270),Y();return}e.anota("separador",{t:f.t}),re=f.id,O.g.gain.cancelScheduledValues(0),O.g.gain.
value=1,O.src=N.get(f.id)||p(f),O.a.src=O.src;let k=O.a.play();k&&k.catch(()=>{}),Y(),setTimeout(t,400)}let g=!1;async function t(){if(!(g||d.e!=="lista")){g=!0;for(let f of J())if(!N.has(f.id))try{let k=await fetch(p(f));
k.ok&&N.set(f.id,URL.createObjectURL(await k.blob()))}catch{}g=!1}}let d={e:"nada",todas:[],grupos:[],p:null},S=async f=>{let k=await fetch(u+f,{headers:{Accept:"application/json"}});if(k.status===401||k.status===403)throw Object.
assign(new Error("sesión"),{cerrada:!0});if(!k.ok)throw new Error(String(k.status));return k.json()},A=f=>{let k=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(f||"");if(!k)return{t:c(f)||"Separador",a:"",k:""};let Q=zn(k[2]);return{
t:Mo(k[3]),a:Mo(k[1]),k:/fuego/.test(Q)?"fuego":/adorac/.test(Q)?"adoracion":/alabanza/.test(Q)?"alabanza":""}};function B(){return d.e==="cargando"||d.e==="lista"?d.p:(d.e="cargando",ve(),d.p=Promise.all([S("files"),S("\
playlists").catch(()=>[])]).then(([f,k])=>{let Q=new Set(k.filter(ke=>ke.is_enabled&&ke.description!==At).map(ke=>ke.id)),ge=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});d.todas=(Array.isArray(f)?f:f.rows||[]).
map(ke=>{let Xe=[...new Set((ke.playlists||[]).filter(Ba=>!Q.size||Q.has(Ba.id)).map(Ba=>dr(Ba.name)).concat(/^10_programas\//i.test(ke.path||"")?["Mis grabaciones"]:[]))],ma=/^10_programas\//i.test(ke.path||""),ha=ma&&(qn(
ke.title)||ke.title),Ca=Xe.includes("Separadores")?A(ke.title):null,Ia=ha||(Ca?Ca.t:c(ke.title))||String(ke.path||"").split("/").pop().replace(/\.[^.]+$/,""),Da=ha?qn(ke.title)?"En vivo":ke.artist||"Tuyo":Ca?Ca.a:c(ke.artist)||
"";return{id:ke.id,t:Ia,a:Da,s:ke.length||0,art:ke.art?String(ke.art).replace(/^https?:\/\/[^/]+/,""):"",g:Xe,k:Ca?Ca.k:"",n:Ca?ke.artist||"":Ia,q:zn([Ia,Da,ke.title,ke.artist,ke.album].concat(Xe).join(" "))}}).sort((ke,Xe)=>ge.
compare(ke.n,Xe.n));let ze=new Map;d.todas.forEach(ke=>ke.g.forEach(Xe=>ze.set(Xe,(ze.get(Xe)||0)+1))),d.grupos=xn.map(ke=>ke[1]).filter(ke=>ze.has(ke)).concat([...ze.keys()].filter(ke=>!xn.some(Xe=>Xe[1]===ke))).map(ke=>[
ke,ze.get(ke)]),d.e="lista",s.sep||(s.sep=d.todas.filter(ke=>ke.g.includes("Separadores")).slice(0,8).map(da),j())}).catch(f=>{d.e=f.cerrada?"cerrada":"error"}).then(()=>{ve(),Y()}))}let oe=f=>_({id:f.id,t:f.t,a:f.a,s:f.
s}),$=f=>J().some(k=>k.id===f),H=()=>J().length<Qt,X=f=>{s.sep=J().filter(k=>k.id!==f),j(),Y()};function pe(f){return!s.sep&&d.e!=="error"&&d.e!=="cerrada"?(Promise.resolve(B()).then(()=>{s.sep=s.sep||[],pe(f)}),!0):$(f.
id)?!0:H()?(s.sep=J().concat([da(f)]),j(),Y(),t(),!0):!1}let Ee=()=>{d.e==="lista"&&(d.e="nada",B())};function me(f,k){[...ae,...J()].forEach(Q=>{Q.id===f&&(Q.t=k)}),r(),o(),Y(),Ee()}function se(f){X(f);for(let k=ae.length-
1;k>=0;k--)ae[k].id===f&&v(k);Ee()}function Ze(){S("playlists").catch(f=>{f.cerrada&&(d.e="cerrada",Y(),e.alAire()||l("fila"))})}let oa=()=>{(d.e==="cerrada"||d.e==="error")&&(d.e="nada",B())};document.addEventListener("\
visibilitychange",()=>{!document.hidden&&d.e==="cerrada"&&oa()});let da=({id:f,t:k,a:Q,s:ge,k:ze})=>({id:f,t:k,a:Q,s:ge,k:ze}),Sa=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{
return!1}},wa="fila",Ta="",ya="",Ra=80,Oa=null;function l(f){wa=f,Ta=f==="sep"?"Separadores":"",ya="",Ra=80,a("busca").value="",a("bib").hidden&&(Oa=Sa()?document.activeElement:null),m(a("bib-t"),f==="sep"?"Elige tus sep\
aradores":"Canciones de la radio"),a("bib").hidden=!1,e.tapar(!0),a("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}oa(),B(),ve(),a(b?"bib-x":"busca").focus({preventScroll:!0})}let z=0;function G(f){if(!a(
"bib").hidden&&(Le(),a("bib").hidden=!0,e.tapar(!1),Oa?Oa.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!f))try{history.state&&history.state.afBib&&(z++,history.back())}catch{}}let ee=()=>z?
(z--,!0):a("bib").hidden?!1:(G(!0),!0),Me=f=>wa==="sep"?J().some(k=>k.id===f.id):ae.some(k=>k.id===f.id);function Oe(f,k){let Q=Me(k);f.classList.toggle("on",Q);let ge=f.querySelector(".cb-signo");ge.innerHTML=Q?i.bien:i.
mas,f.querySelector(".cb-cancion").setAttribute("aria-label",(wa==="sep"?Q?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+k.t+"»")}function Ne(f){let k=T("li"),Q=T("button","cb-redondo cb-oir"),ge=T("button","cb-cancion"),
ze=T("span");return k.dataset.id=f.id,Q.innerHTML=Ae===f.id?i.pausa:i.play,Q.setAttribute("aria-label","Oír antes «"+f.t+"», solo tú"),Q.onclick=()=>Ke(f),ze.append(T("b","",f.t),T("small","",[f.a,Mt(f.s)].filter(Boolean).
join(" · "))),ge.append(ze,T("i","cb-signo")),ge.onclick=()=>{if(wa==="fila")_({id:f.id,t:f.t,a:f.a,s:f.s,art:f.art});else if(Me(f))s.sep=J().filter(ke=>ke.id!==f.id),j(),Y();else if(J().length>=Qt){m(a("bib-cuenta"),`C\
aben ${Qt}: quita uno para poner otro.`);return}else s.sep=J().concat([da(f)]),j(),Y(),t();Oe(k,f),Ie()},k.append(Q,ge),Oe(k,f),k}function Ie(){let f=ae.length,k=ae.reduce((Q,ge)=>Q+(ge.s||0),0);m(a("bib-cuenta"),d.e!=="\
lista"?"":wa==="sep"?J().length+" de "+Qt+" a mano":f?"En tu fila: "+Co(f)+" · "+Ao(k):"Toca una canción para agregarla")}function ve(){if(a("bib").hidden)return;let f=a("canciones"),k=a("bib-dice"),Q=a("grupos"),ge=d.
e==="lista";if(f.textContent="",k.textContent="",Q.textContent="",a("busca").disabled=!ge,Ie(),!ge){let Xe=T("p","",d.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navega\
dor. La cabina queda abierta: al volver, aparecen aquí.":d.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(k.appendChild(Xe),d.e==="cerrada"){
let ma=T("a","cb-fuerte","Entrar al panel");ma.href="/login",ma.target="_blank",ma.rel="noopener",k.appendChild(ma)}if(d.e!=="cargando"){let ma=T("button","cb-suave",d.e==="cerrada"?"Ya entré":"Intentar otra vez");ma.onclick=
()=>{oa()},k.appendChild(ma)}return}[["",d.todas.length]].concat(d.grupos).forEach(([Xe,ma])=>{let ha=T("button","",(Xe||"Todas")+" "+ma);ha.setAttribute("aria-pressed",String(Xe===Ta)),ha.onclick=()=>{Ta=Xe,Ra=80,ve(),f.
scrollTop=0},Q.appendChild(ha)});let ze=zn(ya).split(/\s+/).filter(Boolean),ke=d.todas.filter(Xe=>(!Ta||Xe.g.includes(Ta))&&ze.every(ma=>Xe.q.includes(ma)));ke.length||k.appendChild(T("p","",ya?`No encuentro «${ya}»${Ta?
" en "+Ta:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),ke.slice(0,Ra).forEach(Xe=>f.appendChild(Ne(Xe))),f.dataset.hay=String(ke.length>Ra)}a("canciones").addEventListener("scroll",f=>{let k=f.currentTarget;
if(k.dataset.hay==="true"&&k.scrollTop+k.clientHeight>k.scrollHeight-500){let Q=k.scrollTop;Ra+=80,ve(),k.scrollTop=Q}},{passive:!0});function ea(){a("canciones").querySelectorAll("li").forEach(f=>{let k=Number(f.dataset.
id)===Ae;f.firstChild.innerHTML=k?i.pausa:i.play,f.firstChild.classList.toggle("on",k)})}function Ke(f){if(E(),Ae===f.id){Le();return}Ae=f.id,K.src=p(f),K.a.src=K.src;let k=K.a.play();k&&k.catch(()=>{}),ea(),m(a("bib-cue\
nta"),e.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+f.t+"». Esto no sale al aire.")}function Le(){Ae&&(Ae=0,K.a.pause(),ea(),Ie())}a("m-vol").value=s.volMus==null?60:s.volMus,
a("s-vol").value=s.volSep==null?80:s.volSep,a("m-baja").checked=s.baja!==!1,a("m-sola").checked=s.sola!==!1,a("m-play").onclick=Te,a("m-sigue").onclick=()=>Pe(Z+1),a("m-parar").onclick=ra,a("m-repite").onclick=()=>{s.repite=
!s.repite,j(),te()},a("mini-play").onclick=Te,a("mini-otra").onclick=()=>Pe(Z+1),a("mini-ver").onclick=()=>e.ver("musica"),a("m-vol").oninput=f=>{s.volMus=Number(f.target.value),j(),W&&C.gain.setTargetAtTime(s.volMus/100,
W.currentTime,.03)},a("s-vol").oninput=f=>{s.volSep=Number(f.target.value),j()},a("m-baja").onchange=f=>{s.baja=f.target.checked,j()},a("m-sola").onchange=f=>{s.sola=f.target.checked,j(),ua()},a("m-avance").oninput=f=>{let k=x&&
x.a;if(!k||!isFinite(k.duration))return;V=!0;let Q=Number(f.target.value)/1e3*k.duration;m(a("m-va"),Mt(Q)),m(a("m-falta"),"-"+Mt(k.duration-Q))},a("m-avance").onchange=f=>{let k=x&&x.a;V=!1,k&&isFinite(k.duration)&&(k.currentTime=
Math.min(Number(f.target.value)/1e3*k.duration,k.duration-1))},a("m-vaciar").onclick=()=>{let f=_e()?x.m:null;for(let k=ae.length-1;k>=0;k--)ae[k]!==f&&v(k);f||(Z=-1,o())},a("m-radio").onclick=()=>l("fila"),a("s-elige").
onclick=()=>l("sep"),a("archivos").onchange=f=>{U(f.target.files),f.target.value=""},a("bib-x").onclick=a("bib-listo").onclick=()=>G(),a("bib").addEventListener("click",f=>{f.target.id==="cb-bib"&&G()});let ia=0;a("busca").
oninput=f=>{clearTimeout(ia);let k=f.target.value.trim();ia=setTimeout(()=>{ya=k,Ra=80,ve(),a("canciones").scrollTop=0},120)},a("busca").onkeydown=f=>{f.key==="Enter"&&f.target.blur()},a("m-foto").onerror=f=>{let k=f.target;
k.src.indexOf("generic_song")<0&&(k.src="/static/img/generic_song.jpg")};function sa(f){if(!a("bib").hidden)return f.key==="Escape"?(G(),!0):!1;if(f.key===" "&&ae.length&&!Sa())return f.preventDefault(),document.activeElement&&
document.activeElement.blur(),Te(),!0;let k=/^[1-9]$/.test(f.key)?J()[Number(f.key)-1]:null;return k?(Ce(k),!0):!1}return o(),Y(),setTimeout(B,700),{conectar:Re,nivelar:De,agachar:F,hacerSitio:be,frenar:de,seguirla:le,otra:He,
alternar:Te,callar:Qe,alDia:te,queda:h,precargar:t,tecla:sa,atras:ee,cerrar:G,abierta:()=>!a("bib").hidden,meter:oe,ponerSep:pe,quitarSep:X,tieneSep:$,hayHueco:H,refrescar:Ee,renombrar:me,olvidar:se,cancion:()=>_e()&&!R?
x.m:null,separador:()=>re,_:()=>({lista:ae.map(f=>f.t),i:Z,suena:_e(),bib:d.e,todas:d.todas.length,va:x?x.a.currentTime:0,nivel:D,guardados:N.size,plato:x===ue?"A":x===ne?"B":""})}}var _o="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Wt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},fr=[["platillo","Platillo","",{}]],Do=([e,a,i,w],s)=>Object.assign({id:e,
n:a,d:i,g:s},s==="fondos"?{fondo:!0}:{},w),ln=Object.keys(xo).flatMap(e=>xo[e].map(a=>Do(a,e))).concat(fr.map(e=>Do(e,"")));var Rn='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',pr='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',Pn=12,mr=30*1048576,Ro=e=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${Rn}Favoritos</button>${Wt.map(([a,i,w])=>`<button type="button" \
data-grupo="${a}" data-k="${w}" aria-pressed="false">${i}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${Rn}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${pr}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${e.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${e.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Oo(e){let{$:a,O:i,recordar:w,motor:s,movil:j}=e,
E=window.AF_SONIDOS||_o,c=null,b,u,p,T,m,W=!1,C="",I=!1,Se=[],ue=null,ne=0,O=new Map,K=new Map,x=new Set,R=new Map,y=new Set,D=()=>i.favs||Po,re=new Map(ln.map(h=>[h.id,h])),Ae=h=>re.get(h)||Se.find(q=>q.id===h),ae=(h,q,N)=>{
let J=c.currentTime,Y=h.gain,Ce=Y.value;Y.cancelScheduledValues(J),Y.setValueAtTime(Ce,J),Y.linearRampToValueAtTime(q,J+N)},Z=h=>Math.pow(h/80,1.5),qe=()=>Z(i.volSon==null?80:i.volSon),$e=()=>.55*Z(i.volFon==null?80:i.volFon);
function Re(h,q){c=h.ctx,b=h.G,m=q,u=b(qe()),p=b($e()),T=b(1),u.connect(m),p.connect(T),T.connect(m);let N=b(1);return u.connect(N),T.connect(N),N}let aa=h=>new Promise((q,N)=>{let J=c.decodeAudioData(h,q,N);J&&J.then&&J.
then(q,N)});async function _e(h){if(h.mio)return h.blob.arrayBuffer();let q=E+(h.archivo||h.id)+".mp3",N=null;try{N=await caches.open("af-sonidos");let Y=await N.match(q);if(Y)return Y.arrayBuffer()}catch{}let J=await fetch(
q,{credentials:"omit"});if(!J.ok)throw new Error(String(J.status));return N&&N.put(q,J.clone()).catch(()=>{}),J.arrayBuffer()}function Pe(h){if(O.has(h)){let J=O.get(h);return O.delete(h),O.set(h,J),Promise.resolve(J)}if(K.
has(h))return K.get(h);let q=Ae(h),N=_e(q).then(aa).then(J=>{K.delete(h),y.delete(h),O.set(h,J);let Y=j?26:70;if(q.fondo)for(let Ce of O.keys())Ce!==h&&Ae(Ce)&&Ae(Ce).fondo&&!R.has(Ce)&&O.delete(Ce);for(let Ce of O.keys()){
if(O.size<=Y)break;!R.has(Ce)&&!D().includes(Ce)&&O.delete(Ce)}return J},J=>{throw K.delete(h),J});return K.set(h,N),N}let Be=0;function te(){if(!c||Be)return;let h=D().concat(F().map(q=>q.id),j?[]:ln.map(q=>q.id)).find(
q=>{let N=Ae(q);return N&&!N.fondo&&!O.has(q)&&!y.has(q)});h&&(Be=1,Pe(h).catch(()=>{y.add(h)}).then(()=>{Be=0,setTimeout(te,30)}))}async function xe(h){let q=Ae(h);if(q){if(s(),R.has(h)){q.remate&&!R.get(h).cae?ie(h):Ye(
h);return}if(x.delete(h)){v(h);return}if(q.frena&&e.frenar&&!W&&e.frenar()){fe(h,1.5);return}if(!O.has(h)){x.add(h),y.delete(h),v(h);let N=Date.now();try{await Pe(h)}catch{let Y=x.delete(h);y.add(h),v(h),Y&&U("«"+q.n+"»\
 no se pudo bajar. Revisa tu internet y tócalo otra vez.","mal");return}if(!x.delete(h))return;if(Date.now()-N>(q.fondo?9e3:2500)){v(h),U("«"+q.n+"» ya está listo. Tócalo otra vez.");return}}Te(q,O.get(h)),q.remate&&
Pe(q.remate).catch(()=>{})}}function Te(h,q){!W&&!h.fondo&&e.anota("sonido",{t:h.n,g:h.mio?"Los míos":(Wt.find(Ce=>Ce[0]===h.g)||[])[1]});let N=c.createBufferSource(),J=b(h.fondo?0:h.gana||1),Y={n:N,g:J,s:h,t:0};if(N.buffer=
q,N.connect(J),J.connect(h.fondo?p:u),h.vuelta||h.fondo){let[Ce,g]=h.vuelta||[0,q.duration];N.loop=!0,N.loopStart=Ce,N.loopEnd=g}if(h.fondo){for(let[Ce,g]of R)g.s.fondo&&Ye(Ce,1.4);W||(e.calla(),i.ultFon=h.id,w()),ae(J,h.
gana||1,.9),N.start(0,h.vuelta?h.vuelta[0]:0)}else N.start(),N.loop||(Y.t=setTimeout(()=>ra(h.id,Y),q.duration*1e3),Y.cola=setTimeout(()=>{Y.cae=!0,Ge()},Math.max(150,(q.duration-Math.min(1.2,q.duration*.3))*1e3)));R.set(
h.id,Y),Y.desde=Date.now(),Y.dura=N.loop?0:q.duration,Ge(),v(h.id),e.pintar()}let ra=(h,q)=>{if(R.get(h)===q){R.delete(h);try{q.g.disconnect()}catch{}Ge(),v(h),e.pintar()}};function Ye(h,q){let N=R.get(h);if(!N)return;clearTimeout(
N.t),clearTimeout(N.cola);let J=q||(N.s.fondo?1.6:.16);ae(N.g,0,J),R.delete(h),setTimeout(()=>{try{N.n.stop(),N.g.disconnect()}catch{}},J*1e3+60),Ge(),v(h),e.pintar()}function ie(h){let q=Ae(h).remate;Ye(h,.12),Pe(q).then(
N=>Te(Object.assign({},Ae(q),{id:h}),N)).catch(()=>{})}let Ue=h=>{x.clear();for(let q of[...R.keys()])Ye(q,h);le()},Ge=()=>e.agachar(!W&&[...R.values()].some(h=>!h.s.fondo&&!h.cae));function Qe(h){if(!c)return;let q=(h?.42:
1)*([...R.values()].some(N=>!N.s.fondo&&!N.cae)?.5:1);q!==ue&&(T.gain.setTargetAtTime(q,c.currentTime,ue==null||q<ue?.12:.6),ue=q)}let L=()=>{for(let h of R.values())if(h.s.fondo)return h.s;return null},we=()=>Ae(i.ultFon)&&
Ae(i.ultFon).fondo?i.ultFon:"fondo-oracion";async function De(){if(!L()){let h=we(),q=await Pe(h);L()||Te(Ae(h),q)}return L()}let Je=h=>{let q=L();q&&Ye(q.id,h||1.6)};function F(){return C==="favoritos"?D().map(Ae).filter(
Boolean):C==="mios"?Se:ln.filter(h=>h.g===C)}let be=h=>h.mio?"mio":(Wt.find(q=>q[0]===h.g)||[])[2],de=h=>x.has(h.id)?"Cargando…":y.has(h.id)?"No se pudo bajar":R.has(h.id)&&h.remate&&!R.get(h.id).cae?"Toca: platillo":R.
has(h.id)&&h.fondo?"Sonando":h.d||"";function le(){let h=a("sonidos"),q=F(),N=D();h.textContent="",h.dataset.elige=String(I),q.forEach((Y,Ce)=>{let g=document.createElement("button"),t=(S,A)=>{let B=document.createElement(
S);return A&&(B.textContent=A),g.append(B),B};g.type="button",g.className="cb-pad",g.dataset.sonido=Y.id,g.dataset.k=be(Y),Y.fondo&&(g.dataset.fondo=""),t("i"),t("b",Y.n),t("small");let d=t("em");if(d.innerHTML=Rn,d.hidden=
!N.includes(Y.id)||C==="favoritos",C==="favoritos"&&!j&&Ce<9&&!I&&t("kbd","⇧"+(Ce+1)),g.onclick=()=>I?je(Y.id):xe(Y.id),h.append(g),I&&Y.mio){let S=document.createElement("div");S.className="cb-mio",S.innerHTML='<input\
 type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[A,B]=S.querySelectorAll("i\
nput");A.value=Y.n,B.checked=!!Y.fondo,A.onchange=()=>{Y.n=A.value.trim()||Y.n,na(Y)},B.onchange=()=>{Ye(Y.id),Y.fondo=B.checked,na(Y)},S.lastChild.onclick=()=>ua(Y),h.append(S)}v(Y.id)});let J=C==="mios"&&!Se.length?"Aq\
uí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.":C==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":I?"Toca lo\
s que quieras tener a mano. Hasta "+Pn+".":C==="favoritos"&&!q.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(r),_(J),a("son-elige").setAttribute("aria-pressed",String(I)),a("son-elige").lastChild.
textContent=I?"Listo":C==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.grupo===C)))}let He="",r=0,_=h=>{He=h;let q=a(
"son-nota");q.dataset.tono="",q.textContent=h,q.hidden=!h},U=(h,q)=>{let N=a("son-nota");N.hidden=!1,N.dataset.tono=q||"",N.textContent=h,clearTimeout(r),r=setTimeout(()=>_(He),6e3)};function v(h){let q=a("sonidos").querySelector(
'[data-sonido="'+h+'"]'),N=Ae(h);if(!q||!N)return;let J=R.get(h),Y=q.firstChild;if(q.setAttribute("aria-pressed",String(!!J)),q.toggleAttribute("data-espera",x.has(h)),q.toggleAttribute("data-sigue",!!J&&!J.dura),q.querySelector(
"small").textContent=de(N),Y.style.transition="none",Y.style.transform="",J&&J.dura){let Ce=(Date.now()-J.desde)/1e3;Y.style.transform=`scaleX(${Math.min(1,Ce/J.dura)})`,Y.offsetWidth,Y.style.transition="transform "+Math.
max(0,J.dura-Ce)+"s linear",Y.style.transform="scaleX(1)"}}let fe=(h,q)=>{let N=a("sonidos").querySelector('[data-sonido="'+h+'"]');N&&(N.setAttribute("aria-pressed","true"),setTimeout(()=>v(h),q*1e3))},he=h=>{C=h,i.grupoSon=
h,w(),le(),te()};function je(h){let q=D().slice(),N=q.indexOf(h);if(N>=0)q.splice(N,1);else if(q.length>=Pn){U("Ya tienes "+Pn+". Quita uno para poner otro.","ojo");return}else q.push(h);i.favs=q,w();let J=a("sonidos").scrollTop;
le(),a("sonidos").scrollTop=J}let la=(h,q)=>new Promise((N,J)=>{let Y=indexedDB.open("af-cabina",1);Y.onupgradeneeded=()=>Y.result.createObjectStore("sonidos",{keyPath:"id"}),Y.onerror=()=>J(Y.error),Y.onsuccess=()=>{let Ce=Y.
result,g=Ce.transaction("sonidos",h),t=q(g.objectStore("sonidos"));g.oncomplete=()=>{Ce.close(),N(t&&t.result)},g.onabort=g.onerror=()=>{Ce.close(),J(g.error)}}}),na=({id:h,n:q,d:N,fondo:J,gana:Y,blob:Ce,cuando:g})=>la("\
readwrite",t=>t.put({id:h,n:q,d:N,fondo:J,gana:Y,blob:Ce,cuando:g,mio:!0})).catch(()=>U("No se pudo guardar en este equipo.","mal"));async function ua(h){Ye(h.id),Se=Se.filter(q=>q!==h),O.delete(h.id),i.favs&&(i.favs=i.favs.
filter(q=>q!==h.id),w()),le(),await la("readwrite",q=>q.delete(h.id)).catch(()=>{})}function o(h){let q=h.getChannelData(0),N=h.numberOfChannels>1?h.getChannelData(1):q,J=Math.round(h.sampleRate*.4),Y=0,Ce=0;for(let g=0;g<
q.length;g+=J>>1){let t=0,d=Math.min(q.length,g+J);for(let S=g;S<d;S++){let A=q[S],B=N[S];t+=A*A+B*B;let oe=Math.max(Math.abs(A),Math.abs(B));oe>Ce&&(Ce=oe)}Y=Math.max(Y,t/(2*J))}return Math.min(6,.26/(Math.sqrt(Y)+1e-6),
1.3/(Ce+1e-6))}async function V(h){s();let q=0,N=null;for(let J of h){if(J.size>mr){U("«"+J.name+"» pesa demasiado: hasta 30 MB.","mal");continue}U("Preparando «"+J.name+"»…");try{let Y=await aa(await J.arrayBuffer()),
Ce="mio-"+Date.now().toString(36)+q,g=(J.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);N={id:Ce,n:g.charAt(0).toUpperCase()+g.slice(1),d:Y.duration<60?Math.max(1,Math.
round(Y.duration))+" s":Math.round(Y.duration/60)+" min",fondo:Y.duration>45,gana:o(Y),blob:J,cuando:Date.now(),mio:!0},await na(N),Se.push(N),O.set(Ce,Y),q++}catch{U("«"+J.name+"» no se pudo abrir: no parece un archivo\
 de sonido.","mal");return}}q&&(C="mios",i.grupoSon=C,w(),le(),ce(),U(q===1?"«"+N.n+"» quedó en «Míos».":q+" sonidos quedaron en «Míos»."))}la("readonly",h=>h.getAll()).then(h=>{Se=(h||[]).sort((q,N)=>q.cuando-N.
cuando),le()}).catch(()=>{});function ce(){let h=a("son-g"),q=h.querySelector("[aria-pressed=true]");q&&h.scrollTo({left:q.offsetLeft-h.offsetLeft-(h.clientWidth-q.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll(
"#cb-son-g button").forEach(h=>{h.onclick=()=>{he(h.dataset.grupo),ce()}}),a("son-elige").onclick=()=>{I=!I,le()},a("son-mas").querySelector("input").onchange=h=>{let q=[...h.target.files];h.target.value="",q.length&&V(q)},
a("e-vol").value=i.volSon==null?80:i.volSon,a("e-vol").oninput=h=>{i.volSon=Number(h.target.value),w(),c&&u.gain.setTargetAtTime(qe(),c.currentTime,.03)},a("e-fon").value=i.volFon==null?80:i.volFon,a("e-fon").oninput=h=>{
i.volFon=Number(h.target.value),w(),c&&p.gain.setTargetAtTime($e(),c.currentTime,.03)},C=["favoritos",...Wt.map(h=>h[0])].includes(i.grupoSon)?i.grupoSon:"favoritos",le(),{conectar:Re,preparar:te,tocar:xe,parar:Ye,pararTodo:Ue,
pararFondo:Je,nivelar:Qe,fondo:L,acompana:De,alistarFondo:()=>Pe(we()).catch(()=>{}),suenan:()=>R.size,largo:()=>[...R.values()].some(h=>!h.dura||h.dura>2.5),probar:h=>{W=h,Ue(.05)},favorito:h=>{let q=D()[h];q&&xe(q)},_:()=>({
vivos:[...R.keys()],hechos:O.size,pide:[...x],fallo:[...y],grupo:C,favs:D(),mios:Se.map(h=>({id:h.id,n:h.n,gana:h.gana,fondo:h.fondo})),fondo:(L()||{}).id||"",volumen:u?u.gain.value:0,baja:T?T.gain.value:1})}}var Io=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],br=["Suave","Normal","Fuerte"],Bo=e=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${e.efecto}</i>Sonidos</h2>${Ro(e)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${e.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Io.map(([a,i,w])=>`<button type="button" data-voz="${a}" aria-pressed="false"><b>${i}</b><small>${w}</small></button>`).join("")}</div\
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
round(a*e.sampleRate),w=e.createBuffer(2,i,e.sampleRate);for(let s=0;s<2;s++){let j=w.getChannelData(s),E=0;for(let c=0;c<i;c++){let b=c/i,u=.5*Math.pow(1-b,1.5)+.05;E+=(Math.random()*2-1-E)*u,j[c]=E/Math.sqrt(u)*Math.pow(
10,-3*b)*Math.min(1,c/500)}}return w}function gr(e){let a=e.sampleRate*3,i=e.createBuffer(1,a,e.sampleRate),w=i.getChannelData(0);for(let s=0;s<a;s++)w[s]=(Math.random()*2-1)*.1;for(let s=0;s<46;s++){let j=Math.floor(Math.
random()*(a-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let c=0;c<120;c++)w[j+c]+=(Math.random()*2-1)*E*Math.exp(-c/16)}return i}var yr=e=>{let a=new Float32Array(1025);for(let i=0;i<1025;i++)a[i]=Math.tanh(e*(i/512-1))/
Math.tanh(e);return a};function wr(e,a,i,w){let s=C=>{let I=e.createGain();return I.gain.value=C,I},j=s(1),E=s(1),c=[],b=(C,I,Se,ue)=>{let ne=e.createBiquadFilter();return ne.type=C,ne.frequency.value=I,Se!=null&&(ne.Q.value=
Se),ue!=null&&(ne.gain.value=ue),ne},u=(...C)=>{C.reduce((I,Se)=>(I.connect(Se),Se))},p=(C,I)=>{let Se=e.createDynamicsCompressor();return Se.threshold.value=C,Se.knee.value=10,Se.ratio.value=I,Se.attack.value=.004,Se.release.
value=.16,Se},T=C=>{let I=e.createWaveShaper();return I.curve=yr(C),I.oversample="2x",I},m=!1,W=.06;if(a==="locutor")u(j,b("lowshelf",160,null,[3,5,7][i]),b("peaking",390,1,[-2,-3,-4][i]),b("peaking",3300,.9,[2.5,4,5.5][i]),
b("highshelf",9500,null,[1,2,3][i]),p(-30,4),s([.8,.72,.64][i]),E);else if(a==="templo"){m=!0,W=3.2;let C=e.createDelay(.1),I=e.createConvolver();C.delayTime.value=.022,I.buffer=vr(e,3),u(j,C,b("highpass",220),b("lowpass",
5200),I,s([.45,.85,1.5][i]),E)}else if(a==="eco"){m=!0,W=4;let C=e.createDelay(1),I=s([.3,.42,.55][i]),Se=b("lowpass",3200),ue=b("highpass",240);C.delayTime.value=.33,u(j,Se,ue,C,s([.34,.5,.68][i]),E),C.connect(I),I.connect(
Se)}else if(a==="telefono")u(j,b("highpass",430),b("highpass",430),b("lowpass",3e3),b("lowpass",3e3),b("peaking",1700,1,5),p(-26,6),s([1.4,2.2,3.4][i]),T([1.2,2,3.2][i]),s([.66,.39,.26][i]),E);else if(a==="antigua"){let C=e.
createDelay(.05),I=e.createOscillator(),Se=s(5e-4),ue=e.createBufferSource(),ne=s([.1,.17,.28][i]),O=b("highpass",520);C.delayTime.value=.008,I.frequency.value=.9,I.connect(Se),Se.connect(C.delayTime),I.start(),ue.buffer=
gr(e),ue.loop=!0,ue.start(),u(j,p(-28,5),s([1.8,2.8,4.4][i]),T([1.6,2.6,4][i]),C,O,b("highpass",520),b("lowpass",2500),b("lowpass",2500),b("peaking",1150,1.1,4),s([.56,.4,.31][i]),E),ue.connect(ne),ne.connect(O),c.push(I,
ue)}else a==="profunda"&&(w.parameters.get("r").value=[.87,.8,.73][i],u(j,w,b("lowshelf",170,null,3),b("peaking",2600,.8,3),s(.8),E),W=.08);return{e:j,s:E,seco:m,cola:W,quitar:()=>{c.forEach(C=>{try{C.stop()}catch{}});try{
E.disconnect(),a==="profunda"&&w.disconnect()}catch{}}}}function Vo({anota:e,$:a,O:i,recordar:w,motor:s,pintar:j,yo:E,movil:c,mesa:b}){let u=null,p,T,m,W,C,I=!1,Se=0,ue=!1,ne={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},O={id:"natural",rama:null,grave:null},K=()=>I?O:ne,x=Oo({$:a,O:i,recordar:w,motor:s,movil:c,pintar:j,agachar:te=>b().agachar(te),frenar:()=>b().frenar(),calla:()=>b().hacerSitio(),anota:e}),R=(te,xe)=>a("p-vo\
z").querySelectorAll(te).forEach(xe),y=te=>{let xe=(i.fuerza||{})[te];return xe==null?1:xe},D=(te,xe,Te)=>{let ra=u.currentTime,Ye=te.gain,ie=Ye.value;Ye.cancelScheduledValues(ra),Ye.setValueAtTime(ie,ra),Ye.linearRampToValueAtTime(
xe,ra+Te)};function re(te){u=te.ctx,p=te.G,T=p(1),ne.seco=p(1),ne.sale=p(1),m=p(1),W=p(1),C=p(1),O.seco=p(1),O.sale=p(0),T.connect(ne.seco),ne.seco.connect(ne.sale),ne.sale.connect(W),W.connect(C),O.seco.connect(O.sale),
O.sale.connect(C),m.connect(te.maestro);let xe=x.conectar(te,m);return u.audioWorklet?No(u).then(Te=>{ne.grave=Te,ne.id==="profunda"&&ae(ne)}).catch(Ae):Ae(),ne.id!=="natural"&&ae(ne),{entra:T,sale:ne.sale,oreja:C,sonidos:xe}}
let Ae=()=>{ue=!0,R("[data-voz=profunda]",te=>{te.hidden=!0}),K().id==="profunda"&&Z("natural")};function ae(te){if(!u)return;let xe=te.rama;if(te.rama=null,xe)try{D(xe.e,0,.03),xe.seco||D(xe.s,0,.03),setTimeout(()=>{(!te.
rama||te.rama.id!=="profunda"||xe.id!=="profunda")&&xe.quitar();try{T.disconnect(xe.e)}catch{}},xe.cola*1e3+60)}catch{}if(te.id!=="natural"&&(te.id!=="profunda"||te.grave)){if(xe&&xe.id==="profunda"&&te.id==="profunda"){
te.rama=xe,te.grave.parameters.get("r").value=[.87,.8,.73][y(te.id)],D(xe.e,1,.03),D(xe.s,1,.03);return}te.rama=wr(u,te.id,y(te.id),te.grave),te.rama.id=te.id,te.rama.e.gain.value=0,T.connect(te.rama.e),te.rama.s.connect(
te.sale),D(te.rama.e,1,.03)}D(te.seco,!te.rama||te.rama.seco?1:0,.03)}function Z(te){let xe=K();te===xe.id||te==="profunda"&&ue||(xe.id=te,I||(i.voz=te,w()),ae(xe),Pe(),j())}function qe(te){if(te!==I){if(s(),clearTimeout(
Se),x.probar(te),I=te,te)O.id=ne.id,T.connect(O.seco),!O.grave&&!ue&&No(u).then(xe=>{O.grave=xe,I&&O.id==="profunda"&&ae(O)}).catch(()=>{}),ae(O),D(m,0,.01);else{O.id="natural",ae(O);try{T.disconnect(O.seco)}catch{}Se=setTimeout(
()=>D(m,1,.03),260)}D(O.sale,te?1:0,.04),D(W,te?0:1,.04),Pe(),j()}}let $e=()=>{let te=O.id;qe(!1),Z(te)};function Re(te,xe){let Te=0,ra=0,Ye="",ie=!1,Ue=0,Ge=0;te.addEventListener("pointerdown",L=>{L.button||(s(),Ye=K().
id,ie=!1,ra=performance.now(),Ue=L.clientX,Ge=L.clientY,clearTimeout(Te),Te=setTimeout(()=>{ie=!0,Z(xe)},L.pointerType==="mouse"?0:80))});let Qe=L=>{if(!ra)return;clearTimeout(Te);let we=performance.now()-ra>450;ra=0,L.type===
"pointercancel"?ie&&Z(Ye):Z(we?Ye:Ye===xe?"natural":xe)};te.addEventListener("pointermove",L=>{ra&&performance.now()-ra<350&&Math.hypot(L.clientX-Ue,L.clientY-Ge)>14&&Qe({type:"pointercancel"})}),te.addEventListener("poi\
nterup",Qe),te.addEventListener("pointercancel",Qe),te.addEventListener("contextmenu",L=>L.preventDefault()),te.addEventListener("click",L=>{L.detail===0&&(s(),Z(K().id===xe?"natural":xe))})}let aa="";function _e(te){if(te){
if(aa)return;aa=K().id==="eco"?"natural":K().id,s(),Z("eco")}else aa&&(Z(aa),aa="")}function Pe(){let te=E(),xe=K();R("[data-voz]",L=>L.setAttribute("aria-pressed",String(L.dataset.voz===xe.id))),a("fuerza").hidden=xe.id===
"natural",R("[data-fuerza]",L=>L.setAttribute("aria-pressed",String(Number(L.dataset.fuerza)===y(xe.id))));let Te=a("e-prueba"),ra=a("e-sacar"),Ye=I?te.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis a\
udífonos»":te.graba?"Solo lo oyes tú; no se graba":"Solo lo oyes tú; los oyentes, no",ie=te.graba?"Ponerlo":"Sacar al aire",Ue=ie+": "+Be(O.id);Te.hidden=!te.aire,Te.firstChild.checked=I,Te.dataset.si=String(I),a("p-\
efectos").dataset.prueba=a("p-voz").dataset.prueba=String(I),Te.querySelector("small").textContent!==Ye&&(Te.querySelector("small").textContent=Ye),ra.hidden=!I||O.id===ne.id,ra.setAttribute("aria-label",Ue),ra.textContent!==
ie&&(ra.textContent=ie);let Ge="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(te.aire||te.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Qe=a("e-dice");Qe.textContent!==Ge&&(Qe.
textContent=Ge),a("e-probar").hidden=te.aire||!te.abierto}R("[data-voz]",te=>{te.dataset.voz==="natural"?te.onclick=()=>Z("natural"):Re(te,te.dataset.voz)}),R("[data-fuerza]",te=>{te.onclick=()=>{i.fuerza=Object.assign({},
i.fuerza,{[K().id]:Number(te.dataset.fuerza)}),w(),ae(K()),Pe()}}),a("e-prueba").firstChild.onchange=te=>qe(te.target.checked),a("e-sacar").onclick=$e;function Be(te){return(Io.find(xe=>xe[0]===te)||[])[1]}return Pe(),{conectar:re,
son:x,dejarPrueba:()=>{I&&qe(!1)},tecla:_e,pintar:Pe,voz:Z,activa:()=>ne.id,nombre:()=>Be(ne.id),quitar:()=>{qe(!1),Z("natural")},acabo:()=>{qe(!1),x.pararTodo(.3),ne.id!=="locutor"&&Z("natural")},_:()=>({activa:K().id,enAire:ne.
id,prueba:I,nivel:y(K().id),son:x._(),grave:!!ne.grave,aire:m?m.gain.value:1})}}var Er=[1875,2344,2812],Nn=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Sr=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Uo=e=>new Promise(a=>setTimeout(a,e)),Ho=e=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${e.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${e.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Tr(e){e=e.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let a=/^(.+?)\s*\((.+)\)$/.exec(e),i=a?a[1]:e,w=a?a[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(a?a[2]:"")?"Pantalla "+i:(Nn.test(i)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(i)?"Parlantes":i)+(w?" · "+w:"")}function Fo({$:e,O:a,recordar:i,motor:w,suave:s,hoja:j,cerrarHoja:E,avisar:c,pintar:b,abrirMic:u,yo:p}){let T=null,m=null,W=null,C=null,I=!1,Se=!1,ue=!1,ne="",O="",K="",x=0,R=[],y=()=>a.
volOido==null?100:a.volOido,D=(v,fe)=>{v.textContent!==fe&&(v.textContent=fe)};function re(v){T=v.ctx,m=v.G(1),W=v.G(0),C=v.G(y()/100);let fe=v.limitador();return v.voz.connect(W),W.connect(m),m.connect(fe),fe.connect(C),
C.connect(T.destination),$e(),m}function Ae(v){v=v.filter(he=>he.kind==="audiooutput"&&he.label);let fe=v.find(he=>he.deviceId==="default");R=v.filter(he=>he.deviceId&&!/^(default|communications)$/.test(he.deviceId)).map(
he=>({id:he.deviceId,t:he.label,n:Tr(he.label),base:!!fe&&fe.label.endsWith(he.label)})),$e()}let ae=()=>R.find(v=>v.id===a.salida)||R.find(v=>v.base)||{id:"",t:"",n:""},Z=()=>R.length>1&&!!(T&&T.setSinkId),qe=()=>[a.salida||
""].concat(p().mics.map(v=>v.id),R.map(v=>v.id)).join("|");async function $e(){if(!T||!T.setSinkId)return;let v=R.some(fe=>fe.id===a.salida)?a.salida:"";if(T.sinkId!==v){try{await T.setSinkId(v)}catch{if(v)try{await T.setSinkId(
"")}catch{}}T.state!=="running"&&T.resume().catch(()=>{})}}let Re=v=>{v.setSinkId&&R.some(fe=>fe.id===a.salida)&&v.setSinkId(a.salida).catch(()=>{})};function aa(v,fe){let he=(la,na)=>{let ua=document.createElement("opti\
on");ua.value=la,ua.textContent=na,v.appendChild(ua)},je=R.find(la=>la.base);he("",je?je.n+" (la de este equipo)":"La de este equipo"),R.forEach(la=>{la!==je&&he(la.id,la.n)}),v.value=R.some(la=>la.id===a.salida&&la!==je)?
a.salida:"",v.onchange=async()=>{a.salida=v.value,i(),ne="",I&&s(W,0,.005),await $e(),fe()}}let _e=()=>{let v=p().flujo;return!!v&&v.getAudioTracks()[0].getSettings().echoCancellation===!0},Pe=()=>Se||I||!!a.oirme&&!ue,Be=()=>{
p().flujo&&a.modo!=="mesa"&&!_e()&&!Pe()&&u(!0)};async function te(v){if(Se||p().ocupado)return;if(I){a.oirme=!1,i(),Te();return}a.oirme=!0,i(),Se=!0,ue=!1,w(),b();let fe="";try{if((!p().flujo||_e())&&!await u(!!p().flujo))
return;fe=p().fase==="lista"?await ra():ne===qe()||Nn.test(ae().t)?"bien":"aire"}finally{Se=!1,b()}fe==="bien"?xe():fe==="bocina"?(ue=!0,Be(),v?c("Eso suena por la bocina. Conecta tus audífonos para oírte."):Ye("bocina")):
fe==="aire"?Ye("aire"):v||c("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function xe(){p().flujo&&(I=!0,ue=!1,ne=qe(),De=L=de=be=0,Qe.length=0,s(W,1,.04),b(),setTimeout(
b,1600))}function Te(){I=!1,W&&s(W,0,.008),b(),p().fase==="lista"&&Be()}async function ra(){for(let ce=0;ce<12&&!p().senal;ce++)await Uo(100);if(!p().senal)return"sordo";let v=p().crudo,fe=new Float32Array(v.frequencyBinCount),
he=T.sampleRate/v.fftSize,je=Er.map(ce=>Math.round(ce/he)),la=T.currentTime+.14,na=[];v.smoothingTimeConstant=0,je.forEach((ce,h)=>{let q=T.createOscillator(),N=T.createGain(),J=la+h*.17;q.frequency.value=ce*he,N.gain.setValueAtTime(
0,J),N.gain.linearRampToValueAtTime(.13,J+.012),N.gain.setValueAtTime(.13,J+.09),N.gain.exponentialRampToValueAtTime(4e-4,J+.27),q.connect(N),N.connect(T.destination),q.start(J),q.stop(J+.3)});for(let ce=performance.now()+
1250;performance.now()<ce;await Uo(15))v.getFloatFrequencyData(fe),na.push({t:T.currentTime,nota:je.map(h=>Math.max(fe[h-1],fe[h],fe[h+1])),lado:je.map(h=>Math.max(fe[h-5],fe[h+5]))});if(na.length<20)return"sordo";let ua=ce=>ce.
sort((h,q)=>h-q)[ce.length>>1],o=a.fuga&&a.fuga.con===qe()?Math.min(-40,a.fuga.db+8):-66,V=0;x=-99;for(let ce=0;ce<.6;ce+=.015){let h=je.map((q,N)=>{let J=la+N*.17+ce,Y=na.filter(t=>t.t>=J+.02&&t.t<=J+.1),Ce=na.filter(t=>t.
t>=J-.075&&t.t<=J-.01);if(!Y.length||!Ce.length)return 0;let g=ua(Y.map(t=>t.nota[N]));return g>o&&g-ua(Y.map(t=>t.lado[N]))>8&&g-ua(Ce.map(t=>t.nota[N]))>8?g:0}).filter(Boolean);h.length>V&&(V=h.length,x=Math.min(...h),
K=V+" de 3, "+Math.round(x)+" dB, "+Math.round(ce*1e3)+" ms")}return V||(K="ninguno"),V>1?"bocina":"bien"}function Ye(v){let fe=()=>{E(),a.oirme=!1,i()},he=()=>{E(),I&&(I=!1,s(W,0,.008)),te()},je=()=>{E(),ue=!1,_e()?u(!0).
then(xe):xe()},[la,na,ua]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra ve\
z.</p>",[["Ahora no",fe],["Sí, son audífonos",()=>{a.fuga={con:qe(),db:Math.round(x)},i(),je()}],["Probar otra vez",he,"fuerte"]]],aire:["¿Tienes puestos los audífonos?",p().fase==="graba"?"<p>Estás grabando. Si tu v\
oz sale por una bocina, la grabación queda con eco.</p>":"<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{fe(),Be()}],["Sí, oírme",je,"fuerte"]]],nada:["Si no te \
oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(p().fase==="lista"?"<li>Toca «Probar»: suenan\
 tres toques suaves.</li>":"")+"</ul>",p().fase==="lista"?[["Cerrar",E],["Probar",he,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[v];j(la,na+(Z()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-n\
ota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),ua),e("salida")&&aa(e("salida"),()=>{(v!=="aire"||Nn.test(ae().t))&&he()})}function ie(){O||(O=qe()),I&&s(W,0,.005)}function Ue(){let v=O!==
qe();if(O="",$e(),!v){I&&s(W,1,.05);return}let fe=I;I=!1,ne="",ue=!1,b(),p().fase==="lista"?a.oirme&&p().flujo&&setTimeout(()=>{!I&&a.oirme&&te(!0)},700):fe&&(c("Cambiaron tus audífonos. Cuando los tengas puestos, toca «\
Oírme»."),ue=!0,Be())}let Ge=new Float32Array(512),Qe=[],L=0,we=0,De=0,Je=0,F=0,be=0,de=0;function le(v){if(!I){Qe.length=0;return}let fe=p().crudo;fe.smoothingTimeConstant=0,fe.getFloatFrequencyData(Ge);let he=8,je=1e-12,
la=0;for(let o=8;o<420;o++)je+=Math.pow(10,Ge[o]/10),Ge[o]>Ge[he]&&(he=o);let na=10*Math.log10(je);if(De){if(v-De>150&&(F=Math.min(F,na)),v-De<560)return;if(De=0,Qe.length=0,L=-30,F>Je-10){be=v+Math.min(9e4,4e3*Math.pow(
3,de++)),s(W,1,.05);return}I=!1,ue=!0,ne="",b(),c("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),Be();return}Qe.push(na),Qe.length>12&&Qe.shift(),Je=Qe.reduce((o,V)=>o+V,0)/Qe.length;for(let o=he-
2;o<=he+2;o++)la+=Math.pow(10,Ge[o]/10);L=Ge[he]>-34&&la>.8*je&&Math.abs(he-we)<2?L+1:Math.min(L,0),we=he;let ua=v>be&&Qe.length===12&&Je>-42&&Math.max(...Qe)-Math.min(...Qe)<8;(L>=4||ua)&&(ua||(Je=na),De=v,F=0,s(W,0,.004))}
let He=()=>Sr.test(ae().t)||!!T&&(T.baseLatency||0)+(T.outputLatency||0)>.15;function r(){let v=e("oirme"),fe=p();v.setAttribute("aria-checked",String(I)),v.dataset.prueba=String(Se),D(v.querySelector("b"),Se?"Un momento\
…":I?"Te estás oyendo":"Oírme en mis audífonos"),D(v.querySelector("small"),Se?fe.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":I?fe.mudo?fe.fase==="graba"?"Solo tú: tu voz no se graba":"Sol\
o tú: los oyentes no te escuchan":He()?"Sin cable te llega un poco tarde":fe.fase==="graba"?"Igual que queda grabado":"Igual que sale al aire":"Tu voz con la música, al momento"),e("oidos-mas").hidden=!I&&y()===100,e("\
oido-no").hidden=!I}e("oirme").onclick=()=>te(),e("oido-no").onclick=()=>Ye("nada"),e("voido").value=y(),e("voido").oninput=v=>{a.volOido=Number(v.target.value),i(),C&&s(C,a.volOido/100,.03)};let _=null,U=null;return{conectar:re,
leer:Ae,por:Re,oye:()=>I,sinEco:Pe,alternar:te,antes:ie,cambio:Ue,vigilar:le,pintar:r,revisar:$e,abierto:()=>{a.oirme&&!I&&p().fase==="lista"&&te(!0)},cerrado:()=>{I=!1,W&&s(W,0,.008)},_:()=>{m&&!_&&(_=T.createAnalyser(),
_.fftSize=2048,C.connect(_),U=new Float32Array(2048));let v=0;if(_){_.getFloatTimeDomainData(U);for(let fe of U)v=Math.max(v,Math.abs(fe))}return{si:I,probando:Se,bocina:ue,eco:_e(),oye:v,medida:K,sale:ae().n,salidas:R.map(
fe=>fe.n)}}}}function Ar(){let a=new DataView(new ArrayBuffer(160044)),i=(w,s)=>{for(let j=0;j<s.length;j++)a.setUint8(w+j,s.charCodeAt(j))};i(0,"RIFF"),a.setUint32(4,36+8e4*2,!0),i(8,"WAVEfmt "),a.setUint32(16,16,!0),a.setUint16(20,
1,!0),a.setUint16(22,1,!0),a.setUint32(24,8e3,!0),a.setUint32(28,16e3,!0),a.setUint16(32,2,!0),a.setUint16(34,16,!0),i(36,"data"),a.setUint32(40,8e4*2,!0);for(let w=0;w<8e4;w++)a.setInt16(44+w*2,Math.round(Math.random()*
2-1),!0);return new Blob([a.buffer],{type:"audio/wav"})}function $o(e){let a=null,i=!1,w=null,s=0,j=0,E=0,c=null,b="",u=!1;function p(){a||(a=new Audio(URL.createObjectURL(Ar())),a.loop=!0,a.addEventListener("pause",()=>{
i&&setTimeout(()=>{i&&a.paused&&a.play().catch(()=>{})},250)})),i=!0,a.play().catch(()=>{}),m()}function T(){i=!1,a&&a.pause(),C(),c=null,u=!1,b="";let K=navigator.mediaSession;if(K)try{K.metadata=null,K.playbackState="n\
one",["play","pause","nexttrack"].forEach(x=>K.setActionHandler(x,null))}catch{}}function m(){let K=navigator.mediaSession;if(!K||!i)return;let x=e.yo(),R=x.cancion?"Suena «"+x.cancion.t+"»":x.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(R!==b){b=R;try{K.metadata=new MediaMetadata({title:"Estás al aire",artist:R,album:"Avivando el Fuego Radio",artwork:[{src:x.cancion&&x.cancion.art||e.foto}]}),K.playbackState="playing",K.
setActionHandler("play",()=>e.mesa().alternar()),K.setActionHandler("pause",()=>{e.mesa().alternar(),a.play().catch(()=>{})}),K.setActionHandler("nexttrack",()=>e.mesa().otra())}catch{}}}function W(){try{let K=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),x=new Worker(K);x.onmessage=Se,w=()=>{x.terminate(),URL.revokeObjectURL(K)}}catch{let x=setInterval(Se,200);w=()=>clearInterval(x)}}let C=()=>{
w&&(w(),w=null)};function I(){c={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},s=0,E=Date.now(),u=!1,w||W()}function Se(){let K=Date.now(),x=e.yo();if(!c||!x.aire){C();return}e.mirar(),m();let R=Math.min(
K-E,2e3);if(E=K,!c.cedida){if(x.suena||x.voz){s=0,c.fondoEn&&!x.voz&&e.son().fondo()&&K-c.fondoEn>(window.AF_RATO||18e4)&&(c.cedida=!0,e.ceder(),e.son().pararFondo(.1));return}c.nada+=R,s=s||K,K-s>(e.movil?100:1500)&&K>j&&
ue(K)}}function ue(K){j=K+4e3,e.sinPrueba();let x=c.canciones.length<40&&e.mesa().seguirla();if(x){c.canciones[c.canciones.length-1]!==x.t&&c.canciones.push(x.t),j=K+1500;return}let R=c;e.son().acompana().then(y=>{c!==R||
!y||(c.fondo=y.n,c.fondoEn=c.fondoEn||Date.now())},()=>{c===R&&!c.cedida&&e.yo().aire&&(c.cedida=!0,e.ceder())})}function ne(){C();let K=c;if(c=null,!K)return null;if(K.cedida){let x=()=>{u=!!e.son().fondo(),e.retomar()};
e.son().acompana().then(x,x)}else u=!!K.fondo&&!!e.son().fondo();return K}function O(){u&&(u=!1,e.son().pararFondo(5))}return{sostener:p,soltar:T,rotular:m,sale:I,vuelve:ne,habla:O,_:()=>({puesto:i,suena:!!a&&!a.paused,r:c,
sueltaFondo:u,dicho:b})}}var Go={guion:"Guion",mensajes:"Mensajes de los oyentes",reportes:"Reportes"},In=["guion","mensajes","reportes"],Bn=(e,a)=>`<section class="cb-marco" id="cb-p-${e}" data-marco="${e}" aria-label="${Go[e]}" aria-hidden="tr\
ue"><div class="cb-marco-dice"><p>${a}</p><button type="button" class="cb-suave" data-otra-vez="${e}" hidden>Intentar otra vez</button></div></section>`,Qo=()=>Bn("guion","Abriendo tu guion…"),Wo=()=>Bn("mensajes","Abr\
iendo los mensajes…"),Jo=()=>Bn("reportes","Abriendo tus reportes…");function Zo(e){let{$:a}=e,i={guion:null,mensajes:null,reportes:null},w=!1,s=!1,j=0,E=0,c=0,b="",u=0,p={guion:"tu guion",mensajes:"los mensajes",reportes:"\
tus reportes"};function T(R){let y=i[R];if(y&&!y.fallo)return;let D=a("p-"+R),re=D.querySelector(".cb-marco-dice");y&&y.f.remove();let Ae=document.createElement("iframe"),ae=i[R]={f:Ae,hola:!1,fallo:!1,t:0};Ae.title=Go[R],
Ae.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",Ae.src=e.web+"/cabina/"+R+"?incrustado=cabina",re.hidden=!1,re.firstChild.textContent="Abriendo "+p[R]+"…",re.lastChild.hidden=!0;let Z=()=>{ae.hola||
i[R]!==ae||(ae.fallo=!0,re.hidden=!1,re.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo abrir "+p[R]+".",re.lastChild.hidden=!1)};ae.t=setTimeout(()=>{ae.cargo||Z()},15e3),Ae.onload=
()=>{fetch(Ae.src,{mode:"no-cors",credentials:"omit"}).then(()=>{ae.cargo=!0,ae.fallo=!1,re.hidden=!0,R==="mensajes"&&setTimeout(()=>{i[R]===ae&&!ae.hola&&(ae.sinHola=!0,ue())},2500)},()=>{clearTimeout(ae.t),Z()})},D.append(
Ae)}function m(R,y){T(R);let D=i[R];D.hola=D.cargo=!1,D.f.src=e.web+"/cabina/"+R+y+"?incrustado=cabina"}let W=(R,y)=>{let D=i[R];if(D&&(D.hola||y.tipo==="guarda"))try{D.f.contentWindow.postMessage(Object.assign({af:"cabi\
na"},y),e.web)}catch{}};window.addEventListener("message",R=>{if(R.origin!==e.web||!R.data)return;let y=R.data.af,D=i[y];if(!D||R.source!==D.f.contentWindow)return;let re=R.data;if(re.tipo==="hola")D.hola=!0,D.fallo=!1,clearTimeout(
D.t),a("p-"+y).querySelector(".cb-marco-dice").hidden=!0,W(y,{tipo:"hola"}),W(y,ne()),W(y,{tipo:"visible",si:e.seVe(y)}),y==="mensajes"&&ue();else if(y==="mensajes"&&re.tipo==="guardado"){let Ae=C.get(re.id);if(!Ae)return;
C.delete(re.id),clearTimeout(Ae.t),re.ok?Ae.si(re.datos):Ae.no({motivo:re.motivo||"no"})}else y==="reportes"&&re.tipo==="pide"?e.trae(String(re.que||""),re.datos||{}).then(Ae=>W(y,{tipo:"trae",id:re.id,ok:!0,datos:Ae}),Ae=>W(
y,{tipo:"trae",id:re.id,ok:!1,motivo:Ae&&Ae.cerrada?"cerrada":Ae&&Ae.motivo||(navigator.onLine===!1?"red":"no")})):y==="guion"&&re.tipo==="voz"?(w=!!re.quiero,w&&W(y,{tipo:"voz",hablando:s})):y==="guion"&&re.tipo==="pant\
alla"?e.pantalla(!!re.completa):y==="mensajes"&&re.tipo==="sin-leer"?e.sinLeer(Math.max(0,Math.min(999,Number(re.cuantos)||0))):y==="mensajes"&&re.tipo==="ir"&&re.parte==="guion"&&(T("guion"),e.ver("guion"))}),In.forEach(
R=>{a("p-"+R).querySelector("[data-otra-vez]").onclick=()=>T(R)});let C=new Map,I=0;function Se(R,y,D){return T("mensajes"),new Promise((re,Ae)=>{let ae=++I,Z={si:re,no:Ae,que:R,datos:y,ida:!1};C.set(ae,Z),ue(),Z.t=setTimeout(
()=>{C.delete(ae);let qe=i.mensajes;Ae({motivo:qe&&qe.cargo&&!qe.hola?"sesion":"red"})},D||25e3)})}function ue(){let R=i.mensajes;R&&(R.hola||R.sinHola)&&C.forEach((y,D)=>{y.ida||(y.ida=!0,W("mensajes",{tipo:"guarda",id:D,
que:y.que,datos:y.datos}))})}let ne=()=>Object.assign({tipo:"estado"},e.yo());function O(){if(!i.guion&&!i.mensajes&&!i.reportes)return;let R=e.yo(),y=[R.alAire,R.desde,R.microfono,R.cancion].join("|"),D=Date.now();if(y===
b&&!(R.cancion&&D-u>5e3))return;b=y,u=D;let re=ne();In.forEach(Ae=>W(Ae,re))}function K(R){if(!w)return;let y=Date.now();R?(j=j||y,E=y):s||(j=0);let D=s;!s&&j&&y-j>=150?s=!0:s&&y-E>=700&&(s=!1,j=0),(s!==D||s&&y-c>1e3)&&(c=
y,W("guion",{tipo:"voz",hablando:s}))}function x(R){for(let y of In){let D=R.includes(y),re=a("p-"+y);D&&T(y),re.dataset.si!==String(D)&&(re.dataset.si=String(D),re.setAttribute("aria-hidden",String(!D)),W(y,{tipo:"visib\
le",si:D}))}}return{abrir:T,irA:m,mostrar:x,estado:O,voz:K,correo:Se,sesion:()=>{let R=i.mensajes;return!!(R&&R.hola)},_:()=>({guion:!!i.guion,mensajes:!!i.mensajes,reportes:!!(i.reportes&&i.reportes.hola),cartas:C.size,
holaG:!!(i.guion&&i.guion.hola),holaM:!!(i.mensajes&&i.mensajes.hola),habla:s,quiereVoz:w})}}function Yo(){let e=[],a=!1,i=0,w=()=>{if(!a)try{history.pushState({af:1},""),a=!0}catch{}};return{abrir(s){e.push(s),w()},cerrar(s){let j=e.lastIndexOf(s);j<0||(e.splice(j,1),setTimeout(()=>{if(e.length||!a)return;a=!1;
let E=!1;try{E=history.state&&history.state.af}catch{}E&&(i++,setTimeout(()=>{i=0},700),history.back())},0))},atras(){if(i)return i--,!0;if(!e.length)return a=!1,!1;a=!1;let s=e.pop();return s()===!1&&e.push(s),e.length&&
w(),!0},hay:()=>e.length}}var un={m4a:{codec:"mp4a.40.2",mime:"audio/mp4",cuadro:1024,kbps:192},ogg:{codec:"opus",mime:"audio/ogg",cuadro:960,kbps:160}},tt=(e,a)=>e==="ogg"?.02:un[e].cuadro/a;async function Un(e){if(!window.AudioEncoder||!window.
AudioWorkletNode)return null;for(let a of["m4a","ogg"])try{if((await AudioEncoder.isConfigSupported(ei(a,e))).supported)return a}catch{}return null}var ei=(e,a)=>({codec:un[e].codec,sampleRate:a,numberOfChannels:2,bitrate:un[e].
kbps*1e3});function Hn(e,a,i,w){let s=0,j=new AudioEncoder({error:w,output:(E,c)=>{let b=c&&c.decoderConfig&&c.decoderConfig.description,u=new Uint8Array(E.byteLength);E.copyTo(u),i(u,b?new Uint8Array(b.buffer?b.buffer.slice(
b.byteOffset,b.byteOffset+b.byteLength):b.slice(0)):null)}});return j.configure(ei(e,a)),{poner(E){let c=E.length/2,b=new AudioData({format:"f32-planar",sampleRate:a,numberOfChannels:2,numberOfFrames:c,timestamp:Math.round(
s/a*1e6),data:E});s+=c,j.encode(b),b.close()},cola:()=>j.encodeQueueSize,turno:()=>new Promise(E=>{j.addEventListener("dequeue",E,{once:!0}),setTimeout(E,400)}),acabar:()=>j.flush().then(()=>{try{j.close()}catch{}}),cerrar:()=>{
try{j.close()}catch{}}}}function Xo(e){let a=Math.tan(Math.PI*1681.974450955533/e),i=.7071752369554196,w=Math.pow(10,3.999843853973347/20),s=Math.pow(w,.4996667741545416),j=1+a/i+a*a,E=[(w+s*a/i+a*a)/j,2*(a*a-w)/j,(w-s*a/
i+a*a)/j,2*(a*a-1)/j,(1-a/i+a*a)/j];a=Math.tan(Math.PI*38.13547087602444/e);let c=.5003270373238773,b=1+a/c+a*a,u=[1,-2,1,2*(a*a-1)/b,(1-a/c+a*a)/b],p=new Float64Array(4);return T=>{let m=E[0]*T+p[0];return p[0]=E[1]*T-E[3]*
m+p[1],p[1]=E[2]*T-E[4]*m,T=m,m=u[0]*T+p[2],p[2]=u[1]*T-u[3]*m+p[3],p[3]=u[2]*T-u[4]*m,m}}function Fn(e,a){let i=Xo(a),w=Xo(a),s=tt(e,a)*a,j=0,E=0,c=0,b=s,u=0,p={pico:[],fuerza:[],ahora:0,poner(T){let m=T.length/2;for(let W=0;W<
m;W++){let C=T[W],I=T[m+W],Se=Math.max(C<0?-C:C,I<0?-I:I);Se>j&&(j=Se);let ue=i(C),ne=w(I);E+=ue*ue+ne*ne,c++,u++,u>=b&&(p.pico.push(Mr(j)),p.fuerza.push(E/c),p.ahora=j,j=E=c=0,b+=s)}}};return p}var Mr=e=>e<1e-4?0:Math.min(
255,Math.max(1,Math.round(255+60*Math.log10(e)))),$n=e=>e?(e-255)/3:-90;function Gn(e,a,i=0,w=e.length){let s=Math.max(1,Math.round(.4/a)),j=Math.max(1,Math.round(.1/a)),E=[],c=m=>-.691+10*Math.log10(m||1e-12);if(w-i<s){
let m=0;for(let W=i;W<w;W++)m+=e[W];return c(m/Math.max(1,w-i))}for(let m=i;m+s<=w;m+=j){let W=0;for(let C=0;C<s;C++)W+=e[m+C];E.push(W/s)}let b=m=>m.reduce((W,C)=>W+C,0)/m.length,u=E.filter(m=>c(m)>-70);if(!u.length)return-90;
let p=c(b(u))-10,T=u.filter(m=>c(m)>p);return c(b(T.length?T:u))}function ai(e,a){let i=0;for(let c of e)c>i&&(i=c);if($n(i)<-50)return[0,e.length];let w=Math.max(117,i-114),s=c=>e[c]>w&&(e[c+1]>w||e[c-1]>w),j=0,E=e.length-
1;for(;j<E&&!s(j);)j++;for(;E>j&&!s(E);)E--;return[Math.max(0,j-Math.round(.12/a)),Math.min(e.length,E+1+Math.round(.35/a))]}function Cr(e,a){let i=Math.round(e*.005),w=1-Math.exp(-1/(e*.12)),s=new Float32Array(i),j=new Float32Array(
i),E=new Float32Array(i).fill(1),c=new Float32Array(i).fill(1),b=0,u=i,p=1,T=1,m=-1,W=0;return(C,I,Se,ue,ne,O)=>{for(let K=0;K<Se;K++){let x=Math.max(Math.abs(C[K]),Math.abs(I[K])),R=x>a?a/x:1;if(c[b]=R,R<=T)T=R,m=W+i;else if(W>=
m){T=1;for(let D=0;D<i;D++)c[D]<T&&(T=c[D]);m=T<1?W+1:W+i}p=T<p?T:p+(T-p)*w,u+=p-E[b],E[b]=p;let y=u/i;ue[O+K]=s[b]*y,ne[O+K]=j[b]*y,s[b]=C[K],j[b]=I[K],b=(b+1)%i,W++}}}async function ti({f:e,hz:a,desc:i,tramos:w,gana:s,
cuadros:j,alir:E,sigue:c}){e==="ogg"&&(a=48e3);let b=Math.round(tt(e,a)*a),u=tt(e,a)*1e6,p=Math.round(a*.005),T=Math.round(a*.008),m=Cr(a,.89),W={datos:[],tam:[],desc:i},C=[],I=0,Se=0,ue=[],ne=null,O=0,K=p,x=0,R=0,y=0;for(let[
Z,qe]of w){let $e=Math.min(Z,2);C.push({d:(I+$e)*b,h:(I+$e+qe-Z)*b}),I+=$e+qe-Z,Se+=(qe-Z)*b}let D=Z=>{ne=ne||Z},re=Hn(e,a,(Z,qe)=>{W.tam.push(Z.length),ue.push(Z),qe&&(W.desc=qe),e==="m4a"&&ue.length>1500&&(W.datos.push(
new Blob(ue)),ue=[])},D),Ae=(Z,qe,$e)=>{let Re=new Float32Array($e),aa=new Float32Array($e);m(Z,qe,$e,Re,aa,0);let _e=Math.min(K,$e),Pe=Math.min($e-_e,Se-O);if(K-=_e,Pe<=0)return;let Be=new Float32Array(Pe*2);Be.set(Re.subarray(
_e,_e+Pe)),Be.set(aa.subarray(_e,_e+Pe),Pe),O+=Pe,re.poner(Be)},ae=new AudioDecoder({error:D,output:Z=>{try{let qe=Z.numberOfFrames,$e=Math.round(Z.timestamp*a/1e6),Re=new Float32Array(qe),aa=new Float32Array(qe);for(Z.copyTo(
Re,{planeIndex:0,format:"f32-planar"}),Z.copyTo(aa,{planeIndex:Z.numberOfChannels>1?1:0,format:"f32-planar"});x<C.length&&C[x].h<=$e;)x++;for(let _e=x;_e<C.length&&C[_e].d<$e+qe;_e++){let Pe=C[_e],Be=Math.max(0,Pe.d-$e),
te=Math.min(qe,Pe.h-$e),xe=Pe.h-Pe.d;if(!(te<=Be)){for(let Te=Be;Te<te;Te++){let ra=$e+Te-Pe.d,Ye=ra<T||xe-ra<=T?Math.min(1,(ra+1)/T,(xe-ra)/T)*s:s;Re[Te]*=Ye,aa[Te]*=Ye}Ae(Re.subarray(Be,te),aa.subarray(Be,te),te-Be)}}}catch(qe){
D(qe)}finally{Z.close()}}});ae.configure({codec:un[e].codec,sampleRate:a,numberOfChannels:2,...i?{description:i}:{}});for(let[Z,qe]of w)for await(let $e of j(Z-Math.min(Z,2),qe)){if(ne||c&&!c())break;for(ae.decode(new EncodedAudioChunk(
{type:"key",timestamp:Math.round(y*u),duration:Math.round(u),data:$e})),y++,ae.decodeQueueSize>40&&await new Promise(Re=>{ae.addEventListener("dequeue",Re,{once:!0}),setTimeout(Re,400)});re.cola()>40&&!ne;)await re.turno();
E&&performance.now()-R>120&&(R=performance.now(),E(y/I),await new Promise(Re=>setTimeout(Re)))}if(!ne)try{await ae.flush()}catch(Z){D(Z)}try{ae.close()}catch{}if(ne||c&&!c())throw re.cerrar(),ne||new Error("parado");for(;O<
Se;)Ae(new Float32Array(1024),new Float32Array(1024),1024);if(await re.acabar(),ne)throw ne;return W.datos=W.datos.concat(ue),W}var st=e=>Uint8Array.from(e,a=>a.charCodeAt(0)&255),ni=e=>new TextEncoder().encode(e),rt=(...e)=>Uint8Array.
from(e),Pt=(...e)=>{let a=new Uint8Array(e.length*2),i=new DataView(a.buffer);return e.forEach((w,s)=>i.setUint16(s*2,w)),a},Ma=(...e)=>Vn(e),Vn=e=>{let a=new Uint8Array(e.length*4),i=new DataView(a.buffer);for(let w=0;w<
e.length;w++)i.setUint32(w*4,e[w]);return a},gt=(...e)=>{let a=new Uint8Array(e.reduce((w,s)=>w+s.length,0)),i=0;for(let w of e)a.set(w,i),i+=w.length;return a},Ea=(e,...a)=>{let i=gt(...a);return gt(Ma(i.length+8),st(e),
i)},Ko=[65536,0,0,0,65536,0,0,0,1073741824],cn=48;function Qn({hz:e,desc:a,tam:i,partes:w,d:s={}}){let j=i.length,E=j*1024/e,c=Math.round(E*1e3),b=i.reduce((K,x)=>K+x,0),u=Math.round(b*8/Math.max(E,.1)),p=(K,x)=>gt(rt(K,
128,128,128,x.length),x),T=Ea("esds",Ma(0),p(3,gt(Pt(1),rt(0),p(4,gt(rt(64,21,0,0,0),Ma(Math.round(u*1.3),u),p(5,a))),p(6,rt(2))))),m=Math.ceil(j/cn),W=j%cn,C=[];m-(W?1:0)>0&&C.push(1,cn,1),W&&C.push(m,W,1);let I=(K,x)=>x?
Ea(K,Ea("data",Ma(1,0),ni(x))):rt(),Se=Ea("udta",Ea("meta",Ma(0),Ea("hdlr",Ma(0,0),st("mdirappl"),Ma(0,0),rt(0)),Ea("ilst",I("©nam",s.titulo),I("©ART",s.artista),I("©alb",s.album),I("©day",s.fecha)))),ue=K=>{let x=new Array(
m),R=K;for(let y=0,D=0;y<m;y++){x[y]=R;for(let re=0;re<cn&&D<j;re++)R+=i[D++]}return Ea("moov",Ea("mvhd",Ma(0,0,0,1e3,c,65536),Pt(256,0),Ma(0,0,...Ko,0,0,0,0,0,0,2)),Ea("trak",Ea("tkhd",Ma(7,0,0,1,0,c,0,0),Pt(0,0,256,0),
Ma(...Ko,0,0)),Ea("mdia",Ea("mdhd",Ma(0,0,0,e,j*1024),Pt(21956,0)),Ea("hdlr",Ma(0,0),st("soun"),Ma(0,0,0),st("Sonido\0")),Ea("minf",Ea("smhd",Ma(0,0)),Ea("dinf",Ea("dref",Ma(0,1),Ea("url ",Ma(1)))),Ea("stbl",Ea("stsd",Ma(
0,1),Ea("mp4a",rt(0,0,0,0,0,0),Pt(1),Ma(0,0),Pt(2,16,0,0),Ma(e*65536),T)),Ea("stts",Ma(0,1,j,1024)),Ea("stsc",Ma(0,C.length/3,...C)),Ea("stsz",Ma(0,0,j),Vn(i)),Ea("stco",Ma(0,m),Vn(x)))))),Se)},ne=Ea("ftyp",st("M4A "),Ma(
0),st("M4A mp42isom")),O=ne.length+ue(0).length+8;return new Blob([ne,ue(O),Ma(b+8),st("mdat"),...w],{type:"audio/mp4"})}var jr=(()=>{let e=new Uint32Array(256);for(let a=0;a<256;a++){let i=a<<24;for(let w=0;w<8;w++)i=i&
2147483648?i<<1^79764919:i<<1;e[a]=i>>>0}return e})();function Wn({hz:e,desc:a,cuadros:i,d:w={}}){let s=(Date.now()&2147483647)>>>0,j=[],E=0,c=(I,Se,ue)=>{let ne=[];for(let y of ue){let D=y.length;for(;D>=255;)ne.push(255),
D-=255;ne.push(D)}let O=new Uint8Array(27+ne.length+ue.reduce((y,D)=>y+D.length,0)),K=new DataView(O.buffer);O.set(st("OggS")),O[5]=I,K.setUint32(6,Se>>>0,!0),K.setUint32(10,Math.floor(Se/4294967296),!0),K.setUint32(14,s,
!0),K.setUint32(18,E++,!0),O[26]=ne.length,O.set(ne,27);let x=27+ne.length;for(let y of ue)O.set(y,x),x+=y.length;let R=0;for(let y=0;y<O.length;y++)R=(R<<8^jr[(R>>>24^O[y])&255])>>>0;K.setUint32(22,R,!0),j.push(O)},b=I=>rt(
I&255,I>>8&255,I>>16&255,I>>24&255),u=a&&a.length>=19?a[10]|a[11]<<8:312,p=I=>{let Se=ni(I);return gt(b(Se.length),Se)},T=[["TITLE",w.titulo],["ARTIST",w.artista],["ALBUM",w.album],["DATE",w.fecha]].filter(I=>I[1]).map(I=>p(
I[0]+"="+I[1]));c(2,0,[gt(st("OpusHead"),rt(1,2,u&255,u>>8),b(e),rt(0,0,0))]),c(0,0,[gt(st("OpusTags"),p("Cabina"),b(T.length),...T)]);let m=[],W=0,C=0;return i.forEach((I,Se)=>{let ue=Math.floor(I.length/255)+1;(W+ue>250||
m.length>=50)&&(c(0,C*960,m),m=[],W=0),m.push(I),W+=ue,C++,Se===i.length-1&&c(4,C*960,m)}),new Blob(j,{type:"audio/ogg"})}var kr=3,oi=90,qr=3*3600,Lr=-14,zr=`const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.dat\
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
  </div></div>`;function xr(){let e={piezas:new Map,trozos:new Map},a=null,i=!1,w=()=>a||(a=new Promise((E,c)=>{let b=indexedDB.open("af-grabaciones",1);b.onerror=()=>c(b.error),b.onblocked=()=>c(new Error("ocupada")),b.
onupgradeneeded=()=>{b.result.createObjectStore("piezas",{keyPath:"id"}),b.result.createObjectStore("trozos",{keyPath:["id","k"]})},b.onsuccess=()=>{let u=b.result;u.onclose=()=>{a=null},u.onversionchange=()=>{u.close(),
a=null},E(u)}}).catch(E=>{throw a=null,E})),s=async(E,c,b)=>{let u=await w();return new Promise((p,T)=>{let m=u.transaction(E,c),W=b(m);m.oncomplete=()=>p(W&&W.result),m.onabort=m.onerror=()=>T(m.error||new Error("no se \
guardó"))})},j=E=>IDBKeyRange.bound([E,0],[E,1e9]);return{sinDisco:()=>i,pieza:E=>(i?Promise.resolve(e.piezas.set(E.id,E)):s(["piezas"],"readwrite",c=>c.objectStore("piezas").put(E))).catch(c=>{throw i=!0,e.piezas.set(E.
id,E),c}),trozo:(E,c)=>i?(e.trozos.set(E.id+":"+E.k,E),Promise.resolve()):s(["piezas","trozos"],"readwrite",b=>(b.objectStore("trozos").put(E),b.objectStore("piezas").put(c))),enMemoria(E){e.trozos.set(E.id+":"+E.k,E)},async piezas(){
let E=[];try{E=await s(["piezas"],"readonly",c=>c.objectStore("piezas").getAll())}catch{}return E.filter(c=>!e.piezas.has(c.id)).concat([...e.piezas.values()])},async trozos(E){let c=[];try{c=await s(["trozos"],"readonly",
u=>u.objectStore("trozos").getAll(j(E)))}catch{}let b=[...e.trozos.values()].filter(u=>u.id===E&&!c.some(p=>p.k===u.k));return c.concat(b).sort((u,p)=>u.k-p.k)},async borrar(E){e.piezas.delete(E),[...e.trozos.keys()].forEach(
c=>{c.indexOf(E+":")===0&&e.trozos.delete(c)});try{await s(["piezas","trozos"],"readwrite",c=>(c.objectStore("trozos").delete(j(E)),c.objectStore("piezas").delete(E)))}catch{}}}}var Jt=e=>{e=Math.max(0,Math.round(e));let a=Math.
floor(e/3600),i=Math.floor(e/60)%60;return(a?a+":"+String(i).padStart(2,"0"):i)+":"+String(e%60).padStart(2,"0")},Zt=e=>e.reduce((a,[i,w])=>a+w-i,0);function Jn(e,a,i){let w=[],s=0;for(let[j,E]of e){let c=Math.max(a-s,0),
b=Math.min(i-s,E-j);b>c&&w.push([j+c,j+b]),s+=E-j}return w}var ii=e=>e.reduce((a,[i,w])=>{let s=a[a.length-1];return w>i&&(s&&s[1]===i?s[1]=w:a.push([i,w])),a},[]);function ui(e){let{$:a,I:i,O:w,recordar:s}=e,j=xr(),E=(o,V)=>{
o.textContent!==V&&(o.textContent=V)},c=null,b="vivo",u=null,p=[],T=new WeakSet,m=!1;async function W(){if(!(m||c)){m=!0;try{await C()}finally{m=!1}}}async function C(){e.faltar("");let o=await I();if(!o)return e.faltar(
/iPhone|iPad/.test(navigator.userAgent)?"Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.":"Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.");
let V=e.yo();if(!V.flujo&&!V.callado){if(!await e.abrirMic())return e.faltar("Primero hay que abrir el micrófono.");e.audifonos.abierto()}e.voz(!e.yo().flujo||e.yo().callado),e.yo().oida||e.yo().mudo?Se(o):e.esperarVoz(
()=>Se(o))}async function I(){let o=e.motor(),V=await Un(o.sampleRate);if(V)return{ctx:o,f:V,hz:o.sampleRate};let ce=await Un(48e3);if(!ce)return null;try{return u=u||new AudioContext({sampleRate:48e3}),{ctx:u,f:ce,hz:48e3,
puente:!0}}catch{return null}}function Se(o){let V=3,ce=0;e.mesa().cerrar();let h=()=>{clearTimeout(ce),e.pronto(!1),e.cerrarHoja()},q=e.yo().mudo;e.pronto(!0),e.hoja("Empieza a grabar en",'<p class="cb-cuenta" id="cb-cu\
enta">3</p><p>Esto <b>no sale al aire</b>. '+(q?"Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.":"Se graba lo mismo que oyes: tu voz, la música y los sonidos.")+"</p>",(q?[["Abri\
r mi micrófono",()=>{h(),e.habla(),W()}]]:[]).concat([["Todavía no",h]]));let N=()=>{if(a("hoja").hidden){e.pronto(!1);return}let J=a("cuenta");J&&(J.textContent=V),V-- >0?ce=setTimeout(N,1e3):(h(),ue(o))};N()}async function ue({
ctx:o,f:V,hz:ce,puente:h}){let q=new Date;e.faltar(""),e.motor(),h&&o.resume().catch(()=>{});try{if(!T.has(o)){let J=URL.createObjectURL(new Blob([zr],{type:"text/javascript"}));await o.audioWorklet.addModule(J),URL.revokeObjectURL(
J),T.add(o)}}catch{return e.faltar("No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.")}let N=c={p:{id:"g"+q.getTime().toString(36),creada:q.getTime(),late:Date.now(),estado:"graba",
f:V,hz:ce,desc:null,tramos:[[0,0]],n:0,titulo:"",tipo:""},tam:[],van:0,latio:0,k:0,buf:[],pausa:!1,quitado:[],cola:Promise.resolve(),cancion:!1,fin:null,mal:""};N.mide=Fn(V,ce),N.cada=Math.round(kr/tt(V,ce)),O(N),N.nodo=
new AudioWorkletNode(o,"af-graba",{numberOfInputs:1,numberOfOutputs:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),N.nodo.port.onmessage=J=>{if(J.data==="fin"){N.fin&&N.fin();return}if(!N.
cerrado){N.mide.poner(J.data);try{N.com.poner(J.data)}catch(Y){K(N,Y)}}},N.nada=o.createGain(),N.nada.gain.value=0,N.de=h?o.createMediaStreamSource(e.chorro()):e.nodo(),N.de.connect(N.nodo),N.nodo.connect(N.nada),N.nada.
connect(o.destination),e.fase("graba"),N.nodo.port.postMessage(1),e.atras.abrir(ne),navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),j.pieza(N.p).catch(()=>x(N)),e.despierta(),e.pintar()}
let ne=()=>(Z(),!1),O=o=>{o.com=Hn(o.p.f,o.p.hz,(V,ce)=>{ce&&!o.p.desc&&(o.p.desc=ce),o.tam.push(V.length),o.buf.push(V),o.buf.length>=o.cada&&R(o)},V=>K(o,V))};function K(o,V){o.mal||c!==o||(o.mal=String(V&&V.message||V),
D().then(()=>e.contarle("La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.")))}function x(o){o.avisado||(o.avisado=!0,e.contarle("Este equipo no tiene sitio para ir guardando. Sigue, \
pero no cierres la página hasta guardarla en la radio."))}function R(o){let V=o.buf.length;if(!V)return o.cola;for(;o.mide.pico.length<o.van+V;)o.mide.pico.push(0),o.mide.fuerza.push(0);let ce=o.van,h={id:o.p.id,k:o.k++,
d:ce,b:new Blob(o.buf),tam:Uint16Array.from(o.tam.slice(ce,ce+V)),pico:Uint8Array.from(o.mide.pico.slice(ce,ce+V)),fuerza:Float32Array.from(o.mide.fuerza.slice(ce,ce+V))};o.buf=[],o.van+=V,o.p.n=o.van,o.p.late=Date.now(),
o.lista||(o.p.tramos[o.p.tramos.length-1][1]=o.van);let q=Object.assign({},o.p,{tramos:o.p.tramos.map(N=>N.slice())});return o.cola=o.cola.then(()=>j.trozo(h,q)).catch(()=>{j.enMemoria(h),x(o)}),o.cola}let y=()=>{if(!c)return 0;
let o=c.p.tramos,V=c.pausa?0:c.mide.pico.length-o[o.length-1][1];return(Zt(o)+Math.max(0,V))*tt(c.p.f,c.p.hz)};async function D(){let o=c;if(o){if(o.pausa){for(;c===o&&!o.lista;)await new Promise(V=>setTimeout(V,40));return}
o.pausa=!0,o.cancion=!!e.mesa().cancion(),o.cancion&&e.mesa().alternar(),e.pintar(),na(),await new Promise(V=>{o.fin=V,o.nodo.port.postMessage(0),setTimeout(V,400)}),o.fin=null,o.cerrado=!0;try{await o.com.acabar()}catch{}
o.mide.pico.length=o.mide.fuerza.length=Math.min(o.mide.pico.length,o.tam.length),R(o),o.p.tramos[o.p.tramos.length-1][1]=o.van,o.p.tramos=ii(o.p.tramos),o.p.tramos.length||(o.p.tramos=[[0,0]]),o.quitado=[],await o.cola,
o.lista=!0,na(),a("pausa").hidden||a("pausa").scrollIntoView({block:"nearest",behavior:"smooth"})}}async function re(){let o=c;if(!o||!o.pausa||!o.lista)return;Pe(),e.faltar("");let V=e.yo();if(!V.mudo&&(!V.flujo||Date.now()-
V.conSenal>1500)&&!await e.abrirMic(!0))return c!==o?void 0:(e.voz(!0),e.pintar(),e.faltar("El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música."));if(c!==o)return;let ce=o.tam.
length,h=o.mide=Fn(o.p.f,o.p.hz);h.pico=new Array(ce).fill(0),h.fuerza=new Array(ce).fill(0),O(o),o.p.tramos.push([ce,ce]),o.pausa=o.lista=o.cerrado=!1,o.mal="",o.quitado=[],e.motor(),o.nodo.port.postMessage(1),o.cancion&&
!e.mesa().cancion()&&e.mesa().alternar(),o.cancion=!1,e.despierta(),e.pintar(),na()}function Ae(o){let V=c;if(!V||!V.lista)return;Pe();let ce=Math.round(o/tt(V.p.f,V.p.hz)),h=V.p.tramos,q=Zt(h);V.quitado.push(h),V.p.tramos=
Jn(h,0,Math.max(0,q-ce)),V.p.tramos.length||(V.p.tramos=[[0,0]]),j.pieza(Object.assign({},V.p)).catch(()=>{}),na(),e.pintar()}function ae(){let o=c;!o||!o.quitado.length||(Pe(),o.p.tramos=o.quitado.pop(),j.pieza(Object.assign(
{},o.p)).catch(()=>{}),na(),e.pintar())}async function Z(){let o=c;if(!o||(await D(),c!==o))return;let V=y();if(V>60){e.hoja("¿Terminar la grabación?",`<p>Llevas <b>${Jt(V)}</b>. Ya está guardada en este equipo.</p>`,
[["Seguir grabando",()=>{e.cerrarHoja(),re()}],["Sí, terminar",()=>{e.cerrarHoja(),qe(o)},"fuerte"]]);return}qe(o)}async function qe(o){Pe(),c=null,e.atras.cerrar(ne);try{o.de.disconnect(o.nodo),o.nodo.disconnect(),o.nada.
disconnect()}catch{}o.com.cerrar();let V=Zt(o.p.tramos)*tt(o.p.f,o.p.hz);if(e.mesa().callar(),e.efectos().acabo(),e.suelta(),e.fase("lista"),e.pintar(),na(),V<.5){await j.borrar(o.p.id),e.contarle("No quedó nada grabado.");
return}o.p.estado="lista",o.p.tipo=V<=oi?"jingle":"programa",await j.pieza(o.p).catch(()=>{}),await je(),Je(o.p)}function $e(){!c||c.pausa||!e.movil||(c.sola=!0,D())}function Re(){!c||!c.sola||(c.sola=!1,e.contarle("La g\
rabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».",!0))}function aa(){!c||c.pausa||(D(),e.contarle("El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo \
y toca «Seguir grabando»."))}let _e=null;function Pe(){let o=_e;if(o){_e=null,clearInterval(o.t),o.a.pause();try{o.g.disconnect(),o.l.disconnect()}catch{}URL.revokeObjectURL(o.u),na()}}function Be(o,V,ce,h,q){Pe();let N=e.
motor(),J=new Audio(URL.createObjectURL(o)),Y=N.createGain(),Ce=N.createDynamicsCompressor();Ce.threshold.value=-2,Ce.knee.value=0,Ce.ratio.value=20,Ce.attack.value=.002,Ce.release.value=.1,Y.gain.value=Math.pow(10,(h||0)/
20),N.createMediaElementSource(J).connect(Y),Y.connect(Ce),Ce.connect(e.casa());let g=_e={a:J,g:Y,l:Ce,u:J.src,t:0},t=()=>{_e===g&&(Pe(),q&&q(null))};return J.onended=J.onerror=t,J.onloadedmetadata=()=>{V>0&&(J.currentTime=
V)},g.t=setInterval(()=>{_e===g&&(J.currentTime>=ce-.02&&J.currentTime>V?t():q&&q(J.currentTime))},40),J.play().catch(t),na(),g}async function te(o){let V=await j.trozos(o.id);if(!V.length&&o.n>0&&(await new Promise(A=>setTimeout(
A,400)),V=await j.trozos(o.id),!V.length))throw new Error("no se pudo leer");let ce=[],h=[],q=[],N=[];for(let A of V){N.push(ce.length);for(let B=0;B<A.tam.length;B++)ce.push(A.tam[B]),h.push(A.pico[B]),q.push(A.fuerza[B])}
let J=ii(o.tramos.map(([A,B])=>[Math.min(A,ce.length),Math.min(B,ce.length)]));!J.length&&ce.length&&(J=o.tramos=[[0,ce.length]]);let Y=A=>[].concat(...J.map(([B,oe])=>A.slice(B,oe))),Ce=-1,g=null,t=null;async function*d(A,B){
let oe=Math.max(0,N.findIndex(($,H)=>A<(H+1<N.length?N[H+1]:ce.length)));for(let $=A;$<B;$++){for(;oe+1<N.length&&$>=N[oe+1];)oe++;if(Ce!==oe){g=new Uint8Array(await V[oe].b.arrayBuffer()),t=[0];for(let X of V[oe].tam)t.
push(t[t.length-1]+X);Ce=oe}let H=$-N[oe];yield g.subarray(t[H],t[H+1])}}function S(A){let B=[];for(let[oe,$]of A)V.forEach((H,X)=>{let pe=Math.max(oe,N[X]),Ee=Math.min($,N[X]+H.tam.length);if(Ee<=pe)return;let me=0,se=0;
for(let Ze=0;Ze<Ee-N[X];Ze++)Ze<pe-N[X]&&(me+=H.tam[Ze]),se+=H.tam[Ze];B.push(H.b.slice(me,se))});return B}return{p:o,tam:ce,tramos:J,pico:Y(h),fuerza:Y(q),cuadros:d,partes:S,seg:tt(o.f,o.hz)}}let xe=o=>({titulo:o.titulo||
Ye(o),artista:o.tipo==="programa"&&w.habla||"Avivando el Fuego Radio",album:o.tipo==="jingle"?"Jingles":"Programas",fecha:new Date(o.creada-new Date(o.creada).getTimezoneOffset()*6e4).toISOString().slice(0,10)});async function Te(o,V,ce){
let{f:h,hz:q,desc:N}=o.p;if(h==="m4a")return Qn({hz:q,desc:N,tam:[].concat(...V.map(([Y,Ce])=>o.tam.slice(Y,Ce))),partes:o.partes(V),d:ce});let J=[];for(let[Y,Ce]of V)for await(let g of o.cuadros(Y,Ce))J.push(g.slice());
return Wn({hz:q,desc:N,cuadros:J,d:ce})}async function ra(o,V,ce,h,q){let N=Jn(o.tramos,V,ce),J=xe(o.p),{f:Y,hz:Ce,desc:g}=o.p;if(Math.abs(h)<1.2)return Te(o,N,J);let t=await ti({f:Y,hz:Ce,desc:g,tramos:N,gana:Math.pow(10,
h/20),cuadros:o.cuadros,alir:q});return Y==="m4a"?Qn({hz:Ce,desc:t.desc||g,tam:t.tam,partes:t.datos,d:J}):Wn({hz:Ce,desc:t.desc||g,cuadros:t.datos,d:J})}let Ye=o=>{let V=new Date(o.creada),ce=V.toLocaleDateString("es-US",
{day:"numeric",month:"long"});return o.tipo==="jingle"?"Jingle del "+ce+", "+V.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(/\u202f/g," "):w.titulo&&w.titulo.trim()||"Programa del "+ce},ie=null,Ue=0,
Ge=0,Qe=0,L=new Map,we=null,De=0;a("ficha").addEventListener("click",o=>{Date.now()-De<450&&(De=Date.now(),o.stopPropagation(),o.preventDefault())},!0);async function Je(o){o.tipo||(o.tipo=Zt(o.tramos)*tt(o.f,o.hz)<=oi?"\
jingle":"programa");let V;try{V=await te(o)}catch{return e.contarle("No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.")}if(ie=V,we=null,!ie.pico.length){ie=null,
e.contarle("Esa grabación está vacía."),await j.borrar(o.id),je();return}o.silencio==null&&(o.silencio=!0),o.pareja==null&&(o.pareja=!0),o.mano==null&&(o.mano=!0),Qe=0,o.corte?[Ue,Ge]=o.corte:F(),a("f-nombre").value=o.
titulo||Ye(o),a("ficha").hidden=!1,De=Date.now(),e.tapar(!0),e.atras.abrir(de),a("f-cuerpo").scrollTop=0,le(),requestAnimationFrame(He),a("f-x").focus({preventScroll:!0})}let F=()=>{[Ue,Ge]=ie.p.silencio?ai(ie.pico,ie.seg):
[0,ie.pico.length]},be=()=>{if(!ie.p.pareja)return 0;let o=Gn(ie.fuerza,ie.seg,Ue,Ge);return o<-60?0:Math.max(-12,Math.min(18,Lr-o))};function de(){if(!a("ficha").hidden){if(Pe(),ie){ie.p.titulo=a("f-nombre").value.trim();
let o=L.get(ie.p.id);(!o||o.mal)&&j.pieza(ie.p).catch(()=>{})}ie=null,we=null,a("ficha").hidden=!0,e.tapar(!1),e.atras.cerrar(de)}}function le(){if(!ie)return;let o=ie.p,V=L.get(o.id),ce=(Ge-Ue)*ie.seg;E(a("f-dura")," de\
 "+Jt(ce)),E(a("f-va"),Jt(Math.max(0,Qe-Ue)*ie.seg)),a("f-silen").checked=o.silencio,a("f-pareja").checked=o.pareja,a("f-suena").checked=!!o.suena,a("f-mano").checked=!!o.mano,a("f-jingle").hidden=o.tipo!=="jingle",a("f-\
mano").parentNode.hidden=!e.mesa().hayHueco(),a("ficha").querySelectorAll("[data-tipo]").forEach(Y=>Y.setAttribute("aria-pressed",String(Y.dataset.tipo===o.tipo))),a("f-oye").innerHTML=_e?i.pausa:i.play;let h=ie.pico.length;
[["f-de",Ue],["f-a",Ge]].forEach(([Y,Ce])=>{let g=a(Y);g.style.left=Ce/h*100+"%",g.setAttribute("aria-valuemin",0),g.setAttribute("aria-valuemax",Math.round(h*ie.seg)),g.setAttribute("aria-valuenow",Math.round(Ce*ie.seg)),
g.setAttribute("aria-valuetext",Jt(Ce*ie.seg))}),a("f-aqui").style.left=Math.max(Ue,Qe)/h*100+"%";let q=!!V&&!V.mal;a("f-cuerpo").dataset.ocupada=String(q);let N=a("f-guarda");N.disabled=q,E(N,q?"Guardando…":V?"Intenta\
r otra vez":"Guardar en la radio");let J=a("f-dice");J.hidden=!V,V&&(E(J,V.t),J.dataset.tono=V.mal?"mal":""),a("f-prog").hidden=!q,q&&(a("f-prog").firstChild.style.transform=`scaleX(${V.n||0})`)}function He(){if(!ie)return;
let o=a("f-pinta"),V=o.clientWidth,ce=o.clientHeight,h=Math.min(window.devicePixelRatio||1,2),q=o.getContext("2d");o.width=V*h,o.height=ce*h,q.setTransform(h,0,0,h,0,0);let N=ie.pico.length,J=Math.max(1,Math.floor(V/4)),
Y=N/J;for(let Ce=0;Ce<J;Ce++){let g=0;for(let S=Math.floor(Ce*Y);S<Math.max(Math.floor(Ce*Y)+1,Math.floor((Ce+1)*Y))&&S<N;S++)ie.pico[S]>g&&(g=ie.pico[S]);let t=Math.max(2,Math.pow(Math.max(0,($n(g)+48)/48),1.3)*(ce-8)),
d=(Ce+.5)*Y;q.fillStyle=d>=Ue&&d<=Ge?"#ffb347":"rgba(251,238,214,.2)",q.fillRect(Ce*4+.5,(ce-t)/2,3,t)}}let r=()=>{ie.p.corte=[Ue,Ge],Qe=Math.max(Ue,Math.min(Ge,Qe)),le(),He()};function _(o,V){let ce=Math.max(1,Math.round(
.4/ie.seg));V=Math.round(Math.max(0,Math.min(ie.pico.length,V))),o==="f-de"?Ue=Math.min(V,Ge-ce):Ge=Math.max(V,Ue+ce),Ue=Math.max(0,Ue),Pe(),r()}["f-de","f-a"].forEach(o=>{let V=a(o);V.addEventListener("pointerdown",ce=>{
if(!ie||ce.button)return;ce.preventDefault(),V.focus({preventScroll:!0});try{V.setPointerCapture(ce.pointerId)}catch{}let h=a("f-onda").getBoundingClientRect(),q=J=>_(o,(J.clientX-h.left)/h.width*ie.pico.length),N=()=>{V.
removeEventListener("pointermove",q)};V.addEventListener("pointermove",q),V.addEventListener("pointerup",N,{once:!0}),V.addEventListener("pointercancel",N,{once:!0})}),V.addEventListener("keydown",ce=>{let h={ArrowLeft:-.1,
ArrowRight:.1,PageDown:-2,PageUp:2}[ce.key];!ie||!h||(ce.preventDefault(),_(o,(o==="f-de"?Ue:Ge)+h/ie.seg))})}),a("f-onda").addEventListener("click",o=>{if(!ie||o.target.closest(".cb-tope"))return;let V=a("f-onda").getBoundingClientRect();
Qe=Math.max(Ue,Math.min(Ge,(o.clientX-V.left)/V.width*ie.pico.length));let ce=!!_e;Pe(),le(),ce&&U()});async function U(){if(!ie)return;if(_e){Pe(),le();return}let o=ie;we||(we=await Te(o,o.tramos,{})),ie===o&&((Qe<Ue||Qe>=
Ge-2)&&(Qe=Ue),Be(we,Qe*o.seg,Ge*o.seg,be(),V=>{ie===o&&(Qe=V==null?Ue:V/o.seg,le())}),le())}a("f-oye").onclick=U,a("f-desde").onclick=()=>ie&&_("f-de",Qe),a("f-hasta").onclick=()=>ie&&_("f-a",Qe),a("f-silen").onchange=o=>{
ie.p.silencio=o.target.checked,Pe(),F(),r(),o.target.checked&&(ie.p.corte=null)},a("f-pareja").onchange=o=>{ie.p.pareja=o.target.checked,Pe(),le()},a("f-suena").onchange=o=>{ie.p.suena=o.target.checked},a("f-mano").onchange=
o=>{ie.p.mano=o.target.checked},a("ficha").querySelectorAll("[data-tipo]").forEach(o=>{o.onclick=()=>{let V=a("f-nombre"),ce=Ye(ie.p);ie.p.tipo=o.dataset.tipo,(!V.value.trim()||V.value===ce)&&(V.value=Ye(ie.p)),le()}}),a(
"f-nombre").oninput=o=>{ie&&(ie.p.titulo=o.target.value.trim())},a("f-x").onclick=()=>de(),window.addEventListener("resize",()=>{ie&&He()}),a("f-guarda").onclick=()=>{ie.p.titulo=a("f-nombre").value.trim()||Ye(ie.p),fe(ie,
Ue,Ge,be())},a("f-baja").onclick=async()=>{let o=ie,V=be(),ce=Ue,h=Ge;ie.p.titulo=a("f-nombre").value.trim()||Ye(ie.p),E(a("f-baja"),"Preparando…");try{let q=await ra(o,ce,h,V),N=document.createElement("a");N.href=URL.
createObjectURL(q),N.download=o.p.titulo.replace(/[\\/:*?"<>|]+/g," ").trim()+(o.p.f==="m4a"?".m4a":".ogg"),document.body.appendChild(N),N.click(),N.remove(),setTimeout(()=>URL.revokeObjectURL(N.href),6e4)}catch{e.contarle(
"No se pudo preparar el archivo. Intenta otra vez.")}E(a("f-baja"),"Descargar")};let v=(o,V)=>e.hoja("¿Borrar esta grabación?","<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>",[["Sí, borrar",async()=>{
if(e.cerrarHoja(),ie&&ie.p.id===o.id){let ce=j;de(),await ce.borrar(o.id)}else await j.borrar(o.id);await je(),V&&V()}],["No borrar",e.cerrarHoja,"fuerte"]]);a("f-borra").onclick=()=>v(ie.p),a("f-otra").onclick=()=>v(ie.
p,()=>{la("grabar"),W()});async function fe(o,V,ce,h){let q=o.p;if(L.has(q.id)&&!L.get(q.id).mal)return;let N={t:"Preparando el sonido…",n:0,mal:!1};L.set(q.id,N),j.pieza(q).catch(()=>{}),Pe();let J="",Y=(Ce,g)=>{N.t=Ce,
N.n=g,ie&&ie.p.id===q.id&&le(),e.programas().pintar()};Y(N.t,0);try{N.blob||(N.blob=await ra(o,V,ce,h,S=>Y("Preparando el sonido… "+Math.round(S*100)+" %",S*.3)));let Ce=e.programas(),g=(ce-V)*o.seg,t=await Ce.subir({blob:N.
blob,tipo:q.tipo,titulo:q.titulo,artista:xe(q).artista,creada:q.creada,ext:q.f,segundos:g,alir:(S,A)=>Y(A||"Subiendo a la radio… "+Math.round(S*100)+" %",.3+S*.7)});e.guardada({creada:q.creada,id:t.id,s:g}),q.tipo==="j\
ingle"&&(q.suena&&await Ce.entreCanciones(t,!0).catch(()=>{J=" Falta ponerlo entre canciones: toca «Suena entre canciones»."}),q.mano&&e.mesa().ponerSep({id:t.id,t:q.titulo,a:"Tuyo",s:Math.round(g),k:""}));let d=ie&&ie.
p.id===q.id;d&&de(),await j.borrar(q.id),L.delete(q.id),await je(),Ce.guardado(t,q,d&&!e.yo().aire,J)}catch(Ce){N.mal=!0,Y(Ce&&Ce.cerrada?"Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otr\
a vez». La grabación sigue a salvo aquí.":navigator.onLine===!1?"Este equipo está sin internet. La grabación sigue a salvo aquí.":"No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.",0),
Ce&&Ce.cerrada&&e.programas().entrar()}}let he=0;async function je(){let o=await j.piezas(),V=Date.now(),ce=!1;for(let h of o)if(h.estado==="graba"&&!(c&&c.p.id===h.id)){if(V-h.late<2e4){clearTimeout(he),he=setTimeout(je,
21e3);continue}h.estado="lista",h.cortada=ce=!0,await j.pieza(h).catch(()=>{})}return ce&&e.contarle("La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.",!0),p=o.filter(h=>h.estado===
"lista").sort((h,q)=>q.creada-h.creada),e.programas().pintar(),na(),p}function la(o){b=o,document.getElementById("cb").dataset.para=o,a("para").querySelectorAll("[data-para]").forEach(V=>V.setAttribute("aria-pressed",String(
V.dataset.para===o))),e.faltar(""),e.pintar()}a("para").querySelectorAll("[data-para]").forEach(o=>{o.onclick=()=>la(o.dataset.para)});function na(){let o=c,V=a("g-pausa");if(V.hidden=!o,a("pausa").hidden=!o||!o.pausa||!o.
lista,!o)return;let ce=String(o.pausa);V.dataset.cerrado!==ce&&(V.dataset.cerrado=ce,V.firstChild.innerHTML=o.pausa?i.punto:i.pausa),E(V.querySelector("b"),o.pausa?"Seguir":"Grabando"),E(V.querySelector("small"),o.pausa?
"Llevas "+Jt(Math.floor(y())):"Toca para pausar"),V.disabled=o.pausa&&!o.lista,a("g-dev").hidden=!o.quitado.length;let h=a("g-oir");h.dataset.va!==String(!!_e)&&(h.dataset.va=String(!!_e),h.innerHTML=(_e?i.pausa:i.play)+
(_e?"Parar":"Oír el final"))}a("g-pausa").onclick=()=>ua(),a("g-dev").onclick=ae,a("pausa").querySelectorAll("[data-quita]").forEach(o=>{o.onclick=()=>Ae(Number(o.dataset.quita))}),a("g-oir").onclick=async()=>{let o=c;if(!o||
!o.lista)return;if(_e){Pe();return}let V=await te(o.p),ce=V.pico.length,h=Math.max(0,ce-Math.round(8/V.seg)),q=await Te(V,Jn(V.tramos,h,ce),{});c===o&&o.pausa&&Be(q,0,1e9,0)},setInterval(()=>{if(c&&!c.pausa&&y()>qr){let o=c;
e.contarle("Llegaste a tres horas: la grabación se cerró sola. Está a salvo.",!0),D().then(()=>{c===o&&qe(o)})}c&&c.lista&&Date.now()-c.latio>8e3&&(c.latio=c.p.late=Date.now(),j.pieza(Object.assign({},c.p)).catch(()=>{}))},
1e3),je(),na();let ua=()=>c&&c.pausa?re():D();return{empezar:W,terminar:Z,alternar:ua,sale:$e,vuelve:Re,corte:aa,refrescar:je,dura:y,abrir:o=>{let V=p.find(ce=>ce.id===o);V&&Je(V)},borrar:v,para:()=>b,elegir:la,graba:()=>!!c,
enPausa:()=>!!c&&c.pausa,abierta:()=>!a("ficha").hidden,subiendo:()=>[...L.values()].some(o=>!o.mal),tecla:o=>o.key!=="Escape"||a("ficha").hidden?!1:(de(),!0),piezas:()=>p.map(o=>({id:o.id,t:o.titulo||Ye(o),creada:o.creada,
s:(o.corte?o.corte[1]-o.corte[0]:Zt(o.tramos))*tt(o.f,o.hz),cortada:!!o.cortada,trabajo:L.get(o.id)||null})),pintar:na,_:()=>({para:b,va:c&&{f:c.p.f,hz:c.p.hz,n:c.tam.length,pausa:c.pausa,lista:c.lista,tramos:c.p.tramos,
mal:c.mal},z:ie&&{a:Ue,b:Ge,n:ie.pico.length,gana:be(),volumen:Gn(ie.fuerza,ie.seg,Ue,Ge)},piezas:p.length,sinDisco:j.sinDisco()})}}var di=`class Toma extends AudioWorkletProcessor{constructor(){super(),this.junta=new Float32Array(Math.round(sampleRate*.04)),this.i=0,this.va=!1,this.port.onmessage=s=>{this.va!==s.data&&(this.i=0),this.va=s.data}}proc\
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
1,n:e[2],cuenta:e[3],datos:e.subarray(4)},dn=256;function yi(e,a){let i=e/a;if(i===1)return b=>b;let w=Math.min(1,a/e)*.9,s=Math.ceil(10/w),j=new Float32Array(2*s*(dn+1));for(let b=0;b<=dn;b++)for(let u=0;u<2*s;u++){let p=u-
s+1-b/dn,T=Math.PI*w*p;j[b*2*s+u]=Math.abs(p)<s?w*(T?Math.sin(T)/T:1)*(.5+.5*Math.cos(Math.PI*p/s)):0}let E=new Float32Array(s-1),c=s-1;return b=>{let u=new Float32Array(E.length+b.length);u.set(E),u.set(b,E.length);let p=new Float32Array(
Math.max(0,Math.ceil((u.length-s-c)/i)));for(let W=0;W<p.length;W++){let C=c+W*i,I=Math.floor(C),Se=Math.round((C-I)*dn)*2*s,ue=I-s+1,ne=0;for(let O=0;O<2*s;O++)ne+=u[ue+O]*j[Se+O];p[W]=ne}let T=c+p.length*i,m=Math.floor(
T)-s+1;return E=u.slice(m),c=T-m,p}}var wi=Int32Array.from({length:89},(e,a)=>Math.round(7*Math.pow(1.1,a))),_r=[-1,-1,-1,-1,2,4,6,8];function Ei(e,a){let i=wi[e.i],w=(i>>3)+(a&4?i:0)+(a&2?i>>1:0)+(a&1?i>>2:0);e.v=Math.max(
-32768,Math.min(32767,e.v+(a&8?-w:w))),e.i=Math.max(0,Math.min(88,e.i+_r[a&7]))}function Pr(e,a){let i=new Uint8Array(3+Math.ceil(e.length/2));new DataView(i.buffer).setInt16(0,a.v,!0),i[2]=a.i;for(let w=0;w<e.length;w++){
let s=wi[a.i],j=Math.max(-32768,Math.min(32767,Math.round(e[w]*32767)))-a.v,E=0;j<0&&(E=8,j=-j),j>=s&&(E|=4,j-=s),j>=s>>1&&(E|=2,j-=s>>1),j>=s>>2&&(E|=1),Ei(a,E),i[3+(w>>1)]|=w&1?E<<4:E}return i}function Rr(e){let a={v:new DataView(
e.buffer,e.byteOffset,e.byteLength).getInt16(0,!0),i:Math.min(88,e[2])},i=new Float32Array((e.length-3)*2);for(let w=0;w<i.length;w++){let s=e[3+(w>>1)];Ei(a,w&1?s>>4:s&15),i[w]=a.v/32768}return i}var pi=null,mi=null,Si=e=>(mi!==
e&&(mi=e,pi=e.audioWorklet.addModule(URL.createObjectURL(new Blob([di],{type:"text/javascript"})))),pi);async function Ti(e,a,i){await Si(e);let w=new AudioWorkletNode(e,"af-toma",{numberOfOutputs:1,channelCount:2,channelCountMode:"\
max"}),s={v:0,i:0},j=!1,E=!1,c=null,b=!1,u=0,p=null,T=new Float32Array(0),m=()=>{p=yi(e.sampleRate,E&&!b?Rt:Zn),T=new Float32Array(0)};return w.port.onmessage=({data:W})=>{if(!j||!p)return;let C=E&&!b,I=(C?Rt:Zn)*fn/1e3,
Se=p(W),ue=new Float32Array(T.length+Se.length);ue.set(T),ue.set(Se,T.length);let ne=0;for(;ne+I<=ue.length;ne+=I){let O=ue.slice(ne,ne+I);if(!C){i({opus:!1,datos:Pr(O,s)});continue}(!c||c.state!=="configured")&&(c=new AudioEncoder(
{output:x=>{let R=new Uint8Array(x.byteLength);x.copyTo(R),j&&i({opus:!0,datos:R})},error:()=>{b=!0,m()}}),c.configure(bi));let K=new AudioData({format:"f32-planar",sampleRate:Rt,numberOfFrames:I,numberOfChannels:1,timestamp:u+=
fn*1e3,data:O});c.encode(K),K.close()}T=ue.slice(ne)},a.connect(w),w.connect(e.destination),{pon(W,C){W===j&&C===E||(E=C,j=W,W&&m(),w.port.postMessage(W))},quita(){j=!1,w.port.onmessage=null;try{a.disconnect(w)}catch{}w.
disconnect(),c&&c.state!=="closed"&&c.close()}}}async function Ai(e,a){await Si(e);let i=new AudioWorkletNode(e,"af-suena",{numberOfInputs:0,outputChannelCount:[1]}),w={},s=null,j=0;i.connect(a);let E=(c,b)=>{let u=(w[b]||
(w[b]=yi(b,e.sampleRate)))(c);i.port.postMessage(u,[u.buffer])};return{llega(c){if(!c.opus)return E(Rr(c.datos),Zn);typeof AudioDecoder=="function"&&((!s||s.state!=="configured")&&(s=new AudioDecoder({output:b=>{let u=new Float32Array(
b.numberOfFrames),p=b.sampleRate;b.copyTo(u,{planeIndex:0,format:"f32-planar"}),b.close(),E(u,p)},error:()=>{}}),s.configure({codec:"opus",sampleRate:Rt,numberOfChannels:1})),s.decode(new EncodedAudioChunk({type:"key",timestamp:j+=
fn*1e3,data:c.datos})))},quita(){i.disconnect(),s&&s.state!=="closed"&&s.close()}}}var Or={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bundlePolicy:"max-bundle"},Nr=1500,Ir=12e3;function Br(e,a){let i=/a=rtpmap:(\d+) opus\/48000\/2/i.exec(e);if(!i)return e;let w=i[1],
s=new RegExp("a=fmtp:"+w+" ([^\\r\\n]*)"),j=s.exec(e),E={};(j&&j[1]||"").split(";").forEach(b=>{let[u,p]=b.trim().split("=");u&&(E[u]=p)}),Object.assign(E,a);let c="a=fmtp:"+w+" "+Object.keys(E).map(b=>b+"="+E[b]).join("\
;");return j?e.replace(s,c):e.replace(new RegExp("(a=rtpmap:"+w+" [^\\r\\n]*)"),`$1\r
`+c)}var Vr={maxaveragebitrate:96e3,useinbandfec:1,usedtx:0};function Mi(e){let a=new Map,i=null,w=null,s=!1,j=0,E=0,c=0,b=!0,u=0,p=!1,T=!1,m=null,W="",C=0,I=Array.from(crypto.getRandomValues(new Uint8Array(8)),r=>r.toString(
16).padStart(2,"0")).join(""),Se=()=>e.web.replace(/^http/,"ws")+"/api/radio/juntos",ue=r=>{w&&w.readyState===1&&w.send(JSON.stringify(r))},ne=(r,_)=>ue({t:"r",a:r,r:_}),O=()=>[...a.values()].filter(r=>r.dentro);function K(r){
r&&i&&r.codigo===i.codigo&&w||(i=r,p=!1,x(),r&&R(),e.cambio())}function x(){clearTimeout(c);let r=w;if(w=null,s=!1,r){r.onclose=r.onmessage=null;try{r.close()}catch{}}}async function R(r){if(clearTimeout(c),!i||(u=await hi(),
!i||w))return;let _;try{_=new WebSocket(Se())}catch{return y()}w=_,_.binaryType="arraybuffer",E=Date.now(),_.onopen=()=>ue({t:"hola",soy:"cabina",codigo:i.codigo,llave:i.llave,equipo:I,toma:!!r,dentro:O().map(U=>U.id)}),
_.onmessage=({data:U})=>{if(E=Date.now(),w!==_||U===".")return;if(typeof U!="string"){Je(new Uint8Array(U));return}let v;try{v=JSON.parse(U)}catch{return}D(v)},_.onclose=U=>{w===_&&(w=null,s=!1,!p&&i&&y(U.code===1012?250:
0),e.cambio())}}let y=r=>{clearTimeout(c),c=setTimeout(R,r||Math.min(15e3,500*Math.pow(1.8,j++)))};function D(r){if(r.t==="hola")s=!0,j=0,b=r.pagina,Z(!0),Ae="",O().forEach(_=>{_.dicho=""}),e.cambio();else if(r.t==="gent\
e")qe(r.gente);else if(r.t==="salio")_e(r.id,"se fue");else if(r.t==="pagina")b=r.si;else if(r.t==="r"){let _=a.get(r.de);_&&L(_,r.r||{})}else r.t==="no"&&(r.porque==="hay-otra"||r.porque==="otra"?(p=!0,r.porque==="otra"&&
[...a.keys()].forEach(_=>_e(_,""))):(i=null,e.vencida()),e.cambio())}let re=null,Ae="",ae=()=>O().length>0||e.yo().fase!=="lista";function Z(r){let _=ae();(r||_!==re)&&(re=_,ue({t:"ocupada",si:_}))}function qe(r){let _=new Set(
r.map(U=>U.id));r.forEach(U=>{let v=a.get(U.id),fe=!v;v||(v={id:U.id,desde:Date.now(),dentro:!1,aire:!0,vol:100,mic:!0,mano:!1,pantalla:!0,camara:!1,n:U.n,intentos:0,habla:0,hablo:0,db:-99,directo:!1,sin:0,dicho:"",imagen:null,
ms:0},a.set(U.id,v)),Object.assign(v,{n:U.n,nombre:U.nombre,aparato:U.aparato,r:U.r,ausente:0}),U.dentro&&!v.dentro?Re(v):fe&&e.llego(v)}),a.forEach(U=>{_.has(U.id)||(U.dentro?U.ausente||(U.ausente=Date.now()):a.delete(U.
id))}),e.cambio()}function $e(r){let _=a.get(r);if(!(!_||_.dentro)){if(O().length>=4){e.lleno();return}ue({t:"deja",id:r}),Re(_),e.cambio()}}function Re(r){r.dentro=!0,r.sin=Date.now(),e.motor(),Pe(r),Z(),e.anota("invita\
do",{id:r.id,n:r.nombre,si:!0}),!r.pc&&(ie(r),F())}function aa(r){ue({t:"saca",id:r}),_e(r,"")}function _e(r,_){let U=a.get(r);if(U){if(a.delete(r),ra(U),U.dentro){e.anota("invitado",{id:U.id,n:U.nombre,si:!1}),e.anota("\
invitado-habla",{id:U.id,n:U.nombre,s:Math.round(U.hablo/1e3)}),U.dentro=!1,_&&e.seFue(U);let v=U.son;v&&(v.suave(v.vol,0,.05),setTimeout(()=>{[v.entra,v.grave,v.pareja,v.vol,v.puerta,v.fuera,v.mezcla,v.limite].forEach(fe=>{
try{fe.disconnect()}catch{}}),a.forEach(fe=>{if(fe.son)try{v.vol.disconnect(fe.son.mezcla)}catch{}}),De(U);try{e.nodos().maestro.disconnect(v.fuera)}catch{}try{e.nodos().intimo.disconnect(v.mezcla)}catch{}v.velo&&(v.velo.
srcObject=null)},300))}!O().length&&T&&e.solo(),Z(),F(),e.cambio()}}function Pe(r){if(r.son)return;let _=e.nodos(),{ctx:U}=_,v=r.son={entra:_.G(1),grave:U.createBiquadFilter(),pareja:U.createDynamicsCompressor(),vol:_.G(
r.vol/100),puerta:_.G(0),fuera:_.G(1),mezcla:_.G(1),limite:_.limitador(),mide:U.createAnalyser(),porPagina:_.G(1),porDirecto:_.G(1),suave:(fe,he,je=.03)=>fe.gain.setTargetAtTime(he,U.currentTime,je)};v.grave.type="highpa\
ss",v.grave.frequency.value=80,v.pareja.threshold.value=-26,v.pareja.knee.value=14,v.pareja.ratio.value=3,v.pareja.attack.value=.005,v.pareja.release.value=.25,v.mide.fftSize=1024,v.porDirecto.connect(v.entra),v.porPagina.
connect(v.entra),v.entra.connect(v.grave),v.grave.connect(v.pareja),v.pareja.connect(v.vol),v.vol.connect(v.mide),v.vol.connect(v.puerta),v.puerta.connect(_.bus),v.vol.connect(_.casa),_.maestro.connect(v.fuera),v.fuera.connect(
v.mezcla),_.intimo.connect(v.mezcla),v.mezcla.connect(v.limite),a.forEach(fe=>{fe!==r&&fe.son&&fe.dentro&&(v.vol.connect(fe.son.mezcla),fe.son.vol.connect(v.mezcla))}),v.sale=U.createMediaStreamDestination(),v.limite.connect(
v.sale),Be()}function Be(){let r=e.nodos(),_=e.yo();r&&(O().forEach(U=>{let v=U.son;v&&(v.suave(v.puerta,U.aire&&!T?1:0,.015),v.suave(v.fuera,T?.3:1,.2))}),r.intimo.gain.setTargetAtTime(T||_.fase==="lista"&&_.mudo?1:0,r.
ctx.currentTime,.015),r.musica.gain.setTargetAtTime(T?.3:1,r.ctx.currentTime,.2))}function te(r){T!==r&&(T=r,Be(),e.anota("privado",{si:r}),F(),e.cambio())}function xe(r,_){let U=a.get(r);!U||U.aire===_||(U.aire=_,Be(),e.
anota("invitado-mic",{id:r,n:U.nombre,si:_}),F(),e.cambio())}function Te(r,_){let U=a.get(r);U&&(U.vol=_,U.son&&U.son.suave(U.son.vol,_/100))}function ra(r){let _=r.pc;if(r.pc=null,r.directo=!1,clearTimeout(r.reloj),_){_.
onconnectionstatechange=_.ontrack=_.onicecandidate=null;try{_.close()}catch{}}if(r.src){try{r.src.disconnect()}catch{}r.src=null}r.cuadros=null,Ye(r)}function Ye(r){let _=r.camara&&r.cuadros||null;r.imagen!==_&&(r.imagen=
_,e.cambio())}function ie(r){if(ra(r),!r.dentro||!s)return;let _=r.intentos=r.intentos%9e3+1,U=r.son,v;try{v=new RTCPeerConnection(Or)}catch{return}r.pc=v,r.intento=_,r.espera=[],r.lista=!1,r.naciste=Date.now(),v.onicecandidate=
je=>{je.candidate&&r.pc===v&&ne(r.id,{k:"camino",n:_,c:je.candidate.toJSON()})},v.ontrack=({track:je})=>{let la=new MediaStream([je]);if(je.kind==="audio"){if(U.velo||(U.velo=new Audio,U.velo.muted=!0),U.velo.srcObject=la,
U.velo.play().catch(()=>{}),r.src)try{r.src.disconnect()}catch{}r.src=e.nodos().ctx.createMediaStreamSource(la),r.src.connect(U.porDirecto)}else r.cuadros=la,Ye(r)},v.onconnectionstatechange=()=>{if(r.pc!==v)return;let je=v.
connectionState;je==="connected"?(clearTimeout(r.reloj),r.falla=0,Qe(r,!0)):je==="disconnected"?(Qe(r,!1),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===v&&v.connectionState!=="connected"&&ie(r)},2500)):je==="faile\
d"&&(Qe(r,!1),Ue(r))};let fe=v.addTransceiver(U.sale.stream.getAudioTracks()[0],{direction:"sendrecv",streams:[U.sale.stream]}),he=v.addTransceiver("video",{direction:"sendrecv"});r.video=he.sender,m&&he.sender.replaceTrack(
m.getVideoTracks()[0]).catch(()=>{}),v.createOffer().then(je=>v.setLocalDescription(je)).then(()=>{r.pc===v&&ne(r.id,{k:"oferta",n:_,sdp:Br(v.localDescription.sdp,Vr)})}).catch(()=>Ue(r)),Ge(fe.sender,128e3,"high"),Ge(he.
sender,45e4,"low"),clearTimeout(r.reloj),r.reloj=setTimeout(()=>{r.pc===v&&v.connectionState!=="connected"&&Ue(r)},Ir)}function Ue(r){clearTimeout(r.reloj),r.falla=(r.falla||0)+1,r.reloj=setTimeout(()=>{a.get(r.id)===r&&
r.dentro&&!r.directo&&ie(r)},Math.min(6e4,1e3*Math.pow(2,r.falla)))}async function Ge(r,_,U){try{let v=r.getParameters();(!v.encodings||!v.encodings.length)&&(v.encodings=[{}]),Object.assign(v.encodings[0],{maxBitrate:_,
priority:U,networkPriority:U}),await r.setParameters(v)}catch{}}function Qe(r,_){r.directo!==_&&(r.sin=Date.now()),r.directo=_;let U=r.son;U&&U.suave(U.porPagina,_?0:1,.04),we(r),e.cambio()}function L(r,_){if(_.k==="resp\
uesta"&&r.pc&&_.n===r.intento&&r.pc.signalingState==="have-local-offer"){let U=r.pc;U.setRemoteDescription({type:"answer",sdp:String(_.sdp)}).then(()=>{r.lista=!0,r.espera.splice(0).forEach(v=>U.addIceCandidate(v).catch(
()=>{}))}).catch(()=>Ue(r))}else if(_.k==="camino"&&r.pc&&_.n===r.intento)r.lista?r.pc.addIceCandidate(_.c).catch(()=>{}):r.espera.length<60&&r.espera.push(_.c);else if(_.k==="otra")r.dentro&&Date.now()-(r.naciste||0)>2e3&&
ie(r);else if(_.k==="soy")r.mic=_.mic!==!1,r.mano=!!_.mano,r.camara=!!_.camara,Ye(r),r.dicho="";else if(_.k==="mic")r.mic=!!_.si;else if(_.k==="mano")r.mano=!!_.si,r.mano&&e.mano(r);else if(_.k==="camara")r.camara=!!_.si,
Ye(r);else if(_.k==="pantalla")r.pantalla=!!_.si;else return;e.cambio()}function we(r){let _=r.dentro&&!r.directo&&Date.now()-r.sin>Nr&&s&&b&&r.r>0&&u>0;r.porPagina=_,_&&!r.toma&&(r.toma=1,Ti(e.nodos().ctx,r.son.limite,({
opus:U,datos:v})=>{w&&w.readyState===1&&w.bufferedAmount<12e3&&w.send(vi({opus:U,n:r.n,cuenta:r.cuenta=(r.cuenta||0)+1,datos:v}))}).then(U=>{r.toma=U,we(r)},()=>{r.toma=null})),r.toma&&r.toma.pon&&r.toma.pon(!!_,u===2&&r.
r===2)}function De(r){r.toma&&r.toma.quita&&r.toma.quita(),r.suelta&&r.suelta.quita&&r.suelta.quita(),r.toma=r.suelta=null}function Je(r){let _=gi(r);if(!_)return;let U=null;a.forEach(v=>{v.n===_.n&&v.dentro&&(U=v)}),!(!U||
!U.son)&&(U.trozos=(U.trozos||0)+1,U.trozoEn=Date.now(),U.suelta?U.suelta.llega&&U.suelta.llega(_):(U.suelta=1,Ai(e.nodos().ctx,U.son.porPagina).then(v=>{U.suelta=v},()=>{U.suelta=null})))}function F(){if(!s)return;let r=e.
yo(),_=O(),U=r.fase==="aire"||r.fase==="volviendo"?"aire":r.fase==="graba"?"graba":"lista";_.forEach(v=>{let fe={k:"estado",r:u,fase:U,pausa:!!r.pausa,pronto:r.pronto||"",corte:r.fase==="volviendo",privado:T&&U!=="lista",
titulo:r.titulo,tu:v.aire&&!T,yo:{nombre:r.habla||"",micro:!!r.flujo&&(!r.mudo||T||U==="lista"),camara:!!m},gente:_.filter(je=>je!==v).map(je=>({id:je.id,nombre:je.nombre,micro:je.mic&&je.aire}))},he=JSON.stringify(fe);he!==
v.dicho&&(v.dicho=he,ne(v.id,Object.assign(fe,{hace:r.hace})))})}let be=new Float32Array(1024);function de(){let r=Date.now(),_=!1;if(a.forEach(U=>{if(!U.dentro||!U.son)return;U.son.mide.getFloatTimeDomainData(be);let v=0;
for(let he of be)v+=he*he;U.db=10*Math.log10(v/be.length+1e-10),U.db>-40&&(r-U.habla<500&&(U.hablo+=Math.min(200,r-U.habla)),U.habla=r),r-U.habla<900&&U.aire&&!T&&(_=!0)}),r-C>220&&a.size){C=r;let U=e.yo(),v=O().filter(he=>r-
he.habla<350).map(he=>he.id);U.nivel>-40&&(!U.mudo||T||U.fase==="lista")&&v.push("yo");let fe=v.join();fe!==W&&(W=fe,O().forEach(he=>ne(he.id,{k:"hablan",l:v.filter(je=>je!==he.id)})),e.hablan(v))}return _}setInterval(()=>{
if(w&&w.readyState===1)if(Date.now()-E>24e3)try{w.close()}catch{}else Date.now()-E>9e3&&w.send(".");a.size&&(Z(),F(),Be(),a.forEach(r=>{r.dentro&&(we(r),r.ausente&&!r.directo&&Date.now()-r.ausente>45e3?_e(r.id,"se cortó"):
!r.pc&&!r.reloj&&s&&ie(r),r.directo&&r.pc&&Date.now()-(r.midio||0)>3e3&&(r.midio=Date.now(),le(r)))}))},500);function le(r){r.pc.getStats().then(_=>{let U=0,v=0;_.forEach(fe=>{if(fe.type==="candidate-pair"&&fe.nominated&&
fe.currentRoundTripTime&&(U=fe.currentRoundTripTime/2),fe.type==="inbound-rtp"&&fe.kind==="audio"&&fe.jitterBufferEmittedCount&&(v=fe.jitterBufferDelay/fe.jitterBufferEmittedCount),fe.type==="inbound-rtp"&&fe.kind==="aud\
io"){let he=fe.packetsLost||0,je=(fe.packetsReceived||0)+he;r.cuentas&&je>r.cuentas.t&&(r.pierde=(he-r.cuentas.p)/(je-r.cuentas.t)),r.cuentas={p:he,t:je}}}),r.ms=Math.round((U+v)*1e3)}).catch(()=>{})}async function He(r){
return r?(m=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:640},height:{ideal:480},frameRate:{ideal:24,max:24}}}),m.getVideoTracks()[0].onended=()=>He(!1)):(m&&m.getTracks().forEach(_=>_.
stop()),m=null),O().forEach(_=>{_.video&&_.video.replaceTrack(m?m.getVideoTracks()[0]:null).catch(()=>{})}),F(),e.cambio(),!0}return{pon:K,deja:$e,saca:aa,aire:xe,volumen:Te,ponPrivado:te,ponCamara:He,medir:de,traer:()=>{
p=!1,x(),R(!0),e.cambio()},baja:r=>{let _=a.get(r);_&&(_.mano=!1,ne(r,{k:"mano",si:!1}),e.cambio())},recado:(r,_)=>(r?[r]:O().map(U=>U.id)).forEach(U=>ne(U,{k:"recado",x:_})),cambio:()=>{Be(),F(),Z()},cuentas:()=>{O().forEach(
r=>{e.anota("invitado-habla",{id:r.id,n:r.nombre,s:Math.round(r.hablo/1e3)}),r.hablo=0})},empieza:()=>{O().forEach(r=>{r.hablo=0,e.anota("invitado",{id:r.id,n:r.nombre,si:!0}),r.aire||e.anota("invitado-mic",{id:r.id,n:r.
nombre,si:!1})}),T&&e.anota("privado",{si:!0})},gente:()=>[...a.values()],dentro:O,privado:()=>T,camara:()=>m,invitacion:()=>i,estado:()=>({puesta:s,otra:p,pagina:b,misabe:u}),_:()=>({puesta:s,otra:p,pagina:b,misabe:u,privado:T,
equipo:I,gente:[...a.values()].map(r=>({id:r.id,n:r.n,nombre:r.nombre,r:r.r,dentro:r.dentro,directo:r.directo,porPagina:!!r.porPagina,trozos:r.trozos||0,db:Math.round(r.db),ms:r.ms,aire:r.aire,mic:r.mic,mano:r.mano,imagen:!!r.
imagen,estado:r.pc&&r.pc.connectionState}))})}}var Ur=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],Hr=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],Fr=["Vas tú","Espera un\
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
  </div></div>`,Ci=e=>e.length<2?e.join(""):e.slice(0,-1).join(", ")+" y "+e[e.length-1];function zi(e){let{$:a,I:i,hoja:w,cerrarHoja:s,tapar:j,atras:E,motor:c}=e,b=(L,we)=>{L.textContent!==we&&(L.textContent=we)},u="",p=!1,
T=null,m=!1,W=new Set,C=Mi({web:e.web,motor:c,nodos:e.nodos,yo:e.yo,anota:e.anota,solo:()=>Ae(!1),cambio:()=>Be(),hablan:L=>Ge(L),llego:L=>{e.timbre(),!e.yo().flujo&&!C.dentro().length&&c(),Be()},lleno:()=>e.contarle("Ya\
 hay cuatro invitados. Saca a uno para que entre otro."),seFue:L=>e.contarle(L.nombre+" salió del programa.",!0),mano:L=>{e.timbre(),e.contarle(L.nombre+" pide la palabra.",!0)},vencida:()=>e.contarle("El enlace de tus \
invitados ya no sirve. Toca «Invitar a alguien» para tener otro.")}),I="",Se=()=>a("habla").value.trim().slice(0,40),ue=L=>(I=Se(),I?Object.assign(L,{quien:I}):L),ne=()=>e.correo("invitacion",{ver:!0},6e4).then(L=>{L&&
L.codigo&&C.pon(L)},()=>{});async function O(L){if(!p){p=!0,K("Preparando tu enlace…");try{C.pon(await e.correo("invitacion",ue(L?{cambiar:!0}:{}),9e3)),p=!1,K(),L&&e.hizo("invito","Cambió el enlace de los invitados")}catch(we){
p=!1,K(we&&we.motivo==="sesion"?"Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».":we&&we.motivo==="no"?"Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.":"\
No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.",we&&/sesion|no/.test(we.motivo)?"sesion":"red")}}}function K(L,we){let De=C.invitacion(),Je=!!De&&!L,F=a("invita-e"),be=a("invita-c"),de=a("invita-o"),
le=a("invita-n"),He=a("invita-w");F.dataset.tono=we?"mal":Je?"bien":"";let r=L||(Je?De.enlace.replace(/^https?:\/\//,""):"");if(F.textContent!==r&&(F.textContent=r,Je)){let fe=r.indexOf("/")+1;F.textContent=r.slice(0,fe),
F.append(document.createElement("wbr"),r.slice(fe))}if(be.disabled=!Je&&!we,He.hidden=!Je,a("invita-b").dataset.uno=String(!Je),b(be,we==="sesion"?"Ir a «Mensajes»":we?"Intentar otra vez":"Copiar el enlace"),be.dataset.
falla=we||"",de.hidden=!Je||!navigator.share,le.hidden=!Je,!Je)return;let _="Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: "+De.enlace;He.href="https://wa.me/?text\
="+encodeURIComponent(_),He.onclick=()=>e.hizo("invito","Mandó el enlace para un invitado"),de.onclick=()=>navigator.share({text:_}).catch(()=>{});let U=new Date(De.vence);le.textContent="Sirve hasta el "+Ur[U.getDay()]+
" "+U.getDate()+" de "+Hr[U.getMonth()]+". ";let v=document.createElement("button");v.type="button",v.className="cb-enlace",v.textContent="Cambiar el enlace",v.onclick=x,le.append(v)}let x=()=>w("¿Cambiar el enlace?","<\
p>El de ahora deja de servir: quien lo tenga ya no podrá entrar. Los que están contigo se quedan.</p>",[["Dejarlo así",s],["Sí, cambiarlo",()=>{s(),O(!0)},"fuerte"]]);function R(){a("invita").hidden&&(a("invita").hidden=
!1,j(!0),E.abrir(y),K(),a("invita-x").focus({preventScroll:!0}),C.invitacion()?C.invitacion().vence-Date.now()<864e5&&!C.dentro().length?O(!0):Se()&&Se()!==I&&e.correo("invitacion",ue({}),2e4).catch(()=>{I=""}):O())}function y(){
a("invita").hidden||(a("invita").hidden=!0,E.cerrar(y),j(!1),a("a-inv").focus({preventScroll:!0}))}a("a-inv").onclick=R,a("invita-x").onclick=y,a("invita-c").onclick=async()=>{let L=a("invita-c"),we=L.dataset.falla;if(we===
"sesion"){y(),e.aMensajes();return}if(we){O();return}let De=C.invitacion().enlace,Je=!0;try{await navigator.clipboard.writeText(De)}catch{let be=document.createElement("textarea");be.value=De,be.style.cssText="position:f\
ixed;opacity:0",a("invita").append(be),be.select();try{Je=document.execCommand("copy")}catch{Je=!1}be.remove()}b(L,Je?"Copiado":"No se pudo copiar"),Je&&e.hizo("invito","Copió el enlace para un invitado"),setTimeout(()=>b(
L,"Copiar el enlace"),1800)};let D=()=>C.gente().filter(L=>!L.dentro&&!W.has(L.id));function re(L){c();let we=C.gente().find(Je=>Je.id===L);if(!we)return;C.deja(L);let De=e.yo();De.flujo?(e.ecoDe(),m?e.contarle(we.nombre+
" ya está contigo.",!0):(m=!0,e.contarle((De.fase==="aire"||De.fase==="graba"?we.nombre+" ya está en el programa.":we.nombre+" ya está contigo. Pueden hablar: nadie más los oye.")+" Con audífonos se oyen mejor.",!0))):
e.contarle(we.nombre+" ya está contigo. Abre tu micrófono para que te oiga.",!0)}a("llega-si").onclick=()=>{let L=D()[0];L&&re(L.id)},a("llega-no").onclick=()=>{let L=D()[0];L&&(W.add(L.id),Be(),e.contarle(L.nombre+" s\
igue esperando. Lo dejas pasar desde la lista de invitados.",!0))};function Ae(L){if(L!==C.privado())if(L)T=e.yo().mudo,C.ponPrivado(!0),e.silenciar(!0);else{let we=T;T=null,C.ponPrivado(!1),e.silenciar(!!we)}}a("inv-pri\
v").onclick=()=>Ae(!C.privado()),a("secreto-no").onclick=()=>Ae(!1),a("inv-cam").onclick=async()=>{let L=a("inv-cam");L.disabled=!0;try{await C.ponCamara(!C.camara())}catch(we){e.contarle(we&&/NotAllowed|Security/.test(we.
name)?"El navegador no dio permiso para la cámara. Tu voz sigue igual.":"La cámara no se pudo abrir. Tu voz sigue igual.")}L.disabled=!1,Be()};function ae(L){u=L,a("uno").hidden=!1,j(!0),E.abrir(Z),Re(),a("uno-x").focus(
{preventScroll:!0})}function Z(){a("uno").hidden||(u="",a("uno").hidden=!0,E.cerrar(Z),j(!1))}let qe=L=>{let we=e.yo(),De=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba";return{va:De,graba:we.fase==="graba",sale:De&&
L.aire&&!C.privado()}};function $e(L){let we=qe(L);return!L.directo&&!L.porPagina?"Conectando el sonido…":!L.pantalla&&L.aparato==="telefono"?"Salió de la página un momento":L.mic?L.aire?C.privado()?"Solo lo oyes tú":
we.sale?we.graba?"Su voz se graba":"Te oyen juntos":"Solo se oyen ustedes":we.va?"Cerrado: no sale":"Su micrófono está cerrado":"Tiene su micrófono cerrado"}function Re(){if(!u)return;let L=C.gente().find(de=>de.id===
u);if(!L||!L.dentro){Z();return}b(a("uno-i"),aa(L.nombre)),b(a("uno-t"),L.nombre);let we=L.directo?L.pierde>.06?"Su internet está fallando: puede oírse cortado.":L.ms>350?"Su internet va lento: su voz llega un poco tar\
de.":"La conexión va bien.":L.porPagina?"Su voz pasa por nuestra página y llega un poquito después.":"";b(a("uno-d"),$e(L)+". "+we);let De=a("uno-v");document.activeElement!==De&&(De.value=L.vol);let Je=a("uno-m"),F=L.
aire?"Cerrar su micrófono":"Abrir su micrófono",be=L.aire?"Tú lo sigues oyendo":"Vuelve a salir";if(Je.dataset.t!==F){Je.dataset.t=F,Je.textContent=F;let de=document.createElement("small");de.textContent=be,Je.append(
de)}Je.setAttribute("aria-pressed",String(!L.aire))}a("uno-x").onclick=Z,a("uno-v").oninput=L=>C.volumen(u,Number(L.target.value)),a("uno-m").onclick=()=>{let L=C.gente().find(we=>we.id===u);L&&C.aire(u,!L.aire),Re()},a(
"uno-a").onclick=L=>{let we=L.target.closest("button");if(!we||we.dataset.si)return;let De=we.textContent;C.recado(u,De),we.dataset.si="true",we.textContent="Enviado",setTimeout(()=>{we.textContent=De,delete we.dataset.si},
1600)},a("uno-s").onclick=()=>{let L=u,we=C.gente().find(De=>De.id===L);we&&(Z(),w("¿Sacar del programa?","<p></p>",[["Dejarlo",s],["Sí, sacar",()=>{s(),C.saca(L)},"fuerte"]]),a("hoja-c").firstChild.textContent="Se le \
va a cerrar la conversación a "+we.nombre+". Si vuelve a tocar el enlace, tú decides si entra.")};let aa=L=>(Array.from((L||"").trim())[0]||"·").toUpperCase(),_e=new Map,Pe=0,Be=()=>{if(Pe)return;Pe=1;let L=()=>{Pe&&(Pe=
0,Ye())};document.hidden||requestAnimationFrame(L),setTimeout(L,document.hidden?30:250)};function te(L){let we=document.createElement("li");we.innerHTML=`<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hid\
den="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${Qr}</em><button type="button" class="cb-redondo cb-inv-m"></button><di\
v hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;let[De,Je,F,be]=we.children,[de,le]=be.children;return De.onclick=()=>{L.dentro&&ae(L.id)},Je.
onclick=()=>C.baja(L.id),F.onclick=()=>C.aire(L.id,!L.aire),de.onclick=()=>re(L.id),le.onclick=()=>C.saca(L.id),{li:we,cuerpo:De,mano:Je,mic:F,espera:be,video:De.children[1],cara:De.children[0],b:De.querySelector("b"),s:De.
querySelector("small")}}let xe=window.matchMedia("(min-width: 900px)"),Te=document.createComment(" invitados ");a("inv").before(Te);function ra(){let L=a("inv"),we=e.cb.querySelector(".cb-cuerpo");xe.matches?L.parentNode!==
we&&we.insertBefore(L,we.children[1]||null):L.previousSibling!==Te&&Te.after(L),L.querySelectorAll("video").forEach(De=>{De.srcObject&&De.play().catch(()=>{})})}ra(),xe.addEventListener("change",()=>{ra(),Be()});function Ye(){
let L=C.gente(),we=e.yo(),De=we.fase==="aire"||we.fase==="volviendo"||we.fase==="graba",Je=C.dentro(),F=C.estado(),be=C.privado();W.forEach(v=>{L.some(fe=>fe.id===v)||W.delete(v)}),a("inv").hidden=!L.length,e.cb.dataset.
invitados=String(Je.length),e.cb.dataset.banda=String(!!L.length&&xe.matches),e.cb.dataset.imagen=String(Je.some(v=>v.imagen));let de=a("inv-l");de.dataset.n=String(L.length),_e.forEach((v,fe)=>{L.some(he=>he.id===fe)||(v.
li.remove(),_e.delete(fe))}),L.sort((v,fe)=>fe.dentro-v.dentro||v.n-fe.n).forEach((v,fe)=>{let he=_e.get(v.id);he||(he=te(v),_e.set(v.id,he)),de.children[fe]!==he.li&&de.insertBefore(he.li,de.children[fe]||null),b(he.b,v.
nombre),b(he.cara,aa(v.nombre)),b(he.s,v.dentro?$e(v):"Quiere entrar"),he.li.dataset.dentro=String(v.dentro),he.li.dataset.sale=String(v.dentro&&qe(v).sale),he.li.dataset.mal=String(v.dentro&&(!v.directo&&!v.porPagina||v.
directo&&v.pierde>.06)),he.espera.hidden=v.dentro,he.mic.hidden=!v.dentro,he.mano.hidden=!v.mano;let je=String(v.aire);he.mic.dataset.si!==je&&(he.mic.dataset.si=je,he.mic.innerHTML=v.aire?i.mic:i.micno),he.mic.setAttribute(
"aria-label",(v.aire?"Cerrar el micrófono de ":"Abrir el micrófono de ")+v.nombre),he.cuerpo.setAttribute("aria-label",v.nombre+". "+he.s.textContent),he.cuerpo.disabled=!v.dentro;let la=v.dentro&&v.imagen;he.li.dataset.
video=String(!!la),he.video.hidden=!la,he.cara.hidden=!!la,he.video.srcObject!==(la||null)&&(he.video.srcObject=la||null,la&&he.video.play().catch(()=>{}))});let le=a("inv-priv");le.hidden=!De||!Je.length||be,a("inv-cam").
hidden=!Je.length,a("inv-cam").setAttribute("aria-pressed",String(!!C.camara())),b(a("inv-cam").querySelector("span"),C.camara()?"Apagar tu cámara":"Que te vean");let He=D(),r=a("llega");r.hidden=!He.length||F.otra,He.length&&
b(r.firstChild,He.length>1?He[0].nombre+" y "+(He.length-1)+" más quieren entrar":He[0].nombre+" quiere entrar"),a("secreto").hidden=!be,be&&b(a("secreto").firstChild,we.fase==="graba"?"Solo entre ustedes: no se graba l\
o que dicen":"Solo entre ustedes: los oyentes no los oyen");let _=a("a-inv-t"),U=C.invitacion();b(_,F.otra?"Te esperan en tu otra Cabina abierta":Je.length?"Está contigo "+Ci(Je.map(v=>v.nombre)):U?"Tu enlace está listo\
. Nadie ha llegado todavía":"Hablan juntos, cada uno desde donde esté"),Re(),e.pintar(),F.otra&&!ie&&a("invita").hidden&&Ue()}let ie=!1;function Ue(){ie=!0,!(e.yo().fase!=="lista"||!document.hasFocus())&&w("Tus invitad\
os están en otra pantalla","<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>",[["Dejarlos allá",s],["Traerlos aquí",()=>{s(),ie=!1,C.traer()},"fuerte"]])}let Ge=L=>{_e.forEach(
(De,Je)=>De.li.toggleAttribute("data-habla",L.includes(Je)));let we=C.dentro().filter(De=>L.includes(De.id)).map(De=>De.nombre);e.hablan(we)},Qe=L=>L.key!=="Escape"?!1:a("uno").hidden?a("invita").hidden?!1:(y(),!0):(Z(),
!0);return["uno","invita"].forEach(L=>a(L).addEventListener("click",we=>{we.target===a(L)&&(L==="uno"?Z:y)()})),Be(),{mira:ne,medir:C.medir,cambio:()=>{C.cambio(),Be()},empieza:()=>{W.clear(),C.empieza()},cuentas:C.cuentas,
privado:C.privado,secreto:Ae,tecla:Qe,dentro:C.dentro,esperan:D,acompanan:()=>!C.privado()&&C.dentro().some(L=>L.aire&&Date.now()-L.habla<6e3),nombres:()=>Ci(C.dentro().filter(L=>L.aire).map(L=>L.nombre)),abierta:()=>!a(
"invita").hidden||!a("uno").hidden,abrir:R,juntos:C,_:()=>Object.assign(C._(),{invitacion:!!C.invitacion(),esperan:D().length})}}var Yn={hechos:4e3,oyentes:2e3,minutos:720},xi=7*864e5;function Jr(){let e={programas:new Map,hechos:new Map},a=null,i=()=>a||(a=new Promise((s,j)=>{let E=indexedDB.open("af-diario",1);E.onerror=()=>j(E.error),E.onupgradeneeded=
()=>{["programas","hechos"].forEach(c=>E.result.createObjectStore(c,{keyPath:"clave"}))},E.onsuccess=()=>{let c=E.result;c.onclose=()=>{a=null},c.onversionchange=()=>{c.close(),a=null},s(c)}}).catch(s=>{throw a=null,s})),
w=async(s,j,E)=>{let c=await i();return new Promise((b,u)=>{let p=c.transaction([s],j),T=E(p.objectStore(s));p.oncomplete=()=>b(T&&T.result),p.onabort=p.onerror=()=>u(p.error)})};return{pon:(s,j)=>w(s,"readwrite",E=>E.put(
j)).catch(()=>{e[s].set(j.clave,j)}),quita:(s,j)=>(e[s].delete(j),w(s,"readwrite",E=>E.delete(j)).catch(()=>{})),todos:async s=>{let j=[];try{j=await w(s,"readonly",E=>E.getAll())}catch{}return j.concat([...e[s].values()])}}}
var Di=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>e.toString(16).padStart(2,"0")).join(""),Xa=e=>String(e||"").slice(0,160);function _i(e){let a=Jr(),i=null,w=null,s=0,j=0,E=0,c=0,b="",u=!1,p=null,T=()=>Date.
now()-i.empezo;function m(y,D){!i||i.hechos.length>=Yn.hechos||i.hechos.push(D?[T(),y,D]:[T(),y])}let W=y=>({clave:y.clave,tipo:y.tipo,titulo:y.titulo,habla:y.habla,empezo:y.empezo,termino:y.termino,hechos:y.hechos,oyentes:y.
oyentes,minutos:Array.from(y.minutos,D=>(D||[0,0,0]).map(re=>Math.min(60,Math.round(re)))),aparato:y.aparato,grabacion:y.grabacion}),C=()=>{i&&(j=Date.now(),i.late=j,a.pon("programas",i))};async function I(y){E=Date.now();
try{return await e.correo("programa",W(y)),y.enviado=y.termino?y.termino:0,y.falla=0,!0}catch(D){return D&&D.motivo==="no"&&(y.falla=(y.falla||0)+1),!1}}function Se(y,D){i={clave:Di(),tipo:D,titulo:Xa(y.titulo),habla:Xa(
y.habla),empezo:y.desde||Date.now(),termino:null,hechos:[],oyentes:[],minutos:[],aparato:e.movil?"telefono":"computadora",grabacion:null,late:Date.now(),enviado:0},w={mic:!0,cancion:"",fondo:"",efecto:"",titulo:i.titulo+
"|"+i.habla,caida:0,fuera:0,pausa:!1},b="",s=Date.now(),c=E=0,m("sale"),e.empieza(),C()}function ue(){let y=i;if(e.cuentas(),ne(Object.assign(e.mira(),{cancion:null,fondo:null,fase:y.tipo==="vivo"?"aire":"graba",pausa:!1})),
m("termina",b?{porque:Xa(b)}:null),y.termino=Date.now(),i=null,y.late=y.termino,y.termino-y.empezo<3e3){a.quita("programas",y.clave);return}a.pon("programas",y),p={clave:y.clave,ida:I(y).then(D=>(a.pon("programas",y),D))}}
function ne(y){let D=w,re=Date.now(),Ae=y.flujo&&!y.mudo;Ae!==D.mic&&(D.mic=Ae,m("mic",{si:Ae}));let ae=y.cancion,Z=ae?(ae.id||"")+"|"+ae.t:"";if(Z!==D.cancion&&(D.cancion&&!Z&&m("cancion-fin"),D.cancion=Z,ae)){let Re={t:Xa(
ae.t)};ae.a&&(Re.a=Xa(ae.a)),ae.id&&!ae.f&&(Re.id=String(ae.id).slice(0,40)),ae.s&&(Re.s=Math.round(ae.s)),m("cancion",Re)}let qe=y.fondo?y.fondo.n:"";qe!==D.fondo&&(D.fondo=qe,qe?m("fondo",{t:Xa(qe)}):m("fondo-fin")),y.
efecto!==D.efecto&&(D.efecto=y.efecto,m("voz",y.efecto?{t:Xa(y.efecto)}:{}));let $e=Xa(y.titulo)+"|"+Xa(y.habla);if($e!==D.titulo&&(D.titulo=$e,i.titulo=Xa(y.titulo),i.habla=Xa(y.habla),m("titulo",{t:i.titulo,h:i.habla})),
y.fase==="volviendo"&&!D.caida)D.caida=re,D.cedio=y.cedida,m(y.cedida?"cede":"corte");else if(y.fase==="aire"&&D.caida){let Re=Math.round((re-D.caida)/1e3);D.caida=0,D.cedio?m("retoma"):m("vuelve",{s:Re})}y.fuera&&!D.fuera?
(D.fuera=re,m("fuera")):!y.fuera&&D.fuera&&(m("dentro",{s:Math.round((re-D.fuera)/1e3)}),D.fuera=0),y.pausa!==D.pausa&&(D.pausa=y.pausa,m(y.pausa?"pausa":"sigue"))}function O(){let y=Date.now(),D=e.mira(),re=D.fase==="ai\
re"||D.fase==="volviendo";if(!i)if(D.fase==="aire"||D.fase==="graba")Se(D,D.fase==="graba"?"grabado":"vivo");else return;if(i.tipo==="vivo"?!re:D.fase!=="graba"){ue();return}ne(D);let Ae=Math.min(3e3,y-s)/1e3,ae=Math.floor(
T()/6e4);if(s=y,ae>=0&&ae<Yn.minutos&&!D.pausa&&D.fase!=="volviendo"){let qe=i.minutos[ae]||(i.minutos[ae]=[0,0,0]);D.habla1&&(qe[0]+=Ae),D.suena&&(qe[1]+=Ae),D.ellos&&(qe[2]+=Ae)}let Z=i.oyentes[i.oyentes.length-1];i.tipo===
"vivo"&&D.oyentes!=null&&y-c>(Z&&Z[1]!==D.oyentes?3e3:3e4)&&i.oyentes.length<Yn.oyentes&&(c=y,i.oyentes.push([T(),D.oyentes])),y-j>5e3&&C(),y-E>(E?6e4:4e3)&&T()>4e3&&I(i)}let K=0;function x(y,D,re){a.pon("hechos",{clave:Di(),
cuando:Date.now(),que:y,texto:Xa(D),datos:re||{}}),clearTimeout(K),K=setTimeout(R,2500)}async function R(){if(!u){u=!0;try{let y=await a.todos("hechos");for(let D=0;D<y.length;D+=100){let re=y.slice(D,D+100);try{await e.
correo("hechos",{hechos:re})}catch(Ae){if(!Ae||Ae.motivo!=="no"||Date.now()-re[0].cuando<xi)break}for(let Ae of re)await a.quita("hechos",Ae.clave)}for(let D of await a.todos("programas")){if(i&&D.clave===i.clave)continue;
if(!D.termino){if(Date.now()-D.late<12e4)continue;if(D.termino=D.late,D.hechos.push([D.termino-D.empezo,"termina",{porque:"Se cerró la página"}]),D.termino-D.empezo<3e3){await a.quita("programas",D.clave);continue}await a.
pon("programas",D)}if(D.enviado){Date.now()-D.termino>xi&&await a.quita("programas",D.clave);continue}if(D.falla>4)continue;let re=await I(D);if(await a.pon("programas",D),!re)break}}finally{u=!1}}}return setTimeout(R,15e3),
setInterval(R,5*6e4),window.addEventListener("online",()=>setTimeout(R,4e3)),window.addEventListener("pagehide",C),{tic:O,anota:m,hizo:x,async reporte(){O();let y=p;return y&&await Promise.race([y.ida,new Promise(D=>setTimeout(
D,7e3))])?y.clave:""},porque:y=>{b=y},clave:()=>i?i.clave:"",async guardada({creada:y,id:D,s:re}){let Ae=(await a.todos("programas")).filter(ae=>ae.tipo==="grabado"&&Math.abs(ae.empezo-y)<2e4).sort((ae,Z)=>Math.abs(ae.empezo-
y)-Math.abs(Z.empezo-y))[0];Ae&&(Ae.grabacion={id:D,s:Math.round(re)},await I(Ae),await a.pon("programas",Ae))},_:()=>({programa:i&&W(i),todos:()=>a.todos("programas"),hechos:()=>a.todos("hechos"),vaciar:R})}}var Zr="11_Musica_subida",Yr=15,Xr=["lun","mar","mié","jue","vie","sáb","dom"],Kr=/\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i,Xn=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap=\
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
let i=Math.floor(Math.random()*(a+1));[e[a],e[i]]=[e[i],e[a]]}return e};function Ni(e){let{$:a,I:i,hoja:w,cerrarHoja:s,tapar:j,atras:E,pide:c,limpiarTitulo:b}=e,u=(l,z)=>{l.textContent!==z&&(l.textContent=z)},p=(l,z,G)=>{
let ee=document.createElement(l);return z&&(ee.className=z),G!=null&&(ee.textContent=G),l==="button"&&(ee.type="button"),ee},T=(l,z,G)=>{let ee=p("button",G||"cb-suave",l);return ee.onclick=z,ee},m="nada",W=[],C=[],I=null,
Se=!1,ue=0,ne=null,O=0,K=0,x=!1,R=l=>{let z=b(l&&(l.title||l.text)||""),G=b(l&&l.artist||"");return{t:z||G||"Sin nombre",a:z?G:""}},y=l=>Object.assign(R(l.song),{id:(/queue\/(\d+)/.exec(l.links&&l.links.self||"")||[])[1],
va:!!l.sent_to_autodj,s:Number(l.duration)||0,en:Number(l.played_at)||0,de:l.playlist||"",pedida:!!l.is_request}),D=l=>String(l.description||"").startsWith(At),re=()=>C.filter(l=>!D(l)&&l.source!=="remote_url");async function Ae(l){
if(m==="cargando")return;let z=m;m!=="lista"&&(m="cargando",da());try{let[G,ee,Me]=await Promise.all([c("queue"),l||!C.length?c("playlists"):null,c("status").catch(()=>null)]);W=Fa(G).map(y),ee&&(C=Fa(ee)),Se=!!Me&&Me.backendRunning===
!1,m="lista",K=Date.now()}catch(G){m=G.cerrada?"cerrada":z==="lista"?"lista":"error"}da()}async function ae(l){return I&&!l||(I=Fa(await c("files")).filter(z=>z.id&&z.path).map(z=>{let G=R(z);return{id:z.id,path:z.path,t:G.
t,a:G.a,s:Number(z.length)||0,l:(z.playlists||[]).map(ee=>ee.id),deCarpeta:(z.playlists||[]).filter(ee=>ee.folder).map(ee=>ee.id),q:Pi([z.title,z.artist,z.album].join(" "))}}).sort((z,G)=>z.t.localeCompare(G.t,"es"))),I}
let Z=(l,z)=>(He()&&!h?_:h?g:Re)(l,z);async function qe(l){if(x)return!1;x=!0;let z=!1;da();try{let G=await l();z=!0,G&&Z(G)}catch(G){G.cerrada?(e.entrar(),Z("Entra al panel de la radio y vuelve a intentar.",!0)):Z(G.mia?
G.message:navigator.onLine===!1?"Este equipo está sin internet.":"La radio no hizo el cambio. Intenta otra vez.",!0)}return x=!1,await Ae(!0),setTimeout(()=>{se()||Ae()},9e3),z}let $e=l=>Object.assign(new Error(l),{mia:!0});
function Re(l,z){if(window.innerWidth<900||!e.seVe()){e.contarle(l,!z);return}ne={t:l,mal:z},clearTimeout(O),O=setTimeout(()=>{ne=null,da()},12e3),da()}let aa=async l=>{let z=await c("files/batch",{method:"PUT",json:l});
if(z&&z.success===!1)throw new Error((z.errors||[]).join(" "));return z},_e=()=>{let l=e.np();return e.yo().fase==="aire"||e.yo().fase==="volviendo"?"yo":l&&l.live&&l.live.is_live?l.live.streamer_name||"otra persona":""},
Pe=()=>{let l=e.np();return l&&l.now_playing?Object.assign(R(l.now_playing.song),{de:l.now_playing.playlist||"",en:l.now_playing.played_at||0,s:l.now_playing.duration||0}):null},Be=()=>{let l=W.find(G=>G.va),z=Pe();return l?
"«"+l.t+"»":z&&!_e()?"«"+z.t+"»":""};function te(l){return qe(async()=>{let z=_e();return await aa({do:"queue",files:[l.path]}),e.hizo("cola","Puso «"+l.t+"» para que siguiera en la radio",{t:l.t}),z==="yo"?"«"+l.
t+"» suena cuando termines tu programa.":z?"«"+l.t+"» suena cuando termine el programa en vivo.":"«"+l.t+"» suena después de "+(Be()||"la que está sonando")+"."})}function xe(l){let z=Pe();w("¿Ponerla ya?","<p></\
p>",[["No",s],["Sí, ponerla ya",()=>{s(),qe(async()=>(await aa({do:"immediate",files:[l.path]}),e.hizo("puso","Puso «"+l.t+"» en la radio al momento",{t:l.t}),"«"+l.t+"» entra en unos segundos."))},"fuerte"]]),a("ho\
ja-c").firstChild.textContent=(z?"Se corta «"+z.t+"» para todos los oyentes":"Se corta lo que suena para todos los oyentes")+" y empieza «"+l.t+"»."}function Te(){let l=Pe();w("¿Saltar esta canción?","<p></p>",[["D\
ejarla",s],["Sí, saltarla",()=>{s(),qe(async()=>(await c("backend/skip",{method:"POST"}),e.hizo("salto",l?"Saltó «"+l.t+"»":"Saltó la canción que sonaba",l?{t:l.t}:{}),"Listo: en unos segundos empieza la que sigue."))},
"fuerte"]]),a("hoja-c").firstChild.textContent="Se corta"+(l?" «"+l.t+"»":"")+" para todos los oyentes y empieza "+(W[0]?"«"+W[0].t+"».":"la que sigue.")}let ra=l=>qe(async()=>(await c("queue/"+l.id,{method:"DELETE"}),
e.hizo("quito","Quitó «"+l.t+"» de lo que venía en la radio",{t:l.t}),"«"+l.t+"» ya no viene.")),Ye=(l,z)=>qe(async()=>{let G=(await ae()).filter(Ie=>Ie.l.includes(l.id));if(!G.length)throw $e("Esa lista todavía no\
 tiene canciones.");let ee=l.order==="sequential"?G.slice().sort((Ie,ve)=>Ie.path.localeCompare(ve.path)):es(G),Me=[],Oe=0;if(l.order==="sequential"){let Ie=Fa(await c("playlist/"+l.id+"/queue").catch(()=>[])).map(ve=>G.
find(ea=>ea.id===(ve.id||ve.media&&ve.media.id))).filter(Boolean);Ie.length&&(ee=Ie)}for(let Ie of ee){if(Me.length>=Yr||Oe>=z*60)break;Me.length&&Oe+Ie.s>z*60+420||(Me.push(Ie),Oe+=Ie.s)}await aa({do:"queue",files:Me.map(
Ie=>Ie.path).reverse()}),e.hizo("cola","Puso «"+l.name+"» por "+St(Oe)+" en la radio",{lista:l.name,n:Me.length});let Ne=_e();return"«"+l.name+"» suena "+St(Oe)+" ("+pt(Me.length)+"), "+(Ne?"cuando termine el program\
a en vivo.":"después de "+(Be()||"la que está sonando")+".")}),ie=l=>_t(l%100===59?(l+41)%2400:l),Ue=l=>Dt(Math.floor(l/60)%24,l%60),Ge=l=>{let z=(l.days||[]).map(Number).sort(),G=z.join("");return(!z.length||z.length===
7?"todos los días":G==="12345"?"de lunes a viernes":G==="67"?"sábados y domingos":Wa(z.map(ee=>(z.length>2?Xr:at)[ee-1])))+", "+_t(l.start_time)+" a "+ie(l.end_time)},Qe=l=>{let z=l.schedule_items||[],G={once_per_x_songs:"\
cada "+pt(l.play_per_songs||0),once_per_x_minutes:"cada "+l.play_per_minutes+" minutos",once_per_hour:"una vez por hora"}[l.type];return[G,z.length?Ge(z[0])+(z.length>1?" y "+(z.length-1)+" más":""):G?"":"todo el día"].
filter(Boolean).join(" · ")};function L(l,z){let G=l.filter(Ne=>Ne.is_enabled&&!Ne.is_jingle&&Number(Ne.num_songs)&&/^(default|once_per_hour)$/.test(Ne.type||"default")),ee=[];if(G.some(Ne=>(Ne.type||"default")==="defau\
lt"&&!(Ne.schedule_items||[]).length))return[];G.forEach(Ne=>(Ne.schedule_items||[]).forEach(Ie=>{let ve=ft(Ie.start_time),ea=ft(Ie.end_time);vt(Ie,z)&&ee.push(ea>ve?[ve,ea+1]:[ve,1440]),ea<=ve&&vt(Ie,z-1)&&ee.push([0,ea+
1])}));let Me=[],Oe=0;return ee.sort((Ne,Ie)=>Ne[0]-Ie[0]).forEach(([Ne,Ie])=>{Ne-Oe>3&&Me.push([Oe,Ne]),Oe=Math.max(Oe,Ie)}),1440-Oe>3&&Me.push([Oe,1440]),Me}let we=l=>l.some(([z,G])=>G-z>1435)?"en todo el día":Wa(l.slice(
0,4).map(([z,G])=>"de "+Ue(z)+" a "+Ue(G)));function De(l,z,G){let ee=ht(Ua(e.zona()).d),Me=C.filter(Ne=>Ne!==l||z).map(Ne=>Ne===l?{...l,...z}:Ne),Oe=[];for(let Ne=0;Ne<8&&!Oe.length;Ne++){let Ie=L(C,ee+Ne);Oe=L(Me,ee+Ne).
filter(([ve,ea])=>!Ie.some(([Ke,Le])=>Ke<=ve&&Le>=ea))}return Oe.length?new Promise(Ne=>{w("La radio se quedaría en silencio","<p></p>",[["Hacerlo igual",()=>{s(),Ne(G())}],["Dejarla como está",()=>{s(),Ne(!1)},"fuerte"]]),
a("hoja-c").firstChild.textContent=Qa("Con ese cambio no suena nada "+we(Oe))}):G()}let Je=(l,z)=>{let G=()=>qe(async()=>(await c("playlist/"+l.id,{method:"PUT",json:{is_enabled:z}}),e.hizo("lista",(z?"Encendió":"Apagó")+
" la lista «"+l.name+"»",{lista:l.name,si:z}),z?"«"+l.name+"» ya entra en la radio.":"«"+l.name+"» ya no suena."));if(z&&!Number(l.num_songs)){Z("Primero agrégale canciones.",!0);return}z?G():De(l,{is_enabled:!1},
G)},F=l=>{let z=p("button","cb-emi-sw");return z.setAttribute("role","switch"),z.setAttribute("aria-checked",String(!!l.is_enabled)),z.setAttribute("aria-label","«"+l.name+"» encendida"),z.append(p("i")),z.disabled=x,z.
onclick=()=>Je(l,!l.is_enabled),z},be=0,de=null,le=60,He=()=>!a("el").hidden,r=()=>C.find(l=>l.id===be);function _(l,z){let G=a("el-dice");u(G,l),G.dataset.tono=z?"mal":"bien"}function U(l){be=l,de=null,le=60,_(""),a("el").
hidden=!1,j(!0),E.abrir(v),a("el-c").scrollTop=0,je(),a("el-x").focus({preventScroll:!0}),ae().then(je,()=>{})}function v(){a("el").hidden||(a("el").hidden=!0,be=0,oe(),j(!1),E.cerrar(v),da())}let fe=(l,z,G)=>De(l,{schedule_items:z},
()=>qe(async()=>{let ee={schedule_items:z.map(Oe=>({...Oe,start_date:Oe.start_date||null,end_date:Oe.end_date||null,days:(Oe.days||[]).map(Number)}))};if(z.length||(ee.backend_options=(l.backend_options||[]).filter(Oe=>Oe!==
"interrupt")),await c("playlist/"+l.id,{method:"PUT",json:ee}),((await c("playlist/"+l.id)).schedule_items||[]).length!==z.length)throw $e("La radio no guardó las horas. Intenta otra vez.");return e.hizo("horario","Camb\
ió las horas de «"+l.name+"»: "+(z.length?Wa(z.map(Ge)):"todo el día"),{lista:l.name}),G}));async function he(l,z,G){let ee=new Map;z.filter(Me=>!Me.deCarpeta.includes(l.id)).forEach(Me=>{let Oe=Me.l.filter(Ie=>Ie!==
l.id&&!Me.deCarpeta.includes(Ie)).concat(G?[l.id]:[]),Ne=Oe.sort().join();ee.has(Ne)||ee.set(Ne,{q:Oe,f:[]}),ee.get(Ne).f.push(Me)});for(let{q:Me,f:Oe}of ee.values())await aa({do:"playlist",files:Oe.map(Ne=>Ne.path),playlists:Me}),
Oe.forEach(Ne=>{Ne.l=Me.concat(Ne.deCarpeta.filter(Ie=>!Me.includes(Ie)))})}function je(){let l=r();if(!l||a("el").hidden){!l&&He()&&v();return}let z=a("el-c"),G=z.scrollTop,ee=l.schedule_items||[];u(a("el-t"),l.name),z.
textContent="";let Me=p("p","cb-el-a");Me.append(p("span","",l.is_enabled?"Encendida: entra en la radio":"Apagada: no suena"),F(l)),z.append(Me);let Oe=p("div","cb-el-s");Oe.append(p("h3","","Ponerla ahora por un rato"));
let Ne=p("div","cb-dos");[[30,"Media hora"],[60,"Una hora"]].forEach(([ge,ze])=>{let ke=T(ze,()=>Ye(l,ge));ke.disabled=x||!Number(l.num_songs),Ne.append(ke)}),Oe.append(Ne),l.is_jingle||z.append(Oe);let Ie=p("div","cb-el\
-s");if(Ie.append(p("h3","","Cuándo suena")),l.type!=="default")Ie.append(p("p","cb-nota",Qa("Suena "+Qe(l))));else{let ge=p("div","cb-tres cb-dos-t");if([["Todo el día",()=>{ee.length?w("¿Que suene todo el día?","<p\
>Se le quitan sus horas y entra en la mezcla de siempre.</p>",[["No",s],["Sí",()=>{s(),de=null,fe(l,[],"Ahora suena todo el día.")},"fuerte"]]):(de=null,je())},!ee.length&&!de],["A ciertas horas",()=>{ee.length||(de=de||
la(),je())},!!ee.length||!!de]].forEach(([ze,ke,Xe])=>{let ma=T(ze,ke,"");ma.setAttribute("aria-pressed",String(Xe)),ge.append(ma)}),Ie.append(ge),ee.length){let ze=p("ul","cb-el-h");ee.forEach((ke,Xe)=>{let ma=p("li"),ha=p(
"button","cb-redondo");ha.innerHTML=i.quitar,ha.setAttribute("aria-label","Quitar "+Ge(ke)),ha.disabled=x,ha.onclick=()=>{ee.length===1?w("Es su única hora","<p>Si la quitas, la lista suena todo el día. También puedes a\
pagarla.</p>",[["Dejarla",s],["Que suene todo el día",()=>{s(),fe(l,[],"Ahora suena todo el día.")}]]):fe(l,ee.filter((Ia,Da)=>Da!==Xe),"Listo: ya no suena a esa hora.")};let Ca=Ge(ke);ma.append(p("span","",Ca.charAt(0).
toUpperCase()+Ca.slice(1)),ha),ze.append(ma)}),Ie.append(ze)}de?Ie.append(na(l,ee)):ee.length&&Ie.append(T("Agregar otras horas",()=>{de=la(),je()}))}z.append(Ie);let ve=I?I.filter(ge=>ge.l.includes(l.id)):null,ea=p("div",
"cb-el-s");ea.append(p("h3","","Canciones"+(ve?" ("+ve.length+")":"")));let Ke=p("div","cb-dos"),Le=T("",()=>t(l)),ia=T("",()=>pe(l.id));Le.innerHTML=i.mas+"Agregar",ia.innerHTML=mn.sube+"Subir de mi equipo",Ke.append(Le,
ia),ea.append(Ke);let sa=p("ul","cb-el-m");ve?ve.length?ve.slice(0,le).forEach(ge=>{let ze=p("button","cb-redondo");ze.innerHTML=i.quitar,ze.setAttribute("aria-label","Quitar «"+ge.t+"» de la lista"),ze.disabled=x||ge.
deCarpeta.includes(l.id),ze.onclick=()=>qe(async()=>(await he(l,[ge],!1),e.hizo("quito","Quitó «"+ge.t+"» de la lista «"+l.name+"»",{t:ge.t,lista:l.name}),"«"+ge.t+"» ya no está en esta lista. Sigue guardada en la \
radio.")),sa.append(S(ge,ze))}):sa.append(p("li","cb-vacio","Todavía no tiene canciones.")):sa.append(p("li","cb-vacio","Trayendo sus canciones…")),ea.append(sa),ve&&ve.length>le&&ea.append(T("Ver más",()=>{le+=100,je()})),
z.append(ea);let f=p("p","cb-el-f"),k=T("Cambiar el nombre",()=>o(l),"cb-enlace"),Q=T("Borrar la lista",()=>ce(l),"cb-enlace");f.append(k,Q),z.append(f),z.scrollTop=G}let la=()=>({d:[1,2,3,4,5,6,7],de:"06:00",a:"08:00"});
function na(l,z){let G=p("div","cb-el-n"),ee=p("div","cb-dias");ee.setAttribute("role","group"),ee.setAttribute("aria-label","Qué días"),at.forEach((ia,sa)=>{let f=T(ia.slice(0,2).replace(/^./,k=>k.toUpperCase()),()=>{
de.d=de.d.includes(sa+1)?de.d.filter(k=>k!==sa+1):de.d.concat([sa+1]),f.setAttribute("aria-pressed",String(de.d.includes(sa+1))),Le()},"");f.setAttribute("aria-pressed",String(de.d.includes(sa+1))),f.setAttribute("aria-l\
abel",ia),ee.append(f)});let Me=p("div","cb-dos"),Oe=(ia,sa)=>{let f=p("label","",ia),k=p("input");return k.type="time",k.value=de[sa],k.oninput=k.onchange=()=>{de[sa]=k.value,Le()},f.append(k),f};Me.append(Oe("Empieza",
"de"),Oe("Termina","a"));let Ne=ia=>{let[sa,f]=String(ia||"").split(":").map(Number);return isNaN(sa)||isNaN(f)?null:sa*100+f},Ie=()=>({start_time:Ne(de.de),end_time:Ne(de.a),start_date:null,end_date:null,days:de.d.length===
7?[]:de.d.slice().sort()}),ve=p("p","cb-frase"),ea=p("div","cb-dos"),Ke=T("Guardar",()=>{let ia=Ie();fe(l,z.concat([ia]),Qa("Listo: suena "+Ge(ia))).then(sa=>{sa&&(de=null,je())})},"cb-fuerte"),Le=()=>{let ia=Ie(),sa=de.
d.length?ia.start_time==null||ia.end_time==null?"Elige las dos horas.":ia.start_time===ia.end_time?"Empieza y termina a la misma hora.":"":"Elige al menos un día.";u(ve,sa||Qa("Suena "+Ge(ia)+(ia.end_time<ia.start_time?
" del día siguiente":""))+" Si a esa hora ya suena otra, se turnan."),ve.dataset.tono=sa?"ojo":"",Ke.disabled=x||!!sa};return ea.append(T("Cancelar",()=>{de=null,je()}),Ke),G.append(ee,Me,ve,ea),Le(),G}function ua(l,z,G){
w(l,'<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>',[["Cancelar",s],["Guardar",()=>{let Me=a("nuevo").value.trim();Me&&(s(),G(Me))},"fuerte"]]);let ee=a("nuevo");ee.value=z,ee.focus(
{preventScroll:!0})}let o=l=>ua("Cambiar el nombre",l.name,z=>qe(async()=>(await c("playlist/"+l.id,{method:"PUT",json:{name:z}}),e.hizo("lista","La lista «"+l.name+"» ahora se llama «"+z+"»",{lista:z}),"Ahora se lla\
ma «"+z+"»."))),V=()=>ua("Crear una lista","",l=>qe(async()=>{let z=await c("playlists",{method:"POST",json:{name:l,description:"",type:"default",source:"songs",order:"shuffle",is_enabled:!1,is_jingle:!1,weight:3,include_in_requests:!1,
include_in_on_demand:!1,avoid_duplicates:!0,backend_options:[],schedule_items:[]}});e.hizo("lista","Creó la lista «"+l+"»",{lista:l}),await Ae(!0);let G=C.find(ee=>z&&ee.id===z.id)||C.filter(ee=>ee.name===l).pop();return G&&
U(G.id),"«"+l+"» está creada y apagada. Agrégale canciones y enciéndela."})),ce=l=>{w("¿Borrar esta lista?","<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>",[["Sí, bor\
rarla",()=>{s(),De(l,null,()=>qe(async()=>(await c("playlist/"+l.id,{method:"DELETE"}),e.hizo("borro","Borró la lista «"+l.name+"»",{lista:l.name}),I=null,v(),"La lista «"+l.name+"» se borró.")))}],["No borrarla",s,
"fuerte"]]),a("hoja-c").firstChild.textContent="Se borra «"+l.name+"»"+(Number(l.num_songs)?", con "+pt(Number(l.num_songs)):"")+" y sus horas."},h=!1,q=0,N="",J=0,Y=new Set,Ce=80;function g(l,z){let G=a("eb-dice");u(G,
l),G.dataset.tono=z?"mal":"bien"}function t(l){h=!0,q=l?l.id:0,N="",J=0,Y.clear(),Ce=80,a("eb-q").value="",u(a("eb-t"),l?"Agregar a «"+l.name+"»":"Poner otra"),g(""),a("eb").hidden=!1,j(!0),E.abrir(d),A(),a("eb-l").scrollTop=
0,(e.movil?a("eb-x"):a("eb-q")).focus({preventScroll:!0}),ae(!l).then(A,z=>{z.cerrada?(d(),e.entrar()):g("No se pudieron traer las canciones. Revisa el internet.",!0)})}function d(){a("eb").hidden||(a("eb").hidden=!0,h=!1,
oe(),j(!1),E.cerrar(d))}function S(l,...z){let G=p("li"),ee=p("button","cb-redondo cb-oir"),Me=B&&B.id===l.id,Oe=p("span","cb-emi-c");return ee.innerHTML=Me?i.pausa:i.play,Me&&ee.classList.add("on"),ee.setAttribute("aria\
-label",(Me?"Parar «":"Oír solo tú «")+l.t+"»"),ee.onclick=()=>$(l),Oe.append(p("b","",l.t),p("small","",[l.a,zt(l.s)].filter(Boolean).join(" · "))),G.append(ee,Oe,...z),G}function A(){if(!h)return;let l=a("eb-l"),
z=a("eb-g"),G=l.scrollTop;if(z.textContent=l.textContent="",!I){l.append(p("li","cb-vacio","Trayendo las canciones de la radio…"));return}let ee=C.find(ve=>ve.id===q),Me=ve=>I.filter(ea=>ea.l.includes(ve)).length;[["",
"Todas",I.length]].concat(re().filter(ve=>ve.id!==q).map(ve=>[ve.id,ve.name,Me(ve.id)]).filter(ve=>ve[2])).forEach(([ve,ea,Ke])=>{let Le=T(ea+" "+Ke,()=>{N=ve,Ce=80,l.scrollTop=0,A()},"");Le.setAttribute("aria-pressed",String(
N===ve)),z.append(Le)});let Oe=Pi(a("eb-q").value).split(/\s+/).filter(Boolean),Ne=I.filter(ve=>(!N||ve.l.includes(N))&&Oe.every(ea=>ve.q.includes(ea)));if(Ne.slice(0,Ce).forEach(ve=>{if(ee){let sa=ve.l.includes(ee.id),f=Y.
has(ve.id),k=p("button","cb-redondo cb-emi-mar");k.innerHTML=sa||f?i.bien:i.mas,k.disabled=sa,k.setAttribute("aria-pressed",String(sa||f)),k.setAttribute("aria-label",sa?"Ya está en la lista":(f?"Quitar":"Agregar")+" «"+
ve.t+"»"),k.onclick=()=>{f?Y.delete(ve.id):Y.add(ve.id),A()},l.append(S(ve,k));return}let ea=J===ve.id,Ke=S(ve),Le=Ke.children[1],ia=T("",()=>{J=ea?0:ve.id,A()},"cb-emi-c");if(ia.append(...Le.childNodes),ia.setAttribute(
"aria-expanded",String(ea)),Le.replaceWith(ia),l.append(Ke),ea){let sa=p("div","cb-emi-o"),f=T("Que siga",()=>te(ve),"cb-fuerte"),k=T("Ponerla ya",()=>xe(ve));f.disabled=k.disabled=x,sa.append(f),_e()||sa.append(k),Ke.append(
sa),Ke.dataset.elegida="true"}}),Ne.length>Ce){let ve=p("li");ve.append(T("Ver más",()=>{Ce+=100,A()})),l.append(ve)}Ne.length||l.append(p("li","cb-vacio","No hay ninguna con ese nombre.")),l.scrollTop=G;let Ie=Y.size;u(
a("eb-ok"),ee&&Ie?"Agregar "+Ie:"Listo"),ee?g(Ie?"":"Toca el + de las que quieras."):a("eb-dice").textContent||g("Toca una para ponerla en la radio.")}a("eb-q").oninput=()=>{Ce=80,a("eb-l").scrollTop=0,A()},a("eb-x").onclick=
d,a("eb-ok").onclick=()=>{let l=C.find(G=>G.id===q),z=[...Y].map(G=>I.find(ee=>ee.id===G)).filter(Boolean);d(),l&&z.length&&qe(async()=>(await he(l,z,!0),e.hizo("lista","Agregó "+pt(z.length)+" a la lista «"+l.name+"»",
{lista:l.name,n:z.length}),z.length===1?"«"+z[0].t+"» ya está en la lista.":"Se agregaron "+pt(z.length)+"."))};let B=null;function oe(){let l=B;if(l){B=null,l.a.pause();try{l.g.disconnect()}catch{}l.a.removeAttribute(
"src"),A(),je()}}function $(l){let z=B&&B.id===l.id;if(oe(),z)return;let G=e.motor(),ee=new Audio,Me=G.createGain();G.createMediaElementSource(ee).connect(Me),Me.connect(e.casa()),ee.src="/api/station/"+e.CFG.shortcode+"\
/file/"+l.id+"/play",ee.onended=ee.onerror=()=>{B&&B.a===ee&&oe()},B={id:l.id,a:ee,g:Me},ee.play().catch(()=>{}),A(),je()}let H=0;function X(l,z){let G=new Map;return l&&z.filter(ee=>ee.l.includes(l.id)).forEach(ee=>{let Me=ee.
path.split("/").slice(0,-1).join("/");Me&&G.set(Me,(G.get(Me)||0)+1)}),[...G].sort((ee,Me)=>Me[1]-ee[1]).map(ee=>ee[0])[0]||Zr}function pe(l){H=l||0,a("emi-file").value="",a("emi-file").click()}let Ee=()=>{let l=re().filter(
ee=>!ee.is_jingle);w("Subir música",'<p>Elige a qué lista va. Puedes subir varias a la vez.</p><label>Lista<select id="cb-aqui"></select></label>',[["Cancelar",s],["Elegir las canciones",()=>{let ee=Number(a("aqui").value)||
0;s(),pe(ee)},"fuerte"]]);let z=a("aqui");l.forEach(ee=>{let Me=p("option","",ee.name);Me.value=ee.id,z.append(Me)});let G=p("option","","Ninguna por ahora");G.value=0,z.append(G)};a("emi-file").onchange=()=>{let l=[...a(
"emi-file").files],z=l.filter(ee=>(/^audio\//.test(ee.type)||Kr.test(ee.name))&&ee.size<314572800),G=C.find(ee=>ee.id===H);if(l.length){if(!z.length){Z("Eso no es música que la radio pueda tocar. Prueba con un MP3.",!0);
return}qe(async()=>{let ee=X(G,await ae()),Me=Object.assign([],{nombres:new Set}),Oe=[];for(let[Ie,ve]of z.entries()){let ea=z.length>1?" ("+(Ie+1)+" de "+z.length+")":"",Ke=ve.name.lastIndexOf("."),Le=ve.name.slice(0,Ke).
normalize("NFC").replace(/_+/g," ").replace(/\s+/g," ").trim()||"Canción",ia=ve.name.slice(Ke).toLowerCase(),sa="Subiendo «"+Le.slice(0,60)+"»"+ea,f=Gt(Le)+ia;for(let k=2;I.some(Q=>Q.path===ee+"/"+f)||Me.nombres.has(f);k++)
f=Gt(Le)+"-"+k+ia;Me.nombres.add(f),Z(sa+"…");try{await e.enviar(ve,ee,f,(ze,ke)=>Z(ke||sa+"… "+Math.round(ze*100)+" %"));let k=null;for(let ze=0;ze<6&&!k;ze++)ze&&await Kn(700*ze),k=await e.buscar(ee,f);if(!k)throw new Error(
"no aparece");let Q=String(k.media.title||""),ge=Le.split(/\s+[-–]\s+/);(!Q||Gt(Q.replace(/\.\w{2,5}$/,""))===f.slice(0,-ia.length))&&await c("file/"+k.media.id,{method:"PUT",json:ge.length>1?{title:ge.slice(1).join(" \
- "),artist:ge[0]}:{title:Le}}).catch(()=>{}),Me.push(k.media.id)}catch(k){if(k.cerrada)throw k;Oe.push(ve.name)}}if(!Me.length)throw $e("No se pudo subir. Revisa el internet e intenta otra vez.");let Ne=(await ae(!0)).filter(
Ie=>Me.includes(Ie.id));return G&&await he(G,Ne,!0),e.mesa().refrescar(),e.hizo("subio","Subió "+pt(Me.length)+(G?" a la lista «"+G.name+"»":""),{n:Me.length,lista:G?G.name:""}),(Me.length===1?"«"+(Ne[0]?Ne[0].t:"La \
canción")+"» ya está en la radio":"Ya están en la radio "+pt(Me.length))+(G?", en «"+G.name+"».":".")+(Oe.length?" No se pudo con "+pt(Oe.length)+".":"")})}};function me(){if(e.yo().fase!=="lista"){w("Estás al aire",
"<p>Para reiniciar la radio, termina primero tu programa.</p>",[["Entendido",s,"fuerte"]]);return}let l=_e();w("¿Reiniciar la radio?","<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segun\
dos y vuelve sola con su programación.</p>"+(l?"<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>":""),[["No, dejarla",s],["Sí, reiniciarla",()=>{s(),qe(async()=>{Re("Reiniciando la rad\
io…"),await c("restart",{method:"POST"}),e.hizo("reinicio","Reinició la radio"),await Kn(4e3);for(let z=0;z<12;z++){let G=await c("status").catch(()=>null);if(G&&G.backendRunning&&G.frontendRunning)return"La radio ya \
volvió. Dale unos segundos y debe sonar.";await Kn(2500)}throw $e("La radio todavía no responde. Espera un minuto y mira otra vez.")})},"fuerte"]])}let se=()=>!a("el").hidden||!a("eb").hidden,Ze=l=>{let z=Ua(e.zona(),new Date(
l*1e3));return Dt(Math.floor(z.m/60),z.m%60)};function oa(){let l=Pe(),z=_e(),G=Date.now()/1e3;u(a("emi-t"),z==="yo"?"Tú, en vivo":l?l.t:"Mirando qué suena…"),u(a("emi-a"),z==="yo"?"La programación espera a que termi\
nes":l?[l.a,z?"en vivo":l.de?"de «"+l.de+"»":""].filter(Boolean).join(" · "):"");let ee=l&&!z?l.s:0,Me=ee?Math.max(0,Math.min(ee,G-l.en)):0,Oe=a("emi-pr");Oe.parentNode.hidden=!ee,Oe.style.transform=`scaleX(${ee?Me/ee:
0})`,u(a("emi-r1"),ee?zt(Me):""),u(a("emi-r2"),ee?zt(ee):""),a("emi-r1").parentNode.hidden=!ee;let Ne=a("emi-vivo");Ne.hidden=!z,z&&u(Ne,z==="yo"?"Lo que pongas aquí suena cuando termines. Para poner música en tu program\
a, usa «Música».":"Está transmitiendo "+z+". Lo que pongas aquí suena cuando termine."),a("emi-salta").hidden=!!z;let Ie=e.np()&&e.np().listeners&&e.np().listeners.current||0;a("emi-n").hidden=!Ie,u(a("emi-n"),Ie===
1?"1 oyente":Ie+" oyentes"),a("emi-salta").disabled=a("emi-pon").disabled=x||m!=="lista"}function da(){let l=a("emi-dice"),z=a("p-radio");if(z.dataset.e=m==="cargando"&&C.length?"lista":m,l.textContent="",m==="cerrada"){
l.append(p("p","cb-aviso","Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí."));let G=p("a","cb-fuerte","Entrar al panel");G.href="/login",G.target="_blank",G.rel="noopener",l.append(G,T(
"Ya entré",()=>{m="nada",Ae(!0)}))}else if(m==="error")l.append(p("p","cb-aviso","No se pudo hablar con la radio. Revisa el internet."),T("Intentar otra vez",()=>{m="nada",Ae(!0)}));else if(m==="cargando"&&!C.length)l.append(
p("p","cb-aviso","Mirando cómo está la radio…"));else if(ne){let G=p("p","cb-aviso",ne.t);G.dataset.tono=ne.mal?"mal":"bien",l.append(G)}else if(Se){let G=p("p","cb-aviso","La radio está apagada: no suena.");G.dataset.
tono="mal",l.append(G,T("Encenderla",me,"cb-fuerte"))}oa(),(m==="lista"||C.length)&&(Sa(),wa(),Ta()),je(),A()}function Sa(){let l=a("emi-cola");if(l.textContent="",!W.length){l.append(p("li","cb-vacio","La radio está eli\
giendo lo que sigue."));return}let z=_e();W.forEach(G=>{let ee=p("li"),Me=p("span","cb-emi-c");if(Me.append(p("b","",G.t),p("small","",[G.a,G.de?"«"+G.de+"»":G.pedida?"la pidió un oyente":"la pusiste tú"].filter(Boolean).
join(" · "))),ee.append(p("time","",G.va?"Enseguida":G.en&&!z?Ze(G.en):"Después"),Me),!G.va&&G.id){let Oe=p("button","cb-redondo");Oe.innerHTML=i.quitar,Oe.disabled=x,Oe.setAttribute("aria-label","Quitar «"+G.t+"»"),
Oe.onclick=()=>ra(G),ee.append(Oe)}l.append(ee)})}function wa(){let l=Ua(e.zona()),z=a("emi-dias"),G=a("emi-prog");if(z.dataset.de!==l.d+ue){z.dataset.de=l.d+ue,z.textContent="";for(let Le=0;Le<7;Le++){let ia=it(l.d,Le),
sa=T(Le===0?"Hoy":Le===1?"Mañana":at[Tt(ia)-1].replace(/^./,f=>f.toUpperCase()),()=>{ue=Le,wa()},"");sa.setAttribute("aria-pressed",String(Le===ue)),z.append(sa)}}let ee=ht(l.d)+ue,Me=[];C.filter(Le=>Le.is_enabled&&!Le.
is_jingle&&Number(Le.num_songs)).forEach(Le=>(Le.schedule_items||[]).forEach(ia=>{let sa=ft(ia.start_time),f=ft(ia.end_time);vt(ia,ee)&&Me.push({l:Le,p:sa,q:f,x:ia}),f<sa&&f>0&&vt(ia,ee-1)&&Me.push({l:Le,p:0,q:f,x:ia,sigue:!0})})),
Me.sort((Le,ia)=>Le.p-ia.p||Le.q-ia.q),G.textContent="";let Oe=Me.length;if(ue===0)for(let Le=Me.length-1;Le>=0;Le--)Me[Le].q>Me[Le].p&&l.m>=Me[Le].q+1&&Me.splice(Le,1);Me.forEach(({l:Le,p:ia,q:sa,x:f,sigue:k})=>{let Q=D(
Le),ge=ue===0&&l.m>=ia&&(l.m<sa||sa<ia),ze=T("",()=>Q?e.misProgramas():U(Le.id),"cb-emi-p"),ke=p("span","cb-emi-c");ke.append(p("b","",Le.name),p("small","",(Q?"Tu programa":k?"Sigue desde anoche, hasta las "+ie(rn(sa)):
"Hasta las "+ie(f.end_time))+(ge?" · ahora":""))),ze.append(p("time","",k?"12:00 a. m.":_t(f.start_time)),ke),ze.insertAdjacentHTML("beforeend",mn.ve);let Xe=p("li");ge&&(Xe.dataset.ya="true"),Xe.append(ze),G.append(Xe)}),
Me.length||G.append(p("li","cb-vacio",Oe?"Hoy ya no queda nada a una hora fija.":"Ese día no hay nada a una hora fija."));let Ne=re().filter(Le=>Le.is_enabled&&Number(Le.num_songs)&&!(Le.schedule_items||[]).length),Ie=Ne.
filter(Le=>Le.type==="default"&&!Le.is_jingle).map(Le=>"«"+Le.name+"»"),ve=Ne.filter(Le=>Le.type!=="default"||Le.is_jingle).map(Le=>"«"+Le.name+"» "+Qe(Le)),ea=L(C,ee),Ke=a("emi-resto");Ke.dataset.tono=ea.length?"ojo":
"",u(Ke,[ea.length?Qa("No hay ninguna lista "+we(ea))+" La radio se queda en silencio.":Ie.length?(Oe?"El resto del día ":"Todo el día ")+(Ie.length>1?"se mezclan ":"suena ")+Wa(Ie)+".":"",ve.length?Qa((ea.length||Ie.length?
"También ":"Entre canciones ")+(ve.length>1?"suenan ":"suena ")+Wa(ve)):""].filter(Boolean).join(" "))}function Ta(){let l=a("emi-l");l.textContent="",re().sort((z,G)=>Number(G.is_enabled)-Number(z.is_enabled)||z.name.localeCompare(
G.name,"es")).forEach(z=>{let G=p("li"),ee=T("",()=>U(z.id),"cb-emi-n"),Me=Qe(z);ee.append(p("b","",z.name),p("small","",[pt(Number(z.num_songs)||0),z.total_length?St(z.total_length):"",z.is_enabled?Me:"apagada"].filter(
Boolean).join(" · "))),G.dataset.si=String(!!z.is_enabled),G.append(ee,F(z)),l.append(G)})}a("emi-salta").onclick=Te,a("emi-pon").onclick=()=>t(),a("emi-nueva").onclick=V,a("emi-sube").onclick=Ee,a("emi-reinicia").onclick=
me,a("emi-ya").onclick=()=>e.aReportes(),a("el-x").onclick=a("el-ok").onclick=v,["el","eb"].forEach(l=>a(l).addEventListener("click",z=>{z.target===a(l)&&(l==="el"?v:d)()})),setInterval(()=>{document.hidden||!e.seVe()||(oa(),
Date.now()-K>12e3&&m==="lista"&&!x&&!se()&&(K=Date.now(),Ae(Math.random()<.2)))},1e3),document.addEventListener("visibilitychange",()=>{!document.hidden&&m==="cerrada"&&e.seVe()&&(m="nada",Ae(!0))});let ya=l=>Math.floor(
Date.parse(l)/1e3)||null,Ra=l=>new Date(l*1e3).toISOString();async function Oa(l,z){if(l==="historial")return Fa(await c("history?start="+encodeURIComponent(Ra(Number(z.desde)||0))+"&end="+encodeURIComponent(Ra(Number(z.
hasta)||Date.now()/1e3)))).map(G=>Object.assign(R(G.song),{cuando:G.played_at,dura:G.duration||0,lista:G.playlist||"",locutor:G.streamer||"",antes:G.listeners_start||0,despues:G.listeners_end||0}));if(l==="transmisiones"){
let[G,ee]=await Promise.all([c("streamers/broadcasts?per_page=300"),c("files?searchPhrase=10_Programas").catch(()=>[])]),Me=new Map(Fa(ee).map(Oe=>[String(Oe.path).split("/").pop(),Oe]));return Fa(G).map(Oe=>{let Ne=ya(Oe.
timestampStart),Ie=Oe.recording&&Me.get(Oe.recording.path.split("/").pop()),ve=Ie&&!/^stream[\s_]+\d/i.test(Ie.title||"")?R(Ie):null;return{id:Oe.id,desde:Ne,hasta:Oe.timestampEnd?ya(Oe.timestampEnd):null,t:ve?ve.t:"",a:ve?
ve.a:"",s:Oe.streamer&&Oe.streamer.display_name||"",archivo:Ie?Ie.id:null,programa:null}})}if(l==="oir"&&Number(z.archivo))return e.oirPrograma(Number(z.archivo));throw Object.assign(new Error("no"),{motivo:"no"})}return{
abrir:()=>{ue=0,m!=="lista"||Date.now()-K>4e3?Ae(!0):da()},trae:Oa,abierta:se,tecla:l=>l.key!=="Escape"?!1:a("eb").hidden?a("el").hidden?!1:(v(),!0):(d(),!0),_:()=>({e:m,cola:W,listas:C.map(l=>({id:l.id,n:l.name,si:l.is_enabled,
h:(l.schedule_items||[]).length,c:l.num_songs,o:l.backend_options})),todas:I?I.length:0,aviso:ne,ocupado:x,una:be})}}var Ot="audio/webm;codecs=opus",Ii=[1e3,2e3,4e3,8e3,15e3],as=600*1e3,Bi=1600,ts=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,pa={mic:'<\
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
e=Math.max(0,Math.floor(e));let a=Math.floor(e/3600),i=Math.floor(e/60)%60,w=e%60;return(a?a+":":"")+String(i).padStart(2,"0")+":"+String(w).padStart(2,"0")},ns=e=>(e/1048576<10?(e/1048576).toFixed(1).replace(".",","):Math.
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
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${pa.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${pa.atras}</button>
      <div class="cb-a-dos">${ki(pa)}${go(pa)}</div>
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
</dd></dl>`]});function Ui({CFG:e,letras:a,donde:i,limpiarTitulo:w,movil:s}){let j=document.getElementById("webdj-original");j&&(j.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let c=document.createElement(
"div");c.innerHTML=os(a,e).trim(),i.insertAdjacentElement("afterbegin",c.firstChild);let b=document.getElementById("cb"),u=n=>document.getElementById("cb-"+n),p={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{p=Object.assign(p,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in p&&(s?p.microfono=p.mic:p.mic&&p.vol>130&&(p.vol=100),delete p.mic);let T=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(p))}catch{}},m="lista",W=!1,C=!1,I=!1,Se=0,ue=0,ne=null,O=null,K=null,x=!1,R=0,y=0,D=0,re=0,Ae=0,ae=!1,Z=null,qe=null,$e=!1,Re=null,aa=null,_e=null,Pe=null,Be=!1,te=-99,xe="",Te=null,ra,Ye,ie,Ue,
Ge,Qe,L,we,De,Je,F,be,de,le=null,He=null,r=!1,_=!1,U,v=p.microfono||"",fe=0,he=0,je=!1,la=!1,na="",ua=0,o=new Set,V=new Float32Array(1024);function ce(){if(!Te){Te=new(window.AudioContext||window.webkitAudioContext);let n=ca=>{
let ba=Te.createGain();return ba.gain.value=ca,ba},M=()=>{let ca=Te.createDynamicsCompressor();return ca.threshold.value=-3,ca.knee.value=0,ca.ratio.value=20,ca.attack.value=.002,ca.release.value=.2,ca};ra=n(1),Ye=n(1),ie=
n(0),Ue=M(),Ge=Te.createMediaStreamDestination();try{Ge.channelCount=2}catch{}ra.connect(Ye),Ye.connect(Ue),Ue.connect(Ge),Qe=n(p.vol/100),Je=n(1),L=Te.createBiquadFilter(),L.type="highpass",L.frequency.value=80,we=Te.createDynamicsCompressor(),
we.threshold.value=-26,we.knee.value=14,we.ratio.value=3,we.attack.value=.005,we.release.value=.25,F=Te.createAnalyser(),F.fftSize=1024,de=Te.createAnalyser(),de.fftSize=256,de.smoothingTimeConstant=.72,Qe.connect(F),Qe.
connect(de);let P=va.conectar({ctx:Te,G:n,maestro:ra});De=P.entra,P.sale.connect(Je),Je.connect(ra);let ye=O=La.conectar({ctx:Te,voz:P.oreja,G:n,limitador:M});P.sonidos.connect(ye),P.oreja.connect(ie);let Ve=n(1);Ve.connect(
ye),Pe={ctx:Te,bus:Ye,casa:ye,maestro:ra,intimo:ie,musica:Ve,G:n,limitador:M},h(),be=Te.createAnalyser(),be.fftSize=512,Ue.connect(be),ga.conectar({ctx:Te,maestro:ra,casa:Ve,G:n});let Fe=Te.createConstantSource();Fe.offset.
value=0,Fe.connect(ra),Fe.start(),setTimeout(va.son.preparar,s?600:1500)}return Te.state!=="running"&&Te.resume().catch(()=>{}),Te}function h(){if(Te){try{Qe.disconnect(L)}catch{}try{Qe.disconnect(De)}catch{}L.disconnect(),
we.disconnect(),p.modo==="mesa"?Qe.connect(De):(Qe.connect(L),L.connect(we),we.connect(De))}}let q=()=>(p.modo!=="mesa"||Aa.dentro().length>0)&&!La.sinEco(),N=(n,M,P=.02)=>{Te&&n.gain.setTargetAtTime(M,Te.currentTime,P)};
async function J(n){if(r)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return xa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;r=!0,ce(),ka(),
!je&&!n&&xa("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let M=setTimeout(()=>{r=!1,ka(),xa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del to\
do, vuelve a abrirlo y entra otra vez.","mal")},9e3),P=p.modo!=="mesa",ye={echoCancellation:q(),noiseSuppression:P,autoGainControl:P,channelCount:{ideal:P?1:2}};await S();let Ve=A();Ve?ye.deviceId={exact:Ve.id}:v&&(ye.deviceId=
{exact:v});try{let Fe;try{Fe=await navigator.mediaDevices.getUserMedia({audio:ye})}catch(qa){if(!ye.deviceId||!/NotFound|Overconstrained/.test(qa.name))throw qa;v="",delete ye.deviceId,Fe=await navigator.mediaDevices.getUserMedia(
{audio:ye})}!s&&!ye.deviceId&&(await S(),Ve=A(),Ve&&g(Fe.getAudioTracks()[0].label)!==Ve.n&&(Fe.getTracks().forEach(qa=>qa.stop()),Fe=await navigator.mediaDevices.getUserMedia({audio:Object.assign(ye,{deviceId:{exact:Ve.
id}})})));let ca=oe();return Y(),le=Fe,He=Te.createMediaStreamSource(Fe),He.connect(Qe),U=Te.createAnalyser(),U.fftSize=1024,He.connect(U),fe=Date.now(),he=0,Fe.getAudioTracks()[0].addEventListener("ended",()=>{le===Fe&&
(Y(),La.cerrado(),xa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),ka(),m==="graba"&&!x&&ja.corte(),m!=="lista"&&Ce())}),me=Date.now(),Ee=-99,ca!==oe()&&(_=!1),await B(),!0}catch(Fe){let ca=Fe&&Fe.
name;return xa(ca==="NotAllowedError"||ca==="SecurityError"?s?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. To\
ca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":ca==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":ca==="NotReadableError"?"Otro programa e\
stá usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(M),r=!1,ka()}}function Y(){if(He){try{He.disconnect()}catch{}
He=null}if(le){let n=le;le=null,n.getTracks().forEach(M=>M.stop())}}function Ce(){setTimeout(()=>{!le&&m!=="lista"&&J().then(n=>{n||Ce()})},2500)}let g=n=>n.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,
"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),t=[],d=0;async function S(){let n=[];try{n=await navigator.mediaDevices.enumerateDevices()}catch{}La.leer(n),n=n.filter(P=>P.kind==="audioinput"&&P.label);let M=n.
find(P=>P.deviceId==="default");t=n.filter(P=>P.deviceId&&!/^(default|communications)$/.test(P.deviceId)).map(P=>({id:P.deviceId,n:g(P.label),raro:ts.test(P.label),equipo:!!M&&M.label.endsWith(P.label)})),t.sort((P,ye)=>P.
raro-ye.raro||ye.equipo-P.equipo)}let A=()=>t.find(n=>n.id===v)||(s?null:t[0])||null;async function B(){if(await S(),!t.length)return;let n=u("cual");n.textContent="";let M=(ye,Ve)=>{let Fe=document.createElement("option");
Fe.value=ye,Fe.textContent=Ve,n.appendChild(Fe)};s&&M("","El de este equipo"),t.forEach(ye=>M(ye.id,ye.n+(ye.equipo?" (el de este equipo)":ye.raro?" · programa, no micrófono":"")));let P=le&&!s&&t.find(ye=>ye.n===oe());
n.value=(P||A()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{La.antes(),clearTimeout(d),d=setTimeout(async()=>{await S(),await B(),
La.cambio()},250)});let oe=()=>le?g(le.getAudioTracks()[0].label):"",$=!1,H=(n,M)=>{na=n,$=!!M,ua=Date.now()+7e3,xa(n,"ojo")};async function X(){if(je||s||m!=="lista")return;je=!0;let n=oe(),M=v;o.add(n),xa(`«${n}» no d\
a sonido. Pruebo otro micrófono…`,"ojo");let P=new Set([n]);for(let{id:ye,n:Ve}of t.slice())if(!(P.has(Ve)||!le||m!=="lista")&&(P.add(Ve),v=ye,!!await J())){for(let Fe=0;Fe<14&&!he;Fe++)await new Promise(ca=>setTimeout(
ca,100));if(he){je=!1,H(`«${n}» no da sonido, así que puse «${Ve}». Habla para probarlo.`),La.abierto();return}o.add(Ve)}le&&m==="lista"&&(v=M,await J()),je=!1,la=!0}let pe=0,Ee=-99,me=0,se=0,Ze=0,oa=0,da=0,Sa=()=>{
F.getFloatTimeDomainData(V);let n=0,M=0;for(let P of V){n+=P*P;let ye=Math.abs(P);ye>M&&(M=ye)}return M>.985&&(se=Date.now()),10*Math.log10(n/V.length+1e-10)};function wa(n){if(le){U.getFloatTimeDomainData(V);for(let M of V)
if(M>1e-5||M<-1e-5){!he&&p.microfono!==v&&(p.microfono=v,T()),he=n;return}}}setInterval(()=>{if(!Te)return;let n=Date.now();m!=="lista"&&Te.state!=="running"&&n-pe>1200&&(pe=n,La.revisar(),Te.resume().catch(()=>{}),xa("E\
l sonido se detuvo. Lo estoy encendiendo otra vez…","mal"));let M=m==="graba",P=M&&ja.enPausa(),ye=Be=Aa.medir(),Ve=Aa.privado(),Fe=m==="lista"?"":Aa.nombres(),ca=[m,x,!!le,P].join();if(ca!==xe&&(xe=ca,Aa.cambio()),ye&&
!K&&lt.habla(),!le){te=-99,ga.nivelar(ye),va.son.nivelar(ye),ot.voz(!1),b.style.setProperty("--n",0),M&&!r&&xa(P?"En pausa: no se está grabando nada.":"Se graba sin tu voz. Toca el círculo para abrir tu micrófono.","o\
jo");return}let ba=te=Sa();wa(n);let qa=n-Math.max(he,fe);M&&s&&!x&&!P&&!r&&he&&qa>2e3&&ja.corte(),!he&&qa>1500&&!la&&!je&&!s&&m==="lista"&&X(),Ee=Math.max(Ee-1.1,ba),ba>-52&&(me=n),ba>-38&&(Ze=n,_=!0);let _a=!x&&n-Ze<900;
_a&&!K&&lt.habla(),ga.nivelar(_a||ye),va.son.nivelar(_a||ye),ot.voz(!x&&ba>-38),La.vigilar(n),b.style.setProperty("--n",Math.max(0,Math.min(1,(ba+58)/46)).toFixed(2));let Na=String(x&&m!=="lista"&&n-Ze<700);b.dataset.habla!==
Na&&(b.dataset.habla=Na);let et=x&&m==="aire"&&G<.01&&!ga.cancion()&&!ga.separador()&&!va.son.suenan();et||(da=n),!(Ie||r||je||n-oa<700)&&(oa=n,P?xa("En pausa: no se está grabando nada.","ojo"):x?xa(n<ua&&$?na:Ve?M?"Hab\
lan entre ustedes: no se graba lo que dicen.":"Hablan entre ustedes: los oyentes no los oyen.":Fe?"Tu micrófono está cerrado. Se oye a "+Fe+(ga.cancion()?" y la música.":"."):ga.cancion()?"Micrófono cerrado: solo se o\
ye la música.":va.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":et?"Micrófono cerrado y sin música: la radio está en silencio.":M?"Micrófono cerrado: tu voz no se graba.":"Micrófono cerrado: los oyentes no\
 te escuchan.",n-da>4e3&&!Fe&&!Ve?"mal":"ojo"):qa>2500&&!(s&&he)?xa(he?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene\
 un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):n<ua&&($||!_)?xa(na,"ojo"):n-me>3500?xa(m==="lista"?"Habla para probarlo: todavía no te oigo. Si ya está\
s hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):n-se<1800?xa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Ee<-34?xa("Se oye bajito. Ac\
ércate o sube el volumen del micrófono.","ojo"):m==="volviendo"?xa("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):xa(m==="aire"?"Te están oyendo bien.":M?"Se está grabando bien.":ja.para()===
"grabar"?"Se oye bien. Cuando quieras, empieza a grabar.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Ta=u("fuego"),ya=Ta.getContext("2d"),Ra=new Uint8Array(128),Oa=window.matchMedia&&matchMedia("(pref\
ers-reduced-motion: reduce)").matches,l=0,z=0,G=0,ee=u("nivel"),Me=new Float32Array(72);function Oe(){let n=Ta.clientWidth||260,M=Math.min(window.devicePixelRatio||1,2);l=n,Ta.width=Ta.height=Math.round(n*M),ya.setTransform(
M,0,0,M,0,0)}function Ne(n){if(requestAnimationFrame(Ne),document.hidden||n-z<32)return;z=n,(!l||Ta.clientWidth!==l)&&Oe();let M=l/2,P=l*.315,ye=!!(Te&&le),Ve=m==="aire";ye&&de.getByteFrequencyData(Ra),ya.clearRect(0,0,l,
l),ya.lineCap="round";for(let Fe=0;Fe<72;Fe++){let ca=Math.abs((Fe+36)%72-36)/36,ba=ye?Math.pow(Ra[2+Math.floor(ca*58)]/255,1.5):0,qa=Oa?.05:.05+.035*Math.sin(n/700+Fe*.7);Me[Fe]+=(Math.max(ba,qa)-Me[Fe])*.38;let _a=Fe/72*
Math.PI*2+Math.PI/2,Na=3+Me[Fe]*l*.15,et=Math.cos(_a),ut=Math.sin(_a);ya.strokeStyle=x?"rgba(180,160,200,.35)":`hsla(${8+Me[Fe]*42},100%,${46+Me[Fe]*24}%,${ye?.95:.4})`,ya.lineWidth=l*.0135,ya.beginPath(),ya.moveTo(M+et*
P,M+ut*P),ya.lineTo(M+et*(P+Na),M+ut*(P+Na)),ya.stroke()}if(Te){be.getFloatTimeDomainData(V);let Fe=0;for(let ca=0;ca<512;ca++){let ba=Math.abs(V[ca]);ba>Fe&&(Fe=ba)}G=Math.max(Fe,G*.9),ee.style.transform=`scaleX(${Math.
min(1,Math.pow(G,.6)).toFixed(3)})`}if(Ve||m==="graba"&&!ja.enPausa()){let Fe=.5+.5*Math.sin(n/420);ya.strokeStyle=`rgba(${Ve?"255,70,20":"251,238,214"},${.25+Fe*.35})`,ya.lineWidth=2,ya.beginPath(),ya.arc(M,M,P-5,0,7),ya.
stroke()}}requestAnimationFrame(Ne);let Ie=null,ve=null,ea=n=>b.querySelectorAll("[data-grabarme]").forEach(M=>za(M,n));function Ke(){if(Ie||m!=="lista")return;if(ve){ve.pause(),ve=null,ka();return}if(!le||!window.MediaRecorder)
return;let n=MediaRecorder.isTypeSupported(Ot)?Ot:"",M=new MediaRecorder(Ge.stream,n?{mimeType:n}:{}),P=[];Ie=M;let ye=6,Ve=()=>{ea(ye?"Habla ahora… "+ye:"Un momento…"),xa("Grabando tu prueba. Solo la oyes tú.","bie\
n"),ye-- >0?setTimeout(Ve,1e3):M.stop()};M.ondataavailable=Fe=>{Fe.data.size&&P.push(Fe.data)},M.onstop=()=>{Ie=null;let Fe=URL.createObjectURL(new Blob(P,{type:M.mimeType})),ca=new Audio(Fe);ve=ca,La.por(ca),ca.onended=
ca.onpause=()=>{URL.revokeObjectURL(Fe),ve===ca&&(ve=null),ka()},ca.play().catch(()=>{ve=null,ka()}),ka()},M.start(),Ve()}let Le=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+e.shortcode+"/",
ia=(n,M)=>JSON.stringify({type:"hello",data:{mime:Ot,user:n.u,password:n.p,audio:{channels:2,bitrate:M}}});function sa(n,M){let P=String(n&&n.reason||"");return/auth/i.test(P)?{clave:!0,t:"La emisora no aceptó esa clave.\
 Recuerda: la de locutor no es la del panel."}:/hello/i.test(P)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(P)?{t:"Ya hay alguien al aire. Espera a que termine y vuel\
ve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:M?"La emisora cortó la conexión"+(P?" («"+P+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve\
 a intentar."}}let f=()=>{let n=u("usuario").value.trim(),M=u("clave").value;return n&&M?{u:n,p:M}:null};function k(){let n=f();if(!n)return kt("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let M=u(
"comprobar");return M.disabled=!0,M.textContent="Comprobando…",kt(""),new Promise(P=>{let ye=!1,Ve=!1,Fe=0,ca=(qa,_a,Na)=>{Ve||(Ve=!0,clearTimeout(Fe),M.disabled=!1,M.textContent="Comprobar la clave",$e=qa,kt(_a,Na),qa&&
Q(n),ka(),P(qa))},ba;try{ba=new WebSocket(Le(),"webcast")}catch{ca(!1,"No se pudo llegar a la emisora.","mal");return}Fe=setTimeout(()=>{try{ba.close()}catch{}ca(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),
ba.onopen=()=>{ye=!0,ba.send(ia(n,128)),setTimeout(()=>{ba.readyState===1&&(ca(!0,"Clave correcta. No salió nada al aire.","bien"),ba.close(1e3))},Bi)},ba.onclose=qa=>{let _a=sa(qa,ye);ca(!1,_a.t,"mal")}})}function Q(n){
if(p.usuario=n.u,T(),$e=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:n.u,password:n.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}
async function ge(){if(m==="graba")return ja.terminar();if(m==="lista"&&ja.para()==="grabar")return ja.empezar();if(m!=="lista")return Ja();if($a(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Ot))return $a(/iPhone|iPad/.
test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(ce(),!u("titulo").value.trim())return $a(
"Ponle nombre a tu programa.","titulo");if(!f())return $a("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");lt.sostener();let n=M=>(lt.soltar(),$a(M));if(!le){if(!await J())return n("Primero hay q\
ue abrir el micrófono.");La.abierto()}if(ve&&ve.pause(),Re&&Re.live&&Re.live.is_live&&(await Ct(),Re&&Re.live&&Re.live.is_live))return n("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar\
.");Ka(C),_||x?ma():ke()}function ze(){Ka(!1),C&&le&&(Y(),La.cerrado())}function ke(n=ma,M="Salir así"){let P=0,ye=Ve=>()=>{clearInterval(P),Ga(),Ve()};wt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono.\
 En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",ye(()=>$a("Elige otro micrófono y habla para probarlo.","cual"))],[M,ye(n)]]),P=setInterval(()=>{u("hoja").hidden?
clearInterval(P):_&&ye(n)()},150)}let Xe=0;function ma(){let n=x?5:3;m="conectando",ga.cerrar(),Ha("mic"),ka(),window.scrollTo(0,0);let M=()=>wt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${n+1}</p><p>${x?"<\
b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(x?[["Abrir mi micrófono",()=>{C=!1,Ka(!1),M()}]]:[]).concat([["To\
davía no",()=>{clearTimeout(Xe),lt.soltar(),m="lista",ze(),Ga(),ka()}]]));M();let P=()=>{let ye=u("cuenta");if(ye&&(ye.textContent=n),n-- >0){Xe=setTimeout(P,1e3);return}Ut=u("mic"),Ga(),qe=f(),R=0,y=0,D=0,Ae=0,ae=!1,ha()};
P()}function ha(){clearTimeout(re),re=0;let n=Number(p.kbps)||128,M={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};Z=M,ka();try{M.ws=new WebSocket(Le(),"webcast")}catch{return Ia(M,null)}let P=setTimeout(()=>{if(!M.abierto){
try{M.ws.close()}catch{}Ia(M,null)}},12e3);M.ws.onopen=()=>{if(clearTimeout(P),M.abierto=!0,Z!==M){M.ws.close(1e3);return}M.ws.send(ia(qe,n)),M.rec=new MediaRecorder(Ge.stream,{mimeType:Ot,audioBitsPerSecond:n*1e3}),M.rec.
ondataavailable=ye=>{ye.data.size&&M.ws.readyState===1&&M.ws.send(ye.data)},M.rec.start(1e3),setTimeout(()=>{Z===M&&M.ws.readyState===1&&Ca(M)},Bi)},M.ws.onclose=ye=>{clearTimeout(P),Ia(M,ye)}}function Ca(n){n.seguro=!0;
let M=m==="volviendo";if(m="aire",D=0,R||(R=Date.now()),Q(qe),kt(""),Nt(),!M){Ji(),bt(),p.emisiones=[{en:Date.now(),t:p.titulo,h:p.habla}].concat(p.emisiones||[]).slice(0,80),T();try{history.pushState({afCabina:1},"")}catch{}}
bn(),ga.alDia(),ka(),setTimeout(Ct,4e3),va.son.alistarFondo()}function Ia(n,M){if(n.fin)return;if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}if(Z!==n||(Z=null,W))return;let P=sa(M,n.abierto);if(!R||
P.clave){We(!!R?P.t:""),P.clave&&($e=!1,kt(P.t,"mal")),$a(P.t,P.clave?"clave":"");return}if(K&&(K.cayo=!0),m="volviendo",ae=!1,D||(D=Date.now(),y=0),Date.now()-D>as&&!K){We("Se perdió la conexión y no se pudo volver.");
return}re=setTimeout(ha,Ii[Math.min(y++,Ii.length-1)]),ka()}window.addEventListener("online",()=>{m==="volviendo"&&!Z&&!W&&(clearTimeout(re),ha())});function Da(){clearTimeout(re),re=0;let n=Z;if(Z=null,W=!0,D=0,m="volvi\
endo",ae=!1,n){if(n.fin=!0,n.rec&&n.rec.state!=="inactive")try{n.rec.stop()}catch{}try{n.ws.close(1e3)}catch{}}ka()}function Ba(){W=!1,y=0,Ka(!0),ha()}function Ja(){if(m==="conectando"){We("");return}wt("¿Terminar la tra\
nsmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ga],["Sí, terminar",()=>{Ga(),N(Ye,0,.25),setTimeout(()=>{We("fin"),N(Ye,1)},900)},"fuerte"]])}function We(n){ct.porque(n==="fin"?"":n),Aa.
privado()&&Aa.secreto(!1),clearTimeout(re),clearTimeout(Xe),re=0;let M=R?(Date.now()-R)/1e3:0,P=Z;if(Z=null,qe=null,M&&p.emisiones&&p.emisiones[0]&&(p.emisiones[0].fin=Date.now(),T()),P){if(P.fin=!0,P.rec&&P.rec.state!==
"inactive")try{P.rec.stop()}catch{}try{P.ws.close(1e3)}catch{}}W=!1,lt.soltar(),m="lista",R=0,M&&(C=!1),ze(),M&&(ga.callar(),va.acabo()),aa&&(aa.release().catch(()=>{}),aa=null);let ye=Zi();try{history.state&&history.state.
afCabina&&history.back()}catch{}ka(),Ct(),M&&ye.then(Ve=>{_e=Ve,wt(n==="fin"?"Programa terminado":"Se cortó el programa",`<p>${n==="fin"?"Gracias por servir. La radio ya sigue con su programación.":n}${M>15?" Lo que sa\
lió al aire queda guardado en «Mis programas».":""}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Vi(M)}</dd>${Ae?`<dt>Máximo de oyentes</dt><dd>${Ae}</dd>`:""}${Ve?`<dt>Tu copia</dt><dd>${ns(Ve.peso)}</dd>`:""}</dl>`,(Ve?
[["Descargar la copia",()=>{let Fe=document.createElement("a");Fe.href=Ve.url,Fe.download=Ve.nombre,document.body.appendChild(Fe),Fe.click(),Fe.remove()},"queda"]]:[]).concat([["Ver mis programas",()=>{Ga(),Za.abrir()}]],
M>15?[["Ver el reporte",ta]]:[],[["Listo",Ga,"fuerte"]]))})}function ta(){Ga();let n=ct.reporte();Ha("reportes"),n.then(M=>{M&&b.dataset.vista==="reportes"&&ot.irA("reportes","/"+M)})}let fa=null,Va="",mt=0,nt=n=>{Va=n.title+
"|"+n.artist,mt=0,Z&&Z.ws&&Z.ws.readyState===1&&Z.ws.send(JSON.stringify({type:"metadata",data:n}))};function Nt(){let n=u("titulo").value.trim(),M=u("habla").value.trim();p.titulo=n,p.habla=M,T(),fa={title:n||"En vivo",
artist:M||e.station},nt(fa)}function It(){if(m!=="aire"||!fa)return;let n=p.anuncia!==!1&&x&&ga.cancion(),M=n?{title:n.t,artist:n.f?e.station:n.a||e.station}:fa;M.title+"|"+M.artist===Va?mt=0:mt?Date.now()-mt>1400&&nt(M):
mt=Date.now()}function bt(){let n=u("titulo").value.trim(),M=u("habla").value.trim();n&&(p.recientes=[{t:n,h:M}].concat((p.recientes||[]).filter(P=>P.t!==n)).slice(0,5),T(),yt())}function yt(){let n=u("recientes"),M=(p.recientes||
[]).filter(P=>P.t!==u("titulo").value.trim());n.textContent="",n.hidden=!M.length||m!=="lista",M.forEach(P=>{let ye=document.createElement("button");ye.type="button",ye.textContent=P.t,ye.onclick=()=>{u("titulo").value=P.
t,u("habla").value=P.h||"",p.titulo=P.t,p.habla=P.h||"",T(),yt()},n.appendChild(ye)})}let Yt=null;function Ji(){if(p.copia)try{let n=new MediaRecorder(Ge.stream,{mimeType:Ot,audioBitsPerSecond:128e3}),M=[];n.ondataavailable=
P=>{P.data.size&&M.push(P.data)},n.start(5e3),Yt={r:n,partes:M,t:u("titulo").value.trim(),d:new Date}}catch{Yt=null}}function Zi(){let n=Yt;return Yt=null,n?(_e&&(URL.revokeObjectURL(_e.url),_e=null),new Promise(M=>{let P=()=>{
let ye=new Blob(n.partes,{type:"audio/webm"}),Ve=n.d,Fe=ca=>String(ca).padStart(2,"0");M(ye.size?{url:URL.createObjectURL(ye),peso:ye.size,nombre:(n.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+Ve.getFullYear()+
"-"+Fe(Ve.getMonth()+1)+"-"+Fe(Ve.getDate())+" "+Fe(Ve.getHours())+"."+Fe(Ve.getMinutes())+".webm"}:null)};if(n.r.state==="inactive")P();else{n.r.onstop=P;try{n.r.stop()}catch{P()}}})):Promise.resolve(null)}let no=0,oo=0;
function Ct(){return clearTimeout(no),fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(n=>n.ok?n.json():Promise.reject()).then(n=>{Re=n,oo=Date.now();let M=n.listeners&&n.listeners.current||0,P=!!(n.live&&n.
live.is_live);m==="aire"&&(Ae=Math.max(Ae,M),P&&(ae=!0)),u("oyentes").innerHTML=pa.gente+" "+M+(M===1?" oyente":" oyentes"),u("oyentes").hidden=!1,Xt()}).catch(()=>{Re=null,Xt()}).then(()=>{no=setTimeout(Ct,m==="aire"&&!ae?
4e3:12e3)})}function Xt(){let n=Re&&Re.now_playing&&Re.now_playing.song,M=u("suena");if(m==="graba")M.textContent="La radio sigue con lo suyo: esto no sale al aire.";else if(m==="aire")M.textContent=ae?s?"Estás en toda l\
a radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(m==="volviendo")M.textContent=W?"Suena la programación. Al volv\
er entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(m==="conectando")M.textContent="Entrando a la emisora…";else if(!Re)M.textContent=navigator.onLine===!1?"Este equipo está sin internet.":
"No se pudo consultar la emisora. Reintentando…";else if(Re.live&&Re.live.is_live)M.textContent="Ahora mismo hay alguien al aire: "+(w(n&&n.title)||"programa en vivo");else{let P=Math.round((Re.now_playing&&Re.now_playing.
remaining||0)-(Date.now()-oo)/1e3);za(M,"En la radio suena "+(w(n&&n.title)||"la programación")+(P>0?" · le quedan "+Math.floor(P/60)+":"+String(P%60).padStart(2,"0"):""))}}async function bn(){try{navigator.wakeLock&&m!==
"lista"&&!aa&&(aa=await navigator.wakeLock.request("screen"),aa.addEventListener("release",()=>{aa=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(m==="graba"&&ja[document.hidden?"sale":"vuelve"](),document.
hidden){(m==="aire"||m==="volviendo")&&Te&&(K={en:Date.now(),reloj:Te.currentTime,cayo:!1},lt.sale());return}let n=K;K=null,bn(),Te&&Te.state!=="running"&&Te.resume().catch(()=>{}),m==="lista"?Ct():n&&Xi(n)});let Yi=n=>n<
60?Math.round(n)+" segundos":Math.floor(n/60)+" min "+Math.round(n%60)+" s";function Xi(n){let M=(Date.now()-n.en)/1e3,P=lt.vuelve()||{canciones:[],nada:0},ye=M-(Te.currentTime-n.reloj),Ve=P.canciones,Fe="la radio siguió\
 con su programación.";if(le&&!x&&setTimeout(()=>{m!=="lista"&&le&&!document.hidden&&Date.now()-he>1200&&J(!0)},1300),P.cedida){Vt("Volviste al aire"+(va.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+Fe+
" Abre tu micrófono para hablar.",!0);return}if(n.cayo){Vt((m==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+Fe,!0);return}if(ye>7){Vt("Sigues al aire. Tu teléfono\
 detuvo la Cabina "+Yi(ye)+" y en ese rato "+Fe,!0);return}M<3||!s&&!Ve.length&&!P.fondo&&!n.cerro||Vt("Sigues al aire. "+(Ve.length?"Mientras no estabas siguió tu música: «"+Ve[Ve.length-1]+"».":P.fondo?"Mientras no\
 estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(x?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",n=>{(m==="aire"||m==="volviendo"||m==="graba"||ja.subiendo()||Aa.dentro().
length)&&(n.preventDefault(),n.returnValue="")}),window.addEventListener("popstate",()=>{if(!(ga.atras()||io.atras())&&(m==="aire"||m==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Ja()}});let io=Yo(),hn=n=>document.
documentElement.classList.toggle("cb-tapado",n||!u("hoja").hidden||ga.abierta()||ja.abierta()||Za.abierta()||Aa.abierta()||jt.abierta()),vn=(n,M)=>ct.anota(n,M),ga=zo({anota:vn,$:u,I:pa,CFG:e,O:p,recordar:T,motor:ce,limpiarTitulo:w,
movil:s,tapar:hn,ver:n=>Ha(n),alAire:()=>m!=="lista",hablaLuego:()=>I&&Tn(),sinFonos:()=>m!=="lista"&&!!le&&!x&&!La.oye(),sinMusica:()=>nr(),empieza:()=>va.son.pararFondo()}),gn=n=>{try{navigator.vibrate&&navigator.vibrate(
n)}catch{}},La=Fo({$:u,O:p,recordar:T,motor:ce,suave:N,hoja:wt,cerrarHoja:Ga,abrirMic:J,avisar:n=>H(n,!0),pintar:()=>ka(),yo:()=>({fase:m,mudo:x,flujo:le,crudo:U,senal:he,mics:t,ocupado:!!Ie||r||je})}),va=Vo({anota:vn,$:u,
O:p,recordar:T,motor:ce,movil:s,mesa:()=>ga,pintar:()=>ka(),yo:()=>({aire:m!=="lista",graba:m==="graba",abierto:!!le,oye:La.oye()})}),lt=$o({movil:s,foto:e.logo,mirar:()=>{wa(Date.now()),Be=Aa.medir()},mesa:()=>ga,son:()=>va.
son,sinPrueba:()=>va.dejarPrueba(),ceder:Da,retomar:Ba,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:x,voz:!!le&&!x&&Te.state==="running"&&Date.now()-he<(document.hidden?400:700)||Aa.acompanan(),suena:!!ga.cancion()||!!ga.
separador()||va.son.suenan()>0,cancion:ga.cancion()})}),ro=window.AF_WEB||e.webOrigin,ot=Zo({$:u,web:ro,ver:n=>Ha(n),seVe:n=>(window.innerWidth<900||En()?b.dataset.vista:n==="guion"?b.dataset.centro:b.dataset.derecha)===
n,sinLeer:Ki,pantalla:n=>{b.dataset.pantalla=String(n),en()},trae:(n,M)=>jt.trae(n,M),yo:()=>{let n=ga.cancion(),M=ga.queda();return{alAire:m==="aire"||m==="volviendo",desde:R||null,microfono:le?x?"cerrado":"abierto":"ap\
agado",cancion:n?n.t:null,quedan:n&&M?Math.round(M):null}}});function Ki(n){yn=n,b.querySelectorAll(".cb-cuantos").forEach(M=>{M.hidden=!n,za(M,n>99?"99+":String(n))}),u("ver-mens").setAttribute("aria-label",n?"Mensajes,\
 "+n+" sin leer":"Mensajes"),uo()}let yn=0,Kt={$:u,I:pa,CFG:e,O:p,recordar:T,motor:ce,movil:s,limpiarTitulo:w,hoja:wt,cerrarHoja:Ga,tapar:hn,atras:io,faltar:n=>$a(n),contarle:(n,M)=>Vt(n,!!M),pintar:()=>ka(),mesa:()=>ga,
efectos:()=>va,audifonos:La,casa:()=>O},Za=So(Object.assign({hizo:(...n)=>ct.hizo(...n),grabadora:()=>ja,zona:()=>Re&&Re.station&&Re.station.timezone||"America/Chicago",aire:()=>m!=="lista"&&m!=="graba",grabar:()=>{Ha("m\
ic"),ja.elegir("grabar"),window.scrollTo(0,0)}},Kt)),so=!1,ja=ui(Object.assign({pronto:n=>{so=n,Aa.cambio()},guardada:n=>ct.guardada(n),programas:()=>Za,abrirMic:n=>J(n),voz:n=>Ka(n),habla:()=>{C=!1},despierta:()=>bn(),esperarVoz:n=>ke(
n,"Grabar así"),nodo:()=>Ue,chorro:()=>Ge.stream,yo:()=>({aire:m==="aire"||m==="volviendo",mudo:x,callado:C,flujo:le,oida:_,conSenal:he}),fase:n=>{n==="lista"&&Aa.privado()&&Aa.secreto(!1),m=n,oa=0,n==="graba"&&Ha("mic"),
Aa.cambio()},suelta:()=>{C=!1,ze(),aa&&(aa.release().catch(()=>{}),aa=null)}},Kt)),Aa=zi(Object.assign({cb:b,web:ro,correo:(...n)=>ot.correo(...n),nodos:()=>Pe,anota:vn,hizo:(...n)=>ct.hizo(...n),silenciar:n=>Ka(n),aMensajes:()=>Ha(
"mensajes"),yo:()=>({fase:m,mudo:x,flujo:le,pausa:m==="graba"&&ja.enPausa(),pronto:m==="conectando"?"aire":so?"graba":"",titulo:p.titulo||"",habla:(p.habla||"").trim(),nivel:te,hace:m==="graba"?Math.round(ja.dura()*1e3):
R?Date.now()-R:null}),ecoDe:()=>{if(!le||r||!q())return;le.getAudioTracks()[0].getSettings().echoCancellation===!1&&J(!0)},timbre:()=>{gn([90,60,90]),!(!Te||Te.state!=="running"||m!=="lista"&&!La.oye())&&[[784,0],[1047,.16]].
forEach(([n,M])=>{let P=Te.createOscillator(),ye=Te.createGain(),Ve=Te.currentTime+M;P.frequency.value=n,ye.gain.setValueAtTime(0,Ve),ye.gain.linearRampToValueAtTime(.16,Ve+.015),ye.gain.exponentialRampToValueAtTime(.001,
Ve+.5),P.connect(ye),ye.connect(O),P.start(Ve),P.stop(Ve+.55)})},hablan:n=>u("inv-on").toggleAttribute("data-habla",n.length>0)},Kt)),ct=_i({movil:s,correo:(...n)=>ot.correo(...n),empieza:()=>Aa.empieza(),cuentas:()=>Aa.
cuentas(),mira:()=>({fase:m,desde:R,cedida:W,flujo:!!le,mudo:x,pausa:m==="graba"&&ja.enPausa(),fuera:!!K,cancion:ga.cancion(),fondo:va.son.fondo(),efecto:va.activa()==="natural"?"":va.nombre(),titulo:fa&&m!=="graba"?fa.title:
p.titulo,habla:p.habla,habla1:!!le&&!x&&Date.now()-Ze<900,suena:!!ga.cancion()||!!va.son.fondo(),ellos:Be,oyentes:Re&&Re.listeners?Re.listeners.current||0:null})}),jt=Ni(Object.assign({pide:Za.pide,enviar:Za.enviar,buscar:Za.
buscar,entrar:Za.entrar,misProgramas:n=>Za.abrir(n),oirPrograma:Za.oirlo,aReportes:()=>Ha("reportes"),hizo:(...n)=>ct.hizo(...n),zona:()=>Re&&Re.station&&Re.station.timezone||"America/Chicago",np:()=>Re,yo:()=>({fase:m}),
seVe:()=>b.dataset.vista==="radio"},Kt)),za=(n,M)=>{n.textContent!==M&&(n.textContent=M)};function xa(n,M){let P=u("dice");za(P,n),P.dataset.tono=M||""}function kt(n,M){let P=u("entrada-dice");P.hidden=!n,za(P,n),P.dataset.
tono=M||""}let er={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},lo={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},wn="efectos";function Ha(n){n==="sonidos"?n=wn:lo[n]===
"sonidos"&&(wn=n);let M=lo[n]||n;n==="guion"||n==="musica"?Bt("centro",n):(n==="mensajes"||M==="sonidos")&&Bt("derecha",n==="mensajes"?n:"sonidos"),b.dataset.vista!==n&&(b.dataset.vista=n,b.querySelectorAll("[data-ver]").
forEach(P=>{P.dataset.ver===M?P.setAttribute("aria-current","page"):P.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),b.querySelectorAll(".cb-lados button").forEach(P=>P.setAttribute("aria-\
pressed",String(P.dataset.lado===wn))),b.querySelectorAll("[data-espacio]").forEach(P=>{P.dataset.espacio===(En()?n:"mic")?P.setAttribute("aria-current","page"):P.removeAttribute("aria-current")}),n==="separadores"&&ga.precargar(),
n==="efectos"&&(ce(),va.son.preparar()),n==="radio"&&jt.abrir(),Sn()}function Bt(n,M){b.dataset[n]=M,b.querySelectorAll("[data-"+n+"]").forEach(P=>{P!==b&&P.setAttribute("aria-pressed",String(P.dataset[n]===M))}),Sn()}function En(){
return b.dataset.vista==="radio"||b.dataset.vista==="reportes"}let Sn=()=>{ot.mostrar(window.innerWidth<900||En()?[b.dataset.vista]:[b.dataset.centro,b.dataset.derecha]),en()};function en(){let n=window.visualViewport,M=window.
innerHeight,P=window.innerWidth<900&&!!n&&n.scale<1.1&&M-n.height>130&&["guion","mensajes","reportes"].includes(b.dataset.vista);b.dataset.teclado=String(P);let ye=P?n.offsetTop:b.querySelector(".cb-alto").getBoundingClientRect().
bottom+window.scrollY,Ve=P?M-n.offsetTop-n.height:M-b.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;b.style.setProperty("--arriba",Math.round(b.dataset.pantalla==="true"&&!P?0:ye)+"px"),b.style.setProperty(
"--abajo",Math.round(Math.max(0,Ve))+"px")}function $a(n,M){let P=u("falta");if(P.hidden=!n,P.dataset.bien="false",za(P,n),M){Ha(er[M]);let ye=u(M);ye.scrollIntoView({block:"center",behavior:Oa?"auto":"smooth"}),setTimeout(
()=>ye.focus({preventScroll:!0}),Oa?0:350)}}let co=0;function Vt(n,M){$a(n),u("falta").dataset.bien=String(M),clearTimeout(co),co=setTimeout(()=>{u("falta").textContent===n&&$a("")},M?8e3:25e3)}let Ut=null;function wt(n,M,P){
u("hoja").hidden&&(Ut=document.activeElement),u("hoja-t").textContent=n,u("hoja-c").innerHTML=M;let ye=u("hoja-b");ye.textContent="",(P||[["Entendido",Ga,"fuerte"]]).forEach(([Ve,Fe,ca])=>{let ba=document.createElement("\
button");ba.type="button",ba.textContent=Ve,ba.className=ca==="fuerte"?"cb-fuerte":"cb-suave",ba.onclick=Fe,ye.appendChild(ba)}),u("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),ye.lastChild.focus(
{preventScroll:!0})}function Ga(){u("hoja").hidden=!0,hn(!1),Ut&&Ut.focus&&Ut.focus({preventScroll:!0})}function ka(){let n=m==="aire",M=n||m==="volviendo",P=m==="graba",ye=P&&ja.enPausa(),Ve=ja.para()==="grabar";b.dataset.
fase=m,b.dataset.pausa=String(ye),u("para").hidden=m!=="lista",b.dataset.mic=le?x?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",M),za(u("luz"),{lista:"Fuera del aire",conectando:"Entrando\
…",aire:"Al aire",volviendo:"Volviendo…",graba:ye?"En pausa":"Grabando"}[m]),u("reloj").hidden=!M&&!P;let Fe=u("mic");Fe.querySelector(".cb-i").innerHTML=(le?x:C)?pa.micno:pa.mic;let ca=r?"Abriendo…":le?M||P?x?"Hab\
lar":"Silenciar":"Cerrar":C||P?"Abrir micrófono":"Probar micrófono";za(Fe.querySelector("b"),ca),u("prueba").hidden=!le||m!=="lista"||Ve,u("listos").hidden=m!=="lista"||Ve,za(u("m-donde"),M?"Sale al aire":P?"Queda en t\
u grabación":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",M||P),Ie||ea(ve?"Parar la prueba":"Grabar 6 segundos y oírme");let ba=u("aire");ba.classList.toggle("cb-fin",m!=="lista"),za(ba.querySelector(
"b"),m==="lista"?Ve?"Empezar a grabar":"Salir al aire":m==="conectando"?"Cancelar":"Terminar"),za(ba.querySelector("small"),m==="lista"?Ve?"No sale al aire":"Te escucharán en toda la radio":m==="conectando"?"Todavía no \
te oyen":P?"Para oírla y guardarla":"La radio sigue con su programación"),u("cambiar").hidden=!n,u("p-entrada").hidden=M,u("entrada-bien").hidden=!$e,["kbps","copia"].forEach(Na=>{u(Na).disabled=M}),b.querySelectorAll(
"[data-modo]").forEach(Na=>Na.setAttribute("aria-pressed",String(Na.dataset.modo===p.modo))),yt(),Xt(),La.pintar(),va.pintar(),Ht(),uo();let qa=u("titulo").value.trim(),_a=u("habla").value.trim();za(u("a-prog"),qa?[qa,_a].
filter(Boolean).join(" · "):"Nombre, quién habla y tu clave"),ot.estado()}let uo=()=>{let n=Aa.esperan(),M=(n.length?n[0].nombre+" quiere entrar · ":"")+(yn?"("+yn+") ":"")+(m==="aire"||m==="volviendo"?"● AL AIRE · Ca\
bina":m==="graba"?"● Grabando · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==M&&(document.title=M)};function Ht(){let n=tr(),M=n!=null&&n<=10;if(M){if(ue||(ue=Date.now(),gn([60,80,60])),n<=3.6&&or(n),
Se&&Date.now()>=Se){fo();return}}else ue&&(ue=0,po());b.querySelectorAll("[data-abre]").forEach(Pa=>{Pa.hidden=!M,M&&za(Pa.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(n)))});let P=m==="graba",ye=m==="aire"||
m==="volviendo"||P,Ve=ga.queda(),Fe=x&&(Ve>0||!!ga.cancion());b.querySelectorAll("[data-llave]").forEach(Pa=>{Pa.hidden=!ye;let Et=String(x);Pa.dataset.cerrado!==Et&&(Pa.dataset.cerrado=Et,Pa.firstChild.innerHTML=x?pa.micno:
pa.mic);let mo=Aa.privado();za(Pa.querySelector("b"),mo?"Hablan en privado":x?"Micrófono cerrado":P?"Tu voz se graba":"Te oyen"),za(Pa.querySelector("small"),mo?"Toca para volver al programa":x?"Toca para hablar":"Toca \
para silenciar tu voz")});let ca=u("alfin"),ba=u("voz-on"),qa=va.activa();if(ba.hidden=qa==="natural"||qa==="locutor",ca.hidden=!ye||!x||M||!(Fe||I),ca.setAttribute("aria-pressed",String(I)),za(ca,(I?"Hablas al terminar":
"Hablar al terminar")+(ba.hidden?" la canción":"")+(I&&Ve?" · "+Math.floor(Ve/60)+":"+String(Math.floor(Ve%60)).padStart(2,"0"):"")),!ba.hidden){let Pa=va.nombre(),Et=/^voz/i.test(Pa)?Pa:"Voz: "+Pa;ba.dataset.t!==Et&&(ba.
dataset.t=Et,ba.innerHTML=Et+pa.quitar,ba.setAttribute("aria-label",Et+". Quitar el efecto"))}let _a=u("son-on"),Na=va.son.fondo();if(_a.hidden=!Na&&!va.son.largo(),!_a.hidden){let Pa=Na?"Fondo: "+Na.n:"Parar sonidos";_a.
dataset.t!==Pa&&(_a.dataset.t=Pa,_a.innerHTML=Pa+pa.quitar,_a.setAttribute("aria-label",Na?Pa+". Quitar":Pa))}let et=u("inv-on"),ut=Aa.dentro();et.hidden=!ut.length||b.dataset.vista==="mic"||window.innerWidth>=900,et.hidden||
(za(et.firstChild,Array.from(ut[0].nombre)[0].toUpperCase()),za(et.lastChild,ut.length>1?ut[0].nombre+" y "+(ut.length-1)+" más":ut[0].nombre));let ir=+!u("llega").hidden+ +!u("secreto").hidden;u("chips").hidden=ca.hidden&&
ba.hidden&&_a.hidden&&et.hidden,b.dataset.extra=ir?"3":String(Math.min(2,(M?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{ct.tic(),Ht(),ot.estado();let n=new Date;if(za(u("hora"),(n.getHours()%12||12)+":"+
String(n.getMinutes()).padStart(2,"0")+(n.getHours()<12?" a. m.":" p. m.")),It(),m==="lista"&&(Xt(),ar()),R||m==="graba"){let ye=Vi(R?(Date.now()-R)/1e3:ja.dura());za(u("reloj"),ye),za(u("vivito"),ye),R||ja.pintar()}let M=u(
"senal"),P=Z&&Z.ws?Z.ws.bufferedAmount:0;if(M.hidden=m!=="aire",m==="aire"){let ye=P>p.kbps*125*4;za(M,ye?"Internet lento: puede cortarse":"Conexión buena"),M.dataset.tono=ye?"mal":"bien"}},500);function ar(){let n=!!u(
"clave").value;try{n=n||u("clave").matches(":-webkit-autofill")}catch{}let M={mic:!!le&&_||C,titulo:!!u("titulo").value.trim(),clave:$e||n&&!!u("usuario").value.trim()};b.querySelectorAll("[data-ir]").forEach(P=>{let ye=String(
M[P.dataset.ir]);P.dataset.si!==ye&&(P.dataset.si=ye,P.setAttribute("aria-label",P.textContent+(M[P.dataset.ir]?": listo":": falta")))})}function Ka(n){!n&&Aa.privado()&&(Aa.secreto(!1),!x)||(I=!1,Se=ue=0,po(),x=n,Te&&N(
Je,n?0:1,.012),oa=0,ga.alDia(),ka())}let Tn=()=>!document.hidden||La.oye(),tr=()=>{if(!I||!x||!Tn())return null;if(Se)return Math.max(0,(Se-Date.now())/1e3);let n=ga.queda();return n>0?n:null};function fo(){Ka(!1),H(m===
"graba"?"Tu micrófono está abierto: tu voz ya se graba.":"Tu micrófono está abierto: ya te oyen.",!0),gn([220])}function nr(){if(I){if(!Tn()){I=!1,K&&(K.cerro=!0),Ht();return}ue&&Date.now()-ue>3500?fo():(Se=Date.now()+
5e3,ue=ue||Date.now(),Ht())}}function po(){if(ne){try{ne.disconnect()}catch{}ne=null}}function or(n){ne||!O||!La.oye()||(ne=Te.createGain(),ne.gain.value=.14,ne.connect(O),[3,2,1].forEach(M=>{let P=Te.currentTime+n-M;if(P<
Te.currentTime)return;let ye=Te.createOscillator(),Ve=Te.createGain();ye.frequency.value=M>1?880:1320,Ve.gain.setValueAtTime(0,P),Ve.gain.linearRampToValueAtTime(1,P+.01),Ve.gain.exponentialRampToValueAtTime(.001,P+.16),
ye.connect(Ve),Ve.connect(ne),ye.start(P),ye.stop(P+.18)}))}b.querySelectorAll("[data-abre-ya]").forEach(n=>{n.onclick=()=>Ka(!1)}),b.querySelectorAll("[data-abre-no]").forEach(n=>{n.onclick=()=>{Ka(!0),H("Tu micrófono s\
igue cerrado. Ábrelo cuando quieras.",!0)}});let An=()=>{le?Ka(!x):u("mic").click()};if(b.querySelectorAll("[data-llave]").forEach(n=>{n.onclick=An}),u("inv-on").onclick=()=>Ha("mic"),b.querySelectorAll("[data-espacio]").
forEach(n=>{n.onclick=()=>Ha(n.dataset.espacio)}),u("alfin").onclick=()=>{I=!I,ga.alDia(),Ht()},u("voz-on").onclick=()=>va.quitar(),u("son-on").onclick=()=>{va.son.largo()&&!va.son.fondo()?va.son.pararTodo():va.son.pararFondo()},
u("e-probar").onclick=()=>Ke(),u("mic").onclick=async()=>{if(!le){await J()&&(C=!1,m==="graba"&&Ka(!1),ka(),xa("Habla para probar: el fuego se mueve con tu voz.","bien"),La.abierto());return}if(m==="lista"){Y(),La.cerrado(),
C=!0,xa("Micrófono cerrado: si sales así, no te oyen."),ka();return}An()},u("aire").onclick=ge,u("grabarme").onclick=Ke,u("entrada").addEventListener("submit",n=>{n.preventDefault(),k()}),u("ver").onclick=n=>{let M=u("\
clave"),P=M.type==="password";M.type=P?"text":"password",n.currentTarget.setAttribute("aria-pressed",String(P)),n.currentTarget.setAttribute("aria-label",P?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(
n=>u(n).addEventListener("input",()=>{$e=!1,u("entrada-bien").hidden=!0,kt(n==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),$a("")})),u("titulo").addEventListener(
"input",()=>{p.titulo=u("titulo").value,T(),$a(""),yt()}),u("habla").addEventListener("input",()=>{p.habla=u("habla").value,T()}),u("cambiar").onclick=()=>{Nt(),bt(),p.emisiones&&p.emisiones[0]&&(Object.assign(p.emisiones[0],
{t:p.titulo,h:p.habla}),T());let n=u("cambiar");n.textContent="Cambiado",setTimeout(()=>{n.textContent="Cambiar lo que ven los oyentes"},1800)},u("cual").onchange=n=>{v=n.target.value,ua=0,la=o.has(n.target.selectedOptions[0].
textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),le&&J()},b.querySelectorAll("[data-modo]").forEach(n=>{n.onclick=()=>{p.modo=n.dataset.modo,T(),h(),ka(),le&&J()}}),u("vol").oninput=n=>{p.vol=
Number(n.target.value),T(),Te&&N(Qe,p.vol/100)},u("kbps").onchange=n=>{p.kbps=Number(n.target.value),T()},u("copia").onchange=n=>{p.copia=n.target.checked,T()},u("anuncia").onchange=n=>{p.anuncia=n.target.checked,T()},b.
querySelectorAll("[data-ver]").forEach(n=>{n.onclick=()=>Ha(n.dataset.ver)}),b.querySelectorAll(".cb-lados button").forEach(n=>{n.onclick=()=>Ha(n.dataset.lado)}),["centro","derecha"].forEach(n=>b.querySelectorAll(".cb-p\
est [data-"+n+"]").forEach(M=>{M.onclick=()=>Bt(n,M.dataset[n])})),b.querySelector(".cb-alto a").addEventListener("click",n=>{window.innerWidth<900&&["programa","radio","reportes"].includes(b.dataset.vista)&&(n.preventDefault(),
Ha("mic"))}),window.ResizeObserver){let n=new ResizeObserver(en);n.observe(b.querySelector(".cb-barra")),n.observe(b.querySelector(".cb-alto"))}window.addEventListener("resize",Sn),window.visualViewport&&["resize","scrol\
l"].forEach(n=>window.visualViewport.addEventListener(n,en)),b.querySelectorAll("[data-ir]").forEach(n=>{n.onclick=()=>{n.dataset.ir==="mic"?(Ha("mic"),le||u("mic").click()):$a("",n.dataset.ir)}}),b.addEventListener("cli\
ck",n=>{let M=n.target.closest("[data-hoja]");if(M){let[P,ye]=is(e)[M.dataset.hoja];wt(P,ye)}else n.target.id==="cb-hoja"&&m!=="conectando"&&Ga()}),document.addEventListener("keydown",n=>{if(n.key==="Escape"&&!u("hoja").
hidden&&m!=="conectando"){Ga();return}if(u("hoja").hidden&&(ja.tecla(n)||Za.tecla(n)||Aa.tecla(n)||jt.tecla(n))||ja.abierta()||Za.abierta()||Aa.abierta()||jt.abierta())return;let M=/^(input|select|textarea)$/i.test(document.
activeElement.tagName)&&document.activeElement.type!=="range",P=!n.ctrlKey&&!n.metaKey&&!n.altKey&&!M&&u("hoja").hidden;if((n.key==="m"||n.key==="M")&&P&&!n.repeat&&le&&m!=="lista"){An();return}if((n.key==="p"||n.key==="\
P")&&P&&!n.repeat&&m==="graba"){ja.alternar();return}if((n.key==="e"||n.key==="E")&&P&&le){va.tecla(!0);return}if(n.shiftKey&&P&&!n.repeat&&!ga.abierta()&&/^Digit[1-9]$/.test(n.code)){n.preventDefault(),va.son.favorito(Number(
n.code.slice(5))-1);return}!n.ctrlKey&&!n.metaKey&&!n.altKey&&u("hoja").hidden&&(ga.abierta()||!M)&&ga.tecla(n)||ga.abierta()||(n.key==="o"||n.key==="O")&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&u("hoja").hidden&&La.alternar()}),document.addEventListener("keyup",n=>{(n.key==="e"||n.key==="E")&&va.tecla(!1)}),window.addEventListener("blur",()=>va.tecla(!1)),B(),u("titulo").value=
p.titulo||"",u("habla").value=p.habla||"",u("vol").value=p.vol,u("kbps").value=String(p.kbps),u("copia").checked=p.copia!==!1,u("anuncia").checked=p.anuncia!==!1,p.usuario&&(u("usuario").value=p.usuario,u("usuario").autocomplete=
"username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==e.officialHost&&/sslip\.io$/.test(location.hostname)&&xa("Estás en la dirección antigua. Mejor abre la cabina\
 en "+e.officialHost+".","ojo"),Bt("centro","musica"),Bt("derecha","sonidos"),ka(),Ct(),setTimeout(()=>{ot.abrir("mensajes"),Aa.mira()},1200),window.__afCabina={fase:()=>m,mudo:()=>x,confirmada:()=>ae,nivel:()=>Ee,sale:()=>G,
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
</section>`;function $i(e){let a=document.documentElement,i={},w=F=>{try{return localStorage.getItem(F)||i[F]||""}catch{return i[F]||""}},s=(F,be)=>{i[F]=be;try{be?localStorage.setItem(F,be):localStorage.removeItem(F)}catch{}},
j=w(eo),E={};try{E=JSON.parse(w(ao)||"{}")||{}}catch{}let c=F=>{Object.assign(E,F),s(ao,JSON.stringify(E))},b=null,u=!1,p="saludo",T={},m=new Map,W=0,C=new Set,I=0,Se=!1,ue=!1,ne=600,O=!0,K={},x=!1,R=null,y=F=>b.querySelector(
F),D=()=>window.innerWidth<760;function re(F,be,de){let le=new AbortController,He=setTimeout(()=>le.abort(),15e3),r={};return j&&(r["X-Conversacion"]=j),be&&(r["Content-Type"]="application/json"),fetch(e.api+(de||""),{method:F,
mode:"cors",credentials:"omit",cache:"no-store",headers:r,body:be?JSON.stringify(be):void 0,signal:le.signal}).then(_=>(_.status===204?Promise.resolve({}):_.json().catch(()=>({}))).then(U=>{if(!_.ok){let v=new Error(U.message||
"No se pudo. Prueba otra vez en un momento.");throw v.suyo=!0,v}return U})).finally(()=>clearTimeout(He))}let Ae=()=>{let F=0;return m.forEach(be=>{F=Math.max(F,be.id)}),F},ae=()=>{let F=0;return m.forEach(be=>{!be.mio&&
be.id>(E.visto||0)&&F++}),F};function Z(F,be){be&&(m=new Map);let de=ae();if((F.mensajes||[]).forEach(le=>m.set(le.id,le)),W=F.vistoHasta||0,C=new Set(F.atendidos||[]),F.maximo&&(ne=F.maximo),O=F.abierto!==!1,b){y(".af-c\
-saludo").textContent=F.saludo||"";let le=y(".af-c-preg"),He=le.hidden?"":le.querySelector("span").textContent;le.hidden=!F.pregunta||!O,le.querySelector("span").textContent=F.pregunta||"",!F.pregunta&&p==="opinion"&&Te(
"saludo"),F.pregunta&&F.pregunta!==He&&u&&Pe(),!E.nombre&&F.nombre&&c({nombre:F.nombre,lugar:F.lugar||""}),Be()}ae()>de&&!u&&e.aviso("Te contestaron en la radio"),te()}function qe(F){if(clearTimeout(I),Se||document.hidden)
return $e();Se=!0;let be=Ae();re("GET",null,!F&&be?"?desde="+be:"").then(de=>{Z(de,F),u&&aa("")},de=>{u&&F&&!m.size&&aa(navigator.onLine===!1?"Este equipo está sin internet.":de.suyo?de.message:"No se pudo abrir la conv\
ersación. Seguimos intentando.")}).then(()=>{Se=!1,$e()})}function $e(){if(clearTimeout(I),document.hidden)return;let F=u?6e3:j&&Date.now()-(E.escribio||0)<108e5?3e4:0;F&&(I=setTimeout(qe,F))}let Re=F=>{let be=new Date(
F),de=be.toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"});return be.toDateString()===new Date().toDateString()?de:be.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+de},aa=F=>{let be=y(".af-c-\
mal");be.hidden=!F,be.textContent=F||""},_e=()=>{let F=y(".af-c-lista");return F.scrollHeight-F.scrollTop-F.clientHeight<60},Pe=()=>{let F=y(".af-c-lista");F.scrollTop=F.scrollHeight};function Be(){let F=_e(),be=y(".af-c\
-mens"),de=[...m.values()].sort((He,r)=>He.id-r.id),le=JSON.stringify([de.map(He=>He.id),W,[...C],K]);if(y(".af-c-fuera").hidden=!de.length,y(".af-c-pie").hidden=!O,be.dataset.huella!==le){be.dataset.huella=le,be.textContent=
"";for(let He of de){let r=document.createElement("div"),_=document.createElement("p"),U=document.createElement("small");if(r.className="af-c-m "+(He.mio?"mio":"suyo"),_.textContent=He.texto,U.textContent=He.mio?[ss[He.tipo]||
"",Re(He.cuando),C.has(He.id)?"Atendido":He.id<=W?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Re(He.cuando),r.append(_,U),be.append(r),K[He.id]){let v=document.createElement("p");v.className="af-c-urge",
/988/.test(K[He.id])?v.innerHTML=Fi:v.textContent=K[He.id],be.append(v)}}F&&Pe()}}function te(){let F=document.getElementById("af-escribe"),be=u?0:ae();if(!F)return;F.classList.toggle("af-nuevo",!!be);let de=F.querySelector(
"small"),le=be?"Te contestaron. Toca para leer":"Saluda o pide oración";de.textContent!==le&&(de.textContent=le)}function xe(){let F=document.getElementById("af-envivo"),be=a.classList.contains("af-envivo")&&F&&!F.hidden?
[F.querySelector("b"),F.querySelector("span")].map(He=>He?He.textContent.trim():"").filter(Boolean).join(" · "):"",de=be?"En vivo: "+be:e.sonando()?"La radio sigue sonando":"Te leemos en la radio",le=document.getElementById(
"af-c-sub");le.textContent!==de&&(le.textContent=de),b.classList.toggle("af-c-suena",e.sonando())}function Te(F){p=F,b.querySelectorAll("[data-tipo]").forEach(de=>de.setAttribute("aria-pressed",String(de.dataset.tipo===F)));
let be=Hi.find(de=>de[0]===F);y("textarea").placeholder=be?be[2]:rs,y(".af-c-pie > .af-c-urge").hidden=F!=="oracion",y("select").value=T[F]||(F==="oracion"?"no":"nombre"),y(".af-c-preg").classList.toggle("on",F==="opinio\
n"),_e()&&requestAnimationFrame(Pe)}function ra(){let F=E.sabe&&!x;y(".af-c-quien").hidden=!!F,y(".af-c-soy").hidden=!F,y(".af-c-soy span").textContent=[E.nombre,E.lugar].filter(Boolean).join(" · ")||"Escribes sin nombr\
e",y(".af-c-soy button").textContent=E.nombre?"Cambiar":"Poner mi nombre",y("[name=nombre]").value=E.nombre||"",y("[name=lugar]").value=E.lugar||""}function Ye(){let F=y("textarea");F.style.height="auto",F.style.height=Math.
min(F.scrollHeight,132)+"px";let be=F.value.length,de=y(".af-c-van");de.hidden=be<ne-100,de.textContent=be>ne?"Te pasaste por "+(be-ne)+" letras.":"Te quedan "+(ne-be)+" letras.",de.classList.toggle("mucho",be>ne)}function ie(){
let F=window.visualViewport;if(!F||!u)return;let be=D()&&window.innerHeight-F.height>130&&F.scale<1.1;b.classList.toggle("af-c-teclado",be),b.style.setProperty("--abajo",be?Math.max(0,window.innerHeight-F.height-F.offsetTop)+
"px":"0px"),b.style.setProperty("--alto",be?Math.round(F.height-6)+"px":""),be&&Pe()}function Ue(){let F=y("textarea"),be=F.value.trim();if(ue)return;if(!be){aa("Escribe algo primero."),F.focus();return}if(be.length>ne)return;
if(!j){let He=crypto.getRandomValues(new Uint8Array(32));j=btoa(String.fromCharCode(...He)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),s(eo,j)}let de=y("[name=nombre]").value.trim(),le=y("[name=lugar]").value.
trim();ue=!0,b.classList.add("af-c-manda"),aa(""),re("POST",{texto:be,tipo:p,nombre:de,lugar:le,lectura:y("select").value,web:y(".af-c-web").value}).then(He=>{He.mensaje&&(m.set(He.mensaje.id,Object.assign({mio:!0,tipo:p,
texto:be,cuando:new Date().toISOString()},He.mensaje)),He.ayuda&&(K[He.mensaje.id]=He.ayuda)),F.value="",c({escribio:Date.now(),nombre:de,lugar:le,sabe:!0}),x=!1,ra(),Ye(),p==="opinion"&&Te("saludo"),Be(),Pe()},He=>aa(He.
suyo?He.message:navigator.onLine===!1?"Este equipo está sin internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{ue=!1,b.classList.remove("af-c-manda"),$e()})}
function Ge(F){let be=y(".af-c-fuera");if(F==="pide"){be.innerHTML='¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',Pe();return}
let de=()=>{be.innerHTML='<button type="button" data-borra="pide">Borrar mi conversación</button>'};if(F==="no")return de();re("DELETE").then(()=>{j="",s(eo,""),E={},s(ao,""),m=new Map,K={},de(),ra(),Be(),te(),e.aviso("\
Tu conversación se borró")},le=>{de(),aa(le.suyo?le.message:"No se pudo borrar. Prueba otra vez.")})}function Qe(){let F=document.createElement("div");F.innerHTML=ds,b=F.firstElementChild,document.body.append(b);let be=document.
createElement("div");be.id="af-c-sombra",be.onclick=we,b.before(be),b.addEventListener("click",de=>{let le=de.target.closest("button");le&&(le.classList.contains("af-c-x")?we():le.classList.contains("af-c-radio")?(e.tocar(),
setTimeout(xe,300)):le.dataset.tipo?(Te(le.dataset.tipo),D()||y("textarea").focus()):le.dataset.borra?Ge(le.dataset.borra):le.parentNode.classList.contains("af-c-preg")?(Te("opinion"),y("textarea").focus()):le.parentNode.
classList.contains("af-c-soy")&&(x=!0,ra(),y("[name=nombre]").focus()))}),y("form").addEventListener("submit",de=>{de.preventDefault(),Ue()}),y("textarea").addEventListener("input",()=>{Ye(),aa("")}),y("textarea").addEventListener(
"keydown",de=>{de.key==="Enter"&&!de.shiftKey&&!de.isComposing&&!D()&&(de.preventDefault(),Ue())}),y("select").addEventListener("change",()=>{T[p]=y("select").value}),b.addEventListener("keydown",de=>{de.key==="Escape"&&
(de.stopPropagation(),we())}),window.visualViewport&&["resize","scroll"].forEach(de=>window.visualViewport.addEventListener(de,ie)),Te("saludo"),ra()}function L(){if(u)return;b||Qe(),R=document.activeElement,u=!0;let F=document.
getElementById("af-toast");F&&F.classList.remove("show"),b.hidden=!1,a.classList.add("af-chat-abierto"),xe(),Be(),Pe(),te(),ie(),D()?b.querySelector(".af-c-x").focus({preventScroll:!0}):y("textarea").focus(),De(),qe(!0)}
function we(){u&&(De(),u=!1,b.hidden=!0,a.classList.remove("af-chat-abierto"),te(),$e(),R&&R.focus&&R.focus({preventScroll:!0}))}function De(){let F=Ae();F>(E.visto||0)&&c({visto:F})}function Je(){if(document.getElementById(
"af-escribe"))return;let F=document.querySelector(".public-page .radio-control-play-button");if(!F)return;let be=document.createElement("button");be.id="af-escribe",be.type="button",be.innerHTML=ls+'<span><b>Escríbenos</\
b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>',be.onclick=L,F.after(be),te()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(I);return}(u||j&&Date.now()-
(E.escribio||0)<108e5)&&qe()}),setInterval(()=>{u&&(xe(),De())},1e3),j&&qe(!0),{poner:Je,abrir:L,cerrar:we,abierta:()=>u,ocupado:()=>u||!!(b&&y("textarea").value.trim())}}var to="af:oyente",fs="af:escribenos";var Gi="abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789",Qi=e=>{let a=new Uint8Array(e);return(window.crypto||window.msCrypto).getRandomValues(a),Array.from(a,i=>Gi[i%Gi.length]).join("")};function ps(e,a){let i=/iPad/.
test(e)||/Macintosh/.test(e)&&a>1,w=/Android/.test(e);return{tipo:i||w&&!/Mobile/.test(e)?"tableta":w||/iPhone|iPod/.test(e)?"telefono":"computadora",sistema:i?"iPad":/iPhone|iPod/.test(e)?"iPhone":w?"Android":/CrOS/.test(
e)?"ChromeOS":/Windows/.test(e)?"Windows":/Macintosh/.test(e)?"Mac":/Linux/.test(e)?"Linux":""}}function Wi(e){let a={},i=O=>{try{return localStorage.getItem(O)||a[O]||""}catch{return a[O]||""}},w=i(to),s="",j="",E=0,c=0,
b=0,u=0,p=!1,T=!navigator.webdriver&&!!window.fetch,m=0;/^[A-Za-z0-9_-]{32}$/.test(w)||(w="");let W=()=>{if(!w){w=Qi(32),a[to]=w;try{localStorage.setItem(to,w)}catch{}}return w},C=ps(navigator.userAgent,navigator.maxTouchPoints||
0),I="";try{I=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch{}function Se(O,K){b=Date.now();let x={aparato:W(),rato:j,s:Math.round(E),zona:I,tipo:C.tipo,sistema:C.sistema,en:e.en(),fin:!!O};s&&(x.pase=s);let R=!K&&
!p?i(fs):"",y={"Content-Type":"text/plain"};R&&(y["X-Conversacion"]=R);let D=j;try{fetch(e.api,{method:"POST",mode:"cors",credentials:"omit",cache:"no-store",keepalive:!R,headers:y,body:JSON.stringify(x)}).then(re=>{re.ok?
(m++,R&&D===j&&(p=!0)):(re.status===404||re.status===403)&&(T=!1)},()=>{})}catch{}}function ue(O){j&&b&&Se(!0,O),j="",E=b=u=0,p=!1}function ne(){if(!T)return;let O=Date.now();e.suena()?(j?E+=Math.min(6e4*1.5,O-c)/1e3:(j=
Qi(16),E=0),u=0,(b?O-b>=6e4:E>=4)&&Se()):j&&(u||(u=O),(!e.quiere()||O-u>9e4)&&ue()),c=O}return setInterval(ne,1e3),window.addEventListener("pagehide",()=>{T&&(ne(),ue(!0))}),{pase:O=>{let K=typeof O=="string"&&O.length<=
200?O:"";K&&K!==s&&(s=K,j&&b&&Se())},_:()=>({rato:j,s:E,mando:b,mandados:m,conto:p,sirve:T,pase:!!s,aparato:C,zona:I})}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="36";var e={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(e.gamesUrl="http://localhost:5073/juegos?incrustado=radio",e.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",e.officialHost="localhost",e.webOrigin=(function(){var g="";try{var t=location.ancestorOrigins;t&&t.length&&(g=t[0])}catch{}if(!g)try{g=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(g)?g:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(g){g.preventDefault(),window.__afInstallPrompt=
g;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var a=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),w=/[?&]afforce=1/.test(location.search),s=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);s&&document.documentElement.classList.add("af-account");var j="Vol\
vemos en un momento";s||(function(){var g=window.vueComponent;function t(d){return typeof d!="function"?d:function(S,A){try{A.locale="es_ES",A.localeShort="es",A.localeWithDashes="es-US";var B=A.componentProps&&A.componentProps.
player;B&&!B.offlineText&&(B.offlineText=j)}catch{}return d.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return g},set:function(d){g=t(d)}}),g&&(window.vueComponent=
g)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),c=E&&/[?&]original=1/.test(location.search),b=E&&!c,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),p=!s&&/^(embed|history|embed-requests)$/.test(u),T=!s&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(p?document.documentElement.classList.add("af-widget"):T?document.documentElement.classList.add("af-segunda"):!s&&!E&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+e.shortcode+"#programacion");return}if(b){document.documentElement.classList.add("af-cabina");var m=function(){var g=document.
getElementById("webdj");return g&&(g.id="webdj-original",g.hidden=!0),!!g};if(!m()){var W=new MutationObserver(function(){m()&&W.disconnect()});W.observe(document.documentElement,{childList:!0,subtree:!0})}}var C=(function(){
try{return window.self!==window.top}catch{return!0}})();C&&document.documentElement.classList.add("af-embedded");var I=!C&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);I&&document.documentElement.classList.add("af-standalone");var Se=!1,ue=null,ne="";if(C){window.addEventListener("message",function(g){if(!(g.source!==window.parent||g.origin!==e.webOrigin)){var t=g.data;t&&t.af==="w\
eb"&&t.tipo==="hola"?Se=!0:t&&t.af==="web"&&t.tipo==="pase"&&(ne=t.pase,ue&&ue.pase(ne))}});try{window.parent.postMessage({af:"radio",tipo:"hola"},e.webOrigin)}catch{}}function O(g){if(!Se)return!1;try{return window.parent.
postMessage({af:"radio",tipo:"ir",ruta:g},e.webOrigin),!0}catch{return!1}}function K(g){try{window.open(g,"_blank","noopener")}catch{}}(function(){var g=document.querySelector('meta[name="theme-color"]');g||(g=document.createElement(
"meta"),g.name="theme-color",document.head.appendChild(g)),g.content=e.themeColor,s||(document.title=E?"Cabina · Avivando el Fuego Radio":e.title),document.documentElement.lang="es"})();var x=(function(){var g,t,d,S,A=0,
B=!1,oe=0,$=0,H,X,pe,Ee,me,se=[],Ze=0,oa=.75,da=.75,Sa=12,wa=new Float32Array(Sa*3),Ta=1e3/30,ya=!1,Ra="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Oa=["precision highp floa\
t;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Sa+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*437\
58.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float \
fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," floa\
t m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Sa+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1))\
;"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5\
)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," \
col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,\
0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0\
,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function l(ve,ea){var Ke=t.createShader(ve);return t.shaderSource(Ke,ea),t.compileShader(Ke),t.getShaderParameter(Ke,t.COMPILE_STATUS)?Ke:(console.warn("[af13]",t.getShaderInfoLog(Ke)),null)}function z(){var ve=l(t.VERTEX_SHADER,
Ra),ea=l(t.FRAGMENT_SHADER,Oa);if(!ve||!ea||(d=t.createProgram(),t.attachShader(d,ve),t.attachShader(d,ea),t.linkProgram(d),!t.getProgramParameter(d,t.LINK_STATUS)))return!1;t.useProgram(d);var Ke=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,Ke),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var Le=t.getAttribLocation(d,"p");return t.enableVertexAttribArray(Le),t.vertexAttribPointer(Le,2,t.FLOAT,!1,0,0),H=t.
getUniformLocation(d,"uTime"),X=t.getUniformLocation(d,"uTrail"),pe=t.getUniformLocation(d,"uAspect"),Ee=t.getUniformLocation(d,"uBoost"),S=t.createTexture(),t.bindTexture(t.TEXTURE_2D,S),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,
t.RGBA,t.UNSIGNED_BYTE,ho()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(
t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(d,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function G(ve){if(me=ve,g=document.createElement("canvas"),g.
id="af-firetext-canvas",t=g.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!z())return t=null,!1;ve.appendChild(g),ee(),window.addEventListener("resize",ee,{passive:!0}),g.addEventListener("webglco\
ntextlost",function(Ke){Ke.preventDefault(),ya=!0,Ne(),me.classList.remove("af-arde")}),g.addEventListener("webglcontextrestored",function(){ya=!1,z()&&(ee(),a?Ie():document.hidden||Oe())});function ea(Ke,Le){var ia=me.getBoundingClientRect(),
sa=(Ke-ia.left)/ia.width,f=1-(Le-ia.top)/ia.height;sa<-.1||sa>1.1||f<-.1||f>1.1||(se.unshift({x:sa,y:f,s:1}),se.length>Sa&&(se.length=Sa),Ze=performance.now())}return window.addEventListener("pointermove",function(Ke){ea(
Ke.clientX,Ke.clientY)},{passive:!0}),window.addEventListener("touchmove",function(Ke){var Le=Ke.touches[0];Le&&ea(Le.clientX,Le.clientY)},{passive:!0}),!0}function ee(){if(g){var ve=Math.min(window.devicePixelRatio||1,i?
3:2),ea=g.clientWidth||700,Ke=g.clientHeight||350;g.width=Math.round(ea*ve),g.height=Math.round(Ke*ve),t.viewport(0,0,g.width,g.height),pe&&(t.useProgram(d),t.uniform1f(pe,ea/Ke))}}function Me(ve){if(B&&(w?A=setTimeout(function(){
Me(performance.now())},50):A=requestAnimationFrame(Me),!(!w&&ve-$<Ta))){$=ve,oe||(oe=ve);var ea=(ve-oe)/1e3;oa+=(da-oa)*.06,ve-Ze>2200&&(se.unshift({x:.5+.38*Math.sin(ea*.5),y:.62+.18*Math.sin(ea*.33+1.7),s:.6}),se.length>
Sa&&(se.length=Sa));for(var Ke=0;Ke<Sa;Ke++){var Le=se[Ke];Le?(Le.s*=.945,wa[Ke*3]=Le.x,wa[Ke*3+1]=Le.y,wa[Ke*3+2]=Le.s):wa[Ke*3+2]=0}t.uniform1f(H,ea),t.uniform1f(Ee,oa),t.uniform3fv(X,wa),t.drawArrays(t.TRIANGLE_STRIP,
0,4),me.classList.add("af-arde")}}function Oe(){B||!t||ya||(B=!0,$=0,w?A=setTimeout(function(){Me(performance.now())},30):A=requestAnimationFrame(Me))}function Ne(){w||(B=!1,A&&(cancelAnimationFrame(A),clearTimeout(A)),A=
0)}function Ie(){!t||ya||(t.uniform1f(H,6),t.uniform1f(Ee,.9),wa[0]=.5,wa[1]=.6,wa[2]=.9,t.uniform3fv(X,wa),t.drawArrays(t.TRIANGLE_STRIP,0,4),me.classList.add("af-arde"))}return{mount:function(ve){ve.setAttribute("role",
"img"),ve.setAttribute("aria-label","Avivando el Fuego"),ve.innerHTML=Mn("grande");var ea=!1;try{ea=G(ve)}catch{}ea&&(a?Ie():Oe())},play:function(){a||Oe()},pause:Ne,setIntensity:function(ve){da=.55+Math.max(0,Math.min(1,
ve))*.75}}})(),R=(function(){var g=28,t=[],d,S=0,A=!1,B=0;function oe(H){d=document.createElement("div"),d.id="af-viz";for(var X=0;X<g;X++){var pe=document.createElement("span");pe.className="af-viz-bar",d.appendChild(pe),
t.push(pe)}H.appendChild(d)}function $(){if(A){var H=0;B+=.06;for(var X=0;X<g;X++){var pe=.45+.4*Math.sin(B+X*.5)*Math.sin(B*.7+X);pe=.15+Math.abs(pe)*.85,t[X].style.transform="scaleY("+pe.toFixed(3)+")",H+=pe}x.setIntensity(
H/g||0),w?S=setTimeout($,90):S=requestAnimationFrame($)}}return{mount:function(H){oe(H)},play:function(){A||(A=!0,$())},pause:function(){w||(A=!1,S&&(cancelAnimationFrame(S),clearTimeout(S)),S=0)}}})();function y(g){var t=document.
createElement("div");return t.innerHTML=g.trim(),t.firstChild}var D='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="\
M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',re='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-h\
idden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ae='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" st\
roke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',ae='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" str\
oke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" \
r="1"/></svg>',Z='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></sv\
g>',qe='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+e.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id\
="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+ae+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+D+'<span>Ministe\
rio</span></a><button id="af-cta-share" type="button">'+re+'<span>Compartir</span></button><button id="af-cta-install" type="button">'+Ae+"<span>Instalar app</span></button></div></header>",$e='<div id="af-np" class="af-\
overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p>\
<div id="af-np-grid"><div><span>Estación</span><b>'+e.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Re='<div id="af-inst" class="af-overlay"><div class="af-s\
heet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af\
-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><l\
i>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></d\
iv><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</\
li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).<\
/li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',aa='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cer\
rar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button \
class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-can\
cel" type="button" hidden>Quitar el temporizador</button></div></div>',_e='<div id="af-toast" role="status" aria-live="polite"></div>',Pe='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del min\
isterio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-mini\
stry" href="'+e.ministryUrl+'" target="_blank" rel="noopener">'+D+'<span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></se\
ction>',Be=(function(){var g=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,d=15e3,S=2e4,A="/listen/"+e.shortcode+"/",B="/hls/"+e.shortcode+"/",oe={normal:[["mp3",A+"radio.mp3"],["hls",B+"aac_hifi.m3u8"],["aac",A+"ligero.aac"]],ligero:[
["aac",A+"ligero.aac"],["hls",B+"aac_lofi.m3u8"],["mp3",A+"radio.mp3"]]},$=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,H={},X=0;(function(){try{var We=JSON.parse(localStorage.
getItem("af:senal")||"null");We&&We.ua===navigator.userAgent&&We.no.forEach(function(ta){H[ta]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(H.mp3=2)})();var pe=null,Ee=!1,me="idle",se=0,Ze=0,oa=0,da=0,Sa=0,wa=0,
Ta=0,ya=-1,Ra=0,Oa=z(),l=[];function z(){try{var We=localStorage.getItem("af:calidad");if(We==="normal"||We==="ligero")return We}catch{}var ta=navigator.connection;return ta&&(ta.saveData||/(^|-)(2g|3g)$/.test(String(ta.
effectiveType||"")))?"ligero":"normal"}function G(){for(var We=[],ta=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].concat(e.servers),fa=0;fa<ta.length;fa++)ta[fa]&&We.indexOf(ta[fa])<
0&&We.push(ta[fa]);return We}function ee(){for(var We=oe[Oa],ta=0;ta<We.length;ta++)if(!H[We[ta][0]])return We[ta];return H={},We[0]}function Me(We){if(Ee){H[ee()[0]]=We;for(var ta=0,fa=oe[Oa];ta<fa.length;ta++)if(!H[fa[ta][0]]){
Ke();return}ge()}}function Oe(){var We=G(),ta=ee(),fa=We[Ze%We.length]+ta[1];return ta[0]==="hls"?fa:fa+"?af="+Date.now()}function Ne(We){me!==We&&(me=We,Ie())}function Ie(){for(var We=0;We<l.length;We++)try{l[We](me)}catch{}}
function ve(){return g[Math.min(Math.max(se,1)-1,g.length-1)]}function ea(){return pe||(pe=new Audio,pe.preload="none",pe.setAttribute("playsinline",""),pe.addEventListener("playing",Le),pe.addEventListener("timeupdate",
sa),pe.addEventListener("waiting",k),pe.addEventListener("stalled",k),pe.addEventListener("progress",function(){!X&&pe.readyState===0&&(X=setTimeout(function(){pe.readyState===0&&Me(2)},$))}),pe.addEventListener("error",
function(){pe.getAttribute("src")&&(Ee&&ee()[0]==="hls"?Me(1):ge())}),pe.addEventListener("ended",function(){ge()}),pe.addEventListener("pause",ze),Ca(),pe)}function Ke(){if(clearTimeout(oa),clearTimeout(da),clearTimeout(
X),oa=X=0,!!Ee){if(ea(),navigator.onLine===!1){Ne("offline");return}Ne(se?"reconnecting":"connecting"),Ra=Date.now()+1500;try{pe.pause()}catch{}pe.src=Oe(),Ta=Date.now(),ya=-1;var We=null;try{We=pe.play()}catch{}We&&We.catch&&
We.catch(function(ta){if(Ee){var fa=ta&&ta.name;if(fa!=="AbortError"){if(fa==="NotAllowedError"){Ne("tap");return}ge()}}}),da=setTimeout(ge,d),Q()}}function Le(){clearTimeout(da),Ta=Date.now(),Ne("playing"),ia(),clearTimeout(
Sa),se&&(Sa=setTimeout(function(){se=0,Ie()},S))}function ia(){var We=[];for(var ta in H)H[ta]===2&&We.push(ta);try{We.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:We}))}catch{}}function sa(){
var We=pe.currentTime;We!==ya&&(ya=We,Ta=Date.now(),Ee&&(me==="buffering"||me==="reconnecting"||me==="connecting")&&!pe.paused&&Ne("playing"))}var f=0;function k(){f||!Ee||me!=="playing"||pe.readyState>2||(f=setTimeout(function(){
f=0,Ee&&me==="playing"&&pe.readyState<3&&Ne("buffering")},450))}function Q(){clearInterval(wa),wa=setInterval(function(){if(!Ee){clearInterval(wa),wa=0;return}(me==="playing"||me==="buffering")&&Date.now()-Ta>t&&ge()},2e3)}
function ge(){if(Ee&&!(me==="reconnecting"&&oa)){clearTimeout(da),clearTimeout(Sa),clearTimeout(X);for(var We in H)H[We]===1&&delete H[We];if(se++,Ze++,navigator.onLine===!1){Ne("offline");return}Ne("reconnecting"),oa=setTimeout(
Ke,ve())}}function ze(){!Ee||Date.now()<Ra||me==="reconnecting"&&oa||(clearTimeout(da),se++,Ne("reconnecting"),oa=setTimeout(Ke,se<=1?1500:ve()))}function ke(){Ee=!0,se=0,Ze=0,ea(),Ke(),xe.manejar(),xe.actualizar()}function Xe(){
if(Ee=!1,clearTimeout(oa),clearTimeout(da),clearTimeout(Sa),clearTimeout(X),clearInterval(wa),oa=da=Sa=wa=0,pe){Ra=Date.now()+1500;try{pe.pause()}catch{}pe.removeAttribute("src");try{pe.load()}catch{}}Ne(pe?"paused":"idl\
e")}function ma(){Ee&&me!=="tap"?Xe():ke()}function ha(We){if(!(We!=="normal"&&We!=="ligero")){try{localStorage.setItem("af:calidad",We)}catch{}We!==Oa&&(Oa=We,Ze=0,Ee&&(se=0,Ke()),Ie())}}function Ca(){if(pe){var We=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(We){var ta=Number(We.value)/(Number(We.max)||100);isFinite(ta)&&(pe.volume=Math.max(0,Math.min(1,ta)))}var fa=document.querySelector(".radio-control-vo\
lume button");if(fa){var Va=String(fa.getAttribute("aria-label")||fa.getAttribute("title")||"").toLowerCase();pe.muted=!!Va&&!/^(silenciar|mute)/.test(Va)}}}function Ia(We){var ta=We.closest&&We.closest(".dropdown");if(ta){
var fa=ta.querySelector(".dropdown-toggle"),Va=ta.querySelector(".dropdown-menu");fa&&(fa.classList.remove("show"),fa.setAttribute("aria-expanded","false")),Va&&Va.classList.remove("show")}}var Da={connecting:"Conectando\
 con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ba(){var We=document.documentElement,ta=Ee&&me!==
"tap";We.classList.toggle("af-sonando",ta),We.classList.toggle("af-ocupado",ta&&me!=="playing");var fa=document.querySelector(".radio-control-play-button");if(fa){var Va=ta?"Pausar la radio":"Escuchar la radio",mt=ta?me===
"playing"?"Detener":me==="offline"?"Sin internet":me==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";fa.getAttribute("data-af")!==mt&&fa.setAttribute("data-af",mt),fa.getAttribute("aria-label")!==Va&&(fa.setAttribute(
"aria-label",Va),fa.setAttribute("title",Va))}var nt=document.getElementById("af-estado"),Nt=document.querySelector(".radio-controls");if(!nt&&Nt&&(nt=y('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Nt.
insertAdjacentElement("afterend",nt)),nt){var It=Ee?me==="reconnecting"?se>2?"Se cortó la señal · reconectando sola (intento "+se+")…":"Se cortó la señal · volviendo a conectar…":Da[me]||"":"";nt.textContent!==
It&&(nt.textContent=It),nt.hidden=!It}var bt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(bt&&bt.firstChild&&bt.firstChild.nodeType===3){var yt=Oa==="ligero"?"Ahorra datos":"Calidad normal";
bt.firstChild.nodeValue!==yt&&(bt.firstChild.nodeValue=yt)}}function Ja(){document.addEventListener("click",function(ta){var fa=ta.target;if(!(!fa||!fa.closest)){if(fa.closest(".radio-control-play-button")){ta.preventDefault(),
ta.stopImmediatePropagation(),ma();return}var Va=fa.closest(".radio-control-select-stream .dropdown-item");if(Va){ta.preventDefault(),ta.stopImmediatePropagation(),ha(/ahorra|ligero|64\s?kbps|\.aac/i.test(Va.textContent||
"")?"ligero":"normal"),Ia(Va),Ba();return}fa.closest(".radio-control-volume button")&&setTimeout(Ca,0)}},!0),document.addEventListener("input",function(ta){ta.target&&ta.target.closest&&ta.target.closest(".radio-control-\
volume-slider")&&Ca()},!0),window.addEventListener("online",function(){Ee&&me!=="playing"&&(se=Math.max(se,1),Ke())}),window.addEventListener("offline",function(){Ee&&me!=="playing"&&(clearTimeout(oa),oa=0,Ne("offline"))});
function We(){document.hidden||!Ee||(me==="reconnecting"||me==="offline"||pe&&pe.paused&&me!=="tap"||(me==="playing"||me==="buffering")&&Date.now()-Ta>t)&&(se=Math.max(se,1),Ke())}document.addEventListener("visibilitycha\
nge",We),window.addEventListener("pageshow",We),window.addEventListener("focus",We),l.push(function(){Ba(),xe.actualizar()})}return{instalar:Ja,play:ke,pause:Xe,toggle:ma,pintar:Ba,ponerCalidad:ha,estado:function(){return me},
sonando:function(){return Ee&&me!=="tap"},calidad:function(){return Oa},_audio:function(){return pe},_intento:function(){return se},_forma:function(){return ee()[0]}}})();function te(g){return String(g||"").replace(/\|/g,
" ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g," ").replace(
/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var xe=(function(){var g="mediaSession"in navigator?navigator.mediaSession:null,t="",d=null,S=0;function A(){if(!g)return;function H(X,pe){try{g.setActionHandler(X,pe)}catch{}}
H("play",function(){Be.play()}),H("pause",function(){Be.pause()}),H("stop",function(){Be.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(X){H(X,null)})}function B(){var H=Qe();
return d&&(!H.title||d.at>Date.now()-3e4)&&(H={title:d.title||H.title,artist:d.artist||H.artist,art:d.art||H.art}),H}function oe(){if(g){var H=B(),X=te(H.title)||e.station,pe=te(H.artist)||(H.title?e.station:e.tagline),Ee=H.
art||e.logo,me=X+"|"+pe+"|"+Ee,se=g.metadata,Ze=!!se&&se.title===X&&se.artist===pe&&!!se.artwork&&se.artwork.length===6;if((me!==t||!Ze)&&typeof window.MediaMetadata=="function")try{g.metadata=new window.MediaMetadata({title:X,
artist:pe,album:e.station,artwork:[96,128,192,256,384,512].map(function(oa){return{src:Ee,sizes:oa+"x"+oa}})}),t=me}catch{}try{g.playbackState=Be.sonando()?"playing":Be.estado()==="idle"?"none":"paused"}catch{}clearTimeout(
S),Be.sonando()&&(S=setTimeout($,2e4))}}function $(){!window.fetch||!Be.sonando()||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(H){return H.json()}).then(function(H){var X=H&&H.now_playing&&H.now_playing.
song;X&&(d={title:X.title||X.text||"",artist:X.artist||"",art:X.art||"",at:Date.now()})}).catch(function(){}).then(oe)}return{manejar:A,actualizar:oe,consultar:$}})();!s&&!E&&Be.instalar(),window.__afRadio=Be;function Te(){
var g=navigator.userAgent;return/iPhone|iPad|iPod/i.test(g)?"ios":/Android/i.test(g)?"android":"desktop"}var ra='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Ye=(function(){var g=0;function t(H){var X=String(H.title||H.name||"").trim();return H.
type==="streamer"?/@/.test(X)||!X?"Programa en vivo":X:/^pr[eé]dicas programadas/i.test(X)?"Prédicas":/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(X)?"Adoración y ministración":/^alabanza y coros/i.test(X)?"A\
labanza y coros":X}function d(H){return new Date(H).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function S(H){var X=new Date(H),pe=new Date,Ee=new Date(Date.now()+
864e5);return X.toDateString()===pe.toDateString()?"Hoy":X.toDateString()===Ee.toDateString()?"Mañana":X.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(me){return me.toUpperCase()})}function A(H){var X=[];
return H.slice().sort(function(pe,Ee){return pe.start_timestamp-Ee.start_timestamp}).forEach(function(pe){var Ee=pe.start_timestamp*1e3,me=Math.ceil(pe.end_timestamp/300)*3e5,se=t(pe),Ze=X[X.length-1];if(Ze&&Ze.n===se&&Ee<=
Ze.f+6e4){Ze.f=Math.max(Ze.f,me);return}X.push({n:se,a:Ee,f:me,vivo:pe.type==="streamer"})}),X}function B(H){var X=document.getElementById("af-prog-lista"),pe=Date.now(),Ee="";X&&(X.textContent="",A(H).filter(function(me){
return me.f>pe}).forEach(function(me){var se=me.a<=pe+6e4,Ze=se?"Ahora":S(me.a);if(Ze!==Ee){var oa=document.createElement("li");oa.className="af-dia",oa.textContent=Ze,X.appendChild(oa),Ee=Ze}var da=document.createElement(
"li"),Sa=document.createElement("b"),wa=document.createElement("span");if(da.className="af-bloque"+(se?" on":"")+(me.vivo?" vivo":""),Sa.textContent=me.n,wa.textContent=(se?"Hasta las ":d(me.a)+" a ")+d(me.f),da.appendChild(
Sa),da.appendChild(wa),se){var Ta=document.createElement("i");Ta.style.width=Math.min(100,Math.max(3,(pe-me.a)/(me.f-me.a)*100))+"%",da.appendChild(Ta)}X.appendChild(da)}),X.children.length||oe("Música cristiana las 24 h\
oras."))}function oe(H){var X=document.getElementById("af-prog-lista");if(X){X.textContent="";var pe=document.createElement("li");pe.className="af-dia",pe.textContent=H,X.appendChild(pe)}}function $(){De("af-prog"),!(Date.
now()-g<6e4)&&(g||oe("Buscando la programación…"),fetch("/api/station/"+e.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(H){return H.ok?H.json():Promise.reject()}).then(function(H){g=Date.now(),B(H)}).
catch(function(){g=0,oe("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:$}})(),ie='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-clo\
se="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ue=null;function Ge(){if(!(s||c||document.getElementById(
"af-hero"))){var g=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(p){we(),setInterval(function(){Be.pintar(),xe.actualizar()},1500);return}if(b){Ui({CFG:e,letras:Mn("chico"),donde:g,
limpiarTitulo:te,movil:i});return}g.insertAdjacentElement("afterbegin",y(qe)),document.body.appendChild(y(ie)),T&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+e.shortcode+'">Volver \
a la radio</a>')),document.body.appendChild(y($e)),document.body.appendChild(y(Re)),document.body.appendChild(y(aa)),document.body.appendChild(y(_e)),C||document.body.appendChild(y(Pe)),x.mount(document.getElementById("a\
f-firetext")),R.mount(document.getElementById("af-viz-mount")),a||R.play();var t=Te(),d=document.querySelector('.af-tab[data-tab="'+t+'"]'),S=document.querySelector('.af-pane[data-pane="'+t+'"]');if(d&&d.classList.add("a\
ctive"),S&&S.classList.add("active"),Ue=$i({api:(window.AF_WEB||e.webOrigin)+"/api/radio/escribenos",aviso:_,sonando:function(){return Be.sonando()},tocar:function(){Be.toggle()}}),ue=Wi({api:(window.AF_WEB||e.webOrigin)+
"/api/radio/escucha",quiere:function(){return Be.sonando()},suena:function(){return Be.estado()==="playing"},en:function(){return/\bAvivandoApp\b/.test(navigator.userAgent)?"app":Se?"web":"radio"}}),ne&&ue.pase(ne),be(),
we(),Ce(),!C&&location.hash==="#juegos"&&location.hostname===e.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}de.open()}if(location.hash==="#escribenos"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}Ue.abrir()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ye.abrir()}if(!C&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}I||De("af-inst")}}}function Qe(){function g(S){var A=document.querySelector(S);return A?(A.innerText||"").trim():""}var t=document.
querySelector("img.album_art"),d=g(".now-playing-title");return d===j&&(d=""),{title:d,artist:g(".now-playing-artist"),art:t?t.src:""}}function L(){var g=Qe();document.getElementById("af-np-art").src=g.art||"",document.getElementById(
"af-np-title").textContent=g.title||"—",document.getElementById("af-np-artist").textContent=g.artist||""}function we(){xe.manejar(),xe.actualizar(),Be.pintar()}function De(g){var t=document.getElementById(g);t&&(g==="a\
f-np"&&(L(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(L,1500)),t.classList.add("show"),document.body.style.overflow="hidden")}function Je(g){var t=document.getElementById(g);t&&(t.classList.
remove("show"),document.body.style.overflow="",g==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function F(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.
userChoice.then(function(){window.__afInstallPrompt=null})),De("af-inst")}function be(){document.addEventListener("click",function(g){var t=g.target.closest&&g.target.closest("a.album-art");if(t){g.preventDefault(),De("a\
f-np");return}if(g.target.closest&&g.target.closest("#af-cta-install")){if(g.preventDefault(),C){K(e.radioUrl+"#instalar");return}F();return}if(g.target.closest&&g.target.closest("#af-cta-share")){g.preventDefault(),v();
return}if(g.target.closest&&g.target.closest("#af-cta-games")){if(g.preventDefault(),O(e.webGames))return;if(C){K(e.radioUrl+"#juegos");return}de.open();return}if(g.target.closest&&g.target.closest("#af-cta-ministry")&&O(
e.webMinistry)){g.preventDefault();return}if(g.target.closest&&g.target.closest("#af-games-x")){g.preventDefault(),de.close(!0);return}if(g.target.closest&&g.target.closest("#af-games-play")){g.preventDefault();var d=document.
querySelector(".radio-control-play-button");d&&d.click(),setTimeout(de.sync,250);return}if(g.target.closest&&g.target.closest("#af-prog-chip")){g.preventDefault(),Ye.abrir();return}if(g.target.closest&&g.target.closest("\
#af-timer-chip")){g.preventDefault();var S=document.getElementById("af-timer-cancel");S&&(S.hidden=!na.end),De("af-timer");return}var A=g.target.closest&&g.target.closest(".af-opt");if(A){J(parseInt(A.getAttribute("data-\
min"),10));return}if(g.target.closest&&g.target.closest("#af-timer-cancel")){Y(!1);return}var B=g.target.getAttribute&&g.target.getAttribute("data-close");if(B){Je(B);return}if(g.target.classList&&g.target.classList.contains(
"af-overlay")){Je(g.target.id);return}var oe=g.target.getAttribute&&g.target.getAttribute("data-tab");if(oe){document.querySelectorAll(".af-tab").forEach(function(H){H.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(H){H.classList.remove("active")}),g.target.classList.add("active");var $=document.querySelector('.af-pane[data-pane="'+oe+'"]');$&&$.classList.add("active")}}),document.addEventListener("keyd\
own",function(g){g.key==="Escape"&&(Je("af-np"),Je("af-inst"),Je("af-timer"))})}var de=(function(){var g=null,t=!1,d=0;function S(){if(g){var oe=ua(),$=document.getElementById("af-games-play");$&&($.classList.toggle("on",
oe),$.setAttribute("aria-label",oe?"Pausar la radio":"Seguir la radio"));var H=Qe(),X=document.getElementById("af-games-np");X&&(X.querySelector("span").textContent=oe?"La radio sigue sonando":"La radio está en pausa",X.
querySelector("b").textContent=H.title?H.title+(H.artist?" · "+H.artist:""):"")}}function A(){if(location.hostname!==e.officialHost){location.href=e.radioUrl+"#juegos";return}if(g=g||document.getElementById("af-games"),
!(!g||t)){var oe=document.getElementById("af-games-frame");if(!oe.firstChild){var $=document.createElement("iframe");$.src=e.gamesUrl,$.title="Juegos del ministerio",$.setAttribute("allow","fullscreen; autoplay; gamepad;\
 screen-wake-lock; clipboard-write"),$.setAttribute("allowfullscreen",""),oe.appendChild($)}g.hidden=!1,t=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}S(),clearInterval(
d),d=setInterval(S,2e3)}}function B(oe){if(!(!g||!t)&&(g.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(d),d=0,oe))try{history.state&&history.state.afGames&&history.back()}catch{}}
return window.addEventListener("popstate",function(){t&&B(!1)}),{open:A,close:B,sync:S}})(),le=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function He(){
for(var g=document.querySelectorAll(".radio-control-select-stream"),t=0;t<g.length;t++)for(var d=document.createTreeWalker(g[t],NodeFilter.SHOW_TEXT,null),S;S=d.nextNode();){var A=(S.nodeValue||"").trim();if(A){for(var B=0;B<
le.length;B++)if(le[B][0].test(A)){A!==le[B][1]&&(S.nodeValue=le[B][1]);break}}}}var r=0;function _(g){var t=document.getElementById("af-toast");t&&(t.textContent=g,t.classList.add("show"),clearTimeout(r),r=setTimeout(function(){
t.classList.remove("show")},3400))}function U(){var g=e.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e.shareUrl).then(function(){_("Enlace copiado: "+
g)},function(){_("Comparte: "+g)}):_("Comparte: "+g)}function v(){var g={title:e.station,text:"Escucha "+e.station+" en vivo, las 24 horas.",url:e.shareUrl};if(navigator.share){navigator.share(g).catch(function(t){(!t||t.
name!=="AbortError")&&U()});return}U()}function fe(){Ue&&Ue.poner();var g=document.querySelector(".public-page .card .card-body.buttons");if(g){document.getElementById("af-next")||(g.insertAdjacentElement("afterbegin",y(
'<p id="af-next" hidden><span>A continuación</span><b></b></p>')),he="",je()),document.getElementById("af-timer-chip")||(g.appendChild(y('<button id="af-timer-chip" type="button">'+Z+"<span>Temporizador</span></button>")),
q()),document.getElementById("af-prog-chip")||g.appendChild(y('<button id="af-prog-chip" type="button">'+ra+"<span>Programación</span></button>"));var t=g.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="\
Historial"&&(t.textContent="Historial")}}var he="";function je(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+e.shortcode,{cache:"no-store"}).then(function(g){return g.json()}).then(function(g){la.poner(g);var t=g&&
!(g.live&&g.live.is_live)&&g.playing_next&&g.playing_next.song,d=document.getElementById("af-next");if(d){var S=t?t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";S&&S!==he&&(d.querySelector("b").textContent=S,
he=S),d.hidden=!S}}).catch(function(){})}var la=(function(){var g="";function t(d){var S=d&&d.live&&d.live.is_live,A=S&&d.now_playing&&d.now_playing.song||{},B=S&&!/@/.test(d.live.streamer_name||"")?te(d.live.streamer_name):
"",oe=S?te(A.title):"",$=S?te(A.artist):"";(/^en vivo\b/i.test(oe)||oe===e.station)&&(oe="");var H=S?"v|"+B+"|"+oe+"|"+$:"";if(H!==g){g=H,document.documentElement.classList.toggle("af-envivo",!!S);var X=document.querySelector(
"#af-live b"),pe=document.getElementById("af-envivo"),Ee=document.querySelector(".af-np-live b");if(X&&(X.textContent=S?"EN VIVO AHORA":"AL AIRE · 24/7"),Ee&&(Ee.textContent=S?"EN VIVO AHORA":"AL AIRE"),pe&&(pe.textContent=
"",pe.hidden=!S,S)){var me=document.createElement("b");me.textContent=oe||"Estamos en vivo",pe.appendChild(me);var se=$||B;if(se){var Ze=document.createElement("span");Ze.textContent="con "+se,pe.appendChild(Ze)}}document.
title=S?"● En vivo: "+(oe||B||$||e.station):e.title}}return{poner:t}})();(function(){if(s||E||!window.fetch)return;var g=Date.now(),t=!1;function d(){return!Be.sonando()&&!(Ue&&Ue.ocupado())&&!document.querySelector(".\
af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function S(){t&&d()&&!document.hidden&&(t=!1,location.reload())}function A(B){if(!document.hidden){if(t){S();return}Date.now()-g<B||(g=Date.
now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(oe){return oe.ok?oe.text():""}).then(function(oe){var $=/__afVersion\s*=\s*["']([^"']+)["']/.exec(oe);$&&$[1]!==window.__afVersion&&(t=!0,S())}).
catch(function(){}))}}document.addEventListener("visibilitychange",function(){A(20*6e4)}),window.addEventListener("pageshow",function(B){A(B.persisted?6e4:20*6e4)}),window.__afMirarVersion=A})();var na={end:0,iv:0};function ua(){
return Be.sonando()}function o(){for(var g=document.querySelectorAll("audio"),t=0;t<g.length;t++){var d=g[t];if(d.getAttribute("src")){var S=!d.paused;try{d.pause()}catch{}d.removeAttribute("src");try{d.load()}catch{}S&&
!Be.sonando()&&Be.play()}}}function V(){Be.sonando()&&Be.pause()}function ce(g){return(g<10?"0":"")+g}function h(g){return g<60?g+" min":Math.floor(g/60)+" h"+(g%60?" "+g%60:"")}function q(){var g=document.getElementById(
"af-timer-chip");if(g){var t=g.querySelector("span"),d=na.end-Date.now();if(!na.end||d<=0){t.textContent="Temporizador",g.classList.remove("on"),g.setAttribute("aria-label","Temporizador para apagar la radio");return}var S=Math.
floor(d/6e4),A=Math.floor(d%6e4/1e3);t.textContent="Se apaga en "+S+":"+ce(A),g.classList.add("on"),g.setAttribute("aria-label","La radio se apaga en "+(S+1)+" minutos. Toca para cambiarlo")}}function N(){if(na.end&&Date.
now()>=na.end){Y(!0),V(),_("La radio se apagó. ¡Que descanses!");return}q()}function J(g){g&&(na.end=Date.now()+g*6e4,clearInterval(na.iv),na.iv=setInterval(N,1e3),q(),Je("af-timer"),_("La radio se apagará en "+h(g)+"\
."))}function Y(g){na.end=0,clearInterval(na.iv),na.iv=0,q(),g||(Je("af-timer"),_("Temporizador quitado."))}function Ce(){He(),fe();var g=!1,t=new MutationObserver(function(){g||(g=!0,setTimeout(function(){g=!1,He(),fe(),
o(),Be.pintar(),xe.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(je,3e4),window.addEventListener("pageshow",N),window.addEventListener(
"focus",N)}document.addEventListener("visibilitychange",function(){s||E||(document.hidden?(x.pause(),R.pause()):(x.play(),a||R.play(),je(),N()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",Ge):Ge()})();})();