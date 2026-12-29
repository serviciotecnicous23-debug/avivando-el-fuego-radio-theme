/* AVIVANDO EL FUEGO · Radio · v26 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var Ut=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function $t(){let l=document.createElement("canvas");l.width=1408,l.height=704;let c=l.getContext("2d");c.fillStyle="#fff";for(let G of Ut)c.save(),c.translate(
G.x,G.y),c.scale(G.e,G.e),c.fill(new Path2D(G.d)),c.restore();return l}function Rt(l){return'<svg class="af-letras" viewBox="'+(l==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+l+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+Ut.map(G=>'<path \
fill="url(#af-g-'+l+')" transform="translate('+G.x+" "+G.y+") scale("+G.e+')" d="'+G.d+'"/>').join("")+"</svg>"}var St=l=>(l=Math.max(0,Math.round(l||0)),Math.floor(l/60)+":"+String(l%60).padStart(2,"0")),Qt=l=>{let c=Math.max(1,Math.round(l/60));return c<60?c+" min":Math.floor(c/60)+" h"+(c%60?" "+c%60+" min":"")},Nt=l=>String(l||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),aa=l=>l.charAt(0).toUpperCase()+l.slice(1),na=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Ft=l=>aa(na.reduce((c,[G,Me])=>c.replace(G,Me),l)),Gt=l=>l+(l===1?" canción":" canciones"),Bt=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],oa=l=>{let c=Bt.find(([G])=>G.test(l));return c?c[1]:l},Zt=l=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${l.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${l.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${l.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${l.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${l.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${l.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${l.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Wt=l=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${l.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${l.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Xt=l=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${l.quitar}</button>
      <div class="cb-busca">${l.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
  </div></div>`;function Jt(l){let{$:c,I:G,CFG:Me,O:L,recordar:xe,motor:je,limpiarTitulo:at,movil:ye}=l,u="/api/station/"+Me.shortcode+"/",C=t=>t.f?t.u||(t.u=URL.createObjectURL(t.f)):u+"file/"+t.id+"/play",B=(t,o,r)=>{let f=document.
createElement(t);return o&&(f.className=o),r!=null&&(f.textContent=r),t==="button"&&(f.type="button"),f},g=(t,o)=>{t.textContent!==o&&(t.textContent=o)},J=null,ae,Xe,He,we,Ie,K,ee,T=null,fe=!1,le=!1,qe=1,be=0,O=0,I=(L.fila||
[]).slice(),R=I.length?0:-1,$e=(t,o)=>(t==null?o:t)/100,me=(t,o,r)=>{let f=J.currentTime,M=t.gain,E=M.value;M.cancelScheduledValues(f),M.setValueAtTime(E,f),M.linearRampToValueAtTime(o,f+r)};function Je(t){J=t.ctx,ae=t.G(
$e(L.volMus,60)),Xe=t.G(1),He=t.G($e(L.volSep,80)),ae.connect(Xe),[Xe,He].forEach(r=>{r.connect(t.maestro),r.connect(J.destination)});let o=(r,f)=>{let M=new Audio,E=t.G(f);M.preload="auto",J.createMediaElementSource(M).
connect(E),E.connect(r);try{M.load()}catch{}return{a:M,g:E,m:null,src:"",t:0,espera:!1}};we=o(ae,0),Ie=o(ae,0),K=o(He,1),ee=o(J.destination,1),[we,Ie].forEach(r=>{r.a.addEventListener("timeupdate",()=>{r===T&&!r.a.loop&&
!r.a.paused&&!fe&&L.sola!==!1&&I[R+1]&&r.a.duration>20&&r.a.duration-r.a.currentTime<1.4+.8&&Q(R+1)}),r.a.addEventListener("ended",()=>{r===T&&rt()}),r.a.addEventListener("error",()=>{r===T&&r.src&&r.m&&W(r)}),["playing",
"pause","waiting"].forEach(f=>r.a.addEventListener(f,()=>{r===T&&(r.espera=f==="waiting",Ee())}))}),K.a.addEventListener("ended",()=>{be=0,ke()}),K.a.addEventListener("error",()=>{!be||!K.src||(be=0,ke(),it())}),ee.a.addEventListener(
"ended",()=>ie())}let ce=()=>!!(T&&T.m&&!T.a.paused&&!T.a.ended);function Q(t){let o=I[t];if(!o)return;je(),ie();let r=T===we?Ie:we,f=T,M=ce();clearTimeout(r.t),fe=le=!1,f&&(clearTimeout(f.t),me(f.g,0,M?1.4:.04),f.t=setTimeout(
()=>{f.a.pause(),f.m=null,Se()},M?1.4*1e3+80:60)),T=r,R=t,r.m=o,r.espera=!0;let E=C(o);r.src!==E||r.a.error?(r.src=E,r.a.src=E):r.a.currentTime>.2&&(r.a.currentTime=0),r.a.loop=!!L.repite,me(r.g,1,M?.5:.05);let H=r.a.play();
H&&H.catch(()=>{r===T&&Ee()}),De(),f||setTimeout(Se,1500)}function Se(){if(!J||!T)return;let t=T===we?Ie:we,o=I[R+1];if(!o||!t.a.paused)return;let r=C(o);t.src!==r&&(t.src=r,t.a.src=r)}function Ce(){if(ce()&&!fe){let t=T;
clearTimeout(t.t),me(t.g,0,.12),t.t=setTimeout(()=>t.a.pause(),140);return}if(T&&T.m&&T.m===I[R]&&!T.a.ended&&!T.a.error){je(),clearTimeout(T.t),fe=!1,me(T.g,1,.15);let t=T.a.play();t&&t.catch(()=>{}),Ee();return}Q(Math.
max(R,0))}function vt(){if(!ce()||fe)return;let t=T;fe=!0,clearTimeout(t.t),me(t.g,0,3),t.t=setTimeout(()=>{t.a.pause(),t.m=null,fe=!1,I[R+1]&&R++,De()},3*1e3+60),Ee()}function rt(){if(L.sola!==!1&&I[R+1]){Q(R+1);return}
T.m=null,I[R+1]?R++:le=!0,De()}function W(t){let o=t.m;t.m=null,t.src="",Ye="«"+o.t+"» no se pudo tocar.",Qe=Date.now()+6e3,o.id&&it(),De(),L.sola!==!1&&I[R+1]&&V.e!=="cerrada"&&setTimeout(()=>{!ce()&&I[R+1]&&Q(R+1)},900)}
let Ye="",Qe=0;function Fe(){if(ie(),ce()){clearTimeout(T.t),fe=!1,me(T.g,0,.2);let t=T;t.t=setTimeout(()=>t.a.pause(),230)}be&&(be=0,K.a.pause(),ke())}function st(t){if(!J)return;let o=Math.min(t&&L.baja!==!1?.18:1,be?.3:
1);o!==qe&&(Xe.gain.setTargetAtTime(o,J.currentTime,o<qe?.09:.5),qe=o);let r=$e(L.volSep,80)*(t&&L.baja!==!1?.5:1);r!==Le&&(He.gain.setTargetAtTime(r,J.currentTime,.1),Le=r)}let Le=-1,Ge=()=>{L.fila=I.filter(t=>t.id).slice(
0,80).map(({id:t,t:o,a:r,s:f,art:M})=>({id:t,t:o,a:r,s:f,art:M})),xe()};function ve(t){I.push(t),R<0?R=0:le&&!ce()&&(R=I.length-1,le=!1),Ge(),Se(),De()}function Ke(t){for(let o of t){if(o.type&&!/^(audio|video)\//.test(o.
type))continue;let r={f:o,t:at(o.name.replace(/\.[^.]+$/,""))||o.name,a:"De este equipo",s:0},f=new Audio;f.preload="metadata",f.onloadedmetadata=()=>{isFinite(f.duration)&&(r.s=f.duration,De()),f.removeAttribute("src")},
f.src=C(r),ve(r)}}function bt(t){let o=I[t];if(o){if(T&&T.m===o){let r=T;clearTimeout(r.t),fe=!1,me(r.g,0,.3),r.m=null,r.t=setTimeout(()=>r.a.pause(),320)}I.splice(t,1),o.u&&setTimeout(()=>URL.revokeObjectURL(o.u),800),(t<
R||R>=I.length)&&(R=I.length?Math.max(R-1,0):-1),Ge(),De()}}function nt(t,o){if(o<0||o>=I.length||o===t)return;let r=I[R],[f]=I.splice(t,1);I.splice(o,0,f),R=I.indexOf(r),Ge(),Se(),Re()}let Ze=!1;function ht(t,o,r){if(t.
button)return;t.preventDefault();let f=t.currentTarget,M=[...c("lista").children],E=M.length>1?Math.abs(M[1].offsetTop-M[0].offsetTop):o.offsetHeight,H=t.clientY,N=r;Ze=!0;try{f.setPointerCapture(t.pointerId)}catch{}o.classList.
add("cb-lleva");let ne=Y=>{let Pe=Y.clientY-H;o.style.transform=`translateY(${Pe}px)`,N=Math.max(0,Math.min(M.length-1,r+Math.round(Pe/E))),M.forEach((F,X)=>{F!==o&&(F.style.transform=X>r&&X<=N?`translateY(${-E}px)`:X<r&&
X>=N?`translateY(${E}px)`:"")})},he=()=>{f.removeEventListener("pointermove",ne),Ze=!1,N!==r?nt(r,N):Re()};f.addEventListener("pointermove",ne),f.addEventListener("pointerup",he,{once:!0}),f.addEventListener("pointercanc\
el",he,{once:!0})}function Re(){if(Ze)return;let t=c("lista");t.textContent="",I.forEach((r,f)=>{let M=B("li",f===R?"on":f<R?"ya":""),E=B("button","cb-mango"),H=B("button","cb-cancion"),N=B("button","cb-x"),ne=B("span");
E.innerHTML=G.mango,E.setAttribute("aria-label","Mover «"+r.t+"»: arrastra, o usa las flechas"),E.onpointerdown=he=>ht(he,M,f),E.onkeydown=he=>{let Y=he.key==="ArrowUp"?-1:he.key==="ArrowDown"?1:0;if(!Y)return;he.preventDefault(),
nt(f,f+Y);let Pe=t.children[Math.max(0,Math.min(I.length-1,f+Y))];Pe&&Pe.firstChild.focus()},ne.append(B("b","",r.t),B("small","",[r.a,r.s?St(r.s):""].filter(Boolean).join(" · "))),H.append(ne),H.setAttribute("aria-labe\
l","Tocar ya «"+r.t+"»"),H.onclick=()=>Q(f),N.innerHTML=G.quitar,N.setAttribute("aria-label","Quitar «"+r.t+"» de la fila"),N.onclick=()=>bt(f),M.append(E,H,N),t.appendChild(M)});let o=I.reduce((r,f)=>r+(f.s||0),0);c(
"m-cabeza").hidden=!I.length,g(c("m-total"),Gt(I.length)+(o?" · "+Qt(o):""))}function Ee(){let t=I[R],o=ce();if(c("plato").hidden=!t,c("m-vacia").hidden=!!t,!t)return;g(c("m-que"),t.t),g(c("m-quien"),Date.now()<Qe?Ye:o&&
T.espera?"Cargando…":fe?"Bajando…":t.a||"De la radio");let r=c("m-foto"),f=t.art||"/static/img/generic_song.jpg";r.dataset.de!==f&&(r.dataset.de=f,r.src=f);let M=c("m-play"),E=o&&!fe;M.dataset.va!==String(E)&&(M.dataset.
va=String(E),M.firstChild.innerHTML=E?G.pausa:G.play,g(M.lastChild,E?"Pausa":"Tocar")),c("m-sigue").disabled=!I[R+1],c("m-parar").disabled=!E,c("m-repite").setAttribute("aria-pressed",String(!!L.repite)),Ve()}let De=()=>{
Re(),Ee()},Ne=!1;function Ve(){let t=I[R];if(t){let o=T&&T.m===t?T.a:null,r=o&&isFinite(o.duration)&&o.duration?o.duration:t.s||0,f=o?o.currentTime:0,M=c("m-avance");Ne||(M.value=r?Math.round(f/r*1e3):0,g(c("m-va"),St(f)),
g(c("m-falta"),"-"+St(r-f))),M.disabled=!o,c("m-falta").dataset.tono=ce()&&!L.repite&&r-f<20?"ojo":""}if(be){let o=c("pads").querySelector("[aria-pressed=true]"),r=K.a;o&&r.duration&&(o.querySelector("i").style.transform=
`scaleX(${r.currentTime/r.duration})`,g(o.querySelector("small"),"Quedan "+Math.ceil(r.duration-r.currentTime)+" s"))}}setInterval(Ve,250);let We=new Map,_e=()=>(L.sep||[]).slice(0,12);function ke(){let t=c("pads"),o=_e();
t.textContent="",o.forEach((r,f)=>{let M=B("button","cb-pad");M.dataset.k=r.k||"",M.setAttribute("aria-pressed",String(be===r.id)),M.append(B("i"),B("b","",r.t),B("small","",[r.a,r.s?Math.round(r.s)+" s":""].filter(Boolean).
join(" · "))),f<9&&!ye&&M.append(B("kbd","",String(f+1))),M.onclick=()=>ue(r),t.appendChild(M)}),c("s-volumen").hidden=!o.length,g(c("s-nota"),o.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo\
.":V.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":V.e==="lista"?"Elige los que quieras tener a mano.":V.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":
"Trayendo los separadores de la radio…")}function ue(t){if(je(),clearTimeout(K.t),be===t.id){be=0,me(K.g,0,.25),K.t=setTimeout(()=>K.a.pause(),270),ke();return}be=t.id,K.g.gain.cancelScheduledValues(0),K.g.gain.value=1,
K.src=We.get(t.id)||C(t),K.a.src=K.src;let o=K.a.play();o&&o.catch(()=>{}),ke(),setTimeout(ct,400)}let lt=!1;async function ct(){if(!(lt||V.e!=="lista")){lt=!0;for(let t of _e())if(!We.has(t.id))try{let o=await fetch(C(t));
o.ok&&We.set(t.id,URL.createObjectURL(await o.blob()))}catch{}lt=!1}}let V={e:"nada",todas:[],grupos:[],p:null},gt=async t=>{let o=await fetch(u+t,{headers:{Accept:"application/json"}});if(o.status===401||o.status===403)
throw Object.assign(new Error("sesión"),{cerrada:!0});if(!o.ok)throw new Error(String(o.status));return o.json()},Lt=t=>{let o=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(t||"");if(!o)return{t:at(t)||"Separador",a:"",k:""};let r=Nt(
o[2]);return{t:Ft(o[3]),a:Ft(o[1]),k:/fuego/.test(r)?"fuego":/adorac/.test(r)?"adoracion":/alabanza/.test(r)?"alabanza":""}};function ot(){return V.e==="cargando"||V.e==="lista"?V.p:(V.e="cargando",j(),V.p=Promise.all([gt(
"files"),gt("playlists").catch(()=>[])]).then(([t,o])=>{let r=new Set(o.filter(E=>E.is_enabled).map(E=>E.id)),f=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});V.todas=(Array.isArray(t)?t:t.rows||[]).map(E=>{let H=[
...new Set((E.playlists||[]).filter(Y=>!r.size||r.has(Y.id)).map(Y=>oa(Y.name)))],N=H.includes("Separadores")?Lt(E.title):null,ne=N?N.t:at(E.title)||String(E.path||"").split("/").pop().replace(/\.[^.]+$/,""),he=N?N.a:at(
E.artist)||"";return{id:E.id,t:ne,a:he,s:E.length||0,art:E.art?String(E.art).replace(/^https?:\/\/[^/]+/,""):"",g:H,k:N?N.k:"",n:N?E.artist||"":ne,q:Nt([ne,he,E.title,E.artist,E.album].concat(H).join(" "))}}).sort((E,H)=>f.
compare(E.n,H.n));let M=new Map;V.todas.forEach(E=>E.g.forEach(H=>M.set(H,(M.get(H)||0)+1))),V.grupos=Bt.map(E=>E[1]).filter(E=>M.has(E)).concat([...M.keys()].filter(E=>!Bt.some(H=>H[1]===E))).map(E=>[E,M.get(E)]),V.e="l\
ista",L.sep||(L.sep=V.todas.filter(E=>E.g.includes("Separadores")).slice(0,8).map(ut),xe())}).catch(t=>{V.e=t.cerrada?"cerrada":"error"}).then(()=>{j(),ke()}))}function it(){gt("playlists").catch(t=>{t.cerrada&&(V.e="cer\
rada",ke(),l.alAire()||q("fila"))})}let et=()=>{(V.e==="cerrada"||V.e==="error")&&(V.e="nada",ot())};document.addEventListener("visibilitychange",()=>{!document.hidden&&V.e==="cerrada"&&et()});let ut=({id:t,t:o,a:r,s:f,k:M})=>({
id:t,t:o,a:r,s:f,k:M}),Tt=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},a="fila",n="",d="",w=80,y=null;function q(t){a=t,n=t==="sep"?"Separadores":"",d="",w=80,c(
"busca").value="",c("bib").hidden&&(y=Tt()?document.activeElement:null),g(c("bib-t"),t==="sep"?"Elige tus separadores":"Canciones de la radio"),c("bib").hidden=!1,l.tapar(!0),c("canciones").scrollTop=0;try{history.pushState(
{afBib:1},"")}catch{}et(),ot(),j(),c(ye?"bib-x":"busca").focus({preventScroll:!0})}let _=0;function x(t){if(!c("bib").hidden&&(ie(),c("bib").hidden=!0,l.tapar(!1),y?y.focus({preventScroll:!0}):document.activeElement&&document.
activeElement.blur(),!t))try{history.state&&history.state.afBib&&(_++,history.back())}catch{}}let m=()=>_?(_--,!0):c("bib").hidden?!1:(x(!0),!0),h=t=>a==="sep"?_e().some(o=>o.id===t.id):I.some(o=>o.id===t.id);function v(t,o){
let r=h(o);t.classList.toggle("on",r);let f=t.querySelector(".cb-signo");f.innerHTML=r?G.bien:G.mas,t.querySelector(".cb-cancion").setAttribute("aria-label",(a==="sep"?r?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+o.t+
"»")}function D(t){let o=B("li"),r=B("button","cb-redondo cb-oir"),f=B("button","cb-cancion"),M=B("span");return o.dataset.id=t.id,r.innerHTML=O===t.id?G.pausa:G.play,r.setAttribute("aria-label","Oír antes «"+t.t+"», \
solo tú"),r.onclick=()=>$(t),M.append(B("b","",t.t),B("small","",[t.a,St(t.s)].filter(Boolean).join(" · "))),f.append(M,B("i","cb-signo")),f.onclick=()=>{if(a==="fila")ve({id:t.id,t:t.t,a:t.a,s:t.s,art:t.art});else if(h(
t))L.sep=_e().filter(E=>E.id!==t.id),xe(),ke();else if(_e().length>=12){g(c("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else L.sep=_e().concat([ut(t)]),xe(),ke(),ct();v(o,t),A()},o.append(r,f),v(o,t),o}function A(){
let t=I.length,o=I.reduce((r,f)=>r+(f.s||0),0);g(c("bib-cuenta"),V.e!=="lista"?"":a==="sep"?_e().length+" de 12 a mano":t?"En tu fila: "+Gt(t)+" · "+Qt(o):"Toca una canción para agregarla")}function j(){if(c("bib").hidden)
return;let t=c("canciones"),o=c("bib-dice"),r=c("grupos"),f=V.e==="lista";if(t.textContent="",o.textContent="",r.textContent="",c("busca").disabled=!f,A(),!f){let H=B("p","",V.e==="cerrada"?"Para usar las canciones que y\
a están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":V.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las cancio\
nes de la radio…");if(o.appendChild(H),V.e==="cerrada"){let N=B("a","cb-fuerte","Entrar al panel");N.href="/login",N.target="_blank",N.rel="noopener",o.appendChild(N)}if(V.e!=="cargando"){let N=B("button","cb-suave",V.
e==="cerrada"?"Ya entré":"Intentar otra vez");N.onclick=()=>{et()},o.appendChild(N)}return}[["",V.todas.length]].concat(V.grupos).forEach(([H,N])=>{let ne=B("button","",(H||"Todas")+" "+N);ne.setAttribute("aria-pressed",
String(H===n)),ne.onclick=()=>{n=H,w=80,j(),t.scrollTop=0},r.appendChild(ne)});let M=Nt(d).split(/\s+/).filter(Boolean),E=V.todas.filter(H=>(!n||H.g.includes(n))&&M.every(N=>H.q.includes(N)));E.length||o.appendChild(B("p",
"",d?`No encuentro «${d}»${n?" en "+n:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),E.slice(0,w).forEach(H=>t.appendChild(D(H))),t.dataset.hay=String(E.length>w)}c("canciones").addEventListener("scroll",t=>{
let o=t.currentTarget;if(o.dataset.hay==="true"&&o.scrollTop+o.clientHeight>o.scrollHeight-500){let r=o.scrollTop;w+=80,j(),o.scrollTop=r}},{passive:!0});function Z(){c("canciones").querySelectorAll("li").forEach(t=>{let o=Number(
t.dataset.id)===O;t.firstChild.innerHTML=o?G.pausa:G.play,t.firstChild.classList.toggle("on",o)})}function $(t){if(je(),O===t.id){ie();return}O=t.id,ee.src=C(t),ee.a.src=ee.src;let o=ee.a.play();o&&o.catch(()=>{}),Z(),g(
c("bib-cuenta"),"Oyes «"+t.t+"». Esto no sale al aire.")}function ie(){O&&(O=0,ee.a.pause(),Z(),A())}c("m-vol").value=L.volMus==null?60:L.volMus,c("s-vol").value=L.volSep==null?80:L.volSep,c("m-baja").checked=L.baja!==
!1,c("m-sola").checked=L.sola!==!1,c("m-play").onclick=Ce,c("m-sigue").onclick=()=>Q(R+1),c("m-parar").onclick=vt,c("m-repite").onclick=()=>{L.repite=!L.repite,xe(),T&&(T.a.loop=L.repite),Ee()},c("m-vol").oninput=t=>{L.volMus=
Number(t.target.value),xe(),J&&ae.gain.setTargetAtTime(L.volMus/100,J.currentTime,.03)},c("s-vol").oninput=t=>{L.volSep=Number(t.target.value),xe()},c("m-baja").onchange=t=>{L.baja=t.target.checked,xe()},c("m-sola").onchange=
t=>{L.sola=t.target.checked,xe()},c("m-avance").oninput=t=>{let o=T&&T.a;if(!o||!isFinite(o.duration))return;Ne=!0;let r=Number(t.target.value)/1e3*o.duration;g(c("m-va"),St(r)),g(c("m-falta"),"-"+St(o.duration-r))},c("m\
-avance").onchange=t=>{let o=T&&T.a;Ne=!1,o&&isFinite(o.duration)&&(o.currentTime=Math.min(Number(t.target.value)/1e3*o.duration,o.duration-1))},c("m-vaciar").onclick=()=>{let t=ce()?T.m:null;for(let o=I.length-1;o>=0;o--)
I[o]!==t&&bt(o);t||(R=-1,De())},c("m-radio").onclick=()=>q("fila"),c("s-elige").onclick=()=>q("sep"),c("archivos").onchange=t=>{Ke(t.target.files),t.target.value=""},c("bib-x").onclick=c("bib-listo").onclick=()=>x(),c("b\
ib").addEventListener("click",t=>{t.target.id==="cb-bib"&&x()});let de=0;c("busca").oninput=t=>{clearTimeout(de);let o=t.target.value.trim();de=setTimeout(()=>{d=o,w=80,j(),c("canciones").scrollTop=0},120)},c("busca").onkeydown=
t=>{t.key==="Enter"&&t.target.blur()},c("m-foto").onerror=t=>{let o=t.target;o.src.indexOf("generic_song")<0&&(o.src="/static/img/generic_song.jpg")};function re(t){if(!c("bib").hidden)return t.key==="Escape"?(x(),!0):!1;
if(t.key===" "&&I.length&&!Tt())return t.preventDefault(),document.activeElement&&document.activeElement.blur(),Ce(),!0;let o=/^[1-9]$/.test(t.key)?_e()[Number(t.key)-1]:null;return o?(ue(o),!0):!1}return De(),ke(),setTimeout(
ot,700),{conectar:Je,nivelar:st,callar:Fe,precargar:ct,tecla:re,atras:m,cerrar:x,abierta:()=>!c("bib").hidden,cancion:()=>ce()&&!fe?T.m:null,separador:()=>be,_:()=>({lista:I.map(t=>t.t),i:R,suena:ce(),bib:V.e,todas:V.todas.
length,va:T?T.a.currentTime:0,nivel:qe,guardados:We.size,plato:T===we?"A":T===Ie?"B":""})}}var Ct="audio/webm;codecs=opus",Yt=[1e3,2e3,4e3,8e3,15e3],ia=600*1e3,Kt=1600,ra=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ae={mic:'<\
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
 stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},ea=l=>{l=Math.max(0,Math.floor(l));let c=Math.floor(l/3600),G=Math.floor(
l/60)%60,Me=l%60;return(c?c+":":"")+String(G).padStart(2,"0")+":"+String(Me).padStart(2,"0")},sa=l=>(l/1048576<10?(l/1048576).toFixed(1).replace(".",","):Math.round(l/1048576))+" MB",la=(l,c)=>`
<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${c.shortcode}" aria-label="Volver a la radio">${Ae.atras}</a>
    <div class="cb-marca">${l}<h1>Cabina</h1></div>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme">Grabar 6 segundos y oírme</button>
        <button class="cb-suave" type="button" id="cb-oirme" aria-pressed="false">Oírme en los audífonos</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>
        <button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Ae.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Ae.nota}Música</button>
          <button type="button" data-ver="separadores">${Ae.rayo}Separadores</button>
          <button type="button" data-ver="programa">${Ae.hojita}Programa</button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Ae.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
${Zt(Ae)}
    <div class="cb-der">
${Wt(Ae)}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Ae.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Ae.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Ae.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Ae.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está apagado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${Xt(Ae)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,ca=l=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <li>En la computadora: <b>Espacio</b> toca o pausa la música, del <b>1</b> al <b>9</b> suenan los separadores y <b>M</b> apaga tu micrófono.</li></ul>
    <h3>Para que salga bien</h3><ul class="cb-lista">
    <li>Usa audífonos y no dejes la radio sonando cerca: se oiría doble.</li>
    <li>Los oyentes te escuchan entre 10 y 20 segundos después. Es normal.</li>
    <li>En el teléfono, deja la pantalla encendida en esta página y conéctalo a la corriente y al wifi.</li>
    <li>Si se va el internet, la cabina vuelve a entrar sola y mientras tanto suena la programación.</li></ul>`],clave:["Poner tu clave de locutor",`<p>Para salir al aire hay una cuenta aparte, la de <b>locutor</b>. Se \
pone una vez, en el panel de la radio:</p><ol class="cb-lista">
    <li>Abre <a href="/station/1/streamers" target="_blank" rel="noopener">Cuentas de streamer/DJ</a> (pide entrar al panel) y en tu cuenta toca <b>Editar</b>.</li>
    <li>En <b>Nombre de usuario del streamer</b> pon uno corto, por ejemplo <b>luis</b>, distinto al del panel.</li>
    <li>En <b>Nombre para mostrar del streamer</b> pon el que verán los oyentes.</li>
    <li>En <b>Contraseña del streamer</b> escribe una nueva y toca <b>Guardar cambios</b>.</li></ol><p>Después vuelve aquí y escríbela. No hace falta reiniciar nada.</p>`],programas:["Con otro programa",`<p>Con BUTT,\
 Mixxx u otra aplicación, usa estos datos:</p><dl class="cb-dl">
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${l.officialHost}</dd><dt>Puerto</dt><dd>${l.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function ta({CFG:l,letras:c,donde:G,limpiarTitulo:Me,movil:L}){let xe=document.getElementById("webdj-original");xe&&(xe.hidden=!0);let je=document.getElementById("footer");je&&(je.hidden=!0);let at=document.
createElement("div");at.innerHTML=la(c,l).trim(),G.insertAdjacentElement("afterbegin",at.firstChild);let ye=document.getElementById("cb"),u=e=>document.getElementById("cb-"+e),C={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{C=Object.assign(C,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in C&&(L?C.microfono=C.mic:C.mic&&C.vol>130&&(C.vol=100),delete C.mic);let B=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(C))}catch{}},g="lista",J=!1,ae=0,Xe=0,He=0,we=0,Ie=0,K=!1,ee=null,T=null,fe=!1,le=null,qe=null,be=null,O=null,I,R,$e,me,Je,ce,Q,Se,Ce,vt,rt,W=null,Ye=null,Qe=!1,Fe=!1,st,Le=C.
microfono||"",Ge=0,ve=0,Ke=!1,bt=!1,nt="",Ze=0,ht=new Set,Re=new Float32Array(1024);function Ee(){if(!O){O=new(window.AudioContext||window.webkitAudioContext);let e=s=>{let b=O.createGain();return b.gain.value=s,b};I=e(1),
R=O.createDynamicsCompressor(),R.threshold.value=-3,R.knee.value=0,R.ratio.value=20,R.attack.value=.002,R.release.value=.2,$e=O.createMediaStreamDestination();try{$e.channelCount=2}catch{}I.connect(R),R.connect($e),me=e(
C.vol/100),Q=e(1),Ce=e(0),Je=O.createBiquadFilter(),Je.type="highpass",Je.frequency.value=80,ce=O.createDynamicsCompressor(),ce.threshold.value=-26,ce.knee.value=14,ce.ratio.value=3,ce.attack.value=.005,ce.release.value=
.25,Se=O.createAnalyser(),Se.fftSize=1024,rt=O.createAnalyser(),rt.fftSize=256,rt.smoothingTimeConstant=.72,me.connect(Se),me.connect(rt),Q.connect(I),Q.connect(Ce),Ce.connect(O.destination),De(),vt=O.createAnalyser(),vt.
fftSize=512,R.connect(vt),Te.conectar({ctx:O,maestro:I,G:e});let i=O.createConstantSource();i.offset.value=0,i.connect(I),i.start()}return O.state!=="running"&&O.resume().catch(()=>{}),O}function De(){if(O){try{me.disconnect(
Je)}catch{}try{me.disconnect(Q)}catch{}Je.disconnect(),ce.disconnect(),C.modo==="mesa"?me.connect(Q):(me.connect(Je),Je.connect(ce),ce.connect(Q))}}let Ne=(e,i,s=.02)=>{O&&e.gain.setTargetAtTime(i,O.currentTime,s)};async function Ve(){
if(Qe)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return p("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;Qe=!0,Ee(),oe(),Ke||p("Abriendo el \
micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let e=setTimeout(()=>{Qe=!1,oe(),p("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y en\
tra otra vez.","mal")},9e3),i=C.modo!=="mesa",s={echoCancellation:i,noiseSuppression:i,autoGainControl:i,channelCount:{ideal:i?1:2}};await lt();let b=ct();b?s.deviceId={exact:b.id}:Le&&(s.deviceId={exact:Le});try{let P;try{
P=await navigator.mediaDevices.getUserMedia({audio:s})}catch(te){if(!s.deviceId||!/NotFound|Overconstrained/.test(te.name))throw te;Le="",delete s.deviceId,P=await navigator.mediaDevices.getUserMedia({audio:s})}return!L&&
!s.deviceId&&(await lt(),b=ct(),b&&ke(P.getAudioTracks()[0].label)!==b.n&&(P.getTracks().forEach(te=>te.stop()),P=await navigator.mediaDevices.getUserMedia({audio:Object.assign(s,{deviceId:{exact:b.id}})}))),We(),W=P,Ye=
O.createMediaStreamSource(P),Ye.connect(me),st=O.createAnalyser(),st.fftSize=1024,Ye.connect(st),Ge=Date.now(),ve=0,P.getAudioTracks()[0].addEventListener("ended",()=>{W===P&&(We(),p("El micrófono se desconectó. Conéctal\
o y toca el círculo.","mal"),oe(),g!=="lista"&&_e())}),ut=Date.now(),et=-99,Fe=!1,await V(),!0}catch(P){let k=P&&P.name;return p(k==="NotAllowedError"||k==="SecurityError"?L?"El micrófono está bloqueado. Toca el candado\
 (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":k==="NotFound\
Error"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":k==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para i\
ntentar otra vez.","mal"),!1}finally{clearTimeout(e),Qe=!1,oe()}}function We(){if(Ye){try{Ye.disconnect()}catch{}Ye=null}if(W){let e=W;W=null,e.getTracks().forEach(i=>i.stop())}}function _e(){setTimeout(()=>{!W&&g!=="lis\
ta"&&Ve().then(e=>{e||_e()})},2500)}let ke=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),ue=[];async function lt(){
let e=[];try{e=(await navigator.mediaDevices.enumerateDevices()).filter(s=>s.kind==="audioinput"&&s.label)}catch{}let i=e.find(s=>s.deviceId==="default");ue=e.filter(s=>s.deviceId&&!/^(default|communications)$/.test(s.deviceId)).
map(s=>({id:s.deviceId,n:ke(s.label),raro:ra.test(s.label),equipo:!!i&&i.label.endsWith(s.label)})),ue.sort((s,b)=>s.raro-b.raro||b.equipo-s.equipo)}let ct=()=>ue.find(e=>e.id===Le)||(L?null:ue[0])||null;async function V(){
if(await lt(),!ue.length)return;let e=u("cual");e.textContent="";let i=(b,P)=>{let k=document.createElement("option");k.value=b,k.textContent=P,e.appendChild(k)};L&&i("","El de este equipo"),ue.forEach(b=>i(b.id,b.n+(b.equipo?
" (el de este equipo)":b.raro?" · programa, no micrófono":"")));let s=W&&!L&&ue.find(b=>b.n===gt());e.value=(s||ct()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.
addEventListener("devicechange",()=>{V()});let gt=()=>W?ke(W.getAudioTracks()[0].label):"",Lt=e=>{nt=e,Ze=Date.now()+7e3,p(e,"ojo")};async function ot(){if(Ke||L||g!=="lista")return;Ke=!0;let e=gt(),i=Le;ht.add(e),p(`«${e}\
» no da sonido. Pruebo otro micrófono…`,"ojo");let s=new Set([e]);for(let{id:b,n:P}of ue.slice())if(!(s.has(P)||!W||g!=="lista")&&(s.add(P),Le=b,!!await Ve())){for(let k=0;k<14&&!ve;k++)await new Promise(te=>setTimeout(
te,100));if(ve){Ke=!1,Lt(`«${e}» no da sonido, así que puse «${P}». Habla para probarlo.`);return}ht.add(P)}W&&g==="lista"&&(Le=i,await Ve()),Ke=!1,bt=!0}let it=0,et=-99,ut=0,Tt=0,a=0,n=0,d=()=>{Se.getFloatTimeDomainData(
Re);let e=0,i=0;for(let s of Re){e+=s*s;let b=Math.abs(s);b>i&&(i=b)}return i>.985&&(Tt=Date.now()),10*Math.log10(e/Re.length+1e-10)};setInterval(()=>{if(!O)return;let e=Date.now();if(g!=="lista"&&O.state!=="running"&&e-
it>1200&&(it=e,O.resume().catch(()=>{}),p("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal")),!W){Te.nivelar(!1);return}let i=d();st.getFloatTimeDomainData(Re);for(let b of Re)if(b>1e-5||b<-1e-5){!ve&&C.microfono!==
Le&&(C.microfono=Le,B()),ve=e;break}let s=e-Math.max(ve,Ge);!ve&&s>1500&&!bt&&!Ke&&!L&&g==="lista"&&ot(),et=Math.max(et-1.1,i),i>-52&&(ut=e),i>-38&&(a=e,Fe=!0),Te.nivelar(!J&&e-a<900),!(Z||Qe||Ke||e-n<700)&&(n=e,J?p(e-a<
600&&g!=="lista"?"Estás hablando con el micrófono apagado: no te oyen.":"Micrófono apagado. Tócalo para que te oigan.","ojo"):s>2500&&!(L&&ve)?p(ve?"No entra nada por el micrófono. Si no estás en silencio, mira si to\
caste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):e<Ze&&!Fe?p(nt,"ojo"):e-
ut>3500?p(g==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):e-Tt<1800?p("Muy fuerte: aléjate un p\
oco o baja el volumen del micrófono.","ojo"):et<-34?p("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):g==="volviendo"?p("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):p(g===
"aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let w=u("fuego"),y=w.getContext("2d"),q=new Uint8Array(128),_=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,
x=0,m=0,h=0,v=u("nivel"),D=new Float32Array(72);function A(){let e=w.clientWidth||260,i=Math.min(window.devicePixelRatio||1,2);x=e,w.width=w.height=Math.round(e*i),y.setTransform(i,0,0,i,0,0)}function j(e){if(requestAnimationFrame(
j),document.hidden||e-m<32)return;m=e,(!x||w.clientWidth!==x)&&A();let i=x/2,s=x*.315,b=!!(O&&W),P=g==="aire";b&&rt.getByteFrequencyData(q),y.clearRect(0,0,x,x),y.lineCap="round";for(let k=0;k<72;k++){let te=Math.abs((k+
36)%72-36)/36,se=b?Math.pow(q[2+Math.floor(te*58)]/255,1.5):0,mt=_?.05:.05+.035*Math.sin(e/700+k*.7);D[k]+=(Math.max(se,mt)-D[k])*.38;let Mt=k/72*Math.PI*2+Math.PI/2,It=3+D[k]*x*.15,Vt=Math.cos(Mt),zt=Math.sin(Mt);y.strokeStyle=
J?"rgba(180,160,200,.35)":`hsla(${8+D[k]*42},100%,${46+D[k]*24}%,${b?.95:.4})`,y.lineWidth=x*.0135,y.beginPath(),y.moveTo(i+Vt*s,i+zt*s),y.lineTo(i+Vt*(s+It),i+zt*(s+It)),y.stroke()}if(O){vt.getFloatTimeDomainData(Re);let k=0;
for(let te=0;te<512;te++){let se=Math.abs(Re[te]);se>k&&(k=se)}h=Math.max(k,h*.9),v.style.transform=`scaleX(${Math.min(1,Math.pow(h,.6)).toFixed(3)})`}if(P){let k=.5+.5*Math.sin(e/420);y.strokeStyle=`rgba(255,70,20,${.25+
k*.35})`,y.lineWidth=2,y.beginPath(),y.arc(i,i,s-5,0,7),y.stroke()}}requestAnimationFrame(j);let Z=null,$=null;function ie(){if(Z||g!=="lista")return;if($){$.pause(),$=null,oe();return}if(!W||!window.MediaRecorder)return;
let e=MediaRecorder.isTypeSupported(Ct)?Ct:"",i=new MediaRecorder($e.stream,e?{mimeType:e}:{}),s=[];Z=i;let b=6,P=u("grabarme"),k=()=>{P.textContent=b?"Habla ahora… "+b:"Un momento…",p("Grabando tu prueba. Solo la oy\
es tú.","bien"),b-- >0?setTimeout(k,1e3):i.stop()};i.ondataavailable=te=>{te.data.size&&s.push(te.data)},i.onstop=()=>{Z=null;let te=URL.createObjectURL(new Blob(s,{type:i.mimeType})),se=new Audio(te);$=se,se.onended=se.
onpause=()=>{URL.revokeObjectURL(te),$===se&&($=null),oe()},se.play().catch(()=>{$=null,oe()}),oe()},i.start(),k()}let de=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+l.shortcode+"/",re=(e,i)=>JSON.
stringify({type:"hello",data:{mime:Ct,user:e.u,password:e.p,audio:{channels:2,bitrate:i}}});function t(e,i){let s=String(e&&e.reason||"");return/auth/i.test(s)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de\
 locutor no es la del panel."}:/hello/i.test(s)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(s)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:
navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:i?"La emisora cortó la conexión"+(s?" («"+s+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let o=()=>{
let e=u("usuario").value.trim(),i=u("clave").value;return e&&i?{u:e,p:i}:null};function r(){let e=o();if(!e)return S("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let i=u("comprobar");return i.disabled=
!0,i.textContent="Comprobando…",S(""),new Promise(s=>{let b=!1,P=!1,k=0,te=(mt,Mt,It)=>{P||(P=!0,clearTimeout(k),i.disabled=!1,i.textContent="Comprobar la clave",fe=mt,S(Mt,It),mt&&f(e),oe(),s(mt))},se;try{se=new WebSocket(
de(),"webcast")}catch{te(!1,"No se pudo llegar a la emisora.","mal");return}k=setTimeout(()=>{try{se.close()}catch{}te(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),se.onopen=()=>{b=!0,se.send(re(e,128)),setTimeout(
()=>{se.readyState===1&&(te(!0,"Clave correcta. No salió nada al aire.","bien"),se.close(1e3))},Kt)},se.onclose=mt=>{let Mt=t(mt,b);te(!1,Mt.t,"mal")}})}function f(e){if(C.usuario=e.u,B(),fe=!0,window.PasswordCredential&&
navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function M(){if(g!=="lista")return Pe();if(Oe(""),
!window.MediaRecorder||!MediaRecorder.isTypeSupported(Ct))return Oe(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no\
 puede transmitir. Abre la cabina en Chrome.");if(Ee(),!u("titulo").value.trim())return Oe("Ponle nombre a tu programa.","titulo");if(!o())return Oe("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");
if(!W&&!await Ve())return Oe("Primero hay que abrir el micrófono.");if($&&$.pause(),le&&le.live&&le.live.is_live&&(await pt(),le&&le.live&&le.live.is_live))return Oe("Ahora mismo hay alguien al aire. Si eras tú, espera \
medio minuto y vuelve a tocar.");Fe?N():E()}function E(){let e=0,i=s=>()=>{clearInterval(e),Ue(),s()};Et("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y\
 no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",i(()=>Oe("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",i(N)]]),e=setInterval(()=>{u("hoja").hidden?clearInterval(e):Fe&&i(N)()},150)}let H=0;
function N(){let e=3;g="conectando",Te.cerrar(),ge("mic"),oe(),window.scrollTo(0,0),Et("Sales al aire en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Respira. En cuanto llegue a cero te escuchan.</p>',[["Todavía no",()=>{
clearTimeout(H),g="lista",Ue(),oe()}]]);let i=()=>{let s=u("cuenta");if(s&&(s.textContent=e),e-- >0){H=setTimeout(i,1e3);return}ze=u("mic"),Ue(),T=o(),ae=0,Xe=0,He=0,Ie=0,K=!1,ne()};i()}function ne(){clearTimeout(we),we=
0;let e=Number(C.kbps)||128,i={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};ee=i,oe();try{i.ws=new WebSocket(de(),"webcast")}catch{return Y(i,null)}let s=setTimeout(()=>{if(!i.abierto){try{i.ws.close()}catch{}Y(i,null)}},
12e3);i.ws.onopen=()=>{if(clearTimeout(s),i.abierto=!0,ee!==i){i.ws.close(1e3);return}i.ws.send(re(T,e)),i.rec=new MediaRecorder($e.stream,{mimeType:Ct,audioBitsPerSecond:e*1e3}),i.rec.ondataavailable=b=>{b.data.size&&i.
ws.readyState===1&&i.ws.send(b.data)},i.rec.start(1e3),setTimeout(()=>{ee===i&&i.ws.readyState===1&&he(i)},Kt)},i.ws.onclose=b=>{clearTimeout(s),Y(i,b)}}function he(e){e.seguro=!0;let i=g==="volviendo";if(g="aire",He=0,ae||
(ae=Date.now()),f(T),S(""),yt(),!i){qt(),kt();try{history.pushState({afCabina:1},"")}catch{}}_t(),oe(),setTimeout(pt,4e3)}function Y(e,i){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}
if(ee!==e)return;ee=null;let s=t(i,e.abierto);if(!ae||s.clave){F(!!ae?s.t:""),s.clave&&(fe=!1,S(s.t,"mal")),Oe(s.t,s.clave?"clave":"");return}if(g="volviendo",K=!1,He||(He=Date.now(),Xe=0),Date.now()-He>ia){F("Se perdió \
la conexión y no se pudo volver.");return}we=setTimeout(ne,Yt[Math.min(Xe++,Yt.length-1)]),oe()}window.addEventListener("online",()=>{g==="volviendo"&&!ee&&(clearTimeout(we),ne())});function Pe(){if(g==="conectando"){F(
"");return}Et("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ue],["Sí, terminar",()=>{Ue(),Ne(I,0,.25),setTimeout(()=>{F("fin"),Ne(I,1)},900)},"fuerte"]])}function F(e){
clearTimeout(we),clearTimeout(H),we=0;let i=ae?(Date.now()-ae)/1e3:0,s=ee;if(ee=null,T=null,s){if(s.fin=!0,s.rec&&s.rec.state!=="inactive")try{s.rec.stop()}catch{}try{s.ws.close(1e3)}catch{}}g="lista",ae=0,J=!1,O&&Ne(Q,1),
i&&Te.callar(),qe&&(qe.release().catch(()=>{}),qe=null);let b=Dt();try{history.state&&history.state.afCabina&&history.back()}catch{}oe(),pt(),i&&b.then(P=>{be=P,Et(e==="fin"?"Programa terminado":"Se cortó el programa",`\
<p>${e==="fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${ea(i)}</dd>${Ie?`<dt>Máximo de oyentes</dt><dd>${Ie}</dd>`:""}${P?`<dt>Tu copia</dt><dd>${sa(P.peso)}\
</dd>`:""}</dl>`,(P?[["Descargar la copia",()=>{let k=document.createElement("a");k.href=P.url,k.download=P.nombre,document.body.appendChild(k),k.click(),k.remove()},"queda"]]:[]).concat([["Listo",Ue,"fuerte"]]))})}let X=null,
z="",pe=0,dt=e=>{z=e.title+"|"+e.artist,pe=0,ee&&ee.ws&&ee.ws.readyState===1&&ee.ws.send(JSON.stringify({type:"metadata",data:e}))};function yt(){let e=u("titulo").value.trim(),i=u("habla").value.trim();C.titulo=e,C.habla=
i,B(),X={title:e||"En vivo",artist:i||l.station},dt(X)}function ft(){if(g!=="aire"||!X)return;let e=C.anuncia!==!1&&J&&Te.cancion(),i=e?{title:e.t,artist:e.f?l.station:e.a||l.station}:X;i.title+"|"+i.artist===z?pe=0:pe?Date.
now()-pe>1400&&dt(i):pe=Date.now()}function kt(){let e=u("titulo").value.trim(),i=u("habla").value.trim();e&&(C.recientes=[{t:e,h:i}].concat((C.recientes||[]).filter(s=>s.t!==e)).slice(0,5),B(),At())}function At(){let e=u(
"recientes"),i=(C.recientes||[]).filter(s=>s.t!==u("titulo").value.trim());e.textContent="",e.hidden=!i.length||g!=="lista",i.forEach(s=>{let b=document.createElement("button");b.type="button",b.textContent=s.t,b.onclick=
()=>{u("titulo").value=s.t,u("habla").value=s.h||"",C.titulo=s.t,C.habla=s.h||"",B(),At()},e.appendChild(b)})}let tt=null;function qt(){if(C.copia)try{let e=new MediaRecorder($e.stream,{mimeType:Ct,audioBitsPerSecond:128e3}),
i=[];e.ondataavailable=s=>{s.data.size&&i.push(s.data)},e.start(5e3),tt={r:e,partes:i,t:u("titulo").value.trim(),d:new Date}}catch{tt=null}}function Dt(){let e=tt;return tt=null,e?(be&&(URL.revokeObjectURL(be.url),be=null),
new Promise(i=>{let s=()=>{let b=new Blob(e.partes,{type:"audio/webm"}),P=e.d,k=te=>String(te).padStart(2,"0");i(b.size?{url:URL.createObjectURL(b),peso:b.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+
" "+P.getFullYear()+"-"+k(P.getMonth()+1)+"-"+k(P.getDate())+" "+k(P.getHours())+"."+k(P.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")s();else{e.r.onstop=s;try{e.r.stop()}catch{s()}}})):Promise.resolve(null)}let xt=0,
jt=0;function pt(){return clearTimeout(xt),fetch("/api/nowplaying/"+l.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{le=e,jt=Date.now();let i=e.listeners&&e.listeners.current||0,s=!!(e.live&&
e.live.is_live);g==="aire"&&(Ie=Math.max(Ie,i),s&&(K=!0)),u("oyentes").innerHTML=Ae.gente+" "+i+(i===1?" oyente":" oyentes"),u("oyentes").hidden=!1,wt()}).catch(()=>{le=null,wt()}).then(()=>{xt=setTimeout(pt,g==="aire"&&
!K?4e3:12e3)})}function wt(){let e=le&&le.now_playing&&le.now_playing.song,i=u("suena");if(g==="aire")i.textContent=K?"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(g===
"volviendo")i.textContent="Se cortó la conexión. Volviendo a entrar sola…";else if(g==="conectando")i.textContent="Entrando a la emisora…";else if(!le)i.textContent=navigator.onLine===!1?"Este equipo está sin inter\
net.":"No se pudo consultar la emisora. Reintentando…";else if(le.live&&le.live.is_live)i.textContent="Ahora mismo hay alguien al aire: "+(Me(e&&e.title)||"programa en vivo");else{let s=Math.round((le.now_playing&&le.now_playing.
remaining||0)-(Date.now()-jt)/1e3);Be(i,"En la radio suena "+(Me(e&&e.title)||"la programación")+(s>0?" · le quedan "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):""))}}async function _t(){try{navigator.wakeLock&&
g!=="lista"&&!qe&&(qe=await navigator.wakeLock.request("screen"),qe.addEventListener("release",()=>{qe=null}))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||(_t(),O&&O.state!=="running"&&O.resume().
catch(()=>{}),g==="lista"&&pt())}),window.addEventListener("beforeunload",e=>{(g==="aire"||g==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(!Te.atras()&&(g==="aire"||g===
"volviendo")){try{history.pushState({afCabina:1},"")}catch{}Pe()}});let Te=Jt({$:u,I:Ae,CFG:l,O:C,recordar:B,motor:Ee,limpiarTitulo:Me,movil:L,tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!u("hoja").
hidden),alAire:()=>g!=="lista"}),Be=(e,i)=>{e.textContent!==i&&(e.textContent=i)};function p(e,i){let s=u("dice");Be(s,e),s.dataset.tono=i||""}function S(e,i){let s=u("entrada-dice");s.hidden=!e,Be(s,e),s.dataset.tono=i||
""}let U={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"};function ge(e){ye.dataset.vista!==e&&(ye.dataset.vista=e,ye.querySelectorAll("[data-ver]").forEach(i=>{i.dataset.ver===e?i.setAttribute(
"aria-current","page"):i.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),e==="separadores"&&Te.precargar()}function Oe(e,i){let s=u("falta");if(s.hidden=!e,Be(s,e),i){ge(U[i]);let b=u(i);b.
scrollIntoView({block:"center",behavior:_?"auto":"smooth"}),setTimeout(()=>b.focus({preventScroll:!0}),_?0:350)}}let ze=null;function Et(e,i,s){u("hoja").hidden&&(ze=document.activeElement),u("hoja-t").textContent=e,u("h\
oja-c").innerHTML=i;let b=u("hoja-b");b.textContent="",(s||[["Entendido",Ue,"fuerte"]]).forEach(([P,k,te])=>{let se=document.createElement("button");se.type="button",se.textContent=P,se.className=te==="fuerte"?"cb-fuerte":
"cb-suave",se.onclick=k,b.appendChild(se)}),u("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),b.lastChild.focus({preventScroll:!0})}function Ue(){u("hoja").hidden=!0,document.documentElement.classList.
toggle("cb-tapado",Te.abierta()),ze&&ze.focus&&ze.focus({preventScroll:!0})}function oe(){let e=g==="aire",i=e||g==="volviendo";ye.dataset.fase=g,ye.dataset.mic=W?J?"mudo":"abierto":"cerrado",document.documentElement.classList.
toggle("cb-vivo",i),Be(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[g]),u("reloj").hidden=!i;let s=u("mic");s.querySelector(".cb-i").innerHTML=W&&J?Ae.micno:Ae.mic;let b=Qe?
"Abriendo…":W?i?J?"Encender":"Silenciar":J?"Encender":"Apagar":"Probar micrófono";Be(s.querySelector("b"),b),u("prueba").hidden=!W||g!=="lista",u("listos").hidden=g!=="lista",Be(u("m-donde"),i?"Sale al aire":"Fuera de\
l aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",i),Z||(u("grabarme").textContent=$?"Parar la prueba":"Grabar 6 segundos y oírme");let P=u("aire");P.classList.toggle("cb-fin",g!=="lista"),Be(P.querySelector(
"b"),g==="lista"?"Salir al aire":g==="conectando"?"Cancelar":"Terminar"),Be(P.querySelector("small"),g==="lista"?"Te escucharán en toda la radio":g==="conectando"?"Todavía no te oyen":"La radio sigue con su programació\
n"),u("cambiar").hidden=!e,u("p-entrada").hidden=i,u("entrada-bien").hidden=!fe,["kbps","copia"].forEach(k=>{u(k).disabled=i}),ye.querySelectorAll("[data-modo]").forEach(k=>k.setAttribute("aria-pressed",String(k.dataset.
modo===C.modo))),At(),wt(),document.title=i?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}setInterval(()=>{let e=new Date;Be(u("hora"),(e.getHours()%12||12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<
12?" a. m.":" p. m.")),ft(),g==="lista"&&(wt(),Pt()),ae&&Be(u("reloj"),ea((Date.now()-ae)/1e3));let i=u("senal"),s=ee&&ee.ws?ee.ws.bufferedAmount:0;if(i.hidden=g!=="aire",g==="aire"){let b=s>C.kbps*125*4;Be(i,b?"Internet\
 lento: puede cortarse":"Conexión buena"),i.dataset.tono=b?"mal":"bien"}},500);function Pt(){let e=!!u("clave").value;try{e=e||u("clave").matches(":-webkit-autofill")}catch{}let i={mic:!!W&&Fe,titulo:!!u("titulo").value.
trim(),clave:fe||e&&!!u("usuario").value.trim()};ye.querySelectorAll("[data-ir]").forEach(s=>{let b=String(i[s.dataset.ir]);s.dataset.si!==b&&(s.dataset.si=b,s.setAttribute("aria-label",s.textContent+(i[s.dataset.ir]?": \
listo":": falta")))})}let Ht=()=>{J=!J,Ne(Q,J?0:1),n=0,oe()};u("mic").onclick=async()=>{if(!W){await Ve()&&p("Habla para probar: el fuego se mueve con tu voz.","bien");return}if(g==="lista"){We(),J=!1,Ne(Q,1),Ne(Ce,0),u(
"oirme").setAttribute("aria-pressed","false"),p("Toca el micrófono para probarlo. Esto todavía no sale al aire."),oe();return}Ht()},u("aire").onclick=M,u("grabarme").onclick=ie,u("oirme").onclick=e=>{let i=e.currentTarget.
getAttribute("aria-pressed")!=="true";e.currentTarget.setAttribute("aria-pressed",String(i)),Ne(Ce,i?1:0)},u("entrada").addEventListener("submit",e=>{e.preventDefault(),r()}),u("ver").onclick=e=>{let i=u("clave"),s=i.type===
"password";i.type=s?"text":"password",e.currentTarget.setAttribute("aria-pressed",String(s)),e.currentTarget.setAttribute("aria-label",s?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>u(e).addEventListener(
"input",()=>{fe=!1,u("entrada-bien").hidden=!0,S(e==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Oe("")})),u("titulo").addEventListener("input",()=>{C.titulo=
u("titulo").value,B(),Oe(""),At()}),u("habla").addEventListener("input",()=>{C.habla=u("habla").value,B()}),u("cambiar").onclick=()=>{yt(),kt();let e=u("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="C\
ambiar lo que ven los oyentes"},1800)},u("cual").onchange=e=>{Le=e.target.value,Ze=0,bt=ht.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),W&&Ve()},ye.querySelectorAll(
"[data-modo]").forEach(e=>{e.onclick=()=>{C.modo=e.dataset.modo,B(),De(),oe(),W&&Ve()}}),u("vol").oninput=e=>{C.vol=Number(e.target.value),B(),O&&Ne(me,C.vol/100)},u("kbps").onchange=e=>{C.kbps=Number(e.target.value),B()},
u("copia").onchange=e=>{C.copia=e.target.checked,B()},u("anuncia").onchange=e=>{C.anuncia=e.target.checked,B()},ye.querySelectorAll("[data-ver]").forEach(e=>{e.onclick=()=>ge(e.dataset.ver)}),ye.querySelectorAll("[data-i\
r]").forEach(e=>{e.onclick=()=>{e.dataset.ir==="mic"?(ge("mic"),W||u("mic").click()):Oe("",e.dataset.ir)}}),ye.addEventListener("click",e=>{let i=e.target.closest("[data-hoja]");if(i){let[s,b]=ca(l)[i.dataset.hoja];Et(s,
b)}else e.target.id==="cb-hoja"&&g!=="conectando"&&Ue()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!u("hoja").hidden&&g!=="conectando"){Ue();return}let i=/^(input|select|textarea)$/i.test(document.activeElement.
tagName)&&document.activeElement.type!=="range";!e.ctrlKey&&!e.metaKey&&!e.altKey&&u("hoja").hidden&&(Te.abierta()||!i)&&Te.tecla(e)||Te.abierta()||(e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/^(input|select|textarea)$/i.
test(document.activeElement.tagName)&&W&&g!=="lista"&&Ht()}),V(),u("titulo").value=C.titulo||"",u("habla").value=C.habla||"",u("vol").value=C.vol,u("kbps").value=String(C.kbps),u("copia").checked=C.copia!==!1,u("anuncia").
checked=C.anuncia!==!1,C.usuario&&(u("usuario").value=C.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==l.officialHost&&/sslip\.io$/.
test(location.hostname)&&p("Estás en la dirección antigua. Mejor abre la cabina en "+l.officialHost+".","ojo"),oe(),pt(),window.__afCabina={fase:()=>g,mudo:()=>J,confirmada:()=>K,nivel:()=>et,sale:()=>h,mesa:()=>Te._(),
opciones:()=>Object.assign({},C)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="26";var l={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(l.gamesUrl="http://localhost:5073/juegos?incrustado=radio",l.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",l.officialHost="localhost",l.webOrigin=(function(){var a="";try{var n=location.ancestorOrigins;n&&n.length&&(a=n[0])}catch{}if(!a)try{a=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(a)?a:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(a){a.preventDefault(),window.__afInstallPrompt=
a;var n=document.getElementById("af-cta-install");n&&n.classList.add("ready")});var c=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,G=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),Me=/[?&]afforce=1/.test(location.search),L=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);L&&document.documentElement.classList.add("af-account");var xe="V\
olvemos en un momento";L||(function(){var a=window.vueComponent;function n(d){return typeof d!="function"?d:function(w,y){try{y.locale="es_ES",y.localeShort="es",y.localeWithDashes="es-US";var q=y.componentProps&&y.componentProps.
player;q&&!q.offlineText&&(q.offlineText=xe)}catch{}return d.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return a},set:function(d){a=n(d)}}),a&&(window.vueComponent=
a)}catch{}})();var je=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),at=je&&/[?&]original=1/.test(location.search),ye=je&&!at,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").
replace(/\/$/,""),C=!L&&/^(embed|history|embed-requests)$/.test(u),B=!L&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(C?document.documentElement.classList.add("af-widget"):B?document.documentElement.classList.add("af-segunda"):
!L&&!je&&document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+l.shortcode+"#programacion");return}if(ye){document.documentElement.classList.add("af-cabina");var g=function(){var a=document.
getElementById("webdj");return a&&(a.id="webdj-original",a.hidden=!0),!!a};if(!g()){var J=new MutationObserver(function(){g()&&J.disconnect()});J.observe(document.documentElement,{childList:!0,subtree:!0})}}var ae=(function(){
try{return window.self!==window.top}catch{return!0}})();ae&&document.documentElement.classList.add("af-embedded");var Xe=!ae&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.
standalone===!0);Xe&&document.documentElement.classList.add("af-standalone");var He=!1;if(ae){window.addEventListener("message",function(a){if(!(a.source!==window.parent||a.origin!==l.webOrigin)){var n=a.data;n&&n.af==="\
web"&&n.tipo==="hola"&&(He=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},l.webOrigin)}catch{}}function we(a){if(!He)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:a},l.webOrigin),
!0}catch{return!1}}function Ie(a){try{window.open(a,"_blank","noopener")}catch{}}(function(){var a=document.querySelector('meta[name="theme-color"]');a||(a=document.createElement("meta"),a.name="theme-color",document.head.
appendChild(a)),a.content=l.themeColor,L||(document.title=je?"Cabina · Avivando el Fuego Radio":l.title),document.documentElement.lang="es"})();var K=(function(){var a,n,d,w,y=0,q=!1,_=0,x=0,m,h,v,D,A,j=[],Z=0,$=.75,ie=.75,
de=12,re=new Float32Array(de*3),t=1e3/30,o=!1,r="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",f=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","unif\
orm float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+de+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract\
(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*\
noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+de+";i++)\
{vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9))\
;"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up\
*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,he\
at));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1\
.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0\
);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function M(F,X){var z=n.createShader(F);return n.shaderSource(z,X),n.compileShader(z),n.getShaderParameter(z,n.COMPILE_STATUS)?z:(console.warn("[af13]",n.getShaderInfoLog(z)),null)}function E(){var F=M(n.VERTEX_SHADER,
r),X=M(n.FRAGMENT_SHADER,f);if(!F||!X||(d=n.createProgram(),n.attachShader(d,F),n.attachShader(d,X),n.linkProgram(d),!n.getProgramParameter(d,n.LINK_STATUS)))return!1;n.useProgram(d);var z=n.createBuffer();n.bindBuffer(n.
ARRAY_BUFFER,z),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);var pe=n.getAttribLocation(d,"p");return n.enableVertexAttribArray(pe),n.vertexAttribPointer(pe,2,n.FLOAT,!1,0,0),m=n.getUniformLocation(
d,"uTime"),h=n.getUniformLocation(d,"uTrail"),v=n.getUniformLocation(d,"uAspect"),D=n.getUniformLocation(d,"uBoost"),w=n.createTexture(),n.bindTexture(n.TEXTURE_2D,w),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,
$t()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,
n.TEXTURE_MAG_FILTER,n.LINEAR),n.uniform1i(n.getUniformLocation(d,"uMask"),0),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),!0}function H(F){if(A=F,a=document.createElement("canvas"),a.id="af-firetext-\
canvas",n=a.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!n||!E())return n=null,!1;F.appendChild(a),N(),window.addEventListener("resize",N,{passive:!0}),a.addEventListener("webglcontextlost",function(z){
z.preventDefault(),o=!0,Y(),A.classList.remove("af-arde")}),a.addEventListener("webglcontextrestored",function(){o=!1,E()&&(N(),c?Pe():document.hidden||he())});function X(z,pe){var dt=A.getBoundingClientRect(),yt=(z-dt.left)/
dt.width,ft=1-(pe-dt.top)/dt.height;yt<-.1||yt>1.1||ft<-.1||ft>1.1||(j.unshift({x:yt,y:ft,s:1}),j.length>de&&(j.length=de),Z=performance.now())}return window.addEventListener("pointermove",function(z){X(z.clientX,z.clientY)},
{passive:!0}),window.addEventListener("touchmove",function(z){var pe=z.touches[0];pe&&X(pe.clientX,pe.clientY)},{passive:!0}),!0}function N(){if(a){var F=Math.min(window.devicePixelRatio||1,G?3:2),X=a.clientWidth||700,z=a.
clientHeight||350;a.width=Math.round(X*F),a.height=Math.round(z*F),n.viewport(0,0,a.width,a.height),v&&(n.useProgram(d),n.uniform1f(v,X/z))}}function ne(F){if(q&&(Me?y=setTimeout(function(){ne(performance.now())},50):y=requestAnimationFrame(
ne),!(!Me&&F-x<t))){x=F,_||(_=F);var X=(F-_)/1e3;$+=(ie-$)*.06,F-Z>2200&&(j.unshift({x:.5+.38*Math.sin(X*.5),y:.62+.18*Math.sin(X*.33+1.7),s:.6}),j.length>de&&(j.length=de));for(var z=0;z<de;z++){var pe=j[z];pe?(pe.s*=.945,
re[z*3]=pe.x,re[z*3+1]=pe.y,re[z*3+2]=pe.s):re[z*3+2]=0}n.uniform1f(m,X),n.uniform1f(D,$),n.uniform3fv(h,re),n.drawArrays(n.TRIANGLE_STRIP,0,4),A.classList.add("af-arde")}}function he(){q||!n||o||(q=!0,x=0,Me?y=setTimeout(
function(){ne(performance.now())},30):y=requestAnimationFrame(ne))}function Y(){Me||(q=!1,y&&(cancelAnimationFrame(y),clearTimeout(y)),y=0)}function Pe(){!n||o||(n.uniform1f(m,6),n.uniform1f(D,.9),re[0]=.5,re[1]=.6,re[2]=
.9,n.uniform3fv(h,re),n.drawArrays(n.TRIANGLE_STRIP,0,4),A.classList.add("af-arde"))}return{mount:function(F){F.setAttribute("role","img"),F.setAttribute("aria-label","Avivando el Fuego"),F.innerHTML=Rt("grande");var X=!1;
try{X=H(F)}catch{}X&&(c?Pe():he())},play:function(){c||he()},pause:Y,setIntensity:function(F){ie=.55+Math.max(0,Math.min(1,F))*.75}}})(),ee=(function(){var a=28,n=[],d,w=0,y=!1,q=0;function _(m){d=document.createElement(
"div"),d.id="af-viz";for(var h=0;h<a;h++){var v=document.createElement("span");v.className="af-viz-bar",d.appendChild(v),n.push(v)}m.appendChild(d)}function x(){if(y){var m=0;q+=.06;for(var h=0;h<a;h++){var v=.45+.4*Math.
sin(q+h*.5)*Math.sin(q*.7+h);v=.15+Math.abs(v)*.85,n[h].style.transform="scaleY("+v.toFixed(3)+")",m+=v}K.setIntensity(m/a||0),Me?w=setTimeout(x,90):w=requestAnimationFrame(x)}}return{mount:function(m){_(m)},play:function(){
y||(y=!0,x())},pause:function(){Me||(y=!1,w&&(cancelAnimationFrame(w),clearTimeout(w)),w=0)}}})();function T(a){var n=document.createElement("div");return n.innerHTML=a.trim(),n.firstChild}var fe='<svg viewBox="0 0 24 24\
" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',le='<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy=\
"19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',qe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1\
2 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',be='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" \
y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',O='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2\
" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',I='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></s\
pan><div id="af-firetext"></div><p id="af-tagline">'+l.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+be+'\
<span>Juegos</span></button><a id="af-cta-ministry" href="'+l.ministryUrl+'" target="_blank" rel="noopener">'+fe+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+le+'<span>Compartir</span></button><b\
utton id="af-cta-install" type="button">'+qe+"<span>Instalar app</span></button></div></header>",R='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span c\
lass="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+l.station+'</b></div><div><span>Señal</\
span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',$e='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la \
radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="\
android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadr\
o con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</stron\
g>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane=\
"desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',
me='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la \
radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" dat\
a-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Je='<div id="af-toast" role\
="status" aria-live="polite"></div>',ce='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar\
 o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+l.ministryUrl+'" target="_blank" rel="noopener">'+fe+'<span>Ministerio</span></a><bu\
tton id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',Q=(function(){var a=[1e3,2e3,4e3,8e3,15e3,3e4],n=12e3,d=15e3,w=2e4,y="/listen/"+l.shortcode+
"/",q="/hls/"+l.shortcode+"/",_={normal:[["mp3",y+"radio.mp3"],["hls",q+"aac_hifi.m3u8"],["aac",y+"ligero.aac"]],ligero:[["aac",y+"ligero.aac"],["hls",q+"aac_lofi.m3u8"],["mp3",y+"radio.mp3"]]},x=/Mobi|Android|iPhone|iPad/i.
test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,m={},h=0;(function(){try{var p=JSON.parse(localStorage.getItem("af:senal")||"null");p&&p.ua===navigator.userAgent&&p.no.forEach(function(S){m[S]=2})}catch{}/\bEdg\/159\./.
test(navigator.userAgent)&&(m.mp3=2)})();var v=null,D=!1,A="idle",j=0,Z=0,$=0,ie=0,de=0,re=0,t=0,o=-1,r=0,f=E(),M=[];function E(){try{var p=localStorage.getItem("af:calidad");if(p==="normal"||p==="ligero")return p}catch{}
var S=navigator.connection;return S&&(S.saveData||/(^|-)(2g|3g)$/.test(String(S.effectiveType||"")))?"ligero":"normal"}function H(){for(var p=[],S=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.
origin:null].concat(l.servers),U=0;U<S.length;U++)S[U]&&p.indexOf(S[U])<0&&p.push(S[U]);return p}function N(){for(var p=_[f],S=0;S<p.length;S++)if(!m[p[S][0]])return p[S];return m={},p[0]}function ne(p){if(D){m[N()[0]]=p;
for(var S=0,U=_[f];S<U.length;S++)if(!m[U[S][0]]){z();return}tt()}}function he(){var p=H(),S=N(),U=p[Z%p.length]+S[1];return S[0]==="hls"?U:U+"?af="+Date.now()}function Y(p){A!==p&&(A=p,Pe())}function Pe(){for(var p=0;p<
M.length;p++)try{M[p](A)}catch{}}function F(){return a[Math.min(Math.max(j,1)-1,a.length-1)]}function X(){return v||(v=new Audio,v.preload="none",v.setAttribute("playsinline",""),v.addEventListener("playing",pe),v.addEventListener(
"timeupdate",yt),v.addEventListener("waiting",kt),v.addEventListener("stalled",kt),v.addEventListener("progress",function(){!h&&v.readyState===0&&(h=setTimeout(function(){v.readyState===0&&ne(2)},x))}),v.addEventListener(
"error",function(){v.getAttribute("src")&&(D&&N()[0]==="hls"?ne(1):tt())}),v.addEventListener("ended",function(){tt()}),v.addEventListener("pause",qt),wt(),v)}function z(){if(clearTimeout($),clearTimeout(ie),clearTimeout(
h),$=h=0,!!D){if(X(),navigator.onLine===!1){Y("offline");return}Y(j?"reconnecting":"connecting"),r=Date.now()+1500;try{v.pause()}catch{}v.src=he(),t=Date.now(),o=-1;var p=null;try{p=v.play()}catch{}p&&p.catch&&p.catch(function(S){
if(D){var U=S&&S.name;if(U!=="AbortError"){if(U==="NotAllowedError"){Y("tap");return}tt()}}}),ie=setTimeout(tt,d),At()}}function pe(){clearTimeout(ie),t=Date.now(),Y("playing"),dt(),clearTimeout(de),j&&(de=setTimeout(function(){
j=0,Pe()},w))}function dt(){var p=[];for(var S in m)m[S]===2&&p.push(S);try{p.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:p}))}catch{}}function yt(){var p=v.currentTime;p!==o&&(o=p,t=
Date.now(),D&&(A==="buffering"||A==="reconnecting"||A==="connecting")&&!v.paused&&Y("playing"))}var ft=0;function kt(){ft||!D||A!=="playing"||v.readyState>2||(ft=setTimeout(function(){ft=0,D&&A==="playing"&&v.readyState<
3&&Y("buffering")},450))}function At(){clearInterval(re),re=setInterval(function(){if(!D){clearInterval(re),re=0;return}(A==="playing"||A==="buffering")&&Date.now()-t>n&&tt()},2e3)}function tt(){if(D&&!(A==="reconnecting"&&
$)){clearTimeout(ie),clearTimeout(de),clearTimeout(h);for(var p in m)m[p]===1&&delete m[p];if(j++,Z++,navigator.onLine===!1){Y("offline");return}Y("reconnecting"),$=setTimeout(z,F())}}function qt(){!D||Date.now()<r||A===
"reconnecting"&&$||(clearTimeout(ie),j++,Y("reconnecting"),$=setTimeout(z,j<=1?1500:F()))}function Dt(){D=!0,j=0,Z=0,X(),z(),Ce.manejar(),Ce.actualizar()}function xt(){if(D=!1,clearTimeout($),clearTimeout(ie),clearTimeout(
de),clearTimeout(h),clearInterval(re),$=ie=de=re=0,v){r=Date.now()+1500;try{v.pause()}catch{}v.removeAttribute("src");try{v.load()}catch{}}Y(v?"paused":"idle")}function jt(){D&&A!=="tap"?xt():Dt()}function pt(p){if(!(p!==
"normal"&&p!=="ligero")){try{localStorage.setItem("af:calidad",p)}catch{}p!==f&&(f=p,Z=0,D&&(j=0,z()),Pe())}}function wt(){if(v){var p=document.querySelector('.radio-control-volume-slider input[type="range"]');if(p){var S=Number(
p.value)/(Number(p.max)||100);isFinite(S)&&(v.volume=Math.max(0,Math.min(1,S)))}var U=document.querySelector(".radio-control-volume button");if(U){var ge=String(U.getAttribute("aria-label")||U.getAttribute("title")||"").
toLowerCase();v.muted=!!ge&&!/^(silenciar|mute)/.test(ge)}}}function _t(p){var S=p.closest&&p.closest(".dropdown");if(S){var U=S.querySelector(".dropdown-toggle"),ge=S.querySelector(".dropdown-menu");U&&(U.classList.remove(
"show"),U.setAttribute("aria-expanded","false")),ge&&ge.classList.remove("show")}}var Ot={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regre\
se la señal",tap:"Toca ▶ para seguir escuchando"};function Te(){var p=document.documentElement,S=D&&A!=="tap";p.classList.toggle("af-sonando",S),p.classList.toggle("af-ocupado",S&&A!=="playing");var U=document.querySelector(
".radio-control-play-button");if(U){var ge=S?"Pausar la radio":"Escuchar la radio",Oe=S?A==="playing"?"Detener":A==="offline"?"Sin internet":A==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";U.getAttribute("da\
ta-af")!==Oe&&U.setAttribute("data-af",Oe),U.getAttribute("aria-label")!==ge&&(U.setAttribute("aria-label",ge),U.setAttribute("title",ge))}var ze=document.getElementById("af-estado"),Et=document.querySelector(".radio-con\
trols");if(!ze&&Et&&(ze=T('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Et.insertAdjacentElement("afterend",ze)),ze){var Ue=D?A==="reconnecting"?j>2?"Se cortó la señal · reconectando sola (intento "+
j+")…":"Se cortó la señal · volviendo a conectar…":Ot[A]||"":"";ze.textContent!==Ue&&(ze.textContent=Ue),ze.hidden=!Ue}var oe=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(oe&&oe.firstChild&&
oe.firstChild.nodeType===3){var Pt=f==="ligero"?"Ahorra datos":"Calidad normal";oe.firstChild.nodeValue!==Pt&&(oe.firstChild.nodeValue=Pt)}}function Be(){document.addEventListener("click",function(S){var U=S.target;if(!(!U||
!U.closest)){if(U.closest(".radio-control-play-button")){S.preventDefault(),S.stopImmediatePropagation(),jt();return}var ge=U.closest(".radio-control-select-stream .dropdown-item");if(ge){S.preventDefault(),S.stopImmediatePropagation(),
pt(/ahorra|ligero|64\s?kbps|\.aac/i.test(ge.textContent||"")?"ligero":"normal"),_t(ge),Te();return}U.closest(".radio-control-volume button")&&setTimeout(wt,0)}},!0),document.addEventListener("input",function(S){S.target&&
S.target.closest&&S.target.closest(".radio-control-volume-slider")&&wt()},!0),window.addEventListener("online",function(){D&&A!=="playing"&&(j=Math.max(j,1),z())}),window.addEventListener("offline",function(){D&&A!=="pla\
ying"&&(clearTimeout($),$=0,Y("offline"))});function p(){document.hidden||!D||(A==="reconnecting"||A==="offline"||v&&v.paused&&A!=="tap"||(A==="playing"||A==="buffering")&&Date.now()-t>n)&&(j=Math.max(j,1),z())}document.
addEventListener("visibilitychange",p),window.addEventListener("pageshow",p),window.addEventListener("focus",p),M.push(function(){Te(),Ce.actualizar()})}return{instalar:Be,play:Dt,pause:xt,toggle:jt,pintar:Te,ponerCalidad:pt,
estado:function(){return A},sonando:function(){return D&&A!=="tap"},calidad:function(){return f},_audio:function(){return v},_intento:function(){return j},_forma:function(){return N()[0]}}})();function Se(a){return String(
a||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi," ").replace(/\s{2,}/g,
" ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ce=(function(){var a="mediaSession"in navigator?navigator.mediaSession:null,n="",d=null,w=0;function y(){if(!a)return;function m(h,v){try{a.setActionHandler(
h,v)}catch{}}m("play",function(){Q.play()}),m("pause",function(){Q.pause()}),m("stop",function(){Q.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(h){m(h,null)})}function q(){
var m=Fe();return d&&(!m.title||d.at>Date.now()-3e4)&&(m={title:d.title||m.title,artist:d.artist||m.artist,art:d.art||m.art}),m}function _(){if(a){var m=q(),h=Se(m.title)||l.station,v=Se(m.artist)||(m.title?l.station:l.tagline),
D=m.art||l.logo,A=h+"|"+v+"|"+D,j=a.metadata,Z=!!j&&j.title===h&&j.artist===v&&!!j.artwork&&j.artwork.length===6;if((A!==n||!Z)&&typeof window.MediaMetadata=="function")try{a.metadata=new window.MediaMetadata({title:h,artist:v,
album:l.station,artwork:[96,128,192,256,384,512].map(function($){return{src:D,sizes:$+"x"+$}})}),n=A}catch{}try{a.playbackState=Q.sonando()?"playing":Q.estado()==="idle"?"none":"paused"}catch{}clearTimeout(w),Q.sonando()&&
(w=setTimeout(x,2e4))}}function x(){!window.fetch||!Q.sonando()||fetch("/api/nowplaying/"+l.shortcode,{cache:"no-store"}).then(function(m){return m.json()}).then(function(m){var h=m&&m.now_playing&&m.now_playing.song;h&&
(d={title:h.title||h.text||"",artist:h.artist||"",art:h.art||"",at:Date.now()})}).catch(function(){}).then(_)}return{manejar:y,actualizar:_,consultar:x}})();!L&&!je&&Q.instalar(),window.__afRadio=Q;function vt(){var a=navigator.
userAgent;return/iPhone|iPad|iPod/i.test(a)?"ios":/Android/i.test(a)?"android":"desktop"}var rt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',W=(function(){var a=0;function n(m){var h=String(m.title||m.name||"").trim();return m.type==="streame\
r"?/@/.test(h)||!h?"Programa en vivo":h:/pr[eé]dica/i.test(h)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(h)?"Adoración y ministración":/alabanza|coros/i.test(h)?"Alabanza y coros":h}function d(m){return new Date(
m).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function w(m){var h=new Date(m),v=new Date,D=new Date(Date.now()+864e5);return h.toDateString()===v.toDateString()?
"Hoy":h.toDateString()===D.toDateString()?"Mañana":h.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(A){return A.toUpperCase()})}function y(m){var h=[];return m.slice().sort(function(v,D){return v.start_timestamp-
D.start_timestamp}).forEach(function(v){var D=v.start_timestamp*1e3,A=Math.ceil(v.end_timestamp/300)*3e5,j=n(v),Z=h[h.length-1];if(Z&&Z.n===j&&D<=Z.f+6e4){Z.f=Math.max(Z.f,A);return}h.push({n:j,a:D,f:A,vivo:v.type==="str\
eamer"})}),h}function q(m){var h=document.getElementById("af-prog-lista"),v=Date.now(),D="";h&&(h.textContent="",y(m).filter(function(A){return A.f>v}).forEach(function(A){var j=A.a<=v+6e4,Z=j?"Ahora":w(A.a);if(Z!==D){var $=document.
createElement("li");$.className="af-dia",$.textContent=Z,h.appendChild($),D=Z}var ie=document.createElement("li"),de=document.createElement("b"),re=document.createElement("span");if(ie.className="af-bloque"+(j?" on":"")+
(A.vivo?" vivo":""),de.textContent=A.n,re.textContent=(j?"Hasta las ":d(A.a)+" a ")+d(A.f),ie.appendChild(de),ie.appendChild(re),j){var t=document.createElement("i");t.style.width=Math.min(100,Math.max(3,(v-A.a)/(A.f-A.a)*
100))+"%",ie.appendChild(t)}h.appendChild(ie)}),h.children.length||_("Música cristiana las 24 horas."))}function _(m){var h=document.getElementById("af-prog-lista");if(h){h.textContent="";var v=document.createElement("l\
i");v.className="af-dia",v.textContent=m,h.appendChild(v)}}function x(){Ge("af-prog"),!(Date.now()-a<6e4)&&(a||_("Buscando la programación…"),fetch("/api/station/"+l.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(
function(m){return m.ok?m.json():Promise.reject()}).then(function(m){a=Date.now(),q(m)}).catch(function(){a=0,_("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:x}})(),Ye='<div id="af-pr\
og" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af\
-prog-lista"></ol></div></div>';function Qe(){if(!(L||at||document.getElementById("af-hero"))){var a=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(C){Le(),setInterval(function(){
Q.pintar(),Ce.actualizar()},1500);return}if(ye){ta({CFG:l,letras:Rt("chico"),donde:a,limpiarTitulo:Se,movil:G});return}a.insertAdjacentElement("afterbegin",T(I)),document.body.appendChild(T(Ye)),B&&document.getElementById(
"af-hero").appendChild(T('<a id="af-volver" href="/public/'+l.shortcode+'">Volver a la radio</a>')),document.body.appendChild(T(R)),document.body.appendChild(T($e)),document.body.appendChild(T(me)),document.body.appendChild(
T(Je)),ae||document.body.appendChild(T(ce)),K.mount(document.getElementById("af-firetext")),ee.mount(document.getElementById("af-viz-mount")),c||ee.play();var n=vt(),d=document.querySelector('.af-tab[data-tab="'+n+'"]'),
w=document.querySelector('.af-pane[data-pane="'+n+'"]');if(d&&d.classList.add("active"),w&&w.classList.add("active"),bt(),Le(),Tt(),!ae&&location.hash==="#juegos"&&location.hostname===l.officialHost){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}nt.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}W.abrir()}if(!ae&&location.hash===
"#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Xe||Ge("af-inst")}}}function Fe(){function a(w){var y=document.querySelector(w);return y?(y.innerText||"").trim():""}var n=document.
querySelector("img.album_art"),d=a(".now-playing-title");return d===xe&&(d=""),{title:d,artist:a(".now-playing-artist"),art:n?n.src:""}}function st(){var a=Fe();document.getElementById("af-np-art").src=a.art||"",document.
getElementById("af-np-title").textContent=a.title||"—",document.getElementById("af-np-artist").textContent=a.artist||""}function Le(){Ce.manejar(),Ce.actualizar(),Q.pintar()}function Ge(a){var n=document.getElementById(
a);n&&(a==="af-np"&&(st(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(st,1500)),n.classList.add("show"),document.body.style.overflow="hidden")}function ve(a){var n=document.getElementById(a);
n&&(n.classList.remove("show"),document.body.style.overflow="",a==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function Ke(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),
window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),Ge("af-inst")}function bt(){document.addEventListener("click",function(a){var n=a.target.closest&&a.target.closest("a.album-art");if(n){
a.preventDefault(),Ge("af-np");return}if(a.target.closest&&a.target.closest("#af-cta-install")){if(a.preventDefault(),ae){Ie(l.radioUrl+"#instalar");return}Ke();return}if(a.target.closest&&a.target.closest("#af-cta-share")){
a.preventDefault(),Ne();return}if(a.target.closest&&a.target.closest("#af-cta-games")){if(a.preventDefault(),we(l.webGames))return;if(ae){Ie(l.radioUrl+"#juegos");return}nt.open();return}if(a.target.closest&&a.target.closest(
"#af-cta-ministry")&&we(l.webMinistry)){a.preventDefault();return}if(a.target.closest&&a.target.closest("#af-games-x")){a.preventDefault(),nt.close(!0);return}if(a.target.closest&&a.target.closest("#af-games-play")){a.preventDefault();
var d=document.querySelector(".radio-control-play-button");d&&d.click(),setTimeout(nt.sync,250);return}if(a.target.closest&&a.target.closest("#af-prog-chip")){a.preventDefault(),W.abrir();return}if(a.target.closest&&a.target.
closest("#af-timer-chip")){a.preventDefault();var w=document.getElementById("af-timer-cancel");w&&(w.hidden=!ue.end),Ge("af-timer");return}var y=a.target.closest&&a.target.closest(".af-opt");if(y){et(parseInt(y.getAttribute(
"data-min"),10));return}if(a.target.closest&&a.target.closest("#af-timer-cancel")){ut(!1);return}var q=a.target.getAttribute&&a.target.getAttribute("data-close");if(q){ve(q);return}if(a.target.classList&&a.target.classList.
contains("af-overlay")){ve(a.target.id);return}var _=a.target.getAttribute&&a.target.getAttribute("data-tab");if(_){document.querySelectorAll(".af-tab").forEach(function(m){m.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(m){m.classList.remove("active")}),a.target.classList.add("active");var x=document.querySelector('.af-pane[data-pane="'+_+'"]');x&&x.classList.add("active")}}),document.addEventListener("keydo\
wn",function(a){a.key==="Escape"&&(ve("af-np"),ve("af-inst"),ve("af-timer"))})}var nt=(function(){var a=null,n=!1,d=0;function w(){if(a){var _=lt(),x=document.getElementById("af-games-play");x&&(x.classList.toggle("on",_),
x.setAttribute("aria-label",_?"Pausar la radio":"Seguir la radio"));var m=Fe(),h=document.getElementById("af-games-np");h&&(h.querySelector("span").textContent=_?"La radio sigue sonando":"La radio está en pausa",h.querySelector(
"b").textContent=m.title?m.title+(m.artist?" · "+m.artist:""):"")}}function y(){if(location.hostname!==l.officialHost){location.href=l.radioUrl+"#juegos";return}if(a=a||document.getElementById("af-games"),!(!a||n)){var _=document.
getElementById("af-games-frame");if(!_.firstChild){var x=document.createElement("iframe");x.src=l.gamesUrl,x.title="Juegos del ministerio",x.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboar\
d-write"),x.setAttribute("allowfullscreen",""),_.appendChild(x)}a.hidden=!1,n=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}w(),clearInterval(d),d=setInterval(w,2e3)}}
function q(_){if(!(!a||!n)&&(a.hidden=!0,n=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(d),d=0,_))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener(
"popstate",function(){n&&q(!1)}),{open:y,close:q,sync:w}})(),Ze=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ht(){for(var a=document.querySelectorAll(
".radio-control-select-stream"),n=0;n<a.length;n++)for(var d=document.createTreeWalker(a[n],NodeFilter.SHOW_TEXT,null),w;w=d.nextNode();){var y=(w.nodeValue||"").trim();if(y){for(var q=0;q<Ze.length;q++)if(Ze[q][0].test(
y)){y!==Ze[q][1]&&(w.nodeValue=Ze[q][1]);break}}}}var Re=0;function Ee(a){var n=document.getElementById("af-toast");n&&(n.textContent=a,n.classList.add("show"),clearTimeout(Re),Re=setTimeout(function(){n.classList.remove(
"show")},3400))}function De(){var a=l.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(l.shareUrl).then(function(){Ee("Enlace copiado: "+a)},function(){
Ee("Comparte: "+a)}):Ee("Comparte: "+a)}function Ne(){var a={title:l.station,text:"Escucha "+l.station+" en vivo, las 24 horas.",url:l.shareUrl};if(navigator.share){navigator.share(a).catch(function(n){(!n||n.name!=="Abo\
rtError")&&De()});return}De()}function Ve(){var a=document.querySelector(".public-page .card .card-body.buttons");if(a){document.getElementById("af-next")||(a.insertAdjacentElement("afterbegin",T('<p id="af-next" hidden>\
<span>A continuación</span><b></b></p>')),We="",_e()),document.getElementById("af-timer-chip")||(a.appendChild(T('<button id="af-timer-chip" type="button">'+O+"<span>Temporizador</span></button>")),ot()),document.getElementById(
"af-prog-chip")||a.appendChild(T('<button id="af-prog-chip" type="button">'+rt+"<span>Programación</span></button>"));var n=a.querySelector('a:not([href$=".pls"]) span');n&&n.textContent!=="Historial"&&(n.textContent="H\
istorial")}}var We="";function _e(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+l.shortcode,{cache:"no-store"}).then(function(a){return a.json()}).then(function(a){ke.poner(a);var n=a&&!(a.live&&a.live.is_live)&&
a.playing_next&&a.playing_next.song,d=document.getElementById("af-next");if(d){var w=n?n.title?n.title+(n.artist?" · "+n.artist:""):n.text||"":"";w&&w!==We&&(d.querySelector("b").textContent=w,We=w),d.hidden=!w}}).catch(
function(){})}var ke=(function(){var a="";function n(d){var w=d&&d.live&&d.live.is_live,y=w&&d.now_playing&&d.now_playing.song||{},q=w&&!/@/.test(d.live.streamer_name||"")?Se(d.live.streamer_name):"",_=w?Se(y.title):"",x=w?
Se(y.artist):"";(/^en vivo\b/i.test(_)||_===l.station)&&(_="");var m=w?"v|"+q+"|"+_+"|"+x:"";if(m!==a){a=m,document.documentElement.classList.toggle("af-envivo",!!w);var h=document.querySelector("#af-live b"),v=document.
getElementById("af-envivo"),D=document.querySelector(".af-np-live b");if(h&&(h.textContent=w?"EN VIVO AHORA":"AL AIRE · 24/7"),D&&(D.textContent=w?"EN VIVO AHORA":"AL AIRE"),v&&(v.textContent="",v.hidden=!w,w)){var A=document.
createElement("b");A.textContent=_||"Estamos en vivo",v.appendChild(A);var j=x||q;if(j){var Z=document.createElement("span");Z.textContent="con "+j,v.appendChild(Z)}}document.title=w?"● En vivo: "+(_||q||x||l.station):
l.title}}return{poner:n}})();(function(){if(L||je||!window.fetch)return;var a=Date.now(),n=!1;function d(){return!Q.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af\
-games-open")}function w(){n&&d()&&!document.hidden&&(n=!1,location.reload())}function y(q){if(!document.hidden){if(n){w();return}Date.now()-a<q||(a=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).
then(function(_){return _.ok?_.text():""}).then(function(_){var x=/__afVersion\s*=\s*["']([^"']+)["']/.exec(_);x&&x[1]!==window.__afVersion&&(n=!0,w())}).catch(function(){}))}}document.addEventListener("visibilitychange",
function(){y(20*6e4)}),window.addEventListener("pageshow",function(q){y(q.persisted?6e4:20*6e4)}),window.__afMirarVersion=y})();var ue={end:0,iv:0};function lt(){return Q.sonando()}function ct(){for(var a=document.querySelectorAll(
"audio"),n=0;n<a.length;n++){var d=a[n];if(d.getAttribute("src")){var w=!d.paused;try{d.pause()}catch{}d.removeAttribute("src");try{d.load()}catch{}w&&!Q.sonando()&&Q.play()}}}function V(){Q.sonando()&&Q.pause()}function gt(a){
return(a<10?"0":"")+a}function Lt(a){return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60:"")}function ot(){var a=document.getElementById("af-timer-chip");if(a){var n=a.querySelector("span"),d=ue.end-Date.now();if(!ue.
end||d<=0){n.textContent="Temporizador",a.classList.remove("on"),a.setAttribute("aria-label","Temporizador para apagar la radio");return}var w=Math.floor(d/6e4),y=Math.floor(d%6e4/1e3);n.textContent="Se apaga en "+w+":"+
gt(y),a.classList.add("on"),a.setAttribute("aria-label","La radio se apaga en "+(w+1)+" minutos. Toca para cambiarlo")}}function it(){if(ue.end&&Date.now()>=ue.end){ut(!0),V(),Ee("La radio se apagó. ¡Que descanses!");return}
ot()}function et(a){a&&(ue.end=Date.now()+a*6e4,clearInterval(ue.iv),ue.iv=setInterval(it,1e3),ot(),ve("af-timer"),Ee("La radio se apagará en "+Lt(a)+"."))}function ut(a){ue.end=0,clearInterval(ue.iv),ue.iv=0,ot(),a||(ve(
"af-timer"),Ee("Temporizador quitado."))}function Tt(){ht(),Ve();var a=!1,n=new MutationObserver(function(){a||(a=!0,setTimeout(function(){a=!1,ht(),Ve(),ct(),Q.pintar(),Ce.actualizar()},60))});n.observe(document.querySelector(
".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(_e,3e4),window.addEventListener("pageshow",it),window.addEventListener("focus",it)}document.addEventListener("visibilitychange",function(){
L||je||(document.hidden?(K.pause(),ee.pause()):(K.play(),c||ee.play(),_e(),it()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Qe):Qe()})();})();