/* AVIVANDO EL FUEGO · Radio · v32 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var St=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function At(){let n=document.createElement("canvas");n.width=1408,n.height=704;let i=n.getContext("2d");i.fillStyle="#fff";for(let b of St)i.save(),i.translate(
b.x,b.y),i.scale(b.e,b.e),i.fill(new Path2D(b.d)),i.restore();return n}function st(n){return'<svg class="af-letras" viewBox="'+(n==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+n+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+St.map(b=>'<path \
fill="url(#af-g-'+n+')" transform="translate('+b.x+" "+b.y+") scale("+b.e+')" d="'+b.d+'"/>').join("")+"</svg>"}var Va=n=>(n=Math.max(0,Math.round(n||0)),Math.floor(n/60)+":"+String(n%60).padStart(2,"0")),Mt=n=>{let i=Math.max(1,Math.round(n/60));return i<60?i+" min":Math.floor(i/60)+" h"+(i%60?" "+i%60+" min":"")},lt=n=>String(n||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),no=n=>n.charAt(0).toUpperCase()+n.slice(1),io=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],kt=n=>no(io.reduce((i,[b,$])=>i.replace(b,$),n)),Ct=n=>n+(n===1?" canción":" canciones"),ct=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],ro=n=>{let i=ct.find(([b])=>b.test(n));return i?i[1]:n},ut='<div class="cb-abre" data-abre role="group" aria-label="Tu mi\
crófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dejar cerrado</button></div>',dt='<button type="button" class="cb-llave" data-llave \
hidden><i></i><span><b></b><small></small></span></button>',Lt=n=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${n.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${n.sigue}</button>
        </div>`,xt=n=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${n.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <p class="cb-luego" id="cb-m-luego"></p>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${n.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${n.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${n.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${n.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${n.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${n.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,qt=n=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${n.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${n.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,jt=n=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${n.quitar}</button>
      <div class="cb-busca">${n.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${ut}${dt}</div>
  </div></div>`;function Dt(n){let{$:i,I:b,CFG:$,O:v,recordar:ce,motor:ue,limpiarTitulo:B,movil:D}=n,d="/api/station/"+$.shortcode+"/",w=o=>o.f?o.u||(o.u=URL.createObjectURL(o.f)):d+"file/"+o.id+"/play",C=(o,s,u)=>{let A=document.
createElement(o);return s&&(A.className=s),u!=null&&(A.textContent=u),o==="button"&&(A.type="button"),A},h=(o,s)=>{o.textContent!==s&&(o.textContent=s)},ie=null,L,j,Z,H,K,Q,V,f=null,P=!1,me=!1,Ne=1,je=0,ge=0,O=(v.fila||[]).
slice(),I=O.length?0:-1,Ge=(o,s)=>(o==null?s:o)/100,ze=(o,s,u)=>{let A=ie.currentTime,U=o.gain,R=U.value;U.cancelScheduledValues(A),U.setValueAtTime(R,A),U.linearRampToValueAtTime(s,A+u)};function De(o){ie=o.ctx,L=o.G(Ge(
v.volMus,60)),j=o.G(1),Z=o.G(Ge(v.volSep,80)),L.connect(j),[j,Z].forEach(u=>{u.connect(o.maestro),u.connect(o.casa)});let s=(u,A)=>{let U=new Audio,R=o.G(A);U.preload="auto",ie.createMediaElementSource(U).connect(R),R.connect(
u);try{U.load()}catch{}return{a:U,g:R,m:null,src:"",t:0,espera:!1}};H=s(L,0),K=s(L,0),Q=s(Z,1),V=s(o.casa,1),[H,K].forEach(u=>{u.a.addEventListener("timeupdate",()=>{u===f&&!u.a.loop&&!u.a.paused&&!P&&da()&&u.a.duration>
20&&u.a.duration-u.a.currentTime<1.4+.8&&N(I+1)}),u.a.addEventListener("ended",()=>{u===f&&Te()}),u.a.addEventListener("error",()=>{u===f&&u.src&&u.m&&ra(u)}),["playing","pause","waiting"].forEach(A=>u.a.addEventListener(
A,()=>{u===f&&(u.espera=A==="waiting",we())}))}),Q.a.addEventListener("ended",()=>{je=0,t()}),Q.a.addEventListener("error",()=>{!je||!Q.src||(je=0,t(),_())}),V.a.addEventListener("ended",()=>$e())}let da=()=>v.sola!==!1&&
!!O[I+1]&&!n.hablaLuego(),ae=()=>!!(f&&f.m&&!f.a.paused&&!f.a.ended);function N(o){let s=O[o];if(!s)return;ue(),$e(),n.empieza();let u=f===H?K:H,A=f,U=ae();clearTimeout(u.t),P=me=!1,A&&(clearTimeout(A.t),ze(A.g,0,U?1.4:.04),
A.t=setTimeout(()=>{A.a.pause(),A.m=null,ye()},U?1.4*1e3+80:60)),f=u,I=o,u.m=s,u.espera=!0;let R=w(s);u.src!==R||u.a.error?(u.src=R,u.a.src=R):u.a.currentTime>.2&&(u.a.currentTime=0),u.a.loop=g(),ze(u.g,1,U?.5:.05);let ne=u.
a.play();ne&&ne.catch(()=>{u===f&&we()}),Me(),A||setTimeout(ye,1500)}let g=()=>!!v.repite&&!n.hablaLuego();function X(){f&&(f.a.loop=g()),we()}function ye(){if(!ie||!f)return;let o=f===H?K:H,s=O[I+1];if(!s||!o.a.paused)return;
let u=w(s);o.src!==u&&(o.src=u,o.a.src=u)}function ve(){if(ae()&&!P){let o=f;clearTimeout(o.t),ze(o.g,0,.12),o.t=setTimeout(()=>o.a.pause(),140);return}if(f&&f.m&&f.m===O[I]&&!f.a.ended&&!f.a.error){ue(),n.empieza(),clearTimeout(
f.t),P=!1,ze(f.g,1,.15);let o=f.a.play();o&&o.catch(()=>{}),we();return}N(Math.max(I,0))}function _e(){if(!ae()||P)return;let o=f;P=!0,clearTimeout(o.t),ze(o.g,0,3),o.t=setTimeout(()=>{o.a.pause(),o.m=null,P=!1,O[I+1]&&I++,
Me(),n.sinMusica()},3*1e3+60),we()}function Te(){if(da()){N(I+1);return}f.m=null,O[I+1]?I++:me=!0,Me(),n.sinMusica()}function ra(o){let s=o.m;if(o.m=null,o.src="",aa="«"+s.t+"» no se pudo tocar.",Ce=Date.now()+6e3,s.id&&
_(),Me(),n.hablaLuego()){n.sinMusica();return}v.sola!==!1&&O[I+1]&&z.e!=="cerrada"&&setTimeout(()=>{!ae()&&O[I+1]&&N(I+1)},900)}let aa="",Ce=0;function pe(){if($e(),ae()){clearTimeout(f.t),P=!1,ze(f.g,0,.2);let o=f;o.t=setTimeout(
()=>o.a.pause(),230)}je&&(je=0,Q.a.pause(),t())}let Ae=!1,le=!1;function sa(o){if(le=o,!ie)return;let s=Math.min(o&&v.baja!==!1?.18:1,je?.3:1,Ae?.35:1);s!==Ne&&(j.gain.setTargetAtTime(s,ie.currentTime,s<Ne?Ae?.03:.09:.5),
Ne=s);let u=Ge(v.volSep,80)*(o&&v.baja!==!1?.5:1);u!==We&&(Z.gain.setTargetAtTime(u,ie.currentTime,.1),We=u)}let We=-1,ta=o=>{Ae!==o&&(Ae=o,sa(le))};function ha(){if(!ae()||P)return;let o=f;P=!0,clearTimeout(o.t),ze(o.g,
0,1.3),o.t=setTimeout(()=>{o.a.pause(),P=!1,we(),n.sinMusica()},1360),we()}function la(){if(!ae()||P)return!1;let o=f,s=o.a,u=performance.now(),A=1500;P=!0,clearTimeout(o.t);let U=Se=>{s.preservesPitch=s.webkitPreservesPitch=
s.mozPreservesPitch=Se};U(!1);let R=ie.currentTime,ne=o.g.gain;ne.cancelScheduledValues(R),ne.setValueAtTime(ne.value,R),ne.setValueAtTime(1,R+A/1e3-.35),ne.linearRampToValueAtTime(0,R+A/1e3);let fe=setInterval(()=>{let Se=(performance.
now()-u)/A;if(Se<1&&f===o&&P){try{s.playbackRate=Math.max(.07,Math.pow(1-Se,1.25))}catch{}return}clearInterval(fe);try{s.playbackRate=1}catch{}U(!0),!(Se<1)&&(s.pause(),o.m=null,P=!1,O[I+1]&&I++,Me(),n.sinMusica())},16);
return we(),!0}function Xe(){let o=O[I];return ae()&&!P?o:!o||me||o.id&&z.e==="cerrada"?null:(ve(),o)}let Ye=()=>{O[I+1]&&N(I+1)},ca=()=>{v.fila=O.filter(o=>o.id).slice(0,80).map(({id:o,t:s,a:u,s:A,art:U})=>({id:o,t:s,a:u,
s:A,art:U})),ce()};function fa(o){O.push(o),I<0?I=0:me&&!ae()&&(I=O.length-1,me=!1),ca(),ye(),Me()}function Ze(o){for(let s of o){if(s.type&&!/^(audio|video)\//.test(s.type))continue;let u={f:s,t:B(s.name.replace(/\.[^.]+$/,
""))||s.name,a:"De este equipo",s:0},A=new Audio;A.preload="metadata",A.onloadedmetadata=()=>{isFinite(A.duration)&&(u.s=A.duration,Me()),A.removeAttribute("src")},A.src=w(u),fa(u)}}function M(o){let s=O[o];if(s){if(f&&f.
m===s){let u=f;clearTimeout(u.t),P=!1,ze(u.g,0,.3),u.m=null,u.t=setTimeout(()=>{u.a.pause(),ae()||n.sinMusica()},320)}O.splice(o,1),s.u&&setTimeout(()=>URL.revokeObjectURL(s.u),800),(o<I||I>=O.length)&&(I=O.length?Math.max(
I-1,0):-1),ca(),Me()}}function te(o,s){if(s<0||s>=O.length||s===o)return;let u=O[I],[A]=O.splice(o,1);O.splice(s,0,A),I=O.indexOf(u),ca(),ye(),Ie()}let ee=o=>te(o,o<I?I:I+1),Le=!1;function Re(o,s,u){if(o.button)return;o.
preventDefault();let A=o.currentTarget,U=[...i("lista").children],R=U.length>1?Math.abs(U[1].offsetTop-U[0].offsetTop):s.offsetHeight,ne=o.clientY,fe=u;Le=!0;try{A.setPointerCapture(o.pointerId)}catch{}s.classList.add("c\
b-lleva");let Se=wa=>{let pa=wa.clientY-ne;s.style.transform=`translateY(${pa}px)`,fe=Math.max(0,Math.min(U.length-1,u+Math.round(pa/R))),U.forEach((Ca,Aa)=>{Ca!==s&&(Ca.style.transform=Aa>u&&Aa<=fe?`translateY(${-R}px)`:
Aa<u&&Aa>=fe?`translateY(${R}px)`:"")})},ma=()=>{A.removeEventListener("pointermove",Se),Le=!1,fe!==u?te(u,fe):Ie()};A.addEventListener("pointermove",Se),A.addEventListener("pointerup",ma,{once:!0}),A.addEventListener("p\
ointercancel",ma,{once:!0})}function Ie(){if(Le)return;let o=i("lista");o.textContent="",O.forEach((u,A)=>{let U=C("li",A===I?"on":A<I?"ya":""),R=C("button","cb-mango"),ne=C("button","cb-cancion"),fe=C("button","cb-x"),Se=C(
"span"),ma=A===I?"Ahora":A===I+1?"Sigue":"";R.innerHTML=b.mango,R.setAttribute("aria-label","Mover «"+u.t+"»: arrastra, o usa las flechas"),R.onpointerdown=pa=>Re(pa,U,A),R.onkeydown=pa=>{let Ca=pa.key==="ArrowUp"?-1:pa.
key==="ArrowDown"?1:0;if(!Ca)return;pa.preventDefault(),te(A,A+Ca);let Aa=o.children[Math.max(0,Math.min(O.length-1,A+Ca))];Aa&&Aa.firstChild.focus()};let wa=C("small","",[u.a,u.s?Va(u.s):""].filter(Boolean).join(" · "));
if(ma&&wa.prepend(C("em","",ma)),Se.append(C("b","",u.t),wa),ne.append(Se),ne.setAttribute("aria-label","Tocar ya «"+u.t+"»"),ne.onclick=()=>N(A),fe.innerHTML=b.quitar,fe.setAttribute("aria-label","Quitar «"+u.t+"» de\
 la fila"),fe.onclick=()=>M(A),U.append(R,ne),!ma&&O.length>2){let pa=C("button","cb-luego-b","Que siga");pa.setAttribute("aria-label","Que «"+u.t+"» sea la que sigue"),pa.onclick=()=>ee(A),U.append(pa)}U.append(fe),o.
appendChild(U)});let s=O.reduce((u,A)=>u+(A.s||0),0);i("m-cabeza").hidden=!O.length,h(i("m-total"),Ct(O.length)+(s?" · "+Mt(s):""))}function we(){let o=O[I],s=ae(),u=O[I+1];if(i("mini").hidden=!o||!(s||n.alAire()),i("pl\
ato").hidden=!o,i("m-vacia").hidden=!!o,!o)return;h(i("m-que"),o.t),h(i("m-quien"),Date.now()<Ce?aa:s&&f.espera?"Cargando…":P?"Bajando…":o.a||"De la radio");let A=i("m-foto"),U=o.art||"/static/img/generic_song.jpg";A.
dataset.de!==U&&(A.dataset.de=U,A.src=U);let R=i("m-play"),ne=s&&!P;R.dataset.va!==String(ne)&&(R.dataset.va=String(ne),R.firstChild.innerHTML=ne?b.pausa:b.play,h(R.lastChild,ne?"Pausa":"Tocar")),i("m-sigue").disabled=!O[I+
1],i("m-parar").disabled=!ne,i("m-repite").setAttribute("aria-pressed",String(!!v.repite));let fe=n.hablaLuego()?"Al terminar se abre tu micrófono":v.repite?"Se repite hasta que la pares":u?v.sola===!1?"Al terminar se d\
etiene. Después: "+u.t:"Sigue: "+u.t:"No hay otra después";h(i("m-luego"),fe);let Se=i("mini-play");Se.dataset.va!==String(ne)&&(Se.dataset.va=String(ne),Se.innerHTML=ne?b.pausa:b.play,Se.setAttribute("aria-label",ne?"\
Pausar la música":"Tocar la música")),i("mini-otra").disabled=!u,h(i("mini-que"),o.t),xe=fe,p()}let Me=()=>{Ie(),we()},oa=!1,xe="",r=()=>ae()&&isFinite(f.a.duration)?Math.max(0,f.a.duration-f.a.currentTime):0;function p(){
let o=O[I];if(o){let s=f&&f.m===o?f.a:null,u=s&&isFinite(s.duration)&&s.duration?s.duration:o.s||0,A=s?s.currentTime:0,U=i("m-avance");oa||(U.value=u?Math.round(A/u*1e3):0,h(i("m-va"),Va(A)),h(i("m-falta"),"-"+Va(u-A))),
U.disabled=!s,h(i("mini-luego"),(ae()?"Quedan "+Va(u-A):"En pausa")+" · "+xe),i("m-falta").dataset.tono=ae()&&!v.repite&&u-A<20?"ojo":""}if(je){let s=i("pads").querySelector("[aria-pressed=true]"),u=Q.a;s&&u.duration&&(s.
querySelector("i").style.transform=`scaleX(${u.currentTime/u.duration})`,h(s.querySelector("small"),"Quedan "+Math.ceil(u.duration-u.currentTime)+" s"))}}setInterval(p,250);let T=new Map,a=()=>(v.sep||[]).slice(0,12);function t(){
let o=i("pads"),s=a();o.textContent="",s.forEach((u,A)=>{let U=C("button","cb-pad");U.dataset.k=u.k||"",U.setAttribute("aria-pressed",String(je===u.id)),U.append(C("i"),C("b","",u.t),C("small","",[u.a,u.s?Math.round(u.s)+
" s":""].filter(Boolean).join(" · "))),A<9&&!D&&U.append(C("kbd","",String(A+1))),U.onclick=()=>m(u),o.appendChild(U)}),i("s-volumen").hidden=!s.length,h(i("s-nota"),s.length?"Toca uno y suena encima de la música. Tócal\
o otra vez para pararlo.":z.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":z.e==="lista"?"Elige los que quieras tener a mano.":z.e==="error"?"No se pudieron traer. Toca «Elegir» \
para intentar otra vez.":"Trayendo los separadores de la radio…")}function m(o){if(ue(),clearTimeout(Q.t),je===o.id){je=0,ze(Q.g,0,.25),Q.t=setTimeout(()=>Q.a.pause(),270),t();return}je=o.id,Q.g.gain.cancelScheduledValues(
0),Q.g.gain.value=1,Q.src=T.get(o.id)||w(o),Q.a.src=Q.src;let s=Q.a.play();s&&s.catch(()=>{}),t(),setTimeout(k,400)}let y=!1;async function k(){if(!(y||z.e!=="lista")){y=!0;for(let o of a())if(!T.has(o.id))try{let s=await fetch(
w(o));s.ok&&T.set(o.id,URL.createObjectURL(await s.blob()))}catch{}y=!1}}let z={e:"nada",todas:[],grupos:[],p:null},Y=async o=>{let s=await fetch(d+o,{headers:{Accept:"application/json"}});if(s.status===401||s.status===403)
throw Object.assign(new Error("sesión"),{cerrada:!0});if(!s.ok)throw new Error(String(s.status));return s.json()},oe=o=>{let s=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(o||"");if(!s)return{t:B(o)||"Separador",a:"",k:""};let u=lt(
s[2]);return{t:kt(s[3]),a:kt(s[1]),k:/fuego/.test(u)?"fuego":/adorac/.test(u)?"adoracion":/alabanza/.test(u)?"alabanza":""}};function E(){return z.e==="cargando"||z.e==="lista"?z.p:(z.e="cargando",Je(),z.p=Promise.all([Y(
"files"),Y("playlists").catch(()=>[])]).then(([o,s])=>{let u=new Set(s.filter(R=>R.is_enabled).map(R=>R.id)),A=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});z.todas=(Array.isArray(o)?o:o.rows||[]).map(R=>{let ne=[
...new Set((R.playlists||[]).filter(wa=>!u.size||u.has(wa.id)).map(wa=>ro(wa.name)))],fe=ne.includes("Separadores")?oe(R.title):null,Se=fe?fe.t:B(R.title)||String(R.path||"").split("/").pop().replace(/\.[^.]+$/,""),ma=fe?
fe.a:B(R.artist)||"";return{id:R.id,t:Se,a:ma,s:R.length||0,art:R.art?String(R.art).replace(/^https?:\/\/[^/]+/,""):"",g:ne,k:fe?fe.k:"",n:fe?R.artist||"":Se,q:lt([Se,ma,R.title,R.artist,R.album].concat(ne).join(" "))}}).
sort((R,ne)=>A.compare(R.n,ne.n));let U=new Map;z.todas.forEach(R=>R.g.forEach(ne=>U.set(ne,(U.get(ne)||0)+1))),z.grupos=ct.map(R=>R[1]).filter(R=>U.has(R)).concat([...U.keys()].filter(R=>!ct.some(ne=>ne[1]===R))).map(R=>[
R,U.get(R)]),z.e="lista",v.sep||(v.sep=z.todas.filter(R=>R.g.includes("Separadores")).slice(0,8).map(se),ce())}).catch(o=>{z.e=o.cerrada?"cerrada":"error"}).then(()=>{Je(),t()}))}function _(){Y("playlists").catch(o=>{o.cerrada&&
(z.e="cerrada",t(),n.alAire()||Ve("fila"))})}let x=()=>{(z.e==="cerrada"||z.e==="error")&&(z.e="nada",E())};document.addEventListener("visibilitychange",()=>{!document.hidden&&z.e==="cerrada"&&x()});let se=({id:o,t:s,a:u,
s:A,k:U})=>({id:o,t:s,a:u,s:A,k:U}),G=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},re="fila",ke="",Ee="",he=80,Be=null;function Ve(o){re=o,ke=o==="sep"?"Separad\
ores":"",Ee="",he=80,i("busca").value="",i("bib").hidden&&(Be=G()?document.activeElement:null),h(i("bib-t"),o==="sep"?"Elige tus separadores":"Canciones de la radio"),i("bib").hidden=!1,n.tapar(!0),i("canciones").scrollTop=
0;try{history.pushState({afBib:1},"")}catch{}x(),E(),Je(),i(D?"bib-x":"busca").focus({preventScroll:!0})}let He=0;function ba(o){if(!i("bib").hidden&&($e(),i("bib").hidden=!0,n.tapar(!1),Be?Be.focus({preventScroll:!0}):document.
activeElement&&document.activeElement.blur(),!o))try{history.state&&history.state.afBib&&(He++,history.back())}catch{}}let Ta=()=>He?(He--,!0):i("bib").hidden?!1:(ba(!0),!0),Ea=o=>re==="sep"?a().some(s=>s.id===o.id):O.some(
s=>s.id===o.id);function ya(o,s){let u=Ea(s);o.classList.toggle("on",u);let A=o.querySelector(".cb-signo");A.innerHTML=u?b.bien:b.mas,o.querySelector(".cb-cancion").setAttribute("aria-label",(re==="sep"?u?"Quitar ":"Pone\
r ":"Agregar a la fila ")+"«"+s.t+"»")}function Pa(o){let s=C("li"),u=C("button","cb-redondo cb-oir"),A=C("button","cb-cancion"),U=C("span");return s.dataset.id=o.id,u.innerHTML=ge===o.id?b.pausa:b.play,u.setAttribute(
"aria-label","Oír antes «"+o.t+"», solo tú"),u.onclick=()=>qa(o),U.append(C("b","",o.t),C("small","",[o.a,Va(o.s)].filter(Boolean).join(" · "))),A.append(U,C("i","cb-signo")),A.onclick=()=>{if(re==="fila")fa({id:o.id,
t:o.t,a:o.a,s:o.s,art:o.art});else if(Ea(o))v.sep=a().filter(R=>R.id!==o.id),ce(),t();else if(a().length>=12){h(i("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else v.sep=a().concat([se(o)]),ce(),t(),k();ya(
s,o),xa()},s.append(u,A),ya(s,o),s}function xa(){let o=O.length,s=O.reduce((u,A)=>u+(A.s||0),0);h(i("bib-cuenta"),z.e!=="lista"?"":re==="sep"?a().length+" de 12 a mano":o?"En tu fila: "+Ct(o)+" · "+Mt(s):"Toca una canci\
ón para agregarla")}function Je(){if(i("bib").hidden)return;let o=i("canciones"),s=i("bib-dice"),u=i("grupos"),A=z.e==="lista";if(o.textContent="",s.textContent="",u.textContent="",i("busca").disabled=!A,xa(),!A){let ne=C(
"p","",z.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":z.e==="error"?"No se pudo traer la lista. Revisa e\
l internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(s.appendChild(ne),z.e==="cerrada"){let fe=C("a","cb-fuerte","Entrar al panel");fe.href="/login",fe.target="_blank",fe.rel="noopener",s.appendChild(
fe)}if(z.e!=="cargando"){let fe=C("button","cb-suave",z.e==="cerrada"?"Ya entré":"Intentar otra vez");fe.onclick=()=>{x()},s.appendChild(fe)}return}[["",z.todas.length]].concat(z.grupos).forEach(([ne,fe])=>{let Se=C("bu\
tton","",(ne||"Todas")+" "+fe);Se.setAttribute("aria-pressed",String(ne===ke)),Se.onclick=()=>{ke=ne,he=80,Je(),o.scrollTop=0},u.appendChild(Se)});let U=lt(Ee).split(/\s+/).filter(Boolean),R=z.todas.filter(ne=>(!ke||ne.g.
includes(ke))&&U.every(fe=>ne.q.includes(fe)));R.length||s.appendChild(C("p","",Ee?`No encuentro «${Ee}»${ke?" en "+ke:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),R.slice(0,he).forEach(ne=>o.appendChild(
Pa(ne))),o.dataset.hay=String(R.length>he)}i("canciones").addEventListener("scroll",o=>{let s=o.currentTarget;if(s.dataset.hay==="true"&&s.scrollTop+s.clientHeight>s.scrollHeight-500){let u=s.scrollTop;he+=80,Je(),s.scrollTop=
u}},{passive:!0});function na(){i("canciones").querySelectorAll("li").forEach(o=>{let s=Number(o.dataset.id)===ge;o.firstChild.innerHTML=s?b.pausa:b.play,o.firstChild.classList.toggle("on",s)})}function qa(o){if(ue(),ge===
o.id){$e();return}ge=o.id,V.src=w(o),V.a.src=V.src;let s=V.a.play();s&&s.catch(()=>{}),na(),h(i("bib-cuenta"),n.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+o.t+"». Esto no sal\
e al aire.")}function $e(){ge&&(ge=0,V.a.pause(),na(),xa())}i("m-vol").value=v.volMus==null?60:v.volMus,i("s-vol").value=v.volSep==null?80:v.volSep,i("m-baja").checked=v.baja!==!1,i("m-sola").checked=v.sola!==!1,i("m-pla\
y").onclick=ve,i("m-sigue").onclick=()=>N(I+1),i("m-parar").onclick=_e,i("m-repite").onclick=()=>{v.repite=!v.repite,ce(),X()},i("mini-play").onclick=ve,i("mini-otra").onclick=()=>N(I+1),i("mini-ver").onclick=()=>n.ver("\
musica"),i("m-vol").oninput=o=>{v.volMus=Number(o.target.value),ce(),ie&&L.gain.setTargetAtTime(v.volMus/100,ie.currentTime,.03)},i("s-vol").oninput=o=>{v.volSep=Number(o.target.value),ce()},i("m-baja").onchange=o=>{v.baja=
o.target.checked,ce()},i("m-sola").onchange=o=>{v.sola=o.target.checked,ce(),we()},i("m-avance").oninput=o=>{let s=f&&f.a;if(!s||!isFinite(s.duration))return;oa=!0;let u=Number(o.target.value)/1e3*s.duration;h(i("m-va"),
Va(u)),h(i("m-falta"),"-"+Va(s.duration-u))},i("m-avance").onchange=o=>{let s=f&&f.a;oa=!1,s&&isFinite(s.duration)&&(s.currentTime=Math.min(Number(o.target.value)/1e3*s.duration,s.duration-1))},i("m-vaciar").onclick=()=>{
let o=ae()?f.m:null;for(let s=O.length-1;s>=0;s--)O[s]!==o&&M(s);o||(I=-1,Me())},i("m-radio").onclick=()=>Ve("fila"),i("s-elige").onclick=()=>Ve("sep"),i("archivos").onchange=o=>{Ze(o.target.files),o.target.value=""},i("\
bib-x").onclick=i("bib-listo").onclick=()=>ba(),i("bib").addEventListener("click",o=>{o.target.id==="cb-bib"&&ba()});let Sa=0;i("busca").oninput=o=>{clearTimeout(Sa);let s=o.target.value.trim();Sa=setTimeout(()=>{Ee=s,he=
80,Je(),i("canciones").scrollTop=0},120)},i("busca").onkeydown=o=>{o.key==="Enter"&&o.target.blur()},i("m-foto").onerror=o=>{let s=o.target;s.src.indexOf("generic_song")<0&&(s.src="/static/img/generic_song.jpg")};function qe(o){
if(!i("bib").hidden)return o.key==="Escape"?(ba(),!0):!1;if(o.key===" "&&O.length&&!G())return o.preventDefault(),document.activeElement&&document.activeElement.blur(),ve(),!0;let s=/^[1-9]$/.test(o.key)?a()[Number(o.key)-
1]:null;return s?(m(s),!0):!1}return Me(),t(),setTimeout(E,700),{conectar:De,nivelar:sa,agachar:ta,hacerSitio:ha,frenar:la,seguirla:Xe,otra:Ye,alternar:ve,callar:pe,alDia:X,queda:r,precargar:k,tecla:qe,atras:Ta,cerrar:ba,
abierta:()=>!i("bib").hidden,cancion:()=>ae()&&!P?f.m:null,separador:()=>je,_:()=>({lista:O.map(o=>o.t),i:I,suena:ae(),bib:z.e,todas:z.todas.length,va:f?f.a.currentTime:0,nivel:Ne,guardados:T.size,plato:f===H?"A":f===K?"\
B":""})}}var Rt="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",tt=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],_t=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Pt={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
latigazo","Latigazo","Cambio rápido"],["impacto","Impacto","Algo fuerte"],["subida","Subida","Crear expectativa"],["subida-golpe","Subida y golpe","Presentar algo grande"],["bajada","Bajada","Cerrar un tema"],["fuego","\
Fuego","Se enciende la llama"],["viento","Viento recio","Como en Pentecostés"],["arpa","Arpa","Algo bonito"],["freno","Frenar la música","Se detiene el disco",{frena:!0}],["rebobinar","Rebobinar","Volver atrás"],["sin\
tonizar","Sintonizar","Buscar emisora"]],noticias:[["noticias","Cortinilla","Empiezan las noticias"],["ultima-hora","Última hora","Una noticia urgente"],["titular","Titular","Entre una y otra"],["teletipo","Teletipo","S\
ala de redacción"],["hora","Hora exacta","Seis señales"],["cuenta","Cuenta regresiva","Del cinco al uno"],["atencion","Atención","Un anuncio"],["mensaje","Mensaje","Alguien escribió"]],concurso:[["correcto","¡Correct\
o!","Acertó"],["incorrecto","Incorrecto","Falló"],["tiempo","Tiempo","Diez segundos y campana"],["redoble","Redoble","Otro toque: platillo",{remate:"platillo"}],["remate","Remate","Después de un chiste"],["tachan","¡T\
achán!","Presentar a alguien"],["fanfarria","Fanfarria","Hay ganador"],["suspenso","Suspenso","Qué pasará"],["trompeta-triste","Trompeta triste","Casi, casi"],["bocina","Bocina","Fiesta"],["grillos","Grillos","Nadie c\
ontesta"],["rayado","Disco rayado","¿Qué dijo?"]],publico:[["aplausos","Aplausos","Un templo lleno"],["ovacion","Ovación","Aplausos y gritos"],["risas","Risas","Todos se ríen"],["asombro","¡Oooh!","Asombro"],["ternu\
ra","¡Aaay!","Qué lindo"],["ninos","¡Bieeen!","Los niños celebran"]],iglesia:[["amen","¡Amén!","Toda la iglesia"],["gloria","¡Gloria a Dios!","Toda la iglesia"],["aleluya","¡Aleluya!","Toda la iglesia"],["jubilo",
"Júbilo","La música del gozo"],["organo","Órgano","Detrás de una frase"],["coro","Coro","Amén cantado"],["pandero","Pandero","Alegría"],["shofar","Shofar","Llamar a orar"],["campanas","Campanas","Llamar la atención"],
["trueno","Trueno","Voz de Jehová"],["campanitas","Campanitas","Algo del cielo"],["acorde","Gran acorde","Órgano de tubos"]],fondos:[["fondo-oracion","Oración","Suave, para orar"],["fondo-testimonio","Testimonio","Gui\
tarra y piano"],["fondo-mensaje","Mensaje","Órgano de fondo"],["fondo-reflexion","Lectura bíblica","Cuerdas y piano"],["fondo-noticias","Noticias","Con ritmo"],["fondo-alegre","Alegre","Para conversar"],["fondo-saludos",
"Saludos","Guitarra latina"],["fondo-concurso","Concurso","Para pensar"]]},so=[["platillo","Platillo","",{}]],zt=([n,i,b,$],v)=>Object.assign({id:n,n:i,d:b,g:v},v==="fondos"?{fondo:!0}:{},$),ot=Object.keys(Pt).flatMap(n=>Pt[n].
map(i=>zt(i,n))).concat(so.map(n=>zt(n,"")));var pt='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',lo='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',ft=12,co=30*1048576,It=n=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${pt}Favoritos</button>${tt.map(([i,b,$])=>`<button type="button" \
data-grupo="${i}" data-k="${$}" aria-pressed="false">${b}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${pt}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${lo}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${n.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${n.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Ot(n){let{$:i,O:b,recordar:$,motor:v,movil:ce}=n,
ue=window.AF_SONIDOS||Rt,B=null,D,d,w,C,h,ie=!1,L="",j=!1,Z=[],H=null,K=0,Q=new Map,V=new Map,f=new Set,P=new Map,me=new Set,Ne=()=>b.favs||_t,je=new Map(ot.map(r=>[r.id,r])),ge=r=>je.get(r)||Z.find(p=>p.id===r),O=(r,p,T)=>{
let a=B.currentTime,t=r.gain,m=t.value;t.cancelScheduledValues(a),t.setValueAtTime(m,a),t.linearRampToValueAtTime(p,a+T)},I=r=>Math.pow(r/80,1.5),Ge=()=>I(b.volSon==null?80:b.volSon),ze=()=>.55*I(b.volFon==null?80:b.volFon);
function De(r,p){B=r.ctx,D=r.G,h=p,d=D(Ge()),w=D(ze()),C=D(1),d.connect(h),w.connect(C),C.connect(h);let T=D(1);return d.connect(T),C.connect(T),T}let da=r=>new Promise((p,T)=>{let a=B.decodeAudioData(r,p,T);a&&a.then&&a.
then(p,T)});async function ae(r){if(r.mio)return r.blob.arrayBuffer();let p=ue+r.id+".mp3",T=null;try{T=await caches.open("af-sonidos");let t=await T.match(p);if(t)return t.arrayBuffer()}catch{}let a=await fetch(p,{credentials:"\
omit"});if(!a.ok)throw new Error(String(a.status));return T&&T.put(p,a.clone()).catch(()=>{}),a.arrayBuffer()}function N(r){if(Q.has(r)){let a=Q.get(r);return Q.delete(r),Q.set(r,a),Promise.resolve(a)}if(V.has(r))return V.
get(r);let p=ge(r),T=ae(p).then(da).then(a=>{V.delete(r),me.delete(r),Q.set(r,a);let t=ce?26:70;if(p.fondo)for(let m of Q.keys())m!==r&&ge(m)&&ge(m).fondo&&!P.has(m)&&Q.delete(m);for(let m of Q.keys()){if(Q.size<=t)break;
!P.has(m)&&!Ne().includes(m)&&Q.delete(m)}return a},a=>{throw V.delete(r),a});return V.set(r,T),T}let g=0;function X(){if(!B||g)return;let r=Ne().concat(ta().map(p=>p.id),ce?[]:ot.map(p=>p.id)).find(p=>{let T=ge(p);return T&&
!T.fondo&&!Q.has(p)&&!me.has(p)});r&&(g=1,N(r).catch(()=>{me.add(r)}).then(()=>{g=0,setTimeout(X,30)}))}async function ye(r){let p=ge(r);if(p){if(v(),P.has(r)){p.remate&&!P.get(r).cae?ra(r):Te(r);return}if(f.delete(r)){M(
r);return}if(p.frena&&n.frenar&&!ie&&n.frenar()){te(r,1.5);return}if(!Q.has(r)){f.add(r),me.delete(r),M(r);let T=Date.now();try{await N(r)}catch{let t=f.delete(r);me.add(r),M(r),t&&Ze("«"+p.n+"» no se pudo bajar. Revisa\
 tu internet y tócalo otra vez.","mal");return}if(!f.delete(r))return;if(Date.now()-T>(p.fondo?9e3:2500)){M(r),Ze("«"+p.n+"» ya está listo. Tócalo otra vez.");return}}ve(p,Q.get(r)),p.remate&&N(p.remate).catch(()=>{})}}
function ve(r,p){let T=B.createBufferSource(),a=D(r.fondo?0:r.gana||1),t={n:T,g:a,s:r,t:0};if(T.buffer=p,T.connect(a),a.connect(r.fondo?w:d),r.vuelta||r.fondo){let[m,y]=r.vuelta||[0,p.duration];T.loop=!0,T.loopStart=m,T.
loopEnd=y}if(r.fondo){for(let[m,y]of P)y.s.fondo&&Te(m,1.4);ie||(n.calla(),b.ultFon=r.id,$()),O(a,r.gana||1,.9),T.start(0,r.vuelta?r.vuelta[0]:0)}else T.start(),T.loop||(t.t=setTimeout(()=>_e(r.id,t),p.duration*1e3),t.cola=
setTimeout(()=>{t.cae=!0,Ce()},Math.max(150,(p.duration-Math.min(1.2,p.duration*.3))*1e3)));P.set(r.id,t),t.desde=Date.now(),t.dura=T.loop?0:p.duration,Ce(),M(r.id),n.pintar()}let _e=(r,p)=>{if(P.get(r)===p){P.delete(r);
try{p.g.disconnect()}catch{}Ce(),M(r),n.pintar()}};function Te(r,p){let T=P.get(r);if(!T)return;clearTimeout(T.t),clearTimeout(T.cola);let a=p||(T.s.fondo?1.6:.16);O(T.g,0,a),P.delete(r),setTimeout(()=>{try{T.n.stop(),T.
g.disconnect()}catch{}},a*1e3+60),Ce(),M(r),n.pintar()}function ra(r){let p=ge(r).remate;Te(r,.12),N(p).then(T=>ve(Object.assign({},ge(p),{id:r}),T)).catch(()=>{})}let aa=r=>{f.clear();for(let p of[...P.keys()])Te(p,r);Xe()},
Ce=()=>n.agachar(!ie&&[...P.values()].some(r=>!r.s.fondo&&!r.cae));function pe(r){if(!B)return;let p=(r?.42:1)*([...P.values()].some(T=>!T.s.fondo&&!T.cae)?.5:1);p!==H&&(C.gain.setTargetAtTime(p,B.currentTime,H==null||p<
H?.12:.6),H=p)}let Ae=()=>{for(let r of P.values())if(r.s.fondo)return r.s;return null},le=()=>ge(b.ultFon)&&ge(b.ultFon).fondo?b.ultFon:"fondo-oracion";async function sa(){if(!Ae()){let r=le(),p=await N(r);Ae()||ve(ge(r),
p)}return Ae()}let We=r=>{let p=Ae();p&&Te(p.id,r||1.6)};function ta(){return L==="favoritos"?Ne().map(ge).filter(Boolean):L==="mios"?Z:ot.filter(r=>r.g===L)}let ha=r=>r.mio?"mio":(tt.find(p=>p[0]===r.g)||[])[2],la=r=>f.
has(r.id)?"Cargando…":me.has(r.id)?"No se pudo bajar":P.has(r.id)&&r.remate&&!P.get(r.id).cae?"Toca: platillo":P.has(r.id)&&r.fondo?"Sonando":r.d||"";function Xe(){let r=i("sonidos"),p=ta(),T=Ne();r.textContent="",r.dataset.
elige=String(j),p.forEach((t,m)=>{let y=document.createElement("button"),k=(Y,oe)=>{let E=document.createElement(Y);return oe&&(E.textContent=oe),y.append(E),E};y.type="button",y.className="cb-pad",y.dataset.sonido=t.id,
y.dataset.k=ha(t),t.fondo&&(y.dataset.fondo=""),k("i"),k("b",t.n),k("small");let z=k("em");if(z.innerHTML=pt,z.hidden=!T.includes(t.id)||L==="favoritos",L==="favoritos"&&!ce&&m<9&&!j&&k("kbd","⇧"+(m+1)),y.onclick=()=>j?
Le(t.id):ye(t.id),r.append(y),j&&t.mio){let Y=document.createElement("div");Y.className="cb-mio",Y.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se rep\
ite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[oe,E]=Y.querySelectorAll("input");oe.value=t.n,E.checked=!!t.fondo,oe.onchange=()=>{t.n=oe.value.trim()||t.n,Ie(t)},E.onchange=()=>{
Te(t.id),t.fondo=E.checked,Ie(t)},Y.lastChild.onclick=()=>we(t),r.append(Y)}M(t.id)});let a=L==="mios"&&!Z.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equ\
ipo.":L==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":j?"Toca los que quieras tener a mano. Hasta "+ft+".":L==="favoritos"&&!p.length?"Toca «Elegir favoritos» y marca l\
os que más uses.":"";clearTimeout(ca),fa(a),i("son-elige").setAttribute("aria-pressed",String(j)),i("son-elige").lastChild.textContent=j?"Listo":L==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll(
"#cb-son-g button").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.grupo===L)))}let Ye="",ca=0,fa=r=>{Ye=r;let p=i("son-nota");p.dataset.tono="",p.textContent=r,p.hidden=!r},Ze=(r,p)=>{let T=i("son-nota");T.hidden=
!1,T.dataset.tono=p||"",T.textContent=r,clearTimeout(ca),ca=setTimeout(()=>fa(Ye),6e3)};function M(r){let p=i("sonidos").querySelector('[data-sonido="'+r+'"]'),T=ge(r);if(!p||!T)return;let a=P.get(r),t=p.firstChild;if(p.
setAttribute("aria-pressed",String(!!a)),p.toggleAttribute("data-espera",f.has(r)),p.toggleAttribute("data-sigue",!!a&&!a.dura),p.querySelector("small").textContent=la(T),t.style.transition="none",t.style.transform="",a&&
a.dura){let m=(Date.now()-a.desde)/1e3;t.style.transform=`scaleX(${Math.min(1,m/a.dura)})`,t.offsetWidth,t.style.transition="transform "+Math.max(0,a.dura-m)+"s linear",t.style.transform="scaleX(1)"}}let te=(r,p)=>{let T=i(
"sonidos").querySelector('[data-sonido="'+r+'"]');T&&(T.setAttribute("aria-pressed","true"),setTimeout(()=>M(r),p*1e3))},ee=r=>{L=r,b.grupoSon=r,$(),Xe(),X()};function Le(r){let p=Ne().slice(),T=p.indexOf(r);if(T>=0)p.splice(
T,1);else if(p.length>=ft){Ze("Ya tienes "+ft+". Quita uno para poner otro.","ojo");return}else p.push(r);b.favs=p,$();let a=i("sonidos").scrollTop;Xe(),i("sonidos").scrollTop=a}let Re=(r,p)=>new Promise((T,a)=>{let t=indexedDB.
open("af-cabina",1);t.onupgradeneeded=()=>t.result.createObjectStore("sonidos",{keyPath:"id"}),t.onerror=()=>a(t.error),t.onsuccess=()=>{let m=t.result,y=m.transaction("sonidos",r),k=p(y.objectStore("sonidos"));y.oncomplete=
()=>{m.close(),T(k&&k.result)},y.onabort=y.onerror=()=>{m.close(),a(y.error)}}}),Ie=({id:r,n:p,d:T,fondo:a,gana:t,blob:m,cuando:y})=>Re("readwrite",k=>k.put({id:r,n:p,d:T,fondo:a,gana:t,blob:m,cuando:y,mio:!0})).catch(()=>Ze(
"No se pudo guardar en este equipo.","mal"));async function we(r){Te(r.id),Z=Z.filter(p=>p!==r),Q.delete(r.id),b.favs&&(b.favs=b.favs.filter(p=>p!==r.id),$()),Xe(),await Re("readwrite",p=>p.delete(r.id)).catch(()=>{})}function Me(r){
let p=r.getChannelData(0),T=r.numberOfChannels>1?r.getChannelData(1):p,a=Math.round(r.sampleRate*.4),t=0,m=0;for(let y=0;y<p.length;y+=a>>1){let k=0,z=Math.min(p.length,y+a);for(let Y=y;Y<z;Y++){let oe=p[Y],E=T[Y];k+=oe*
oe+E*E;let _=Math.max(Math.abs(oe),Math.abs(E));_>m&&(m=_)}t=Math.max(t,k/(2*a))}return Math.min(6,.26/(Math.sqrt(t)+1e-6),1.3/(m+1e-6))}async function oa(r){v();let p=0,T=null;for(let a of r){if(a.size>co){Ze("«"+a.name+
"» pesa demasiado: hasta 30 MB.","mal");continue}Ze("Preparando «"+a.name+"»…");try{let t=await da(await a.arrayBuffer()),m="mio-"+Date.now().toString(36)+p,y=(a.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(
/\s+/g," ").trim()||"Mi sonido").slice(0,28);T={id:m,n:y.charAt(0).toUpperCase()+y.slice(1),d:t.duration<60?Math.max(1,Math.round(t.duration))+" s":Math.round(t.duration/60)+" min",fondo:t.duration>45,gana:Me(t),blob:a,cuando:Date.
now(),mio:!0},await Ie(T),Z.push(T),Q.set(m,t),p++}catch{Ze("«"+a.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}p&&(L="mios",b.grupoSon=L,$(),Xe(),xe(),Ze(p===1?"«"+T.n+"» quedó en «Míos».":
p+" sonidos quedaron en «Míos»."))}Re("readonly",r=>r.getAll()).then(r=>{Z=(r||[]).sort((p,T)=>p.cuando-T.cuando),Xe()}).catch(()=>{});function xe(){let r=i("son-g"),p=r.querySelector("[aria-pressed=true]");p&&r.scrollTo(
{left:p.offsetLeft-r.offsetLeft-(r.clientWidth-p.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(r=>{r.onclick=()=>{ee(r.dataset.grupo),xe()}}),i("son-elige").onclick=()=>{
j=!j,Xe()},i("son-mas").querySelector("input").onchange=r=>{let p=[...r.target.files];r.target.value="",p.length&&oa(p)},i("e-vol").value=b.volSon==null?80:b.volSon,i("e-vol").oninput=r=>{b.volSon=Number(r.target.value),
$(),B&&d.gain.setTargetAtTime(Ge(),B.currentTime,.03)},i("e-fon").value=b.volFon==null?80:b.volFon,i("e-fon").oninput=r=>{b.volFon=Number(r.target.value),$(),B&&w.gain.setTargetAtTime(ze(),B.currentTime,.03)},L=["favorit\
os",...tt.map(r=>r[0])].includes(b.grupoSon)?b.grupoSon:"favoritos",Xe(),{conectar:De,preparar:X,tocar:ye,parar:Te,pararTodo:aa,pararFondo:We,nivelar:pe,fondo:Ae,acompana:sa,alistarFondo:()=>N(le()).catch(()=>{}),suenan:()=>P.
size,largo:()=>[...P.values()].some(r=>!r.dura||r.dura>2.5),probar:r=>{ie=r,aa(.05)},favorito:r=>{let p=Ne()[r];p&&ye(p)},_:()=>({vivos:[...P.keys()],hechos:Q.size,pide:[...f],fallo:[...me],grupo:L,favs:Ne(),mios:Z.map(r=>({
id:r.id,n:r.n,gana:r.gana,fondo:r.fondo})),fondo:(Ae()||{}).id||"",volumen:d?d.gain.value:0,baja:C?C.gain.value:1})}}var Nt=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],uo=["Suave","Normal","Fuerte"],Bt=n=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${n.efecto}</i>Sonidos</h2>${It(n)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${n.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Nt.map(([i,b,$])=>`<button type="button" data-voz="${i}" aria-pressed="false"><b>${b}</b><small>${$}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${uo.map((i,b)=>`<button type="button" data-fuerza="${b}" aria-pressed="false">${i}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,fo=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,mt=new WeakMap;async function Vt(n){if(!mt.has(n)){let i=URL.createObjectURL(new Blob([fo],{type:"text/javas\
cript"}));mt.set(n,n.audioWorklet.addModule(i).finally(()=>URL.revokeObjectURL(i)))}return await mt.get(n),new AudioWorkletNode(n,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function po(n,i){let b=Math.
round(i*n.sampleRate),$=n.createBuffer(2,b,n.sampleRate);for(let v=0;v<2;v++){let ce=$.getChannelData(v),ue=0;for(let B=0;B<b;B++){let D=B/b,d=.5*Math.pow(1-D,1.5)+.05;ue+=(Math.random()*2-1-ue)*d,ce[B]=ue/Math.sqrt(d)*Math.
pow(10,-3*D)*Math.min(1,B/500)}}return $}function mo(n){let i=n.sampleRate*3,b=n.createBuffer(1,i,n.sampleRate),$=b.getChannelData(0);for(let v=0;v<i;v++)$[v]=(Math.random()*2-1)*.1;for(let v=0;v<46;v++){let ce=Math.floor(
Math.random()*(i-300)),ue=Math.pow(Math.random(),3)*1.6+.25;for(let B=0;B<120;B++)$[ce+B]+=(Math.random()*2-1)*ue*Math.exp(-B/16)}return b}var bo=n=>{let i=new Float32Array(1025);for(let b=0;b<1025;b++)i[b]=Math.tanh(n*(b/
512-1))/Math.tanh(n);return i};function vo(n,i,b,$){let v=L=>{let j=n.createGain();return j.gain.value=L,j},ce=v(1),ue=v(1),B=[],D=(L,j,Z,H)=>{let K=n.createBiquadFilter();return K.type=L,K.frequency.value=j,Z!=null&&(K.
Q.value=Z),H!=null&&(K.gain.value=H),K},d=(...L)=>{L.reduce((j,Z)=>(j.connect(Z),Z))},w=(L,j)=>{let Z=n.createDynamicsCompressor();return Z.threshold.value=L,Z.knee.value=10,Z.ratio.value=j,Z.attack.value=.004,Z.release.
value=.16,Z},C=L=>{let j=n.createWaveShaper();return j.curve=bo(L),j.oversample="2x",j},h=!1,ie=.06;if(i==="locutor")d(ce,D("lowshelf",160,null,[3,5,7][b]),D("peaking",390,1,[-2,-3,-4][b]),D("peaking",3300,.9,[2.5,4,5.5][b]),
D("highshelf",9500,null,[1,2,3][b]),w(-30,4),v([.8,.72,.64][b]),ue);else if(i==="templo"){h=!0,ie=3.2;let L=n.createDelay(.1),j=n.createConvolver();L.delayTime.value=.022,j.buffer=po(n,3),d(ce,L,D("highpass",220),D("lowp\
ass",5200),j,v([.45,.85,1.5][b]),ue)}else if(i==="eco"){h=!0,ie=4;let L=n.createDelay(1),j=v([.3,.42,.55][b]),Z=D("lowpass",3200),H=D("highpass",240);L.delayTime.value=.33,d(ce,Z,H,L,v([.34,.5,.68][b]),ue),L.connect(j),j.
connect(Z)}else if(i==="telefono")d(ce,D("highpass",430),D("highpass",430),D("lowpass",3e3),D("lowpass",3e3),D("peaking",1700,1,5),w(-26,6),v([1.4,2.2,3.4][b]),C([1.2,2,3.2][b]),v([.66,.39,.26][b]),ue);else if(i==="antig\
ua"){let L=n.createDelay(.05),j=n.createOscillator(),Z=v(5e-4),H=n.createBufferSource(),K=v([.1,.17,.28][b]),Q=D("highpass",520);L.delayTime.value=.008,j.frequency.value=.9,j.connect(Z),Z.connect(L.delayTime),j.start(),H.
buffer=mo(n),H.loop=!0,H.start(),d(ce,w(-28,5),v([1.8,2.8,4.4][b]),C([1.6,2.6,4][b]),L,Q,D("highpass",520),D("lowpass",2500),D("lowpass",2500),D("peaking",1150,1.1,4),v([.56,.4,.31][b]),ue),H.connect(K),K.connect(Q),B.push(
j,H)}else i==="profunda"&&($.parameters.get("r").value=[.87,.8,.73][b],d(ce,$,D("lowshelf",170,null,3),D("peaking",2600,.8,3),v(.8),ue),ie=.08);return{e:ce,s:ue,seco:h,cola:ie,quitar:()=>{B.forEach(L=>{try{L.stop()}catch{}});
try{ue.disconnect(),i==="profunda"&&$.disconnect()}catch{}}}}function Ht({$:n,O:i,recordar:b,motor:$,pintar:v,yo:ce,movil:ue,mesa:B}){let D=null,d,w,C,h,ie,L=!1,j=0,Z=!1,H={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},K={id:"natural",rama:null,grave:null},Q=()=>L?K:H,V=Ot({$:n,O:i,recordar:b,motor:$,movil:ue,pintar:v,agachar:g=>B().agachar(g),frenar:()=>B().frenar(),calla:()=>B().hacerSitio()}),f=(g,X)=>n("p-voz").querySelectorAll(
g).forEach(X),P=g=>{let X=(i.fuerza||{})[g];return X==null?1:X},me=(g,X,ye)=>{let ve=D.currentTime,_e=g.gain,Te=_e.value;_e.cancelScheduledValues(ve),_e.setValueAtTime(Te,ve),_e.linearRampToValueAtTime(X,ve+ye)};function Ne(g){
D=g.ctx,d=g.G,w=d(1),H.seco=d(1),H.sale=d(1),C=d(1),h=d(1),ie=d(1),K.seco=d(1),K.sale=d(0),w.connect(H.seco),H.seco.connect(H.sale),H.sale.connect(h),h.connect(ie),K.seco.connect(K.sale),K.sale.connect(ie),C.connect(g.maestro);
let X=V.conectar(g,C);return D.audioWorklet?Vt(D).then(ye=>{H.grave=ye,H.id==="profunda"&&ge(H)}).catch(je):je(),H.id!=="natural"&&ge(H),{entra:w,sale:H.sale,oreja:ie,sonidos:X}}let je=()=>{Z=!0,f("[data-voz=profunda]",g=>{
g.hidden=!0}),Q().id==="profunda"&&O("natural")};function ge(g){if(!D)return;let X=g.rama;if(g.rama=null,X)try{me(X.e,0,.03),X.seco||me(X.s,0,.03),setTimeout(()=>{(!g.rama||g.rama.id!=="profunda"||X.id!=="profunda")&&X.quitar();
try{w.disconnect(X.e)}catch{}},X.cola*1e3+60)}catch{}if(g.id!=="natural"&&(g.id!=="profunda"||g.grave)){if(X&&X.id==="profunda"&&g.id==="profunda"){g.rama=X,g.grave.parameters.get("r").value=[.87,.8,.73][P(g.id)],me(X.e,
1,.03),me(X.s,1,.03);return}g.rama=vo(D,g.id,P(g.id),g.grave),g.rama.id=g.id,g.rama.e.gain.value=0,w.connect(g.rama.e),g.rama.s.connect(g.sale),me(g.rama.e,1,.03)}me(g.seco,!g.rama||g.rama.seco?1:0,.03)}function O(g){let X=Q();
g===X.id||g==="profunda"&&Z||(X.id=g,L||(i.voz=g,b()),ge(X),ae(),v())}function I(g){if(g!==L){if($(),clearTimeout(j),V.probar(g),L=g,g)K.id=H.id,w.connect(K.seco),!K.grave&&!Z&&Vt(D).then(X=>{K.grave=X,L&&K.id==="profund\
a"&&ge(K)}).catch(()=>{}),ge(K),me(C,0,.01);else{K.id="natural",ge(K);try{w.disconnect(K.seco)}catch{}j=setTimeout(()=>me(C,1,.03),260)}me(K.sale,g?1:0,.04),me(h,g?0:1,.04),ae(),v()}}let Ge=()=>{let g=K.id;I(!1),O(g)};function ze(g,X){
let ye=0,ve=0,_e="",Te=!1,ra=0,aa=0;g.addEventListener("pointerdown",pe=>{pe.button||($(),_e=Q().id,Te=!1,ve=performance.now(),ra=pe.clientX,aa=pe.clientY,clearTimeout(ye),ye=setTimeout(()=>{Te=!0,O(X)},pe.pointerType===
"mouse"?0:80))});let Ce=pe=>{if(!ve)return;clearTimeout(ye);let Ae=performance.now()-ve>450;ve=0,pe.type==="pointercancel"?Te&&O(_e):O(Ae?_e:_e===X?"natural":X)};g.addEventListener("pointermove",pe=>{ve&&performance.now()-
ve<350&&Math.hypot(pe.clientX-ra,pe.clientY-aa)>14&&Ce({type:"pointercancel"})}),g.addEventListener("pointerup",Ce),g.addEventListener("pointercancel",Ce),g.addEventListener("contextmenu",pe=>pe.preventDefault()),g.addEventListener(
"click",pe=>{pe.detail===0&&($(),O(Q().id===X?"natural":X))})}let De="";function da(g){if(g){if(De)return;De=Q().id==="eco"?"natural":Q().id,$(),O("eco")}else De&&(O(De),De="")}function ae(){let g=ce(),X=Q();f("[data-voz\
]",Ce=>Ce.setAttribute("aria-pressed",String(Ce.dataset.voz===X.id))),n("fuerza").hidden=X.id==="natural",f("[data-fuerza]",Ce=>Ce.setAttribute("aria-pressed",String(Number(Ce.dataset.fuerza)===P(X.id))));let ye=n("e-pru\
eba"),ve=n("e-sacar"),_e=L?g.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":"Solo lo oyes tú; los oyentes, no",Te="Sacar al aire: "+N(K.id);ye.hidden=!g.aire,ye.firstChild.checked=L,ye.
dataset.si=String(L),n("p-efectos").dataset.prueba=n("p-voz").dataset.prueba=String(L),ye.querySelector("small").textContent!==_e&&(ye.querySelector("small").textContent=_e),ve.hidden=!L||K.id===H.id,ve.setAttribute("ari\
a-label",Te);let ra="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(g.aire||g.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),aa=n("e-dice");aa.textContent!==ra&&(aa.textContent=ra),
n("e-probar").hidden=g.aire||!g.abierto}f("[data-voz]",g=>{g.dataset.voz==="natural"?g.onclick=()=>O("natural"):ze(g,g.dataset.voz)}),f("[data-fuerza]",g=>{g.onclick=()=>{i.fuerza=Object.assign({},i.fuerza,{[Q().id]:Number(
g.dataset.fuerza)}),b(),ge(Q()),ae()}}),n("e-prueba").firstChild.onchange=g=>I(g.target.checked),n("e-sacar").onclick=Ge;function N(g){return(Nt.find(X=>X[0]===g)||[])[1]}return ae(),{conectar:Ne,son:V,dejarPrueba:()=>{L&&
I(!1)},tecla:da,pintar:ae,voz:O,activa:()=>H.id,nombre:()=>N(H.id),quitar:()=>{I(!1),O("natural")},acabo:()=>{I(!1),V.pararTodo(.3),H.id!=="locutor"&&O("natural")},_:()=>({activa:Q().id,enAire:H.id,prueba:L,nivel:P(Q().id),
son:V._(),grave:!!H.grave,aire:C?C.gain.value:1})}}var ho=[1875,2344,2812],bt=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,go=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Ft=n=>new Promise(i=>setTimeout(i,n)),Ut=n=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${n.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${n.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function yo(n){n=n.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let i=/^(.+?)\s*\((.+)\)$/.exec(n),b=i?i[1]:n,$=i?i[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(i?i[2]:"")?"Pantalla "+b:(bt.test(b)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(b)?"Parlantes":b)+($?" · "+$:"")}function $t({$:n,O:i,recordar:b,motor:$,suave:v,hoja:ce,cerrarHoja:ue,avisar:B,pintar:D,abrirMic:d,yo:w}){let C=null,h=null,ie=null,L=null,j=!1,Z=!1,H=!1,K="",Q="",V="",f=0,P=[],me=()=>i.
volOido==null?100:i.volOido,Ne=(M,te)=>{M.textContent!==te&&(M.textContent=te)};function je(M){C=M.ctx,h=M.G(1),ie=M.G(0),L=M.G(me()/100);let te=M.limitador();return M.voz.connect(ie),ie.connect(h),h.connect(te),te.connect(
L),L.connect(C.destination),ze(),h}function ge(M){M=M.filter(ee=>ee.kind==="audiooutput"&&ee.label);let te=M.find(ee=>ee.deviceId==="default");P=M.filter(ee=>ee.deviceId&&!/^(default|communications)$/.test(ee.deviceId)).
map(ee=>({id:ee.deviceId,t:ee.label,n:yo(ee.label),base:!!te&&te.label.endsWith(ee.label)})),ze()}let O=()=>P.find(M=>M.id===i.salida)||P.find(M=>M.base)||{id:"",t:"",n:""},I=()=>P.length>1&&!!(C&&C.setSinkId),Ge=()=>[i.
salida||""].concat(w().mics.map(M=>M.id),P.map(M=>M.id)).join("|");async function ze(){if(!C||!C.setSinkId)return;let M=P.some(te=>te.id===i.salida)?i.salida:"";if(C.sinkId!==M){try{await C.setSinkId(M)}catch{if(M)try{await C.
setSinkId("")}catch{}}C.state!=="running"&&C.resume().catch(()=>{})}}let De=M=>{M.setSinkId&&P.some(te=>te.id===i.salida)&&M.setSinkId(i.salida).catch(()=>{})};function da(M,te){let ee=(Re,Ie)=>{let we=document.createElement(
"option");we.value=Re,we.textContent=Ie,M.appendChild(we)},Le=P.find(Re=>Re.base);ee("",Le?Le.n+" (la de este equipo)":"La de este equipo"),P.forEach(Re=>{Re!==Le&&ee(Re.id,Re.n)}),M.value=P.some(Re=>Re.id===i.salida&&Re!==
Le)?i.salida:"",M.onchange=async()=>{i.salida=M.value,b(),K="",j&&v(ie,0,.005),await ze(),te()}}let ae=()=>{let M=w().flujo;return!!M&&M.getAudioTracks()[0].getSettings().echoCancellation===!0},N=()=>Z||j||!!i.oirme&&!H,
g=()=>{w().flujo&&i.modo!=="mesa"&&!ae()&&!N()&&d(!0)};async function X(M){if(Z||w().ocupado)return;if(j){i.oirme=!1,b(),ve();return}i.oirme=!0,b(),Z=!0,H=!1,$(),D();let te="";try{if((!w().flujo||ae())&&!await d(!!w().flujo))
return;te=w().fase==="lista"?await _e():K===Ge()||bt.test(O().t)?"bien":"aire"}finally{Z=!1,D()}te==="bien"?ye():te==="bocina"?(H=!0,g(),M?B("Eso suena por la bocina. Conecta tus audífonos para oírte."):Te("bocina")):te===
"aire"?Te("aire"):M||B("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function ye(){w().flujo&&(j=!0,H=!1,K=Ge(),sa=Ae=la=ha=0,pe.length=0,v(ie,1,.04),D(),setTimeout(
D,1600))}function ve(){j=!1,ie&&v(ie,0,.008),D(),w().fase==="lista"&&g()}async function _e(){for(let xe=0;xe<12&&!w().senal;xe++)await Ft(100);if(!w().senal)return"sordo";let M=w().crudo,te=new Float32Array(M.frequencyBinCount),
ee=C.sampleRate/M.fftSize,Le=ho.map(xe=>Math.round(xe/ee)),Re=C.currentTime+.14,Ie=[];M.smoothingTimeConstant=0,Le.forEach((xe,r)=>{let p=C.createOscillator(),T=C.createGain(),a=Re+r*.17;p.frequency.value=xe*ee,T.gain.setValueAtTime(
0,a),T.gain.linearRampToValueAtTime(.13,a+.012),T.gain.setValueAtTime(.13,a+.09),T.gain.exponentialRampToValueAtTime(4e-4,a+.27),p.connect(T),T.connect(C.destination),p.start(a),p.stop(a+.3)});for(let xe=performance.now()+
1250;performance.now()<xe;await Ft(15))M.getFloatFrequencyData(te),Ie.push({t:C.currentTime,nota:Le.map(r=>Math.max(te[r-1],te[r],te[r+1])),lado:Le.map(r=>Math.max(te[r-5],te[r+5]))});if(Ie.length<20)return"sordo";let we=xe=>xe.
sort((r,p)=>r-p)[xe.length>>1],Me=i.fuga&&i.fuga.con===Ge()?Math.min(-40,i.fuga.db+8):-66,oa=0;f=-99;for(let xe=0;xe<.6;xe+=.015){let r=Le.map((p,T)=>{let a=Re+T*.17+xe,t=Ie.filter(k=>k.t>=a+.02&&k.t<=a+.1),m=Ie.filter(k=>k.
t>=a-.075&&k.t<=a-.01);if(!t.length||!m.length)return 0;let y=we(t.map(k=>k.nota[T]));return y>Me&&y-we(t.map(k=>k.lado[T]))>8&&y-we(m.map(k=>k.nota[T]))>8?y:0}).filter(Boolean);r.length>oa&&(oa=r.length,f=Math.min(...r),
V=oa+" de 3, "+Math.round(f)+" dB, "+Math.round(xe*1e3)+" ms")}return oa||(V="ninguno"),oa>1?"bocina":"bien"}function Te(M){let te=()=>{ue(),i.oirme=!1,b()},ee=()=>{ue(),j&&(j=!1,v(ie,0,.008)),X()},Le=()=>{ue(),H=!1,ae()?
d(!0).then(ye):ye()},[Re,Ie,we]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba o\
tra vez.</p>",[["Ahora no",te],["Sí, son audífonos",()=>{i.fuga={con:Ge(),db:Math.round(f)},b(),Le()}],["Probar otra vez",ee,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al aire. Si tu voz sale por un\
a bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{te(),g()}],["Sí, oírme",Le,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga\
 volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(w().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",w().fase==="lista"?[["Cerrar",ue],["Probar",ee,"fuerte"]]:[["\
Entendido",ue,"fuerte"]]]}[M];ce(Re,Ie+(I()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),we),n("sal\
ida")&&da(n("salida"),()=>{(M!=="aire"||bt.test(O().t))&&ee()})}function ra(){Q||(Q=Ge()),j&&v(ie,0,.005)}function aa(){let M=Q!==Ge();if(Q="",ze(),!M){j&&v(ie,1,.05);return}let te=j;j=!1,K="",H=!1,D(),w().fase==="lista"?
i.oirme&&w().flujo&&setTimeout(()=>{!j&&i.oirme&&X(!0)},700):te&&(B("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),H=!0,g())}let Ce=new Float32Array(512),pe=[],Ae=0,le=0,sa=0,We=0,ta=0,ha=0,la=0;
function Xe(M){if(!j){pe.length=0;return}let te=w().crudo;te.smoothingTimeConstant=0,te.getFloatFrequencyData(Ce);let ee=8,Le=1e-12,Re=0;for(let Me=8;Me<420;Me++)Le+=Math.pow(10,Ce[Me]/10),Ce[Me]>Ce[ee]&&(ee=Me);let Ie=10*
Math.log10(Le);if(sa){if(M-sa>150&&(ta=Math.min(ta,Ie)),M-sa<560)return;if(sa=0,pe.length=0,Ae=-30,ta>We-10){ha=M+Math.min(9e4,4e3*Math.pow(3,la++)),v(ie,1,.05);return}j=!1,H=!0,K="",D(),B("Tu voz estaba saliendo por la \
bocina y la apagué. Conecta tus audífonos."),g();return}pe.push(Ie),pe.length>12&&pe.shift(),We=pe.reduce((Me,oa)=>Me+oa,0)/pe.length;for(let Me=ee-2;Me<=ee+2;Me++)Re+=Math.pow(10,Ce[Me]/10);Ae=Ce[ee]>-34&&Re>.8*Le&&Math.
abs(ee-le)<2?Ae+1:Math.min(Ae,0),le=ee;let we=M>ha&&pe.length===12&&We>-42&&Math.max(...pe)-Math.min(...pe)<8;(Ae>=4||we)&&(we||(We=Ie),sa=M,ta=0,v(ie,0,.004))}let Ye=()=>go.test(O().t)||!!C&&(C.baseLatency||0)+(C.outputLatency||
0)>.15;function ca(){let M=n("oirme"),te=w();M.setAttribute("aria-checked",String(j)),M.dataset.prueba=String(Z),Ne(M.querySelector("b"),Z?"Un momento…":j?"Te estás oyendo":"Oírme en mis audífonos"),Ne(M.querySelector(
"small"),Z?te.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":j?te.mudo?"Solo tú: los oyentes no te escuchan":Ye()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música,\
 al momento"),n("oidos-mas").hidden=!j&&me()===100,n("oido-no").hidden=!j}n("oirme").onclick=()=>X(),n("oido-no").onclick=()=>Te("nada"),n("voido").value=me(),n("voido").oninput=M=>{i.volOido=Number(M.target.value),b(),L&&
v(L,i.volOido/100,.03)};let fa=null,Ze=null;return{conectar:je,leer:ge,por:De,oye:()=>j,sinEco:N,alternar:X,antes:ra,cambio:aa,vigilar:Xe,pintar:ca,revisar:ze,abierto:()=>{i.oirme&&!j&&w().fase==="lista"&&X(!0)},cerrado:()=>{
j=!1,ie&&v(ie,0,.008)},_:()=>{h&&!fa&&(fa=C.createAnalyser(),fa.fftSize=2048,L.connect(fa),Ze=new Float32Array(2048));let M=0;if(fa){fa.getFloatTimeDomainData(Ze);for(let te of Ze)M=Math.max(M,Math.abs(te))}return{si:j,probando:Z,
bocina:H,eco:ae(),oye:M,medida:V,sale:O().n,salidas:P.map(te=>te.n)}}}}function wo(){let i=new DataView(new ArrayBuffer(160044)),b=($,v)=>{for(let ce=0;ce<v.length;ce++)i.setUint8($+ce,v.charCodeAt(ce))};b(0,"RIFF"),i.setUint32(4,36+8e4*2,!0),b(8,"WAVEfmt "),i.setUint32(16,16,!0),i.setUint16(
20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,8e3,!0),i.setUint32(28,16e3,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),b(36,"data"),i.setUint32(40,8e4*2,!0);for(let $=0;$<8e4;$++)i.setInt16(44+$*2,Math.round(Math.random()*
2-1),!0);return new Blob([i.buffer],{type:"audio/wav"})}function Qt(n){let i=null,b=!1,$=null,v=0,ce=0,ue=0,B=null,D="",d=!1;function w(){i||(i=new Audio(URL.createObjectURL(wo())),i.loop=!0,i.addEventListener("pause",()=>{
b&&setTimeout(()=>{b&&i.paused&&i.play().catch(()=>{})},250)})),b=!0,i.play().catch(()=>{}),h()}function C(){b=!1,i&&i.pause(),L(),B=null,d=!1,D="";let V=navigator.mediaSession;if(V)try{V.metadata=null,V.playbackState="n\
one",["play","pause","nexttrack"].forEach(f=>V.setActionHandler(f,null))}catch{}}function h(){let V=navigator.mediaSession;if(!V||!b)return;let f=n.yo(),P=f.cancion?"Suena «"+f.cancion.t+"»":f.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(P!==D){D=P;try{V.metadata=new MediaMetadata({title:"Estás al aire",artist:P,album:"Avivando el Fuego Radio",artwork:[{src:f.cancion&&f.cancion.art||n.foto}]}),V.playbackState="playing",V.
setActionHandler("play",()=>n.mesa().alternar()),V.setActionHandler("pause",()=>{n.mesa().alternar(),i.play().catch(()=>{})}),V.setActionHandler("nexttrack",()=>n.mesa().otra())}catch{}}}function ie(){try{let V=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),f=new Worker(V);f.onmessage=Z,$=()=>{f.terminate(),URL.revokeObjectURL(V)}}catch{let f=setInterval(Z,200);$=()=>clearInterval(f)}}let L=()=>{
$&&($(),$=null)};function j(){B={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},v=0,ue=Date.now(),d=!1,$||ie()}function Z(){let V=Date.now(),f=n.yo();if(!B||!f.aire){L();return}n.mirar(),h();let P=Math.min(
V-ue,2e3);if(ue=V,!B.cedida){if(f.suena||f.voz){v=0,B.fondoEn&&!f.voz&&n.son().fondo()&&V-B.fondoEn>(window.AF_RATO||18e4)&&(B.cedida=!0,n.ceder(),n.son().pararFondo(.1));return}B.nada+=P,v=v||V,V-v>(n.movil?100:1500)&&V>
ce&&H(V)}}function H(V){ce=V+4e3,n.sinPrueba();let f=B.canciones.length<40&&n.mesa().seguirla();if(f){B.canciones[B.canciones.length-1]!==f.t&&B.canciones.push(f.t),ce=V+1500;return}let P=B;n.son().acompana().then(me=>{B!==
P||!me||(B.fondo=me.n,B.fondoEn=B.fondoEn||Date.now())},()=>{B===P&&!B.cedida&&n.yo().aire&&(B.cedida=!0,n.ceder())})}function K(){L();let V=B;if(B=null,!V)return null;if(V.cedida){let f=()=>{d=!!n.son().fondo(),n.retomar()};
n.son().acompana().then(f,f)}else d=!!V.fondo&&!!n.son().fondo();return V}function Q(){d&&(d=!1,n.son().pararFondo(5))}return{sostener:w,soltar:C,rotular:h,sale:j,vuelve:K,habla:Q,_:()=>({puesto:b,suena:!!i&&!i.paused,r:B,
sueltaFondo:d,dicho:D})}}var Wa="audio/webm;codecs=opus",Gt=[1e3,2e3,4e3,8e3,15e3],To=600*1e3,Wt=1600,Eo=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ue={mic:'<\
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
ound" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h2.500l2.200-6.500 3.600 13.500 3.200-11 2 6.500 1.300-2.500H21"/></svg>',hojita:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"\
 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8.500L19 7.500V21H6zM14 3v5h5M9 12.500h7M9 16.500h5"/></svg>',lupa:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width\
="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>',mas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width\
="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',bien:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-l\
inejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',mango:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-\
hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg>',repite:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 1\
1V9.500A3.500 3.500 0 0 1 7.500 6H18M15 3l3 3-3 3M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H6M9 21l-3-3 3-3"/></svg>',bocina:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="ro\
und" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>',baja:'<svg viewBox="0 0 24 24" fill="none" str\
oke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},Xt=n=>{n=Math.max(0,Math.floor(n));let i=Math.floor(
n/3600),b=Math.floor(n/60)%60,$=n%60;return(i?i+":":"")+String(b).padStart(2,"0")+":"+String($).padStart(2,"0")},So=n=>(n/1048576<10?(n/1048576).toFixed(1).replace(".",","):Math.round(n/1048576))+" MB",Ao=(n,i)=>`
<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${i.shortcode}" aria-label="Volver a la radio">${Ue.atras}</a>
    <div class="cb-marca">${n}<h1>Cabina</h1></div>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Ut(Ue)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${ut}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button></di\
v>${Lt(Ue)}
        <div class="cb-mando">${dt}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Ue.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Ue.nota}Música</button>
          <button type="button" data-ver="sonidos">${Ue.efecto}Sonidos</button>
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
${xt(Ue)}
    <div class="cb-der">
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${qt(Ue)}
${Bt(Ue)}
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
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${jt(Ue)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Mo=n=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
    <li><b>Prueba el micrófono.</b> Toca el círculo y habla: el fuego tiene que moverse con tu voz.</li>
    <li><b>Escribe el programa</b> y quién habla.</li>
    <li><b>Pon tu clave de locutor</b> y compruébala. Si el navegador ofrece guardarla, dile que sí.</li>
    <li><b>Toca «Salir al aire».</b> La música de la radio se quita sola y entras tú.</li>
    <li><b>Al acabar, toca «Terminar».</b> La radio sigue sola con su programación.</li></ol>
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
    <h3>Efectos</h3><ul class="cb-lista">
    <li><b>Tu voz:</b> un toque deja puesto el efecto y otro lo quita. Apretado, dura lo que lo aprietas: así se usa el eco al final de una frase.</li>
    <li><b>Locutor</b>, para todo el programa. <b>Templo</b>, para leer la Biblia u orar. <b>Eco</b>, para remarcar el final de una frase. <b>Teléfono</b>, para imitar una llamada. <b>Radio antigua</b>, para contar algo \
de antes. <b>Voz profunda</b>, para una presentación solemne.</li>
    <li><b>Sonidos:</b> un toque y suena encima de todo, también con el micrófono cerrado.</li>
    <li><b>Ráfaga</b>, para cambiar de tema. <b>Golpe</b>, para abrir un titular. <b>Subida</b>, para crear expectativa. <b>Redoble</b>, antes de anunciar algo. <b>Aplausos</b>, para celebrar. <b>Campana</b>, para llamar\
 la atención. <b>Destello</b>, para algo bonito. <b>Shofar</b>, para llamar a orar.</li>
    <li>Al aire, enciende <b>Probar antes</b> y lo oyes solo tú, en tus audífonos. Si te gusta la voz, toca <b>Sacar al aire</b>.</li></ul>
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${n.officialHost}</dd><dt>Puerto</dt><dd>${n.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function Yt({CFG:n,letras:i,donde:b,limpiarTitulo:$,movil:v}){let ce=document.getElementById("webdj-original");ce&&(ce.hidden=!0);let ue=document.getElementById("footer");ue&&(ue.hidden=!0);let B=document.
createElement("div");B.innerHTML=Ao(i,n).trim(),b.insertAdjacentElement("afterbegin",B.firstChild);let D=document.getElementById("cb"),d=e=>document.getElementById("cb-"+e),w={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{w=Object.assign(w,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in w&&(v?w.microfono=w.mic:w.mic&&w.vol>130&&(w.vol=100),delete w.mic);let C=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(w))}catch{}},h="lista",ie=!1,L=!1,j=!1,Z=0,H=0,K=null,Q=null,V=null,f=!1,P=0,me=0,Ne=0,je=0,ge=0,O=!1,I=null,Ge=null,ze=!1,De=null,da=null,ae=null,N=null,g,X,ye,ve,_e,Te,ra,
aa,Ce,pe,Ae,le=null,sa=null,We=!1,ta=!1,ha,la=w.microfono||"",Xe=0,Ye=0,ca=!1,fa=!1,Ze="",M=0,te=new Set,ee=new Float32Array(1024);function Le(){if(!N){N=new(window.AudioContext||window.webkitAudioContext);let e=q=>{let de=N.
createGain();return de.gain.value=q,de},l=()=>{let q=N.createDynamicsCompressor();return q.threshold.value=-3,q.knee.value=0,q.ratio.value=20,q.attack.value=.002,q.release.value=.2,q};g=e(1),X=l(),ye=N.createMediaStreamDestination();
try{ye.channelCount=2}catch{}g.connect(X),X.connect(ye),ve=e(w.vol/100),aa=e(1),_e=N.createBiquadFilter(),_e.type="highpass",_e.frequency.value=80,Te=N.createDynamicsCompressor(),Te.threshold.value=-26,Te.knee.value=14,Te.
ratio.value=3,Te.attack.value=.005,Te.release.value=.25,Ce=N.createAnalyser(),Ce.fftSize=1024,Ae=N.createAnalyser(),Ae.fftSize=256,Ae.smoothingTimeConstant=.72,ve.connect(Ce),ve.connect(Ae);let c=Pe.conectar({ctx:N,G:e,maestro:g});
ra=c.entra,c.sale.connect(aa),aa.connect(g);let S=Q=ia.conectar({ctx:N,voz:c.oreja,G:e,limitador:l});c.sonidos.connect(S),Re(),pe=N.createAnalyser(),pe.fftSize=512,X.connect(pe),Oe.conectar({ctx:N,maestro:g,casa:S,G:e});
let W=N.createConstantSource();W.offset.value=0,W.connect(g),W.start(),setTimeout(Pe.son.preparar,v?600:1500)}return N.state!=="running"&&N.resume().catch(()=>{}),N}function Re(){if(N){try{ve.disconnect(_e)}catch{}try{ve.
disconnect(ra)}catch{}_e.disconnect(),Te.disconnect(),w.modo==="mesa"?ve.connect(ra):(ve.connect(_e),_e.connect(Te),Te.connect(ra))}}let Ie=(e,l,c=.02)=>{N&&e.gain.setTargetAtTime(l,N.currentTime,c)};async function we(e){
if(We)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return ua("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;We=!0,Le(),Qe(),!ca&&!e&&ua("Abrie\
ndo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let l=setTimeout(()=>{We=!1,Qe(),ua("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abri\
rlo y entra otra vez.","mal")},9e3),c=w.modo!=="mesa",S={echoCancellation:c&&!ia.sinEco(),noiseSuppression:c,autoGainControl:c,channelCount:{ideal:c?1:2}};await T();let W=a();W?S.deviceId={exact:W.id}:la&&(S.deviceId={exact:la});
try{let q;try{q=await navigator.mediaDevices.getUserMedia({audio:S})}catch(ea){if(!S.deviceId||!/NotFound|Overconstrained/.test(ea.name))throw ea;la="",delete S.deviceId,q=await navigator.mediaDevices.getUserMedia({audio:S})}
!v&&!S.deviceId&&(await T(),W=a(),W&&xe(q.getAudioTracks()[0].label)!==W.n&&(q.getTracks().forEach(ea=>ea.stop()),q=await navigator.mediaDevices.getUserMedia({audio:Object.assign(S,{deviceId:{exact:W.id}})})));let de=m();
return Me(),le=q,sa=N.createMediaStreamSource(q),sa.connect(ve),ha=N.createAnalyser(),ha.fftSize=1024,sa.connect(ha),Xe=Date.now(),Ye=0,q.getAudioTracks()[0].addEventListener("ended",()=>{le===q&&(Me(),ia.cerrado(),ua("E\
l micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Qe(),h!=="lista"&&oa())}),E=Date.now(),oe=-99,de!==m()&&(ta=!1),await t(),!0}catch(q){let de=q&&q.name;return ua(de==="NotAllowedError"||de==="SecurityE\
rror"?v?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite\
 el micrófono y vuelve a intentar.":de==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":de==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"\
No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(l),We=!1,Qe()}}function Me(){if(sa){try{sa.disconnect()}catch{}sa=null}if(le){let e=le;le=null,e.getTracks().forEach(
l=>l.stop())}}function oa(){setTimeout(()=>{!le&&h!=="lista"&&we().then(e=>{e||oa()})},2500)}let xe=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,
"$1"),r=[],p=0;async function T(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}ia.leer(e),e=e.filter(c=>c.kind==="audioinput"&&c.label);let l=e.find(c=>c.deviceId==="default");r=e.filter(c=>c.deviceId&&
!/^(default|communications)$/.test(c.deviceId)).map(c=>({id:c.deviceId,n:xe(c.label),raro:Eo.test(c.label),equipo:!!l&&l.label.endsWith(c.label)})),r.sort((c,S)=>c.raro-S.raro||S.equipo-c.equipo)}let a=()=>r.find(e=>e.id===
la)||(v?null:r[0])||null;async function t(){if(await T(),!r.length)return;let e=d("cual");e.textContent="";let l=(S,W)=>{let q=document.createElement("option");q.value=S,q.textContent=W,e.appendChild(q)};v&&l("","El de e\
ste equipo"),r.forEach(S=>l(S.id,S.n+(S.equipo?" (el de este equipo)":S.raro?" · programa, no micrófono":"")));let c=le&&!v&&r.find(S=>S.n===m());e.value=(c||a()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.
addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{ia.antes(),clearTimeout(p),p=setTimeout(async()=>{await T(),await t(),ia.cambio()},250)});let m=()=>le?xe(le.getAudioTracks()[0].label):"",y=!1,
k=(e,l)=>{Ze=e,y=!!l,M=Date.now()+7e3,ua(e,"ojo")};async function z(){if(ca||v||h!=="lista")return;ca=!0;let e=m(),l=la;te.add(e),ua(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let c=new Set([e]);for(let{id:S,
n:W}of r.slice())if(!(c.has(W)||!le||h!=="lista")&&(c.add(W),la=S,!!await we())){for(let q=0;q<14&&!Ye;q++)await new Promise(de=>setTimeout(de,100));if(Ye){ca=!1,k(`«${e}» no da sonido, así que puse «${W}». Habla par\
a probarlo.`),ia.abierto();return}te.add(W)}le&&h==="lista"&&(la=l,await we()),ca=!1,fa=!0}let Y=0,oe=-99,E=0,_=0,x=0,se=0,G=0,re=()=>{Ce.getFloatTimeDomainData(ee);let e=0,l=0;for(let c of ee){e+=c*c;let S=Math.abs(c);S>
l&&(l=S)}return l>.985&&(_=Date.now()),10*Math.log10(e/ee.length+1e-10)};function ke(e){if(le){ha.getFloatTimeDomainData(ee);for(let l of ee)if(l>1e-5||l<-1e-5){!Ye&&w.microfono!==la&&(w.microfono=la,C()),Ye=e;return}}}setInterval(
()=>{if(!N)return;let e=Date.now();if(h!=="lista"&&N.state!=="running"&&e-Y>1200&&(Y=e,ia.revisar(),N.resume().catch(()=>{}),ua("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal")),!le){Oe.nivelar(!1),Pe.son.nivelar(
!1),D.style.setProperty("--n",0);return}let l=re();ke(e);let c=e-Math.max(Ye,Xe);!Ye&&c>1500&&!fa&&!ca&&!v&&h==="lista"&&z(),oe=Math.max(oe-1.1,l),l>-52&&(E=e),l>-38&&(x=e,ta=!0);let S=!f&&e-x<900;S&&!V&&Ra.habla(),Oe.nivelar(
S),Pe.son.nivelar(S),ia.vigilar(e),D.style.setProperty("--n",Math.max(0,Math.min(1,(l+58)/46)).toFixed(2));let W=String(f&&h!=="lista"&&e-x<700);D.dataset.habla!==W&&(D.dataset.habla=W);let q=f&&h==="aire"&&Ta<.01&&!Oe.cancion()&&
!Oe.separador()&&!Pe.son.suenan();q||(G=e),!(Je||We||ca||e-se<700)&&(se=e,f?ua(e<M&&y?Ze:Oe.cancion()?"Micrófono cerrado: solo se oye la música.":Pe.son.fondo()?"Micrófono cerrado: solo se oye el fondo.":q?"Micrófono \
cerrado y sin música: la radio está en silencio.":"Micrófono cerrado: los oyentes no te escuchan.",e-G>4e3?"mal":"ojo"):c>2500&&!(v&&Ye)?ua(Ye?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste \
su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):e<M&&(y||!ta)?ua(Ze,"ojo"):e-
E>3500?ua(h==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):e-_<1800?ua("Muy fuerte: aléjate un p\
oco o baja el volumen del micrófono.","ojo"):oe<-34?ua("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):h==="volviendo"?ua("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):ua(
h==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Ee=d("fuego"),he=Ee.getContext("2d"),Be=new Uint8Array(128),Ve=window.matchMedia&&matchMedia("(prefers-reduced-motion: re\
duce)").matches,He=0,ba=0,Ta=0,Ea=d("nivel"),ya=new Float32Array(72);function Pa(){let e=Ee.clientWidth||260,l=Math.min(window.devicePixelRatio||1,2);He=e,Ee.width=Ee.height=Math.round(e*l),he.setTransform(l,0,0,l,0,0)}function xa(e){
if(requestAnimationFrame(xa),document.hidden||e-ba<32)return;ba=e,(!He||Ee.clientWidth!==He)&&Pa();let l=He/2,c=He*.315,S=!!(N&&le),W=h==="aire";S&&Ae.getByteFrequencyData(Be),he.clearRect(0,0,He,He),he.lineCap="round";for(let q=0;q<
72;q++){let de=Math.abs((q+36)%72-36)/36,Ke=S?Math.pow(Be[2+Math.floor(de*58)]/255,1.5):0,ea=Ve?.05:.05+.035*Math.sin(e/700+q*.7);ya[q]+=(Math.max(Ke,ea)-ya[q])*.38;let La=q/72*Math.PI*2+Math.PI/2,Fe=3+ya[q]*He*.15,Da=Math.
cos(La),Et=Math.sin(La);he.strokeStyle=f?"rgba(180,160,200,.35)":`hsla(${8+ya[q]*42},100%,${46+ya[q]*24}%,${S?.95:.4})`,he.lineWidth=He*.0135,he.beginPath(),he.moveTo(l+Da*c,l+Et*c),he.lineTo(l+Da*(c+Fe),l+Et*(c+Fe)),he.
stroke()}if(N){pe.getFloatTimeDomainData(ee);let q=0;for(let de=0;de<512;de++){let Ke=Math.abs(ee[de]);Ke>q&&(q=Ke)}Ta=Math.max(q,Ta*.9),Ea.style.transform=`scaleX(${Math.min(1,Math.pow(Ta,.6)).toFixed(3)})`}if(W){let q=.5+
.5*Math.sin(e/420);he.strokeStyle=`rgba(255,70,20,${.25+q*.35})`,he.lineWidth=2,he.beginPath(),he.arc(l,l,c-5,0,7),he.stroke()}}requestAnimationFrame(xa);let Je=null,na=null,qa=e=>D.querySelectorAll("[data-grabarme]").forEach(
l=>va(l,e));function $e(){if(Je||h!=="lista")return;if(na){na.pause(),na=null,Qe();return}if(!le||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(Wa)?Wa:"",l=new MediaRecorder(ye.stream,e?{mimeType:e}:{}),
c=[];Je=l;let S=6,W=()=>{qa(S?"Habla ahora… "+S:"Un momento…"),ua("Grabando tu prueba. Solo la oyes tú.","bien"),S-- >0?setTimeout(W,1e3):l.stop()};l.ondataavailable=q=>{q.data.size&&c.push(q.data)},l.onstop=()=>{Je=
null;let q=URL.createObjectURL(new Blob(c,{type:l.mimeType})),de=new Audio(q);na=de,ia.por(de),de.onended=de.onpause=()=>{URL.revokeObjectURL(q),na===de&&(na=null),Qe()},de.play().catch(()=>{na=null,Qe()}),Qe()},l.start(),
W()}let Sa=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+n.shortcode+"/",qe=(e,l)=>JSON.stringify({type:"hello",data:{mime:Wa,user:e.u,password:e.p,audio:{channels:2,bitrate:l}}});function o(e,l){
let c=String(e&&e.reason||"");return/auth/i.test(c)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(c)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.
test(c)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:l?"La emisora cortó la conexión"+(c?" («"+c+"»)":"")+". Vuelve a intentar\
.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let s=()=>{let e=d("usuario").value.trim(),l=d("clave").value;return e&&l?{u:e,p:l}:null};function u(){let e=s();if(!e)return $a("Escribe tu u\
suario y tu clave de locutor.","mal"),Promise.resolve(!1);let l=d("comprobar");return l.disabled=!0,l.textContent="Comprobando…",$a(""),new Promise(c=>{let S=!1,W=!1,q=0,de=(ea,La,Fe)=>{W||(W=!0,clearTimeout(q),l.disabled=
!1,l.textContent="Comprobar la clave",ze=ea,$a(La,Fe),ea&&A(e),Qe(),c(ea))},Ke;try{Ke=new WebSocket(Sa(),"webcast")}catch{de(!1,"No se pudo llegar a la emisora.","mal");return}q=setTimeout(()=>{try{Ke.close()}catch{}de(!1,
"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Ke.onopen=()=>{S=!0,Ke.send(qe(e,128)),setTimeout(()=>{Ke.readyState===1&&(de(!0,"Clave correcta. No salió nada al aire.","bien"),Ke.close(1e3))},Wt)},Ke.onclose=
ea=>{let La=o(ea,S);de(!1,La.t,"mal")}})}function A(e){if(w.usuario=e.u,C(),ze=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"\
Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function U(){if(h!=="lista")return Na();if(ka(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(Wa))return ka(/iPhone|iPad/.test(navigator.userAgent)?"\
Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(Le(),!d("titulo").value.trim())return ka("Ponle nombre a tu\
 programa.","titulo");if(!s())return ka("Falta tu clave de locutor.",d("usuario").value.trim()?"clave":"usuario");Ra.sostener();let e=l=>(Ra.soltar(),ka(l));if(!le){if(!await we())return e("Primero hay que abrir el micró\
fono.");ia.abierto()}if(na&&na.pause(),De&&De.live&&De.live.is_live&&(await Ua(),De&&De.live&&De.live.is_live))return e("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");_a(L),ta||f?Se():
ne()}function R(){_a(!1),L&&le&&(Me(),ia.cerrado())}function ne(){let e=0,l=c=>()=>{clearInterval(e),ja(),c()};Ga("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya h\
ablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",l(()=>ka("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",l(Se)]]),e=setInterval(()=>{d("hoja").hidden?clearInterval(e):ta&&l(Se)()},
150)}let fe=0;function Se(){let e=f?5:3;h="conectando",Oe.cerrar(),Qa("mic"),Qe(),window.scrollTo(0,0);let l=()=>Ga("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${e+1}</p><p>${f?"<b>Entras con el micrófono cer\
rado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(f?[["Abrir mi micrófono",()=>{L=!1,_a(!1),l()}]]:[]).concat([["Todavía no",()=>{clearTimeout(fe),
Ra.soltar(),h="lista",R(),ja(),Qe()}]]));l();let c=()=>{let S=d("cuenta");if(S&&(S.textContent=e),e-- >0){fe=setTimeout(c,1e3);return}Za=d("mic"),ja(),Ge=s(),P=0,me=0,Ne=0,ge=0,O=!1,ma()};c()}function ma(){clearTimeout(je),
je=0;let e=Number(w.kbps)||128,l={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};I=l,Qe();try{l.ws=new WebSocket(Sa(),"webcast")}catch{return pa(l,null)}let c=setTimeout(()=>{if(!l.abierto){try{l.ws.close()}catch{}pa(l,null)}},
12e3);l.ws.onopen=()=>{if(clearTimeout(c),l.abierto=!0,I!==l){l.ws.close(1e3);return}l.ws.send(qe(Ge,e)),l.rec=new MediaRecorder(ye.stream,{mimeType:Wa,audioBitsPerSecond:e*1e3}),l.rec.ondataavailable=S=>{S.data.size&&l.
ws.readyState===1&&l.ws.send(S.data)},l.rec.start(1e3),setTimeout(()=>{I===l&&l.ws.readyState===1&&wa(l)},Wt)},l.ws.onclose=S=>{clearTimeout(c),pa(l,S)}}function wa(e){e.seguro=!0;let l=h==="volviendo";if(h="aire",Ne=0,P||
(P=Date.now()),A(Ge),$a(""),J(),!l){Ka(),ga();try{history.pushState({afCabina:1},"")}catch{}}vt(),Oe.alDia(),Qe(),setTimeout(Ua,4e3),Pe.son.alistarFondo()}function pa(e,l){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!==
"inactive")try{e.rec.stop()}catch{}if(I!==e||(I=null,ie))return;let c=o(l,e.abierto);if(!P||c.clave){Ba(!!P?c.t:""),c.clave&&(ze=!1,$a(c.t,"mal")),ka(c.t,c.clave?"clave":"");return}if(V&&(V.cayo=!0),h="volviendo",O=!1,Ne||
(Ne=Date.now(),me=0),Date.now()-Ne>To&&!V){Ba("Se perdió la conexión y no se pudo volver.");return}je=setTimeout(ma,Gt[Math.min(me++,Gt.length-1)]),Qe()}window.addEventListener("online",()=>{h==="volviendo"&&!I&&!ie&&(clearTimeout(
je),ma())});function Ca(){clearTimeout(je),je=0;let e=I;if(I=null,ie=!0,Ne=0,h="volviendo",O=!1,e){if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}try{e.ws.close(1e3)}catch{}}Qe()}function Aa(){ie=!1,
me=0,_a(!0),ma()}function Na(){if(h==="conectando"){Ba("");return}Ga("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",ja],["Sí, terminar",()=>{ja(),Ie(g,0,.25),setTimeout(
()=>{Ba("fin"),Ie(g,1)},900)},"fuerte"]])}function Ba(e){clearTimeout(je),clearTimeout(fe),je=0;let l=P?(Date.now()-P)/1e3:0,c=I;if(I=null,Ge=null,c){if(c.fin=!0,c.rec&&c.rec.state!=="inactive")try{c.rec.stop()}catch{}try{
c.ws.close(1e3)}catch{}}ie=!1,Ra.soltar(),h="lista",P=0,l&&(L=!1),R(),l&&(Oe.callar(),Pe.acabo()),da&&(da.release().catch(()=>{}),da=null);let S=Xa();try{history.state&&history.state.afCabina&&history.back()}catch{}Qe(),
Ua(),l&&S.then(W=>{ae=W,Ga(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Xt(l)}</dd>${ge?
`<dt>Máximo de oyentes</dt><dd>${ge}</dd>`:""}${W?`<dt>Tu copia</dt><dd>${So(W.peso)}</dd>`:""}</dl>`,(W?[["Descargar la copia",()=>{let q=document.createElement("a");q.href=W.url,q.download=W.nombre,document.body.appendChild(
q),q.click(),q.remove()},"queda"]]:[]).concat([["Listo",ja,"fuerte"]]))})}let Ha=null,Fa="",Ia=0,F=e=>{Fa=e.title+"|"+e.artist,Ia=0,I&&I.ws&&I.ws.readyState===1&&I.ws.send(JSON.stringify({type:"metadata",data:e}))};function J(){
let e=d("titulo").value.trim(),l=d("habla").value.trim();w.titulo=e,w.habla=l,C(),Ha={title:e||"En vivo",artist:l||n.station},F(Ha)}function be(){if(h!=="aire"||!Ha)return;let e=w.anuncia!==!1&&f&&Oe.cancion(),l=e?{title:e.
t,artist:e.f?n.station:e.a||n.station}:Ha;l.title+"|"+l.artist===Fa?Ia=0:Ia?Date.now()-Ia>1400&&F(l):Ia=Date.now()}function ga(){let e=d("titulo").value.trim(),l=d("habla").value.trim();e&&(w.recientes=[{t:e,h:l}].concat(
(w.recientes||[]).filter(c=>c.t!==e)).slice(0,5),C(),Oa())}function Oa(){let e=d("recientes"),l=(w.recientes||[]).filter(c=>c.t!==d("titulo").value.trim());e.textContent="",e.hidden=!l.length||h!=="lista",l.forEach(c=>{let S=document.
createElement("button");S.type="button",S.textContent=c.t,S.onclick=()=>{d("titulo").value=c.t,d("habla").value=c.h||"",w.titulo=c.t,w.habla=c.h||"",C(),Oa()},e.appendChild(S)})}let Ma=null;function Ka(){if(w.copia)try{let e=new MediaRecorder(
ye.stream,{mimeType:Wa,audioBitsPerSecond:128e3}),l=[];e.ondataavailable=c=>{c.data.size&&l.push(c.data)},e.start(5e3),Ma={r:e,partes:l,t:d("titulo").value.trim(),d:new Date}}catch{Ma=null}}function Xa(){let e=Ma;return Ma=
null,e?(ae&&(URL.revokeObjectURL(ae.url),ae=null),new Promise(l=>{let c=()=>{let S=new Blob(e.partes,{type:"audio/webm"}),W=e.d,q=de=>String(de).padStart(2,"0");l(S.size?{url:URL.createObjectURL(S),peso:S.size,nombre:(e.
t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+W.getFullYear()+"-"+q(W.getMonth()+1)+"-"+q(W.getDate())+" "+q(W.getHours())+"."+q(W.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")c();else{e.r.onstop=c;try{
e.r.stop()}catch{c()}}})):Promise.resolve(null)}let za=0,Ya=0;function Ua(){return clearTimeout(za),fetch("/api/nowplaying/"+n.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{De=e,Ya=Date.now();
let l=e.listeners&&e.listeners.current||0,c=!!(e.live&&e.live.is_live);h==="aire"&&(ge=Math.max(ge,l),c&&(O=!0)),d("oyentes").innerHTML=Ue.gente+" "+l+(l===1?" oyente":" oyentes"),d("oyentes").hidden=!1,et()}).catch(()=>{
De=null,et()}).then(()=>{za=setTimeout(Ua,h==="aire"&&!O?4e3:12e3)})}function et(){let e=De&&De.now_playing&&De.now_playing.song,l=d("suena");if(h==="aire")l.textContent=O?v?"Estás en toda la radio. Si sales de aquí, tu \
música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(h==="volviendo")l.textContent=ie?"Suena la programación. Al volver entras otra vez.":"Se cort\
ó la conexión. Volviendo a entrar sola…";else if(h==="conectando")l.textContent="Entrando a la emisora…";else if(!De)l.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la em\
isora. Reintentando…";else if(De.live&&De.live.is_live)l.textContent="Ahora mismo hay alguien al aire: "+($(e&&e.title)||"programa en vivo");else{let c=Math.round((De.now_playing&&De.now_playing.remaining||0)-(Date.now()-
Ya)/1e3);va(l,"En la radio suena "+($(e&&e.title)||"la programación")+(c>0?" · le quedan "+Math.floor(c/60)+":"+String(c%60).padStart(2,"0"):""))}}async function vt(){try{navigator.wakeLock&&h!=="lista"&&!da&&(da=await navigator.
wakeLock.request("screen"),da.addEventListener("release",()=>{da=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(document.hidden){(h==="aire"||h==="volviendo")&&N&&(V={en:Date.now(),reloj:N.currentTime,
cayo:!1},Ra.sale());return}let e=V;V=null,vt(),N&&N.state!=="running"&&N.resume().catch(()=>{}),h==="lista"?Ua():e&&Jt(e)});let Zt=e=>e<60?Math.round(e)+" segundos":Math.floor(e/60)+" min "+Math.round(e%60)+" s";function Jt(e){
let l=(Date.now()-e.en)/1e3,c=Ra.vuelve()||{canciones:[],nada:0},S=l-(N.currentTime-e.reloj),W=c.canciones,q="la radio siguió con su programación.";if(le&&!f&&setTimeout(()=>{h!=="lista"&&le&&!document.hidden&&Date.now()-
Ye>1200&&we(!0)},1300),c.cedida){at("Volviste al aire"+(Pe.son.fondo()?" con un fondo suave":"")+". Mientras no estabas, "+q+" Abre tu micrófono para hablar.",!0);return}if(e.cayo){at((h==="aire"?"Estás otra vez al aire\
.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+q,!0);return}if(S>7){at("Sigues al aire. Tu teléfono detuvo la Cabina "+Zt(S)+" y en ese rato "+q,!0);return}l<3||!v&&!W.length&&!c.fondo&&!e.cerro||
at("Sigues al aire. "+(W.length?"Mientras no estabas siguió tu música: «"+W[W.length-1]+"».":c.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(f?" Tu micrófono está cerrado.":
""),!0)}window.addEventListener("beforeunload",e=>{(h==="aire"||h==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(!Oe.atras()&&(h==="aire"||h==="volviendo")){try{history.
pushState({afCabina:1},"")}catch{}Na()}});let Oe=Dt({$:d,I:Ue,CFG:n,O:w,recordar:C,motor:Le,limpiarTitulo:$,movil:v,tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!d("hoja").hidden),ver:e=>Qa(e),alAire:()=>h!==
"lista",hablaLuego:()=>j&&it(),sinFonos:()=>h!=="lista"&&!!le&&!f&&!ia.oye(),sinMusica:()=>to(),empieza:()=>Pe.son.pararFondo()}),ht=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}},ia=$t({$:d,O:w,recordar:C,motor:Le,
suave:Ie,hoja:Ga,cerrarHoja:ja,abrirMic:we,avisar:e=>k(e,!0),pintar:()=>Qe(),yo:()=>({fase:h,mudo:f,flujo:le,crudo:ha,senal:Ye,mics:r,ocupado:!!Je||We||ca})}),Pe=Ht({$:d,O:w,recordar:C,motor:Le,movil:v,mesa:()=>Oe,pintar:()=>Qe(),
yo:()=>({aire:h!=="lista",abierto:!!le,oye:ia.oye()})}),Ra=Qt({movil:v,foto:n.logo,mirar:()=>ke(Date.now()),mesa:()=>Oe,son:()=>Pe.son,sinPrueba:()=>Pe.dejarPrueba(),ceder:Ca,retomar:Aa,yo:()=>({aire:h==="aire"||h==="vol\
viendo",mudo:f,voz:!!le&&!f&&N.state==="running"&&Date.now()-Ye<(document.hidden?400:700),suena:!!Oe.cancion()||!!Oe.separador()||Pe.son.suenan()>0,cancion:Oe.cancion()})}),va=(e,l)=>{e.textContent!==l&&(e.textContent=l)};
function ua(e,l){let c=d("dice");va(c,e),c.dataset.tono=l||""}function $a(e,l){let c=d("entrada-dice");c.hidden=!e,va(c,e),c.dataset.tono=l||""}let Kt={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"pro\
grama"},gt={efectos:"sonidos",voz:"sonidos",separadores:"sonidos"},nt="efectos";function Qa(e){e==="sonidos"?e=nt:gt[e]&&(nt=e);let l=gt[e]||e;D.dataset.vista!==e&&(D.dataset.vista=e,D.querySelectorAll("[data-ver]").forEach(
c=>{c.dataset.ver===l?c.setAttribute("aria-current","page"):c.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),D.querySelectorAll(".cb-lados button").forEach(c=>c.setAttribute("aria-pressed",
String(c.dataset.lado===nt))),e==="separadores"&&Oe.precargar(),e==="efectos"&&(Le(),Pe.son.preparar())}function ka(e,l){let c=d("falta");if(c.hidden=!e,c.dataset.bien="false",va(c,e),l){Qa(Kt[l]);let S=d(l);S.scrollIntoView(
{block:"center",behavior:Ve?"auto":"smooth"}),setTimeout(()=>S.focus({preventScroll:!0}),Ve?0:350)}}let yt=0;function at(e,l){ka(e),d("falta").dataset.bien=String(l),clearTimeout(yt),yt=setTimeout(()=>{d("falta").textContent===
e&&ka("")},l?8e3:25e3)}let Za=null;function Ga(e,l,c){d("hoja").hidden&&(Za=document.activeElement),d("hoja-t").textContent=e,d("hoja-c").innerHTML=l;let S=d("hoja-b");S.textContent="",(c||[["Entendido",ja,"fuerte"]]).forEach(
([W,q,de])=>{let Ke=document.createElement("button");Ke.type="button",Ke.textContent=W,Ke.className=de==="fuerte"?"cb-fuerte":"cb-suave",Ke.onclick=q,S.appendChild(Ke)}),d("hoja").hidden=!1,document.documentElement.classList.
add("cb-tapado"),S.lastChild.focus({preventScroll:!0})}function ja(){d("hoja").hidden=!0,document.documentElement.classList.toggle("cb-tapado",Oe.abierta()),Za&&Za.focus&&Za.focus({preventScroll:!0})}function Qe(){let e=h===
"aire",l=e||h==="volviendo";D.dataset.fase=h,D.dataset.mic=le?f?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",l),va(d("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",
volviendo:"Volviendo…"}[h]),d("reloj").hidden=!l;let c=d("mic");c.querySelector(".cb-i").innerHTML=(le?f:L)?Ue.micno:Ue.mic;let S=We?"Abriendo…":le?l?f?"Hablar":"Silenciar":"Cerrar":L?"Abrir micrófono":"Probar micró\
fono";va(c.querySelector("b"),S),d("prueba").hidden=!le||h!=="lista",d("listos").hidden=h!=="lista",va(d("m-donde"),l?"Sale al aire":"Fuera del aire solo la oyes tú"),d("m-donde").classList.toggle("cb-sale",l),Je||qa(na?
"Parar la prueba":"Grabar 6 segundos y oírme");let W=d("aire");W.classList.toggle("cb-fin",h!=="lista"),va(W.querySelector("b"),h==="lista"?"Salir al aire":h==="conectando"?"Cancelar":"Terminar"),va(W.querySelector("sma\
ll"),h==="lista"?"Te escucharán en toda la radio":h==="conectando"?"Todavía no te oyen":"La radio sigue con su programación"),d("cambiar").hidden=!e,d("p-entrada").hidden=l,d("entrada-bien").hidden=!ze,["kbps","copia"].
forEach(q=>{d(q).disabled=l}),D.querySelectorAll("[data-modo]").forEach(q=>q.setAttribute("aria-pressed",String(q.dataset.modo===w.modo))),Oa(),et(),ia.pintar(),Pe.pintar(),Ja(),document.title=l?"● AL AIRE · Cabina":"\
Cabina · Avivando el Fuego Radio"}function Ja(){let e=ao(),l=e!=null&&e<=10;if(l){if(H||(H=Date.now(),ht([60,80,60])),e<=3.6&&oo(e),Z&&Date.now()>=Z){wt();return}}else H&&(H=0,Tt());D.querySelectorAll("[data-abre]").forEach(
Fe=>{Fe.hidden=!l,l&&va(Fe.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(e)))});let c=h==="aire"||h==="volviendo",S=Oe.queda(),W=f&&(S>0||!!Oe.cancion());D.querySelectorAll("[data-llave]").forEach(Fe=>{Fe.hidden=
!c;let Da=String(f);Fe.dataset.cerrado!==Da&&(Fe.dataset.cerrado=Da,Fe.firstChild.innerHTML=f?Ue.micno:Ue.mic),va(Fe.querySelector("b"),f?"Micrófono cerrado":"Te oyen"),va(Fe.querySelector("small"),f?"Toca para hablar":
"Toca para silenciar tu voz")});let q=d("alfin"),de=d("voz-on"),Ke=Pe.activa();if(de.hidden=Ke==="natural"||Ke==="locutor",q.hidden=!c||!f||l||!(W||j),q.setAttribute("aria-pressed",String(j)),va(q,(j?"Hablas al terminar":
"Hablar al terminar")+(de.hidden?" la canción":"")+(j&&S?" · "+Math.floor(S/60)+":"+String(Math.floor(S%60)).padStart(2,"0"):"")),!de.hidden){let Fe=Pe.nombre(),Da=/^voz/i.test(Fe)?Fe:"Voz: "+Fe;de.dataset.t!==Da&&(de.
dataset.t=Da,de.innerHTML=Da+Ue.quitar,de.setAttribute("aria-label",Da+". Quitar el efecto"))}let ea=d("son-on"),La=Pe.son.fondo();if(ea.hidden=!La&&!Pe.son.largo(),!ea.hidden){let Fe=La?"Fondo: "+La.n:"Parar sonidos";ea.
dataset.t!==Fe&&(ea.dataset.t=Fe,ea.innerHTML=Fe+Ue.quitar,ea.setAttribute("aria-label",La?Fe+". Quitar":Fe))}d("chips").hidden=q.hidden&&de.hidden&&ea.hidden,D.dataset.extra=String(Math.min(2,(l?2:+!d("chips").hidden)+ +!d(
"mini").hidden))}setInterval(()=>{Ja();let e=new Date;va(d("hora"),(e.getHours()%12||12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m.":" p. m.")),be(),h==="lista"&&(et(),eo()),P&&va(d("reloj"),Xt((Date.
now()-P)/1e3));let l=d("senal"),c=I&&I.ws?I.ws.bufferedAmount:0;if(l.hidden=h!=="aire",h==="aire"){let S=c>w.kbps*125*4;va(l,S?"Internet lento: puede cortarse":"Conexión buena"),l.dataset.tono=S?"mal":"bien"}},500);function eo(){
let e=!!d("clave").value;try{e=e||d("clave").matches(":-webkit-autofill")}catch{}let l={mic:!!le&&ta||L,titulo:!!d("titulo").value.trim(),clave:ze||e&&!!d("usuario").value.trim()};D.querySelectorAll("[data-ir]").forEach(
c=>{let S=String(l[c.dataset.ir]);c.dataset.si!==S&&(c.dataset.si=S,c.setAttribute("aria-label",c.textContent+(l[c.dataset.ir]?": listo":": falta")))})}function _a(e){j=!1,Z=H=0,Tt(),f=e,N&&Ie(aa,e?0:1,.012),se=0,Oe.alDia(),
Qe()}let it=()=>!document.hidden||ia.oye(),ao=()=>{if(!j||!f||!it())return null;if(Z)return Math.max(0,(Z-Date.now())/1e3);let e=Oe.queda();return e>0?e:null};function wt(){_a(!1),k("Tu micrófono está abierto: ya te oyen\
.",!0),ht([220])}function to(){if(j){if(!it()){j=!1,V&&(V.cerro=!0),Ja();return}H&&Date.now()-H>3500?wt():(Z=Date.now()+5e3,H=H||Date.now(),Ja())}}function Tt(){if(K){try{K.disconnect()}catch{}K=null}}function oo(e){K||!Q||
!ia.oye()||(K=N.createGain(),K.gain.value=.14,K.connect(Q),[3,2,1].forEach(l=>{let c=N.currentTime+e-l;if(c<N.currentTime)return;let S=N.createOscillator(),W=N.createGain();S.frequency.value=l>1?880:1320,W.gain.setValueAtTime(
0,c),W.gain.linearRampToValueAtTime(1,c+.01),W.gain.exponentialRampToValueAtTime(.001,c+.16),S.connect(W),W.connect(K),S.start(c),S.stop(c+.18)}))}D.querySelectorAll("[data-abre-ya]").forEach(e=>{e.onclick=()=>_a(!1)}),D.
querySelectorAll("[data-abre-no]").forEach(e=>{e.onclick=()=>{_a(!0),k("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let rt=()=>{le?_a(!f):d("mic").click()};D.querySelectorAll("[data-llave]").forEach(e=>{
e.onclick=rt}),d("alfin").onclick=()=>{j=!j,Oe.alDia(),Ja()},d("voz-on").onclick=()=>Pe.quitar(),d("son-on").onclick=()=>{Pe.son.largo()&&!Pe.son.fondo()?Pe.son.pararTodo():Pe.son.pararFondo()},d("e-probar").onclick=()=>$e(),
d("mic").onclick=async()=>{if(!le){await we()&&(L=!1,Qe(),ua("Habla para probar: el fuego se mueve con tu voz.","bien"),ia.abierto());return}if(h==="lista"){Me(),ia.cerrado(),L=!0,ua("Micrófono cerrado: si sales así, no \
te oyen."),Qe();return}rt()},d("aire").onclick=U,d("grabarme").onclick=$e,d("entrada").addEventListener("submit",e=>{e.preventDefault(),u()}),d("ver").onclick=e=>{let l=d("clave"),c=l.type==="password";l.type=c?"text":"p\
assword",e.currentTarget.setAttribute("aria-pressed",String(c)),e.currentTarget.setAttribute("aria-label",c?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>d(e).addEventListener("input",()=>{ze=!1,
d("entrada-bien").hidden=!0,$a(e==="usuario"&&/@/.test(d("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),ka("")})),d("titulo").addEventListener("input",()=>{w.titulo=d("titulo").value,
C(),ka(""),Oa()}),d("habla").addEventListener("input",()=>{w.habla=d("habla").value,C()}),d("cambiar").onclick=()=>{J(),ga();let e=d("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven l\
os oyentes"},1800)},d("cual").onchange=e=>{la=e.target.value,M=0,fa=te.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),le&&we()},D.querySelectorAll("[data-m\
odo]").forEach(e=>{e.onclick=()=>{w.modo=e.dataset.modo,C(),Re(),Qe(),le&&we()}}),d("vol").oninput=e=>{w.vol=Number(e.target.value),C(),N&&Ie(ve,w.vol/100)},d("kbps").onchange=e=>{w.kbps=Number(e.target.value),C()},d("co\
pia").onchange=e=>{w.copia=e.target.checked,C()},d("anuncia").onchange=e=>{w.anuncia=e.target.checked,C()},D.querySelectorAll("[data-ver]").forEach(e=>{e.onclick=()=>Qa(e.dataset.ver)}),D.querySelectorAll(".cb-lados butt\
on").forEach(e=>{e.onclick=()=>Qa(e.dataset.lado)}),D.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=()=>{e.dataset.ir==="mic"?(Qa("mic"),le||d("mic").click()):ka("",e.dataset.ir)}}),D.addEventListener("click",e=>{let l=e.
target.closest("[data-hoja]");if(l){let[c,S]=Mo(n)[l.dataset.hoja];Ga(c,S)}else e.target.id==="cb-hoja"&&h!=="conectando"&&ja()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!d("hoja").hidden&&h!=="conec\
tando"){ja();return}let l=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",c=!e.ctrlKey&&!e.metaKey&&!e.altKey&&!l&&d("hoja").hidden;if((e.key==="m"||e.key==="M")&&
c&&!e.repeat&&le&&h!=="lista"){rt();return}if((e.key==="e"||e.key==="E")&&c&&le){Pe.tecla(!0);return}if(e.shiftKey&&c&&!e.repeat&&!Oe.abierta()&&/^Digit[1-9]$/.test(e.code)){e.preventDefault(),Pe.son.favorito(Number(e.code.
slice(5))-1);return}!e.ctrlKey&&!e.metaKey&&!e.altKey&&d("hoja").hidden&&(Oe.abierta()||!l)&&Oe.tecla(e)||Oe.abierta()||(e.key==="o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(input|select|textarea)$/i.test(document.
activeElement.tagName)&&d("hoja").hidden&&ia.alternar()}),document.addEventListener("keyup",e=>{(e.key==="e"||e.key==="E")&&Pe.tecla(!1)}),window.addEventListener("blur",()=>Pe.tecla(!1)),t(),d("titulo").value=w.titulo||
"",d("habla").value=w.habla||"",d("vol").value=w.vol,d("kbps").value=String(w.kbps),d("copia").checked=w.copia!==!1,d("anuncia").checked=w.anuncia!==!1,w.usuario&&(d("usuario").value=w.usuario,d("usuario").autocomplete="\
username",d("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==n.officialHost&&/sslip\.io$/.test(location.hostname)&&ua("Estás en la dirección antigua. Mejor abre la cabina \
en "+n.officialHost+".","ojo"),Qe(),Ua(),window.__afCabina={fase:()=>h,mudo:()=>f,confirmada:()=>O,nivel:()=>oe,sale:()=>Ta,mesa:()=>Oe._(),efectos:()=>Pe._(),parar:()=>Pe.son.pararTodo(.1),audifonos:()=>ia._(),ausencia:()=>Ra.
_(),opciones:()=>Object.assign({},w)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="32";var n={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(n.gamesUrl="http://localhost:5073/juegos?incrustado=radio",n.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",n.officialHost="localhost",n.webOrigin=(function(){var a="";try{var t=location.ancestorOrigins;t&&t.length&&(a=t[0])}catch{}if(!a)try{a=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(a)?a:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(a){a.preventDefault(),window.__afInstallPrompt=
a;var t=document.getElementById("af-cta-install");t&&t.classList.add("ready")});var i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,b=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),$=/[?&]afforce=1/.test(location.search),v=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);v&&document.documentElement.classList.add("af-account");var ce="Vo\
lvemos en un momento";v||(function(){var a=window.vueComponent;function t(m){return typeof m!="function"?m:function(y,k){try{k.locale="es_ES",k.localeShort="es",k.localeWithDashes="es-US";var z=k.componentProps&&k.componentProps.
player;z&&!z.offlineText&&(z.offlineText=ce)}catch{}return m.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return a},set:function(m){a=t(m)}}),a&&(window.vueComponent=
a)}catch{}})();var ue=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),B=ue&&/[?&]original=1/.test(location.search),D=ue&&!B,d=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),w=!v&&/^(embed|history|embed-requests)$/.test(d),C=!v&&/^(podcasts?|ondemand)(\/|$)/.test(d);if(w?document.documentElement.classList.add("af-widget"):C?document.documentElement.classList.add("af-segunda"):!v&&!ue&&
document.documentElement.classList.add("af-radio"),d==="schedule"){location.replace("/public/"+n.shortcode+"#programacion");return}if(D){document.documentElement.classList.add("af-cabina");var h=function(){var a=document.
getElementById("webdj");return a&&(a.id="webdj-original",a.hidden=!0),!!a};if(!h()){var ie=new MutationObserver(function(){h()&&ie.disconnect()});ie.observe(document.documentElement,{childList:!0,subtree:!0})}}var L=(function(){
try{return window.self!==window.top}catch{return!0}})();L&&document.documentElement.classList.add("af-embedded");var j=!L&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);j&&document.documentElement.classList.add("af-standalone");var Z=!1;if(L){window.addEventListener("message",function(a){if(!(a.source!==window.parent||a.origin!==n.webOrigin)){var t=a.data;t&&t.af==="web"&&t.tipo==="\
hola"&&(Z=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},n.webOrigin)}catch{}}function H(a){if(!Z)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:a},n.webOrigin),!0}catch{return!1}}
function K(a){try{window.open(a,"_blank","noopener")}catch{}}(function(){var a=document.querySelector('meta[name="theme-color"]');a||(a=document.createElement("meta"),a.name="theme-color",document.head.appendChild(a)),a.
content=n.themeColor,v||(document.title=ue?"Cabina · Avivando el Fuego Radio":n.title),document.documentElement.lang="es"})();var Q=(function(){var a,t,m,y,k=0,z=!1,Y=0,oe=0,E,_,x,se,G,re=[],ke=0,Ee=.75,he=.75,Be=12,Ve=new Float32Array(
Be*3),He=1e3/30,ba=!1,Ta="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ea=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Be+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Be+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function ya(qe,o){var s=t.createShader(qe);return t.shaderSource(s,o),t.compileShader(s),t.getShaderParameter(s,t.COMPILE_STATUS)?s:(console.warn("[af13]",t.getShaderInfoLog(s)),null)}function Pa(){var qe=ya(t.VERTEX_SHADER,
Ta),o=ya(t.FRAGMENT_SHADER,Ea);if(!qe||!o||(m=t.createProgram(),t.attachShader(m,qe),t.attachShader(m,o),t.linkProgram(m),!t.getProgramParameter(m,t.LINK_STATUS)))return!1;t.useProgram(m);var s=t.createBuffer();t.bindBuffer(
t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),t.STATIC_DRAW);var u=t.getAttribLocation(m,"p");return t.enableVertexAttribArray(u),t.vertexAttribPointer(u,2,t.FLOAT,!1,0,0),E=t.getUniformLocation(
m,"uTime"),_=t.getUniformLocation(m,"uTrail"),x=t.getUniformLocation(m,"uAspect"),se=t.getUniformLocation(m,"uBoost"),y=t.createTexture(),t.bindTexture(t.TEXTURE_2D,y),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,
At()),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,
t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(t.getUniformLocation(m,"uMask"),0),t.enable(t.BLEND),t.blendFunc(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA),!0}function xa(qe){if(G=qe,a=document.createElement("canvas"),a.id="af-firete\
xt-canvas",t=a.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!t||!Pa())return t=null,!1;qe.appendChild(a),Je(),window.addEventListener("resize",Je,{passive:!0}),a.addEventListener("webglcontextlost",function(s){
s.preventDefault(),ba=!0,$e(),G.classList.remove("af-arde")}),a.addEventListener("webglcontextrestored",function(){ba=!1,Pa()&&(Je(),i?Sa():document.hidden||qa())});function o(s,u){var A=G.getBoundingClientRect(),U=(s-A.
left)/A.width,R=1-(u-A.top)/A.height;U<-.1||U>1.1||R<-.1||R>1.1||(re.unshift({x:U,y:R,s:1}),re.length>Be&&(re.length=Be),ke=performance.now())}return window.addEventListener("pointermove",function(s){o(s.clientX,s.clientY)},
{passive:!0}),window.addEventListener("touchmove",function(s){var u=s.touches[0];u&&o(u.clientX,u.clientY)},{passive:!0}),!0}function Je(){if(a){var qe=Math.min(window.devicePixelRatio||1,b?3:2),o=a.clientWidth||700,s=a.
clientHeight||350;a.width=Math.round(o*qe),a.height=Math.round(s*qe),t.viewport(0,0,a.width,a.height),x&&(t.useProgram(m),t.uniform1f(x,o/s))}}function na(qe){if(z&&($?k=setTimeout(function(){na(performance.now())},50):k=
requestAnimationFrame(na),!(!$&&qe-oe<He))){oe=qe,Y||(Y=qe);var o=(qe-Y)/1e3;Ee+=(he-Ee)*.06,qe-ke>2200&&(re.unshift({x:.5+.38*Math.sin(o*.5),y:.62+.18*Math.sin(o*.33+1.7),s:.6}),re.length>Be&&(re.length=Be));for(var s=0;s<
Be;s++){var u=re[s];u?(u.s*=.945,Ve[s*3]=u.x,Ve[s*3+1]=u.y,Ve[s*3+2]=u.s):Ve[s*3+2]=0}t.uniform1f(E,o),t.uniform1f(se,Ee),t.uniform3fv(_,Ve),t.drawArrays(t.TRIANGLE_STRIP,0,4),G.classList.add("af-arde")}}function qa(){z||
!t||ba||(z=!0,oe=0,$?k=setTimeout(function(){na(performance.now())},30):k=requestAnimationFrame(na))}function $e(){$||(z=!1,k&&(cancelAnimationFrame(k),clearTimeout(k)),k=0)}function Sa(){!t||ba||(t.uniform1f(E,6),t.uniform1f(
se,.9),Ve[0]=.5,Ve[1]=.6,Ve[2]=.9,t.uniform3fv(_,Ve),t.drawArrays(t.TRIANGLE_STRIP,0,4),G.classList.add("af-arde"))}return{mount:function(qe){qe.setAttribute("role","img"),qe.setAttribute("aria-label","Avivando el Fuego"),
qe.innerHTML=st("grande");var o=!1;try{o=xa(qe)}catch{}o&&(i?Sa():qa())},play:function(){i||qa()},pause:$e,setIntensity:function(qe){he=.55+Math.max(0,Math.min(1,qe))*.75}}})(),V=(function(){var a=28,t=[],m,y=0,k=!1,z=0;
function Y(E){m=document.createElement("div"),m.id="af-viz";for(var _=0;_<a;_++){var x=document.createElement("span");x.className="af-viz-bar",m.appendChild(x),t.push(x)}E.appendChild(m)}function oe(){if(k){var E=0;z+=.06;
for(var _=0;_<a;_++){var x=.45+.4*Math.sin(z+_*.5)*Math.sin(z*.7+_);x=.15+Math.abs(x)*.85,t[_].style.transform="scaleY("+x.toFixed(3)+")",E+=x}Q.setIntensity(E/a||0),$?y=setTimeout(oe,90):y=requestAnimationFrame(oe)}}return{
mount:function(E){Y(E)},play:function(){k||(k=!0,oe())},pause:function(){$||(k=!1,y&&(cancelAnimationFrame(y),clearTimeout(y)),y=0)}}})();function f(a){var t=document.createElement("div");return t.innerHTML=a.trim(),t.firstChild}
var P='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 \
3 0-3-1-5 0-8z"/></svg>',me='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="\
12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',je='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" a\
ria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',ge='<svg viewBox="0 0 24 24" fill="none" stroke\
="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',O='<header id="af-hero"><span id="af-live" role="status">\
<i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+n.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af\
-cta-games" type="button">'+je+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+n.ministryUrl+'" target="_blank" rel="noopener">'+P+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+me+'<s\
pan>Compartir</span></button><button id="af-cta-install" type="button">'+Ne+"<span>Instalar app</span></button></div></header>",I='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+n.station+
'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Ge='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&\
times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><bu\
tton class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <st\
rong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta p\
ágina en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><\
div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.\
</li></ol></div></div></div>',ze='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted"\
>Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button cl\
ass="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div\
>',De='<div id="af-toast" role="status" aria-live="polite"></div>',da='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" ty\
pe="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+n.ministryUrl+'" target="_blank" rel="noopener">'+P+'<\
span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',ae=(function(){var a=[1e3,2e3,4e3,8e3,15e3,3e4],t=12e3,m=15e3,
y=2e4,k="/listen/"+n.shortcode+"/",z="/hls/"+n.shortcode+"/",Y={normal:[["mp3",k+"radio.mp3"],["hls",z+"aac_hifi.m3u8"],["aac",k+"ligero.aac"]],ligero:[["aac",k+"ligero.aac"],["hls",z+"aac_lofi.m3u8"],["mp3",k+"radio.mp3"]]},
oe=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,E={},_=0;(function(){try{var F=JSON.parse(localStorage.getItem("af:senal")||"null");F&&F.ua===navigator.userAgent&&F.no.forEach(
function(J){E[J]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(E.mp3=2)})();var x=null,se=!1,G="idle",re=0,ke=0,Ee=0,he=0,Be=0,Ve=0,He=0,ba=-1,Ta=0,Ea=Pa(),ya=[];function Pa(){try{var F=localStorage.getItem("af:c\
alidad");if(F==="normal"||F==="ligero")return F}catch{}var J=navigator.connection;return J&&(J.saveData||/(^|-)(2g|3g)$/.test(String(J.effectiveType||"")))?"ligero":"normal"}function xa(){for(var F=[],J=[/^https:/.test(location.
protocol)&&location.hostname!=="localhost"?location.origin:null].concat(n.servers),be=0;be<J.length;be++)J[be]&&F.indexOf(J[be])<0&&F.push(J[be]);return F}function Je(){for(var F=Y[Ea],J=0;J<F.length;J++)if(!E[F[J][0]])return F[J];
return E={},F[0]}function na(F){if(se){E[Je()[0]]=F;for(var J=0,be=Y[Ea];J<be.length;J++)if(!E[be[J][0]]){s();return}Se()}}function qa(){var F=xa(),J=Je(),be=F[ke%F.length]+J[1];return J[0]==="hls"?be:be+"?af="+Date.now()}
function $e(F){G!==F&&(G=F,Sa())}function Sa(){for(var F=0;F<ya.length;F++)try{ya[F](G)}catch{}}function qe(){return a[Math.min(Math.max(re,1)-1,a.length-1)]}function o(){return x||(x=new Audio,x.preload="none",x.setAttribute(
"playsinline",""),x.addEventListener("playing",u),x.addEventListener("timeupdate",U),x.addEventListener("waiting",ne),x.addEventListener("stalled",ne),x.addEventListener("progress",function(){!_&&x.readyState===0&&(_=setTimeout(
function(){x.readyState===0&&na(2)},oe))}),x.addEventListener("error",function(){x.getAttribute("src")&&(se&&Je()[0]==="hls"?na(1):Se())}),x.addEventListener("ended",function(){Se()}),x.addEventListener("pause",ma),Na(),
x)}function s(){if(clearTimeout(Ee),clearTimeout(he),clearTimeout(_),Ee=_=0,!!se){if(o(),navigator.onLine===!1){$e("offline");return}$e(re?"reconnecting":"connecting"),Ta=Date.now()+1500;try{x.pause()}catch{}x.src=qa(),He=
Date.now(),ba=-1;var F=null;try{F=x.play()}catch{}F&&F.catch&&F.catch(function(J){if(se){var be=J&&J.name;if(be!=="AbortError"){if(be==="NotAllowedError"){$e("tap");return}Se()}}}),he=setTimeout(Se,m),fe()}}function u(){
clearTimeout(he),He=Date.now(),$e("playing"),A(),clearTimeout(Be),re&&(Be=setTimeout(function(){re=0,Sa()},y))}function A(){var F=[];for(var J in E)E[J]===2&&F.push(J);try{F.length&&localStorage.setItem("af:senal",JSON.stringify(
{ua:navigator.userAgent,no:F}))}catch{}}function U(){var F=x.currentTime;F!==ba&&(ba=F,He=Date.now(),se&&(G==="buffering"||G==="reconnecting"||G==="connecting")&&!x.paused&&$e("playing"))}var R=0;function ne(){R||!se||G!==
"playing"||x.readyState>2||(R=setTimeout(function(){R=0,se&&G==="playing"&&x.readyState<3&&$e("buffering")},450))}function fe(){clearInterval(Ve),Ve=setInterval(function(){if(!se){clearInterval(Ve),Ve=0;return}(G==="play\
ing"||G==="buffering")&&Date.now()-He>t&&Se()},2e3)}function Se(){if(se&&!(G==="reconnecting"&&Ee)){clearTimeout(he),clearTimeout(Be),clearTimeout(_);for(var F in E)E[F]===1&&delete E[F];if(re++,ke++,navigator.onLine===!1){
$e("offline");return}$e("reconnecting"),Ee=setTimeout(s,qe())}}function ma(){!se||Date.now()<Ta||G==="reconnecting"&&Ee||(clearTimeout(he),re++,$e("reconnecting"),Ee=setTimeout(s,re<=1?1500:qe()))}function wa(){se=!0,re=
0,ke=0,o(),s(),g.manejar(),g.actualizar()}function pa(){if(se=!1,clearTimeout(Ee),clearTimeout(he),clearTimeout(Be),clearTimeout(_),clearInterval(Ve),Ee=he=Be=Ve=0,x){Ta=Date.now()+1500;try{x.pause()}catch{}x.removeAttribute(
"src");try{x.load()}catch{}}$e(x?"paused":"idle")}function Ca(){se&&G!=="tap"?pa():wa()}function Aa(F){if(!(F!=="normal"&&F!=="ligero")){try{localStorage.setItem("af:calidad",F)}catch{}F!==Ea&&(Ea=F,ke=0,se&&(re=0,s()),Sa())}}
function Na(){if(x){var F=document.querySelector('.radio-control-volume-slider input[type="range"]');if(F){var J=Number(F.value)/(Number(F.max)||100);isFinite(J)&&(x.volume=Math.max(0,Math.min(1,J)))}var be=document.querySelector(
".radio-control-volume button");if(be){var ga=String(be.getAttribute("aria-label")||be.getAttribute("title")||"").toLowerCase();x.muted=!!ga&&!/^(silenciar|mute)/.test(ga)}}}function Ba(F){var J=F.closest&&F.closest(".dr\
opdown");if(J){var be=J.querySelector(".dropdown-toggle"),ga=J.querySelector(".dropdown-menu");be&&(be.classList.remove("show"),be.setAttribute("aria-expanded","false")),ga&&ga.classList.remove("show")}}var Ha={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Fa(){var F=document.documentElement,J=se&&
G!=="tap";F.classList.toggle("af-sonando",J),F.classList.toggle("af-ocupado",J&&G!=="playing");var be=document.querySelector(".radio-control-play-button");if(be){var ga=J?"Pausar la radio":"Escuchar la radio",Oa=J?G==="p\
laying"?"Detener":G==="offline"?"Sin internet":G==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";be.getAttribute("data-af")!==Oa&&be.setAttribute("data-af",Oa),be.getAttribute("aria-label")!==ga&&(be.setAttribute(
"aria-label",ga),be.setAttribute("title",ga))}var Ma=document.getElementById("af-estado"),Ka=document.querySelector(".radio-controls");if(!Ma&&Ka&&(Ma=f('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Ka.
insertAdjacentElement("afterend",Ma)),Ma){var Xa=se?G==="reconnecting"?re>2?"Se cortó la señal · reconectando sola (intento "+re+")…":"Se cortó la señal · volviendo a conectar…":Ha[G]||"":"";Ma.textContent!==Xa&&
(Ma.textContent=Xa),Ma.hidden=!Xa}var za=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(za&&za.firstChild&&za.firstChild.nodeType===3){var Ya=Ea==="ligero"?"Ahorra datos":"Calidad normal";za.firstChild.
nodeValue!==Ya&&(za.firstChild.nodeValue=Ya)}}function Ia(){document.addEventListener("click",function(J){var be=J.target;if(!(!be||!be.closest)){if(be.closest(".radio-control-play-button")){J.preventDefault(),J.stopImmediatePropagation(),
Ca();return}var ga=be.closest(".radio-control-select-stream .dropdown-item");if(ga){J.preventDefault(),J.stopImmediatePropagation(),Aa(/ahorra|ligero|64\s?kbps|\.aac/i.test(ga.textContent||"")?"ligero":"normal"),Ba(ga),Fa();
return}be.closest(".radio-control-volume button")&&setTimeout(Na,0)}},!0),document.addEventListener("input",function(J){J.target&&J.target.closest&&J.target.closest(".radio-control-volume-slider")&&Na()},!0),window.addEventListener(
"online",function(){se&&G!=="playing"&&(re=Math.max(re,1),s())}),window.addEventListener("offline",function(){se&&G!=="playing"&&(clearTimeout(Ee),Ee=0,$e("offline"))});function F(){document.hidden||!se||(G==="reconnecti\
ng"||G==="offline"||x&&x.paused&&G!=="tap"||(G==="playing"||G==="buffering")&&Date.now()-He>t)&&(re=Math.max(re,1),s())}document.addEventListener("visibilitychange",F),window.addEventListener("pageshow",F),window.addEventListener(
"focus",F),ya.push(function(){Fa(),g.actualizar()})}return{instalar:Ia,play:wa,pause:pa,toggle:Ca,pintar:Fa,ponerCalidad:Aa,estado:function(){return G},sonando:function(){return se&&G!=="tap"},calidad:function(){return Ea},
_audio:function(){return x},_intento:function(){return re},_forma:function(){return Je()[0]}}})();function N(a){return String(a||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var g=(function(){var a="mediaSession"in navigator?navigator.mediaSession:null,t="",m=null,y=0;function k(){if(!a)return;function E(_,x){
try{a.setActionHandler(_,x)}catch{}}E("play",function(){ae.play()}),E("pause",function(){ae.pause()}),E("stop",function(){ae.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(_){
E(_,null)})}function z(){var E=ra();return m&&(!E.title||m.at>Date.now()-3e4)&&(E={title:m.title||E.title,artist:m.artist||E.artist,art:m.art||E.art}),E}function Y(){if(a){var E=z(),_=N(E.title)||n.station,x=N(E.artist)||
(E.title?n.station:n.tagline),se=E.art||n.logo,G=_+"|"+x+"|"+se,re=a.metadata,ke=!!re&&re.title===_&&re.artist===x&&!!re.artwork&&re.artwork.length===6;if((G!==t||!ke)&&typeof window.MediaMetadata=="function")try{a.metadata=
new window.MediaMetadata({title:_,artist:x,album:n.station,artwork:[96,128,192,256,384,512].map(function(Ee){return{src:se,sizes:Ee+"x"+Ee}})}),t=G}catch{}try{a.playbackState=ae.sonando()?"playing":ae.estado()==="idle"?"\
none":"paused"}catch{}clearTimeout(y),ae.sonando()&&(y=setTimeout(oe,2e4))}}function oe(){!window.fetch||!ae.sonando()||fetch("/api/nowplaying/"+n.shortcode,{cache:"no-store"}).then(function(E){return E.json()}).then(function(E){
var _=E&&E.now_playing&&E.now_playing.song;_&&(m={title:_.title||_.text||"",artist:_.artist||"",art:_.art||"",at:Date.now()})}).catch(function(){}).then(Y)}return{manejar:k,actualizar:Y,consultar:oe}})();!v&&!ue&&ae.instalar(),
window.__afRadio=ae;function X(){var a=navigator.userAgent;return/iPhone|iPad|iPod/i.test(a)?"ios":/Android/i.test(a)?"android":"desktop"}var ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2\
" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',ve=(function(){var a=0;function t(E){var _=String(E.
title||E.name||"").trim();return E.type==="streamer"?/@/.test(_)||!_?"Programa en vivo":_:/pr[eé]dica/i.test(_)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(_)?"Adoración y ministración":/alabanza|coros/i.test(_)?
"Alabanza y coros":_}function m(E){return new Date(E).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function y(E){var _=new Date(E),x=new Date,se=new Date(Date.now()+
864e5);return _.toDateString()===x.toDateString()?"Hoy":_.toDateString()===se.toDateString()?"Mañana":_.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(G){return G.toUpperCase()})}function k(E){var _=[];
return E.slice().sort(function(x,se){return x.start_timestamp-se.start_timestamp}).forEach(function(x){var se=x.start_timestamp*1e3,G=Math.ceil(x.end_timestamp/300)*3e5,re=t(x),ke=_[_.length-1];if(ke&&ke.n===re&&se<=ke.f+
6e4){ke.f=Math.max(ke.f,G);return}_.push({n:re,a:se,f:G,vivo:x.type==="streamer"})}),_}function z(E){var _=document.getElementById("af-prog-lista"),x=Date.now(),se="";_&&(_.textContent="",k(E).filter(function(G){return G.
f>x}).forEach(function(G){var re=G.a<=x+6e4,ke=re?"Ahora":y(G.a);if(ke!==se){var Ee=document.createElement("li");Ee.className="af-dia",Ee.textContent=ke,_.appendChild(Ee),se=ke}var he=document.createElement("li"),Be=document.
createElement("b"),Ve=document.createElement("span");if(he.className="af-bloque"+(re?" on":"")+(G.vivo?" vivo":""),Be.textContent=G.n,Ve.textContent=(re?"Hasta las ":m(G.a)+" a ")+m(G.f),he.appendChild(Be),he.appendChild(
Ve),re){var He=document.createElement("i");He.style.width=Math.min(100,Math.max(3,(x-G.a)/(G.f-G.a)*100))+"%",he.appendChild(He)}_.appendChild(he)}),_.children.length||Y("Música cristiana las 24 horas."))}function Y(E){
var _=document.getElementById("af-prog-lista");if(_){_.textContent="";var x=document.createElement("li");x.className="af-dia",x.textContent=E,_.appendChild(x)}}function oe(){pe("af-prog"),!(Date.now()-a<6e4)&&(a||Y("Busc\
ando la programación…"),fetch("/api/station/"+n.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(E){return E.ok?E.json():Promise.reject()}).then(function(E){a=Date.now(),z(E)}).catch(function(){a=0,Y("N\
o se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:oe}})(),_e='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="\
Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';function Te(){if(!(v||B||document.getElementById("af-hero"))){var a=document.querySelector(
"main")||document.querySelector(".public-page")||document.body;if(w){Ce(),setInterval(function(){ae.pintar(),g.actualizar()},1500);return}if(D){Yt({CFG:n,letras:st("chico"),donde:a,limpiarTitulo:N,movil:b});return}a.insertAdjacentElement(
"afterbegin",f(O)),document.body.appendChild(f(_e)),C&&document.getElementById("af-hero").appendChild(f('<a id="af-volver" href="/public/'+n.shortcode+'">Volver a la radio</a>')),document.body.appendChild(f(I)),document.
body.appendChild(f(Ge)),document.body.appendChild(f(ze)),document.body.appendChild(f(De)),L||document.body.appendChild(f(da)),Q.mount(document.getElementById("af-firetext")),V.mount(document.getElementById("af-viz-mount")),
i||V.play();var t=X(),m=document.querySelector('.af-tab[data-tab="'+t+'"]'),y=document.querySelector('.af-pane[data-pane="'+t+'"]');if(m&&m.classList.add("active"),y&&y.classList.add("active"),sa(),Ce(),T(),!L&&location.
hash==="#juegos"&&location.hostname===n.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}We.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,
"",location.pathname+location.search)}catch{}ve.abrir()}if(!L&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}j||pe("af-inst")}}}function ra(){function a(y){
var k=document.querySelector(y);return k?(k.innerText||"").trim():""}var t=document.querySelector("img.album_art"),m=a(".now-playing-title");return m===ce&&(m=""),{title:m,artist:a(".now-playing-artist"),art:t?t.src:""}}
function aa(){var a=ra();document.getElementById("af-np-art").src=a.art||"",document.getElementById("af-np-title").textContent=a.title||"—",document.getElementById("af-np-artist").textContent=a.artist||""}function Ce(){
g.manejar(),g.actualizar(),ae.pintar()}function pe(a){var t=document.getElementById(a);t&&(a==="af-np"&&(aa(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(aa,1500)),t.classList.add("show"),document.
body.style.overflow="hidden")}function Ae(a){var t=document.getElementById(a);t&&(t.classList.remove("show"),document.body.style.overflow="",a==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}
function le(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),pe("af-inst")}function sa(){document.addEventListener("click",
function(a){var t=a.target.closest&&a.target.closest("a.album-art");if(t){a.preventDefault(),pe("af-np");return}if(a.target.closest&&a.target.closest("#af-cta-install")){if(a.preventDefault(),L){K(n.radioUrl+"#instalar");
return}le();return}if(a.target.closest&&a.target.closest("#af-cta-share")){a.preventDefault(),ca();return}if(a.target.closest&&a.target.closest("#af-cta-games")){if(a.preventDefault(),H(n.webGames))return;if(L){K(n.radioUrl+
"#juegos");return}We.open();return}if(a.target.closest&&a.target.closest("#af-cta-ministry")&&H(n.webMinistry)){a.preventDefault();return}if(a.target.closest&&a.target.closest("#af-games-x")){a.preventDefault(),We.close(
!0);return}if(a.target.closest&&a.target.closest("#af-games-play")){a.preventDefault();var m=document.querySelector(".radio-control-play-button");m&&m.click(),setTimeout(We.sync,250);return}if(a.target.closest&&a.target.
closest("#af-prog-chip")){a.preventDefault(),ve.abrir();return}if(a.target.closest&&a.target.closest("#af-timer-chip")){a.preventDefault();var y=document.getElementById("af-timer-cancel");y&&(y.hidden=!ee.end),pe("af-tim\
er");return}var k=a.target.closest&&a.target.closest(".af-opt");if(k){r(parseInt(k.getAttribute("data-min"),10));return}if(a.target.closest&&a.target.closest("#af-timer-cancel")){p(!1);return}var z=a.target.getAttribute&&
a.target.getAttribute("data-close");if(z){Ae(z);return}if(a.target.classList&&a.target.classList.contains("af-overlay")){Ae(a.target.id);return}var Y=a.target.getAttribute&&a.target.getAttribute("data-tab");if(Y){document.
querySelectorAll(".af-tab").forEach(function(E){E.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(E){E.classList.remove("active")}),a.target.classList.add("active");var oe=document.querySelector(
'.af-pane[data-pane="'+Y+'"]');oe&&oe.classList.add("active")}}),document.addEventListener("keydown",function(a){a.key==="Escape"&&(Ae("af-np"),Ae("af-inst"),Ae("af-timer"))})}var We=(function(){var a=null,t=!1,m=0;function y(){
if(a){var Y=Le(),oe=document.getElementById("af-games-play");oe&&(oe.classList.toggle("on",Y),oe.setAttribute("aria-label",Y?"Pausar la radio":"Seguir la radio"));var E=ra(),_=document.getElementById("af-games-np");_&&(_.
querySelector("span").textContent=Y?"La radio sigue sonando":"La radio está en pausa",_.querySelector("b").textContent=E.title?E.title+(E.artist?" · "+E.artist:""):"")}}function k(){if(location.hostname!==n.officialHost){
location.href=n.radioUrl+"#juegos";return}if(a=a||document.getElementById("af-games"),!(!a||t)){var Y=document.getElementById("af-games-frame");if(!Y.firstChild){var oe=document.createElement("iframe");oe.src=n.gamesUrl,
oe.title="Juegos del ministerio",oe.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),oe.setAttribute("allowfullscreen",""),Y.appendChild(oe)}a.hidden=!1,t=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}y(),clearInterval(m),m=setInterval(y,2e3)}}function z(Y){if(!(!a||!t)&&(a.hidden=!0,t=!1,document.documentElement.classList.remove("af-games-ope\
n"),clearInterval(m),m=0,Y))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){t&&z(!1)}),{open:k,close:z,sync:y}})(),ta=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ha(){for(var a=document.querySelectorAll(".radio-control-select-stream"),t=0;t<a.length;t++)for(var m=document.createTreeWalker(
a[t],NodeFilter.SHOW_TEXT,null),y;y=m.nextNode();){var k=(y.nodeValue||"").trim();if(k){for(var z=0;z<ta.length;z++)if(ta[z][0].test(k)){k!==ta[z][1]&&(y.nodeValue=ta[z][1]);break}}}}var la=0;function Xe(a){var t=document.
getElementById("af-toast");t&&(t.textContent=a,t.classList.add("show"),clearTimeout(la),la=setTimeout(function(){t.classList.remove("show")},3400))}function Ye(){var a=n.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(n.shareUrl).then(function(){Xe("Enlace copiado: "+a)},function(){Xe("Comparte: "+a)}):Xe("Comparte: "+a)}function ca(){var a={title:n.station,text:"Escucha "+n.
station+" en vivo, las 24 horas.",url:n.shareUrl};if(navigator.share){navigator.share(a).catch(function(t){(!t||t.name!=="AbortError")&&Ye()});return}Ye()}function fa(){var a=document.querySelector(".public-page .card .c\
ard-body.buttons");if(a){document.getElementById("af-next")||(a.insertAdjacentElement("afterbegin",f('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),Ze="",M()),document.getElementById("af-timer-chip")||
(a.appendChild(f('<button id="af-timer-chip" type="button">'+ge+"<span>Temporizador</span></button>")),oa()),document.getElementById("af-prog-chip")||a.appendChild(f('<button id="af-prog-chip" type="button">'+ye+"<span>P\
rogramación</span></button>"));var t=a.querySelector('a:not([href$=".pls"]) span');t&&t.textContent!=="Historial"&&(t.textContent="Historial")}}var Ze="";function M(){document.hidden||!window.fetch||fetch("/api/nowplayi\
ng/"+n.shortcode,{cache:"no-store"}).then(function(a){return a.json()}).then(function(a){te.poner(a);var t=a&&!(a.live&&a.live.is_live)&&a.playing_next&&a.playing_next.song,m=document.getElementById("af-next");if(m){var y=t?
t.title?t.title+(t.artist?" · "+t.artist:""):t.text||"":"";y&&y!==Ze&&(m.querySelector("b").textContent=y,Ze=y),m.hidden=!y}}).catch(function(){})}var te=(function(){var a="";function t(m){var y=m&&m.live&&m.live.is_live,
k=y&&m.now_playing&&m.now_playing.song||{},z=y&&!/@/.test(m.live.streamer_name||"")?N(m.live.streamer_name):"",Y=y?N(k.title):"",oe=y?N(k.artist):"";(/^en vivo\b/i.test(Y)||Y===n.station)&&(Y="");var E=y?"v|"+z+"|"+Y+"|"+
oe:"";if(E!==a){a=E,document.documentElement.classList.toggle("af-envivo",!!y);var _=document.querySelector("#af-live b"),x=document.getElementById("af-envivo"),se=document.querySelector(".af-np-live b");if(_&&(_.textContent=
y?"EN VIVO AHORA":"AL AIRE · 24/7"),se&&(se.textContent=y?"EN VIVO AHORA":"AL AIRE"),x&&(x.textContent="",x.hidden=!y,y)){var G=document.createElement("b");G.textContent=Y||"Estamos en vivo",x.appendChild(G);var re=oe||
z;if(re){var ke=document.createElement("span");ke.textContent="con "+re,x.appendChild(ke)}}document.title=y?"● En vivo: "+(Y||z||oe||n.station):n.title}}return{poner:t}})();(function(){if(v||ue||!window.fetch)return;var a=Date.
now(),t=!1;function m(){return!ae.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function y(){t&&m()&&!document.hidden&&(t=!1,location.reload())}function k(z){
if(!document.hidden){if(t){y();return}Date.now()-a<z||(a=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(Y){return Y.ok?Y.text():""}).then(function(Y){var oe=/__afVersion\s*=\s*["']([^"']+)["']/.
exec(Y);oe&&oe[1]!==window.__afVersion&&(t=!0,y())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){k(20*6e4)}),window.addEventListener("pageshow",function(z){k(z.persisted?6e4:20*6e4)}),window.
__afMirarVersion=k})();var ee={end:0,iv:0};function Le(){return ae.sonando()}function Re(){for(var a=document.querySelectorAll("audio"),t=0;t<a.length;t++){var m=a[t];if(m.getAttribute("src")){var y=!m.paused;try{m.pause()}catch{}
m.removeAttribute("src");try{m.load()}catch{}y&&!ae.sonando()&&ae.play()}}}function Ie(){ae.sonando()&&ae.pause()}function we(a){return(a<10?"0":"")+a}function Me(a){return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%
60:"")}function oa(){var a=document.getElementById("af-timer-chip");if(a){var t=a.querySelector("span"),m=ee.end-Date.now();if(!ee.end||m<=0){t.textContent="Temporizador",a.classList.remove("on"),a.setAttribute("aria-lab\
el","Temporizador para apagar la radio");return}var y=Math.floor(m/6e4),k=Math.floor(m%6e4/1e3);t.textContent="Se apaga en "+y+":"+we(k),a.classList.add("on"),a.setAttribute("aria-label","La radio se apaga en "+(y+1)+" m\
inutos. Toca para cambiarlo")}}function xe(){if(ee.end&&Date.now()>=ee.end){p(!0),Ie(),Xe("La radio se apagó. ¡Que descanses!");return}oa()}function r(a){a&&(ee.end=Date.now()+a*6e4,clearInterval(ee.iv),ee.iv=setInterval(
xe,1e3),oa(),Ae("af-timer"),Xe("La radio se apagará en "+Me(a)+"."))}function p(a){ee.end=0,clearInterval(ee.iv),ee.iv=0,oa(),a||(Ae("af-timer"),Xe("Temporizador quitado."))}function T(){ha(),fa();var a=!1,t=new MutationObserver(
function(){a||(a=!0,setTimeout(function(){a=!1,ha(),fa(),Re(),ae.pintar(),g.actualizar()},60))});t.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(M,3e4),
window.addEventListener("pageshow",xe),window.addEventListener("focus",xe)}document.addEventListener("visibilitychange",function(){v||ue||(document.hidden?(Q.pause(),V.pause()):(Q.play(),i||V.play(),M(),xe()))}),document.
readyState==="loading"?document.addEventListener("DOMContentLoaded",Te):Te()})();})();