/* AVIVANDO EL FUEGO · Radio · v22 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var gt=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function yt(){let d=document.createElement("canvas");d.width=1408,d.height=704;let H=d.getContext("2d");H.fillStyle="#fff";for(let F of gt)H.save(),H.translate(
F.x,F.y),H.scale(F.e,F.e),H.fill(new Path2D(F.d)),H.restore();return d}function vt(d){return'<svg class="af-letras" viewBox="'+(d==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+d+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+gt.map(F=>'<path \
fill="url(#af-g-'+d+')" transform="translate('+F.x+" "+F.y+") scale("+F.e+')" d="'+F.d+'"/>').join("")+"</svg>"}var it="audio/webm;codecs=opus",wt=[1e3,2e3,4e3,8e3,15e3],Lt=600*1e3,Et=1600,ht=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ee={mic:'<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11.5a7 7 0 0 0 \
14 0M12 18.5V22M8.5 22h7"/></svg>',micno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10V5.500a3 3 0 0 0-5.\
900-.8M9 9.500v2a3 3 0 0 0 4.600 2.500M5 11.500a7 7 0 0 0 11 5.700M19 11.500a7 7 0 0 1-.6 2.800M12 18.500V22M8.500 22h7M3.500 3l17 18"/></svg>',atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-wid\
th="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.2\
00.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg>',pausa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.50\
0" y="5" width="4" height="14" rx="1.200"/></svg>',sigue:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5.500v13l9-6.500zM16 5h2.600v14H16z"/></svg>',quitar:'<svg viewBox="0 0 24 24" fill="n\
one" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',ojo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" strok\
e-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>',gente:'<svg viewBox="0 \
0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.800" y="13.500" width="4.400" height="6.50\
0" rx="2"/><rect x="16.800" y="13.500" width="4.400" height="6.500" rx="2"/></svg>'},At=d=>{d=Math.max(0,Math.floor(d));let H=Math.floor(d/3600),F=Math.floor(d/60)%60,re=d%60;return(H?H+":":"")+String(F).padStart(2,"0")+
":"+String(re).padStart(2,"0")},Mt=d=>(d/1048576<10?(d/1048576).toFixed(1).replace(".",","):Math.round(d/1048576))+" MB",Ct=(d,H)=>`
<div id="cb" data-fase="lista">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${H.shortcode}" aria-label="Volver a la radio">${Ee.atras}</a>
    <div class="cb-marca">${d}<h1>Cabina</h1></div>
    <button class="cb-pastilla" type="button" data-hoja="ayuda">Ayuda</button>
  </header>
  <div class="cb-cuerpo">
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
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme">Grabar 6 segundos y oírme</button>
        <button class="cb-suave" type="button" id="cb-oirme" aria-pressed="false">Oírme en los audífonos</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>
        <button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button>
      </div>
    </section>
    <div class="cb-pasos">
      <div class="cb-col">
      <section class="cb-tarjeta" id="cb-p-programa">
        <h2><i>1</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada">
        <h2><i>2</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Ee.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      </div>
      <div class="cb-col">
      <section class="cb-tarjeta" id="cb-p-mic">
        <h2><i>3</i>Micrófono</h2>
        <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
        <div class="cb-dos" role="group" aria-label="Qué va a sonar">
          <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
          <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
        </div>
        <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
      </section>
      <section class="cb-tarjeta" id="cb-p-musica">
        <h2><i class="cb-nota-i">♪</i>Música de fondo<span class="cb-opcional">Si quieres</span></h2>
        <label class="cb-suave cb-archivo">Agregar canciones de este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
        <div id="cb-mesa" hidden>
          <div class="cb-toca"><button type="button" class="cb-redondo" id="cb-m-play" aria-label="Tocar">${Ee.play}</button><p id="cb-m-que"></p><button type="button" class="cb-redondo" id="cb-m-sigue" aria-label="La si\
guiente">${Ee.sigue}</button></div>
          <label>Volumen de la música<input id="cb-m-vol" type="range" min="0" max="100" step="2" value="60"></label>
          <label class="cb-si"><input id="cb-m-baja" type="checkbox" checked><span>Bajarla sola cuando hablo</span></label>
          <ol id="cb-lista"></ol>
        </div>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas">
        <h2><i class="cb-nota-i">＋</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
      </div>
    </div>
  </div>
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,xt=d=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
    <li><b>Prueba el micrófono.</b> Toca el círculo y habla: el fuego tiene que moverse con tu voz.</li>
    <li><b>Escribe el programa</b> y quién habla.</li>
    <li><b>Pon tu clave de locutor</b> y compruébala. Si el navegador ofrece guardarla, dile que sí.</li>
    <li><b>Toca «Salir al aire».</b> La música de la radio se quita sola y entras tú.</li>
    <li><b>Al acabar, toca «Terminar».</b> La radio sigue sola con su programación.</li></ol>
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${d.officialHost}</dd><dt>Puerto</dt><dd>${d.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function Tt({CFG:d,letras:H,donde:F,limpiarTitulo:re,movil:ae}){let rt=document.getElementById("webdj-original");rt&&(rt.hidden=!0);let ve=document.getElementById("footer");ve&&(ve.hidden=!0);let lt=document.
createElement("div");lt.innerHTML=Ct(H,d).trim(),F.insertAdjacentElement("afterbegin",lt.firstChild);let Ce=document.getElementById("cb"),l=e=>document.getElementById("cb-"+e),w={usuario:"",mic:"",modo:"voz",kbps:128,vol:100,
copia:!0,titulo:"",habla:"",recientes:[]};try{w=Object.assign(w,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}let X=()=>{try{localStorage.setItem("af:cabina",JSON.stringify(w))}catch{}},E="lista",$=!1,Q=0,Je=0,
xe=0,Ae=0,Se=0,le=!1,O=null,G=null,ke=!1,W=null,Te=null,Ye=null,S=null,He,he,_e,se,Le,ce,I,de,ee,Ke,Ie,je,V=null,De=null,Me=!1,Oe=!1,et=new Float32Array(1024);function be(){if(!S){S=new(window.AudioContext||window.webkitAudioContext);
let e=o=>{let f=S.createGain();return f.gain.value=o,f};He=e(1),he=S.createDynamicsCompressor(),he.threshold.value=-3,he.knee.value=0,he.ratio.value=20,he.attack.value=.002,he.release.value=.2,_e=S.createMediaStreamDestination();
try{_e.channelCount=2}catch{}He.connect(he),he.connect(_e),se=e(w.vol/100),I=e(1),ee=e(0),Le=S.createBiquadFilter(),Le.type="highpass",Le.frequency.value=80,ce=S.createDynamicsCompressor(),ce.threshold.value=-26,ce.knee.
value=14,ce.ratio.value=3,ce.attack.value=.005,ce.release.value=.25,de=S.createAnalyser(),de.fftSize=1024,je=S.createAnalyser(),je.fftSize=256,je.smoothingTimeConstant=.72,se.connect(de),se.connect(je),I.connect(He),I.connect(
ee),ee.connect(S.destination),ge(),Ke=e(.6),Ie=e(1),Ke.connect(Ie),Ie.connect(He),Ie.connect(S.destination);let n=S.createConstantSource();n.offset.value=0,n.connect(He),n.start()}return S.state!=="running"&&S.resume().catch(
()=>{}),S}function ge(){if(S){try{se.disconnect(Le)}catch{}try{se.disconnect(I)}catch{}Le.disconnect(),ce.disconnect(),w.modo==="mesa"?se.connect(I):(se.connect(Le),Le.connect(ce),ce.connect(I))}}let ue=(e,n,o=.02)=>{S&&
e.gain.setTargetAtTime(n,S.currentTime,o)};async function Be(){if(Me)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return U("Este navegador no deja usar el micrófono. Abre esta página en Chrom\
e o en Safari.","mal"),!1;Me=!0,be(),P(),U("Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let e=setTimeout(()=>{Me=!1,P(),U("El navegador no abre el micrófono. Mira si arriba te pide p\
ermiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),n=w.modo!=="mesa",o={echoCancellation:n,noiseSuppression:n,autoGainControl:n,channelCount:{ideal:n?1:2}};w.mic&&(o.deviceId={exact:w.mic});
try{let f;try{f=await navigator.mediaDevices.getUserMedia({audio:o})}catch(i){if(!w.mic||!/NotFound|Overconstrained/.test(i.name))throw i;w.mic="",delete o.deviceId,f=await navigator.mediaDevices.getUserMedia({audio:o})}
return Pe(),V=f,De=S.createMediaStreamSource(f),De.connect(se),f.getAudioTracks()[0].addEventListener("ended",()=>{V===f&&(Pe(),U("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),P(),E!=="lista"&&Ue())}),
tt=Date.now(),ne=-99,Oe=!1,await st(),!0}catch(f){let r=f&&f.name;return U(r==="NotAllowedError"||r==="SecurityError"?ae?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y\
 vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":r==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelv\
e a tocar.":r==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(e),Me=!1,
P()}}function Pe(){if(De){try{De.disconnect()}catch{}De=null}if(V){let e=V;V=null,e.getTracks().forEach(n=>n.stop())}}function Ue(){setTimeout(()=>{!V&&E!=="lista"&&Be().then(e=>{e||Ue()})},2500)}let Qe=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,
"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1");async function st(){let e=[];try{e=(await navigator.mediaDevices.enumerateDevices()).filter(i=>i.kind==="a\
udioinput"&&i.deviceId!=="communications")}catch{}if(!e.length||!e[0].label)return;let n=e.find(i=>i.deviceId==="default"),o=e.filter(i=>i.deviceId!=="default");o.sort((i,b)=>ht.test(i.label)-ht.test(b.label));let f=l("c\
ual");f.textContent="";let r=(i,b)=>{let A=document.createElement("option");A.value=i,A.textContent=b,f.appendChild(A)};r("",n?Qe(n.label)+" (el de este equipo)":"El de este equipo"),o.forEach(i=>{(!n||Qe(i.label)!==Qe(n.
label))&&r(i.deviceId,Qe(i.label)+(ht.test(i.label)?" · programa, no micrófono":""))}),f.value=w.mic&&[...f.options].some(i=>i.value===w.mic)?w.mic:""}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.
mediaDevices.addEventListener("devicechange",()=>{V&&st()});let ne=-99,tt=0,ut=0,ze=0,Fe=0,ct=()=>{de.getFloatTimeDomainData(et);let e=0,n=0;for(let o of et){e+=o*o;let f=Math.abs(o);f>n&&(n=f)}return n>.985&&(ut=Date.now()),
10*Math.log10(e/et.length+1e-10)};setInterval(()=>{if(!S||!V)return;let e=Date.now(),n=ct();ne=Math.max(ne-1.1,n),n>-52&&(tt=e),n>-38&&(ze=e,Oe=!0),T.audio&&w.baja!==!1&&ue(Ie,!$&&e-ze<900?.18:1,!$&&e-ze<900?.09:.5),!(We||
e-Fe<700)&&(Fe=e,$?U(e-ze<600&&E!=="lista"?"Estás hablando con el micrófono apagado: no te oyen.":"Micrófono apagado. Tócalo para que te oigan.","ojo"):e-tt>3500?U("No entra sonido. Revisa que el micrófono esté encen\
dido o elige otro abajo.","mal"):e-ut<1800?U("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):ne<-34?U("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):E==="volviendo"?U("Tu micr\
ófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):U(E==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let $e=l("fuego"),D=$e.getContext("2d"),ft=new Uint8Array(
128),dt=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,fe=0,mt=0,Ge=new Float32Array(72);function at(){let e=$e.clientWidth||260,n=Math.min(window.devicePixelRatio||1,2);fe=e,$e.width=$e.height=
Math.round(e*n),D.setTransform(n,0,0,n,0,0)}function Ze(e){if(requestAnimationFrame(Ze),document.hidden||e-mt<32)return;mt=e,(!fe||$e.clientWidth!==fe)&&at();let n=fe/2,o=fe*.315,f=!!(S&&V),r=E==="aire";f&&je.getByteFrequencyData(
ft),D.clearRect(0,0,fe,fe),D.lineCap="round";for(let i=0;i<72;i++){let b=Math.abs((i+36)%72-36)/36,A=f?Math.pow(ft[2+Math.floor(b*58)]/255,1.5):0,ie=dt?.05:.05+.035*Math.sin(e/700+i*.7);Ge[i]+=(Math.max(A,ie)-Ge[i])*.38;
let K=i/72*Math.PI*2+Math.PI/2,Xe=3+Ge[i]*fe*.15,ot=Math.cos(K),qe=Math.sin(K);D.strokeStyle=$?"rgba(180,160,200,.35)":`hsla(${8+Ge[i]*42},100%,${46+Ge[i]*24}%,${f?.95:.4})`,D.lineWidth=fe*.0135,D.beginPath(),D.moveTo(n+
ot*o,n+qe*o),D.lineTo(n+ot*(o+Xe),n+qe*(o+Xe)),D.stroke()}if(r){let i=.5+.5*Math.sin(e/420);D.strokeStyle=`rgba(255,70,20,${.25+i*.35})`,D.lineWidth=2,D.beginPath(),D.arc(n,n,o-5,0,7),D.stroke()}}requestAnimationFrame(Ze);
let We=null,te=null;function pt(){if(We||E!=="lista")return;if(te){te.pause(),te=null,P();return}if(!V||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(it)?it:"",n=new MediaRecorder(_e.stream,e?{mimeType:e}:
{}),o=[];We=n;let f=6,r=l("grabarme"),i=()=>{r.textContent=f?"Habla ahora… "+f:"Un momento…",U("Grabando tu prueba. Solo la oyes tú.","bien"),f-- >0?setTimeout(i,1e3):n.stop()};n.ondataavailable=b=>{b.data.size&&o.push(
b.data)},n.onstop=()=>{We=null;let b=URL.createObjectURL(new Blob(o,{type:n.mimeType})),A=new Audio(b);te=A,A.onended=A.onpause=()=>{URL.revokeObjectURL(b),te===A&&(te=null),P()},A.play().catch(()=>{te=null,P()}),P()},n.
start(),i()}let t=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+d.shortcode+"/",a=(e,n)=>JSON.stringify({type:"hello",data:{mime:it,user:e.u,password:e.p,audio:{channels:2,bitrate:n}}});function c(e,n){
let o=String(e&&e.reason||"");return/auth/i.test(o)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(o)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.
test(o)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:n?"La emisora cortó la conexión"+(o?" («"+o+"»)":"")+". Vuelve a intentar\
.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let v=()=>{let e=l("usuario").value.trim(),n=l("clave").value;return e&&n?{u:e,p:n}:null};function y(){let e=v();if(!e)return C("Escribe tu us\
uario y tu clave de locutor.","mal"),Promise.resolve(!1);let n=l("comprobar");return n.disabled=!0,n.textContent="Comprobando…",C(""),new Promise(o=>{let f=!1,r=!1,i=0,b=(ie,K,Xe)=>{r||(r=!0,clearTimeout(i),n.disabled=
!1,n.textContent="Comprobar la clave",ke=ie,C(K,Xe),ie&&u(e),P(),o(ie))},A;try{A=new WebSocket(t(),"webcast")}catch{b(!1,"No se pudo llegar a la emisora.","mal");return}i=setTimeout(()=>{try{A.close()}catch{}b(!1,"La emi\
sora no contesta. Vuelve a intentar.","mal")},9e3),A.onopen=()=>{f=!0,A.send(a(e,128)),setTimeout(()=>{A.readyState===1&&(b(!0,"Clave correcta. No salió nada al aire.","bien"),A.close(1e3))},Et)},A.onclose=ie=>{let K=c(
ie,f);b(!1,K.t,"mal")}})}function u(e){if(w.usuario=e.u,X(),ke=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivan\
do el Fuego"})).catch(()=>{})}catch{}}async function h(){if(E!=="lista")return x();if(_(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(it))return _(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita\
 iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(be(),!l("titulo").value.trim())return _("Ponle nombre a tu programa.","titulo");
if(!v())return _("Falta tu clave de locutor.",l("usuario").value.trim()?"clave":"usuario");if(!V&&!await Be())return _("Primero hay que abrir el micrófono.");if(te&&te.pause(),W&&W.live&&W.live.is_live&&(await B(),W&&W.
live&&W.live.is_live))return _("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Oe?m():p()}function p(){let e=0,n=o=>()=>{clearInterval(e),Z(),o()};R("Di unas palabras","<p>Todavía n\
o entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",n(()=>_("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",
n(m)]]),e=setInterval(()=>{l("hoja").hidden?clearInterval(e):Oe&&n(m)()},150)}let s=0;function m(){let e=3;E="conectando",P(),window.scrollTo(0,0),R("Sales al aire en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Respira\
. En cuanto llegue a cero te escuchan.</p>',[["Todavía no",()=>{clearTimeout(s),E="lista",Z(),P()}]]);let n=()=>{let o=l("cuenta");if(o&&(o.textContent=e),e-- >0){s=setTimeout(n,1e3);return}M=l("mic"),Z(),G=v(),Q=0,Je=0,
xe=0,Se=0,le=!1,g()};n()}function g(){clearTimeout(Ae),Ae=0;let e=Number(w.kbps)||128,n={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};O=n,P();try{n.ws=new WebSocket(t(),"webcast")}catch{return L(n,null)}let o=setTimeout(
()=>{if(!n.abierto){try{n.ws.close()}catch{}L(n,null)}},12e3);n.ws.onopen=()=>{if(clearTimeout(o),n.abierto=!0,O!==n){n.ws.close(1e3);return}n.ws.send(a(G,e)),n.rec=new MediaRecorder(_e.stream,{mimeType:it,audioBitsPerSecond:e*
1e3}),n.rec.ondataavailable=f=>{f.data.size&&n.ws.readyState===1&&n.ws.send(f.data)},n.rec.start(1e3),setTimeout(()=>{O===n&&n.ws.readyState===1&&k(n)},Et)},n.ws.onclose=f=>{clearTimeout(o),L(n,f)}}function k(e){e.seguro=
!0;let n=E==="volviendo";if(E="aire",xe=0,Q||(Q=Date.now()),u(G),C(""),z(),!n){Re(),J();try{history.pushState({afCabina:1},"")}catch{}}Ve(),P(),setTimeout(B,4e3)}function L(e,n){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!==
"inactive")try{e.rec.stop()}catch{}if(O!==e)return;O=null;let o=c(n,e.abierto);if(!Q||o.clave){j(!!Q?o.t:""),o.clave&&(ke=!1,C(o.t,"mal")),_(o.t,o.clave?"clave":"");return}if(E="volviendo",le=!1,xe||(xe=Date.now(),Je=0),
Date.now()-xe>Lt){j("Se perdió la conexión y no se pudo volver.");return}Ae=setTimeout(g,wt[Math.min(Je++,wt.length-1)]),P()}window.addEventListener("online",()=>{E==="volviendo"&&!O&&(clearTimeout(Ae),g())});function x(){
if(E==="conectando"){j("");return}R("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Z],["Sí, terminar",()=>{Z(),j("fin")},"fuerte"]])}function j(e){clearTimeout(Ae),clearTimeout(
s),Ae=0;let n=Q?(Date.now()-Q)/1e3:0,o=O;if(O=null,G=null,o){if(o.fin=!0,o.rec&&o.rec.state!=="inactive")try{o.rec.stop()}catch{}try{o.ws.close(1e3)}catch{}}E="lista",Q=0,$=!1,S&&ue(I,1),Te&&(Te.release().catch(()=>{}),Te=
null);let f=Ne();try{history.state&&history.state.afCabina&&history.back()}catch{}P(),B(),n&&f.then(r=>{Ye=r,R(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya sigue\
 con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${At(n)}</dd>${Se?`<dt>Máximo de oyentes</dt><dd>${Se}</dd>`:""}${r?`<dt>Tu copia</dt><dd>${Mt(r.peso)}</dd>`:""}</dl>`,(r?[["Descargar la copia",()=>{
let i=document.createElement("a");i.href=r.url,i.download=r.nombre,document.body.appendChild(i),i.click(),i.remove()},"queda"]]:[]).concat([["Listo",Z,"fuerte"]]))})}function z(){let e=l("titulo").value.trim(),n=l("habla").
value.trim();w.titulo=e,w.habla=n,X(),O&&O.ws&&O.ws.readyState===1&&O.ws.send(JSON.stringify({type:"metadata",data:{title:e||"En vivo",artist:n||d.station}}))}function J(){let e=l("titulo").value.trim(),n=l("habla").value.
trim();e&&(w.recientes=[{t:e,h:n}].concat((w.recientes||[]).filter(o=>o.t!==e)).slice(0,5),X(),N())}function N(){let e=l("recientes"),n=(w.recientes||[]).filter(o=>o.t!==l("titulo").value.trim());e.textContent="",e.hidden=
!n.length||E!=="lista",n.forEach(o=>{let f=document.createElement("button");f.type="button",f.textContent=o.t,f.onclick=()=>{l("titulo").value=o.t,l("habla").value=o.h||"",w.titulo=o.t,w.habla=o.h||"",X(),N()},e.appendChild(
f)})}let q=null;function Re(){if(w.copia)try{let e=new MediaRecorder(_e.stream,{mimeType:it,audioBitsPerSecond:128e3}),n=[];e.ondataavailable=o=>{o.data.size&&n.push(o.data)},e.start(5e3),q={r:e,partes:n,t:l("titulo").value.
trim(),d:new Date}}catch{q=null}}function Ne(){let e=q;return q=null,e?(Ye&&(URL.revokeObjectURL(Ye.url),Ye=null),new Promise(n=>{let o=()=>{let f=new Blob(e.partes,{type:"audio/webm"}),r=e.d,i=b=>String(b).padStart(2,"0");
n(f.size?{url:URL.createObjectURL(f),peso:f.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+r.getFullYear()+"-"+i(r.getMonth()+1)+"-"+i(r.getDate())+" "+i(r.getHours())+"."+i(r.getMinutes())+".webm"}:
null)};if(e.r.state==="inactive")o();else{e.r.onstop=o;try{e.r.stop()}catch{o()}}})):Promise.resolve(null)}let nt=0;function B(){return clearTimeout(nt),fetch("/api/nowplaying/"+d.shortcode,{cache:"no-store"}).then(e=>e.
ok?e.json():Promise.reject()).then(e=>{W=e;let n=e.listeners&&e.listeners.current||0,o=!!(e.live&&e.live.is_live);E==="aire"&&(Se=Math.max(Se,n),o&&(le=!0)),l("oyentes").innerHTML=Ee.gente+" "+n+(n===1?" oyente":" oyente\
s"),l("oyentes").hidden=!1,ye()}).catch(()=>{W=null,ye()}).then(()=>{nt=setTimeout(B,E==="aire"&&!le?4e3:12e3)})}function ye(){let e=W&&W.now_playing&&W.now_playing.song,n=l("suena");E==="aire"?n.textContent=le?"La emiso\
ra confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.":E==="volviendo"?n.textContent="Se cortó la conexión. Volviendo a entrar sola…":E==="conectando"?n.textContent="Entrando a l\
a emisora…":W?W.live&&W.live.is_live?n.textContent="Ahora mismo hay alguien al aire: "+(re(e&&e.title)||"programa en vivo"):n.textContent="Suena "+(re(e&&e.title)||"la programación"):n.textContent=navigator.onLine===!1?
"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…"}async function Ve(){try{navigator.wakeLock&&E!=="lista"&&!Te&&(Te=await navigator.wakeLock.request("screen"),Te.addEventListener("relea\
se",()=>{Te=null}))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||(Ve(),S&&S.state!=="running"&&S.resume().catch(()=>{}),E==="lista"&&B())}),window.addEventListener("beforeunload",e=>{(E==="a\
ire"||E==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(E==="aire"||E==="volviendo"){try{history.pushState({afCabina:1},"")}catch{}x()}});let T={audio:null,nodo:null,lista:[],
i:-1};function oe(e){for(let n of e)T.lista.push({f:n,t:n.name.replace(/\.[^.]+$/,"")});T.i<0&&T.lista.length&&(T.i=0),pe()}function me(e){let n=T.lista[e];if(n){if(be(),T.i=e,!T.audio){let o=T.audio=new Audio;T.nodo=S.createMediaElementSource(
o),T.nodo.connect(Ke),o.onended=()=>T.i+1<T.lista.length?me(T.i+1):pe(),o.onplay=o.onpause=pe,o.onerror=()=>{o.src&&(l("m-que").textContent="Esa canción no se puede tocar aquí.")}}n.u!==T.audio.src&&(n.u||(n.u=URL.createObjectURL(
n.f)),T.audio.src=n.u),T.audio.play().catch(()=>{}),pe()}}function pe(){let e=T.audio&&!T.audio.paused,n=T.lista[T.i];l("mesa").hidden=!T.lista.length,l("m-que").textContent=n?n.t:"",l("m-play").innerHTML=e?Ee.pausa:Ee.play,
l("m-play").setAttribute("aria-label",e?"Pausar la música":"Tocar la música");let o=l("lista");o.textContent="",T.lista.forEach((f,r)=>{let i=document.createElement("li"),b=document.createElement("button"),A=document.createElement(
"button");b.type=A.type="button",b.textContent=f.t,b.className=r===T.i?"on":"",b.onclick=()=>me(r),A.className="cb-x",A.innerHTML=Ee.quitar,A.setAttribute("aria-label","Quitar "+f.t),A.onclick=()=>{r===T.i&&T.audio&&T.audio.
pause(),f.u&&URL.revokeObjectURL(f.u),T.lista.splice(r,1),T.i>=r&&(T.i=Math.min(Math.max(T.i-(T.i>r?1:0),0),T.lista.length-1)),pe()},i.append(b,A),o.appendChild(i)})}let Y=(e,n)=>{e.textContent!==n&&(e.textContent=n)};function U(e,n){
let o=l("dice");Y(o,e),o.dataset.tono=n||""}function C(e,n){let o=l("entrada-dice");o.hidden=!e,Y(o,e),o.dataset.tono=n||""}function _(e,n){let o=l("falta");if(o.hidden=!e,Y(o,e),n){let f=l(n);f.scrollIntoView({block:"ce\
nter",behavior:dt?"auto":"smooth"}),setTimeout(()=>f.focus({preventScroll:!0}),dt?0:350)}}let M=null;function R(e,n,o){l("hoja").hidden&&(M=document.activeElement),l("hoja-t").textContent=e,l("hoja-c").innerHTML=n;let f=l(
"hoja-b");f.textContent="",(o||[["Entendido",Z,"fuerte"]]).forEach(([r,i,b])=>{let A=document.createElement("button");A.type="button",A.textContent=r,A.className=b==="fuerte"?"cb-fuerte":"cb-suave",A.onclick=i,f.appendChild(
A)}),l("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),f.lastChild.focus({preventScroll:!0})}function Z(){l("hoja").hidden=!0,document.documentElement.classList.remove("cb-tapado"),M&&M.focus&&M.focus(
{preventScroll:!0})}function P(){let e=E==="aire",n=e||E==="volviendo";Ce.dataset.fase=E,Ce.dataset.mic=V?$?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",n),Y(l("luz"),{lista:"Fuera del a\
ire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[E]),l("reloj").hidden=!n;let o=l("mic");o.querySelector(".cb-i").innerHTML=V&&$?Ee.micno:Ee.mic;let f=Me?"Abriendo…":V?n?$?"Encender":"Silenciar":$?
"Encender":"Apagar":"Probar micrófono";Y(o.querySelector("b"),f),l("prueba").hidden=!V||E!=="lista",We||(l("grabarme").textContent=te?"Parar la prueba":"Grabar 6 segundos y oírme");let r=l("aire");r.classList.toggle("c\
b-fin",E!=="lista"),Y(r.querySelector("b"),E==="lista"?"Salir al aire":E==="conectando"?"Cancelar":"Terminar"),Y(r.querySelector("small"),E==="lista"?"Te escucharán en toda la radio":E==="conectando"?"Todavía no te oyen":
"La radio sigue con su programación"),l("cambiar").hidden=!e,l("p-entrada").hidden=n,l("entrada-bien").hidden=!ke,["kbps","copia"].forEach(i=>{l(i).disabled=n}),Ce.querySelectorAll("[data-modo]").forEach(i=>i.setAttribute(
"aria-pressed",String(i.dataset.modo===w.modo))),N(),ye(),document.title=n?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}setInterval(()=>{Q&&Y(l("reloj"),At((Date.now()-Q)/1e3));let e=l("senal"),n=O&&O.ws?O.
ws.bufferedAmount:0;if(e.hidden=E!=="aire",E==="aire"){let o=n>w.kbps*125*4;Y(e,o?"Internet lento: puede cortarse":"Conexión buena"),e.dataset.tono=o?"mal":"bien"}},500);let we=()=>{$=!$,ue(I,$?0:1),Fe=0,P()};l("mic").onclick=
async()=>{if(!V){await Be()&&U("Habla para probar: el fuego se mueve con tu voz.","bien");return}if(E==="lista"){Pe(),$=!1,ue(I,1),ue(ee,0),l("oirme").setAttribute("aria-pressed","false"),U("Toca el micrófono para probar\
lo. Esto todavía no sale al aire."),P();return}we()},l("aire").onclick=h,l("grabarme").onclick=pt,l("oirme").onclick=e=>{let n=e.currentTarget.getAttribute("aria-pressed")!=="true";e.currentTarget.setAttribute("aria-pre\
ssed",String(n)),ue(ee,n?1:0)},l("entrada").addEventListener("submit",e=>{e.preventDefault(),y()}),l("ver").onclick=e=>{let n=l("clave"),o=n.type==="password";n.type=o?"text":"password",e.currentTarget.setAttribute("aria\
-pressed",String(o)),e.currentTarget.setAttribute("aria-label",o?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>l(e).addEventListener("input",()=>{ke=!1,l("entrada-bien").hidden=!0,C(e==="usuario"&&
/@/.test(l("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),_("")})),l("titulo").addEventListener("input",()=>{w.titulo=l("titulo").value,X(),_(""),N()}),l("habla").addEventListener(
"input",()=>{w.habla=l("habla").value,X()}),l("cambiar").onclick=()=>{z(),J();let e=l("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},1800)},l("cual").onchange=e=>{w.mic=
e.target.value,X(),V&&Be()},Ce.querySelectorAll("[data-modo]").forEach(e=>{e.onclick=()=>{w.modo=e.dataset.modo,X(),ge(),P(),V&&Be()}}),l("vol").oninput=e=>{w.vol=Number(e.target.value),X(),S&&ue(se,w.vol/100)},l("kbps").
onchange=e=>{w.kbps=Number(e.target.value),X()},l("copia").onchange=e=>{w.copia=e.target.checked,X()},l("archivos").onchange=e=>{oe(e.target.files),e.target.value=""},l("m-play").onclick=()=>{T.audio&&!T.audio.paused?T.audio.
pause():me(Math.max(T.i,0))},l("m-sigue").onclick=()=>me((T.i+1)%T.lista.length),l("m-vol").oninput=e=>{be(),ue(Ke,Number(e.target.value)/100)},l("m-baja").onchange=e=>{w.baja=e.target.checked,X(),!w.baja&&S&&ue(Ie,1)},Ce.
addEventListener("click",e=>{let n=e.target.closest("[data-hoja]");if(n){let[o,f]=xt(d)[n.dataset.hoja];R(o,f)}else e.target.id==="cb-hoja"&&E!=="conectando"&&Z()}),document.addEventListener("keydown",e=>{if(e.key==="Esc\
ape"&&!l("hoja").hidden&&E!=="conectando"){Z();return}(e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&V&&E!=="lista"&&we()}),l("titulo").value=w.titulo||
"",l("habla").value=w.habla||"",l("vol").value=w.vol,l("kbps").value=String(w.kbps),l("copia").checked=w.copia!==!1,l("m-baja").checked=w.baja!==!1,w.usuario&&(l("usuario").value=w.usuario,l("usuario").autocomplete="user\
name",l("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==d.officialHost&&/sslip\.io$/.test(location.hostname)&&U("Estás en la dirección antigua. Mejor abre la cabina en "+
d.officialHost+".","ojo"),P(),B(),window.__afCabina={fase:()=>E,mudo:()=>$,confirmada:()=>le,nivel:()=>ne,opciones:()=>Object.assign({},w)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="22";var d={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(d.gamesUrl="http://localhost:5073/juegos?incrustado=radio",d.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",d.officialHost="localhost",d.webOrigin=(function(){var t="";try{var a=location.ancestorOrigins;a&&a.length&&(t=a[0])}catch{}if(!t)try{t=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(t)?t:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(t){t.preventDefault(),window.__afInstallPrompt=
t;var a=document.getElementById("af-cta-install");a&&a.classList.add("ready")});var H=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,F=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),re=/[?&]afforce=1/.test(location.search),ae=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);ae&&document.documentElement.classList.add("af-account");var rt="\
Volvemos en un momento";ae||(function(){var t=window.vueComponent;function a(c){return typeof c!="function"?c:function(v,y){try{y.locale="es_ES",y.localeShort="es",y.localeWithDashes="es-US";var u=y.componentProps&&y.componentProps.
player;u&&!u.offlineText&&(u.offlineText=rt)}catch{}return c.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return t},set:function(c){t=a(c)}}),t&&(window.vueComponent=
t)}catch{}})();var ve=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),lt=ve&&/[?&]original=1/.test(location.search),Ce=ve&&!lt,l=location.pathname.replace(/^\/public\/[^/]+\/?/,"").
replace(/\/$/,""),w=!ae&&/^(embed|history|embed-requests)$/.test(l),X=!ae&&/^(podcasts?|ondemand)(\/|$)/.test(l);if(w?document.documentElement.classList.add("af-widget"):X?document.documentElement.classList.add("af-segun\
da"):!ae&&!ve&&document.documentElement.classList.add("af-radio"),l==="schedule"){location.replace("/public/"+d.shortcode+"#programacion");return}if(Ce){document.documentElement.classList.add("af-cabina");var E=function(){
var t=document.getElementById("webdj");return t&&(t.id="webdj-original",t.hidden=!0),!!t};if(!E()){var $=new MutationObserver(function(){E()&&$.disconnect()});$.observe(document.documentElement,{childList:!0,subtree:!0})}}
var Q=(function(){try{return window.self!==window.top}catch{return!0}})();Q&&document.documentElement.classList.add("af-embedded");var Je=!Q&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.
navigator.standalone===!0);Je&&document.documentElement.classList.add("af-standalone");var xe=!1;if(Q){window.addEventListener("message",function(t){if(!(t.source!==window.parent||t.origin!==d.webOrigin)){var a=t.data;a&&
a.af==="web"&&a.tipo==="hola"&&(xe=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},d.webOrigin)}catch{}}function Ae(t){if(!xe)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:t},d.webOrigin),
!0}catch{return!1}}function Se(t){try{window.open(t,"_blank","noopener")}catch{}}(function(){var t=document.querySelector('meta[name="theme-color"]');t||(t=document.createElement("meta"),t.name="theme-color",document.head.
appendChild(t)),t.content=d.themeColor,ae||(document.title=ve?"Cabina · Avivando el Fuego Radio":d.title),document.documentElement.lang="es"})();var le=(function(){var t,a,c,v,y=0,u=!1,h=0,p=0,s,m,g,k,L,x=[],j=0,z=.75,J=.75,
N=12,q=new Float32Array(N*3),Re=1e3/30,Ne=!1,nt="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",B=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","unif\
orm float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+N+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(\
p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*n\
oise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+N+";i++){v\
ec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));",
" float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.\
9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat)\
);"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,\
0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);",
" gl_FragColor=vec4(col,alpha);","}"].join(`
`);function ye(C,_){var M=a.createShader(C);return a.shaderSource(M,_),a.compileShader(M),a.getShaderParameter(M,a.COMPILE_STATUS)?M:(console.warn("[af13]",a.getShaderInfoLog(M)),null)}function Ve(){var C=ye(a.VERTEX_SHADER,
nt),_=ye(a.FRAGMENT_SHADER,B);if(!C||!_||(c=a.createProgram(),a.attachShader(c,C),a.attachShader(c,_),a.linkProgram(c),!a.getProgramParameter(c,a.LINK_STATUS)))return!1;a.useProgram(c);var M=a.createBuffer();a.bindBuffer(
a.ARRAY_BUFFER,M),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW);var R=a.getAttribLocation(c,"p");return a.enableVertexAttribArray(R),a.vertexAttribPointer(R,2,a.FLOAT,!1,0,0),s=a.getUniformLocation(
c,"uTime"),m=a.getUniformLocation(c,"uTrail"),g=a.getUniformLocation(c,"uAspect"),k=a.getUniformLocation(c,"uBoost"),v=a.createTexture(),a.bindTexture(a.TEXTURE_2D,v),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,
yt()),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,
a.TEXTURE_MAG_FILTER,a.LINEAR),a.uniform1i(a.getUniformLocation(c,"uMask"),0),a.enable(a.BLEND),a.blendFunc(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA),!0}function T(C){if(L=C,t=document.createElement("canvas"),t.id="af-firetext-\
canvas",a=t.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!a||!Ve())return a=null,!1;C.appendChild(t),oe(),window.addEventListener("resize",oe,{passive:!0}),t.addEventListener("webglcontextlost",function(M){
M.preventDefault(),Ne=!0,Y(),L.classList.remove("af-arde")}),t.addEventListener("webglcontextrestored",function(){Ne=!1,Ve()&&(oe(),H?U():document.hidden||pe())});function _(M,R){var Z=L.getBoundingClientRect(),P=(M-Z.left)/
Z.width,we=1-(R-Z.top)/Z.height;P<-.1||P>1.1||we<-.1||we>1.1||(x.unshift({x:P,y:we,s:1}),x.length>N&&(x.length=N),j=performance.now())}return window.addEventListener("pointermove",function(M){_(M.clientX,M.clientY)},{passive:!0}),
window.addEventListener("touchmove",function(M){var R=M.touches[0];R&&_(R.clientX,R.clientY)},{passive:!0}),!0}function oe(){if(t){var C=Math.min(window.devicePixelRatio||1,F?3:2),_=t.clientWidth||700,M=t.clientHeight||350;
t.width=Math.round(_*C),t.height=Math.round(M*C),a.viewport(0,0,t.width,t.height),g&&(a.useProgram(c),a.uniform1f(g,_/M))}}function me(C){if(u&&(re?y=setTimeout(function(){me(performance.now())},50):y=requestAnimationFrame(
me),!(!re&&C-p<Re))){p=C,h||(h=C);var _=(C-h)/1e3;z+=(J-z)*.06,C-j>2200&&(x.unshift({x:.5+.38*Math.sin(_*.5),y:.62+.18*Math.sin(_*.33+1.7),s:.6}),x.length>N&&(x.length=N));for(var M=0;M<N;M++){var R=x[M];R?(R.s*=.945,q[M*
3]=R.x,q[M*3+1]=R.y,q[M*3+2]=R.s):q[M*3+2]=0}a.uniform1f(s,_),a.uniform1f(k,z),a.uniform3fv(m,q),a.drawArrays(a.TRIANGLE_STRIP,0,4),L.classList.add("af-arde")}}function pe(){u||!a||Ne||(u=!0,p=0,re?y=setTimeout(function(){
me(performance.now())},30):y=requestAnimationFrame(me))}function Y(){re||(u=!1,y&&(cancelAnimationFrame(y),clearTimeout(y)),y=0)}function U(){!a||Ne||(a.uniform1f(s,6),a.uniform1f(k,.9),q[0]=.5,q[1]=.6,q[2]=.9,a.uniform3fv(
m,q),a.drawArrays(a.TRIANGLE_STRIP,0,4),L.classList.add("af-arde"))}return{mount:function(C){C.setAttribute("role","img"),C.setAttribute("aria-label","Avivando el Fuego"),C.innerHTML=vt("grande");var _=!1;try{_=T(C)}catch{}
_&&(H?U():pe())},play:function(){H||pe()},pause:Y,setIntensity:function(C){J=.55+Math.max(0,Math.min(1,C))*.75}}})(),O=(function(){var t=28,a=[],c,v=0,y=!1,u=0;function h(s){c=document.createElement("div"),c.id="af-viz";
for(var m=0;m<t;m++){var g=document.createElement("span");g.className="af-viz-bar",c.appendChild(g),a.push(g)}s.appendChild(c)}function p(){if(y){var s=0;u+=.06;for(var m=0;m<t;m++){var g=.45+.4*Math.sin(u+m*.5)*Math.sin(
u*.7+m);g=.15+Math.abs(g)*.85,a[m].style.transform="scaleY("+g.toFixed(3)+")",s+=g}le.setIntensity(s/t||0),re?v=setTimeout(p,90):v=requestAnimationFrame(p)}}return{mount:function(s){h(s)},play:function(){y||(y=!0,p())},pause:function(){
re||(y=!1,v&&(cancelAnimationFrame(v),clearTimeout(v)),v=0)}}})();function G(t){var a=document.createElement("div");return a.innerHTML=t.trim(),a.firstChild}var ke='<svg viewBox="0 0 24 24" fill="none" stroke="currentCol\
or" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',W='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.\
8 4M15.4 6.5l-6.8 4"/></svg>',Te='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/\
><path d="M5 20h14"/></svg>',Ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="\
5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',He='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div>\
<p id="af-tagline">'+d.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+Ye+'<span>Juegos</span></button><a i\
d="af-cta-ministry" href="'+d.ministryUrl+'" target="_blank" rel="noopener">'+ke+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+W+'<span>Compartir</span></button><button id="af-cta-install" type="b\
utton">'+Te+"<span>Instalar app</span></button></div></header>",he='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL A\
IRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+d.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitie\
ndo 24/7</b></div></div></div></div>',_e='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-\
muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button\
 class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <\
strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</stro\
ng> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <stron\
g>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',se='<div id="af-timer" clas\
s="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><di\
v id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><\
button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Le='<div id="af-toast" role="status" aria-live="polite\
"></div>',ce='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i>\
</button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+d.ministryUrl+'" target="_blank" rel="noopener">'+ke+'<span>Ministerio</span></a><button id="af-games-x" type="\
button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',I=(function(){var t=[1e3,2e3,4e3,8e3,15e3,3e4],a=12e3,c=15e3,v=2e4,y={normal:"/listen/"+d.shortcode+"/radio.mp3",ligero:"\
/listen/"+d.shortcode+"/ligero.aac"},u=null,h=!1,p="idle",s=0,m=0,g=0,k=0,L=0,x=0,j=0,z=-1,J=0,N=Re(),q=[];function Re(){try{var r=localStorage.getItem("af:calidad");if(r==="normal"||r==="ligero")return r}catch{}var i=navigator.
connection;return i&&(i.saveData||/(^|-)(2g|3g)$/.test(String(i.effectiveType||"")))?"ligero":"normal"}function Ne(){for(var r=[],i=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].
concat(d.servers),b=0;b<i.length;b++)i[b]&&r.indexOf(i[b])<0&&r.push(i[b]);return r}function nt(){var r=Ne(),i=r[m%r.length]+y[N];return i+"?af="+Date.now()}function B(r){p!==r&&(p=r,ye())}function ye(){for(var r=0;r<q.length;r++)
try{q[r](p)}catch{}}function Ve(){return t[Math.min(Math.max(s,1)-1,t.length-1)]}function T(){return u||(u=new Audio,u.preload="none",u.setAttribute("playsinline",""),u.addEventListener("playing",me),u.addEventListener("\
timeupdate",pe),u.addEventListener("waiting",Y),u.addEventListener("stalled",Y),u.addEventListener("error",function(){u.getAttribute("src")&&C()}),u.addEventListener("ended",function(){C()}),u.addEventListener("pause",_),
we(),u)}function oe(){if(clearTimeout(g),clearTimeout(k),g=0,!!h){if(T(),navigator.onLine===!1){B("offline");return}B(s?"reconnecting":"connecting"),J=Date.now()+1500;try{u.pause()}catch{}u.src=nt(),j=Date.now(),z=-1;var r=null;
try{r=u.play()}catch{}r&&r.catch&&r.catch(function(i){if(h){var b=i&&i.name;if(b!=="AbortError"){if(b==="NotAllowedError"){B("tap");return}C()}}}),k=setTimeout(C,c),U()}}function me(){clearTimeout(k),j=Date.now(),B("play\
ing"),clearTimeout(L),s&&(L=setTimeout(function(){s=0,ye()},v))}function pe(){var r=u.currentTime;r!==z&&(z=r,j=Date.now(),h&&(p==="buffering"||p==="reconnecting"||p==="connecting")&&!u.paused&&B("playing"))}function Y(){
h&&p==="playing"&&B("buffering")}function U(){clearInterval(x),x=setInterval(function(){if(!h){clearInterval(x),x=0;return}(p==="playing"||p==="buffering")&&Date.now()-j>a&&C()},2e3)}function C(){if(h&&!(p==="reconnectin\
g"&&g)){if(clearTimeout(k),clearTimeout(L),s++,m++,navigator.onLine===!1){B("offline");return}B("reconnecting"),g=setTimeout(oe,Ve())}}function _(){!h||Date.now()<J||p==="reconnecting"&&g||(clearTimeout(k),s++,B("reconne\
cting"),g=setTimeout(oe,s<=1?1500:Ve()))}function M(){h=!0,s=0,m=0,T(),oe(),ee.manejar(),ee.actualizar()}function R(){if(h=!1,clearTimeout(g),clearTimeout(k),clearTimeout(L),clearInterval(x),g=k=L=x=0,u){J=Date.now()+1500;
try{u.pause()}catch{}u.removeAttribute("src");try{u.load()}catch{}}B(u?"paused":"idle")}function Z(){h&&p!=="tap"?R():M()}function P(r){if(!(r!=="normal"&&r!=="ligero")){try{localStorage.setItem("af:calidad",r)}catch{}r!==
N&&(N=r,m=0,h&&(s=0,oe()),ye())}}function we(){if(u){var r=document.querySelector('.radio-control-volume-slider input[type="range"]');if(r){var i=Number(r.value)/(Number(r.max)||100);isFinite(i)&&(u.volume=Math.max(0,Math.
min(1,i)))}var b=document.querySelector(".radio-control-volume button");if(b){var A=String(b.getAttribute("aria-label")||b.getAttribute("title")||"").toLowerCase();u.muted=!!A&&!/^(silenciar|mute)/.test(A)}}}function e(r){
var i=r.closest&&r.closest(".dropdown");if(i){var b=i.querySelector(".dropdown-toggle"),A=i.querySelector(".dropdown-menu");b&&(b.classList.remove("show"),b.setAttribute("aria-expanded","false")),A&&A.classList.remove("s\
how")}}var n={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function o(){var r=document.
documentElement,i=h&&p!=="tap";r.classList.toggle("af-sonando",i),r.classList.toggle("af-ocupado",i&&p!=="playing");var b=document.querySelector(".radio-control-play-button");if(b){var A=i?"Pausar la radio":"Escuchar la \
radio",ie=i?p==="playing"?"Detener":p==="offline"?"Sin internet":p==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";b.getAttribute("data-af")!==ie&&b.setAttribute("data-af",ie),b.getAttribute("aria-label")!==A&&
(b.setAttribute("aria-label",A),b.setAttribute("title",A))}var K=document.getElementById("af-estado"),Xe=document.querySelector(".radio-controls");if(!K&&Xe&&(K=G('<p id="af-estado" role="status" aria-live="polite" hidde\
n></p>'),Xe.insertAdjacentElement("afterend",K)),K){var ot=h?p==="reconnecting"?s>2?"Se cortó la señal · reconectando sola (intento "+s+")…":"Se cortó la señal · volviendo a conectar…":n[p]||"":"";K.textContent!==
ot&&(K.textContent=ot),K.hidden=!ot}var qe=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(qe&&qe.firstChild&&qe.firstChild.nodeType===3){var bt=N==="ligero"?"Ahorra datos":"Calidad normal";qe.
firstChild.nodeValue!==bt&&(qe.firstChild.nodeValue=bt)}}function f(){document.addEventListener("click",function(i){var b=i.target;if(!(!b||!b.closest)){if(b.closest(".radio-control-play-button")){i.preventDefault(),i.stopImmediatePropagation(),
Z();return}var A=b.closest(".radio-control-select-stream .dropdown-item");if(A){i.preventDefault(),i.stopImmediatePropagation(),P(/ahorra|ligero|64\s?kbps|\.aac/i.test(A.textContent||"")?"ligero":"normal"),e(A),o();return}
b.closest(".radio-control-volume button")&&setTimeout(we,0)}},!0),document.addEventListener("input",function(i){i.target&&i.target.closest&&i.target.closest(".radio-control-volume-slider")&&we()},!0),window.addEventListener(
"online",function(){h&&p!=="playing"&&(s=Math.max(s,1),oe())}),window.addEventListener("offline",function(){h&&p!=="playing"&&(clearTimeout(g),g=0,B("offline"))});function r(){document.hidden||!h||(p==="reconnecting"||p===
"offline"||u&&u.paused&&p!=="tap"||(p==="playing"||p==="buffering")&&Date.now()-j>a)&&(s=Math.max(s,1),oe())}document.addEventListener("visibilitychange",r),window.addEventListener("pageshow",r),window.addEventListener("\
focus",r),q.push(function(){o(),ee.actualizar()})}return{instalar:f,play:M,pause:R,toggle:Z,pintar:o,ponerCalidad:P,estado:function(){return p},sonando:function(){return h&&p!=="tap"},calidad:function(){return N},_audio:function(){
return u},_intento:function(){return s}}})();function de(t){return String(t||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var ee=(function(){var t="mediaSession"in navigator?navigator.mediaSession:null,a="",c=null,v=0;function y(){if(!t)return;function s(m,g){
try{t.setActionHandler(m,g)}catch{}}s("play",function(){I.play()}),s("pause",function(){I.pause()}),s("stop",function(){I.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(m){
s(m,null)})}function u(){var s=Me();return c&&(!s.title||c.at>Date.now()-3e4)&&(s={title:c.title||s.title,artist:c.artist||s.artist,art:c.art||s.art}),s}function h(){if(t){var s=u(),m=de(s.title)||d.station,g=de(s.artist)||
(s.title?d.station:d.tagline),k=s.art||d.logo,L=m+"|"+g+"|"+k,x=t.metadata,j=!!x&&x.title===m&&x.artist===g&&!!x.artwork&&x.artwork.length===6;if((L!==a||!j)&&typeof window.MediaMetadata=="function")try{t.metadata=new window.
MediaMetadata({title:m,artist:g,album:d.station,artwork:[96,128,192,256,384,512].map(function(z){return{src:k,sizes:z+"x"+z}})}),a=L}catch{}try{t.playbackState=I.sonando()?"playing":I.estado()==="idle"?"none":"paused"}catch{}
clearTimeout(v),I.sonando()&&(v=setTimeout(p,2e4))}}function p(){!window.fetch||!I.sonando()||fetch("/api/nowplaying/"+d.shortcode,{cache:"no-store"}).then(function(s){return s.json()}).then(function(s){var m=s&&s.now_playing&&
s.now_playing.song;m&&(c={title:m.title||m.text||"",artist:m.artist||"",art:m.art||"",at:Date.now()})}).catch(function(){}).then(h)}return{manejar:y,actualizar:h,consultar:p}})();!ae&&!ve&&I.instalar(),window.__afRadio=I;
function Ke(){var t=navigator.userAgent;return/iPhone|iPad|iPod/i.test(t)?"ios":/Android/i.test(t)?"android":"desktop"}var Ie='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="r\
ound" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',je=(function(){var t=0;function a(s){var m=String(s.title||s.name||"").
trim();return s.type==="streamer"?/@/.test(m)||!m?"Programa en vivo":m:/pr[eé]dica/i.test(m)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(m)?"Adoración y ministración":/alabanza|coros/i.test(m)?"Alabanza y coros":
m}function c(s){return new Date(s).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function v(s){var m=new Date(s),g=new Date,k=new Date(Date.now()+864e5);return m.toDateString()===
g.toDateString()?"Hoy":m.toDateString()===k.toDateString()?"Mañana":m.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(L){return L.toUpperCase()})}function y(s){var m=[];return s.slice().sort(function(g,k){
return g.start_timestamp-k.start_timestamp}).forEach(function(g){var k=g.start_timestamp*1e3,L=Math.ceil(g.end_timestamp/300)*3e5,x=a(g),j=m[m.length-1];if(j&&j.n===x&&k<=j.f+6e4){j.f=Math.max(j.f,L);return}m.push({n:x,a:k,
f:L,vivo:g.type==="streamer"})}),m}function u(s){var m=document.getElementById("af-prog-lista"),g=Date.now(),k="";m&&(m.textContent="",y(s).filter(function(L){return L.f>g}).forEach(function(L){var x=L.a<=g+6e4,j=x?"Ahor\
a":v(L.a);if(j!==k){var z=document.createElement("li");z.className="af-dia",z.textContent=j,m.appendChild(z),k=j}var J=document.createElement("li"),N=document.createElement("b"),q=document.createElement("span");if(J.className=
"af-bloque"+(x?" on":"")+(L.vivo?" vivo":""),N.textContent=L.n,q.textContent=(x?"Hasta las ":c(L.a)+" a ")+c(L.f),J.appendChild(N),J.appendChild(q),x){var Re=document.createElement("i");Re.style.width=Math.min(100,Math.max(
3,(g-L.a)/(L.f-L.a)*100))+"%",J.appendChild(Re)}m.appendChild(J)}),m.children.length||h("Música cristiana las 24 horas."))}function h(s){var m=document.getElementById("af-prog-lista");if(m){m.textContent="";var g=document.
createElement("li");g.className="af-dia",g.textContent=s,m.appendChild(g)}}function p(){be("af-prog"),!(Date.now()-t<6e4)&&(t||h("Buscando la programación…"),fetch("/api/station/"+d.shortcode+"/schedule?rows=60",{cache:"\
no-store"}).then(function(s){return s.ok?s.json():Promise.reject()}).then(function(s){t=Date.now(),u(s)}).catch(function(){t=0,h("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:p}})(),V='\
<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono\
</p><ol id="af-prog-lista"></ol></div></div>';function De(){if(!(ae||lt||document.getElementById("af-hero"))){var t=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(w){et(),setInterval(
function(){I.pintar(),ee.actualizar()},1500);return}if(Ce){Tt({CFG:d,letras:vt("chico"),donde:t,limpiarTitulo:de,movil:F});return}t.insertAdjacentElement("afterbegin",G(He)),document.body.appendChild(G(V)),X&&document.getElementById(
"af-hero").appendChild(G('<a id="af-volver" href="/public/'+d.shortcode+'">Volver a la radio</a>')),document.body.appendChild(G(he)),document.body.appendChild(G(_e)),document.body.appendChild(G(se)),document.body.appendChild(
G(Le)),Q||document.body.appendChild(G(ce)),le.mount(document.getElementById("af-firetext")),O.mount(document.getElementById("af-viz-mount")),H||O.play();var a=Ke(),c=document.querySelector('.af-tab[data-tab="'+a+'"]'),v=document.
querySelector('.af-pane[data-pane="'+a+'"]');if(c&&c.classList.add("active"),v&&v.classList.add("active"),Be(),et(),pt(),!Q&&location.hash==="#juegos"&&location.hostname===d.officialHost){try{history.replaceState(history.
state,"",location.pathname+location.search)}catch{}Pe.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}je.abrir()}if(!Q&&location.hash==="#ins\
talar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Je||be("af-inst")}}}function Me(){function t(v){var y=document.querySelector(v);return y?(y.innerText||"").trim():""}var a=document.
querySelector("img.album_art"),c=t(".now-playing-title");return c===rt&&(c=""),{title:c,artist:t(".now-playing-artist"),art:a?a.src:""}}function Oe(){var t=Me();document.getElementById("af-np-art").src=t.art||"",document.
getElementById("af-np-title").textContent=t.title||"—",document.getElementById("af-np-artist").textContent=t.artist||""}function et(){ee.manejar(),ee.actualizar(),I.pintar()}function be(t){var a=document.getElementById(
t);a&&(t==="af-np"&&(Oe(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Oe,1500)),a.classList.add("show"),document.body.style.overflow="hidden")}function ge(t){var a=document.getElementById(t);
a&&(a.classList.remove("show"),document.body.style.overflow="",t==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function ue(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),
window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),be("af-inst")}function Be(){document.addEventListener("click",function(t){var a=t.target.closest&&t.target.closest("a.album-art");if(a){
t.preventDefault(),be("af-np");return}if(t.target.closest&&t.target.closest("#af-cta-install")){if(t.preventDefault(),Q){Se(d.radioUrl+"#instalar");return}ue();return}if(t.target.closest&&t.target.closest("#af-cta-share")){
t.preventDefault(),ut();return}if(t.target.closest&&t.target.closest("#af-cta-games")){if(t.preventDefault(),Ae(d.webGames))return;if(Q){Se(d.radioUrl+"#juegos");return}Pe.open();return}if(t.target.closest&&t.target.closest(
"#af-cta-ministry")&&Ae(d.webMinistry)){t.preventDefault();return}if(t.target.closest&&t.target.closest("#af-games-x")){t.preventDefault(),Pe.close(!0);return}if(t.target.closest&&t.target.closest("#af-games-play")){t.preventDefault();
var c=document.querySelector(".radio-control-play-button");c&&c.click(),setTimeout(Pe.sync,250);return}if(t.target.closest&&t.target.closest("#af-prog-chip")){t.preventDefault(),je.abrir();return}if(t.target.closest&&t.target.
closest("#af-timer-chip")){t.preventDefault();var v=document.getElementById("af-timer-cancel");v&&(v.hidden=!D.end),be("af-timer");return}var y=t.target.closest&&t.target.closest(".af-opt");if(y){We(parseInt(y.getAttribute(
"data-min"),10));return}if(t.target.closest&&t.target.closest("#af-timer-cancel")){te(!1);return}var u=t.target.getAttribute&&t.target.getAttribute("data-close");if(u){ge(u);return}if(t.target.classList&&t.target.classList.
contains("af-overlay")){ge(t.target.id);return}var h=t.target.getAttribute&&t.target.getAttribute("data-tab");if(h){document.querySelectorAll(".af-tab").forEach(function(s){s.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(s){s.classList.remove("active")}),t.target.classList.add("active");var p=document.querySelector('.af-pane[data-pane="'+h+'"]');p&&p.classList.add("active")}}),document.addEventListener("keydo\
wn",function(t){t.key==="Escape"&&(ge("af-np"),ge("af-inst"),ge("af-timer"))})}var Pe=(function(){var t=null,a=!1,c=0;function v(){if(t){var h=ft(),p=document.getElementById("af-games-play");p&&(p.classList.toggle("on",h),
p.setAttribute("aria-label",h?"Pausar la radio":"Seguir la radio"));var s=Me(),m=document.getElementById("af-games-np");m&&(m.querySelector("span").textContent=h?"La radio sigue sonando":"La radio está en pausa",m.querySelector(
"b").textContent=s.title?s.title+(s.artist?" · "+s.artist:""):"")}}function y(){if(location.hostname!==d.officialHost){location.href=d.radioUrl+"#juegos";return}if(t=t||document.getElementById("af-games"),!(!t||a)){var h=document.
getElementById("af-games-frame");if(!h.firstChild){var p=document.createElement("iframe");p.src=d.gamesUrl,p.title="Juegos del ministerio",p.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboar\
d-write"),p.setAttribute("allowfullscreen",""),h.appendChild(p)}t.hidden=!1,a=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}v(),clearInterval(c),c=setInterval(v,2e3)}}
function u(h){if(!(!t||!a)&&(t.hidden=!0,a=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(c),c=0,h))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener(
"popstate",function(){a&&u(!1)}),{open:y,close:u,sync:v}})(),Ue=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function Qe(){for(var t=document.querySelectorAll(
".radio-control-select-stream"),a=0;a<t.length;a++)for(var c=document.createTreeWalker(t[a],NodeFilter.SHOW_TEXT,null),v;v=c.nextNode();){var y=(v.nodeValue||"").trim();if(y){for(var u=0;u<Ue.length;u++)if(Ue[u][0].test(
y)){y!==Ue[u][1]&&(v.nodeValue=Ue[u][1]);break}}}}var st=0;function ne(t){var a=document.getElementById("af-toast");a&&(a.textContent=t,a.classList.add("show"),clearTimeout(st),st=setTimeout(function(){a.classList.remove(
"show")},3400))}function tt(){var t=d.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(d.shareUrl).then(function(){ne("Enlace copiado: "+t)},function(){
ne("Comparte: "+t)}):ne("Comparte: "+t)}function ut(){var t={title:d.station,text:"Escucha "+d.station+" en vivo, las 24 horas.",url:d.shareUrl};if(navigator.share){navigator.share(t).catch(function(a){(!a||a.name!=="Abo\
rtError")&&tt()});return}tt()}function ze(){var t=document.querySelector(".public-page .card .card-body.buttons");if(t){document.getElementById("af-next")||(t.insertAdjacentElement("afterbegin",G('<p id="af-next" hidden>\
<span>A continuación</span><b></b></p>')),Fe="",ct()),document.getElementById("af-timer-chip")||(t.appendChild(G('<button id="af-timer-chip" type="button">'+S+"<span>Temporizador</span></button>")),at()),document.getElementById(
"af-prog-chip")||t.appendChild(G('<button id="af-prog-chip" type="button">'+Ie+"<span>Programación</span></button>"));var a=t.querySelector('a:not([href$=".pls"]) span');a&&a.textContent!=="Historial"&&(a.textContent="H\
istorial")}}var Fe="";function ct(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+d.shortcode,{cache:"no-store"}).then(function(t){return t.json()}).then(function(t){$e.poner(t);var a=t&&!(t.live&&t.live.is_live)&&
t.playing_next&&t.playing_next.song,c=document.getElementById("af-next");if(c){var v=a?a.title?a.title+(a.artist?" · "+a.artist:""):a.text||"":"";v&&v!==Fe&&(c.querySelector("b").textContent=v,Fe=v),c.hidden=!v}}).catch(
function(){})}var $e=(function(){var t="";function a(c){var v=c&&c.live&&c.live.is_live,y=v&&c.now_playing&&c.now_playing.song||{},u=v&&!/@/.test(c.live.streamer_name||"")?de(c.live.streamer_name):"",h=v?de(y.title):"",p=v?
de(y.artist):"";(/^en vivo\b/i.test(h)||h===d.station)&&(h="");var s=v?"v|"+u+"|"+h+"|"+p:"";if(s!==t){t=s,document.documentElement.classList.toggle("af-envivo",!!v);var m=document.querySelector("#af-live b"),g=document.
getElementById("af-envivo"),k=document.querySelector(".af-np-live b");if(m&&(m.textContent=v?"EN VIVO AHORA":"AL AIRE · 24/7"),k&&(k.textContent=v?"EN VIVO AHORA":"AL AIRE"),g&&(g.textContent="",g.hidden=!v,v)){var L=document.
createElement("b");L.textContent=h||"Estamos en vivo",g.appendChild(L);var x=p||u;if(x){var j=document.createElement("span");j.textContent="con "+x,g.appendChild(j)}}document.title=v?"● En vivo: "+(h||u||p||d.station):
d.title}}return{poner:a}})();(function(){if(ae||ve||!window.fetch)return;var t=Date.now(),a=!1;function c(){return!I.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("a\
f-games-open")}function v(){a&&c()&&!document.hidden&&(a=!1,location.reload())}function y(u){if(!document.hidden){if(a){v();return}Date.now()-t<u||(t=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).
then(function(h){return h.ok?h.text():""}).then(function(h){var p=/__afVersion\s*=\s*["']([^"']+)["']/.exec(h);p&&p[1]!==window.__afVersion&&(a=!0,v())}).catch(function(){}))}}document.addEventListener("visibilitychange",
function(){y(20*6e4)}),window.addEventListener("pageshow",function(u){y(u.persisted?6e4:20*6e4)}),window.__afMirarVersion=y})();var D={end:0,iv:0};function ft(){return I.sonando()}function dt(){for(var t=document.querySelectorAll(
"audio"),a=0;a<t.length;a++){var c=t[a];if(c.getAttribute("src")){var v=!c.paused;try{c.pause()}catch{}c.removeAttribute("src");try{c.load()}catch{}v&&!I.sonando()&&I.play()}}}function fe(){I.sonando()&&I.pause()}function mt(t){
return(t<10?"0":"")+t}function Ge(t){return t<60?t+" min":Math.floor(t/60)+" h"+(t%60?" "+t%60:"")}function at(){var t=document.getElementById("af-timer-chip");if(t){var a=t.querySelector("span"),c=D.end-Date.now();if(!D.
end||c<=0){a.textContent="Temporizador",t.classList.remove("on"),t.setAttribute("aria-label","Temporizador para apagar la radio");return}var v=Math.floor(c/6e4),y=Math.floor(c%6e4/1e3);a.textContent="Se apaga en "+v+":"+
mt(y),t.classList.add("on"),t.setAttribute("aria-label","La radio se apaga en "+(v+1)+" minutos. Toca para cambiarlo")}}function Ze(){if(D.end&&Date.now()>=D.end){te(!0),fe(),ne("La radio se apagó. ¡Que descanses!");return}
at()}function We(t){t&&(D.end=Date.now()+t*6e4,clearInterval(D.iv),D.iv=setInterval(Ze,1e3),at(),ge("af-timer"),ne("La radio se apagará en "+Ge(t)+"."))}function te(t){D.end=0,clearInterval(D.iv),D.iv=0,at(),t||(ge("af-\
timer"),ne("Temporizador quitado."))}function pt(){Qe(),ze();var t=!1,a=new MutationObserver(function(){t||(t=!0,setTimeout(function(){t=!1,Qe(),ze(),dt(),I.pintar(),ee.actualizar()},60))});a.observe(document.querySelector(
".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(ct,3e4),window.addEventListener("pageshow",Ze),window.addEventListener("focus",Ze)}document.addEventListener("visibilitychange",function(){
ae||ve||(document.hidden?(le.pause(),O.pause()):(le.play(),H||O.play(),ct(),Ze()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",De):De()})();})();