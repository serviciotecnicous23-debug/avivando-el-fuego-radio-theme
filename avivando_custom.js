/* AVIVANDO EL FUEGO · Radio · v27 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var Ft=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Qt(){let s=document.createElement("canvas");s.width=1408,s.height=704;let l=s.getContext("2d");l.fillStyle="#fff";for(let H of Ft)l.save(),l.translate(
H.x,H.y),l.scale(H.e,H.e),l.fill(new Path2D(H.d)),l.restore();return s}function Bt(s){return'<svg class="af-letras" viewBox="'+(s==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+s+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+Ft.map(H=>'<path \
fill="url(#af-g-'+s+')" transform="translate('+H.x+" "+H.y+") scale("+H.e+')" d="'+H.d+'"/>').join("")+"</svg>"}var Ct=s=>(s=Math.max(0,Math.round(s||0)),Math.floor(s/60)+":"+String(s%60).padStart(2,"0")),Gt=s=>{let l=Math.max(1,Math.round(s/60));return l<60?l+" min":Math.floor(l/60)+" h"+(l%60?" "+l%60+" min":"")},Vt=s=>String(s||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),la=s=>s.charAt(0).toUpperCase()+s.slice(1),ca=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Zt=s=>la(ca.reduce((l,[H,ke])=>l.replace(H,ke),s)),Wt=s=>s+(s===1?" canción":" canciones"),Ot=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],ua=s=>{let l=Ot.find(([H])=>H.test(s));return l?l[1]:s},Xt=s=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${s.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${s.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${s.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${s.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${s.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${s.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${s.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Yt=s=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${s.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${s.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Jt=s=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${s.quitar}</button>
      <div class="cb-busca">${s.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
  </div></div>`;function Kt(s){let{$:l,I:H,CFG:ke,O:k,recordar:$e,motor:Le,limpiarTitulo:et,movil:ge}=s,u="/api/station/"+ke.shortcode+"/",y=a=>a.f?a.u||(a.u=URL.createObjectURL(a.f)):u+"file/"+a.id+"/play",x=(a,o,r)=>{let p=document.
createElement(a);return o&&(p.className=o),r!=null&&(p.textContent=r),a==="button"&&(p.type="button"),p},g=(a,o)=>{a.textContent!==o&&(a.textContent=o)},U=null,te,X,Se,ue,_e,K,ae,S=null,Y=!1,de=!1,Fe=1,xe=0,F=0,P=(k.fila||
[]).slice(),Q=P.length?0:-1,Ne=(a,o)=>(a==null?o:a)/100,me=(a,o,r)=>{let p=U.currentTime,j=a.gain,A=j.value;j.cancelScheduledValues(p),j.setValueAtTime(A,p),j.linearRampToValueAtTime(o,p+r)};function ut(a){U=a.ctx,te=a.G(
Ne(k.volMus,60)),X=a.G(1),Se=a.G(Ne(k.volSep,80)),te.connect(X),[X,Se].forEach(r=>{r.connect(a.maestro),r.connect(a.casa)});let o=(r,p)=>{let j=new Audio,A=a.G(p);j.preload="auto",U.createMediaElementSource(j).connect(A),
A.connect(r);try{j.load()}catch{}return{a:j,g:A,m:null,src:"",t:0,espera:!1}};ue=o(te,0),_e=o(te,0),K=o(Se,1),ae=o(a.casa,1),[ue,_e].forEach(r=>{r.a.addEventListener("timeupdate",()=>{r===S&&!r.a.loop&&!r.a.paused&&!Y&&k.
sola!==!1&&P[Q+1]&&r.a.duration>20&&r.a.duration-r.a.currentTime<1.4+.8&&Z(Q+1)}),r.a.addEventListener("ended",()=>{r===S&&J()}),r.a.addEventListener("error",()=>{r===S&&r.src&&r.m&&dt(r)}),["playing","pause","waiting"].
forEach(p=>r.a.addEventListener(p,()=>{r===S&&(r.espera=p==="waiting",He())}))}),K.a.addEventListener("ended",()=>{xe=0,L()}),K.a.addEventListener("error",()=>{!xe||!K.src||(xe=0,L(),be())}),ae.a.addEventListener("ended",
()=>ee())}let ye=()=>!!(S&&S.m&&!S.a.paused&&!S.a.ended);function Z(a){let o=P[a];if(!o)return;Le(),ee();let r=S===ue?_e:ue,p=S,j=ye();clearTimeout(r.t),Y=de=!1,p&&(clearTimeout(p.t),me(p.g,0,j?1.4:.04),p.t=setTimeout(()=>{
p.a.pause(),p.m=null,Be()},j?1.4*1e3+80:60)),S=r,Q=a,r.m=o,r.espera=!0;let A=y(o);r.src!==A||r.a.error?(r.src=A,r.a.src=A):r.a.currentTime>.2&&(r.a.currentTime=0),r.a.loop=!!k.repite,me(r.g,1,j?.5:.05);let W=r.a.play();W&&
W.catch(()=>{r===S&&He()}),Me(),p||setTimeout(Be,1500)}function Be(){if(!U||!S)return;let a=S===ue?_e:ue,o=P[Q+1];if(!o||!a.a.paused)return;let r=y(o);a.src!==r&&(a.src=r,a.a.src=r)}function je(){if(ye()&&!Y){let a=S;clearTimeout(
a.t),me(a.g,0,.12),a.t=setTimeout(()=>a.a.pause(),140);return}if(S&&S.m&&S.m===P[Q]&&!S.a.ended&&!S.a.error){Le(),clearTimeout(S.t),Y=!1,me(S.g,1,.15);let a=S.a.play();a&&a.catch(()=>{}),He();return}Z(Math.max(Q,0))}function tt(){
if(!ye()||Y)return;let a=S;Y=!0,clearTimeout(a.t),me(a.g,0,3),a.t=setTimeout(()=>{a.a.pause(),a.m=null,Y=!1,P[Q+1]&&Q++,Me()},3*1e3+60),He()}function J(){if(k.sola!==!1&&P[Q+1]){Z(Q+1);return}S.m=null,P[Q+1]?Q++:de=!0,Me()}
function dt(a){let o=a.m;a.m=null,a.src="",it="«"+o.t+"» no se pudo tocar.",Ze=Date.now()+6e3,o.id&&be(),Me(),k.sola!==!1&&P[Q+1]&&q.e!=="cerrada"&&setTimeout(()=>{!ye()&&P[Q+1]&&Z(Q+1)},900)}let it="",Ze=0;function ft(){
if(ee(),ye()){clearTimeout(S.t),Y=!1,me(S.g,0,.2);let a=S;a.t=setTimeout(()=>a.a.pause(),230)}xe&&(xe=0,K.a.pause(),L())}function Qe(a){if(!U)return;let o=Math.min(a&&k.baja!==!1?.18:1,xe?.3:1);o!==Fe&&(X.gain.setTargetAtTime(
o,U.currentTime,o<Fe?.09:.5),Fe=o);let r=Ne(k.volSep,80)*(a&&k.baja!==!1?.5:1);r!==at&&(Se.gain.setTargetAtTime(r,U.currentTime,.1),at=r)}let at=-1,ne=()=>{k.fila=P.filter(a=>a.id).slice(0,80).map(({id:a,t:o,a:r,s:p,art:j})=>({
id:a,t:o,a:r,s:p,art:j})),$e()};function ve(a){P.push(a),Q<0?Q=0:de&&!ye()&&(Q=P.length-1,de=!1),ne(),Be(),Me()}function gt(a){for(let o of a){if(o.type&&!/^(audio|video)\//.test(o.type))continue;let r={f:o,t:et(o.name.replace(
/\.[^.]+$/,""))||o.name,a:"De este equipo",s:0},p=new Audio;p.preload="metadata",p.onloadedmetadata=()=>{isFinite(p.duration)&&(r.s=p.duration,Me()),p.removeAttribute("src")},p.src=y(r),ve(r)}}function rt(a){let o=P[a];if(o){
if(S&&S.m===o){let r=S;clearTimeout(r.t),Y=!1,me(r.g,0,.3),r.m=null,r.t=setTimeout(()=>r.a.pause(),320)}P.splice(a,1),o.u&&setTimeout(()=>URL.revokeObjectURL(o.u),800),(a<Q||Q>=P.length)&&(Q=P.length?Math.max(Q-1,0):-1),
ne(),Me()}}function We(a,o){if(o<0||o>=P.length||o===a)return;let r=P[Q],[p]=P.splice(a,1);P.splice(o,0,p),Q=P.indexOf(r),ne(),Be(),st()}let Ge=!1;function Xe(a,o,r){if(a.button)return;a.preventDefault();let p=a.currentTarget,
j=[...l("lista").children],A=j.length>1?Math.abs(j[1].offsetTop-j[0].offsetTop):o.offsetHeight,W=a.clientY,$=r;Ge=!0;try{p.setPointerCapture(a.pointerId)}catch{}o.classList.add("cb-lleva");let we=pe=>{let Ke=pe.clientY-W;
o.style.transform=`translateY(${Ke}px)`,$=Math.max(0,Math.min(j.length-1,r+Math.round(Ke/A))),j.forEach((ie,re)=>{ie!==o&&(ie.style.transform=re>r&&re<=$?`translateY(${-A}px)`:re<r&&re>=$?`translateY(${A}px)`:"")})},De=()=>{
p.removeEventListener("pointermove",we),Ge=!1,$!==r?We(r,$):st()};p.addEventListener("pointermove",we),p.addEventListener("pointerup",De,{once:!0}),p.addEventListener("pointercancel",De,{once:!0})}function st(){if(Ge)return;
let a=l("lista");a.textContent="",P.forEach((r,p)=>{let j=x("li",p===Q?"on":p<Q?"ya":""),A=x("button","cb-mango"),W=x("button","cb-cancion"),$=x("button","cb-x"),we=x("span");A.innerHTML=H.mango,A.setAttribute("aria-labe\
l","Mover «"+r.t+"»: arrastra, o usa las flechas"),A.onpointerdown=De=>Xe(De,j,p),A.onkeydown=De=>{let pe=De.key==="ArrowUp"?-1:De.key==="ArrowDown"?1:0;if(!pe)return;De.preventDefault(),We(p,p+pe);let Ke=a.children[Math.
max(0,Math.min(P.length-1,p+pe))];Ke&&Ke.firstChild.focus()},we.append(x("b","",r.t),x("small","",[r.a,r.s?Ct(r.s):""].filter(Boolean).join(" · "))),W.append(we),W.setAttribute("aria-label","Tocar ya «"+r.t+"»"),W.onclick=
()=>Z(p),$.innerHTML=H.quitar,$.setAttribute("aria-label","Quitar «"+r.t+"» de la fila"),$.onclick=()=>rt(p),j.append(A,W,$),a.appendChild(j)});let o=P.reduce((r,p)=>r+(p.s||0),0);l("m-cabeza").hidden=!P.length,g(l("m-\
total"),Wt(P.length)+(o?" · "+Gt(o):""))}function He(){let a=P[Q],o=ye();if(l("plato").hidden=!a,l("m-vacia").hidden=!!a,!a)return;g(l("m-que"),a.t),g(l("m-quien"),Date.now()<Ze?it:o&&S.espera?"Cargando…":Y?"Bajando…":
a.a||"De la radio");let r=l("m-foto"),p=a.art||"/static/img/generic_song.jpg";r.dataset.de!==p&&(r.dataset.de=p,r.src=p);let j=l("m-play"),A=o&&!Y;j.dataset.va!==String(A)&&(j.dataset.va=String(A),j.firstChild.innerHTML=
A?H.pausa:H.play,g(j.lastChild,A?"Pausa":"Tocar")),l("m-sigue").disabled=!P[Q+1],l("m-parar").disabled=!A,l("m-repite").setAttribute("aria-pressed",String(!!k.repite)),Je()}let Me=()=>{st(),He()},Ye=!1;function Je(){let a=P[Q];
if(a){let o=S&&S.m===a?S.a:null,r=o&&isFinite(o.duration)&&o.duration?o.duration:a.s||0,p=o?o.currentTime:0,j=l("m-avance");Ye||(j.value=r?Math.round(p/r*1e3):0,g(l("m-va"),Ct(p)),g(l("m-falta"),"-"+Ct(r-p))),j.disabled=
!o,l("m-falta").dataset.tono=ye()&&!k.repite&&r-p<20?"ojo":""}if(xe){let o=l("pads").querySelector("[aria-pressed=true]"),r=K.a;o&&r.duration&&(o.querySelector("i").style.transform=`scaleX(${r.currentTime/r.duration})`,g(
o.querySelector("small"),"Quedan "+Math.ceil(r.duration-r.currentTime)+" s"))}}setInterval(Je,250);let nt=new Map,v=()=>(k.sep||[]).slice(0,12);function L(){let a=l("pads"),o=v();a.textContent="",o.forEach((r,p)=>{let j=x(
"button","cb-pad");j.dataset.k=r.k||"",j.setAttribute("aria-pressed",String(xe===r.id)),j.append(x("i"),x("b","",r.t),x("small","",[r.a,r.s?Math.round(r.s)+" s":""].filter(Boolean).join(" · "))),p<9&&!ge&&j.append(x("kb\
d","",String(p+1))),j.onclick=()=>B(r),a.appendChild(j)}),l("s-volumen").hidden=!o.length,g(l("s-nota"),o.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":q.e==="cerrada"?"Entra al panel en \
este navegador para traer los separadores de la radio.":q.e==="lista"?"Elige los que quieras tener a mano.":q.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la ra\
dio…")}function B(a){if(Le(),clearTimeout(K.t),xe===a.id){xe=0,me(K.g,0,.25),K.t=setTimeout(()=>K.a.pause(),270),L();return}xe=a.id,K.g.gain.cancelScheduledValues(0),K.g.gain.value=1,K.src=nt.get(a.id)||y(a),K.a.src=K.
src;let o=K.a.play();o&&o.catch(()=>{}),L(),setTimeout(le,400)}let fe=!1;async function le(){if(!(fe||q.e!=="lista")){fe=!0;for(let a of v())if(!nt.has(a.id))try{let o=await fetch(y(a));o.ok&&nt.set(a.id,URL.createObjectURL(
await o.blob()))}catch{}fe=!1}}let q={e:"nada",todas:[],grupos:[],p:null},Te=async a=>{let o=await fetch(u+a,{headers:{Accept:"application/json"}});if(o.status===401||o.status===403)throw Object.assign(new Error("sesión"),
{cerrada:!0});if(!o.ok)throw new Error(String(o.status));return o.json()},Ie=a=>{let o=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(a||"");if(!o)return{t:et(a)||"Separador",a:"",k:""};let r=Vt(o[2]);return{t:Zt(o[3]),a:Zt(o[1]),
k:/fuego/.test(r)?"fuego":/adorac/.test(r)?"adoracion":/alabanza/.test(r)?"alabanza":""}};function Ve(){return q.e==="cargando"||q.e==="lista"?q.p:(q.e="cargando",N(),q.p=Promise.all([Te("files"),Te("playlists").catch(()=>[])]).
then(([a,o])=>{let r=new Set(o.filter(A=>A.is_enabled).map(A=>A.id)),p=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});q.todas=(Array.isArray(a)?a:a.rows||[]).map(A=>{let W=[...new Set((A.playlists||[]).filter(pe=>!r.
size||r.has(pe.id)).map(pe=>ua(pe.name)))],$=W.includes("Separadores")?Ie(A.title):null,we=$?$.t:et(A.title)||String(A.path||"").split("/").pop().replace(/\.[^.]+$/,""),De=$?$.a:et(A.artist)||"";return{id:A.id,t:we,a:De,
s:A.length||0,art:A.art?String(A.art).replace(/^https?:\/\/[^/]+/,""):"",g:W,k:$?$.k:"",n:$?A.artist||"":we,q:Vt([we,De,A.title,A.artist,A.album].concat(W).join(" "))}}).sort((A,W)=>p.compare(A.n,W.n));let j=new Map;q.todas.
forEach(A=>A.g.forEach(W=>j.set(W,(j.get(W)||0)+1))),q.grupos=Ot.map(A=>A[1]).filter(A=>j.has(A)).concat([...j.keys()].filter(A=>!Ot.some(W=>W[1]===A))).map(A=>[A,j.get(A)]),q.e="lista",k.sep||(k.sep=q.todas.filter(A=>A.
g.includes("Separadores")).slice(0,8).map(Oe),$e())}).catch(a=>{q.e=a.cerrada?"cerrada":"error"}).then(()=>{N(),L()}))}function be(){Te("playlists").catch(a=>{a.cerrada&&(q.e="cerrada",L(),s.alAire()||_("fila"))})}let Ae=()=>{
(q.e==="cerrada"||q.e==="error")&&(q.e="nada",Ve())};document.addEventListener("visibilitychange",()=>{!document.hidden&&q.e==="cerrada"&&Ae()});let Oe=({id:a,t:o,a:r,s:p,k:j})=>({id:a,t:o,a:r,s:p,k:j}),Pe=()=>{try{return document.
activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},t="fila",n="",d="",E=80,w=null;function _(a){t=a,n=a==="sep"?"Separadores":"",d="",E=80,l("busca").value="",l("bib").hidden&&(w=Pe()?document.
activeElement:null),g(l("bib-t"),a==="sep"?"Elige tus separadores":"Canciones de la radio"),l("bib").hidden=!1,s.tapar(!0),l("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}Ae(),Ve(),N(),l(ge?"bib-x":
"busca").focus({preventScroll:!0})}let V=0;function O(a){if(!l("bib").hidden&&(ee(),l("bib").hidden=!0,s.tapar(!1),w?w.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!a))try{history.state&&
history.state.afBib&&(V++,history.back())}catch{}}let f=()=>V?(V--,!0):l("bib").hidden?!1:(O(!0),!0),T=a=>t==="sep"?v().some(o=>o.id===a.id):P.some(o=>o.id===a.id);function m(a,o){let r=T(o);a.classList.toggle("on",r);let p=a.
querySelector(".cb-signo");p.innerHTML=r?H.bien:H.mas,a.querySelector(".cb-cancion").setAttribute("aria-label",(t==="sep"?r?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+o.t+"»")}function z(a){let o=x("li"),r=x("button",
"cb-redondo cb-oir"),p=x("button","cb-cancion"),j=x("span");return o.dataset.id=a.id,r.innerHTML=F===a.id?H.pausa:H.play,r.setAttribute("aria-label","Oír antes «"+a.t+"», solo tú"),r.onclick=()=>oe(a),j.append(x("b",
"",a.t),x("small","",[a.a,Ct(a.s)].filter(Boolean).join(" · "))),p.append(j,x("i","cb-signo")),p.onclick=()=>{if(t==="fila")ve({id:a.id,t:a.t,a:a.a,s:a.s,art:a.art});else if(T(a))k.sep=v().filter(A=>A.id!==a.id),$e(),L();else if(v().
length>=12){g(l("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else k.sep=v().concat([Oe(a)]),$e(),L(),le();m(o,a),M()},o.append(r,p),m(o,a),o}function M(){let a=P.length,o=P.reduce((r,p)=>r+(p.s||0),0);g(l(
"bib-cuenta"),q.e!=="lista"?"":t==="sep"?v().length+" de 12 a mano":a?"En tu fila: "+Wt(a)+" · "+Gt(o):"Toca una canción para agregarla")}function N(){if(l("bib").hidden)return;let a=l("canciones"),o=l("bib-dice"),r=l(
"grupos"),p=q.e==="lista";if(a.textContent="",o.textContent="",r.textContent="",l("busca").disabled=!p,M(),!p){let W=x("p","",q.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en e\
ste navegador. La cabina queda abierta: al volver, aparecen aquí.":q.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(o.appendChild(W),q.e==="c\
errada"){let $=x("a","cb-fuerte","Entrar al panel");$.href="/login",$.target="_blank",$.rel="noopener",o.appendChild($)}if(q.e!=="cargando"){let $=x("button","cb-suave",q.e==="cerrada"?"Ya entré":"Intentar otra vez");$.
onclick=()=>{Ae()},o.appendChild($)}return}[["",q.todas.length]].concat(q.grupos).forEach(([W,$])=>{let we=x("button","",(W||"Todas")+" "+$);we.setAttribute("aria-pressed",String(W===n)),we.onclick=()=>{n=W,E=80,N(),a.scrollTop=
0},r.appendChild(we)});let j=Vt(d).split(/\s+/).filter(Boolean),A=q.todas.filter(W=>(!n||W.g.includes(n))&&j.every($=>W.q.includes($)));A.length||o.appendChild(x("p","",d?`No encuentro «${d}»${n?" en "+n:""}. Prueba co\
n otra palabra.`:"No hay canciones aquí.")),A.slice(0,E).forEach(W=>a.appendChild(z(W))),a.dataset.hay=String(A.length>E)}l("canciones").addEventListener("scroll",a=>{let o=a.currentTarget;if(o.dataset.hay==="true"&&o.scrollTop+
o.clientHeight>o.scrollHeight-500){let r=o.scrollTop;E+=80,N(),o.scrollTop=r}},{passive:!0});function ce(){l("canciones").querySelectorAll("li").forEach(a=>{let o=Number(a.dataset.id)===F;a.firstChild.innerHTML=o?H.pausa:
H.play,a.firstChild.classList.toggle("on",o)})}function oe(a){if(Le(),F===a.id){ee();return}F=a.id,ae.src=y(a),ae.a.src=ae.src;let o=ae.a.play();o&&o.catch(()=>{}),ce(),g(l("bib-cuenta"),"Oyes «"+a.t+"». Esto no sale al\
 aire.")}function ee(){F&&(F=0,ae.a.pause(),ce(),M())}l("m-vol").value=k.volMus==null?60:k.volMus,l("s-vol").value=k.volSep==null?80:k.volSep,l("m-baja").checked=k.baja!==!1,l("m-sola").checked=k.sola!==!1,l("m-play").onclick=
je,l("m-sigue").onclick=()=>Z(Q+1),l("m-parar").onclick=tt,l("m-repite").onclick=()=>{k.repite=!k.repite,$e(),S&&(S.a.loop=k.repite),He()},l("m-vol").oninput=a=>{k.volMus=Number(a.target.value),$e(),U&&te.gain.setTargetAtTime(
k.volMus/100,U.currentTime,.03)},l("s-vol").oninput=a=>{k.volSep=Number(a.target.value),$e()},l("m-baja").onchange=a=>{k.baja=a.target.checked,$e()},l("m-sola").onchange=a=>{k.sola=a.target.checked,$e()},l("m-avance").oninput=
a=>{let o=S&&S.a;if(!o||!isFinite(o.duration))return;Ye=!0;let r=Number(a.target.value)/1e3*o.duration;g(l("m-va"),Ct(r)),g(l("m-falta"),"-"+Ct(o.duration-r))},l("m-avance").onchange=a=>{let o=S&&S.a;Ye=!1,o&&isFinite(o.
duration)&&(o.currentTime=Math.min(Number(a.target.value)/1e3*o.duration,o.duration-1))},l("m-vaciar").onclick=()=>{let a=ye()?S.m:null;for(let o=P.length-1;o>=0;o--)P[o]!==a&&rt(o);a||(Q=-1,Me())},l("m-radio").onclick=()=>_(
"fila"),l("s-elige").onclick=()=>_("sep"),l("archivos").onchange=a=>{gt(a.target.files),a.target.value=""},l("bib-x").onclick=l("bib-listo").onclick=()=>O(),l("bib").addEventListener("click",a=>{a.target.id==="cb-bib"&&O()});
let Ce=0;l("busca").oninput=a=>{clearTimeout(Ce);let o=a.target.value.trim();Ce=setTimeout(()=>{d=o,E=80,N(),l("canciones").scrollTop=0},120)},l("busca").onkeydown=a=>{a.key==="Enter"&&a.target.blur()},l("m-foto").onerror=
a=>{let o=a.target;o.src.indexOf("generic_song")<0&&(o.src="/static/img/generic_song.jpg")};function Ee(a){if(!l("bib").hidden)return a.key==="Escape"?(O(),!0):!1;if(a.key===" "&&P.length&&!Pe())return a.preventDefault(),
document.activeElement&&document.activeElement.blur(),je(),!0;let o=/^[1-9]$/.test(a.key)?v()[Number(a.key)-1]:null;return o?(B(o),!0):!1}return Me(),L(),setTimeout(Ve,700),{conectar:ut,nivelar:Qe,callar:ft,precargar:le,
tecla:Ee,atras:f,cerrar:O,abierta:()=>!l("bib").hidden,cancion:()=>ye()&&!Y?S.m:null,separador:()=>xe,_:()=>({lista:P.map(a=>a.t),i:Q,suena:ye(),bib:q.e,todas:q.todas.length,va:S?S.a.currentTime:0,nivel:Fe,guardados:nt.size,
plato:S===ue?"A":S===_e?"B":""})}}var da=[1875,2344,2812],zt=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,fa=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,ea=s=>new Promise(l=>setTimeout(l,s)),ta=s=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${s.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${s.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function pa(s){s=s.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let l=/^(.+?)\s*\((.+)\)$/.exec(s),H=l?l[1]:s,ke=l?l[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(l?l[2]:"")?"Pantalla "+H:(zt.test(H)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(H)?"Parlantes":H)+(ke?" · "+ke:"")}function aa({$:s,O:l,recordar:H,motor:ke,suave:k,hoja:$e,cerrarHoja:Le,avisar:et,pintar:ge,abrirMic:u,yo:y}){let x=null,g=null,U=null,te=null,X=!1,Se=!1,ue=!1,_e="",K="",ae="",S=0,
Y=[],de=()=>l.volOido==null?100:l.volOido,Fe=(v,L)=>{v.textContent!==L&&(v.textContent=L)};function xe(v){x=v.ctx,g=v.G(1),U=v.G(0),te=v.G(de()/100);let L=v.limitador();return v.llave.connect(U),U.connect(g),g.connect(L),
L.connect(te),te.connect(x.destination),me(),g}function F(v){v=v.filter(B=>B.kind==="audiooutput"&&B.label);let L=v.find(B=>B.deviceId==="default");Y=v.filter(B=>B.deviceId&&!/^(default|communications)$/.test(B.deviceId)).
map(B=>({id:B.deviceId,t:B.label,n:pa(B.label),base:!!L&&L.label.endsWith(B.label)})),me()}let P=()=>Y.find(v=>v.id===l.salida)||Y.find(v=>v.base)||{id:"",t:"",n:""},Q=()=>Y.length>1&&!!(x&&x.setSinkId),Ne=()=>[l.salida||
""].concat(y().mics.map(v=>v.id),Y.map(v=>v.id)).join("|");async function me(){if(!x||!x.setSinkId)return;let v=Y.some(L=>L.id===l.salida)?l.salida:"";if(x.sinkId!==v){try{await x.setSinkId(v)}catch{if(v)try{await x.setSinkId(
"")}catch{}}x.state!=="running"&&x.resume().catch(()=>{})}}let ut=v=>{v.setSinkId&&Y.some(L=>L.id===l.salida)&&v.setSinkId(l.salida).catch(()=>{})};function ye(v,L){let B=(le,q)=>{let Te=document.createElement("option");
Te.value=le,Te.textContent=q,v.appendChild(Te)},fe=Y.find(le=>le.base);B("",fe?fe.n+" (la de este equipo)":"La de este equipo"),Y.forEach(le=>{le!==fe&&B(le.id,le.n)}),v.value=Y.some(le=>le.id===l.salida&&le!==fe)?l.salida:
"",v.onchange=async()=>{l.salida=v.value,H(),_e="",X&&k(U,0,.005),await me(),L()}}let Z=()=>{let v=y().flujo;return!!v&&v.getAudioTracks()[0].getSettings().echoCancellation===!0},Be=()=>Se||X||!!l.oirme&&!ue,je=()=>{y().
flujo&&l.modo!=="mesa"&&!Z()&&!Be()&&u(!0)};async function tt(v){if(Se||y().ocupado)return;if(X){l.oirme=!1,H(),dt();return}l.oirme=!0,H(),Se=!0,ue=!1,ke(),ge();let L="";try{if((!y().flujo||Z())&&!await u(!!y().flujo))return;
L=y().fase==="lista"?await it():_e===Ne()||zt.test(P().t)?"bien":"aire"}finally{Se=!1,ge()}L==="bien"?J():L==="bocina"?(ue=!0,je(),v?et("Eso suena por la bocina. Conecta tus audífonos para oírte."):Ze("bocina")):L==="a\
ire"?Ze("aire"):v||et("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function J(){y().flujo&&(X=!0,ue=!1,_e=Ne(),rt=ve=st=Xe=0,ne.length=0,k(U,1,.04),ge(),setTimeout(
ge,1600))}function dt(){X=!1,U&&k(U,0,.008),ge(),y().fase==="lista"&&je()}async function it(){for(let be=0;be<12&&!y().senal;be++)await ea(100);if(!y().senal)return"sordo";let v=y().crudo,L=new Float32Array(v.frequencyBinCount),
B=x.sampleRate/v.fftSize,fe=da.map(be=>Math.round(be/B)),le=x.currentTime+.14,q=[];v.smoothingTimeConstant=0,fe.forEach((be,Ae)=>{let Oe=x.createOscillator(),Pe=x.createGain(),t=le+Ae*.17;Oe.frequency.value=be*B,Pe.gain.
setValueAtTime(0,t),Pe.gain.linearRampToValueAtTime(.13,t+.012),Pe.gain.setValueAtTime(.13,t+.09),Pe.gain.exponentialRampToValueAtTime(4e-4,t+.27),Oe.connect(Pe),Pe.connect(x.destination),Oe.start(t),Oe.stop(t+.3)});for(let be=performance.
now()+1250;performance.now()<be;await ea(15))v.getFloatFrequencyData(L),q.push({t:x.currentTime,nota:fe.map(Ae=>Math.max(L[Ae-1],L[Ae],L[Ae+1])),lado:fe.map(Ae=>Math.max(L[Ae-5],L[Ae+5]))});if(q.length<20)return"sordo";let Te=be=>be.
sort((Ae,Oe)=>Ae-Oe)[be.length>>1],Ie=l.fuga&&l.fuga.con===Ne()?Math.min(-40,l.fuga.db+8):-66,Ve=0;S=-99;for(let be=0;be<.6;be+=.015){let Ae=fe.map((Oe,Pe)=>{let t=le+Pe*.17+be,n=q.filter(w=>w.t>=t+.02&&w.t<=t+.1),d=q.filter(
w=>w.t>=t-.075&&w.t<=t-.01);if(!n.length||!d.length)return 0;let E=Te(n.map(w=>w.nota[Pe]));return E>Ie&&E-Te(n.map(w=>w.lado[Pe]))>8&&E-Te(d.map(w=>w.nota[Pe]))>8?E:0}).filter(Boolean);Ae.length>Ve&&(Ve=Ae.length,S=Math.
min(...Ae),ae=Ve+" de 3, "+Math.round(S)+" dB, "+Math.round(be*1e3)+" ms")}return Ve||(ae="ninguno"),Ve>1?"bocina":"bien"}function Ze(v){let L=()=>{Le(),l.oirme=!1,H()},B=()=>{Le(),X&&(X=!1,k(U,0,.008)),tt()},fe=()=>{Le(),
ue=!1,Z()?u(!0).then(J):J()},[le,q,Te]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y p\
rueba otra vez.</p>",[["Ahora no",L],["Sí, son audífonos",()=>{l.fuga={con:Ne(),db:Math.round(S)},H(),fe()}],["Probar otra vez",B,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al aire. Si tu voz sale p\
or una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{L(),je()}],["Sí, oírme",fe,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo \
tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(y().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",y().fase==="lista"?[["Cerrar",Le],["Probar",B,"fuerte"]]:
[["Entendido",Le,"fuerte"]]]}[v];$e(le,q+(Q()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),Te),s("s\
alida")&&ye(s("salida"),()=>{(v!=="aire"||zt.test(P().t))&&B()})}function ft(){K||(K=Ne()),X&&k(U,0,.005)}function Qe(){let v=K!==Ne();if(K="",me(),!v){X&&k(U,1,.05);return}let L=X;X=!1,_e="",ue=!1,ge(),y().fase==="lista"?
l.oirme&&y().flujo&&setTimeout(()=>{!X&&l.oirme&&tt(!0)},700):L&&(et("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),ue=!0,je())}let at=new Float32Array(512),ne=[],ve=0,gt=0,rt=0,We=0,Ge=0,Xe=0,st=0;
function He(v){if(!X||y().mudo){ne.length=0;return}let L=y().crudo;L.smoothingTimeConstant=0,L.getFloatFrequencyData(at);let B=8,fe=1e-12,le=0;for(let Ie=8;Ie<420;Ie++)fe+=Math.pow(10,at[Ie]/10),at[Ie]>at[B]&&(B=Ie);let q=10*
Math.log10(fe);if(rt){if(v-rt>150&&(Ge=Math.min(Ge,q)),v-rt<560)return;if(rt=0,ne.length=0,ve=-30,Ge>We-10){Xe=v+Math.min(9e4,4e3*Math.pow(3,st++)),k(U,1,.05);return}X=!1,ue=!0,_e="",ge(),et("Tu voz estaba saliendo por l\
a bocina y la apagué. Conecta tus audífonos."),je();return}ne.push(q),ne.length>12&&ne.shift(),We=ne.reduce((Ie,Ve)=>Ie+Ve,0)/ne.length;for(let Ie=B-2;Ie<=B+2;Ie++)le+=Math.pow(10,at[Ie]/10);ve=at[B]>-34&&le>.8*fe&&Math.
abs(B-gt)<2?ve+1:Math.min(ve,0),gt=B;let Te=v>Xe&&ne.length===12&&We>-42&&Math.max(...ne)-Math.min(...ne)<8;(ve>=4||Te)&&(Te||(We=q),rt=v,Ge=0,k(U,0,.004))}let Me=()=>fa.test(P().t)||!!x&&(x.baseLatency||0)+(x.outputLatency||
0)>.15;function Ye(){let v=s("oirme"),L=y();v.setAttribute("aria-checked",String(X)),v.dataset.prueba=String(Se),Fe(v.querySelector("b"),Se?"Un momento…":X?"Te estás oyendo":"Oírme en mis audífonos"),Fe(v.querySelector(
"small"),Se?L.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":X?L.mudo?"Ahora no: el micrófono está apagado":Me()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música,\
 al momento"),s("oidos-mas").hidden=!X&&de()===100,s("oido-no").hidden=!X}s("oirme").onclick=()=>tt(),s("oido-no").onclick=()=>Ze("nada"),s("voido").value=de(),s("voido").oninput=v=>{l.volOido=Number(v.target.value),H(),
te&&k(te,l.volOido/100,.03)};let Je=null,nt=null;return{conectar:xe,leer:F,por:ut,sinEco:Be,alternar:tt,antes:ft,cambio:Qe,vigilar:He,pintar:Ye,revisar:me,abierto:()=>{l.oirme&&!X&&y().fase==="lista"&&tt(!0)},cerrado:()=>{
X=!1,U&&k(U,0,.008)},_:()=>{g&&!Je&&(Je=x.createAnalyser(),Je.fftSize=2048,te.connect(Je),nt=new Float32Array(2048));let v=0;if(Je){Je.getFloatTimeDomainData(nt);for(let L of nt)v=Math.max(v,Math.abs(L))}return{si:X,probando:Se,
bocina:ue,eco:Z(),oye:v,medida:ae,sale:P().n,salidas:Y.map(L=>L.n)}}}}var kt="audio/webm;codecs=opus",na=[1e3,2e3,4e3,8e3,15e3],ma=600*1e3,oa=1600,va=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ue={mic:'<\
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
ecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.500L4.500 13.500H11l-1 8 8.500-11H12z"/></svg>',hojita:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="r\
ound" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8.500L19 7.500V21H6zM14 3v5h5M9 12.500h7M9 16.500h5"/></svg>',lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lineca\
p="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>',mas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-lineca\
p="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',bien:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ar\
ia-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',mango:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><pat\
h d="M5 8h14M5 12h14M5 16h14"/></svg>',repite:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11V9.500A3.500 3.50\
0 0 0 1 7.500 6H18M15 3l3 3-3 3M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H6M9 21l-3-3 3-3"/></svg>',bocina:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejo\
in="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>',baja:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"\
 stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},ia=s=>{s=Math.max(0,Math.floor(s));let l=Math.floor(s/3600),H=Math.floor(
s/60)%60,ke=s%60;return(l?l+":":"")+String(H).padStart(2,"0")+":"+String(ke).padStart(2,"0")},ba=s=>(s/1048576<10?(s/1048576).toFixed(1).replace(".",","):Math.round(s/1048576))+" MB",ha=(s,l)=>`
<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${l.shortcode}" aria-label="Volver a la radio">${Ue.atras}</a>
    <div class="cb-marca">${s}<h1>Cabina</h1></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${ta(Ue)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme">Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>
        <button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Ue.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Ue.nota}Música</button>
          <button type="button" data-ver="separadores">${Ue.rayo}Separadores</button>
          <button type="button" data-ver="programa">${Ue.hojita}Programa</button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Ue.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
${Xt(Ue)}
    <div class="cb-der">
${Yt(Ue)}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Ue.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Ue.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Ue.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Ue.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está apagado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${Jt(Ue)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,ga=s=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
    <li><b>Prueba el micrófono.</b> Toca el círculo y habla: el fuego tiene que moverse con tu voz.</li>
    <li><b>Escribe el programa</b> y quién habla.</li>
    <li><b>Pon tu clave de locutor</b> y compruébala. Si el navegador ofrece guardarla, dile que sí.</li>
    <li><b>Toca «Salir al aire».</b> La música de la radio se quita sola y entras tú.</li>
    <li><b>Al acabar, toca «Terminar».</b> La radio sigue sola con su programación.</li></ol>
    <h3>Música y separadores</h3><ul class="cb-lista">
    <li>En <b>Música</b>, agrega canciones de la radio o de tu equipo. Arrastra las tres rayas para cambiar el orden y toca una para que suene ya.</li>
    <li>Los <b>separadores</b> suenan al tocarlos, encima de la música. Con «Elegir» pones los que quieras a mano.</li>
    <li>Fuera del aire solo lo oyes tú: prueba con confianza.</li>
    <li>Si apagas tu micrófono mientras suena una canción, los oyentes ven el nombre de la canción.</li>
    <li>En la computadora: <b>Espacio</b> toca o pausa la música, del <b>1</b> al <b>9</b> suenan los separadores, <b>M</b> apaga tu micrófono y <b>O</b> es para oírte.</li></ul>
    <h3>Oírte mientras hablas</h3><ul class="cb-lista">
    <li>Conecta tus audífonos y toca <b>Oírme en mis audífonos</b>. Oyes tu voz con la música, al momento y como sale al aire.</li>
    <li>El volumen de ahí solo cambia lo que oyes tú.</li>
    <li>Con cable es mejor: los inalámbricos llegan un poco tarde. Si eso te confunde, apágalo y oye solo la música.</li>
    <li>Si te oyes doble, tu micrófono ya te deja oírte por su cuenta: apaga este.</li></ul>
    <h3>Para que salga bien</h3><ul class="cb-lista">
    <li>Usa audífonos y no dejes la radio sonando cerca: se oiría doble.</li>
    <li>Los oyentes te escuchan entre 20 segundos y un minuto después. Es normal: para oírte, no abras la radio.</li>
    <li>En el teléfono, deja la pantalla encendida en esta página y conéctalo a la corriente y al wifi.</li>
    <li>Si se va el internet, la cabina vuelve a entrar sola y mientras tanto suena la programación.</li></ul>`],clave:["Poner tu clave de locutor",`<p>Para salir al aire hay una cuenta aparte, la de <b>locutor</b>. Se \
pone una vez, en el panel de la radio:</p><ol class="cb-lista">
    <li>Abre <a href="/station/1/streamers" target="_blank" rel="noopener">Cuentas de streamer/DJ</a> (pide entrar al panel) y en tu cuenta toca <b>Editar</b>.</li>
    <li>En <b>Nombre de usuario del streamer</b> pon uno corto, por ejemplo <b>luis</b>, distinto al del panel.</li>
    <li>En <b>Nombre para mostrar del streamer</b> pon el que verán los oyentes.</li>
    <li>En <b>Contraseña del streamer</b> escribe una nueva y toca <b>Guardar cambios</b>.</li></ol><p>Después vuelve aquí y escríbela. No hace falta reiniciar nada.</p>`],programas:["Con otro programa",`<p>Con BUTT,\
 Mixxx u otra aplicación, usa estos datos:</p><dl class="cb-dl">
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${s.officialHost}</dd><dt>Puerto</dt><dd>${s.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function ra({CFG:s,letras:l,donde:H,limpiarTitulo:ke,movil:k}){let $e=document.getElementById("webdj-original");$e&&($e.hidden=!0);let Le=document.getElementById("footer");Le&&(Le.hidden=!0);let et=document.
createElement("div");et.innerHTML=ha(l,s).trim(),H.insertAdjacentElement("afterbegin",et.firstChild);let ge=document.getElementById("cb"),u=e=>document.getElementById("cb-"+e),y={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{y=Object.assign(y,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in y&&(k?y.microfono=y.mic:y.mic&&y.vol>130&&(y.vol=100),delete y.mic);let x=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(y))}catch{}},g="lista",U=!1,te=0,X=0,Se=0,ue=0,_e=0,K=!1,ae=null,S=null,Y=!1,de=null,Fe=null,xe=null,F=null,P,Q,Ne,me,ut,ye,Z,Be,je,tt,J=null,dt=null,it=!1,Ze=!1,ft,Qe=y.microfono||
"",at=0,ne=0,ve=!1,gt=!1,rt="",We=0,Ge=new Set,Xe=new Float32Array(1024);function st(){if(!F){F=new(window.AudioContext||window.webkitAudioContext);let e=R=>{let D=F.createGain();return D.gain.value=R,D},i=()=>{let R=F.createDynamicsCompressor();
return R.threshold.value=-3,R.knee.value=0,R.ratio.value=20,R.attack.value=.002,R.release.value=.2,R};P=e(1),Q=i(),Ne=F.createMediaStreamDestination();try{Ne.channelCount=2}catch{}P.connect(Q),Q.connect(Ne),me=e(y.vol/100),
Z=e(1),ut=F.createBiquadFilter(),ut.type="highpass",ut.frequency.value=80,ye=F.createDynamicsCompressor(),ye.threshold.value=-26,ye.knee.value=14,ye.ratio.value=3,ye.attack.value=.005,ye.release.value=.25,Be=F.createAnalyser(),
Be.fftSize=1024,tt=F.createAnalyser(),tt.fftSize=256,tt.smoothingTimeConstant=.72,me.connect(Be),me.connect(tt),Z.connect(P);let c=b.conectar({ctx:F,llave:Z,G:e,limitador:i});He(),je=F.createAnalyser(),je.fftSize=512,Q.connect(
je),ot.conectar({ctx:F,maestro:P,casa:c,G:e});let h=F.createConstantSource();h.offset.value=0,h.connect(P),h.start()}return F.state!=="running"&&F.resume().catch(()=>{}),F}function He(){if(F){try{me.disconnect(ut)}catch{}
try{me.disconnect(Z)}catch{}ut.disconnect(),ye.disconnect(),y.modo==="mesa"?me.connect(Z):(me.connect(ut),ut.connect(ye),ye.connect(Z))}}let Me=(e,i,c=.02)=>{F&&e.gain.setTargetAtTime(i,F.currentTime,c)};async function Ye(e){
if(it)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return I("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;it=!0,st(),Re(),!ve&&!e&&I("Abriend\
o el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let i=setTimeout(()=>{it=!1,Re(),I("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo\
 y entra otra vez.","mal")},9e3),c=y.modo!=="mesa",h={echoCancellation:c&&!b.sinEco(),noiseSuppression:c,autoGainControl:c,channelCount:{ideal:c?1:2}};await fe();let R=le();R?h.deviceId={exact:R.id}:Qe&&(h.deviceId={exact:Qe});
try{let D;try{D=await navigator.mediaDevices.getUserMedia({audio:h})}catch(ct){if(!h.deviceId||!/NotFound|Overconstrained/.test(ct.name))throw ct;Qe="",delete h.deviceId,D=await navigator.mediaDevices.getUserMedia({audio:h})}
!k&&!h.deviceId&&(await fe(),R=le(),R&&v(D.getAudioTracks()[0].label)!==R.n&&(D.getTracks().forEach(ct=>ct.stop()),D=await navigator.mediaDevices.getUserMedia({audio:Object.assign(h,{deviceId:{exact:R.id}})})));let se=Te();
return Je(),J=D,dt=F.createMediaStreamSource(D),dt.connect(me),ft=F.createAnalyser(),ft.fftSize=1024,dt.connect(ft),at=Date.now(),ne=0,D.getAudioTracks()[0].addEventListener("ended",()=>{J===D&&(Je(),b.cerrado(),I("El mi\
crófono se desconectó. Conéctalo y toca el círculo.","mal"),Re(),g!=="lista"&&nt())}),Pe=Date.now(),Oe=-99,se!==Te()&&(Ze=!1),await q(),!0}catch(D){let se=D&&D.name;return I(se==="NotAllowedError"||se==="SecurityErro\
r"?k?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el\
 micrófono y vuelve a intentar.":se==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":se==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No \
se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(i),it=!1,Re()}}function Je(){if(dt){try{dt.disconnect()}catch{}dt=null}if(J){let e=J;J=null,e.getTracks().forEach(i=>i.stop())}}
function nt(){setTimeout(()=>{!J&&g!=="lista"&&Ye().then(e=>{e||nt()})},2500)}let v=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,
"$1"),L=[],B=0;async function fe(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}b.leer(e),e=e.filter(c=>c.kind==="audioinput"&&c.label);let i=e.find(c=>c.deviceId==="default");L=e.filter(c=>c.deviceId&&
!/^(default|communications)$/.test(c.deviceId)).map(c=>({id:c.deviceId,n:v(c.label),raro:va.test(c.label),equipo:!!i&&i.label.endsWith(c.label)})),L.sort((c,h)=>c.raro-h.raro||h.equipo-c.equipo)}let le=()=>L.find(e=>e.id===
Qe)||(k?null:L[0])||null;async function q(){if(await fe(),!L.length)return;let e=u("cual");e.textContent="";let i=(h,R)=>{let D=document.createElement("option");D.value=h,D.textContent=R,e.appendChild(D)};k&&i("","El de \
este equipo"),L.forEach(h=>i(h.id,h.n+(h.equipo?" (el de este equipo)":h.raro?" · programa, no micrófono":"")));let c=J&&!k&&L.find(h=>h.n===Te());e.value=(c||le()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.
addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{b.antes(),clearTimeout(B),B=setTimeout(async()=>{await fe(),await q(),b.cambio()},250)});let Te=()=>J?v(J.getAudioTracks()[0].label):"",Ie=!1,
Ve=(e,i)=>{rt=e,Ie=!!i,We=Date.now()+7e3,I(e,"ojo")};async function be(){if(ve||k||g!=="lista")return;ve=!0;let e=Te(),i=Qe;Ge.add(e),I(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let c=new Set([e]);for(let{
id:h,n:R}of L.slice())if(!(c.has(R)||!J||g!=="lista")&&(c.add(R),Qe=h,!!await Ye())){for(let D=0;D<14&&!ne;D++)await new Promise(se=>setTimeout(se,100));if(ne){ve=!1,Ve(`«${e}» no da sonido, así que puse «${R}». Habl\
a para probarlo.`),b.abierto();return}Ge.add(R)}J&&g==="lista"&&(Qe=i,await Ye()),ve=!1,gt=!0}let Ae=0,Oe=-99,Pe=0,t=0,n=0,d=0,E=()=>{Be.getFloatTimeDomainData(Xe);let e=0,i=0;for(let c of Xe){e+=c*c;let h=Math.abs(c);h>
i&&(i=h)}return i>.985&&(t=Date.now()),10*Math.log10(e/Xe.length+1e-10)};setInterval(()=>{if(!F)return;let e=Date.now();if(g!=="lista"&&F.state!=="running"&&e-Ae>1200&&(Ae=e,b.revisar(),F.resume().catch(()=>{}),I("El son\
ido se detuvo. Lo estoy encendiendo otra vez…","mal")),!J){ot.nivelar(!1);return}let i=E();ft.getFloatTimeDomainData(Xe);for(let h of Xe)if(h>1e-5||h<-1e-5){!ne&&y.microfono!==Qe&&(y.microfono=Qe,x()),ne=e;break}let c=e-
Math.max(ne,at);!ne&&c>1500&&!gt&&!ve&&!k&&g==="lista"&&be(),Oe=Math.max(Oe-1.1,i),i>-52&&(Pe=e),i>-38&&(n=e,Ze=!0),ot.nivelar(!U&&e-n<900),b.vigilar(e),!(oe||it||ve||e-d<700)&&(d=e,U?I(e-n<600&&g!=="lista"?"Estás hablan\
do con el micrófono apagado: no te oyen.":"Micrófono apagado. Tócalo para que te oigan.","ojo"):c>2500&&!(k&&ne)?I(ne?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"\
No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):e<We&&(Ie||!Ze)?I(rt,"ojo"):e-Pe>3500?I(g==="lista"?
"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):e-t<1800?I("Muy fuerte: aléjate un poco o baja el volumen d\
el micrófono.","ojo"):Oe<-34?I("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):g==="volviendo"?I("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):I(g==="aire"?"Te están oyen\
do bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let w=u("fuego"),_=w.getContext("2d"),V=new Uint8Array(128),O=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,f=0,T=0,m=0,z=u(
"nivel"),M=new Float32Array(72);function N(){let e=w.clientWidth||260,i=Math.min(window.devicePixelRatio||1,2);f=e,w.width=w.height=Math.round(e*i),_.setTransform(i,0,0,i,0,0)}function ce(e){if(requestAnimationFrame(ce),
document.hidden||e-T<32)return;T=e,(!f||w.clientWidth!==f)&&N();let i=f/2,c=f*.315,h=!!(F&&J),R=g==="aire";h&&tt.getByteFrequencyData(V),_.clearRect(0,0,f,f),_.lineCap="round";for(let D=0;D<72;D++){let se=Math.abs((D+36)%
72-36)/36,he=h?Math.pow(V[2+Math.floor(se*58)]/255,1.5):0,ct=O?.05:.05+.035*Math.sin(e/700+D*.7);M[D]+=(Math.max(he,ct)-M[D])*.38;let Mt=D/72*Math.PI*2+Math.PI/2,Nt=3+M[D]*f*.15,Ut=Math.cos(Mt),$t=Math.sin(Mt);_.strokeStyle=
U?"rgba(180,160,200,.35)":`hsla(${8+M[D]*42},100%,${46+M[D]*24}%,${h?.95:.4})`,_.lineWidth=f*.0135,_.beginPath(),_.moveTo(i+Ut*c,i+$t*c),_.lineTo(i+Ut*(c+Nt),i+$t*(c+Nt)),_.stroke()}if(F){je.getFloatTimeDomainData(Xe);let D=0;
for(let se=0;se<512;se++){let he=Math.abs(Xe[se]);he>D&&(D=he)}m=Math.max(D,m*.9),z.style.transform=`scaleX(${Math.min(1,Math.pow(m,.6)).toFixed(3)})`}if(R){let D=.5+.5*Math.sin(e/420);_.strokeStyle=`rgba(255,70,20,${.25+
D*.35})`,_.lineWidth=2,_.beginPath(),_.arc(i,i,c-5,0,7),_.stroke()}}requestAnimationFrame(ce);let oe=null,ee=null;function Ce(){if(oe||g!=="lista")return;if(ee){ee.pause(),ee=null,Re();return}if(!J||!window.MediaRecorder)
return;let e=MediaRecorder.isTypeSupported(kt)?kt:"",i=new MediaRecorder(Ne.stream,e?{mimeType:e}:{}),c=[];oe=i;let h=6,R=u("grabarme"),D=()=>{R.textContent=h?"Habla ahora… "+h:"Un momento…",I("Grabando tu prueba. So\
lo la oyes tú.","bien"),h-- >0?setTimeout(D,1e3):i.stop()};i.ondataavailable=se=>{se.data.size&&c.push(se.data)},i.onstop=()=>{oe=null;let se=URL.createObjectURL(new Blob(c,{type:i.mimeType})),he=new Audio(se);ee=he,b.por(
he),he.onended=he.onpause=()=>{URL.revokeObjectURL(se),ee===he&&(ee=null),Re()},he.play().catch(()=>{ee=null,Re()}),Re()},i.start(),D()}let Ee=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+s.
shortcode+"/",a=(e,i)=>JSON.stringify({type:"hello",data:{mime:kt,user:e.u,password:e.p,audio:{channels:2,bitrate:i}}});function o(e,i){let c=String(e&&e.reason||"");return/auth/i.test(c)?{clave:!0,t:"La emisora no acept\
ó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(c)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(c)?{t:"Ya hay alguien al aire. Espera a que t\
ermine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:i?"La emisora cortó la conexión"+(c?" («"+c+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el inte\
rnet y vuelve a intentar."}}let r=()=>{let e=u("usuario").value.trim(),i=u("clave").value;return e&&i?{u:e,p:i}:null};function p(){let e=r();if(!e)return qe("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(
!1);let i=u("comprobar");return i.disabled=!0,i.textContent="Comprobando…",qe(""),new Promise(c=>{let h=!1,R=!1,D=0,se=(ct,Mt,Nt)=>{R||(R=!0,clearTimeout(D),i.disabled=!1,i.textContent="Comprobar la clave",Y=ct,qe(Mt,Nt),
ct&&j(e),Re(),c(ct))},he;try{he=new WebSocket(Ee(),"webcast")}catch{se(!1,"No se pudo llegar a la emisora.","mal");return}D=setTimeout(()=>{try{he.close()}catch{}se(!1,"La emisora no contesta. Vuelve a intentar.","mal")},
9e3),he.onopen=()=>{h=!0,he.send(a(e,128)),setTimeout(()=>{he.readyState===1&&(se(!0,"Clave correcta. No salió nada al aire.","bien"),he.close(1e3))},oa)},he.onclose=ct=>{let Mt=o(ct,h);se(!1,Mt.t,"mal")}})}function j(e){
if(y.usuario=e.u,x(),Y=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function A(){
if(g!=="lista")return ie();if(lt(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(kt))return lt(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o u\
sa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(st(),!u("titulo").value.trim())return lt("Ponle nombre a tu programa.","titulo");if(!r())return lt("Falta tu clave de locutor.",u("usua\
rio").value.trim()?"clave":"usuario");if(!J){if(!await Ye())return lt("Primero hay que abrir el micrófono.");b.abierto()}if(ee&&ee.pause(),de&&de.live&&de.live.is_live&&(await wt(),de&&de.live&&de.live.is_live))return lt(
"Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Ze?we():W()}function W(){let e=0,i=c=>()=>{clearInterval(e),pt(),c()};bt("Di unas palabras","<p>Todavía no entra tu voz por el micróf\
ono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",i(()=>lt("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",i(we)]]),e=setInterval(()=>{
u("hoja").hidden?clearInterval(e):Ze&&i(we)()},150)}let $=0;function we(){let e=3;g="conectando",ot.cerrar(),vt("mic"),Re(),window.scrollTo(0,0),bt("Sales al aire en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Respira.\
 En cuanto llegue a cero te escuchan.</p>',[["Todavía no",()=>{clearTimeout($),g="lista",pt(),Re()}]]);let i=()=>{let c=u("cuenta");if(c&&(c.textContent=e),e-- >0){$=setTimeout(i,1e3);return}Et=u("mic"),pt(),S=r(),te=0,
X=0,Se=0,_e=0,K=!1,De()};i()}function De(){clearTimeout(ue),ue=0;let e=Number(y.kbps)||128,i={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};ae=i,Re();try{i.ws=new WebSocket(Ee(),"webcast")}catch{return Ke(i,null)}let c=setTimeout(
()=>{if(!i.abierto){try{i.ws.close()}catch{}Ke(i,null)}},12e3);i.ws.onopen=()=>{if(clearTimeout(c),i.abierto=!0,ae!==i){i.ws.close(1e3);return}i.ws.send(a(S,e)),i.rec=new MediaRecorder(Ne.stream,{mimeType:kt,audioBitsPerSecond:e*
1e3}),i.rec.ondataavailable=h=>{h.data.size&&i.ws.readyState===1&&i.ws.send(h.data)},i.rec.start(1e3),setTimeout(()=>{ae===i&&i.ws.readyState===1&&pe(i)},oa)},i.ws.onclose=h=>{clearTimeout(c),Ke(i,h)}}function pe(e){e.seguro=
!0;let i=g==="volviendo";if(g="aire",Se=0,te||(te=Date.now()),j(S),qe(""),yt(),!i){_t(),Dt();try{history.pushState({afCabina:1},"")}catch{}}Pt(),Re(),setTimeout(wt,4e3)}function Ke(e,i){if(e.fin)return;if(e.fin=!0,e.rec&&
e.rec.state!=="inactive")try{e.rec.stop()}catch{}if(ae!==e)return;ae=null;let c=o(i,e.abierto);if(!te||c.clave){re(!!te?c.t:""),c.clave&&(Y=!1,qe(c.t,"mal")),lt(c.t,c.clave?"clave":"");return}if(g="volviendo",K=!1,Se||(Se=
Date.now(),X=0),Date.now()-Se>ma){re("Se perdió la conexión y no se pudo volver.");return}ue=setTimeout(De,na[Math.min(X++,na.length-1)]),Re()}window.addEventListener("online",()=>{g==="volviendo"&&!ae&&(clearTimeout(ue),
De())});function ie(){if(g==="conectando"){re("");return}bt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",pt],["Sí, terminar",()=>{pt(),Me(P,0,.25),setTimeout(()=>{re(
"fin"),Me(P,1)},900)},"fuerte"]])}function re(e){clearTimeout(ue),clearTimeout($),ue=0;let i=te?(Date.now()-te)/1e3:0,c=ae;if(ae=null,S=null,c){if(c.fin=!0,c.rec&&c.rec.state!=="inactive")try{c.rec.stop()}catch{}try{c.ws.
close(1e3)}catch{}}g="lista",te=0,U=!1,F&&Me(Z,1),i&&ot.callar(),Fe&&(Fe.release().catch(()=>{}),Fe=null);let h=It();try{history.state&&history.state.afCabina&&history.back()}catch{}Re(),wt(),i&&h.then(R=>{xe=R,bt(e==="f\
in"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${ia(i)}</dd>${_e?`<dt>Máximo de oyentes</dt><dd>${_e}\
</dd>`:""}${R?`<dt>Tu copia</dt><dd>${ba(R.peso)}</dd>`:""}</dl>`,(R?[["Descargar la copia",()=>{let D=document.createElement("a");D.href=R.url,D.download=R.nombre,document.body.appendChild(D),D.click(),D.remove()},"qued\
a"]]:[]).concat([["Listo",pt,"fuerte"]]))})}let G=null,ze="",mt=0,Tt=e=>{ze=e.title+"|"+e.artist,mt=0,ae&&ae.ws&&ae.ws.readyState===1&&ae.ws.send(JSON.stringify({type:"metadata",data:e}))};function yt(){let e=u("titulo").
value.trim(),i=u("habla").value.trim();y.titulo=e,y.habla=i,x(),G={title:e||"En vivo",artist:i||s.station},Tt(G)}function jt(){if(g!=="aire"||!G)return;let e=y.anuncia!==!1&&U&&ot.cancion(),i=e?{title:e.t,artist:e.f?s.station:
e.a||s.station}:G;i.title+"|"+i.artist===ze?mt=0:mt?Date.now()-mt>1400&&Tt(i):mt=Date.now()}function Dt(){let e=u("titulo").value.trim(),i=u("habla").value.trim();e&&(y.recientes=[{t:e,h:i}].concat((y.recientes||[]).filter(
c=>c.t!==e)).slice(0,5),x(),ht())}function ht(){let e=u("recientes"),i=(y.recientes||[]).filter(c=>c.t!==u("titulo").value.trim());e.textContent="",e.hidden=!i.length||g!=="lista",i.forEach(c=>{let h=document.createElement(
"button");h.type="button",h.textContent=c.t,h.onclick=()=>{u("titulo").value=c.t,u("habla").value=c.h||"",y.titulo=c.t,y.habla=c.h||"",x(),ht()},e.appendChild(h)})}let At=null;function _t(){if(y.copia)try{let e=new MediaRecorder(
Ne.stream,{mimeType:kt,audioBitsPerSecond:128e3}),i=[];e.ondataavailable=c=>{c.data.size&&i.push(c.data)},e.start(5e3),At={r:e,partes:i,t:u("titulo").value.trim(),d:new Date}}catch{At=null}}function It(){let e=At;return At=
null,e?(xe&&(URL.revokeObjectURL(xe.url),xe=null),new Promise(i=>{let c=()=>{let h=new Blob(e.partes,{type:"audio/webm"}),R=e.d,D=se=>String(se).padStart(2,"0");i(h.size?{url:URL.createObjectURL(h),peso:h.size,nombre:(e.
t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+R.getFullYear()+"-"+D(R.getMonth()+1)+"-"+D(R.getDate())+" "+D(R.getHours())+"."+D(R.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")c();else{e.r.onstop=c;try{
e.r.stop()}catch{c()}}})):Promise.resolve(null)}let Lt=0,xt=0;function wt(){return clearTimeout(Lt),fetch("/api/nowplaying/"+s.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{de=e,xt=Date.now();
let i=e.listeners&&e.listeners.current||0,c=!!(e.live&&e.live.is_live);g==="aire"&&(_e=Math.max(_e,i),c&&(K=!0)),u("oyentes").innerHTML=Ue.gente+" "+i+(i===1?" oyente":" oyentes"),u("oyentes").hidden=!1,St()}).catch(()=>{
de=null,St()}).then(()=>{Lt=setTimeout(wt,g==="aire"&&!K?4e3:12e3)})}function St(){let e=de&&de.now_playing&&de.now_playing.song,i=u("suena");if(g==="aire")i.textContent=K?"La emisora confirma: estás en toda la radio.":
"Entrando… los oyentes te oirán en unos segundos.";else if(g==="volviendo")i.textContent="Se cortó la conexión. Volviendo a entrar sola…";else if(g==="conectando")i.textContent="Entrando a la emisora…";else if(!de)
i.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(de.live&&de.live.is_live)i.textContent="Ahora mismo hay alguien al aire: "+(ke(e&&e.title)||
"programa en vivo");else{let c=Math.round((de.now_playing&&de.now_playing.remaining||0)-(Date.now()-xt)/1e3);C(i,"En la radio suena "+(ke(e&&e.title)||"la programación")+(c>0?" · le quedan "+Math.floor(c/60)+":"+String(
c%60).padStart(2,"0"):""))}}async function Pt(){try{navigator.wakeLock&&g!=="lista"&&!Fe&&(Fe=await navigator.wakeLock.request("screen"),Fe.addEventListener("release",()=>{Fe=null}))}catch{}}document.addEventListener("vi\
sibilitychange",()=>{document.hidden||(Pt(),F&&F.state!=="running"&&F.resume().catch(()=>{}),g==="lista"&&wt())}),window.addEventListener("beforeunload",e=>{(g==="aire"||g==="volviendo")&&(e.preventDefault(),e.returnValue=
"")}),window.addEventListener("popstate",()=>{if(!ot.atras()&&(g==="aire"||g==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}ie()}});let ot=Kt({$:u,I:Ue,CFG:s,O:y,recordar:x,motor:st,limpiarTitulo:ke,movil:k,
tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!u("hoja").hidden),alAire:()=>g!=="lista"}),b=aa({$:u,O:y,recordar:x,motor:st,suave:Me,hoja:bt,cerrarHoja:pt,abrirMic:Ye,avisar:e=>Ve(e,!0),pintar:()=>Re(),
yo:()=>({fase:g,mudo:U,flujo:J,crudo:ft,senal:ne,mics:L,ocupado:!!oe||it||ve})}),C=(e,i)=>{e.textContent!==i&&(e.textContent=i)};function I(e,i){let c=u("dice");C(c,e),c.dataset.tono=i||""}function qe(e,i){let c=u("entra\
da-dice");c.hidden=!e,C(c,e),c.dataset.tono=i||""}let Rt={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"};function vt(e){ge.dataset.vista!==e&&(ge.dataset.vista=e,ge.querySelectorAll("[data-ve\
r]").forEach(i=>{i.dataset.ver===e?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),e==="separadores"&&ot.precargar()}function lt(e,i){let c=u("falta");
if(c.hidden=!e,C(c,e),i){vt(Rt[i]);let h=u(i);h.scrollIntoView({block:"center",behavior:O?"auto":"smooth"}),setTimeout(()=>h.focus({preventScroll:!0}),O?0:350)}}let Et=null;function bt(e,i,c){u("hoja").hidden&&(Et=document.
activeElement),u("hoja-t").textContent=e,u("hoja-c").innerHTML=i;let h=u("hoja-b");h.textContent="",(c||[["Entendido",pt,"fuerte"]]).forEach(([R,D,se])=>{let he=document.createElement("button");he.type="button",he.textContent=
R,he.className=se==="fuerte"?"cb-fuerte":"cb-suave",he.onclick=D,h.appendChild(he)}),u("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),h.lastChild.focus({preventScroll:!0})}function pt(){u("hoja").hidden=
!0,document.documentElement.classList.toggle("cb-tapado",ot.abierta()),Et&&Et.focus&&Et.focus({preventScroll:!0})}function Re(){let e=g==="aire",i=e||g==="volviendo";ge.dataset.fase=g,ge.dataset.mic=J?U?"mudo":"abierto":
"cerrado",document.documentElement.classList.toggle("cb-vivo",i),C(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[g]),u("reloj").hidden=!i;let c=u("mic");c.querySelector(
".cb-i").innerHTML=J&&U?Ue.micno:Ue.mic;let h=it?"Abriendo…":J?i?U?"Encender":"Silenciar":U?"Encender":"Apagar":"Probar micrófono";C(c.querySelector("b"),h),u("prueba").hidden=!J||g!=="lista",u("listos").hidden=g!=="l\
ista",C(u("m-donde"),i?"Sale al aire":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",i),oe||(u("grabarme").textContent=ee?"Parar la prueba":"Grabar 6 segundos y oírme");let R=u("aire");R.classList.
toggle("cb-fin",g!=="lista"),C(R.querySelector("b"),g==="lista"?"Salir al aire":g==="conectando"?"Cancelar":"Terminar"),C(R.querySelector("small"),g==="lista"?"Te escucharán en toda la radio":g==="conectando"?"Todavía n\
o te oyen":"La radio sigue con su programación"),u("cambiar").hidden=!e,u("p-entrada").hidden=i,u("entrada-bien").hidden=!Y,["kbps","copia"].forEach(D=>{u(D).disabled=i}),ge.querySelectorAll("[data-modo]").forEach(D=>D.
setAttribute("aria-pressed",String(D.dataset.modo===y.modo))),ht(),St(),b.pintar(),document.title=i?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}setInterval(()=>{let e=new Date;C(u("hora"),(e.getHours()%12||
12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m.":" p. m.")),jt(),g==="lista"&&(St(),sa()),te&&C(u("reloj"),ia((Date.now()-te)/1e3));let i=u("senal"),c=ae&&ae.ws?ae.ws.bufferedAmount:0;if(i.hidden=
g!=="aire",g==="aire"){let h=c>y.kbps*125*4;C(i,h?"Internet lento: puede cortarse":"Conexión buena"),i.dataset.tono=h?"mal":"bien"}},500);function sa(){let e=!!u("clave").value;try{e=e||u("clave").matches(":-webkit-auto\
fill")}catch{}let i={mic:!!J&&Ze,titulo:!!u("titulo").value.trim(),clave:Y||e&&!!u("usuario").value.trim()};ge.querySelectorAll("[data-ir]").forEach(c=>{let h=String(i[c.dataset.ir]);c.dataset.si!==h&&(c.dataset.si=h,c.setAttribute(
"aria-label",c.textContent+(i[c.dataset.ir]?": listo":": falta")))})}let Ht=()=>{U=!U,Me(Z,U?0:1),d=0,Re()};u("mic").onclick=async()=>{if(!J){await Ye()&&(I("Habla para probar: el fuego se mueve con tu voz.","bien"),b.abierto());
return}if(g==="lista"){Je(),b.cerrado(),U=!1,Me(Z,1),I("Toca el micrófono para probarlo. Esto todavía no sale al aire."),Re();return}Ht()},u("aire").onclick=A,u("grabarme").onclick=Ce,u("entrada").addEventListener("sub\
mit",e=>{e.preventDefault(),p()}),u("ver").onclick=e=>{let i=u("clave"),c=i.type==="password";i.type=c?"text":"password",e.currentTarget.setAttribute("aria-pressed",String(c)),e.currentTarget.setAttribute("aria-label",c?
"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>u(e).addEventListener("input",()=>{Y=!1,u("entrada-bien").hidden=!0,qe(e==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. \
Aquí va el de locutor.":"","ojo"),lt("")})),u("titulo").addEventListener("input",()=>{y.titulo=u("titulo").value,x(),lt(""),ht()}),u("habla").addEventListener("input",()=>{y.habla=u("habla").value,x()}),u("cambiar").onclick=
()=>{yt(),Dt();let e=u("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},1800)},u("cual").onchange=e=>{Qe=e.target.value,We=0,gt=Ge.has(e.target.selectedOptions[0].textContent.
replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),J&&Ye()},ge.querySelectorAll("[data-modo]").forEach(e=>{e.onclick=()=>{y.modo=e.dataset.modo,x(),He(),Re(),J&&Ye()}}),u("vol").oninput=e=>{y.vol=Number(
e.target.value),x(),F&&Me(me,y.vol/100)},u("kbps").onchange=e=>{y.kbps=Number(e.target.value),x()},u("copia").onchange=e=>{y.copia=e.target.checked,x()},u("anuncia").onchange=e=>{y.anuncia=e.target.checked,x()},ge.querySelectorAll(
"[data-ver]").forEach(e=>{e.onclick=()=>vt(e.dataset.ver)}),ge.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=()=>{e.dataset.ir==="mic"?(vt("mic"),J||u("mic").click()):lt("",e.dataset.ir)}}),ge.addEventListener("cli\
ck",e=>{let i=e.target.closest("[data-hoja]");if(i){let[c,h]=ga(s)[i.dataset.hoja];bt(c,h)}else e.target.id==="cb-hoja"&&g!=="conectando"&&pt()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!u("hoja").hidden&&
g!=="conectando"){pt();return}let i=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range";!e.ctrlKey&&!e.metaKey&&!e.altKey&&u("hoja").hidden&&(ot.abierta()||!i)&&ot.tecla(
e)||ot.abierta()||((e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&J&&g!=="lista"&&Ht(),(e.key==="o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&
!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&u("hoja").hidden&&b.alternar())}),q(),u("titulo").value=y.titulo||"",u("habla").value=y.habla||"",u("vol").value=y.vol,u("kbps").value=String(y.kbps),u(
"copia").checked=y.copia!==!1,u("anuncia").checked=y.anuncia!==!1,y.usuario&&(u("usuario").value=y.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>
0&&location.hostname!==s.officialHost&&/sslip\.io$/.test(location.hostname)&&I("Estás en la dirección antigua. Mejor abre la cabina en "+s.officialHost+".","ojo"),Re(),wt(),window.__afCabina={fase:()=>g,mudo:()=>U,confirmada:()=>K,
nivel:()=>Oe,sale:()=>m,mesa:()=>ot._(),audifonos:()=>b._(),opciones:()=>Object.assign({},y)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="27";var s={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(s.gamesUrl="http://localhost:5073/juegos?incrustado=radio",s.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",s.officialHost="localhost",s.webOrigin=(function(){var t="";try{var n=location.ancestorOrigins;n&&n.length&&(t=n[0])}catch{}if(!t)try{t=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(t)?t:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(t){t.preventDefault(),window.__afInstallPrompt=
t;var n=document.getElementById("af-cta-install");n&&n.classList.add("ready")});var l=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),ke=/[?&]afforce=1/.test(location.search),k=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);k&&document.documentElement.classList.add("af-account");var $e="V\
olvemos en un momento";k||(function(){var t=window.vueComponent;function n(d){return typeof d!="function"?d:function(E,w){try{w.locale="es_ES",w.localeShort="es",w.localeWithDashes="es-US";var _=w.componentProps&&w.componentProps.
player;_&&!_.offlineText&&(_.offlineText=$e)}catch{}return d.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return t},set:function(d){t=n(d)}}),t&&(window.vueComponent=
t)}catch{}})();var Le=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),et=Le&&/[?&]original=1/.test(location.search),ge=Le&&!et,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").
replace(/\/$/,""),y=!k&&/^(embed|history|embed-requests)$/.test(u),x=!k&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(y?document.documentElement.classList.add("af-widget"):x?document.documentElement.classList.add("af-segunda"):
!k&&!Le&&document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+s.shortcode+"#programacion");return}if(ge){document.documentElement.classList.add("af-cabina");var g=function(){var t=document.
getElementById("webdj");return t&&(t.id="webdj-original",t.hidden=!0),!!t};if(!g()){var U=new MutationObserver(function(){g()&&U.disconnect()});U.observe(document.documentElement,{childList:!0,subtree:!0})}}var te=(function(){
try{return window.self!==window.top}catch{return!0}})();te&&document.documentElement.classList.add("af-embedded");var X=!te&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);X&&document.documentElement.classList.add("af-standalone");var Se=!1;if(te){window.addEventListener("message",function(t){if(!(t.source!==window.parent||t.origin!==s.webOrigin)){var n=t.data;n&&n.af==="web"&&n.tipo===
"hola"&&(Se=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},s.webOrigin)}catch{}}function ue(t){if(!Se)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:t},s.webOrigin),!0}catch{return!1}}
function _e(t){try{window.open(t,"_blank","noopener")}catch{}}(function(){var t=document.querySelector('meta[name="theme-color"]');t||(t=document.createElement("meta"),t.name="theme-color",document.head.appendChild(t)),t.
content=s.themeColor,k||(document.title=Le?"Cabina · Avivando el Fuego Radio":s.title),document.documentElement.lang="es"})();var K=(function(){var t,n,d,E,w=0,_=!1,V=0,O=0,f,T,m,z,M,N=[],ce=0,oe=.75,ee=.75,Ce=12,Ee=new Float32Array(
Ce*3),a=1e3/30,o=!1,r="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",p=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uniform\
 float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ce+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," \
float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0\
.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ce+";i++){vec3 p=uTrail[i];vec2 d=(\
uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.44\
+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick*\
0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3(\
0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0\
.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(co\
l,alpha);","}"].join(`
`);function j(ie,re){var G=n.createShader(ie);return n.shaderSource(G,re),n.compileShader(G),n.getShaderParameter(G,n.COMPILE_STATUS)?G:(console.warn("[af13]",n.getShaderInfoLog(G)),null)}function A(){var ie=j(n.VERTEX_SHADER,
r),re=j(n.FRAGMENT_SHADER,p);if(!ie||!re||(d=n.createProgram(),n.attachShader(d,ie),n.attachShader(d,re),n.linkProgram(d),!n.getProgramParameter(d,n.LINK_STATUS)))return!1;n.useProgram(d);var G=n.createBuffer();n.bindBuffer(
n.ARRAY_BUFFER,G),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);var ze=n.getAttribLocation(d,"p");return n.enableVertexAttribArray(ze),n.vertexAttribPointer(ze,2,n.FLOAT,!1,0,0),f=n.getUniformLocation(
d,"uTime"),T=n.getUniformLocation(d,"uTrail"),m=n.getUniformLocation(d,"uAspect"),z=n.getUniformLocation(d,"uBoost"),E=n.createTexture(),n.bindTexture(n.TEXTURE_2D,E),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,
Qt()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,
n.TEXTURE_MAG_FILTER,n.LINEAR),n.uniform1i(n.getUniformLocation(d,"uMask"),0),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),!0}function W(ie){if(M=ie,t=document.createElement("canvas"),t.id="af-firetex\
t-canvas",n=t.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!n||!A())return n=null,!1;ie.appendChild(t),$(),window.addEventListener("resize",$,{passive:!0}),t.addEventListener("webglcontextlost",function(G){
G.preventDefault(),o=!0,pe(),M.classList.remove("af-arde")}),t.addEventListener("webglcontextrestored",function(){o=!1,A()&&($(),l?Ke():document.hidden||De())});function re(G,ze){var mt=M.getBoundingClientRect(),Tt=(G-mt.
left)/mt.width,yt=1-(ze-mt.top)/mt.height;Tt<-.1||Tt>1.1||yt<-.1||yt>1.1||(N.unshift({x:Tt,y:yt,s:1}),N.length>Ce&&(N.length=Ce),ce=performance.now())}return window.addEventListener("pointermove",function(G){re(G.clientX,
G.clientY)},{passive:!0}),window.addEventListener("touchmove",function(G){var ze=G.touches[0];ze&&re(ze.clientX,ze.clientY)},{passive:!0}),!0}function $(){if(t){var ie=Math.min(window.devicePixelRatio||1,H?3:2),re=t.clientWidth||
700,G=t.clientHeight||350;t.width=Math.round(re*ie),t.height=Math.round(G*ie),n.viewport(0,0,t.width,t.height),m&&(n.useProgram(d),n.uniform1f(m,re/G))}}function we(ie){if(_&&(ke?w=setTimeout(function(){we(performance.now())},
50):w=requestAnimationFrame(we),!(!ke&&ie-O<a))){O=ie,V||(V=ie);var re=(ie-V)/1e3;oe+=(ee-oe)*.06,ie-ce>2200&&(N.unshift({x:.5+.38*Math.sin(re*.5),y:.62+.18*Math.sin(re*.33+1.7),s:.6}),N.length>Ce&&(N.length=Ce));for(var G=0;G<
Ce;G++){var ze=N[G];ze?(ze.s*=.945,Ee[G*3]=ze.x,Ee[G*3+1]=ze.y,Ee[G*3+2]=ze.s):Ee[G*3+2]=0}n.uniform1f(f,re),n.uniform1f(z,oe),n.uniform3fv(T,Ee),n.drawArrays(n.TRIANGLE_STRIP,0,4),M.classList.add("af-arde")}}function De(){
_||!n||o||(_=!0,O=0,ke?w=setTimeout(function(){we(performance.now())},30):w=requestAnimationFrame(we))}function pe(){ke||(_=!1,w&&(cancelAnimationFrame(w),clearTimeout(w)),w=0)}function Ke(){!n||o||(n.uniform1f(f,6),n.uniform1f(
z,.9),Ee[0]=.5,Ee[1]=.6,Ee[2]=.9,n.uniform3fv(T,Ee),n.drawArrays(n.TRIANGLE_STRIP,0,4),M.classList.add("af-arde"))}return{mount:function(ie){ie.setAttribute("role","img"),ie.setAttribute("aria-label","Avivando el Fuego"),
ie.innerHTML=Bt("grande");var re=!1;try{re=W(ie)}catch{}re&&(l?Ke():De())},play:function(){l||De()},pause:pe,setIntensity:function(ie){ee=.55+Math.max(0,Math.min(1,ie))*.75}}})(),ae=(function(){var t=28,n=[],d,E=0,w=!1,_=0;
function V(f){d=document.createElement("div"),d.id="af-viz";for(var T=0;T<t;T++){var m=document.createElement("span");m.className="af-viz-bar",d.appendChild(m),n.push(m)}f.appendChild(d)}function O(){if(w){var f=0;_+=.06;
for(var T=0;T<t;T++){var m=.45+.4*Math.sin(_+T*.5)*Math.sin(_*.7+T);m=.15+Math.abs(m)*.85,n[T].style.transform="scaleY("+m.toFixed(3)+")",f+=m}K.setIntensity(f/t||0),ke?E=setTimeout(O,90):E=requestAnimationFrame(O)}}return{
mount:function(f){V(f)},play:function(){w||(w=!0,O())},pause:function(){ke||(w=!1,E&&(cancelAnimationFrame(E),clearTimeout(E)),E=0)}}})();function S(t){var n=document.createElement("div");return n.innerHTML=t.trim(),n.firstChild}
var Y='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 \
3 0-3-1-5 0-8z"/></svg>',de='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="\
12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Fe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',xe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" a\
ria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',F='<svg viewBox="0 0 24 24" fill="none" stroke=\
"currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',P='<header id="af-hero"><span id="af-live" role="status"><\
i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+s.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-\
cta-games" type="button">'+xe+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+s.ministryUrl+'" target="_blank" rel="noopener">'+Y+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+de+'<sp\
an>Compartir</span></button><button id="af-cta-install" type="button">'+Fe+"<span>Instalar app</span></button></div></header>",Q='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="\
af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+s.station+
'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Ne='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&\
times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><bu\
tton class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <st\
rong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta p\
ágina en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><\
div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.\
</li></ol></div></div></div>',me='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted"\
>Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button cl\
ass="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div\
>',ut='<div id="af-toast" role="status" aria-live="polite"></div>',ye='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" ty\
pe="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+s.ministryUrl+'" target="_blank" rel="noopener">'+Y+'<\
span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',Z=(function(){var t=[1e3,2e3,4e3,8e3,15e3,3e4],n=12e3,d=15e3,
E=2e4,w="/listen/"+s.shortcode+"/",_="/hls/"+s.shortcode+"/",V={normal:[["mp3",w+"radio.mp3"],["hls",_+"aac_hifi.m3u8"],["aac",w+"ligero.aac"]],ligero:[["aac",w+"ligero.aac"],["hls",_+"aac_lofi.m3u8"],["mp3",w+"radio.mp3"]]},
O=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,f={},T=0;(function(){try{var b=JSON.parse(localStorage.getItem("af:senal")||"null");b&&b.ua===navigator.userAgent&&b.no.forEach(
function(C){f[C]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(f.mp3=2)})();var m=null,z=!1,M="idle",N=0,ce=0,oe=0,ee=0,Ce=0,Ee=0,a=0,o=-1,r=0,p=A(),j=[];function A(){try{var b=localStorage.getItem("af:calidad");
if(b==="normal"||b==="ligero")return b}catch{}var C=navigator.connection;return C&&(C.saveData||/(^|-)(2g|3g)$/.test(String(C.effectiveType||"")))?"ligero":"normal"}function W(){for(var b=[],C=[/^https:/.test(location.protocol)&&
location.hostname!=="localhost"?location.origin:null].concat(s.servers),I=0;I<C.length;I++)C[I]&&b.indexOf(C[I])<0&&b.push(C[I]);return b}function $(){for(var b=V[p],C=0;C<b.length;C++)if(!f[b[C][0]])return b[C];return f=
{},b[0]}function we(b){if(z){f[$()[0]]=b;for(var C=0,I=V[p];C<I.length;C++)if(!f[I[C][0]]){G();return}ht()}}function De(){var b=W(),C=$(),I=b[ce%b.length]+C[1];return C[0]==="hls"?I:I+"?af="+Date.now()}function pe(b){M!==
b&&(M=b,Ke())}function Ke(){for(var b=0;b<j.length;b++)try{j[b](M)}catch{}}function ie(){return t[Math.min(Math.max(N,1)-1,t.length-1)]}function re(){return m||(m=new Audio,m.preload="none",m.setAttribute("playsinline",""),
m.addEventListener("playing",ze),m.addEventListener("timeupdate",Tt),m.addEventListener("waiting",jt),m.addEventListener("stalled",jt),m.addEventListener("progress",function(){!T&&m.readyState===0&&(T=setTimeout(function(){
m.readyState===0&&we(2)},O))}),m.addEventListener("error",function(){m.getAttribute("src")&&(z&&$()[0]==="hls"?we(1):ht())}),m.addEventListener("ended",function(){ht()}),m.addEventListener("pause",At),wt(),m)}function G(){
if(clearTimeout(oe),clearTimeout(ee),clearTimeout(T),oe=T=0,!!z){if(re(),navigator.onLine===!1){pe("offline");return}pe(N?"reconnecting":"connecting"),r=Date.now()+1500;try{m.pause()}catch{}m.src=De(),a=Date.now(),o=-1;var b=null;
try{b=m.play()}catch{}b&&b.catch&&b.catch(function(C){if(z){var I=C&&C.name;if(I!=="AbortError"){if(I==="NotAllowedError"){pe("tap");return}ht()}}}),ee=setTimeout(ht,d),Dt()}}function ze(){clearTimeout(ee),a=Date.now(),pe(
"playing"),mt(),clearTimeout(Ce),N&&(Ce=setTimeout(function(){N=0,Ke()},E))}function mt(){var b=[];for(var C in f)f[C]===2&&b.push(C);try{b.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:b}))}catch{}}
function Tt(){var b=m.currentTime;b!==o&&(o=b,a=Date.now(),z&&(M==="buffering"||M==="reconnecting"||M==="connecting")&&!m.paused&&pe("playing"))}var yt=0;function jt(){yt||!z||M!=="playing"||m.readyState>2||(yt=setTimeout(
function(){yt=0,z&&M==="playing"&&m.readyState<3&&pe("buffering")},450))}function Dt(){clearInterval(Ee),Ee=setInterval(function(){if(!z){clearInterval(Ee),Ee=0;return}(M==="playing"||M==="buffering")&&Date.now()-a>n&&ht()},
2e3)}function ht(){if(z&&!(M==="reconnecting"&&oe)){clearTimeout(ee),clearTimeout(Ce),clearTimeout(T);for(var b in f)f[b]===1&&delete f[b];if(N++,ce++,navigator.onLine===!1){pe("offline");return}pe("reconnecting"),oe=setTimeout(
G,ie())}}function At(){!z||Date.now()<r||M==="reconnecting"&&oe||(clearTimeout(ee),N++,pe("reconnecting"),oe=setTimeout(G,N<=1?1500:ie()))}function _t(){z=!0,N=0,ce=0,re(),G(),je.manejar(),je.actualizar()}function It(){if(z=
!1,clearTimeout(oe),clearTimeout(ee),clearTimeout(Ce),clearTimeout(T),clearInterval(Ee),oe=ee=Ce=Ee=0,m){r=Date.now()+1500;try{m.pause()}catch{}m.removeAttribute("src");try{m.load()}catch{}}pe(m?"paused":"idle")}function Lt(){
z&&M!=="tap"?It():_t()}function xt(b){if(!(b!=="normal"&&b!=="ligero")){try{localStorage.setItem("af:calidad",b)}catch{}b!==p&&(p=b,ce=0,z&&(N=0,G()),Ke())}}function wt(){if(m){var b=document.querySelector('.radio-contro\
l-volume-slider input[type="range"]');if(b){var C=Number(b.value)/(Number(b.max)||100);isFinite(C)&&(m.volume=Math.max(0,Math.min(1,C)))}var I=document.querySelector(".radio-control-volume button");if(I){var qe=String(I.
getAttribute("aria-label")||I.getAttribute("title")||"").toLowerCase();m.muted=!!qe&&!/^(silenciar|mute)/.test(qe)}}}function St(b){var C=b.closest&&b.closest(".dropdown");if(C){var I=C.querySelector(".dropdown-toggle"),
qe=C.querySelector(".dropdown-menu");I&&(I.classList.remove("show"),I.setAttribute("aria-expanded","false")),qe&&qe.classList.remove("show")}}var Pt={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",
offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function qt(){var b=document.documentElement,C=z&&M!=="tap";b.classList.toggle("af-sonando",C),b.classList.toggle(
"af-ocupado",C&&M!=="playing");var I=document.querySelector(".radio-control-play-button");if(I){var qe=C?"Pausar la radio":"Escuchar la radio",Rt=C?M==="playing"?"Detener":M==="offline"?"Sin internet":M==="reconnecting"?
"Volviendo…":"Conectando…":"Escuchar";I.getAttribute("data-af")!==Rt&&I.setAttribute("data-af",Rt),I.getAttribute("aria-label")!==qe&&(I.setAttribute("aria-label",qe),I.setAttribute("title",qe))}var vt=document.getElementById(
"af-estado"),lt=document.querySelector(".radio-controls");if(!vt&&lt&&(vt=S('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),lt.insertAdjacentElement("afterend",vt)),vt){var Et=z?M==="reconnecting"?N>2?"\
Se cortó la señal · reconectando sola (intento "+N+")…":"Se cortó la señal · volviendo a conectar…":Pt[M]||"":"";vt.textContent!==Et&&(vt.textContent=Et),vt.hidden=!Et}var bt=document.querySelector(".radio-cont\
rol-select-stream .dropdown-toggle");if(bt&&bt.firstChild&&bt.firstChild.nodeType===3){var pt=p==="ligero"?"Ahorra datos":"Calidad normal";bt.firstChild.nodeValue!==pt&&(bt.firstChild.nodeValue=pt)}}function ot(){document.
addEventListener("click",function(C){var I=C.target;if(!(!I||!I.closest)){if(I.closest(".radio-control-play-button")){C.preventDefault(),C.stopImmediatePropagation(),Lt();return}var qe=I.closest(".radio-control-select-st\
ream .dropdown-item");if(qe){C.preventDefault(),C.stopImmediatePropagation(),xt(/ahorra|ligero|64\s?kbps|\.aac/i.test(qe.textContent||"")?"ligero":"normal"),St(qe),qt();return}I.closest(".radio-control-volume button")&&setTimeout(
wt,0)}},!0),document.addEventListener("input",function(C){C.target&&C.target.closest&&C.target.closest(".radio-control-volume-slider")&&wt()},!0),window.addEventListener("online",function(){z&&M!=="playing"&&(N=Math.max(
N,1),G())}),window.addEventListener("offline",function(){z&&M!=="playing"&&(clearTimeout(oe),oe=0,pe("offline"))});function b(){document.hidden||!z||(M==="reconnecting"||M==="offline"||m&&m.paused&&M!=="tap"||(M==="playi\
ng"||M==="buffering")&&Date.now()-a>n)&&(N=Math.max(N,1),G())}document.addEventListener("visibilitychange",b),window.addEventListener("pageshow",b),window.addEventListener("focus",b),j.push(function(){qt(),je.actualizar()})}
return{instalar:ot,play:_t,pause:It,toggle:Lt,pintar:qt,ponerCalidad:xt,estado:function(){return M},sonando:function(){return z&&M!=="tap"},calidad:function(){return p},_audio:function(){return m},_intento:function(){return N},
_forma:function(){return $()[0]}}})();function Be(t){return String(t||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var je=(function(){var t="mediaSession"in navigator?navigator.mediaSession:null,n="",d=null,E=0;function w(){if(!t)return;function f(T,m){
try{t.setActionHandler(T,m)}catch{}}f("play",function(){Z.play()}),f("pause",function(){Z.pause()}),f("stop",function(){Z.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(T){
f(T,null)})}function _(){var f=ft();return d&&(!f.title||d.at>Date.now()-3e4)&&(f={title:d.title||f.title,artist:d.artist||f.artist,art:d.art||f.art}),f}function V(){if(t){var f=_(),T=Be(f.title)||s.station,m=Be(f.artist)||
(f.title?s.station:s.tagline),z=f.art||s.logo,M=T+"|"+m+"|"+z,N=t.metadata,ce=!!N&&N.title===T&&N.artist===m&&!!N.artwork&&N.artwork.length===6;if((M!==n||!ce)&&typeof window.MediaMetadata=="function")try{t.metadata=new window.
MediaMetadata({title:T,artist:m,album:s.station,artwork:[96,128,192,256,384,512].map(function(oe){return{src:z,sizes:oe+"x"+oe}})}),n=M}catch{}try{t.playbackState=Z.sonando()?"playing":Z.estado()==="idle"?"none":"paused"}catch{}
clearTimeout(E),Z.sonando()&&(E=setTimeout(O,2e4))}}function O(){!window.fetch||!Z.sonando()||fetch("/api/nowplaying/"+s.shortcode,{cache:"no-store"}).then(function(f){return f.json()}).then(function(f){var T=f&&f.now_playing&&
f.now_playing.song;T&&(d={title:T.title||T.text||"",artist:T.artist||"",art:T.art||"",at:Date.now()})}).catch(function(){}).then(V)}return{manejar:w,actualizar:V,consultar:O}})();!k&&!Le&&Z.instalar(),window.__afRadio=Z;
function tt(){var t=navigator.userAgent;return/iPhone|iPad|iPod/i.test(t)?"ios":/Android/i.test(t)?"android":"desktop"}var J='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="ro\
und" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',dt=(function(){var t=0;function n(f){var T=String(f.title||f.name||"").trim();
return f.type==="streamer"?/@/.test(T)||!T?"Programa en vivo":T:/pr[eé]dica/i.test(T)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(T)?"Adoración y ministración":/alabanza|coros/i.test(T)?"Alabanza y coros":T}function d(f){
return new Date(f).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function E(f){var T=new Date(f),m=new Date,z=new Date(Date.now()+864e5);return T.toDateString()===
m.toDateString()?"Hoy":T.toDateString()===z.toDateString()?"Mañana":T.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(M){return M.toUpperCase()})}function w(f){var T=[];return f.slice().sort(function(m,z){
return m.start_timestamp-z.start_timestamp}).forEach(function(m){var z=m.start_timestamp*1e3,M=Math.ceil(m.end_timestamp/300)*3e5,N=n(m),ce=T[T.length-1];if(ce&&ce.n===N&&z<=ce.f+6e4){ce.f=Math.max(ce.f,M);return}T.push(
{n:N,a:z,f:M,vivo:m.type==="streamer"})}),T}function _(f){var T=document.getElementById("af-prog-lista"),m=Date.now(),z="";T&&(T.textContent="",w(f).filter(function(M){return M.f>m}).forEach(function(M){var N=M.a<=m+6e4,
ce=N?"Ahora":E(M.a);if(ce!==z){var oe=document.createElement("li");oe.className="af-dia",oe.textContent=ce,T.appendChild(oe),z=ce}var ee=document.createElement("li"),Ce=document.createElement("b"),Ee=document.createElement(
"span");if(ee.className="af-bloque"+(N?" on":"")+(M.vivo?" vivo":""),Ce.textContent=M.n,Ee.textContent=(N?"Hasta las ":d(M.a)+" a ")+d(M.f),ee.appendChild(Ce),ee.appendChild(Ee),N){var a=document.createElement("i");a.style.
width=Math.min(100,Math.max(3,(m-M.a)/(M.f-M.a)*100))+"%",ee.appendChild(a)}T.appendChild(ee)}),T.children.length||V("Música cristiana las 24 horas."))}function V(f){var T=document.getElementById("af-prog-lista");if(T){
T.textContent="";var m=document.createElement("li");m.className="af-dia",m.textContent=f,T.appendChild(m)}}function O(){ne("af-prog"),!(Date.now()-t<6e4)&&(t||V("Buscando la programación…"),fetch("/api/station/"+s.shortcode+
"/schedule?rows=60",{cache:"no-store"}).then(function(f){return f.ok?f.json():Promise.reject()}).then(function(f){t=Date.now(),_(f)}).catch(function(){t=0,V("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}
return{abrir:O}})(),it='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">\
A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';function Ze(){if(!(k||et||document.getElementById("af-hero"))){var t=document.querySelector("main")||document.querySelector(".public-page")||document.
body;if(y){at(),setInterval(function(){Z.pintar(),je.actualizar()},1500);return}if(ge){ra({CFG:s,letras:Bt("chico"),donde:t,limpiarTitulo:Be,movil:H});return}t.insertAdjacentElement("afterbegin",S(P)),document.body.appendChild(
S(it)),x&&document.getElementById("af-hero").appendChild(S('<a id="af-volver" href="/public/'+s.shortcode+'">Volver a la radio</a>')),document.body.appendChild(S(Q)),document.body.appendChild(S(Ne)),document.body.appendChild(
S(me)),document.body.appendChild(S(ut)),te||document.body.appendChild(S(ye)),K.mount(document.getElementById("af-firetext")),ae.mount(document.getElementById("af-viz-mount")),l||ae.play();var n=tt(),d=document.querySelector(
'.af-tab[data-tab="'+n+'"]'),E=document.querySelector('.af-pane[data-pane="'+n+'"]');if(d&&d.classList.add("active"),E&&E.classList.add("active"),rt(),at(),Pe(),!te&&location.hash==="#juegos"&&location.hostname===s.officialHost){
try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}We.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}dt.abrir()}
if(!te&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}X||ne("af-inst")}}}function ft(){function t(E){var w=document.querySelector(E);return w?(w.innerText||
"").trim():""}var n=document.querySelector("img.album_art"),d=t(".now-playing-title");return d===$e&&(d=""),{title:d,artist:t(".now-playing-artist"),art:n?n.src:""}}function Qe(){var t=ft();document.getElementById("af-np\
-art").src=t.art||"",document.getElementById("af-np-title").textContent=t.title||"—",document.getElementById("af-np-artist").textContent=t.artist||""}function at(){je.manejar(),je.actualizar(),Z.pintar()}function ne(t){
var n=document.getElementById(t);n&&(t==="af-np"&&(Qe(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Qe,1500)),n.classList.add("show"),document.body.style.overflow="hidden")}function ve(t){var n=document.
getElementById(t);n&&(n.classList.remove("show"),document.body.style.overflow="",t==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function gt(){window.__afInstallPrompt&&(window.__afInstallPrompt.
prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),ne("af-inst")}function rt(){document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("a.album-ar\
t");if(n){t.preventDefault(),ne("af-np");return}if(t.target.closest&&t.target.closest("#af-cta-install")){if(t.preventDefault(),te){_e(s.radioUrl+"#instalar");return}gt();return}if(t.target.closest&&t.target.closest("#af\
-cta-share")){t.preventDefault(),Ye();return}if(t.target.closest&&t.target.closest("#af-cta-games")){if(t.preventDefault(),ue(s.webGames))return;if(te){_e(s.radioUrl+"#juegos");return}We.open();return}if(t.target.closest&&
t.target.closest("#af-cta-ministry")&&ue(s.webMinistry)){t.preventDefault();return}if(t.target.closest&&t.target.closest("#af-games-x")){t.preventDefault(),We.close(!0);return}if(t.target.closest&&t.target.closest("#af-g\
ames-play")){t.preventDefault();var d=document.querySelector(".radio-control-play-button");d&&d.click(),setTimeout(We.sync,250);return}if(t.target.closest&&t.target.closest("#af-prog-chip")){t.preventDefault(),dt.abrir();
return}if(t.target.closest&&t.target.closest("#af-timer-chip")){t.preventDefault();var E=document.getElementById("af-timer-cancel");E&&(E.hidden=!B.end),ne("af-timer");return}var w=t.target.closest&&t.target.closest(".af\
-opt");if(w){Ae(parseInt(w.getAttribute("data-min"),10));return}if(t.target.closest&&t.target.closest("#af-timer-cancel")){Oe(!1);return}var _=t.target.getAttribute&&t.target.getAttribute("data-close");if(_){ve(_);return}
if(t.target.classList&&t.target.classList.contains("af-overlay")){ve(t.target.id);return}var V=t.target.getAttribute&&t.target.getAttribute("data-tab");if(V){document.querySelectorAll(".af-tab").forEach(function(f){f.classList.
remove("active")}),document.querySelectorAll(".af-pane").forEach(function(f){f.classList.remove("active")}),t.target.classList.add("active");var O=document.querySelector('.af-pane[data-pane="'+V+'"]');O&&O.classList.add(
"active")}}),document.addEventListener("keydown",function(t){t.key==="Escape"&&(ve("af-np"),ve("af-inst"),ve("af-timer"))})}var We=(function(){var t=null,n=!1,d=0;function E(){if(t){var V=fe(),O=document.getElementById("\
af-games-play");O&&(O.classList.toggle("on",V),O.setAttribute("aria-label",V?"Pausar la radio":"Seguir la radio"));var f=ft(),T=document.getElementById("af-games-np");T&&(T.querySelector("span").textContent=V?"La radio s\
igue sonando":"La radio está en pausa",T.querySelector("b").textContent=f.title?f.title+(f.artist?" · "+f.artist:""):"")}}function w(){if(location.hostname!==s.officialHost){location.href=s.radioUrl+"#juegos";return}if(t=
t||document.getElementById("af-games"),!(!t||n)){var V=document.getElementById("af-games-frame");if(!V.firstChild){var O=document.createElement("iframe");O.src=s.gamesUrl,O.title="Juegos del ministerio",O.setAttribute("a\
llow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),O.setAttribute("allowfullscreen",""),V.appendChild(O)}t.hidden=!1,n=!0,document.documentElement.classList.add("af-games-open");try{history.pushState(
{afGames:1},"")}catch{}E(),clearInterval(d),d=setInterval(E,2e3)}}function _(V){if(!(!t||!n)&&(t.hidden=!0,n=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(d),d=0,V))try{history.state&&history.
state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){n&&_(!1)}),{open:w,close:_,sync:E}})(),Ge=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,
"Calidad normal · 192 kbps"]];function Xe(){for(var t=document.querySelectorAll(".radio-control-select-stream"),n=0;n<t.length;n++)for(var d=document.createTreeWalker(t[n],NodeFilter.SHOW_TEXT,null),E;E=d.nextNode();){var w=(E.
nodeValue||"").trim();if(w){for(var _=0;_<Ge.length;_++)if(Ge[_][0].test(w)){w!==Ge[_][1]&&(E.nodeValue=Ge[_][1]);break}}}}var st=0;function He(t){var n=document.getElementById("af-toast");n&&(n.textContent=t,n.classList.
add("show"),clearTimeout(st),st=setTimeout(function(){n.classList.remove("show")},3400))}function Me(){var t=s.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(
s.shareUrl).then(function(){He("Enlace copiado: "+t)},function(){He("Comparte: "+t)}):He("Comparte: "+t)}function Ye(){var t={title:s.station,text:"Escucha "+s.station+" en vivo, las 24 horas.",url:s.shareUrl};if(navigator.
share){navigator.share(t).catch(function(n){(!n||n.name!=="AbortError")&&Me()});return}Me()}function Je(){var t=document.querySelector(".public-page .card .card-body.buttons");if(t){document.getElementById("af-next")||(t.
insertAdjacentElement("afterbegin",S('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),nt="",v()),document.getElementById("af-timer-chip")||(t.appendChild(S('<button id="af-timer-chip" type="button">'+F+
"<span>Temporizador</span></button>")),Ve()),document.getElementById("af-prog-chip")||t.appendChild(S('<button id="af-prog-chip" type="button">'+J+"<span>Programación</span></button>"));var n=t.querySelector('a:not([hre\
f$=".pls"]) span');n&&n.textContent!=="Historial"&&(n.textContent="Historial")}}var nt="";function v(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+s.shortcode,{cache:"no-store"}).then(function(t){return t.json()}).
then(function(t){L.poner(t);var n=t&&!(t.live&&t.live.is_live)&&t.playing_next&&t.playing_next.song,d=document.getElementById("af-next");if(d){var E=n?n.title?n.title+(n.artist?" · "+n.artist:""):n.text||"":"";E&&E!==nt&&
(d.querySelector("b").textContent=E,nt=E),d.hidden=!E}}).catch(function(){})}var L=(function(){var t="";function n(d){var E=d&&d.live&&d.live.is_live,w=E&&d.now_playing&&d.now_playing.song||{},_=E&&!/@/.test(d.live.streamer_name||
"")?Be(d.live.streamer_name):"",V=E?Be(w.title):"",O=E?Be(w.artist):"";(/^en vivo\b/i.test(V)||V===s.station)&&(V="");var f=E?"v|"+_+"|"+V+"|"+O:"";if(f!==t){t=f,document.documentElement.classList.toggle("af-envivo",!!E);
var T=document.querySelector("#af-live b"),m=document.getElementById("af-envivo"),z=document.querySelector(".af-np-live b");if(T&&(T.textContent=E?"EN VIVO AHORA":"AL AIRE · 24/7"),z&&(z.textContent=E?"EN VIVO AHORA":"A\
L AIRE"),m&&(m.textContent="",m.hidden=!E,E)){var M=document.createElement("b");M.textContent=V||"Estamos en vivo",m.appendChild(M);var N=O||_;if(N){var ce=document.createElement("span");ce.textContent="con "+N,m.appendChild(
ce)}}document.title=E?"● En vivo: "+(V||_||O||s.station):s.title}}return{poner:n}})();(function(){if(k||Le||!window.fetch)return;var t=Date.now(),n=!1;function d(){return!Z.sonando()&&!document.querySelector(".af-overl\
ay.show")&&!document.documentElement.classList.contains("af-games-open")}function E(){n&&d()&&!document.hidden&&(n=!1,location.reload())}function w(_){if(!document.hidden){if(n){E();return}Date.now()-t<_||(t=Date.now(),fetch(
location.pathname+location.search,{cache:"no-store"}).then(function(V){return V.ok?V.text():""}).then(function(V){var O=/__afVersion\s*=\s*["']([^"']+)["']/.exec(V);O&&O[1]!==window.__afVersion&&(n=!0,E())}).catch(function(){}))}}
document.addEventListener("visibilitychange",function(){w(20*6e4)}),window.addEventListener("pageshow",function(_){w(_.persisted?6e4:20*6e4)}),window.__afMirarVersion=w})();var B={end:0,iv:0};function fe(){return Z.sonando()}
function le(){for(var t=document.querySelectorAll("audio"),n=0;n<t.length;n++){var d=t[n];if(d.getAttribute("src")){var E=!d.paused;try{d.pause()}catch{}d.removeAttribute("src");try{d.load()}catch{}E&&!Z.sonando()&&Z.play()}}}
function q(){Z.sonando()&&Z.pause()}function Te(t){return(t<10?"0":"")+t}function Ie(t){return t<60?t+" min":Math.floor(t/60)+" h"+(t%60?" "+t%60:"")}function Ve(){var t=document.getElementById("af-timer-chip");if(t){var n=t.
querySelector("span"),d=B.end-Date.now();if(!B.end||d<=0){n.textContent="Temporizador",t.classList.remove("on"),t.setAttribute("aria-label","Temporizador para apagar la radio");return}var E=Math.floor(d/6e4),w=Math.floor(
d%6e4/1e3);n.textContent="Se apaga en "+E+":"+Te(w),t.classList.add("on"),t.setAttribute("aria-label","La radio se apaga en "+(E+1)+" minutos. Toca para cambiarlo")}}function be(){if(B.end&&Date.now()>=B.end){Oe(!0),q(),
He("La radio se apagó. ¡Que descanses!");return}Ve()}function Ae(t){t&&(B.end=Date.now()+t*6e4,clearInterval(B.iv),B.iv=setInterval(be,1e3),Ve(),ve("af-timer"),He("La radio se apagará en "+Ie(t)+"."))}function Oe(t){B.
end=0,clearInterval(B.iv),B.iv=0,Ve(),t||(ve("af-timer"),He("Temporizador quitado."))}function Pe(){Xe(),Je();var t=!1,n=new MutationObserver(function(){t||(t=!0,setTimeout(function(){t=!1,Xe(),Je(),le(),Z.pintar(),je.actualizar()},
60))});n.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(v,3e4),window.addEventListener("pageshow",be),window.addEventListener("focus",be)}document.addEventListener(
"visibilitychange",function(){k||Le||(document.hidden?(K.pause(),ae.pause()):(K.play(),l||ae.play(),v(),be()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ze):Ze()})();})();