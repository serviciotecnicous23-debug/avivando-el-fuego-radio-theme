/* AVIVANDO EL FUEGO · Radio · v25 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var _t=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function jt(){let u=document.createElement("canvas");u.width=1408,u.height=704;let H=u.getContext("2d");H.fillStyle="#fff";for(let G of _t)H.save(),H.translate(
G.x,G.y),H.scale(G.e,G.e),H.fill(new Path2D(G.d)),H.restore();return u}function Ct(u){return'<svg class="af-letras" viewBox="'+(u==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+u+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+_t.map(G=>'<path \
fill="url(#af-g-'+u+')" transform="translate('+G.x+" "+G.y+") scale("+G.e+')" d="'+G.d+'"/>').join("")+"</svg>"}var vt="audio/webm;codecs=opus",Dt=[1e3,2e3,4e3,8e3,15e3],Vt=600*1e3,Pt=1600,qt=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Se={mic:'<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11.5a7 7 0 0 0 \
14 0M12 18.5V22M8.5 22h7"/></svg>',micno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10V5.500a3 3 0 0 0-5.\
900-.8M9 9.500v2a3 3 0 0 0 4.600 2.500M5 11.500a7 7 0 0 0 11 5.700M19 11.500a7 7 0 0 1-.6 2.800M12 18.500V22M8.500 22h7M3.500 3l17 18"/></svg>',atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-wid\
th="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.2\
00.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg>',pausa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.50\
0" y="5" width="4" height="14" rx="1.200"/></svg>',sigue:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5.500v13l9-6.500zM16 5h2.600v14H16z"/></svg>',quitar:'<svg viewBox="0 0 24 24" fill="n\
one" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',ojo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" strok\
e-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>',gente:'<svg viewBox="0 \
0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.800" y="13.500" width="4.400" height="6.50\
0" rx="2"/><rect x="16.800" y="13.500" width="4.400" height="6.500" rx="2"/></svg>'},Nt=u=>{u=Math.max(0,Math.floor(u));let H=Math.floor(u/3600),G=Math.floor(u/60)%60,le=u%60;return(H?H+":":"")+String(G).padStart(2,"0")+
":"+String(le).padStart(2,"0")},Ht=u=>(u/1048576<10?(u/1048576).toFixed(1).replace(".",","):Math.round(u/1048576))+" MB",Ot=(u,H)=>`
<div id="cb" data-fase="lista">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${H.shortcode}" aria-label="Volver a la radio">${Se.atras}</a>
    <div class="cb-marca">${u}<h1>Cabina</h1></div>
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
">${Se.ojo}</button></span></label>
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
          <div class="cb-toca"><button type="button" class="cb-redondo" id="cb-m-play" aria-label="Tocar">${Se.play}</button><p id="cb-m-que"></p><button type="button" class="cb-redondo" id="cb-m-sigue" aria-label="La si\
guiente">${Se.sigue}</button></div>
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
</div>`,Bt=u=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${u.officialHost}</dd><dt>Puerto</dt><dd>${u.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function Rt({CFG:u,letras:H,donde:G,limpiarTitulo:le,movil:O}){let ht=document.getElementById("webdj-original");ht&&(ht.hidden=!0);let be=document.getElementById("footer");be&&(be.hidden=!0);let bt=document.
createElement("div");bt.innerHTML=Ot(H,u).trim(),G.insertAdjacentElement("afterbegin",bt.firstChild);let Ne=document.getElementById("cb"),i=e=>document.getElementById("cb-"+e),E={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{E=Object.assign(E,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in E&&(O?E.microfono=E.mic:E.mic&&E.vol>130&&(E.vol=100),delete E.mic);let Y=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(E))}catch{}},y="lista",Z=!1,z=0,it=0,Re=0,xe=0,Ve=0,se=!1,B=null,W=null,qe=!1,X=null,Ce=null,rt=null,k=null,We,ge,He,ce,ke,de,j,ue,te,lt,Oe,Be,P=null,Ie=null,ye=!1,Ue=!1,Xe,
J=E.microfono||"",we=0,fe=0,_e=!1,ze=!1,Je="",st=0,ct=new Set,ae=new Float32Array(1024);function Ye(){if(!k){k=new(window.AudioContext||window.webkitAudioContext);let e=o=>{let l=k.createGain();return l.gain.value=o,l};We=
e(1),ge=k.createDynamicsCompressor(),ge.threshold.value=-3,ge.knee.value=0,ge.ratio.value=20,ge.attack.value=.002,ge.release.value=.2,He=k.createMediaStreamDestination();try{He.channelCount=2}catch{}We.connect(ge),ge.connect(
He),ce=e(E.vol/100),j=e(1),te=e(0),ke=k.createBiquadFilter(),ke.type="highpass",ke.frequency.value=80,de=k.createDynamicsCompressor(),de.threshold.value=-26,de.knee.value=14,de.ratio.value=3,de.attack.value=.005,de.release.
value=.25,ue=k.createAnalyser(),ue.fftSize=1024,Be=k.createAnalyser(),Be.fftSize=256,Be.smoothingTimeConstant=.72,ce.connect(ue),ce.connect(Be),j.connect(We),j.connect(te),te.connect(k.destination),Et(),lt=e(.6),Oe=e(1),
lt.connect(Oe),Oe.connect(We),Oe.connect(k.destination);let a=k.createConstantSource();a.offset.value=0,a.connect(We),a.start()}return k.state!=="running"&&k.resume().catch(()=>{}),k}function Et(){if(k){try{ce.disconnect(
ke)}catch{}try{ce.disconnect(j)}catch{}ke.disconnect(),de.disconnect(),E.modo==="mesa"?ce.connect(j):(ce.connect(ke),ke.connect(de),de.connect(j))}}let ne=(e,a,o=.02)=>{k&&e.gain.setTargetAtTime(a,k.currentTime,o)};async function me(){
if(ye)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return q("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;ye=!0,Ye(),r(),_e||q("Abriendo el m\
icrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let e=setTimeout(()=>{ye=!1,r(),q("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entr\
a otra vez.","mal")},9e3),a=E.modo!=="mesa",o={echoCancellation:a,noiseSuppression:a,autoGainControl:a,channelCount:{ideal:a?1:2}};await gt();let l=yt();l?o.deviceId={exact:l.id}:J&&(o.deviceId={exact:J});try{let b;try{b=
await navigator.mediaDevices.getUserMedia({audio:o})}catch(C){if(!o.deviceId||!/NotFound|Overconstrained/.test(C.name))throw C;J="",delete o.deviceId,b=await navigator.mediaDevices.getUserMedia({audio:o})}return!O&&!o.deviceId&&
(await gt(),l=yt(),l&&K(b.getAudioTracks()[0].label)!==l.n&&(b.getTracks().forEach(C=>C.stop()),b=await navigator.mediaDevices.getUserMedia({audio:Object.assign(o,{deviceId:{exact:l.id}})}))),Ke(),P=b,Ie=k.createMediaStreamSource(
b),Ie.connect(ce),Xe=k.createAnalyser(),Xe.fftSize=1024,Ie.connect(Xe),we=Date.now(),fe=0,b.getAudioTracks()[0].addEventListener("ended",()=>{P===b&&(Ke(),q("El micrófono se desconectó. Conéctalo y toca el círculo.",
"mal"),r(),y!=="lista"&&At())}),ft=Date.now(),et=-99,Ue=!1,await wt(),!0}catch(b){let g=b&&b.name;return q(g==="NotAllowedError"||g==="SecurityError"?O?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la di\
rección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":g==="NotFoundError"?"No encuentro ning\
ún micrófono. Conecta uno y vuelve a tocar.":g==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),
!1}finally{clearTimeout(e),ye=!1,r()}}function Ke(){if(Ie){try{Ie.disconnect()}catch{}Ie=null}if(P){let e=P;P=null,e.getTracks().forEach(a=>a.stop())}}function At(){setTimeout(()=>{!P&&y!=="lista"&&me().then(e=>{e||At()})},
2500)}let K=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),Ee=[];async function gt(){let e=[];try{e=(await navigator.
mediaDevices.enumerateDevices()).filter(o=>o.kind==="audioinput"&&o.label)}catch{}let a=e.find(o=>o.deviceId==="default");Ee=e.filter(o=>o.deviceId&&!/^(default|communications)$/.test(o.deviceId)).map(o=>({id:o.deviceId,
n:K(o.label),raro:qt.test(o.label),equipo:!!a&&a.label.endsWith(o.label)})),Ee.sort((o,l)=>o.raro-l.raro||l.equipo-o.equipo)}let yt=()=>Ee.find(e=>e.id===J)||(O?null:Ee[0])||null;async function wt(){if(await gt(),!Ee.length)
return;let e=i("cual");e.textContent="";let a=(l,b)=>{let g=document.createElement("option");g.value=l,g.textContent=b,e.appendChild(g)};O&&a("","El de este equipo"),Ee.forEach(l=>a(l.id,l.n+(l.equipo?" (el de este equip\
o)":l.raro?" · programa, no micrófono":"")));let o=P&&!O&&Ee.find(l=>l.n===Tt());e.value=(o||yt()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("d\
evicechange",()=>{wt()});let Tt=()=>P?K(P.getAudioTracks()[0].label):"",dt=e=>{Je=e,st=Date.now()+7e3,q(e,"ojo")};async function ut(){if(_e||O||y!=="lista")return;_e=!0;let e=Tt(),a=J;ct.add(e),q(`«${e}» no da sonido. P\
ruebo otro micrófono…`,"ojo");let o=new Set([e]);for(let{id:l,n:b}of Ee.slice())if(!(o.has(b)||!P||y!=="lista")&&(o.add(b),J=l,!!await me())){for(let g=0;g<14&&!fe;g++)await new Promise(C=>setTimeout(C,100));if(fe){_e=
!1,dt(`«${e}» no da sonido, así que puse «${b}». Habla para probarlo.`);return}ct.add(b)}P&&y==="lista"&&(J=a,await me()),_e=!1,ze=!0}let et=-99,ft=0,Lt=0,t=0,n=0,s=()=>{ue.getFloatTimeDomainData(ae);let e=0,a=0;for(let o of ae){
e+=o*o;let l=Math.abs(o);l>a&&(a=l)}return a>.985&&(Lt=Date.now()),10*Math.log10(e/ae.length+1e-10)};setInterval(()=>{if(!k||!P)return;let e=Date.now(),a=s();Xe.getFloatTimeDomainData(ae);for(let l of ae)if(l>1e-5||l<-1e-5){
!fe&&E.microfono!==J&&(E.microfono=J,Y()),fe=e;break}let o=e-Math.max(fe,we);!fe&&o>1500&&!ze&&!_e&&!O&&y==="lista"&&ut(),et=Math.max(et-1.1,a),a>-52&&(ft=e),a>-38&&(t=e,Ue=!0),A.audio&&E.baja!==!1&&ne(Oe,!Z&&e-t<900?.18:
1,!Z&&e-t<900?.09:.5),!(v||ye||_e||e-n<700)&&(n=e,Z?q(e-t<600&&y!=="lista"?"Estás hablando con el micrófono apagado: no te oyen.":"Micrófono apagado. Tócalo para que te oigan.","ojo"):o>2500&&!(O&&fe)?q(fe?"No entra \
nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del\
 todo y vuelve a abrirlo.","mal"):e<st&&!Ue?q(Je,"ojo"):e-ft>3500?q(y==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, to\
do va bien.","ojo"):e-Lt<1800?q("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):et<-34?q("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):y==="volviendo"?q("Tu micrófono está li\
sto: en cuanto vuelva la conexión te oyen.","ojo"):q(y==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let p=i("fuego"),m=p.getContext("2d"),S=new Uint8Array(128),L=window.matchMedia&&
matchMedia("(prefers-reduced-motion: reduce)").matches,T=0,c=0,f=new Float32Array(72);function d(){let e=p.clientWidth||260,a=Math.min(window.devicePixelRatio||1,2);T=e,p.width=p.height=Math.round(e*a),m.setTransform(a,0,
0,a,0,0)}function M(e){if(requestAnimationFrame(M),document.hidden||e-c<32)return;c=e,(!T||p.clientWidth!==T)&&d();let a=T/2,o=T*.315,l=!!(k&&P),b=y==="aire";l&&Be.getByteFrequencyData(S),m.clearRect(0,0,T,T),m.lineCap="\
round";for(let g=0;g<72;g++){let C=Math.abs((g+36)%72-36)/36,I=l?Math.pow(S[2+Math.floor(C*58)]/255,1.5):0,Pe=L?.05:.05+.035*Math.sin(e/700+g*.7);f[g]+=(Math.max(I,Pe)-f[g])*.38;let pt=g/72*Math.PI*2+Math.PI/2,St=3+f[g]*
T*.15,kt=Math.cos(pt),It=Math.sin(pt);m.strokeStyle=Z?"rgba(180,160,200,.35)":`hsla(${8+f[g]*42},100%,${46+f[g]*24}%,${l?.95:.4})`,m.lineWidth=T*.0135,m.beginPath(),m.moveTo(a+kt*o,a+It*o),m.lineTo(a+kt*(o+St),a+It*(o+St)),
m.stroke()}if(b){let g=.5+.5*Math.sin(e/420);m.strokeStyle=`rgba(255,70,20,${.25+g*.35})`,m.lineWidth=2,m.beginPath(),m.arc(a,a,o-5,0,7),m.stroke()}}requestAnimationFrame(M);let v=null,w=null;function R(){if(v||y!=="list\
a")return;if(w){w.pause(),w=null,r();return}if(!P||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(vt)?vt:"",a=new MediaRecorder(He.stream,e?{mimeType:e}:{}),o=[];v=a;let l=6,b=i("grabarme"),g=()=>{b.textContent=
l?"Habla ahora… "+l:"Un momento…",q("Grabando tu prueba. Solo la oyes tú.","bien"),l-- >0?setTimeout(g,1e3):a.stop()};a.ondataavailable=C=>{C.data.size&&o.push(C.data)},a.onstop=()=>{v=null;let C=URL.createObjectURL(
new Blob(o,{type:a.mimeType})),I=new Audio(C);w=I,I.onended=I.onpause=()=>{URL.revokeObjectURL(C),w===I&&(w=null),r()},I.play().catch(()=>{w=null,r()}),r()},a.start(),g()}let D=()=>(location.protocol==="https:"?"wss://":
"ws://")+location.host+"/webdj/"+u.shortcode+"/",Q=(e,a)=>JSON.stringify({type:"hello",data:{mime:vt,user:e.u,password:e.p,audio:{channels:2,bitrate:a}}});function U(e,a){let o=String(e&&e.reason||"");return/auth/i.test(
o)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(o)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(o)?{t:"Ya \
hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:a?"La emisora cortó la conexión"+(o?" («"+o+"»)":"")+". Vuelve a intentar.":"No se pudo \
llegar a la emisora. Revisa el internet y vuelve a intentar."}}let V=()=>{let e=i("usuario").value.trim(),a=i("clave").value;return e&&a?{u:e,p:a}:null};function oe(){let e=V();if(!e)return Me("Escribe tu usuario y tu cl\
ave de locutor.","mal"),Promise.resolve(!1);let a=i("comprobar");return a.disabled=!0,a.textContent="Comprobando…",Me(""),new Promise(o=>{let l=!1,b=!1,g=0,C=(Pe,pt,St)=>{b||(b=!0,clearTimeout(g),a.disabled=!1,a.textContent=
"Comprobar la clave",qe=Pe,Me(pt,St),Pe&&pe(e),r(),o(Pe))},I;try{I=new WebSocket(D(),"webcast")}catch{C(!1,"No se pudo llegar a la emisora.","mal");return}g=setTimeout(()=>{try{I.close()}catch{}C(!1,"La emisora no contes\
ta. Vuelve a intentar.","mal")},9e3),I.onopen=()=>{l=!0,I.send(Q(e,128)),setTimeout(()=>{I.readyState===1&&(C(!0,"Clave correcta. No salió nada al aire.","bien"),I.close(1e3))},Pt)},I.onclose=Pe=>{let pt=U(Pe,l);C(!1,pt.
t,"mal")}})}function pe(e){if(E.usuario=e.u,Y(),qe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).
catch(()=>{})}catch{}}async function tt(){if(y!=="lista")return Fe();if(re(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(vt))return re(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o \
más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(Ye(),!i("titulo").value.trim())return re("Ponle nombre a tu programa.","titulo");if(!V())return re(
"Falta tu clave de locutor.",i("usuario").value.trim()?"clave":"usuario");if(!P&&!await me())return re("Primero hay que abrir el micrófono.");if(w&&w.pause(),X&&X.live&&X.live.is_live&&(await ee(),X&&X.live&&X.live.is_live))
return re("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Ue?Qe():Ae()}function Ae(){let e=0,a=o=>()=>{clearInterval(e),he(),o()};De("Di unas palabras","<p>Todavía no entra tu voz p\
or el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",a(()=>re("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",a(Qe)]]),e=setInterval(
()=>{i("hoja").hidden?clearInterval(e):Ue&&a(Qe)()},150)}let Te=0;function Qe(){let e=3;y="conectando",r(),window.scrollTo(0,0),De("Sales al aire en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Respira. En cuanto llegue\
 a cero te escuchan.</p>',[["Todavía no",()=>{clearTimeout(Te),y="lista",he(),r()}]]);let a=()=>{let o=i("cuenta");if(o&&(o.textContent=e),e-- >0){Te=setTimeout(a,1e3);return}ot=i("mic"),he(),W=V(),z=0,it=0,Re=0,Ve=0,se=
!1,at()};a()}function at(){clearTimeout(xe),xe=0;let e=Number(E.kbps)||128,a={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};B=a,r();try{a.ws=new WebSocket(D(),"webcast")}catch{return ve(a,null)}let o=setTimeout(()=>{if(!a.
abierto){try{a.ws.close()}catch{}ve(a,null)}},12e3);a.ws.onopen=()=>{if(clearTimeout(o),a.abierto=!0,B!==a){a.ws.close(1e3);return}a.ws.send(Q(W,e)),a.rec=new MediaRecorder(He.stream,{mimeType:vt,audioBitsPerSecond:e*1e3}),
a.rec.ondataavailable=l=>{l.data.size&&a.ws.readyState===1&&a.ws.send(l.data)},a.rec.start(1e3),setTimeout(()=>{B===a&&a.ws.readyState===1&&Le(a)},Pt)},a.ws.onclose=l=>{clearTimeout(o),ve(a,l)}}function Le(e){e.seguro=!0;
let a=y==="volviendo";if(y="aire",Re=0,z||(z=Date.now()),pe(W),Me(""),je(),!a){$(),_();try{history.pushState({afCabina:1},"")}catch{}}Mt(),r(),setTimeout(ee,4e3)}function ve(e,a){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.
state!=="inactive")try{e.rec.stop()}catch{}if(B!==e)return;B=null;let o=U(a,e.abierto);if(!z||o.clave){F(!!z?o.t:""),o.clave&&(qe=!1,Me(o.t,"mal")),re(o.t,o.clave?"clave":"");return}if(y="volviendo",se=!1,Re||(Re=Date.now(),
it=0),Date.now()-Re>Vt){F("Se perdió la conexión y no se pudo volver.");return}xe=setTimeout(at,Dt[Math.min(it++,Dt.length-1)]),r()}window.addEventListener("online",()=>{y==="volviendo"&&!B&&(clearTimeout(xe),at())});function Fe(){
if(y==="conectando"){F("");return}De("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",he],["Sí, terminar",()=>{he(),F("fin")},"fuerte"]])}function F(e){clearTimeout(xe),
clearTimeout(Te),xe=0;let a=z?(Date.now()-z)/1e3:0,o=B;if(B=null,W=null,o){if(o.fin=!0,o.rec&&o.rec.state!=="inactive")try{o.rec.stop()}catch{}try{o.ws.close(1e3)}catch{}}y="lista",z=0,Z=!1,k&&ne(j,1),Ce&&(Ce.release().catch(
()=>{}),Ce=null);let l=$e();try{history.state&&history.state.afCabina&&history.back()}catch{}r(),ee(),a&&l.then(b=>{rt=b,De(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La r\
adio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Nt(a)}</dd>${Ve?`<dt>Máximo de oyentes</dt><dd>${Ve}</dd>`:""}${b?`<dt>Tu copia</dt><dd>${Ht(b.peso)}</dd>`:""}</dl>`,(b?[["Descargar la\
 copia",()=>{let g=document.createElement("a");g.href=b.url,g.download=b.nombre,document.body.appendChild(g),g.click(),g.remove()},"queda"]]:[]).concat([["Listo",he,"fuerte"]]))})}function je(){let e=i("titulo").value.trim(),
a=i("habla").value.trim();E.titulo=e,E.habla=a,Y(),B&&B.ws&&B.ws.readyState===1&&B.ws.send(JSON.stringify({type:"metadata",data:{title:e||"En vivo",artist:a||u.station}}))}function _(){let e=i("titulo").value.trim(),a=i(
"habla").value.trim();e&&(E.recientes=[{t:e,h:a}].concat((E.recientes||[]).filter(o=>o.t!==e)).slice(0,5),Y(),N())}function N(){let e=i("recientes"),a=(E.recientes||[]).filter(o=>o.t!==i("titulo").value.trim());e.textContent=
"",e.hidden=!a.length||y!=="lista",a.forEach(o=>{let l=document.createElement("button");l.type="button",l.textContent=o.t,l.onclick=()=>{i("titulo").value=o.t,i("habla").value=o.h||"",E.titulo=o.t,E.habla=o.h||"",Y(),N()},
e.appendChild(l)})}let x=null;function $(){if(E.copia)try{let e=new MediaRecorder(He.stream,{mimeType:vt,audioBitsPerSecond:128e3}),a=[];e.ondataavailable=o=>{o.data.size&&a.push(o.data)},e.start(5e3),x={r:e,partes:a,t:i(
"titulo").value.trim(),d:new Date}}catch{x=null}}function $e(){let e=x;return x=null,e?(rt&&(URL.revokeObjectURL(rt.url),rt=null),new Promise(a=>{let o=()=>{let l=new Blob(e.partes,{type:"audio/webm"}),b=e.d,g=C=>String(
C).padStart(2,"0");a(l.size?{url:URL.createObjectURL(l),peso:l.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+b.getFullYear()+"-"+g(b.getMonth()+1)+"-"+g(b.getDate())+" "+g(b.getHours())+"."+g(b.getMinutes())+
".webm"}:null)};if(e.r.state==="inactive")o();else{e.r.onstop=o;try{e.r.stop()}catch{o()}}})):Promise.resolve(null)}let Ge=0;function ee(){return clearTimeout(Ge),fetch("/api/nowplaying/"+u.shortcode,{cache:"no-store"}).
then(e=>e.ok?e.json():Promise.reject()).then(e=>{X=e;let a=e.listeners&&e.listeners.current||0,o=!!(e.live&&e.live.is_live);y==="aire"&&(Ve=Math.max(Ve,a),o&&(se=!0)),i("oyentes").innerHTML=Se.gente+" "+a+(a===1?" oyente":
" oyentes"),i("oyentes").hidden=!1,mt()}).catch(()=>{X=null,mt()}).then(()=>{Ge=setTimeout(ee,y==="aire"&&!se?4e3:12e3)})}function mt(){let e=X&&X.now_playing&&X.now_playing.song,a=i("suena");y==="aire"?a.textContent=se?
"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.":y==="volviendo"?a.textContent="Se cortó la conexión. Volviendo a entrar sola…":y==="conectando"?a.textContent="Ent\
rando a la emisora…":X?X.live&&X.live.is_live?a.textContent="Ahora mismo hay alguien al aire: "+(le(e&&e.title)||"programa en vivo"):a.textContent="Suena "+(le(e&&e.title)||"la programación"):a.textContent=navigator.onLine===
!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…"}async function Mt(){try{navigator.wakeLock&&y!=="lista"&&!Ce&&(Ce=await navigator.wakeLock.request("screen"),Ce.addEventListener("re\
lease",()=>{Ce=null}))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||(Mt(),k&&k.state!=="running"&&k.resume().catch(()=>{}),y==="lista"&&ee())}),window.addEventListener("beforeunload",e=>{(y===
"aire"||y==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(y==="aire"||y==="volviendo"){try{history.pushState({afCabina:1},"")}catch{}Fe()}});let A={audio:null,nodo:null,
lista:[],i:-1};function xt(e){for(let a of e)A.lista.push({f:a,t:a.name.replace(/\.[^.]+$/,"")});A.i<0&&A.lista.length&&(A.i=0),Ze()}function nt(e){let a=A.lista[e];if(a){if(Ye(),A.i=e,!A.audio){let o=A.audio=new Audio;A.
nodo=k.createMediaElementSource(o),A.nodo.connect(lt),o.onended=()=>A.i+1<A.lista.length?nt(A.i+1):Ze(),o.onplay=o.onpause=Ze,o.onerror=()=>{o.src&&(i("m-que").textContent="Esa canción no se puede tocar aquí.")}}a.u!==
A.audio.src&&(a.u||(a.u=URL.createObjectURL(a.f)),A.audio.src=a.u),A.audio.play().catch(()=>{}),Ze()}}function Ze(){let e=A.audio&&!A.audio.paused,a=A.lista[A.i];i("mesa").hidden=!A.lista.length,i("m-que").textContent=a?
a.t:"",i("m-play").innerHTML=e?Se.pausa:Se.play,i("m-play").setAttribute("aria-label",e?"Pausar la música":"Tocar la música");let o=i("lista");o.textContent="",A.lista.forEach((l,b)=>{let g=document.createElement("li"),
C=document.createElement("button"),I=document.createElement("button");C.type=I.type="button",C.textContent=l.t,C.className=b===A.i?"on":"",C.onclick=()=>nt(b),I.className="cb-x",I.innerHTML=Se.quitar,I.setAttribute("aria\
-label","Quitar "+l.t),I.onclick=()=>{b===A.i&&A.audio&&A.audio.pause(),l.u&&URL.revokeObjectURL(l.u),A.lista.splice(b,1),A.i>=b&&(A.i=Math.min(Math.max(A.i-(A.i>b?1:0),0),A.lista.length-1)),Ze()},g.append(C,I),o.appendChild(
g)})}let ie=(e,a)=>{e.textContent!==a&&(e.textContent=a)};function q(e,a){let o=i("dice");ie(o,e),o.dataset.tono=a||""}function Me(e,a){let o=i("entrada-dice");o.hidden=!e,ie(o,e),o.dataset.tono=a||""}function re(e,a){let o=i(
"falta");if(o.hidden=!e,ie(o,e),a){let l=i(a);l.scrollIntoView({block:"center",behavior:L?"auto":"smooth"}),setTimeout(()=>l.focus({preventScroll:!0}),L?0:350)}}let ot=null;function De(e,a,o){i("hoja").hidden&&(ot=document.
activeElement),i("hoja-t").textContent=e,i("hoja-c").innerHTML=a;let l=i("hoja-b");l.textContent="",(o||[["Entendido",he,"fuerte"]]).forEach(([b,g,C])=>{let I=document.createElement("button");I.type="button",I.textContent=
b,I.className=C==="fuerte"?"cb-fuerte":"cb-suave",I.onclick=g,l.appendChild(I)}),i("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),l.lastChild.focus({preventScroll:!0})}function he(){i("hoja").hidden=
!0,document.documentElement.classList.remove("cb-tapado"),ot&&ot.focus&&ot.focus({preventScroll:!0})}function r(){let e=y==="aire",a=e||y==="volviendo";Ne.dataset.fase=y,Ne.dataset.mic=P?Z?"mudo":"abierto":"cerrado",document.
documentElement.classList.toggle("cb-vivo",a),ie(i("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[y]),i("reloj").hidden=!a;let o=i("mic");o.querySelector(".cb-i").innerHTML=
P&&Z?Se.micno:Se.mic;let l=ye?"Abriendo…":P?a?Z?"Encender":"Silenciar":Z?"Encender":"Apagar":"Probar micrófono";ie(o.querySelector("b"),l),i("prueba").hidden=!P||y!=="lista",v||(i("grabarme").textContent=w?"Parar la p\
rueba":"Grabar 6 segundos y oírme");let b=i("aire");b.classList.toggle("cb-fin",y!=="lista"),ie(b.querySelector("b"),y==="lista"?"Salir al aire":y==="conectando"?"Cancelar":"Terminar"),ie(b.querySelector("small"),y==="l\
ista"?"Te escucharán en toda la radio":y==="conectando"?"Todavía no te oyen":"La radio sigue con su programación"),i("cambiar").hidden=!e,i("p-entrada").hidden=a,i("entrada-bien").hidden=!qe,["kbps","copia"].forEach(g=>{
i(g).disabled=a}),Ne.querySelectorAll("[data-modo]").forEach(g=>g.setAttribute("aria-pressed",String(g.dataset.modo===E.modo))),N(),mt(),document.title=a?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}setInterval(
()=>{z&&ie(i("reloj"),Nt((Date.now()-z)/1e3));let e=i("senal"),a=B&&B.ws?B.ws.bufferedAmount:0;if(e.hidden=y!=="aire",y==="aire"){let o=a>E.kbps*125*4;ie(e,o?"Internet lento: puede cortarse":"Conexión buena"),e.dataset.
tono=o?"mal":"bien"}},500);let h=()=>{Z=!Z,ne(j,Z?0:1),n=0,r()};i("mic").onclick=async()=>{if(!P){await me()&&q("Habla para probar: el fuego se mueve con tu voz.","bien");return}if(y==="lista"){Ke(),Z=!1,ne(j,1),ne(te,0),
i("oirme").setAttribute("aria-pressed","false"),q("Toca el micrófono para probarlo. Esto todavía no sale al aire."),r();return}h()},i("aire").onclick=tt,i("grabarme").onclick=R,i("oirme").onclick=e=>{let a=e.currentTarget.
getAttribute("aria-pressed")!=="true";e.currentTarget.setAttribute("aria-pressed",String(a)),ne(te,a?1:0)},i("entrada").addEventListener("submit",e=>{e.preventDefault(),oe()}),i("ver").onclick=e=>{let a=i("clave"),o=a.type===
"password";a.type=o?"text":"password",e.currentTarget.setAttribute("aria-pressed",String(o)),e.currentTarget.setAttribute("aria-label",o?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>i(e).addEventListener(
"input",()=>{qe=!1,i("entrada-bien").hidden=!0,Me(e==="usuario"&&/@/.test(i("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),re("")})),i("titulo").addEventListener("input",()=>{E.titulo=
i("titulo").value,Y(),re(""),N()}),i("habla").addEventListener("input",()=>{E.habla=i("habla").value,Y()}),i("cambiar").onclick=()=>{je(),_();let e=i("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cam\
biar lo que ven los oyentes"},1800)},i("cual").onchange=e=>{J=e.target.value,st=0,ze=ct.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),P&&me()},Ne.querySelectorAll(
"[data-modo]").forEach(e=>{e.onclick=()=>{E.modo=e.dataset.modo,Y(),Et(),r(),P&&me()}}),i("vol").oninput=e=>{E.vol=Number(e.target.value),Y(),k&&ne(ce,E.vol/100)},i("kbps").onchange=e=>{E.kbps=Number(e.target.value),Y()},
i("copia").onchange=e=>{E.copia=e.target.checked,Y()},i("archivos").onchange=e=>{xt(e.target.files),e.target.value=""},i("m-play").onclick=()=>{A.audio&&!A.audio.paused?A.audio.pause():nt(Math.max(A.i,0))},i("m-sigue").onclick=
()=>nt((A.i+1)%A.lista.length),i("m-vol").oninput=e=>{Ye(),ne(lt,Number(e.target.value)/100)},i("m-baja").onchange=e=>{E.baja=e.target.checked,Y(),!E.baja&&k&&ne(Oe,1)},Ne.addEventListener("click",e=>{let a=e.target.closest(
"[data-hoja]");if(a){let[o,l]=Bt(u)[a.dataset.hoja];De(o,l)}else e.target.id==="cb-hoja"&&y!=="conectando"&&he()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!i("hoja").hidden&&y!=="conectando"){he();return}
(e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&P&&y!=="lista"&&h()}),wt(),i("titulo").value=E.titulo||"",i("habla").value=E.habla||"",i("vol").value=
E.vol,i("kbps").value=String(E.kbps),i("copia").checked=E.copia!==!1,i("m-baja").checked=E.baja!==!1,E.usuario&&(i("usuario").value=E.usuario,i("usuario").autocomplete="username",i("clave").autocomplete="current-password"),
location.pathname.indexOf("/dj")>0&&location.hostname!==u.officialHost&&/sslip\.io$/.test(location.hostname)&&q("Estás en la dirección antigua. Mejor abre la cabina en "+u.officialHost+".","ojo"),r(),ee(),window.__afCabina=
{fase:()=>y,mudo:()=>Z,confirmada:()=>se,nivel:()=>et,opciones:()=>Object.assign({},E)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="25";var u={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(u.gamesUrl="http://localhost:5073/juegos?incrustado=radio",u.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",u.officialHost="localhost",u.webOrigin=(function(){var t="";try{var n=location.ancestorOrigins;n&&n.length&&(t=n[0])}catch{}if(!t)try{t=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(t)?t:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(t){t.preventDefault(),window.__afInstallPrompt=
t;var n=document.getElementById("af-cta-install");n&&n.classList.add("ready")});var H=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,G=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),le=/[?&]afforce=1/.test(location.search),O=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);O&&document.documentElement.classList.add("af-account");var ht="V\
olvemos en un momento";O||(function(){var t=window.vueComponent;function n(s){return typeof s!="function"?s:function(p,m){try{m.locale="es_ES",m.localeShort="es",m.localeWithDashes="es-US";var S=m.componentProps&&m.componentProps.
player;S&&!S.offlineText&&(S.offlineText=ht)}catch{}return s.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return t},set:function(s){t=n(s)}}),t&&(window.vueComponent=
t)}catch{}})();var be=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),bt=be&&/[?&]original=1/.test(location.search),Ne=be&&!bt,i=location.pathname.replace(/^\/public\/[^/]+\/?/,"").
replace(/\/$/,""),E=!O&&/^(embed|history|embed-requests)$/.test(i),Y=!O&&/^(podcasts?|ondemand)(\/|$)/.test(i);if(E?document.documentElement.classList.add("af-widget"):Y?document.documentElement.classList.add("af-segunda"):
!O&&!be&&document.documentElement.classList.add("af-radio"),i==="schedule"){location.replace("/public/"+u.shortcode+"#programacion");return}if(Ne){document.documentElement.classList.add("af-cabina");var y=function(){var t=document.
getElementById("webdj");return t&&(t.id="webdj-original",t.hidden=!0),!!t};if(!y()){var Z=new MutationObserver(function(){y()&&Z.disconnect()});Z.observe(document.documentElement,{childList:!0,subtree:!0})}}var z=(function(){
try{return window.self!==window.top}catch{return!0}})();z&&document.documentElement.classList.add("af-embedded");var it=!z&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);it&&document.documentElement.classList.add("af-standalone");var Re=!1;if(z){window.addEventListener("message",function(t){if(!(t.source!==window.parent||t.origin!==u.webOrigin)){var n=t.data;n&&n.af==="web"&&n.tipo===
"hola"&&(Re=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},u.webOrigin)}catch{}}function xe(t){if(!Re)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:t},u.webOrigin),!0}catch{return!1}}
function Ve(t){try{window.open(t,"_blank","noopener")}catch{}}(function(){var t=document.querySelector('meta[name="theme-color"]');t||(t=document.createElement("meta"),t.name="theme-color",document.head.appendChild(t)),t.
content=u.themeColor,O||(document.title=be?"Cabina · Avivando el Fuego Radio":u.title),document.documentElement.lang="es"})();var se=(function(){var t,n,s,p,m=0,S=!1,L=0,T=0,c,f,d,M,v,w=[],R=0,D=.75,Q=.75,U=12,V=new Float32Array(
U*3),oe=1e3/30,pe=!1,tt="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ae=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","unif\
orm float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+U+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+U+";i++){vec3 p=uTrail[i];vec2 d=\
(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.4\
4+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lick\
*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec3\
(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep(\
0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(c\
ol,alpha);","}"].join(`
`);function Te(_,N){var x=n.createShader(_);return n.shaderSource(x,N),n.compileShader(x),n.getShaderParameter(x,n.COMPILE_STATUS)?x:(console.warn("[af13]",n.getShaderInfoLog(x)),null)}function Qe(){var _=Te(n.VERTEX_SHADER,
tt),N=Te(n.FRAGMENT_SHADER,Ae);if(!_||!N||(s=n.createProgram(),n.attachShader(s,_),n.attachShader(s,N),n.linkProgram(s),!n.getProgramParameter(s,n.LINK_STATUS)))return!1;n.useProgram(s);var x=n.createBuffer();n.bindBuffer(
n.ARRAY_BUFFER,x),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);var $=n.getAttribLocation(s,"p");return n.enableVertexAttribArray($),n.vertexAttribPointer($,2,n.FLOAT,!1,0,0),c=n.getUniformLocation(
s,"uTime"),f=n.getUniformLocation(s,"uTrail"),d=n.getUniformLocation(s,"uAspect"),M=n.getUniformLocation(s,"uBoost"),p=n.createTexture(),n.bindTexture(n.TEXTURE_2D,p),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,
jt()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,
n.TEXTURE_MAG_FILTER,n.LINEAR),n.uniform1i(n.getUniformLocation(s,"uMask"),0),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),!0}function at(_){if(v=_,t=document.createElement("canvas"),t.id="af-firetext\
-canvas",n=t.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!n||!Qe())return n=null,!1;_.appendChild(t),Le(),window.addEventListener("resize",Le,{passive:!0}),t.addEventListener("webglcontextlost",function(x){
x.preventDefault(),pe=!0,F(),v.classList.remove("af-arde")}),t.addEventListener("webglcontextrestored",function(){pe=!1,Qe()&&(Le(),H?je():document.hidden||Fe())});function N(x,$){var $e=v.getBoundingClientRect(),Ge=(x-$e.
left)/$e.width,ee=1-($-$e.top)/$e.height;Ge<-.1||Ge>1.1||ee<-.1||ee>1.1||(w.unshift({x:Ge,y:ee,s:1}),w.length>U&&(w.length=U),R=performance.now())}return window.addEventListener("pointermove",function(x){N(x.clientX,x.clientY)},
{passive:!0}),window.addEventListener("touchmove",function(x){var $=x.touches[0];$&&N($.clientX,$.clientY)},{passive:!0}),!0}function Le(){if(t){var _=Math.min(window.devicePixelRatio||1,G?3:2),N=t.clientWidth||700,x=t.clientHeight||
350;t.width=Math.round(N*_),t.height=Math.round(x*_),n.viewport(0,0,t.width,t.height),d&&(n.useProgram(s),n.uniform1f(d,N/x))}}function ve(_){if(S&&(le?m=setTimeout(function(){ve(performance.now())},50):m=requestAnimationFrame(
ve),!(!le&&_-T<oe))){T=_,L||(L=_);var N=(_-L)/1e3;D+=(Q-D)*.06,_-R>2200&&(w.unshift({x:.5+.38*Math.sin(N*.5),y:.62+.18*Math.sin(N*.33+1.7),s:.6}),w.length>U&&(w.length=U));for(var x=0;x<U;x++){var $=w[x];$?($.s*=.945,V[x*
3]=$.x,V[x*3+1]=$.y,V[x*3+2]=$.s):V[x*3+2]=0}n.uniform1f(c,N),n.uniform1f(M,D),n.uniform3fv(f,V),n.drawArrays(n.TRIANGLE_STRIP,0,4),v.classList.add("af-arde")}}function Fe(){S||!n||pe||(S=!0,T=0,le?m=setTimeout(function(){
ve(performance.now())},30):m=requestAnimationFrame(ve))}function F(){le||(S=!1,m&&(cancelAnimationFrame(m),clearTimeout(m)),m=0)}function je(){!n||pe||(n.uniform1f(c,6),n.uniform1f(M,.9),V[0]=.5,V[1]=.6,V[2]=.9,n.uniform3fv(
f,V),n.drawArrays(n.TRIANGLE_STRIP,0,4),v.classList.add("af-arde"))}return{mount:function(_){_.setAttribute("role","img"),_.setAttribute("aria-label","Avivando el Fuego"),_.innerHTML=Ct("grande");var N=!1;try{N=at(_)}catch{}
N&&(H?je():Fe())},play:function(){H||Fe()},pause:F,setIntensity:function(_){Q=.55+Math.max(0,Math.min(1,_))*.75}}})(),B=(function(){var t=28,n=[],s,p=0,m=!1,S=0;function L(c){s=document.createElement("div"),s.id="af-viz";
for(var f=0;f<t;f++){var d=document.createElement("span");d.className="af-viz-bar",s.appendChild(d),n.push(d)}c.appendChild(s)}function T(){if(m){var c=0;S+=.06;for(var f=0;f<t;f++){var d=.45+.4*Math.sin(S+f*.5)*Math.sin(
S*.7+f);d=.15+Math.abs(d)*.85,n[f].style.transform="scaleY("+d.toFixed(3)+")",c+=d}se.setIntensity(c/t||0),le?p=setTimeout(T,90):p=requestAnimationFrame(T)}}return{mount:function(c){L(c)},play:function(){m||(m=!0,T())},pause:function(){
le||(m=!1,p&&(cancelAnimationFrame(p),clearTimeout(p)),p=0)}}})();function W(t){var n=document.createElement("div");return n.innerHTML=t.trim(),n.firstChild}var qe='<svg viewBox="0 0 24 24" fill="none" stroke="currentCol\
or" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',X='<svg viewBox="0 0 24 24" fill="non\
e" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.\
8 4M15.4 6.5l-6.8 4"/></svg>',Ce='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/\
><path d="M5 20h14"/></svg>',rt='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="\
5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',k='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',We='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div>\
<p id="af-tagline">'+u.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+rt+'<span>Juegos</span></button><a i\
d="af-cta-ministry" href="'+u.ministryUrl+'" target="_blank" rel="noopener">'+qe+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+X+'<span>Compartir</span></button><button id="af-cta-install" type="b\
utton">'+Ce+"<span>Instalar app</span></button></div></header>",ge='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL A\
IRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+u.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitie\
ndo 24/7</b></div></div></div></div>',He='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-\
muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button\
 class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <\
strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</stro\
ng> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <stron\
g>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',ce='<div id="af-timer" clas\
s="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><di\
v id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><\
button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',ke='<div id="af-toast" role="status" aria-live="polite\
"></div>',de='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i>\
</button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+u.ministryUrl+'" target="_blank" rel="noopener">'+qe+'<span>Ministerio</span></a><button id="af-games-x" type="\
button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',j=(function(){var t=[1e3,2e3,4e3,8e3,15e3,3e4],n=12e3,s=15e3,p=2e4,m="/listen/"+u.shortcode+"/",S="/hls/"+u.shortcode+
"/",L={normal:[["mp3",m+"radio.mp3"],["hls",S+"aac_hifi.m3u8"],["aac",m+"ligero.aac"]],ligero:[["aac",m+"ligero.aac"],["hls",S+"aac_lofi.m3u8"],["mp3",m+"radio.mp3"]]},T=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
navigator.maxTouchPoints>1?7e3:2500,c={},f=0;(function(){try{var r=JSON.parse(localStorage.getItem("af:senal")||"null");r&&r.ua===navigator.userAgent&&r.no.forEach(function(h){c[h]=2})}catch{}/\bEdg\/159\./.test(navigator.
userAgent)&&(c.mp3=2)})();var d=null,M=!1,v="idle",w=0,R=0,D=0,Q=0,U=0,V=0,oe=0,pe=-1,tt=0,Ae=Qe(),Te=[];function Qe(){try{var r=localStorage.getItem("af:calidad");if(r==="normal"||r==="ligero")return r}catch{}var h=navigator.
connection;return h&&(h.saveData||/(^|-)(2g|3g)$/.test(String(h.effectiveType||"")))?"ligero":"normal"}function at(){for(var r=[],h=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].
concat(u.servers),e=0;e<h.length;e++)h[e]&&r.indexOf(h[e])<0&&r.push(h[e]);return r}function Le(){for(var r=L[Ae],h=0;h<r.length;h++)if(!c[r[h][0]])return r[h];return c={},r[0]}function ve(r){if(M){c[Le()[0]]=r;for(var h=0,
e=L[Ae];h<e.length;h++)if(!c[e[h][0]]){x();return}A()}}function Fe(){var r=at(),h=Le(),e=r[R%r.length]+h[1];return h[0]==="hls"?e:e+"?af="+Date.now()}function F(r){v!==r&&(v=r,je())}function je(){for(var r=0;r<Te.length;r++)
try{Te[r](v)}catch{}}function _(){return t[Math.min(Math.max(w,1)-1,t.length-1)]}function N(){return d||(d=new Audio,d.preload="none",d.setAttribute("playsinline",""),d.addEventListener("playing",$),d.addEventListener("t\
imeupdate",Ge),d.addEventListener("waiting",mt),d.addEventListener("stalled",mt),d.addEventListener("progress",function(){!f&&d.readyState===0&&(f=setTimeout(function(){d.readyState===0&&ve(2)},T))}),d.addEventListener("\
error",function(){d.getAttribute("src")&&(M&&Le()[0]==="hls"?ve(1):A())}),d.addEventListener("ended",function(){A()}),d.addEventListener("pause",xt),Me(),d)}function x(){if(clearTimeout(D),clearTimeout(Q),clearTimeout(f),
D=f=0,!!M){if(N(),navigator.onLine===!1){F("offline");return}F(w?"reconnecting":"connecting"),tt=Date.now()+1500;try{d.pause()}catch{}d.src=Fe(),oe=Date.now(),pe=-1;var r=null;try{r=d.play()}catch{}r&&r.catch&&r.catch(function(h){
if(M){var e=h&&h.name;if(e!=="AbortError"){if(e==="NotAllowedError"){F("tap");return}A()}}}),Q=setTimeout(A,s),Mt()}}function $(){clearTimeout(Q),oe=Date.now(),F("playing"),$e(),clearTimeout(U),w&&(U=setTimeout(function(){
w=0,je()},p))}function $e(){var r=[];for(var h in c)c[h]===2&&r.push(h);try{r.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,no:r}))}catch{}}function Ge(){var r=d.currentTime;r!==pe&&(pe=r,
oe=Date.now(),M&&(v==="buffering"||v==="reconnecting"||v==="connecting")&&!d.paused&&F("playing"))}var ee=0;function mt(){ee||!M||v!=="playing"||d.readyState>2||(ee=setTimeout(function(){ee=0,M&&v==="playing"&&d.readyState<
3&&F("buffering")},450))}function Mt(){clearInterval(V),V=setInterval(function(){if(!M){clearInterval(V),V=0;return}(v==="playing"||v==="buffering")&&Date.now()-oe>n&&A()},2e3)}function A(){if(M&&!(v==="reconnecting"&&D)){
clearTimeout(Q),clearTimeout(U),clearTimeout(f);for(var r in c)c[r]===1&&delete c[r];if(w++,R++,navigator.onLine===!1){F("offline");return}F("reconnecting"),D=setTimeout(x,_())}}function xt(){!M||Date.now()<tt||v==="reco\
nnecting"&&D||(clearTimeout(Q),w++,F("reconnecting"),D=setTimeout(x,w<=1?1500:_()))}function nt(){M=!0,w=0,R=0,N(),x(),te.manejar(),te.actualizar()}function Ze(){if(M=!1,clearTimeout(D),clearTimeout(Q),clearTimeout(U),clearTimeout(
f),clearInterval(V),D=Q=U=V=0,d){tt=Date.now()+1500;try{d.pause()}catch{}d.removeAttribute("src");try{d.load()}catch{}}F(d?"paused":"idle")}function ie(){M&&v!=="tap"?Ze():nt()}function q(r){if(!(r!=="normal"&&r!=="liger\
o")){try{localStorage.setItem("af:calidad",r)}catch{}r!==Ae&&(Ae=r,R=0,M&&(w=0,x()),je())}}function Me(){if(d){var r=document.querySelector('.radio-control-volume-slider input[type="range"]');if(r){var h=Number(r.value)/
(Number(r.max)||100);isFinite(h)&&(d.volume=Math.max(0,Math.min(1,h)))}var e=document.querySelector(".radio-control-volume button");if(e){var a=String(e.getAttribute("aria-label")||e.getAttribute("title")||"").toLowerCase();
d.muted=!!a&&!/^(silenciar|mute)/.test(a)}}}function re(r){var h=r.closest&&r.closest(".dropdown");if(h){var e=h.querySelector(".dropdown-toggle"),a=h.querySelector(".dropdown-menu");e&&(e.classList.remove("show"),e.setAttribute(
"aria-expanded","false")),a&&a.classList.remove("show")}}var ot={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca \
▶ para seguir escuchando"};function De(){var r=document.documentElement,h=M&&v!=="tap";r.classList.toggle("af-sonando",h),r.classList.toggle("af-ocupado",h&&v!=="playing");var e=document.querySelector(".radio-control-p\
lay-button");if(e){var a=h?"Pausar la radio":"Escuchar la radio",o=h?v==="playing"?"Detener":v==="offline"?"Sin internet":v==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";e.getAttribute("data-af")!==o&&e.setAttribute(
"data-af",o),e.getAttribute("aria-label")!==a&&(e.setAttribute("aria-label",a),e.setAttribute("title",a))}var l=document.getElementById("af-estado"),b=document.querySelector(".radio-controls");if(!l&&b&&(l=W('<p id="af-e\
stado" role="status" aria-live="polite" hidden></p>'),b.insertAdjacentElement("afterend",l)),l){var g=M?v==="reconnecting"?w>2?"Se cortó la señal · reconectando sola (intento "+w+")…":"Se cortó la señal · volviendo \
a conectar…":ot[v]||"":"";l.textContent!==g&&(l.textContent=g),l.hidden=!g}var C=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(C&&C.firstChild&&C.firstChild.nodeType===3){var I=Ae==="ligero"?
"Ahorra datos":"Calidad normal";C.firstChild.nodeValue!==I&&(C.firstChild.nodeValue=I)}}function he(){document.addEventListener("click",function(h){var e=h.target;if(!(!e||!e.closest)){if(e.closest(".radio-control-play-b\
utton")){h.preventDefault(),h.stopImmediatePropagation(),ie();return}var a=e.closest(".radio-control-select-stream .dropdown-item");if(a){h.preventDefault(),h.stopImmediatePropagation(),q(/ahorra|ligero|64\s?kbps|\.aac/i.
test(a.textContent||"")?"ligero":"normal"),re(a),De();return}e.closest(".radio-control-volume button")&&setTimeout(Me,0)}},!0),document.addEventListener("input",function(h){h.target&&h.target.closest&&h.target.closest(".\
radio-control-volume-slider")&&Me()},!0),window.addEventListener("online",function(){M&&v!=="playing"&&(w=Math.max(w,1),x())}),window.addEventListener("offline",function(){M&&v!=="playing"&&(clearTimeout(D),D=0,F("offlin\
e"))});function r(){document.hidden||!M||(v==="reconnecting"||v==="offline"||d&&d.paused&&v!=="tap"||(v==="playing"||v==="buffering")&&Date.now()-oe>n)&&(w=Math.max(w,1),x())}document.addEventListener("visibilitychange",
r),window.addEventListener("pageshow",r),window.addEventListener("focus",r),Te.push(function(){De(),te.actualizar()})}return{instalar:he,play:nt,pause:Ze,toggle:ie,pintar:De,ponerCalidad:q,estado:function(){return v},sonando:function(){
return M&&v!=="tap"},calidad:function(){return Ae},_audio:function(){return d},_intento:function(){return w},_forma:function(){return Le()[0]}}})();function ue(t){return String(t||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var te=(function(){var t="mediaSession"in navigator?navigator.mediaSession:null,n="",s=null,p=0;function m(){if(!t)return;function c(f,d){
try{t.setActionHandler(f,d)}catch{}}c("play",function(){j.play()}),c("pause",function(){j.pause()}),c("stop",function(){j.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(f){
c(f,null)})}function S(){var c=ye();return s&&(!c.title||s.at>Date.now()-3e4)&&(c={title:s.title||c.title,artist:s.artist||c.artist,art:s.art||c.art}),c}function L(){if(t){var c=S(),f=ue(c.title)||u.station,d=ue(c.artist)||
(c.title?u.station:u.tagline),M=c.art||u.logo,v=f+"|"+d+"|"+M,w=t.metadata,R=!!w&&w.title===f&&w.artist===d&&!!w.artwork&&w.artwork.length===6;if((v!==n||!R)&&typeof window.MediaMetadata=="function")try{t.metadata=new window.
MediaMetadata({title:f,artist:d,album:u.station,artwork:[96,128,192,256,384,512].map(function(D){return{src:M,sizes:D+"x"+D}})}),n=v}catch{}try{t.playbackState=j.sonando()?"playing":j.estado()==="idle"?"none":"paused"}catch{}
clearTimeout(p),j.sonando()&&(p=setTimeout(T,2e4))}}function T(){!window.fetch||!j.sonando()||fetch("/api/nowplaying/"+u.shortcode,{cache:"no-store"}).then(function(c){return c.json()}).then(function(c){var f=c&&c.now_playing&&
c.now_playing.song;f&&(s={title:f.title||f.text||"",artist:f.artist||"",art:f.art||"",at:Date.now()})}).catch(function(){}).then(L)}return{manejar:m,actualizar:L,consultar:T}})();!O&&!be&&j.instalar(),window.__afRadio=j;
function lt(){var t=navigator.userAgent;return/iPhone|iPad|iPod/i.test(t)?"ios":/Android/i.test(t)?"android":"desktop"}var Oe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="r\
ound" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Be=(function(){var t=0;function n(c){var f=String(c.title||c.name||"").
trim();return c.type==="streamer"?/@/.test(f)||!f?"Programa en vivo":f:/pr[eé]dica/i.test(f)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(f)?"Adoración y ministración":/alabanza|coros/i.test(f)?"Alabanza y coros":
f}function s(c){return new Date(c).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function p(c){var f=new Date(c),d=new Date,M=new Date(Date.now()+864e5);return f.toDateString()===
d.toDateString()?"Hoy":f.toDateString()===M.toDateString()?"Mañana":f.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(v){return v.toUpperCase()})}function m(c){var f=[];return c.slice().sort(function(d,M){
return d.start_timestamp-M.start_timestamp}).forEach(function(d){var M=d.start_timestamp*1e3,v=Math.ceil(d.end_timestamp/300)*3e5,w=n(d),R=f[f.length-1];if(R&&R.n===w&&M<=R.f+6e4){R.f=Math.max(R.f,v);return}f.push({n:w,a:M,
f:v,vivo:d.type==="streamer"})}),f}function S(c){var f=document.getElementById("af-prog-lista"),d=Date.now(),M="";f&&(f.textContent="",m(c).filter(function(v){return v.f>d}).forEach(function(v){var w=v.a<=d+6e4,R=w?"Ahor\
a":p(v.a);if(R!==M){var D=document.createElement("li");D.className="af-dia",D.textContent=R,f.appendChild(D),M=R}var Q=document.createElement("li"),U=document.createElement("b"),V=document.createElement("span");if(Q.className=
"af-bloque"+(w?" on":"")+(v.vivo?" vivo":""),U.textContent=v.n,V.textContent=(w?"Hasta las ":s(v.a)+" a ")+s(v.f),Q.appendChild(U),Q.appendChild(V),w){var oe=document.createElement("i");oe.style.width=Math.min(100,Math.max(
3,(d-v.a)/(v.f-v.a)*100))+"%",Q.appendChild(oe)}f.appendChild(Q)}),f.children.length||L("Música cristiana las 24 horas."))}function L(c){var f=document.getElementById("af-prog-lista");if(f){f.textContent="";var d=document.
createElement("li");d.className="af-dia",d.textContent=c,f.appendChild(d)}}function T(){J("af-prog"),!(Date.now()-t<6e4)&&(t||L("Buscando la programación…"),fetch("/api/station/"+u.shortcode+"/schedule?rows=60",{cache:"\
no-store"}).then(function(c){return c.ok?c.json():Promise.reject()}).then(function(c){t=Date.now(),S(c)}).catch(function(){t=0,L("No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:T}})(),P='\
<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono\
</p><ol id="af-prog-lista"></ol></div></div>';function Ie(){if(!(O||bt||document.getElementById("af-hero"))){var t=document.querySelector("main")||document.querySelector(".public-page")||document.body;if(E){Xe(),setInterval(
function(){j.pintar(),te.actualizar()},1500);return}if(Ne){Rt({CFG:u,letras:Ct("chico"),donde:t,limpiarTitulo:ue,movil:G});return}t.insertAdjacentElement("afterbegin",W(We)),document.body.appendChild(W(P)),Y&&document.getElementById(
"af-hero").appendChild(W('<a id="af-volver" href="/public/'+u.shortcode+'">Volver a la radio</a>')),document.body.appendChild(W(ge)),document.body.appendChild(W(He)),document.body.appendChild(W(ce)),document.body.appendChild(
W(ke)),z||document.body.appendChild(W(de)),se.mount(document.getElementById("af-firetext")),B.mount(document.getElementById("af-viz-mount")),H||B.play();var n=lt(),s=document.querySelector('.af-tab[data-tab="'+n+'"]'),p=document.
querySelector('.af-pane[data-pane="'+n+'"]');if(s&&s.classList.add("active"),p&&p.classList.add("active"),_e(),Xe(),Lt(),!z&&location.hash==="#juegos"&&location.hostname===u.officialHost){try{history.replaceState(history.
state,"",location.pathname+location.search)}catch{}ze.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Be.abrir()}if(!z&&location.hash==="#ins\
talar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}it||J("af-inst")}}}function ye(){function t(p){var m=document.querySelector(p);return m?(m.innerText||"").trim():""}var n=document.
querySelector("img.album_art"),s=t(".now-playing-title");return s===ht&&(s=""),{title:s,artist:t(".now-playing-artist"),art:n?n.src:""}}function Ue(){var t=ye();document.getElementById("af-np-art").src=t.art||"",document.
getElementById("af-np-title").textContent=t.title||"—",document.getElementById("af-np-artist").textContent=t.artist||""}function Xe(){te.manejar(),te.actualizar(),j.pintar()}function J(t){var n=document.getElementById(
t);n&&(t==="af-np"&&(Ue(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Ue,1500)),n.classList.add("show"),document.body.style.overflow="hidden")}function we(t){var n=document.getElementById(t);
n&&(n.classList.remove("show"),document.body.style.overflow="",t==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function fe(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),
window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),J("af-inst")}function _e(){document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("a.album-art");if(n){
t.preventDefault(),J("af-np");return}if(t.target.closest&&t.target.closest("#af-cta-install")){if(t.preventDefault(),z){Ve(u.radioUrl+"#instalar");return}fe();return}if(t.target.closest&&t.target.closest("#af-cta-share")){
t.preventDefault(),Et();return}if(t.target.closest&&t.target.closest("#af-cta-games")){if(t.preventDefault(),xe(u.webGames))return;if(z){Ve(u.radioUrl+"#juegos");return}ze.open();return}if(t.target.closest&&t.target.closest(
"#af-cta-ministry")&&xe(u.webMinistry)){t.preventDefault();return}if(t.target.closest&&t.target.closest("#af-games-x")){t.preventDefault(),ze.close(!0);return}if(t.target.closest&&t.target.closest("#af-games-play")){t.preventDefault();
var s=document.querySelector(".radio-control-play-button");s&&s.click(),setTimeout(ze.sync,250);return}if(t.target.closest&&t.target.closest("#af-prog-chip")){t.preventDefault(),Be.abrir();return}if(t.target.closest&&t.target.
closest("#af-timer-chip")){t.preventDefault();var p=document.getElementById("af-timer-cancel");p&&(p.hidden=!K.end),J("af-timer");return}var m=t.target.closest&&t.target.closest(".af-opt");if(m){et(parseInt(m.getAttribute(
"data-min"),10));return}if(t.target.closest&&t.target.closest("#af-timer-cancel")){ft(!1);return}var S=t.target.getAttribute&&t.target.getAttribute("data-close");if(S){we(S);return}if(t.target.classList&&t.target.classList.
contains("af-overlay")){we(t.target.id);return}var L=t.target.getAttribute&&t.target.getAttribute("data-tab");if(L){document.querySelectorAll(".af-tab").forEach(function(c){c.classList.remove("active")}),document.querySelectorAll(
".af-pane").forEach(function(c){c.classList.remove("active")}),t.target.classList.add("active");var T=document.querySelector('.af-pane[data-pane="'+L+'"]');T&&T.classList.add("active")}}),document.addEventListener("keydo\
wn",function(t){t.key==="Escape"&&(we("af-np"),we("af-inst"),we("af-timer"))})}var ze=(function(){var t=null,n=!1,s=0;function p(){if(t){var L=Ee(),T=document.getElementById("af-games-play");T&&(T.classList.toggle("on",L),
T.setAttribute("aria-label",L?"Pausar la radio":"Seguir la radio"));var c=ye(),f=document.getElementById("af-games-np");f&&(f.querySelector("span").textContent=L?"La radio sigue sonando":"La radio está en pausa",f.querySelector(
"b").textContent=c.title?c.title+(c.artist?" · "+c.artist:""):"")}}function m(){if(location.hostname!==u.officialHost){location.href=u.radioUrl+"#juegos";return}if(t=t||document.getElementById("af-games"),!(!t||n)){var L=document.
getElementById("af-games-frame");if(!L.firstChild){var T=document.createElement("iframe");T.src=u.gamesUrl,T.title="Juegos del ministerio",T.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboar\
d-write"),T.setAttribute("allowfullscreen",""),L.appendChild(T)}t.hidden=!1,n=!0,document.documentElement.classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}p(),clearInterval(s),s=setInterval(p,2e3)}}
function S(L){if(!(!t||!n)&&(t.hidden=!0,n=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(s),s=0,L))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener(
"popstate",function(){n&&S(!1)}),{open:m,close:S,sync:p}})(),Je=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function st(){for(var t=document.querySelectorAll(
".radio-control-select-stream"),n=0;n<t.length;n++)for(var s=document.createTreeWalker(t[n],NodeFilter.SHOW_TEXT,null),p;p=s.nextNode();){var m=(p.nodeValue||"").trim();if(m){for(var S=0;S<Je.length;S++)if(Je[S][0].test(
m)){m!==Je[S][1]&&(p.nodeValue=Je[S][1]);break}}}}var ct=0;function ae(t){var n=document.getElementById("af-toast");n&&(n.textContent=t,n.classList.add("show"),clearTimeout(ct),ct=setTimeout(function(){n.classList.remove(
"show")},3400))}function Ye(){var t=u.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(u.shareUrl).then(function(){ae("Enlace copiado: "+t)},function(){
ae("Comparte: "+t)}):ae("Comparte: "+t)}function Et(){var t={title:u.station,text:"Escucha "+u.station+" en vivo, las 24 horas.",url:u.shareUrl};if(navigator.share){navigator.share(t).catch(function(n){(!n||n.name!=="Abo\
rtError")&&Ye()});return}Ye()}function ne(){var t=document.querySelector(".public-page .card .card-body.buttons");if(t){document.getElementById("af-next")||(t.insertAdjacentElement("afterbegin",W('<p id="af-next" hidden>\
<span>A continuación</span><b></b></p>')),me="",Ke()),document.getElementById("af-timer-chip")||(t.appendChild(W('<button id="af-timer-chip" type="button">'+k+"<span>Temporizador</span></button>")),dt()),document.getElementById(
"af-prog-chip")||t.appendChild(W('<button id="af-prog-chip" type="button">'+Oe+"<span>Programación</span></button>"));var n=t.querySelector('a:not([href$=".pls"]) span');n&&n.textContent!=="Historial"&&(n.textContent="H\
istorial")}}var me="";function Ke(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+u.shortcode,{cache:"no-store"}).then(function(t){return t.json()}).then(function(t){At.poner(t);var n=t&&!(t.live&&t.live.is_live)&&
t.playing_next&&t.playing_next.song,s=document.getElementById("af-next");if(s){var p=n?n.title?n.title+(n.artist?" · "+n.artist:""):n.text||"":"";p&&p!==me&&(s.querySelector("b").textContent=p,me=p),s.hidden=!p}}).catch(
function(){})}var At=(function(){var t="";function n(s){var p=s&&s.live&&s.live.is_live,m=p&&s.now_playing&&s.now_playing.song||{},S=p&&!/@/.test(s.live.streamer_name||"")?ue(s.live.streamer_name):"",L=p?ue(m.title):"",T=p?
ue(m.artist):"";(/^en vivo\b/i.test(L)||L===u.station)&&(L="");var c=p?"v|"+S+"|"+L+"|"+T:"";if(c!==t){t=c,document.documentElement.classList.toggle("af-envivo",!!p);var f=document.querySelector("#af-live b"),d=document.
getElementById("af-envivo"),M=document.querySelector(".af-np-live b");if(f&&(f.textContent=p?"EN VIVO AHORA":"AL AIRE · 24/7"),M&&(M.textContent=p?"EN VIVO AHORA":"AL AIRE"),d&&(d.textContent="",d.hidden=!p,p)){var v=document.
createElement("b");v.textContent=L||"Estamos en vivo",d.appendChild(v);var w=T||S;if(w){var R=document.createElement("span");R.textContent="con "+w,d.appendChild(R)}}document.title=p?"● En vivo: "+(L||S||T||u.station):
u.title}}return{poner:n}})();(function(){if(O||be||!window.fetch)return;var t=Date.now(),n=!1;function s(){return!j.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af\
-games-open")}function p(){n&&s()&&!document.hidden&&(n=!1,location.reload())}function m(S){if(!document.hidden){if(n){p();return}Date.now()-t<S||(t=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).
then(function(L){return L.ok?L.text():""}).then(function(L){var T=/__afVersion\s*=\s*["']([^"']+)["']/.exec(L);T&&T[1]!==window.__afVersion&&(n=!0,p())}).catch(function(){}))}}document.addEventListener("visibilitychange",
function(){m(20*6e4)}),window.addEventListener("pageshow",function(S){m(S.persisted?6e4:20*6e4)}),window.__afMirarVersion=m})();var K={end:0,iv:0};function Ee(){return j.sonando()}function gt(){for(var t=document.querySelectorAll(
"audio"),n=0;n<t.length;n++){var s=t[n];if(s.getAttribute("src")){var p=!s.paused;try{s.pause()}catch{}s.removeAttribute("src");try{s.load()}catch{}p&&!j.sonando()&&j.play()}}}function yt(){j.sonando()&&j.pause()}function wt(t){
return(t<10?"0":"")+t}function Tt(t){return t<60?t+" min":Math.floor(t/60)+" h"+(t%60?" "+t%60:"")}function dt(){var t=document.getElementById("af-timer-chip");if(t){var n=t.querySelector("span"),s=K.end-Date.now();if(!K.
end||s<=0){n.textContent="Temporizador",t.classList.remove("on"),t.setAttribute("aria-label","Temporizador para apagar la radio");return}var p=Math.floor(s/6e4),m=Math.floor(s%6e4/1e3);n.textContent="Se apaga en "+p+":"+
wt(m),t.classList.add("on"),t.setAttribute("aria-label","La radio se apaga en "+(p+1)+" minutos. Toca para cambiarlo")}}function ut(){if(K.end&&Date.now()>=K.end){ft(!0),yt(),ae("La radio se apagó. ¡Que descanses!");return}
dt()}function et(t){t&&(K.end=Date.now()+t*6e4,clearInterval(K.iv),K.iv=setInterval(ut,1e3),dt(),we("af-timer"),ae("La radio se apagará en "+Tt(t)+"."))}function ft(t){K.end=0,clearInterval(K.iv),K.iv=0,dt(),t||(we("af-\
timer"),ae("Temporizador quitado."))}function Lt(){st(),ne();var t=!1,n=new MutationObserver(function(){t||(t=!0,setTimeout(function(){t=!1,st(),ne(),gt(),j.pintar(),te.actualizar()},60))});n.observe(document.querySelector(
".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(Ke,3e4),window.addEventListener("pageshow",ut),window.addEventListener("focus",ut)}document.addEventListener("visibilitychange",function(){
O||be||(document.hidden?(se.pause(),B.pause()):(se.play(),H||B.play(),Ke(),ut()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ie):Ie()})();})();