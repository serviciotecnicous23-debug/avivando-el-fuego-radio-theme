/* AVIVANDO EL FUEGO · Radio · v21 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var ht=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function gt(){let l=document.createElement("canvas");l.width=1408,l.height=704;let R=l.getContext("2d");R.fillStyle="#fff";for(let H of ht)R.save(),R.translate(
H.x,H.y),R.scale(H.e,H.e),R.fill(new Path2D(H.d)),R.restore();return l}function mt(l){return'<svg class="af-letras" viewBox="'+(l==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+l+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+ht.map(H=>'<path \
fill="url(#af-g-'+l+')" transform="translate('+H.x+" "+H.y+") scale("+H.e+')" d="'+H.d+'"/>').join("")+"</svg>"}var tt="audio/webm;codecs=opus",yt=[1e3,2e3,4e3,8e3,15e3],Tt=600*1e3,wt=1600,pt=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,he={mic:'<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11.5a7 7 0 0 0 \
14 0M12 18.5V22M8.5 22h7"/></svg>',micno:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10V5.500a3 3 0 0 0-5.\
900-.8M9 9.500v2a3 3 0 0 0 4.600 2.500M5 11.500a7 7 0 0 0 11 5.700M19 11.500a7 7 0 0 1-.6 2.800M12 18.500V22M8.500 22h7M3.500 3l17 18"/></svg>',atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-wid\
th="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.2\
00.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg>',pausa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.50\
0" y="5" width="4" height="14" rx="1.200"/></svg>',sigue:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5.500v13l9-6.500zM16 5h2.600v14H16z"/></svg>',quitar:'<svg viewBox="0 0 24 24" fill="n\
one" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',ojo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" strok\
e-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>',gente:'<svg viewBox="0 \
0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.800" y="13.500" width="4.400" height="6.50\
0" rx="2"/><rect x="16.800" y="13.500" width="4.400" height="6.500" rx="2"/></svg>'},Et=l=>{l=Math.max(0,Math.floor(l));let R=Math.floor(l/3600),H=Math.floor(l/60)%60,re=l%60;return(R?R+":":"")+String(H).padStart(2,"0")+
":"+String(re).padStart(2,"0")},Lt=l=>(l/1048576<10?(l/1048576).toFixed(1).replace(".",","):Math.round(l/1048576))+" MB",xt=(l,R)=>`
<div id="cb" data-fase="lista">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${R.shortcode}" aria-label="Volver a la radio">${he.atras}</a>
    <div class="cb-marca">${l}<h1>Cabina</h1></div>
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
">${he.ojo}</button></span></label>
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
          <div class="cb-toca"><button type="button" class="cb-redondo" id="cb-m-play" aria-label="Tocar">${he.play}</button><p id="cb-m-que"></p><button type="button" class="cb-redondo" id="cb-m-sigue" aria-label="La si\
guiente">${he.sigue}</button></div>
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
</div>`,Mt=l=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <li>Abre <a href="/station/1/streamers" target="_blank" rel="noopener">Cuentas de locutor</a> (pide entrar al panel).</li>
    <li>En tu cuenta toca <b>Editar</b>. Si no hay ninguna, <b>Añadir</b>.</li>
    <li>En <b>Nombre de usuario</b> pon uno corto, por ejemplo <b>luis</b>, distinto al del panel. En <b>Nombre visible</b>, el que verán los oyentes.</li>
    <li>Escribe una <b>contraseña nueva</b> y toca <b>Guardar</b>.</li></ol><p>Después vuelve aquí y escríbela. No hace falta reiniciar nada.</p>`],programas:["Con otro programa",`<p>Con BUTT, Mixxx u otra aplicación\
, usa estos datos:</p><dl class="cb-dl">
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${l.officialHost}</dd><dt>Puerto</dt><dd>${l.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function At({CFG:l,letras:R,donde:H,limpiarTitulo:re,movil:ge}){let at=document.getElementById("webdj-original");at&&(at.hidden=!0);let ye=document.getElementById("footer");ye&&(ye.hidden=!0);let nt=document.
createElement("div");nt.innerHTML=xt(R,l).trim(),H.insertAdjacentElement("afterbegin",nt.firstChild);let Se=document.getElementById("cb"),i=e=>document.getElementById("cb-"+e),g={usuario:"",mic:"",modo:"voz",kbps:128,vol:100,
copia:!0,titulo:"",habla:"",recientes:[]};try{g=Object.assign(g,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}let j=()=>{try{localStorage.setItem("af:cabina",JSON.stringify(g))}catch{}},y="lista",O=!1,te=0,
Fe=0,fe=0,le=0,J=0,we=!1,B=null,Ge=null,De=!1,F=null,Ee=null,$e=null,M=null,Re,me,ke,S,K,G,se,Ne,Ae,Ve,_e,pe,k=null,qe=null,Ze=!1,Te=!1,Ie=new Float32Array(1024);function He(){if(!M){M=new(window.AudioContext||window.webkitAudioContext);
let e=o=>{let u=M.createGain();return u.gain.value=o,u};Re=e(1),me=M.createDynamicsCompressor(),me.threshold.value=-3,me.knee.value=0,me.ratio.value=20,me.attack.value=.002,me.release.value=.2,ke=M.createMediaStreamDestination();
try{ke.channelCount=2}catch{}Re.connect(me),me.connect(ke),S=e(g.vol/100),se=e(1),Ae=e(0),K=M.createBiquadFilter(),K.type="highpass",K.frequency.value=80,G=M.createDynamicsCompressor(),G.threshold.value=-26,G.knee.value=
14,G.ratio.value=3,G.attack.value=.005,G.release.value=.25,Ne=M.createAnalyser(),Ne.fftSize=1024,pe=M.createAnalyser(),pe.fftSize=256,pe.smoothingTimeConstant=.72,S.connect(Ne),S.connect(pe),se.connect(Re),se.connect(Ae),
Ae.connect(M.destination),ot(),Ve=e(.6),_e=e(1),Ve.connect(_e),_e.connect(Re),_e.connect(M.destination);let a=M.createConstantSource();a.offset.value=0,a.connect(Re),a.start()}return M.state!=="running"&&M.resume().catch(
()=>{}),M}function ot(){if(M){try{S.disconnect(K)}catch{}try{S.disconnect(se)}catch{}K.disconnect(),G.disconnect(),g.modo==="mesa"?S.connect(se):(S.connect(K),K.connect(G),G.connect(se))}}let $=(e,a,o=.02)=>{M&&e.gain.setTargetAtTime(
a,M.currentTime,o)};async function je(){if(Ze)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return N("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),
!1;Ze=!0,He();let e=g.modo!=="mesa",a={echoCancellation:e,noiseSuppression:e,autoGainControl:e,channelCount:{ideal:e?1:2}};g.mic&&(a.deviceId={exact:g.mic});try{let o;try{o=await navigator.mediaDevices.getUserMedia({audio:a})}catch(w){
if(!g.mic||!/NotFound|Overconstrained/.test(w.name))throw w;g.mic="",delete a.deviceId,o=await navigator.mediaDevices.getUserMedia({audio:a})}return it(),k=o,qe=M.createMediaStreamSource(o),qe.connect(S),o.getAudioTracks()[0].
addEventListener("ended",()=>{k===o&&(it(),N("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),f(),y!=="lista"&&rt())}),Y=Date.now(),Oe=-99,Te=!1,await Xe(),!0}catch(o){let u=o&&o.name;return N(u==="N\
otAllowedError"||u==="SecurityError"?ge?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la\
 dirección de la página, permite el micrófono y vuelve a intentar.":u==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":u==="NotReadableError"?"Otro programa está usando el micrófono. \
Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{Ze=!1,f()}}function it(){if(qe){try{qe.disconnect()}catch{}qe=null}if(k){let e=k;k=null,e.getTracks().
forEach(a=>a.stop())}}function rt(){setTimeout(()=>{!k&&y!=="lista"&&je().then(e=>{e||rt()})},2500)}let Pe=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");async function Xe(){
let e=[];try{e=(await navigator.mediaDevices.enumerateDevices()).filter(m=>m.kind==="audioinput"&&m.deviceId!=="communications")}catch{}if(!e.length||!e[0].label)return;let a=e.find(m=>m.deviceId==="default"),o=e.filter(
m=>m.deviceId!=="default");o.sort((m,C)=>pt.test(m.label)-pt.test(C.label));let u=i("cual");u.textContent="";let w=(m,C)=>{let x=document.createElement("option");x.value=m,x.textContent=C,u.appendChild(x)};w("",a?Pe(a.label)+
" (el de este equipo)":"El de este equipo"),o.forEach(m=>{(!a||Pe(m.label)!==Pe(a.label))&&w(m.deviceId,Pe(m.label)+(pt.test(m.label)?" · programa, no micrófono":""))}),u.value=g.mic&&[...u.options].some(m=>m.value===g.
mic)?g.mic:""}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{k&&Xe()});let Oe=-99,Y=0,ct=0,We=0,lt=0,ft=()=>{Ne.getFloatTimeDomainData(Ie);let e=0,
a=0;for(let o of Ie){e+=o*o;let u=Math.abs(o);u>a&&(a=u)}return a>.985&&(ct=Date.now()),10*Math.log10(e/Ie.length+1e-10)};setInterval(()=>{if(!M||!k)return;let e=Date.now(),a=ft();Oe=Math.max(Oe-1.1,a),a>-52&&(Y=e),a>-38&&
(We=e,Te=!0),s.audio&&g.baja!==!1&&$(_e,!O&&e-We<900?.18:1,!O&&e-We<900?.09:.5),!(p||e-lt<700)&&(lt=e,O?N(e-We<600&&y!=="lista"?"Estás hablando con el micrófono apagado: no te oyen.":"Micrófono apagado. Tócalo para que\
 te oigan.","ojo"):e-Y>3500?N("No entra sonido. Revisa que el micrófono esté encendido o elige otro abajo.","mal"):e-ct<1800?N("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Oe<-34?N("Se oye ba\
jito. Acércate o sube el volumen del micrófono.","ojo"):y==="volviendo"?N("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):N(y==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, s\
al al aire.","bien"))},100);let Be=i("fuego"),V=Be.getContext("2d"),Ue=new Uint8Array(128),st=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,ae=0,ut=0,t=new Float32Array(72);function n(){let e=Be.
clientWidth||260,a=Math.min(window.devicePixelRatio||1,2);ae=e,Be.width=Be.height=Math.round(e*a),V.setTransform(a,0,0,a,0,0)}function r(e){if(requestAnimationFrame(r),document.hidden||e-ut<32)return;ut=e,(!ae||Be.clientWidth!==
ae)&&n();let a=ae/2,o=ae*.315,u=!!(M&&k),w=y==="aire";u&&pe.getByteFrequencyData(Ue),V.clearRect(0,0,ae,ae),V.lineCap="round";for(let m=0;m<72;m++){let C=Math.abs((m+36)%72-36)/36,x=u?Math.pow(Ue[2+Math.floor(C*58)]/255,
1.5):0,Ce=st?.05:.05+.035*Math.sin(e/700+m*.7);t[m]+=(Math.max(x,Ce)-t[m])*.38;let et=m/72*Math.PI*2+Math.PI/2,dt=3+t[m]*ae*.15,vt=Math.cos(et),bt=Math.sin(et);V.strokeStyle=O?"rgba(180,160,200,.35)":`hsla(${8+t[m]*42},1\
00%,${46+t[m]*24}%,${u?.95:.4})`,V.lineWidth=ae*.0135,V.beginPath(),V.moveTo(a+vt*o,a+bt*o),V.lineTo(a+vt*(o+dt),a+bt*(o+dt)),V.stroke()}if(w){let m=.5+.5*Math.sin(e/420);V.strokeStyle=`rgba(255,70,20,${.25+m*.35})`,V.lineWidth=
2,V.beginPath(),V.arc(a,a,o-5,0,7),V.stroke()}}requestAnimationFrame(r);let p=null,b=null;function c(){if(p||y!=="lista")return;if(b){b.pause(),b=null,f();return}if(!k||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(
tt)?tt:"",a=new MediaRecorder(ke.stream,e?{mimeType:e}:{}),o=[];p=a;let u=6,w=i("grabarme"),m=()=>{w.textContent=u?"Habla ahora… "+u:"Un momento…",N("Grabando tu prueba. Solo la oyes tú.","bien"),u-- >0?setTimeout(m,
1e3):a.stop()};a.ondataavailable=C=>{C.data.size&&o.push(C.data)},a.onstop=()=>{p=null;let C=URL.createObjectURL(new Blob(o,{type:a.mimeType})),x=new Audio(C);b=x,x.onended=x.onpause=()=>{URL.revokeObjectURL(C),b===x&&(b=
null),f()},x.play().catch(()=>{b=null,f()}),f()},a.start(),m()}let h=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+l.shortcode+"/",v=(e,a)=>JSON.stringify({type:"hello",data:{mime:tt,user:e.
u,password:e.p,audio:{channels:2,bitrate:a}}});function d(e,a){let o=String(e&&e.reason||"");return/auth/i.test(o)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(
o)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(o)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está s\
in internet."}:{t:a?"La emisora cortó la conexión"+(o?" («"+o+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let E=()=>{let e=i("usuario").value.trim(),a=i(
"clave").value;return e&&a?{u:e,p:a}:null};function T(){let e=E();if(!e)return ee("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let a=i("comprobar");return a.disabled=!0,a.textContent="Comproband\
o…",ee(""),new Promise(o=>{let u=!1,w=!1,m=0,C=(Ce,et,dt)=>{w||(w=!0,clearTimeout(m),a.disabled=!1,a.textContent="Comprobar la clave",De=Ce,ee(et,dt),Ce&&P(e),f(),o(Ce))},x;try{x=new WebSocket(h(),"webcast")}catch{C(!1,
"No se pudo llegar a la emisora.","mal");return}m=setTimeout(()=>{try{x.close()}catch{}C(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),x.onopen=()=>{u=!0,x.send(v(e,128)),setTimeout(()=>{x.readyState===1&&
(C(!0,"Clave correcta. No salió nada al aire.","bien"),x.close(1e3))},wt)},x.onclose=Ce=>{let et=d(Ce,u);C(!1,et.t,"mal")}})}function P(e){if(g.usuario=e.u,j(),De=!0,window.PasswordCredential&&navigator.credentials)try{
navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function q(){if(y!=="lista")return Je();if(ie(""),!window.MediaRecorder||!MediaRecorder.
isTypeSupported(tt))return ie(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en C\
hrome.");if(He(),!i("titulo").value.trim())return ie("Ponle nombre a tu programa.","titulo");if(!E())return ie("Falta tu clave de locutor.",i("usuario").value.trim()?"clave":"usuario");if(!k&&!await je())return ie("Prime\
ro hay que abrir el micrófono.");if(b&&b.pause(),F&&F.live&&F.live.is_live&&(await oe(),F&&F.live&&F.live.is_live))return ie("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Te?Z():
_()}function _(){let e=0,a=o=>()=>{clearInterval(e),de(),o()};Me("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",
[["Elegir otro",a(()=>ie("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",a(Z)]]),e=setInterval(()=>{i("hoja").hidden?clearInterval(e):Te&&a(Z)()},150)}let U=0;function Z(){let e=3;y="conectando",f(),
window.scrollTo(0,0),Me("Sales al aire en",'<p class="cb-cuenta" id="cb-cuenta">3</p><p>Respira. En cuanto llegue a cero te escuchan.</p>',[["Todavía no",()=>{clearTimeout(U),y="lista",de(),f()}]]);let a=()=>{let o=i("c\
uenta");if(o&&(o.textContent=e),e-- >0){U=setTimeout(a,1e3);return}ze=i("mic"),de(),Ge=E(),te=0,Fe=0,fe=0,J=0,we=!1,ve()};a()}function ve(){clearTimeout(le),le=0;let e=Number(g.kbps)||128,a={ws:null,rec:null,abierto:!1,seguro:!1,
fin:!1};B=a,f();try{a.ws=new WebSocket(h(),"webcast")}catch{return Q(a,null)}let o=setTimeout(()=>{if(!a.abierto){try{a.ws.close()}catch{}Q(a,null)}},12e3);a.ws.onopen=()=>{if(clearTimeout(o),a.abierto=!0,B!==a){a.ws.close(
1e3);return}a.ws.send(v(Ge,e)),a.rec=new MediaRecorder(ke.stream,{mimeType:tt,audioBitsPerSecond:e*1e3}),a.rec.ondataavailable=u=>{u.data.size&&a.ws.readyState===1&&a.ws.send(u.data)},a.rec.start(1e3),setTimeout(()=>{B===
a&&a.ws.readyState===1&&X(a)},wt)},a.ws.onclose=u=>{clearTimeout(o),Q(a,u)}}function X(e){e.seguro=!0;let a=y==="volviendo";if(y="aire",fe=0,te||(te=Date.now()),P(Ge),ee(""),Ye(),!a){Ke(),W();try{history.pushState({afCabina:1},
"")}catch{}}Qe(),f(),setTimeout(oe,4e3)}function Q(e,a){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}if(B!==e)return;B=null;let o=d(a,e.abierto);if(!te||o.clave){ce(!!te?o.t:""),o.clave&&
(De=!1,ee(o.t,"mal")),ie(o.t,o.clave?"clave":"");return}if(y="volviendo",we=!1,fe||(fe=Date.now(),Fe=0),Date.now()-fe>Tt){ce("Se perdió la conexión y no se pudo volver.");return}le=setTimeout(ve,yt[Math.min(Fe++,yt.length-
1)]),f()}window.addEventListener("online",()=>{y==="volviendo"&&!B&&(clearTimeout(le),ve())});function Je(){if(y==="conectando"){ce("");return}Me("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.\
</p>",[["Seguir al aire",de],["Sí, terminar",()=>{de(),ce("fin")},"fuerte"]])}function ce(e){clearTimeout(le),clearTimeout(U),le=0;let a=te?(Date.now()-te)/1e3:0,o=B;if(B=null,Ge=null,o){if(o.fin=!0,o.rec&&o.rec.state!==
"inactive")try{o.rec.stop()}catch{}try{o.ws.close(1e3)}catch{}}y="lista",te=0,O=!1,M&&$(se,1),Ee&&(Ee.release().catch(()=>{}),Ee=null);let u=ne();try{history.state&&history.state.afCabina&&history.back()}catch{}f(),oe(),
a&&u.then(w=>{$e=w,Me(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Et(a)}</dd>${J?`<dt\
>Máximo de oyentes</dt><dd>${J}</dd>`:""}${w?`<dt>Tu copia</dt><dd>${Lt(w.peso)}</dd>`:""}</dl>`,(w?[["Descargar la copia",()=>{let m=document.createElement("a");m.href=w.url,m.download=w.nombre,document.body.appendChild(
m),m.click(),m.remove()},"queda"]]:[]).concat([["Listo",de,"fuerte"]]))})}function Ye(){let e=i("titulo").value.trim(),a=i("habla").value.trim();g.titulo=e,g.habla=a,j(),B&&B.ws&&B.ws.readyState===1&&B.ws.send(JSON.stringify(
{type:"metadata",data:{title:e||"En vivo",artist:a||l.station}}))}function W(){let e=i("titulo").value.trim(),a=i("habla").value.trim();e&&(g.recientes=[{t:e,h:a}].concat((g.recientes||[]).filter(o=>o.t!==e)).slice(0,5),
j(),ue())}function ue(){let e=i("recientes"),a=(g.recientes||[]).filter(o=>o.t!==i("titulo").value.trim());e.textContent="",e.hidden=!a.length||y!=="lista",a.forEach(o=>{let u=document.createElement("button");u.type="but\
ton",u.textContent=o.t,u.onclick=()=>{i("titulo").value=o.t,i("habla").value=o.h||"",g.titulo=o.t,g.habla=o.h||"",j(),ue()},e.appendChild(u)})}let be=null;function Ke(){if(g.copia)try{let e=new MediaRecorder(ke.stream,{mimeType:tt,
audioBitsPerSecond:128e3}),a=[];e.ondataavailable=o=>{o.data.size&&a.push(o.data)},e.start(5e3),be={r:e,partes:a,t:i("titulo").value.trim(),d:new Date}}catch{be=null}}function ne(){let e=be;return be=null,e?($e&&(URL.revokeObjectURL(
$e.url),$e=null),new Promise(a=>{let o=()=>{let u=new Blob(e.partes,{type:"audio/webm"}),w=e.d,m=C=>String(C).padStart(2,"0");a(u.size?{url:URL.createObjectURL(u),peso:u.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g,
" ").trim()+" "+w.getFullYear()+"-"+m(w.getMonth()+1)+"-"+m(w.getDate())+" "+m(w.getHours())+"."+m(w.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")o();else{e.r.onstop=o;try{e.r.stop()}catch{o()}}})):Promise.resolve(
null)}let Le=0;function oe(){return clearTimeout(Le),fetch("/api/nowplaying/"+l.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{F=e;let a=e.listeners&&e.listeners.current||0,o=!!(e.live&&e.
live.is_live);y==="aire"&&(J=Math.max(J,a),o&&(we=!0)),i("oyentes").innerHTML=he.gente+" "+a+(a===1?" oyente":" oyentes"),i("oyentes").hidden=!1,xe()}).catch(()=>{F=null,xe()}).then(()=>{Le=setTimeout(oe,y==="aire"&&!we?
4e3:12e3)})}function xe(){let e=F&&F.now_playing&&F.now_playing.song,a=i("suena");y==="aire"?a.textContent=we?"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.":y==="vol\
viendo"?a.textContent="Se cortó la conexión. Volviendo a entrar sola…":y==="conectando"?a.textContent="Entrando a la emisora…":F?F.live&&F.live.is_live?a.textContent="Ahora mismo hay alguien al aire: "+(re(e&&e.title)||
"programa en vivo"):a.textContent="Suena "+(re(e&&e.title)||"la programación"):a.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…"}async function Qe(){
try{navigator.wakeLock&&y!=="lista"&&!Ee&&(Ee=await navigator.wakeLock.request("screen"),Ee.addEventListener("release",()=>{Ee=null}))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||(Qe(),M&&M.
state!=="running"&&M.resume().catch(()=>{}),y==="lista"&&oe())}),window.addEventListener("beforeunload",e=>{(y==="aire"||y==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(y===
"aire"||y==="volviendo"){try{history.pushState({afCabina:1},"")}catch{}Je()}});let s={audio:null,nodo:null,lista:[],i:-1};function D(e){for(let a of e)s.lista.push({f:a,t:a.name.replace(/\.[^.]+$/,"")});s.i<0&&s.lista.length&&
(s.i=0),I()}function L(e){let a=s.lista[e];if(a){if(He(),s.i=e,!s.audio){let o=s.audio=new Audio;s.nodo=M.createMediaElementSource(o),s.nodo.connect(Ve),o.onended=()=>s.i+1<s.lista.length?L(s.i+1):I(),o.onplay=o.onpause=
I,o.onerror=()=>{o.src&&(i("m-que").textContent="Esa canción no se puede tocar aquí.")}}a.u!==s.audio.src&&(a.u||(a.u=URL.createObjectURL(a.f)),s.audio.src=a.u),s.audio.play().catch(()=>{}),I()}}function I(){let e=s.audio&&
!s.audio.paused,a=s.lista[s.i];i("mesa").hidden=!s.lista.length,i("m-que").textContent=a?a.t:"",i("m-play").innerHTML=e?he.pausa:he.play,i("m-play").setAttribute("aria-label",e?"Pausar la música":"Tocar la música");let o=i(
"lista");o.textContent="",s.lista.forEach((u,w)=>{let m=document.createElement("li"),C=document.createElement("button"),x=document.createElement("button");C.type=x.type="button",C.textContent=u.t,C.className=w===s.i?"on":
"",C.onclick=()=>L(w),x.className="cb-x",x.innerHTML=he.quitar,x.setAttribute("aria-label","Quitar "+u.t),x.onclick=()=>{w===s.i&&s.audio&&s.audio.pause(),u.u&&URL.revokeObjectURL(u.u),s.lista.splice(w,1),s.i>=w&&(s.i=Math.
min(Math.max(s.i-(s.i>w?1:0),0),s.lista.length-1)),I()},m.append(C,x),o.appendChild(m)})}let z=(e,a)=>{e.textContent!==a&&(e.textContent=a)};function N(e,a){let o=i("dice");z(o,e),o.dataset.tono=a||""}function ee(e,a){let o=i(
"entrada-dice");o.hidden=!e,z(o,e),o.dataset.tono=a||""}function ie(e,a){let o=i("falta");if(o.hidden=!e,z(o,e),a){let u=i(a);u.scrollIntoView({block:"center",behavior:st?"auto":"smooth"}),setTimeout(()=>u.focus({preventScroll:!0}),
st?0:350)}}let ze=null;function Me(e,a,o){i("hoja").hidden&&(ze=document.activeElement),i("hoja-t").textContent=e,i("hoja-c").innerHTML=a;let u=i("hoja-b");u.textContent="",(o||[["Entendido",de,"fuerte"]]).forEach(([w,m,
C])=>{let x=document.createElement("button");x.type="button",x.textContent=w,x.className=C==="fuerte"?"cb-fuerte":"cb-suave",x.onclick=m,u.appendChild(x)}),i("hoja").hidden=!1,document.documentElement.classList.add("cb-t\
apado"),u.lastChild.focus({preventScroll:!0})}function de(){i("hoja").hidden=!0,document.documentElement.classList.remove("cb-tapado"),ze&&ze.focus&&ze.focus({preventScroll:!0})}function f(){let e=y==="aire",a=e||y==="vo\
lviendo";Se.dataset.fase=y,Se.dataset.mic=k?O?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",a),z(i("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volvie\
ndo…"}[y]),i("reloj").hidden=!a;let o=i("mic");o.querySelector(".cb-i").innerHTML=k&&O?he.micno:he.mic;let u=Ze?"Abriendo…":k?a?O?"Encender":"Silenciar":O?"Encender":"Apagar":"Probar micrófono";z(o.querySelector("b"),
u),i("prueba").hidden=!k||y!=="lista",p||(i("grabarme").textContent=b?"Parar la prueba":"Grabar 6 segundos y oírme");let w=i("aire");w.classList.toggle("cb-fin",y!=="lista"),z(w.querySelector("b"),y==="lista"?"Salir al \
aire":y==="conectando"?"Cancelar":"Terminar"),z(w.querySelector("small"),y==="lista"?"Te escucharán en toda la radio":y==="conectando"?"Todavía no te oyen":"La radio sigue con su programación"),i("cambiar").hidden=!e,
i("p-entrada").hidden=a,i("entrada-bien").hidden=!De,["kbps","copia"].forEach(m=>{i(m).disabled=a}),Se.querySelectorAll("[data-modo]").forEach(m=>m.setAttribute("aria-pressed",String(m.dataset.modo===g.modo))),ue(),xe(),
document.title=a?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}setInterval(()=>{te&&z(i("reloj"),Et((Date.now()-te)/1e3));let e=i("senal"),a=B&&B.ws?B.ws.bufferedAmount:0;if(e.hidden=y!=="aire",y==="aire"){
let o=a>g.kbps*125*4;z(e,o?"Internet lento: puede cortarse":"Conexión buena"),e.dataset.tono=o?"mal":"bien"}},500);let A=()=>{O=!O,$(se,O?0:1),lt=0,f()};i("mic").onclick=async()=>{if(!k){await je()&&N("Habla para probar\
: el fuego se mueve con tu voz.","bien");return}if(y==="lista"){it(),O=!1,$(se,1),$(Ae,0),i("oirme").setAttribute("aria-pressed","false"),N("Toca el micrófono para probarlo. Esto todavía no sale al aire."),f();return}A()},
i("aire").onclick=q,i("grabarme").onclick=c,i("oirme").onclick=e=>{let a=e.currentTarget.getAttribute("aria-pressed")!=="true";e.currentTarget.setAttribute("aria-pressed",String(a)),$(Ae,a?1:0)},i("entrada").addEventListener(
"submit",e=>{e.preventDefault(),T()}),i("ver").onclick=e=>{let a=i("clave"),o=a.type==="password";a.type=o?"text":"password",e.currentTarget.setAttribute("aria-pressed",String(o)),e.currentTarget.setAttribute("aria-label",
o?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>i(e).addEventListener("input",()=>{De=!1,i("entrada-bien").hidden=!0,ee(e==="usuario"&&/@/.test(i("usuario").value)?"Ese parece el usuario del pane\
l. Aquí va el de locutor.":"","ojo"),ie("")})),i("titulo").addEventListener("input",()=>{g.titulo=i("titulo").value,j(),ie(""),ue()}),i("habla").addEventListener("input",()=>{g.habla=i("habla").value,j()}),i("cambiar").
onclick=()=>{Ye(),W();let e=i("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},1800)},i("cual").onchange=e=>{g.mic=e.target.value,j(),k&&je()},Se.querySelectorAll("[data\
-modo]").forEach(e=>{e.onclick=()=>{g.modo=e.dataset.modo,j(),ot(),f(),k&&je()}}),i("vol").oninput=e=>{g.vol=Number(e.target.value),j(),M&&$(S,g.vol/100)},i("kbps").onchange=e=>{g.kbps=Number(e.target.value),j()},i("copi\
a").onchange=e=>{g.copia=e.target.checked,j()},i("archivos").onchange=e=>{D(e.target.files),e.target.value=""},i("m-play").onclick=()=>{s.audio&&!s.audio.paused?s.audio.pause():L(Math.max(s.i,0))},i("m-sigue").onclick=()=>L(
(s.i+1)%s.lista.length),i("m-vol").oninput=e=>{He(),$(Ve,Number(e.target.value)/100)},i("m-baja").onchange=e=>{g.baja=e.target.checked,j(),!g.baja&&M&&$(_e,1)},Se.addEventListener("click",e=>{let a=e.target.closest("[dat\
a-hoja]");if(a){let[o,u]=Mt(l)[a.dataset.hoja];Me(o,u)}else e.target.id==="cb-hoja"&&y!=="conectando"&&de()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!i("hoja").hidden&&y!=="conectando"){de();return}
(e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&k&&y!=="lista"&&A()}),i("titulo").value=g.titulo||"",i("habla").value=g.habla||"",i("vol").value=g.vol,
i("kbps").value=String(g.kbps),i("copia").checked=g.copia!==!1,i("m-baja").checked=g.baja!==!1,g.usuario&&(i("usuario").value=g.usuario,i("usuario").autocomplete="username",i("clave").autocomplete="current-password"),location.
pathname.indexOf("/dj")>0&&location.hostname!==l.officialHost&&/sslip\.io$/.test(location.hostname)&&N("Estás en la dirección antigua. Mejor abre la cabina en "+l.officialHost+".","ojo"),f(),oe(),window.__afCabina={fase:()=>y,
mudo:()=>O,confirmada:()=>we,nivel:()=>Oe,opciones:()=>Object.assign({},g)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="21";var l={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(l.gamesUrl="http://localhost:5073/juegos?incrustado=radio",l.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",l.officialHost="localhost",l.webOrigin=(function(){var t="";try{var n=location.ancestorOrigins;n&&n.length&&(t=n[0])}catch{}if(!t)try{t=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(t)?t:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(t){t.preventDefault(),window.__afInstallPrompt=
t;var n=document.getElementById("af-cta-install");n&&n.classList.add("ready")});var R=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),re=/[?&]afforce=1/.test(location.search),ge=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);ge&&document.documentElement.classList.add("af-account");var at="\
Volvemos en un momento";ge||(function(){var t=window.vueComponent;function n(r){return typeof r!="function"?r:function(p,b){try{b.locale="es_ES",b.localeShort="es",b.localeWithDashes="es-US";var c=b.componentProps&&b.componentProps.
player;c&&!c.offlineText&&(c.offlineText=at)}catch{}return r.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return t},set:function(r){t=n(r)}}),t&&(window.vueComponent=
t)}catch{}})();var ye=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),nt=ye&&/[?&]original=1/.test(location.search),Se=ye&&!nt;if(Se){document.documentElement.classList.add("af-ca\
bina");var i=function(){var t=document.getElementById("webdj");return t&&(t.id="webdj-original",t.hidden=!0),!!t};if(!i()){var g=new MutationObserver(function(){i()&&g.disconnect()});g.observe(document.documentElement,{childList:!0,
subtree:!0})}}var j=(function(){try{return window.self!==window.top}catch{return!0}})();j&&document.documentElement.classList.add("af-embedded");var y=!j&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").
matches||window.navigator.standalone===!0);y&&document.documentElement.classList.add("af-standalone");var O=!1;if(j){window.addEventListener("message",function(t){if(!(t.source!==window.parent||t.origin!==l.webOrigin)){var n=t.
data;n&&n.af==="web"&&n.tipo==="hola"&&(O=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},l.webOrigin)}catch{}}function te(t){if(!O)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:t},
l.webOrigin),!0}catch{return!1}}function Fe(t){try{window.open(t,"_blank","noopener")}catch{}}(function(){var t=document.querySelector('meta[name="theme-color"]');t||(t=document.createElement("meta"),t.name="theme-color",
document.head.appendChild(t)),t.content=l.themeColor,ge||(document.title=ye?"Cabina · Avivando el Fuego Radio":l.title),document.documentElement.lang="es"})();var fe=(function(){var t,n,r,p,b=0,c=!1,h=0,v=0,d,E,T,P,q,_=[],
U=0,Z=.75,ve=.75,X=12,Q=new Float32Array(X*3),Je=1e3/30,ce=!1,Ye="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",W=["precision highp float;","varying vec2 vUv;","uniform sample\
r2D uMask;","uniform float uTime;","uniform float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+X+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=\
floor(p),f=fract(p);f=f*f*(3.0-2.0*f);"," float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=\
0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i\
=0;i<"+X+";i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.\
y*6.0 - t*1.9));"," float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n\
2-0.5)*0.09,-up*1.9));"," float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothst\
ep(0.03,0.19,heat));"," col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col\
=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat\
*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(col,alpha);","}"].join(`
`);function ue(s,D){var L=n.createShader(s);return n.shaderSource(L,D),n.compileShader(L),n.getShaderParameter(L,n.COMPILE_STATUS)?L:(console.warn("[af13]",n.getShaderInfoLog(L)),null)}function be(){var s=ue(n.VERTEX_SHADER,
Ye),D=ue(n.FRAGMENT_SHADER,W);if(!s||!D||(r=n.createProgram(),n.attachShader(r,s),n.attachShader(r,D),n.linkProgram(r),!n.getProgramParameter(r,n.LINK_STATUS)))return!1;n.useProgram(r);var L=n.createBuffer();n.bindBuffer(
n.ARRAY_BUFFER,L),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);var I=n.getAttribLocation(r,"p");return n.enableVertexAttribArray(I),n.vertexAttribPointer(I,2,n.FLOAT,!1,0,0),d=n.getUniformLocation(
r,"uTime"),E=n.getUniformLocation(r,"uTrail"),T=n.getUniformLocation(r,"uAspect"),P=n.getUniformLocation(r,"uBoost"),p=n.createTexture(),n.bindTexture(n.TEXTURE_2D,p),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,
gt()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,
n.TEXTURE_MAG_FILTER,n.LINEAR),n.uniform1i(n.getUniformLocation(r,"uMask"),0),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),!0}function Ke(s){if(q=s,t=document.createElement("canvas"),t.id="af-firetext\
-canvas",n=t.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!n||!be())return n=null,!1;s.appendChild(t),ne(),window.addEventListener("resize",ne,{passive:!0}),t.addEventListener("webglcontextlost",function(L){
L.preventDefault(),ce=!0,xe(),q.classList.remove("af-arde")}),t.addEventListener("webglcontextrestored",function(){ce=!1,be()&&(ne(),R?Qe():document.hidden||oe())});function D(L,I){var z=q.getBoundingClientRect(),N=(L-z.
left)/z.width,ee=1-(I-z.top)/z.height;N<-.1||N>1.1||ee<-.1||ee>1.1||(_.unshift({x:N,y:ee,s:1}),_.length>X&&(_.length=X),U=performance.now())}return window.addEventListener("pointermove",function(L){D(L.clientX,L.clientY)},
{passive:!0}),window.addEventListener("touchmove",function(L){var I=L.touches[0];I&&D(I.clientX,I.clientY)},{passive:!0}),!0}function ne(){if(t){var s=Math.min(window.devicePixelRatio||1,H?3:2),D=t.clientWidth||700,L=t.clientHeight||
350;t.width=Math.round(D*s),t.height=Math.round(L*s),n.viewport(0,0,t.width,t.height),T&&(n.useProgram(r),n.uniform1f(T,D/L))}}function Le(s){if(c&&(re?b=setTimeout(function(){Le(performance.now())},50):b=requestAnimationFrame(
Le),!(!re&&s-v<Je))){v=s,h||(h=s);var D=(s-h)/1e3;Z+=(ve-Z)*.06,s-U>2200&&(_.unshift({x:.5+.38*Math.sin(D*.5),y:.62+.18*Math.sin(D*.33+1.7),s:.6}),_.length>X&&(_.length=X));for(var L=0;L<X;L++){var I=_[L];I?(I.s*=.945,Q[L*
3]=I.x,Q[L*3+1]=I.y,Q[L*3+2]=I.s):Q[L*3+2]=0}n.uniform1f(d,D),n.uniform1f(P,Z),n.uniform3fv(E,Q),n.drawArrays(n.TRIANGLE_STRIP,0,4),q.classList.add("af-arde")}}function oe(){c||!n||ce||(c=!0,v=0,re?b=setTimeout(function(){
Le(performance.now())},30):b=requestAnimationFrame(Le))}function xe(){re||(c=!1,b&&(cancelAnimationFrame(b),clearTimeout(b)),b=0)}function Qe(){!n||ce||(n.uniform1f(d,6),n.uniform1f(P,.9),Q[0]=.5,Q[1]=.6,Q[2]=.9,n.uniform3fv(
E,Q),n.drawArrays(n.TRIANGLE_STRIP,0,4),q.classList.add("af-arde"))}return{mount:function(s){s.setAttribute("role","img"),s.setAttribute("aria-label","Avivando el Fuego"),s.innerHTML=mt("grande");var D=!1;try{D=Ke(s)}catch{}
D&&(R?Qe():oe())},play:function(){R||oe()},pause:xe,setIntensity:function(s){ve=.55+Math.max(0,Math.min(1,s))*.75}}})(),le=(function(){var t=28,n=[],r,p=0,b=!1,c=0;function h(d){r=document.createElement("div"),r.id="af-v\
iz";for(var E=0;E<t;E++){var T=document.createElement("span");T.className="af-viz-bar",r.appendChild(T),n.push(T)}d.appendChild(r)}function v(){if(b){var d=0;c+=.06;for(var E=0;E<t;E++){var T=.45+.4*Math.sin(c+E*.5)*Math.
sin(c*.7+E);T=.15+Math.abs(T)*.85,n[E].style.transform="scaleY("+T.toFixed(3)+")",d+=T}fe.setIntensity(d/t||0),re?p=setTimeout(v,90):p=requestAnimationFrame(v)}}return{mount:function(d){h(d)},play:function(){b||(b=!0,v())},
pause:function(){re||(b=!1,p&&(cancelAnimationFrame(p),clearTimeout(p)),p=0)}}})();function J(t){var n=document.createElement("div");return n.innerHTML=t.trim(),n.firstChild}var we='<svg viewBox="0 0 24 24" fill="none" s\
troke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>',B='<svg viewBox="0 0\
 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><pat\
h d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ge='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d\
="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',De='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20"\
 height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',F='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap\
="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',Ee='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span><div id="af\
-firetext"></div><p id="af-tagline">'+l.tagline+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type="button">'+De+'<span>Juegos</span></button><a id="af\
-cta-ministry" href="'+l.ministryUrl+'" target="_blank" rel="noopener">'+we+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+B+'<span>Compartir</span></button><button id="af-cta-install" type="button\
">'+Ge+"<span>Instalar app</span></button></div></header>",$e='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</\
b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+l.station+'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 2\
4/7</b></div></div></div></div>',M='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button><h3>Llévate la radio como app</h3><p class="af-muted"\
>Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class\
="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong\
>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> ar\
riba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barr\
a de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div></div></div>',Re='<div id="af-timer" class="af-\
overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p><div id="\
af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" type="button" data-min="60">1 hora</button><button\
 class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',me='<div id="af-toast" role="status" aria-live="polite"></di\
v>',ke='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></butt\
on><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+l.ministryUrl+'" target="_blank" rel="noopener">'+we+'<span>Ministerio</span></a><button id="af-games-x" type="button\
" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',S=(function(){var t=[1e3,2e3,4e3,8e3,15e3,3e4],n=12e3,r=15e3,p=2e4,b={normal:"/listen/"+l.shortcode+"/radio.mp3",ligero:"/\
listen/"+l.shortcode+"/ligero.aac"},c=null,h=!1,v="idle",d=0,E=0,T=0,P=0,q=0,_=0,U=0,Z=-1,ve=0,X=Je(),Q=[];function Je(){try{var f=localStorage.getItem("af:calidad");if(f==="normal"||f==="ligero")return f}catch{}var A=navigator.
connection;return A&&(A.saveData||/(^|-)(2g|3g)$/.test(String(A.effectiveType||"")))?"ligero":"normal"}function ce(){for(var f=[],A=[/^https:/.test(location.protocol)&&location.hostname!=="localhost"?location.origin:null].
concat(l.servers),e=0;e<A.length;e++)A[e]&&f.indexOf(A[e])<0&&f.push(A[e]);return f}function Ye(){var f=ce(),A=f[E%f.length]+b[X];return A+"?af="+Date.now()}function W(f){v!==f&&(v=f,ue())}function ue(){for(var f=0;f<Q.length;f++)
try{Q[f](v)}catch{}}function be(){return t[Math.min(Math.max(d,1)-1,t.length-1)]}function Ke(){return c||(c=new Audio,c.preload="none",c.setAttribute("playsinline",""),c.addEventListener("playing",Le),c.addEventListener(
"timeupdate",oe),c.addEventListener("waiting",xe),c.addEventListener("stalled",xe),c.addEventListener("error",function(){c.getAttribute("src")&&s()}),c.addEventListener("ended",function(){s()}),c.addEventListener("pause",
D),ee(),c)}function ne(){if(clearTimeout(T),clearTimeout(P),T=0,!!h){if(Ke(),navigator.onLine===!1){W("offline");return}W(d?"reconnecting":"connecting"),ve=Date.now()+1500;try{c.pause()}catch{}c.src=Ye(),U=Date.now(),Z=-1;
var f=null;try{f=c.play()}catch{}f&&f.catch&&f.catch(function(A){if(h){var e=A&&A.name;if(e!=="AbortError"){if(e==="NotAllowedError"){W("tap");return}s()}}}),P=setTimeout(s,r),Qe()}}function Le(){clearTimeout(P),U=Date.now(),
W("playing"),clearTimeout(q),d&&(q=setTimeout(function(){d=0,ue()},p))}function oe(){var f=c.currentTime;f!==Z&&(Z=f,U=Date.now(),h&&(v==="buffering"||v==="reconnecting"||v==="connecting")&&!c.paused&&W("playing"))}function xe(){
h&&v==="playing"&&W("buffering")}function Qe(){clearInterval(_),_=setInterval(function(){if(!h){clearInterval(_),_=0;return}(v==="playing"||v==="buffering")&&Date.now()-U>n&&s()},2e3)}function s(){if(h&&!(v==="reconnecti\
ng"&&T)){if(clearTimeout(P),clearTimeout(q),d++,E++,navigator.onLine===!1){W("offline");return}W("reconnecting"),T=setTimeout(ne,be())}}function D(){!h||Date.now()<ve||v==="reconnecting"&&T||(clearTimeout(P),d++,W("recon\
necting"),T=setTimeout(ne,d<=1?1500:be()))}function L(){h=!0,d=0,E=0,Ke(),ne(),G.manejar(),G.actualizar()}function I(){if(h=!1,clearTimeout(T),clearTimeout(P),clearTimeout(q),clearInterval(_),T=P=q=_=0,c){ve=Date.now()+1500;
try{c.pause()}catch{}c.removeAttribute("src");try{c.load()}catch{}}W(c?"paused":"idle")}function z(){h&&v!=="tap"?I():L()}function N(f){if(!(f!=="normal"&&f!=="ligero")){try{localStorage.setItem("af:calidad",f)}catch{}f!==
X&&(X=f,E=0,h&&(d=0,ne()),ue())}}function ee(){if(c){var f=document.querySelector('.radio-control-volume-slider input[type="range"]');if(f){var A=Number(f.value)/(Number(f.max)||100);isFinite(A)&&(c.volume=Math.max(0,Math.
min(1,A)))}var e=document.querySelector(".radio-control-volume button");if(e){var a=String(e.getAttribute("aria-label")||e.getAttribute("title")||"").toLowerCase();c.muted=!!a&&!/^(silenciar|mute)/.test(a)}}}function ie(f){
var A=f.closest&&f.closest(".dropdown");if(A){var e=A.querySelector(".dropdown-toggle"),a=A.querySelector(".dropdown-menu");e&&(e.classList.remove("show"),e.setAttribute("aria-expanded","false")),a&&a.classList.remove("s\
how")}}var ze={connecting:"Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Me(){var f=document.
documentElement,A=h&&v!=="tap";f.classList.toggle("af-sonando",A),f.classList.toggle("af-ocupado",A&&v!=="playing");var e=document.querySelector(".radio-control-play-button");if(e){var a=A?"Pausar la radio":"Escuchar la \
radio";e.getAttribute("aria-label")!==a&&(e.setAttribute("aria-label",a),e.setAttribute("title",a))}var o=document.getElementById("af-estado"),u=document.querySelector(".radio-controls");if(!o&&u&&(o=J('<p id="af-estado"\
 role="status" aria-live="polite" hidden></p>'),u.insertAdjacentElement("afterend",o)),o){var w=h?v==="reconnecting"?d>2?"Se cortó la señal · reconectando sola (intento "+d+")…":"Se cortó la señal · volviendo a cone\
ctar…":ze[v]||"":"";o.textContent!==w&&(o.textContent=w),o.hidden=!w}var m=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(m&&m.firstChild&&m.firstChild.nodeType===3){var C=X==="ligero"?"Ahor\
ra datos · 64 kbps":"Calidad normal · 192 kbps";m.firstChild.nodeValue!==C&&(m.firstChild.nodeValue=C)}}function de(){document.addEventListener("click",function(A){var e=A.target;if(!(!e||!e.closest)){if(e.closest(".ra\
dio-control-play-button")){A.preventDefault(),A.stopImmediatePropagation(),z();return}var a=e.closest(".radio-control-select-stream .dropdown-item");if(a){A.preventDefault(),A.stopImmediatePropagation(),N(/ahorra|ligero|64\s?kbps|\.aac/i.
test(a.textContent||"")?"ligero":"normal"),ie(a),Me();return}e.closest(".radio-control-volume button")&&setTimeout(ee,0)}},!0),document.addEventListener("input",function(A){A.target&&A.target.closest&&A.target.closest(".\
radio-control-volume-slider")&&ee()},!0),window.addEventListener("online",function(){h&&v!=="playing"&&(d=Math.max(d,1),ne())}),window.addEventListener("offline",function(){h&&v!=="playing"&&(clearTimeout(T),T=0,W("offli\
ne"))});function f(){document.hidden||!h||(v==="reconnecting"||v==="offline"||c&&c.paused&&v!=="tap"||(v==="playing"||v==="buffering")&&Date.now()-U>n)&&(d=Math.max(d,1),ne())}document.addEventListener("visibilitychange",
f),window.addEventListener("pageshow",f),window.addEventListener("focus",f),Q.push(function(){Me(),G.actualizar()})}return{instalar:de,play:L,pause:I,toggle:z,pintar:Me,ponerCalidad:N,estado:function(){return v},sonando:function(){
return h&&v!=="tap"},calidad:function(){return X},_audio:function(){return c},_intento:function(){return d}}})();function K(t){return String(t||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var G=(function(){var t="mediaSession"in navigator?navigator.mediaSession:null,n="",r=null,p=0;function b(){if(!t)return;function d(E,T){
try{t.setActionHandler(E,T)}catch{}}d("play",function(){S.play()}),d("pause",function(){S.pause()}),d("stop",function(){S.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(E){
d(E,null)})}function c(){var d=Ae();return r&&(!d.title||r.at>Date.now()-3e4)&&(d={title:r.title||d.title,artist:r.artist||d.artist,art:r.art||d.art}),d}function h(){if(t){var d=c(),E=K(d.title)||l.station,T=K(d.artist)||
(d.title?l.station:"En vivo · "+l.tagline),P=d.art||l.logo,q=E+"|"+T+"|"+P,_=t.metadata,U=!!_&&_.title===E&&_.artist===T&&!!_.artwork&&_.artwork.length===6;if((q!==n||!U)&&typeof window.MediaMetadata=="function")try{t.metadata=
new window.MediaMetadata({title:E,artist:T,album:l.station,artwork:[96,128,192,256,384,512].map(function(Z){return{src:P,sizes:Z+"x"+Z}})}),n=q}catch{}try{t.playbackState=S.sonando()?"playing":S.estado()==="idle"?"none":
"paused"}catch{}clearTimeout(p),S.sonando()&&(p=setTimeout(v,2e4))}}function v(){!window.fetch||!S.sonando()||fetch("/api/nowplaying/"+l.shortcode,{cache:"no-store"}).then(function(d){return d.json()}).then(function(d){var E=d&&
d.now_playing&&d.now_playing.song;E&&(r={title:E.title||E.text||"",artist:E.artist||"",art:E.art||"",at:Date.now()})}).catch(function(){}).then(h)}return{manejar:b,actualizar:h,consultar:v}})();!ge&&!ye&&S.instalar(),window.
__afRadio=S;function se(){var t=navigator.userAgent;return/iPhone|iPad|iPod/i.test(t)?"ios":/Android/i.test(t)?"android":"desktop"}function Ne(){if(!(ge||nt||document.getElementById("af-hero"))){var t=document.querySelector(
"main")||document.querySelector(".public-page")||document.body;if(Se){At({CFG:l,letras:mt("chico"),donde:t,limpiarTitulo:K,movil:H});return}t.insertAdjacentElement("afterbegin",J(Ee)),document.body.appendChild(J($e)),document.
body.appendChild(J(M)),document.body.appendChild(J(Re)),document.body.appendChild(J(me)),j||document.body.appendChild(J(ke)),fe.mount(document.getElementById("af-firetext")),le.mount(document.getElementById("af-viz-mount")),
R||le.play();var n=se(),r=document.querySelector('.af-tab[data-tab="'+n+'"]'),p=document.querySelector('.af-pane[data-pane="'+n+'"]');if(r&&r.classList.add("active"),p&&p.classList.add("active"),Ze(),_e(),ut(),!j&&location.
hash==="#juegos"&&location.hostname===l.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Te.open()}if(!j&&location.hash==="#instalar"){try{history.replaceState(history.state,
"",location.pathname+location.search)}catch{}y||pe("af-inst")}}}function Ae(){function t(p){var b=document.querySelector(p);return b?(b.innerText||"").trim():""}var n=document.querySelector("img.album_art"),r=t(".now-pla\
ying-title");return r===at&&(r=""),{title:r,artist:t(".now-playing-artist"),art:n?n.src:""}}function Ve(){var t=Ae();document.getElementById("af-np-art").src=t.art||"",document.getElementById("af-np-title").textContent=t.
title||"—",document.getElementById("af-np-artist").textContent=t.artist||""}function _e(){G.manejar(),G.actualizar(),S.pintar()}function pe(t){var n=document.getElementById(t);n&&(t==="af-np"&&(Ve(),window.__afNPT&&clearInterval(
window.__afNPT),window.__afNPT=setInterval(Ve,1500)),n.classList.add("show"),document.body.style.overflow="hidden")}function k(t){var n=document.getElementById(t);n&&(n.classList.remove("show"),document.body.style.overflow=
"",t==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function qe(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=
null})),pe("af-inst")}function Ze(){document.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest("a.album-art");if(n){t.preventDefault(),pe("af-np");return}if(t.target.closest&&t.target.closest(
"#af-cta-install")){if(t.preventDefault(),j){Fe(l.radioUrl+"#instalar");return}qe();return}if(t.target.closest&&t.target.closest("#af-cta-share")){t.preventDefault(),it();return}if(t.target.closest&&t.target.closest("#af\
-cta-games")){if(t.preventDefault(),te(l.webGames))return;if(j){Fe(l.radioUrl+"#juegos");return}Te.open();return}if(t.target.closest&&t.target.closest("#af-cta-ministry")&&te(l.webMinistry)){t.preventDefault();return}if(t.
target.closest&&t.target.closest("#af-games-x")){t.preventDefault(),Te.close(!0);return}if(t.target.closest&&t.target.closest("#af-games-play")){t.preventDefault();var r=document.querySelector(".radio-control-play-button");
r&&r.click(),setTimeout(Te.sync,250);return}if(t.target.closest&&t.target.closest("#af-timer-chip")){t.preventDefault();var p=document.getElementById("af-timer-cancel");p&&(p.hidden=!Y.end),pe("af-timer");return}var b=t.
target.closest&&t.target.closest(".af-opt");if(b){st(parseInt(b.getAttribute("data-min"),10));return}if(t.target.closest&&t.target.closest("#af-timer-cancel")){ae(!1);return}var c=t.target.getAttribute&&t.target.getAttribute(
"data-close");if(c){k(c);return}if(t.target.classList&&t.target.classList.contains("af-overlay")){k(t.target.id);return}var h=t.target.getAttribute&&t.target.getAttribute("data-tab");if(h){document.querySelectorAll(".af-\
tab").forEach(function(d){d.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(d){d.classList.remove("active")}),t.target.classList.add("active");var v=document.querySelector('.af-pane[da\
ta-pane="'+h+'"]');v&&v.classList.add("active")}}),document.addEventListener("keydown",function(t){t.key==="Escape"&&(k("af-np"),k("af-inst"),k("af-timer"))})}var Te=(function(){var t=null,n=!1,r=0;function p(){if(t){var h=ct(),
v=document.getElementById("af-games-play");v&&(v.classList.toggle("on",h),v.setAttribute("aria-label",h?"Pausar la radio":"Seguir la radio"));var d=Ae(),E=document.getElementById("af-games-np");E&&(E.querySelector("span").
textContent=h?"La radio sigue sonando":"La radio está en pausa",E.querySelector("b").textContent=d.title?d.title+(d.artist?" · "+d.artist:""):"")}}function b(){if(location.hostname!==l.officialHost){location.href=l.radioUrl+
"#juegos";return}if(t=t||document.getElementById("af-games"),!(!t||n)){var h=document.getElementById("af-games-frame");if(!h.firstChild){var v=document.createElement("iframe");v.src=l.gamesUrl,v.title="Juegos del ministe\
rio",v.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),v.setAttribute("allowfullscreen",""),h.appendChild(v)}t.hidden=!1,n=!0,document.documentElement.classList.add("af-games-open");
try{history.pushState({afGames:1},"")}catch{}p(),clearInterval(r),r=setInterval(p,2e3)}}function c(h){if(!(!t||!n)&&(t.hidden=!0,n=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(r),r=0,h))try{
history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){n&&c(!1)}),{open:b,close:c,sync:p}})(),Ie=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,
"Calidad normal · 192 kbps"]];function He(){for(var t=document.querySelectorAll(".radio-control-select-stream"),n=0;n<t.length;n++)for(var r=document.createTreeWalker(t[n],NodeFilter.SHOW_TEXT,null),p;p=r.nextNode();){var b=(p.
nodeValue||"").trim();if(b){for(var c=0;c<Ie.length;c++)if(Ie[c][0].test(b)){b!==Ie[c][1]&&(p.nodeValue=Ie[c][1]);break}}}}var ot=0;function $(t){var n=document.getElementById("af-toast");n&&(n.textContent=t,n.classList.
add("show"),clearTimeout(ot),ot=setTimeout(function(){n.classList.remove("show")},3400))}function je(){var t=l.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(
l.shareUrl).then(function(){$("Enlace copiado: "+t)},function(){$("Comparte: "+t)}):$("Comparte: "+t)}function it(){var t={title:l.station,text:"Escucha "+l.station+" en vivo, las 24 horas.",url:l.shareUrl};if(navigator.
share){navigator.share(t).catch(function(n){(!n||n.name!=="AbortError")&&je()});return}je()}function rt(){var t=document.querySelector(".public-page .card .card-body.buttons");t&&(document.getElementById("af-next")||(t.insertAdjacentElement(
"afterbegin",J('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),Pe="",Xe()),document.getElementById("af-timer-chip")||(t.appendChild(J('<button id="af-timer-chip" type="button">'+F+"<span>Temporizador</\
span></button>")),V()))}var Pe="";function Xe(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+l.shortcode,{cache:"no-store"}).then(function(t){return t.json()}).then(function(t){Oe.poner(t);var n=t&&!(t.live&&
t.live.is_live)&&t.playing_next&&t.playing_next.song,r=document.getElementById("af-next");if(r){var p=n?n.title?n.title+(n.artist?" · "+n.artist:""):n.text||"":"";p&&p!==Pe&&(r.querySelector("b").textContent=p,Pe=p),r.hidden=
!p}}).catch(function(){})}var Oe=(function(){var t="";function n(r){var p=r&&r.live&&r.live.is_live,b=p&&r.now_playing&&r.now_playing.song||{},c=p&&!/@/.test(r.live.streamer_name||"")?K(r.live.streamer_name):"",h=p?K(b.title):
"",v=p?K(b.artist):"";(/^en vivo\b/i.test(h)||h===l.station)&&(h="");var d=p?"v|"+c+"|"+h+"|"+v:"";if(d!==t){t=d,document.documentElement.classList.toggle("af-envivo",!!p);var E=document.querySelector("#af-live b"),T=document.
getElementById("af-envivo"),P=document.querySelector(".af-np-live b");if(E&&(E.textContent=p?"EN VIVO AHORA":"AL AIRE · 24/7"),P&&(P.textContent=p?"EN VIVO AHORA":"AL AIRE"),T&&(T.textContent="",T.hidden=!p,p)){var q=document.
createElement("b");q.textContent=h||"Estamos en vivo",T.appendChild(q);var _=v||c;if(_){var U=document.createElement("span");U.textContent="con "+_,T.appendChild(U)}}document.title=p?"● En vivo: "+(h||c||v||l.station):
l.title}}return{poner:n}})();(function(){if(ge||ye||!window.fetch)return;var t=Date.now(),n=!1;function r(){return!S.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("a\
f-games-open")}function p(){n&&r()&&!document.hidden&&(n=!1,location.reload())}function b(c){if(!document.hidden){if(n){p();return}Date.now()-t<c||(t=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).
then(function(h){return h.ok?h.text():""}).then(function(h){var v=/__afVersion\s*=\s*["']([^"']+)["']/.exec(h);v&&v[1]!==window.__afVersion&&(n=!0,p())}).catch(function(){}))}}document.addEventListener("visibilitychange",
function(){b(20*6e4)}),window.addEventListener("pageshow",function(c){b(c.persisted?6e4:20*6e4)}),window.__afMirarVersion=b})();var Y={end:0,iv:0};function ct(){return S.sonando()}function We(){for(var t=document.querySelectorAll(
"audio"),n=0;n<t.length;n++){var r=t[n];if(r.getAttribute("src")){var p=!r.paused;try{r.pause()}catch{}r.removeAttribute("src");try{r.load()}catch{}p&&!S.sonando()&&S.play()}}}function lt(){S.sonando()&&S.pause()}function ft(t){
return(t<10?"0":"")+t}function Be(t){return t<60?t+" min":Math.floor(t/60)+" h"+(t%60?" "+t%60:"")}function V(){var t=document.getElementById("af-timer-chip");if(t){var n=t.querySelector("span"),r=Y.end-Date.now();if(!Y.
end||r<=0){n.textContent="Temporizador",t.classList.remove("on"),t.setAttribute("aria-label","Temporizador para apagar la radio");return}var p=Math.floor(r/6e4),b=Math.floor(r%6e4/1e3);n.textContent="Se apaga en "+p+":"+
ft(b),t.classList.add("on"),t.setAttribute("aria-label","La radio se apaga en "+(p+1)+" minutos. Toca para cambiarlo")}}function Ue(){if(Y.end&&Date.now()>=Y.end){ae(!0),lt(),$("La radio se apagó. ¡Que descanses!");return}
V()}function st(t){t&&(Y.end=Date.now()+t*6e4,clearInterval(Y.iv),Y.iv=setInterval(Ue,1e3),V(),k("af-timer"),$("La radio se apagará en "+Be(t)+"."))}function ae(t){Y.end=0,clearInterval(Y.iv),Y.iv=0,V(),t||(k("af-timer"),
$("Temporizador quitado."))}function ut(){He(),rt();var t=!1,n=new MutationObserver(function(){t||(t=!0,setTimeout(function(){t=!1,He(),rt(),We(),S.pintar(),G.actualizar()},60))});n.observe(document.querySelector(".publi\
c-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(Xe,3e4),window.addEventListener("pageshow",Ue),window.addEventListener("focus",Ue)}document.addEventListener("visibilitychange",function(){ge||
ye||(document.hidden?(fe.pause(),le.pause()):(fe.play(),R||le.play(),Xe(),Ue()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ne):Ne()})();})();