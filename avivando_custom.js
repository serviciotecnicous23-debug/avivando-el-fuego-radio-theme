/* AVIVANDO EL FUEGO · Radio · v28 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var la=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function ca(){let t=document.createElement("canvas");t.width=1408,t.height=704;let o=t.getContext("2d");o.fillStyle="#fff";for(let m of la)o.save(),o.translate(
m.x,m.y),o.scale(m.e,m.e),o.fill(new Path2D(m.d)),o.restore();return t}function ta(t){return'<svg class="af-letras" viewBox="'+(t==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+t+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+la.map(m=>'<path \
fill="url(#af-g-'+t+')" transform="translate('+m.x+" "+m.y+") scale("+m.e+')" d="'+m.d+'"/>').join("")+"</svg>"}var Pt=t=>(t=Math.max(0,Math.round(t||0)),Math.floor(t/60)+":"+String(t%60).padStart(2,"0")),ua=t=>{let o=Math.max(1,Math.round(t/60));return o<60?o+" min":Math.floor(o/60)+" h"+(o%60?" "+o%60+" min":"")},aa=t=>String(t||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),qa=t=>t.charAt(0).toUpperCase()+t.slice(1),Pa=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],da=t=>qa(Pa.reduce((o,[m,C])=>o.replace(m,C),t)),fa=t=>t+(t===1?" canción":" canciones"),na=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],Da=t=>{let o=na.find(([m])=>m.test(t));return o?o[1]:t},oa='<button type="button" class="cb-llave" data-llave hidden><i><\
/i><span><b></b><small></small></span></button>',pa=t=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${t.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${t.sigue}</button>
        </div>`,ma=t=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${t.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <p class="cb-luego" id="cb-m-luego"></p>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${t.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${t.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${t.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${t.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${t.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${t.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,ba=t=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${t.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${t.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,va=t=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${t.quitar}</button>
      <div class="cb-busca">${t.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${oa}</div>
  </div></div>`;function ha(t){let{$:o,I:m,CFG:C,O:d,recordar:D,motor:A,limpiarTitulo:x,movil:h}=t,i="/api/station/"+C.shortcode+"/",p=n=>n.f?n.u||(n.u=URL.createObjectURL(n.f)):i+"file/"+n.id+"/play",v=(n,l,c)=>{let T=document.
createElement(n);return l&&(T.className=l),c!=null&&(T.textContent=c),n==="button"&&(T.type="button"),T},f=(n,l)=>{n.textContent!==l&&(n.textContent=l)},O=null,P,b,$,ne,ue,le,me,L=null,X=!1,ot=!1,Xe=1,de=0,ve=0,Z=(d.fila||
[]).slice(),q=Z.length?0:-1,ke=(n,l)=>(n==null?l:n)/100,ze=(n,l,c)=>{let T=O.currentTime,N=n.gain,_=N.value;N.cancelScheduledValues(T),N.setValueAtTime(_,T),N.linearRampToValueAtTime(l,T+c)};function it(n){O=n.ctx,P=n.G(
ke(d.volMus,60)),b=n.G(1),$=n.G(ke(d.volSep,80)),P.connect(b),[b,$].forEach(c=>{c.connect(n.maestro),c.connect(n.casa)});let l=(c,T)=>{let N=new Audio,_=n.G(T);N.preload="auto",O.createMediaElementSource(N).connect(_),_.
connect(c);try{N.load()}catch{}return{a:N,g:_,m:null,src:"",t:0,espera:!1}};ne=l(P,0),ue=l(P,0),le=l($,1),me=l(n.casa,1),[ne,ue].forEach(c=>{c.a.addEventListener("timeupdate",()=>{c===L&&!c.a.loop&&!c.a.paused&&!X&&Ye()&&
c.a.duration>20&&c.a.duration-c.a.currentTime<1.4+.8&&be(q+1)}),c.a.addEventListener("ended",()=>{c===L&&H()}),c.a.addEventListener("error",()=>{c===L&&c.src&&c.m&&Ce(c)}),["playing","pause","waiting"].forEach(T=>c.a.addEventListener(
T,()=>{c===L&&(c.espera=T==="waiting",Ge())}))}),le.a.addEventListener("ended",()=>{de=0,he()}),le.a.addEventListener("error",()=>{!de||!le.src||(de=0,he(),w())}),me.a.addEventListener("ended",()=>rt())}let Ye=()=>d.sola!==
!1&&!!Z[q+1]&&!t.hablaLuego(),K=()=>!!(L&&L.m&&!L.a.paused&&!L.a.ended);function be(n){let l=Z[n];if(!l)return;A(),rt();let c=L===ne?ue:ne,T=L,N=K();clearTimeout(c.t),X=ot=!1,T&&(clearTimeout(T.t),ze(T.g,0,N?1.4:.04),T.t=
setTimeout(()=>{T.a.pause(),T.m=null,g()},N?1.4*1e3+80:60)),L=c,q=n,c.m=l,c.espera=!0;let _=p(l);c.src!==_||c.a.error?(c.src=_,c.a.src=_):c.a.currentTime>.2&&(c.a.currentTime=0),c.a.loop=Re(),ze(c.g,1,N?.5:.05);let V=c.a.
play();V&&V.catch(()=>{c===L&&Ge()}),y(),T||setTimeout(g,1500)}let Re=()=>!!d.repite&&!t.hablaLuego();function Je(){L&&(L.a.loop=Re()),Ge()}function g(){if(!O||!L)return;let n=L===ne?ue:ne,l=Z[q+1];if(!l||!n.a.paused)return;
let c=p(l);n.src!==c&&(n.src=c,n.a.src=c)}function Y(){if(K()&&!X){let n=L;clearTimeout(n.t),ze(n.g,0,.12),n.t=setTimeout(()=>n.a.pause(),140);return}if(L&&L.m&&L.m===Z[q]&&!L.a.ended&&!L.a.error){A(),clearTimeout(L.t),X=
!1,ze(L.g,1,.15);let n=L.a.play();n&&n.catch(()=>{}),Ge();return}be(Math.max(q,0))}function Me(){if(!K()||X)return;let n=L;X=!0,clearTimeout(n.t),ze(n.g,0,3),n.t=setTimeout(()=>{n.a.pause(),n.m=null,X=!1,Z[q+1]&&q++,y(),
t.sinMusica()},3*1e3+60),Ge()}function H(){if(Ye()){be(q+1);return}L.m=null,Z[q+1]?q++:ot=!0,y(),t.sinMusica()}function Ce(n){let l=n.m;if(n.m=null,n.src="",Fe="«"+l.t+"» no se pudo tocar.",Be=Date.now()+6e3,l.id&&w(),
y(),t.hablaLuego()){t.sinMusica();return}d.sola!==!1&&Z[q+1]&&oe.e!=="cerrada"&&setTimeout(()=>{!K()&&Z[q+1]&&be(q+1)},900)}let Fe="",Be=0;function fe(){if(rt(),K()){clearTimeout(L.t),X=!1,ze(L.g,0,.2);let n=L;n.t=setTimeout(
()=>n.a.pause(),230)}de&&(de=0,le.a.pause(),he())}function Ee(n){if(!O)return;let l=Math.min(n&&d.baja!==!1?.18:1,de?.3:1);l!==Xe&&(b.gain.setTargetAtTime(l,O.currentTime,l<Xe?.09:.5),Xe=l);let c=ke(d.volSep,80)*(n&&d.baja!==
!1?.5:1);c!==Tt&&($.gain.setTargetAtTime(c,O.currentTime,.1),Tt=c)}let Tt=-1,Ne=()=>{d.fila=Z.filter(n=>n.id).slice(0,80).map(({id:n,t:l,a:c,s:T,art:N})=>({id:n,t:l,a:c,s:T,art:N})),D()};function Qe(n){Z.push(n),q<0?q=0:
ot&&!K()&&(q=Z.length-1,ot=!1),Ne(),g(),y()}function pt(n){for(let l of n){if(l.type&&!/^(audio|video)\//.test(l.type))continue;let c={f:l,t:x(l.name.replace(/\.[^.]+$/,""))||l.name,a:"De este equipo",s:0},T=new Audio;T.
preload="metadata",T.onloadedmetadata=()=>{isFinite(T.duration)&&(c.s=T.duration,y()),T.removeAttribute("src")},T.src=p(c),Qe(c)}}function gt(n){let l=Z[n];if(l){if(L&&L.m===l){let c=L;clearTimeout(c.t),X=!1,ze(c.g,0,.3),
c.m=null,c.t=setTimeout(()=>{c.a.pause(),K()||t.sinMusica()},320)}Z.splice(n,1),l.u&&setTimeout(()=>URL.revokeObjectURL(l.u),800),(n<q||q>=Z.length)&&(q=Z.length?Math.max(q-1,0):-1),Ne(),y()}}function bt(n,l){if(l<0||l>=
Z.length||l===n)return;let c=Z[q],[T]=Z.splice(n,1);Z.splice(l,0,T),q=Z.indexOf(c),Ne(),g(),ct()}let vt=n=>bt(n,n<q?q:q+1),lt=!1;function yt(n,l,c){if(n.button)return;n.preventDefault();let T=n.currentTarget,N=[...o("lis\
ta").children],_=N.length>1?Math.abs(N[1].offsetTop-N[0].offsetTop):l.offsetHeight,V=n.clientY,G=c;lt=!0;try{T.setPointerCapture(n.pointerId)}catch{}l.classList.add("cb-lleva");let F=at=>{let Ue=at.clientY-V;l.style.transform=
`translateY(${Ue}px)`,G=Math.max(0,Math.min(N.length-1,c+Math.round(Ue/_))),N.forEach((st,mt)=>{st!==l&&(st.style.transform=mt>c&&mt<=G?`translateY(${-_}px)`:mt<c&&mt>=G?`translateY(${_}px)`:"")})},we=()=>{T.removeEventListener(
"pointermove",F),lt=!1,G!==c?bt(c,G):ct()};T.addEventListener("pointermove",F),T.addEventListener("pointerup",we,{once:!0}),T.addEventListener("pointercancel",we,{once:!0})}function ct(){if(lt)return;let n=o("lista");n.textContent=
"",Z.forEach((c,T)=>{let N=v("li",T===q?"on":T<q?"ya":""),_=v("button","cb-mango"),V=v("button","cb-cancion"),G=v("button","cb-x"),F=v("span"),we=T===q?"Ahora":T===q+1?"Sigue":"";_.innerHTML=m.mango,_.setAttribute("aria-\
label","Mover «"+c.t+"»: arrastra, o usa las flechas"),_.onpointerdown=Ue=>yt(Ue,N,T),_.onkeydown=Ue=>{let st=Ue.key==="ArrowUp"?-1:Ue.key==="ArrowDown"?1:0;if(!st)return;Ue.preventDefault(),bt(T,T+st);let mt=n.children[Math.
max(0,Math.min(Z.length-1,T+st))];mt&&mt.firstChild.focus()};let at=v("small","",[c.a,c.s?Pt(c.s):""].filter(Boolean).join(" · "));if(we&&at.prepend(v("em","",we)),F.append(v("b","",c.t),at),V.append(F),V.setAttribute("\
aria-label","Tocar ya «"+c.t+"»"),V.onclick=()=>be(T),G.innerHTML=m.quitar,G.setAttribute("aria-label","Quitar «"+c.t+"» de la fila"),G.onclick=()=>gt(T),N.append(_,V),!we&&Z.length>2){let Ue=v("button","cb-luego-b",
"Que siga");Ue.setAttribute("aria-label","Que «"+c.t+"» sea la que sigue"),Ue.onclick=()=>vt(T),N.append(Ue)}N.append(G),n.appendChild(N)});let l=Z.reduce((c,T)=>c+(T.s||0),0);o("m-cabeza").hidden=!Z.length,f(o("m-tota\
l"),fa(Z.length)+(l?" · "+ua(l):""))}function Ge(){let n=Z[q],l=K(),c=Z[q+1];if(o("mini").hidden=!n||!(l||t.alAire()),o("plato").hidden=!n,o("m-vacia").hidden=!!n,!n)return;f(o("m-que"),n.t),f(o("m-quien"),Date.now()<Be?
Fe:l&&L.espera?"Cargando…":X?"Bajando…":n.a||"De la radio");let T=o("m-foto"),N=n.art||"/static/img/generic_song.jpg";T.dataset.de!==N&&(T.dataset.de=N,T.src=N);let _=o("m-play"),V=l&&!X;_.dataset.va!==String(V)&&(_.
dataset.va=String(V),_.firstChild.innerHTML=V?m.pausa:m.play,f(_.lastChild,V?"Pausa":"Tocar")),o("m-sigue").disabled=!Z[q+1],o("m-parar").disabled=!V,o("m-repite").setAttribute("aria-pressed",String(!!d.repite));let G=t.
hablaLuego()?"Al terminar se abre tu micrófono":d.repite?"Se repite hasta que la pares":c?d.sola===!1?"Al terminar se detiene. Después: "+c.t:"Sigue: "+c.t:"No hay otra después";f(o("m-luego"),G);let F=o("mini-play");
F.dataset.va!==String(V)&&(F.dataset.va=String(V),F.innerHTML=V?m.pausa:m.play,F.setAttribute("aria-label",V?"Pausar la música":"Tocar la música")),o("mini-otra").disabled=!c,f(o("mini-que"),n.t),ee=G,pe()}let y=()=>{ct(),
Ge()},W=!1,ee="",Pe=()=>K()&&isFinite(L.a.duration)?Math.max(0,L.a.duration-L.a.currentTime):0;function pe(){let n=Z[q];if(n){let l=L&&L.m===n?L.a:null,c=l&&isFinite(l.duration)&&l.duration?l.duration:n.s||0,T=l?l.currentTime:
0,N=o("m-avance");W||(N.value=c?Math.round(T/c*1e3):0,f(o("m-va"),Pt(T)),f(o("m-falta"),"-"+Pt(c-T))),N.disabled=!l,f(o("mini-luego"),(K()?"Quedan "+Pt(c-T):"En pausa")+" · "+ee),o("m-falta").dataset.tono=K()&&!d.repite&&
c-T<20?"ojo":""}if(de){let l=o("pads").querySelector("[aria-pressed=true]"),c=le.a;l&&c.duration&&(l.querySelector("i").style.transform=`scaleX(${c.currentTime/c.duration})`,f(l.querySelector("small"),"Quedan "+Math.ceil(
c.duration-c.currentTime)+" s"))}}setInterval(pe,250);let He=new Map,Ae=()=>(d.sep||[]).slice(0,12);function he(){let n=o("pads"),l=Ae();n.textContent="",l.forEach((c,T)=>{let N=v("button","cb-pad");N.dataset.k=c.k||"",N.
setAttribute("aria-pressed",String(de===c.id)),N.append(v("i"),v("b","",c.t),v("small","",[c.a,c.s?Math.round(c.s)+" s":""].filter(Boolean).join(" · "))),T<9&&!h&&N.append(v("kbd","",String(T+1))),N.onclick=()=>Ke(c),n.
appendChild(N)}),o("s-volumen").hidden=!l.length,f(o("s-nota"),l.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":oe.e==="cerrada"?"Entra al panel en este navegador para traer los separadore\
s de la radio.":oe.e==="lista"?"Elige los que quieras tener a mano.":oe.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function Ke(n){if(A(),clearTimeout(
le.t),de===n.id){de=0,ze(le.g,0,.25),le.t=setTimeout(()=>le.a.pause(),270),he();return}de=n.id,le.g.gain.cancelScheduledValues(0),le.g.gain.value=1,le.src=He.get(n.id)||p(n),le.a.src=le.src;let l=le.a.play();l&&l.catch(()=>{}),
he(),setTimeout(De,400)}let ge=!1;async function De(){if(!(ge||oe.e!=="lista")){ge=!0;for(let n of Ae())if(!He.has(n.id))try{let l=await fetch(p(n));l.ok&&He.set(n.id,URL.createObjectURL(await l.blob()))}catch{}ge=!1}}let oe={
e:"nada",todas:[],grupos:[],p:null},et=async n=>{let l=await fetch(i+n,{headers:{Accept:"application/json"}});if(l.status===401||l.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!l.ok)throw new Error(
String(l.status));return l.json()},a=n=>{let l=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(n||"");if(!l)return{t:x(n)||"Separador",a:"",k:""};let c=aa(l[2]);return{t:da(l[3]),a:da(l[1]),k:/fuego/.test(c)?"fuego":/adorac/.test(
c)?"adoracion":/alabanza/.test(c)?"alabanza":""}};function r(){return oe.e==="cargando"||oe.e==="lista"?oe.p:(oe.e="cargando",Ie(),oe.p=Promise.all([et("files"),et("playlists").catch(()=>[])]).then(([n,l])=>{let c=new Set(
l.filter(_=>_.is_enabled).map(_=>_.id)),T=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});oe.todas=(Array.isArray(n)?n:n.rows||[]).map(_=>{let V=[...new Set((_.playlists||[]).filter(at=>!c.size||c.has(at.id)).map(
at=>Da(at.name)))],G=V.includes("Separadores")?a(_.title):null,F=G?G.t:x(_.title)||String(_.path||"").split("/").pop().replace(/\.[^.]+$/,""),we=G?G.a:x(_.artist)||"";return{id:_.id,t:F,a:we,s:_.length||0,art:_.art?String(
_.art).replace(/^https?:\/\/[^/]+/,""):"",g:V,k:G?G.k:"",n:G?_.artist||"":F,q:aa([F,we,_.title,_.artist,_.album].concat(V).join(" "))}}).sort((_,V)=>T.compare(_.n,V.n));let N=new Map;oe.todas.forEach(_=>_.g.forEach(V=>N.
set(V,(N.get(V)||0)+1))),oe.grupos=na.map(_=>_[1]).filter(_=>N.has(_)).concat([...N.keys()].filter(_=>!na.some(V=>V[1]===_))).map(_=>[_,N.get(_)]),oe.e="lista",d.sep||(d.sep=oe.todas.filter(_=>_.g.includes("Separadores")).
slice(0,8).map(I),D())}).catch(n=>{oe.e=n.cerrada?"cerrada":"error"}).then(()=>{Ie(),he()}))}function w(){et("playlists").catch(n=>{n.cerrada&&(oe.e="cerrada",he(),t.alAire()||ae("fila"))})}let R=()=>{(oe.e==="cerrada"||
oe.e==="error")&&(oe.e="nada",r())};document.addEventListener("visibilitychange",()=>{!document.hidden&&oe.e==="cerrada"&&R()});let I=({id:n,t:l,a:c,s:T,k:N})=>({id:n,t:l,a:c,s:T,k:N}),ie=()=>{try{return document.activeElement.
matches("button:focus-visible, a:focus-visible")}catch{return!1}},te="fila",re="",M="",E=80,k=null;function ae(n){te=n,re=n==="sep"?"Separadores":"",M="",E=80,o("busca").value="",o("bib").hidden&&(k=ie()?document.activeElement:
null),f(o("bib-t"),n==="sep"?"Elige tus separadores":"Canciones de la radio"),o("bib").hidden=!1,t.tapar(!0),o("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}R(),r(),Ie(),o(h?"bib-x":"busca").focus({
preventScroll:!0})}let z=0;function J(n){if(!o("bib").hidden&&(rt(),o("bib").hidden=!0,t.tapar(!1),k?k.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!n))try{history.state&&history.state.
afBib&&(z++,history.back())}catch{}}let ye=()=>z?(z--,!0):o("bib").hidden?!1:(J(!0),!0),Se=n=>te==="sep"?Ae().some(l=>l.id===n.id):Z.some(l=>l.id===n.id);function qe(n,l){let c=Se(l);n.classList.toggle("on",c);let T=n.querySelector(
".cb-signo");T.innerHTML=c?m.bien:m.mas,n.querySelector(".cb-cancion").setAttribute("aria-label",(te==="sep"?c?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+l.t+"»")}function We(n){let l=v("li"),c=v("button","cb-redondo\
 cb-oir"),T=v("button","cb-cancion"),N=v("span");return l.dataset.id=n.id,c.innerHTML=ve===n.id?m.pausa:m.play,c.setAttribute("aria-label","Oír antes «"+n.t+"», solo tú"),c.onclick=()=>At(n),N.append(v("b","",n.t),v(
"small","",[n.a,Pt(n.s)].filter(Boolean).join(" · "))),T.append(N,v("i","cb-signo")),T.onclick=()=>{if(te==="fila")Qe({id:n.id,t:n.t,a:n.a,s:n.s,art:n.art});else if(Se(n))d.sep=Ae().filter(_=>_.id!==n.id),D(),he();else if(Ae().
length>=12){f(o("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else d.sep=Ae().concat([I(n)]),D(),he(),De();qe(l,n),je()},l.append(c,T),qe(l,n),l}function je(){let n=Z.length,l=Z.reduce((c,T)=>c+(T.s||0),0);
f(o("bib-cuenta"),oe.e!=="lista"?"":te==="sep"?Ae().length+" de 12 a mano":n?"En tu fila: "+fa(n)+" · "+ua(l):"Toca una canción para agregarla")}function Ie(){if(o("bib").hidden)return;let n=o("canciones"),l=o("bib-dic\
e"),c=o("grupos"),T=oe.e==="lista";if(n.textContent="",l.textContent="",c.textContent="",o("busca").disabled=!T,je(),!T){let V=v("p","",oe.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al\
 panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":oe.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(l.appendChild(
V),oe.e==="cerrada"){let G=v("a","cb-fuerte","Entrar al panel");G.href="/login",G.target="_blank",G.rel="noopener",l.appendChild(G)}if(oe.e!=="cargando"){let G=v("button","cb-suave",oe.e==="cerrada"?"Ya entré":"Intentar\
 otra vez");G.onclick=()=>{R()},l.appendChild(G)}return}[["",oe.todas.length]].concat(oe.grupos).forEach(([V,G])=>{let F=v("button","",(V||"Todas")+" "+G);F.setAttribute("aria-pressed",String(V===re)),F.onclick=()=>{re=V,
E=80,Ie(),n.scrollTop=0},c.appendChild(F)});let N=aa(M).split(/\s+/).filter(Boolean),_=oe.todas.filter(V=>(!re||V.g.includes(re))&&N.every(G=>V.q.includes(G)));_.length||l.appendChild(v("p","",M?`No encuentro «${M}»${re?
" en "+re:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),_.slice(0,E).forEach(V=>n.appendChild(We(V))),n.dataset.hay=String(_.length>E)}o("canciones").addEventListener("scroll",n=>{let l=n.currentTarget;if(l.
dataset.hay==="true"&&l.scrollTop+l.clientHeight>l.scrollHeight-500){let c=l.scrollTop;E+=80,Ie(),l.scrollTop=c}},{passive:!0});function Oe(){o("canciones").querySelectorAll("li").forEach(n=>{let l=Number(n.dataset.id)===
ve;n.firstChild.innerHTML=l?m.pausa:m.play,n.firstChild.classList.toggle("on",l)})}function At(n){if(A(),ve===n.id){rt();return}ve=n.id,me.src=p(n),me.a.src=me.src;let l=me.a.play();l&&l.catch(()=>{}),Oe(),f(o("bib-cuent\
a"),t.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+n.t+"». Esto no sale al aire.")}function rt(){ve&&(ve=0,me.a.pause(),Oe(),je())}o("m-vol").value=d.volMus==null?60:d.volMus,
o("s-vol").value=d.volSep==null?80:d.volSep,o("m-baja").checked=d.baja!==!1,o("m-sola").checked=d.sola!==!1,o("m-play").onclick=Y,o("m-sigue").onclick=()=>be(q+1),o("m-parar").onclick=Me,o("m-repite").onclick=()=>{d.repite=
!d.repite,D(),Je()},o("mini-play").onclick=Y,o("mini-otra").onclick=()=>be(q+1),o("mini-ver").onclick=()=>t.ver("musica"),o("m-vol").oninput=n=>{d.volMus=Number(n.target.value),D(),O&&P.gain.setTargetAtTime(d.volMus/100,
O.currentTime,.03)},o("s-vol").oninput=n=>{d.volSep=Number(n.target.value),D()},o("m-baja").onchange=n=>{d.baja=n.target.checked,D()},o("m-sola").onchange=n=>{d.sola=n.target.checked,D(),Ge()},o("m-avance").oninput=n=>{let l=L&&
L.a;if(!l||!isFinite(l.duration))return;W=!0;let c=Number(n.target.value)/1e3*l.duration;f(o("m-va"),Pt(c)),f(o("m-falta"),"-"+Pt(l.duration-c))},o("m-avance").onchange=n=>{let l=L&&L.a;W=!1,l&&isFinite(l.duration)&&(l.currentTime=
Math.min(Number(n.target.value)/1e3*l.duration,l.duration-1))},o("m-vaciar").onclick=()=>{let n=K()?L.m:null;for(let l=Z.length-1;l>=0;l--)Z[l]!==n&&gt(l);n||(q=-1,y())},o("m-radio").onclick=()=>ae("fila"),o("s-elige").onclick=
()=>ae("sep"),o("archivos").onchange=n=>{pt(n.target.files),n.target.value=""},o("bib-x").onclick=o("bib-listo").onclick=()=>J(),o("bib").addEventListener("click",n=>{n.target.id==="cb-bib"&&J()});let wt=0;o("busca").oninput=
n=>{clearTimeout(wt);let l=n.target.value.trim();wt=setTimeout(()=>{M=l,E=80,Ie(),o("canciones").scrollTop=0},120)},o("busca").onkeydown=n=>{n.key==="Enter"&&n.target.blur()},o("m-foto").onerror=n=>{let l=n.target;l.src.
indexOf("generic_song")<0&&(l.src="/static/img/generic_song.jpg")};function kt(n){if(!o("bib").hidden)return n.key==="Escape"?(J(),!0):!1;if(n.key===" "&&Z.length&&!ie())return n.preventDefault(),document.activeElement&&
document.activeElement.blur(),Y(),!0;let l=/^[1-9]$/.test(n.key)?Ae()[Number(n.key)-1]:null;return l?(Ke(l),!0):!1}return y(),he(),setTimeout(r,700),{conectar:it,nivelar:Ee,callar:fe,alDia:Je,queda:Pe,precargar:De,tecla:kt,
atras:ye,cerrar:J,abierta:()=>!o("bib").hidden,cancion:()=>K()&&!X?L.m:null,separador:()=>de,_:()=>({lista:Z.map(n=>n.t),i:q,suena:K(),bib:oe.e,todas:oe.todas.length,va:L?L.a.currentTime:0,nivel:Xe,guardados:He.size,plato:L===
ne?"A":L===ue?"B":""})}}var ga=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],ya=[["rafaga","Ráfaga","Cambiar de tema","fuego"],["golpe","Golpe","Un titular","fuego"],["subida","Subida","Crear expectativa","fuego"],
["redoble","Redoble","Antes de anunciar","alabanza"],["aplausos","Aplausos","Celebrar","alabanza"],["campana","Campana","Llamar la atención","adoracion"],["destello","Destello","Algo bonito","adoracion"],["shofar","Shof\
ar","Llamar a orar","alabanza"]],Ia=["Suave","Normal","Fuerte"],wa=t=>`
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2><i class="cb-nota-i">${t.efecto}</i>Efectos</h2>
        <div class="cb-lados" role="group" aria-label="Qué efectos ver"><button type="button" data-lado="voz" aria-pressed="true">Tu voz</button><button type="button" data-lado="sonidos" aria-pressed="false">Sonidos</but\
ton></div>
        <div data-zona="voz">
        <h3 id="cb-e-voz">Tu voz</h3>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${ga.map(([o,m,C])=>`<button type="button" data-voz="${o}" aria-pressed="false"><b>${m}</b><small>${C}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${Ia.map((o,m)=>`<button type="button" data-fuerza="${m}" aria-pressed="false">${o}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
        </div><div data-zona="sonidos">
        <h3 id="cb-e-son">Sonidos</h3>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son">${ya.map(([o,m,C,d])=>`<button type="button" class="cb-pad" data-sonido="${o}" data-k="${d}" aria-pressed="false"><i></i><b>${m}</b>\
<small>${C}</small></button>`).join("")}</div>
        <label class="cb-volumen">${t.bocina}<input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los sonidos"></label></div>
      </section>`,_a=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`;async function za(t){let o=URL.createObjectURL(new Blob([_a],{type:"text/javascript"}));try{await t.audioWorklet.
addModule(o)}finally{URL.revokeObjectURL(o)}return new AudioWorkletNode(t,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Ra(t,o){let m=Math.round(o*t.sampleRate),C=t.createBuffer(2,m,t.sampleRate);
for(let d=0;d<2;d++){let D=C.getChannelData(d),A=0;for(let x=0;x<m;x++){let h=x/m,i=.5*Math.pow(1-h,1.5)+.05;A+=(Math.random()*2-1-A)*i,D[x]=A/Math.sqrt(i)*Math.pow(10,-3*h)*Math.min(1,x/500)}}return C}function Na(t){let o=t.
sampleRate*3,m=t.createBuffer(1,o,t.sampleRate),C=m.getChannelData(0);for(let d=0;d<o;d++)C[d]=(Math.random()*2-1)*.1;for(let d=0;d<46;d++){let D=Math.floor(Math.random()*(o-300)),A=Math.pow(Math.random(),3)*1.6+.25;for(let x=0;x<
120;x++)C[D+x]+=(Math.random()*2-1)*A*Math.exp(-x/16)}return m}var Va=t=>{let o=new Float32Array(1025);for(let m=0;m<1025;m++)o[m]=Math.tanh(t*(m/512-1))/Math.tanh(t);return o};function Ba(t,o,m,C){let d=P=>{let b=t.createGain();
return b.gain.value=P,b},D=d(1),A=d(1),x=[],h=(P,b,$,ne)=>{let ue=t.createBiquadFilter();return ue.type=P,ue.frequency.value=b,$!=null&&(ue.Q.value=$),ne!=null&&(ue.gain.value=ne),ue},i=(...P)=>{P.reduce((b,$)=>(b.connect(
$),$))},p=(P,b)=>{let $=t.createDynamicsCompressor();return $.threshold.value=P,$.knee.value=10,$.ratio.value=b,$.attack.value=.004,$.release.value=.16,$},v=P=>{let b=t.createWaveShaper();return b.curve=Va(P),b.oversample=
"2x",b},f=!1,O=.06;if(o==="locutor")i(D,h("lowshelf",160,null,[3,5,7][m]),h("peaking",390,1,[-2,-3,-4][m]),h("peaking",3300,.9,[2.5,4,5.5][m]),h("highshelf",9500,null,[1,2,3][m]),p(-30,4),d([.8,.72,.64][m]),A);else if(o===
"templo"){f=!0,O=3.2;let P=t.createDelay(.1),b=t.createConvolver();P.delayTime.value=.022,b.buffer=Ra(t,3),i(D,P,h("highpass",220),h("lowpass",5200),b,d([.45,.85,1.5][m]),A)}else if(o==="eco"){f=!0,O=4;let P=t.createDelay(
1),b=d([.3,.42,.55][m]),$=h("lowpass",3200),ne=h("highpass",240);P.delayTime.value=.33,i(D,$,ne,P,d([.34,.5,.68][m]),A),P.connect(b),b.connect($)}else if(o==="telefono")i(D,h("highpass",430),h("highpass",430),h("lowpass",
3e3),h("lowpass",3e3),h("peaking",1700,1,5),p(-26,6),d([1.4,2.2,3.4][m]),v([1.2,2,3.2][m]),d([.66,.39,.26][m]),A);else if(o==="antigua"){let P=t.createDelay(.05),b=t.createOscillator(),$=d(5e-4),ne=t.createBufferSource(),
ue=d([.1,.17,.28][m]),le=h("highpass",520);P.delayTime.value=.008,b.frequency.value=.9,b.connect($),$.connect(P.delayTime),b.start(),ne.buffer=Na(t),ne.loop=!0,ne.start(),i(D,p(-28,5),d([1.8,2.8,4.4][m]),v([1.6,2.6,4][m]),
P,le,h("highpass",520),h("lowpass",2500),h("lowpass",2500),h("peaking",1150,1.1,4),d([.56,.4,.31][m]),A),ne.connect(ue),ue.connect(le),x.push(b,ne)}else o==="profunda"&&(C.parameters.get("r").value=[.87,.8,.73][m],i(D,C,
h("lowshelf",170,null,3),h("peaking",2600,.8,3),d(.8),A),O=.08);return{e:D,s:A,seco:f,cola:O,quitar:()=>{x.forEach(P=>{try{P.stop()}catch{}});try{A.disconnect(),o==="profunda"&&C.disconnect()}catch{}}}}var Le=44100,Mt=Math.
PI*2,dt=()=>Math.random()*2-1,Lt=t=>[new Float32Array(Math.round(t*Le)),new Float32Array(Math.round(t*Le))],ft=t=>{let o=0,m=0;return(C,d)=>{let D=2*Math.sin(Math.PI*Math.min(d,9500)/Le);o+=D*m;let A=C-o-t*m;return m+=D*
A,[o,m,A]}};function jt(t,o,m){return t.forEach((C,d)=>{let D=new Float32Array(C.length);[1557,1617,1491,1422,1277,1356].forEach(A=>{A+=d*23;let x=new Float32Array(A),h=0,i=0;for(let p=0;p<C.length;p++){let v=x[h];i+=(v-
i)*.62,x[h]=C[p]*.5+i*m,D[p]+=v,++h>=A&&(h=0)}}),[225,556].forEach(A=>{A+=d*23;let x=new Float32Array(A),h=0;for(let i=0;i<D.length;i++){let p=x[h],v=p-D[i]*.5;x[h]=D[i]+v*.5,D[i]=v,++h>=A&&(h=0)}});for(let A=0;A<C.length;A++)
C[A]+=D[A]*o}),t}var Ha={rafaga(){let t=Lt(1.5),o=Le*1.05,m=ft(.35),C=ft(.7);for(let d=0;d<o;d++){let D=d/o,A=Math.pow(Math.sin(Math.PI*Math.pow(D,.8)),2.2),x=170*Math.pow(11,Math.sin(Math.PI*Math.pow(D,.9))),h=(m(dt(),x)[1]*
.8+C(dt(),x*.35)[1]*.7)*A,i=D;t[0][d]+=h*Math.cos(i*Math.PI/2),t[1][d]+=h*Math.sin(i*Math.PI/2)}return jt(t,.12,.7)},golpe(){let t=Lt(3),o=ft(.9),m=0;for(let C=0;C<t[0].length;C++){let d=C/Le;m+=Mt*(36+120*Math.exp(-d*22))/
Le;let D=Math.tanh(2.2*Math.sin(m)*Math.exp(-d*2.6))*.8+o(dt()*Math.exp(-d*26),1700)[0]*.9+dt()*Math.exp(-d*320)*.5;t[0][C]=t[1][C]=D*Math.min(1,C/40)}return jt(t,.17,.86)},subida(){let t=Lt(3.6),o=Le*2.7,m=ft(.3),C=ft(.3),
d=[0,0,0,0];for(let D=0;D<o;D++){let A=D/o,x=Math.pow(A,1.15)*(.35+.65*A)*Math.min(1,(o-D)/260),h=220*Math.pow(26,A),i=0;d.forEach((v,f)=>{d[f]=(d[f]+98*Math.pow(4,A)*[1,1.006,1.5,2.01][f]/Le)%1,i+=d[f]*2-1});let p=i*.07*
(1+.5*Math.sin(Mt*9*A*A*2.7));t[0][D]=(m(dt(),h)[1]*.6+p)*x,t[1][D]=(C(dt(),h*1.05)[1]*.6+p)*x}return jt(t,.16,.84)},campana(){let t=Lt(4.6),o=392;[[.5,.55,.55],[1,.8,.9],[1.183,.6,1.1],[1.506,.35,1.4],[2,1,1.5],[2.514,.35,
2.4],[2.662,.3,2.6],[3.011,.4,3],[4.166,.28,4.2],[5.43,.2,6],[6.79,.13,8]].forEach(([C,d,D],A)=>{let x=Mt*o*C/Le,h=Mt*(o*C+.35+A*.17)/Le;for(let i=0;i<t[0].length;i++){let p=d*Math.exp(-i/Le*D)*Math.min(1,i/60);t[0][i]+=
Math.sin(x*i)*p,t[1][i]+=(Math.sin(x*i)*.5+Math.sin(h*i)*.5)*p}});let m=ft(.8);for(let C=0;C<1500;C++){let d=m(dt(),3400)[1]*Math.exp(-C/260)*.9;t[0][C]+=d,t[1][C]+=d}return jt(t,.12,.86)},destello(){let t=Lt(3);return[0,
2,4,7,9,12,14,16,19,21,24].forEach((o,m)=>{let C=1046.5*Math.pow(2,o/12),d=Math.round(Le*(.02+m*.058)),D=.5+.42*Math.sin(m*2.1),A=.55+.45*m/10;for(let x=0;x<Le*1.5;x++){let h=d+x;if(h>=t[0].length)break;let i=x/Le,p=A*Math.
min(1,x/50)*(Math.sin(Mt*C*i)*Math.exp(-i*4.5)+.3*Math.sin(Mt*C*2.76*i)*Math.exp(-i*11));t[0][h]+=p*(1-D),t[1][h]+=p*D}}),jt(t,.22,.86)},redoble(){let t=Lt(4.8),o=2.7,m=(x,h,i)=>{let p=ft(.9),v=ft(1.1),f=.5+dt()*.1;for(let O=0,
P=Math.round(x*Le);O<Le*i&&P<t[0].length;O++,P++){let b=O/Le,$=dt(),ne=h*(p($,3300)[1]*.55*Math.exp(-b*34)+v($,1500)[1]*.35*Math.exp(-b*48)+Math.sin(Mt*(185+90*Math.exp(-b*90))*b)*.55*Math.exp(-b*30));t[0][P]+=ne*(1-f)*1.4,
t[1][P]+=ne*f*1.4}};for(let x=0,h=0;x<o;h++)m(x,(.42+.95*Math.pow(x/o,1.5))*(h%2?.86:1)*(.9+Math.random()*.2),.14),x+=.0405+dt()*.003;m(o,1.5,.3);let C=ft(.7),d=ft(.7),D=0,A=[3127,4210,5383,6271,7649,8843];for(let x=0,h=Math.
round(o*Le);h<t[0].length;x++,h++){let i=x/Le,p=Math.exp(-i*2.3)*Math.min(1,x/30);D+=Mt*(45+110*Math.exp(-i*30))/Le;let v=0;A.forEach((O,P)=>{v+=Math.sin(Mt*O*i+2.4*Math.sin(Mt*O*.37*i+P))});let f=Math.sin(D)*Math.exp(-i*
9)*1.1;t[0][h]+=f+p*(C(dt(),5600)[1]*.42+v*.03),t[1][h]+=f+p*(d(dt(),6e3)[1]*.42+v*.03)}return jt(t,.09,.78)},aplausos(){let t=Lt(5.4),o=[];for(let m=0;m<34;m++){let C=650+Math.pow(Math.random(),1.4)*1700,d=ft(.45+Math.random()*
.5),D=ft(1.2),A=ft(1.3),x=1150,h=new Float32Array(x),i=110+Math.random()*190,p=0;for(let v=0;v<x;v++){let f=dt();h[v]=A(D(d(f,C)[1]+f*.05,4200)[0],4600)[0]*Math.exp(-v/i)*Math.min(1,v/12),p=Math.max(p,Math.abs(h[v]))}o.push(
h.map(v=>v/p))}for(let m=0;m<58;m++){let C=.17+Math.random()*.11,d=o[m%34],D=Math.random(),A=.16+.55*Math.pow(1-D,2.4),x=Math.random(),h=3.1+Math.random()*1.9;for(let i=.02+Math.pow(Math.random(),1.5)*.55;i<h;i+=C*(1+dt()*
.13)){let p=A*(.7+Math.random()*.45)*Math.min(1,(h-i)/1.1+.12),v=Math.round(i*Le),f=Math.round(x*14);for(let O=0;O<1150;O++){let P=v+O;if(P+14>=t[0].length)break;t[0][P+f]+=d[O]*p*(1-x*.75),t[1][P+14-f]+=d[O]*p*(.25+x*.75)}}}
return jt(t,.1,.8)},shofar(){let t=Lt(4.4),o=Le*3.5,m=ft(.55),C=ft(.7),d=ft(.6),D=new Float32Array(1),A=0,x=0,h=0;for(let i=0;i<o;i++){let p=i/Le,v=1/(1+Math.exp(-(p-.78)*60)),f=p>3.12?Math.pow((p-3.12)/.38,2)*.1:0;x+=Mt*
5.1/Le,h+=(dt()-h)*.0012;let O=311*(1-.13*Math.exp(-p*26))*(1+v*.4983)*(1+f)*(1+h*.22+.0045*Math.sin(x)*Math.min(1,Math.max(0,p-1.4))),P=Math.min(1,p/.07)*(p<.78?.62:.66+.34*Math.min(1,(p-.78)/1.3))*(1-.5*Math.exp(-Math.
pow((p-.78)/.025,2)))*Math.min(1,(3.5-p)/.1);A+=Mt*O/Le;let b=0;for(let ue=1;ue<=15&&ue*O<9e3;ue++)b+=Math.sin(A*ue)*Math.exp(-(ue-1)*(.62-.36*P))*(ue===1?.7:1);let $=Math.tanh(b*.9)*P;D[0]=$;let ne=$*.45+m($,980)[1]*.42+
C($,2150)[1]*.22+d(dt(),1500)[1]*.035*P;t[0][i]=ne,t[1][i]=ne}return jt(t,.17,.88)}},Oa={rafaga:.13,golpe:.2,subida:.13,campana:.13,destello:.1,redoble:.13,aplausos:.14,shofar:.15};function Ua(t,o){let m=Ha[o](),C=0,d=0,
D=Math.round(Le*.3);m.forEach(i=>{let p=0;for(let v=0;v<i.length;v++){let f=i[v];C=Math.max(C,Math.abs(f)),p+=f*f-(v>=D?i[v-D]*i[v-D]:0),d=Math.max(d,p/D)}});let A=Math.min(Oa[o]/Math.sqrt(d),.95/C),x=t.createBuffer(2,m[0].
length,Le),h=m[0].length;return m.forEach((i,p)=>{let v=x.getChannelData(p);for(let f=0;f<h;f++)v[f]=i[f]*A*Math.min(1,(h-f)/4e3)}),x}function Ma({$:t,O:o,recordar:m,motor:C,pintar:d,yo:D}){let A=null,x,h,i,p,v,f=null,O=null,
P=!1,b=o.voz==="locutor"?"locutor":"natural",$="",ne=null,ue=0,le=new Map,me=(g,Y)=>t("p-efectos").querySelectorAll(g).forEach(Y),L=g=>{let Y=(o.fuerza||{})[g];return Y==null?1:Y},X=(g,Y,Me)=>{let H=A.currentTime,Ce=g.gain,
Fe=Ce.value;Ce.cancelScheduledValues(H),Ce.setValueAtTime(Fe,H),Ce.linearRampToValueAtTime(Y,H+Me)};function ot(g){return A=g.ctx,x=g.G,h=x(1),i=x(1),p=x(1),v=x((o.volEfe==null?80:o.volEfe)/100),h.connect(i),i.connect(p),
v.connect(g.maestro),A.audioWorklet?za(A).then(Y=>{O=Y,b==="profunda"&&de()}).catch(Xe):Xe(),b!=="natural"&&de(),{entra:h,sale:p,sonidos:v}}let Xe=()=>{P=!0,me("[data-voz=profunda]",g=>{g.hidden=!0}),b==="profunda"&&ve("\
natural")};function de(){if(!A)return;let g=f;if(f=null,g)try{X(g.e,0,.03),g.seco||X(g.s,0,.03),setTimeout(()=>{(!f||f.id!=="profunda"||g.id!=="profunda")&&g.quitar();try{h.disconnect(g.e)}catch{}},g.cola*1e3+60)}catch{}
if(b!=="natural"&&(b!=="profunda"||O)){if(g&&g.id==="profunda"&&b==="profunda"){f=g,O.parameters.get("r").value=[.87,.8,.73][L(b)],X(g.e,1,.03),X(g.s,1,.03);return}f=Ba(A,b,L(b),O),f.id=b,f.e.gain.value=0,h.connect(f.e),
f.s.connect(p),X(f.e,1,.03)}X(i,!f||f.seco?1:0,.03)}function ve(g){g===b||g==="profunda"&&P||(b=g,o.voz=g,m(),de(),it(),d())}function Z(g,Y){let Me=0,H=0,Ce="",Fe=!1;g.addEventListener("pointerdown",fe=>{fe.button||(C(),
Ce=b,Fe=!1,H=performance.now(),clearTimeout(Me),Me=setTimeout(()=>{Fe=!0,ve(Y)},fe.pointerType==="mouse"?0:80))});let Be=fe=>{if(!H)return;clearTimeout(Me);let Ee=performance.now()-H>450;H=0,fe.type==="pointercancel"?Fe&&
ve(Ce):ve(Ee?Ce:Ce===Y?"natural":Y)};g.addEventListener("pointerup",Be),g.addEventListener("pointercancel",Be),g.addEventListener("contextmenu",fe=>fe.preventDefault()),g.addEventListener("click",fe=>{fe.detail===0&&(C(),
ve(b===Y?"natural":Y))})}let q=g=>{document.getElementById("cb").dataset.lado=g,me("[data-lado]:not(#cb)",Y=>Y.setAttribute("aria-pressed",String(Y.dataset.lado===g)))};me("button[data-lado]",g=>{g.onclick=()=>q(g.dataset.
lado)}),q("voz");let ke="";function ze(g){if(g){if(ke)return;ke=b==="eco"?"natural":b,C(),ve("eco")}else ke&&(ve(ke),ke="")}function it(){me("[data-voz]",H=>H.setAttribute("aria-pressed",String(H.dataset.voz===b))),t("fu\
erza").hidden=b==="natural",me("[data-fuerza]",H=>H.setAttribute("aria-pressed",String(Number(H.dataset.fuerza)===L(b))));let g=D(),Y="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(g.aire||g.oye?"":" Para pr\
obarlos, enciende «Oírme en mis audífonos» o grábate."),Me=t("e-dice");Me.textContent!==Y&&(Me.textContent=Y),t("e-probar").hidden=g.aire||!g.abierto}let Ye=g=>(le.has(g)||le.set(g,Ua(A,g)),le.get(g));function K(){if(!A)
return;let g=ya.find(Y=>!le.has(Y[0]));g&&setTimeout(()=>{Ye(g[0]),K()},60)}function be(g){if(!ne)return;let Y=ne;ne=null,$="",clearTimeout(ue),X(Y.g,0,g||.12),setTimeout(()=>{try{Y.n.stop(),Y.g.disconnect()}catch{}},200+
(g||0)*1e3),Je()}function Re(g){if(C(),$===g){be();return}be(.05);let Y=Ye(g),Me=A.createBufferSource(),H=x(1),Ce={n:Me,g:H};Me.buffer=Y,Me.connect(H),H.connect(v),Me.start(),ne=Ce,$=g,ue=setTimeout(()=>{ne===Ce&&(ne=null,
$="",Je())},Y.duration*1e3),Je(Y.duration)}function Je(g){me("[data-sonido]",Y=>{let Me=Y.dataset.sonido===$,H=Y.firstChild;Y.setAttribute("aria-pressed",String(Me)),H.style.transition="none",H.style.transform="",Me&&g&&
(H.offsetWidth,H.style.transition="transform "+g+"s linear",H.style.transform="scaleX(1)")})}return me("[data-voz]",g=>{g.dataset.voz==="natural"?g.onclick=()=>ve("natural"):Z(g,g.dataset.voz)}),me("[data-fuerza]",g=>{g.
onclick=()=>{o.fuerza=Object.assign({},o.fuerza,{[b]:Number(g.dataset.fuerza)}),m(),de(),it()}}),me("[data-sonido]",g=>{g.onclick=()=>Re(g.dataset.sonido)}),t("e-vol").value=o.volEfe==null?80:o.volEfe,t("e-vol").oninput=
g=>{o.volEfe=Number(g.target.value),m(),A&&v.gain.setTargetAtTime(o.volEfe/100,A.currentTime,.03)},it(),{conectar:ot,preparar:K,tecla:ze,pintar:it,voz:ve,parar:be,activa:()=>b,nombre:()=>(ga.find(g=>g[0]===b)||[])[1],acabo:()=>{
be(.2),b!=="locutor"&&ve("natural")},_:()=>({activa:b,nivel:L(b),suena:$,hechos:le.size,grave:!!O})}}var $a=[1875,2344,2812],ia=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Fa=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Ea=t=>new Promise(o=>setTimeout(o,t)),Ta=t=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${t.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${t.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Qa(t){t=t.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let o=/^(.+?)\s*\((.+)\)$/.exec(t),m=o?o[1]:t,C=o?o[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(o?o[2]:"")?"Pantalla "+m:(ia.test(m)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(m)?"Parlantes":m)+(C?" · "+C:"")}function Aa({$:t,O:o,recordar:m,motor:C,suave:d,hoja:D,cerrarHoja:A,avisar:x,pintar:h,abrirMic:i,yo:p}){let v=null,f=null,O=null,P=null,b=!1,$=!1,ne=!1,ue="",le="",me="",L=0,X=[],ot=()=>o.
volOido==null?100:o.volOido,Xe=(y,W)=>{y.textContent!==W&&(y.textContent=W)};function de(y){v=y.ctx,f=y.G(1),O=y.G(0),P=y.G(ot()/100);let W=y.limitador();return y.voz.connect(O),O.connect(f),f.connect(W),W.connect(P),P.connect(
v.destination),ze(),f}function ve(y){y=y.filter(ee=>ee.kind==="audiooutput"&&ee.label);let W=y.find(ee=>ee.deviceId==="default");X=y.filter(ee=>ee.deviceId&&!/^(default|communications)$/.test(ee.deviceId)).map(ee=>({id:ee.
deviceId,t:ee.label,n:Qa(ee.label),base:!!W&&W.label.endsWith(ee.label)})),ze()}let Z=()=>X.find(y=>y.id===o.salida)||X.find(y=>y.base)||{id:"",t:"",n:""},q=()=>X.length>1&&!!(v&&v.setSinkId),ke=()=>[o.salida||""].concat(
p().mics.map(y=>y.id),X.map(y=>y.id)).join("|");async function ze(){if(!v||!v.setSinkId)return;let y=X.some(W=>W.id===o.salida)?o.salida:"";if(v.sinkId!==y){try{await v.setSinkId(y)}catch{if(y)try{await v.setSinkId("")}catch{}}
v.state!=="running"&&v.resume().catch(()=>{})}}let it=y=>{y.setSinkId&&X.some(W=>W.id===o.salida)&&y.setSinkId(o.salida).catch(()=>{})};function Ye(y,W){let ee=(pe,He)=>{let Ae=document.createElement("option");Ae.value=pe,
Ae.textContent=He,y.appendChild(Ae)},Pe=X.find(pe=>pe.base);ee("",Pe?Pe.n+" (la de este equipo)":"La de este equipo"),X.forEach(pe=>{pe!==Pe&&ee(pe.id,pe.n)}),y.value=X.some(pe=>pe.id===o.salida&&pe!==Pe)?o.salida:"",y.onchange=
async()=>{o.salida=y.value,m(),ue="",b&&d(O,0,.005),await ze(),W()}}let K=()=>{let y=p().flujo;return!!y&&y.getAudioTracks()[0].getSettings().echoCancellation===!0},be=()=>$||b||!!o.oirme&&!ne,Re=()=>{p().flujo&&o.modo!==
"mesa"&&!K()&&!be()&&i(!0)};async function Je(y){if($||p().ocupado)return;if(b){o.oirme=!1,m(),Y();return}o.oirme=!0,m(),$=!0,ne=!1,C(),h();let W="";try{if((!p().flujo||K())&&!await i(!!p().flujo))return;W=p().fase==="li\
sta"?await Me():ue===ke()||ia.test(Z().t)?"bien":"aire"}finally{$=!1,h()}W==="bien"?g():W==="bocina"?(ne=!0,Re(),y?x("Eso suena por la bocina. Conecta tus audífonos para oírte."):H("bocina")):W==="aire"?H("aire"):y||x(
"Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function g(){p().flujo&&(b=!0,ne=!1,ue=ke(),Ne=Ee=bt=gt=0,fe.length=0,d(O,1,.04),h(),setTimeout(h,1600))}function Y(){b=
!1,O&&d(O,0,.008),h(),p().fase==="lista"&&Re()}async function Me(){for(let ge=0;ge<12&&!p().senal;ge++)await Ea(100);if(!p().senal)return"sordo";let y=p().crudo,W=new Float32Array(y.frequencyBinCount),ee=v.sampleRate/y.fftSize,
Pe=$a.map(ge=>Math.round(ge/ee)),pe=v.currentTime+.14,He=[];y.smoothingTimeConstant=0,Pe.forEach((ge,De)=>{let oe=v.createOscillator(),et=v.createGain(),a=pe+De*.17;oe.frequency.value=ge*ee,et.gain.setValueAtTime(0,a),et.
gain.linearRampToValueAtTime(.13,a+.012),et.gain.setValueAtTime(.13,a+.09),et.gain.exponentialRampToValueAtTime(4e-4,a+.27),oe.connect(et),et.connect(v.destination),oe.start(a),oe.stop(a+.3)});for(let ge=performance.now()+
1250;performance.now()<ge;await Ea(15))y.getFloatFrequencyData(W),He.push({t:v.currentTime,nota:Pe.map(De=>Math.max(W[De-1],W[De],W[De+1])),lado:Pe.map(De=>Math.max(W[De-5],W[De+5]))});if(He.length<20)return"sordo";let Ae=ge=>ge.
sort((De,oe)=>De-oe)[ge.length>>1],he=o.fuga&&o.fuga.con===ke()?Math.min(-40,o.fuga.db+8):-66,Ke=0;L=-99;for(let ge=0;ge<.6;ge+=.015){let De=Pe.map((oe,et)=>{let a=pe+et*.17+ge,r=He.filter(I=>I.t>=a+.02&&I.t<=a+.1),w=He.
filter(I=>I.t>=a-.075&&I.t<=a-.01);if(!r.length||!w.length)return 0;let R=Ae(r.map(I=>I.nota[et]));return R>he&&R-Ae(r.map(I=>I.lado[et]))>8&&R-Ae(w.map(I=>I.nota[et]))>8?R:0}).filter(Boolean);De.length>Ke&&(Ke=De.length,
L=Math.min(...De),me=Ke+" de 3, "+Math.round(L)+" dB, "+Math.round(ge*1e3)+" ms")}return Ke||(me="ninguno"),Ke>1?"bocina":"bien"}function H(y){let W=()=>{A(),o.oirme=!1,m()},ee=()=>{A(),b&&(b=!1,d(O,0,.008)),Je()},Pe=()=>{
A(),ne=!1,K()?i(!0).then(g):g()},[pe,He,Ae]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b\
> y prueba otra vez.</p>",[["Ahora no",W],["Sí, son audífonos",()=>{o.fuga={con:ke(),db:Math.round(L)},m(),Pe()}],["Probar otra vez",ee,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al aire. Si tu voz \
sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{W(),Re()}],["Sí, oírme",Pe,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este e\
quipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(p().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",p().fase==="lista"?[["Cerrar",A],["Probar",ee,"fue\
rte"]]:[["Entendido",A,"fuerte"]]]}[y];D(pe,He+(q()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),Ae),
t("salida")&&Ye(t("salida"),()=>{(y!=="aire"||ia.test(Z().t))&&ee()})}function Ce(){le||(le=ke()),b&&d(O,0,.005)}function Fe(){let y=le!==ke();if(le="",ze(),!y){b&&d(O,1,.05);return}let W=b;b=!1,ue="",ne=!1,h(),p().fase===
"lista"?o.oirme&&p().flujo&&setTimeout(()=>{!b&&o.oirme&&Je(!0)},700):W&&(x("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),ne=!0,Re())}let Be=new Float32Array(512),fe=[],Ee=0,Tt=0,Ne=0,Qe=0,pt=0,
gt=0,bt=0;function vt(y){if(!b){fe.length=0;return}let W=p().crudo;W.smoothingTimeConstant=0,W.getFloatFrequencyData(Be);let ee=8,Pe=1e-12,pe=0;for(let he=8;he<420;he++)Pe+=Math.pow(10,Be[he]/10),Be[he]>Be[ee]&&(ee=he);let He=10*
Math.log10(Pe);if(Ne){if(y-Ne>150&&(pt=Math.min(pt,He)),y-Ne<560)return;if(Ne=0,fe.length=0,Ee=-30,pt>Qe-10){gt=y+Math.min(9e4,4e3*Math.pow(3,bt++)),d(O,1,.05);return}b=!1,ne=!0,ue="",h(),x("Tu voz estaba saliendo por la\
 bocina y la apagué. Conecta tus audífonos."),Re();return}fe.push(He),fe.length>12&&fe.shift(),Qe=fe.reduce((he,Ke)=>he+Ke,0)/fe.length;for(let he=ee-2;he<=ee+2;he++)pe+=Math.pow(10,Be[he]/10);Ee=Be[ee]>-34&&pe>.8*Pe&&
Math.abs(ee-Tt)<2?Ee+1:Math.min(Ee,0),Tt=ee;let Ae=y>gt&&fe.length===12&&Qe>-42&&Math.max(...fe)-Math.min(...fe)<8;(Ee>=4||Ae)&&(Ae||(Qe=He),Ne=y,pt=0,d(O,0,.004))}let lt=()=>Fa.test(Z().t)||!!v&&(v.baseLatency||0)+(v.outputLatency||
0)>.15;function yt(){let y=t("oirme"),W=p();y.setAttribute("aria-checked",String(b)),y.dataset.prueba=String($),Xe(y.querySelector("b"),$?"Un momento…":b?"Te estás oyendo":"Oírme en mis audífonos"),Xe(y.querySelector(
"small"),$?W.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":b?W.mudo?"Solo tú: los oyentes no te escuchan":lt()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música, a\
l momento"),t("oidos-mas").hidden=!b&&ot()===100,t("oido-no").hidden=!b}t("oirme").onclick=()=>Je(),t("oido-no").onclick=()=>H("nada"),t("voido").value=ot(),t("voido").oninput=y=>{o.volOido=Number(y.target.value),m(),P&&
d(P,o.volOido/100,.03)};let ct=null,Ge=null;return{conectar:de,leer:ve,por:it,oye:()=>b,sinEco:be,alternar:Je,antes:Ce,cambio:Fe,vigilar:vt,pintar:yt,revisar:ze,abierto:()=>{o.oirme&&!b&&p().fase==="lista"&&Je(!0)},cerrado:()=>{
b=!1,O&&d(O,0,.008)},_:()=>{f&&!ct&&(ct=v.createAnalyser(),ct.fftSize=2048,P.connect(ct),Ge=new Float32Array(2048));let y=0;if(ct){ct.getFloatTimeDomainData(Ge);for(let W of Ge)y=Math.max(y,Math.abs(W))}return{si:b,probando:$,
bocina:ne,eco:K(),oye:y,medida:me,sale:Z().n,salidas:X.map(W=>W.n)}}}}var Nt="audio/webm;codecs=opus",Sa=[1e3,2e3,4e3,8e3,15e3],Ga=600*1e3,ka=1600,Wa=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,_e={mic:'<\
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
oke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},Ca=t=>{t=Math.max(0,Math.floor(t));let o=Math.floor(
t/3600),m=Math.floor(t/60)%60,C=t%60;return(o?o+":":"")+String(m).padStart(2,"0")+":"+String(C).padStart(2,"0")},Za=t=>(t/1048576<10?(t/1048576).toFixed(1).replace(".",","):Math.round(t/1048576))+" MB",Xa=(t,o)=>`
<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${o.shortcode}" aria-label="Volver a la radio">${_e.atras}</a>
    <div class="cb-marca">${t}<h1>Cabina</h1></div>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Ta(_e)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button></div>${pa(_e)}
        <div class="cb-mando">${oa}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${_e.mic}Micrófono</button>
          <button type="button" data-ver="musica">${_e.nota}Música</button>
          <button type="button" data-ver="separadores">${_e.rayo}Separadores</button>
          <button type="button" data-ver="efectos">${_e.efecto}Efectos</button>
          <button type="button" data-ver="programa">${_e.hojita}Programa</button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${_e.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
${ma(_e)}
    <div class="cb-der">
${ba(_e)}
${wa(_e)}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${_e.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${_e.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${_e.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${_e.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${va(_e)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ya=t=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
    <li><b>Prueba el micrófono.</b> Toca el círculo y habla: el fuego tiene que moverse con tu voz.</li>
    <li><b>Escribe el programa</b> y quién habla.</li>
    <li><b>Pon tu clave de locutor</b> y compruébala. Si el navegador ofrece guardarla, dile que sí.</li>
    <li><b>Toca «Salir al aire».</b> La música de la radio se quita sola y entras tú.</li>
    <li><b>Al acabar, toca «Terminar».</b> La radio sigue sola con su programación.</li></ol>
    <h3>Silenciar tu micrófono</h3><ul class="cb-lista">
    <li>Al aire, el botón grande de abajo cierra <b>solo tu voz</b>: la transmisión y la música siguen, y tú te sigues oyendo en los audífonos.</li>
    <li>Sirve para un espacio musical: pon la canción, silencia y habla tranquilo con quien esté contigo.</li>
    <li>Con <b>Hablar al terminar</b>, tu micrófono se abre solo cuando se acaba la canción.</li>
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
    <li><b>Sonidos:</b> un toque y suena encima de todo, también con el micrófono cerrado.</li></ul>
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${t.officialHost}</dd><dt>Puerto</dt><dd>${t.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function xa({CFG:t,letras:o,donde:m,limpiarTitulo:C,movil:d}){let D=document.getElementById("webdj-original");D&&(D.hidden=!0);let A=document.getElementById("footer");A&&(A.hidden=!0);let x=document.createElement(
"div");x.innerHTML=Xa(o,t).trim(),m.insertAdjacentElement("afterbegin",x.firstChild);let h=document.getElementById("cb"),i=e=>document.getElementById("cb-"+e),p={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{p=Object.assign(p,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in p&&(d?p.microfono=p.mic:p.mic&&p.vol>130&&(p.vol=100),delete p.mic);let v=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(p))}catch{}},f="lista",O=!1,P=!1,b=!1,$=0,ne=0,ue=0,le=0,me=0,L=!1,X=null,ot=null,Xe=!1,de=null,ve=null,Z=null,q=null,ke,ze,it,Ye,K,be,Re,Je,g,Y,Me,H=null,Ce=null,Fe=!1,Be=!1,fe,Ee=p.microfono||
"",Tt=0,Ne=0,Qe=!1,pt=!1,gt="",bt=0,vt=new Set,lt=new Float32Array(1024);function yt(){if(!q){q=new(window.AudioContext||window.webkitAudioContext);let e=j=>{let se=q.createGain();return se.gain.value=j,se},s=()=>{let j=q.
createDynamicsCompressor();return j.threshold.value=-3,j.knee.value=0,j.ratio.value=20,j.attack.value=.002,j.release.value=.2,j};ke=e(1),ze=s(),it=q.createMediaStreamDestination();try{it.channelCount=2}catch{}ke.connect(
ze),ze.connect(it),Ye=e(p.vol/100),Je=e(1),K=q.createBiquadFilter(),K.type="highpass",K.frequency.value=80,be=q.createDynamicsCompressor(),be.threshold.value=-26,be.knee.value=14,be.ratio.value=3,be.attack.value=.005,be.
release.value=.25,g=q.createAnalyser(),g.fftSize=1024,Me=q.createAnalyser(),Me.fftSize=256,Me.smoothingTimeConstant=.72,Ye.connect(g),Ye.connect(Me);let u=nt.conectar({ctx:q,G:e,maestro:ke});Re=u.entra,u.sale.connect(Je),
Je.connect(ke);let S=Ve.conectar({ctx:q,voz:u.sale,G:e,limitador:s});u.sonidos.connect(S),ct(),Y=q.createAnalyser(),Y.fftSize=512,ze.connect(Y),Te.conectar({ctx:q,maestro:ke,casa:S,G:e});let Q=q.createConstantSource();Q.
offset.value=0,Q.connect(ke),Q.start(),d||setTimeout(nt.preparar,2500)}return q.state!=="running"&&q.resume().catch(()=>{}),q}function ct(){if(q){try{Ye.disconnect(K)}catch{}try{Ye.disconnect(Re)}catch{}K.disconnect(),be.
disconnect(),p.modo==="mesa"?Ye.connect(Re):(Ye.connect(K),K.connect(be),be.connect(Re))}}let Ge=(e,s,u=.02)=>{q&&e.gain.setTargetAtTime(s,q.currentTime,u)};async function y(e){if(Fe)return!1;if(!navigator.mediaDevices||
!navigator.mediaDevices.getUserMedia)return Ze("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;Fe=!0,yt(),$e(),!Qe&&!e&&Ze("Abriendo el micrófono… Si el navegador te pregun\
ta, toca «Permitir».","ojo");let s=setTimeout(()=>{Fe=!1,$e(),Ze("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),u=p.modo!==
"mesa",S={echoCancellation:u&&!Ve.sinEco(),noiseSuppression:u,autoGainControl:u,channelCount:{ideal:u?1:2}};await Ae();let Q=he();Q?S.deviceId={exact:Q.id}:Ee&&(S.deviceId={exact:Ee});try{let j;try{j=await navigator.mediaDevices.
getUserMedia({audio:S})}catch(ht){if(!S.deviceId||!/NotFound|Overconstrained/.test(ht.name))throw ht;Ee="",delete S.deviceId,j=await navigator.mediaDevices.getUserMedia({audio:S})}!d&&!S.deviceId&&(await Ae(),Q=he(),Q&&Pe(
j.getAudioTracks()[0].label)!==Q.n&&(j.getTracks().forEach(ht=>ht.stop()),j=await navigator.mediaDevices.getUserMedia({audio:Object.assign(S,{deviceId:{exact:Q.id}})})));let se=ge();return W(),H=j,Ce=q.createMediaStreamSource(
j),Ce.connect(Ye),fe=q.createAnalyser(),fe.fftSize=1024,Ce.connect(fe),Tt=Date.now(),Ne=0,j.getAudioTracks()[0].addEventListener("ended",()=>{H===j&&(W(),Ve.cerrado(),Ze("El micrófono se desconectó. Conéctalo y toca el c\
írculo.","mal"),$e(),f!=="lista"&&ee())}),w=Date.now(),r=-99,se!==ge()&&(Be=!1),await Ke(),!0}catch(j){let se=j&&j.name;return Ze(se==="NotAllowedError"||se==="SecurityError"?d?"El micrófono está bloqueado. Toca el cand\
ado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":se==="NotF\
oundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":se==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar p\
ara intentar otra vez.","mal"),!1}finally{clearTimeout(s),Fe=!1,$e()}}function W(){if(Ce){try{Ce.disconnect()}catch{}Ce=null}if(H){let e=H;H=null,e.getTracks().forEach(s=>s.stop())}}function ee(){setTimeout(()=>{!H&&f!==
"lista"&&y().then(e=>{e||ee()})},2500)}let Pe=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),pe=[],He=0;
async function Ae(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}Ve.leer(e),e=e.filter(u=>u.kind==="audioinput"&&u.label);let s=e.find(u=>u.deviceId==="default");pe=e.filter(u=>u.deviceId&&!/^(default|communications)$/.
test(u.deviceId)).map(u=>({id:u.deviceId,n:Pe(u.label),raro:Wa.test(u.label),equipo:!!s&&s.label.endsWith(u.label)})),pe.sort((u,S)=>u.raro-S.raro||S.equipo-u.equipo)}let he=()=>pe.find(e=>e.id===Ee)||(d?null:pe[0])||null;
async function Ke(){if(await Ae(),!pe.length)return;let e=i("cual");e.textContent="";let s=(S,Q)=>{let j=document.createElement("option");j.value=S,j.textContent=Q,e.appendChild(j)};d&&s("","El de este equipo"),pe.forEach(
S=>s(S.id,S.n+(S.equipo?" (el de este equipo)":S.raro?" · programa, no micrófono":"")));let u=H&&!d&&pe.find(S=>S.n===ge());e.value=(u||he()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&
navigator.mediaDevices.addEventListener("devicechange",()=>{Ve.antes(),clearTimeout(He),He=setTimeout(async()=>{await Ae(),await Ke(),Ve.cambio()},250)});let ge=()=>H?Pe(H.getAudioTracks()[0].label):"",De=!1,oe=(e,s)=>{gt=
e,De=!!s,bt=Date.now()+7e3,Ze(e,"ojo")};async function et(){if(Qe||d||f!=="lista")return;Qe=!0;let e=ge(),s=Ee;vt.add(e),Ze(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let u=new Set([e]);for(let{id:S,n:Q}of pe.
slice())if(!(u.has(Q)||!H||f!=="lista")&&(u.add(Q),Ee=S,!!await y())){for(let j=0;j<14&&!Ne;j++)await new Promise(se=>setTimeout(se,100));if(Ne){Qe=!1,oe(`«${e}» no da sonido, así que puse «${Q}». Habla para probarlo\
.`),Ve.abierto();return}vt.add(Q)}H&&f==="lista"&&(Ee=s,await y()),Qe=!1,pt=!0}let a=0,r=-99,w=0,R=0,I=0,ie=0,te=0,re=()=>{g.getFloatTimeDomainData(lt);let e=0,s=0;for(let u of lt){e+=u*u;let S=Math.abs(u);S>s&&(s=S)}return s>
.985&&(R=Date.now()),10*Math.log10(e/lt.length+1e-10)};setInterval(()=>{if(!q)return;let e=Date.now();if(f!=="lista"&&q.state!=="running"&&e-a>1200&&(a=e,Ve.revisar(),q.resume().catch(()=>{}),Ze("El sonido se detuvo. Lo \
estoy encendiendo otra vez…","mal")),!H){Te.nivelar(!1),h.style.setProperty("--n",0);return}let s=re();fe.getFloatTimeDomainData(lt);for(let j of lt)if(j>1e-5||j<-1e-5){!Ne&&p.microfono!==Ee&&(p.microfono=Ee,v()),Ne=e;
break}let u=e-Math.max(Ne,Tt);!Ne&&u>1500&&!pt&&!Qe&&!d&&f==="lista"&&et(),r=Math.max(r-1.1,s),s>-52&&(w=e),s>-38&&(I=e,Be=!0),Te.nivelar(!b&&e-I<900),Ve.vigilar(e),h.style.setProperty("--n",Math.max(0,Math.min(1,(s+58)/
46)).toFixed(2));let S=String(b&&f!=="lista"&&e-I<700);h.dataset.habla!==S&&(h.dataset.habla=S);let Q=b&&f==="aire"&&ye<.01&&!Te.cancion()&&!Te.separador();Q||(te=e),!(Ie||Fe||Qe||e-ie<700)&&(ie=e,b?Ze(e<bt&&De?gt:Te.cancion()?
"Micrófono cerrado: solo se oye la música.":Q?"Micrófono cerrado y sin música: la radio está en silencio.":"Micrófono cerrado: los oyentes no te escuchan.",e-te>4e3?"mal":"ojo"):u>2500&&!(d&&Ne)?Ze(Ne?"No entra nad\
a por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del to\
do y vuelve a abrirlo.","mal"):e<bt&&(De||!Be)?Ze(gt,"ojo"):e-w>3500?Ze(f==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio\
, todo va bien.","ojo"):e-R<1800?Ze("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):r<-34?Ze("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):f==="volviendo"?Ze("Tu micrófono es\
tá listo: en cuanto vuelva la conexión te oyen.","ojo"):Ze(f==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let M=i("fuego"),E=M.getContext("2d"),k=new Uint8Array(128),ae=window.
matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,z=0,J=0,ye=0,Se=i("nivel"),qe=new Float32Array(72);function We(){let e=M.clientWidth||260,s=Math.min(window.devicePixelRatio||1,2);z=e,M.width=M.height=Math.
round(e*s),E.setTransform(s,0,0,s,0,0)}function je(e){if(requestAnimationFrame(je),document.hidden||e-J<32)return;J=e,(!z||M.clientWidth!==z)&&We();let s=z/2,u=z*.315,S=!!(q&&H),Q=f==="aire";S&&Me.getByteFrequencyData(k),
E.clearRect(0,0,z,z),E.lineCap="round";for(let j=0;j<72;j++){let se=Math.abs((j+36)%72-36)/36,xe=S?Math.pow(k[2+Math.floor(se*58)]/255,1.5):0,ht=ae?.05:.05+.035*Math.sin(e/700+j*.7);qe[j]+=(Math.max(xe,ht)-qe[j])*.38;let Rt=j/
72*Math.PI*2+Math.PI/2,Zt=3+qe[j]*z*.15,ra=Math.cos(Rt),sa=Math.sin(Rt);E.strokeStyle=b?"rgba(180,160,200,.35)":`hsla(${8+qe[j]*42},100%,${46+qe[j]*24}%,${S?.95:.4})`,E.lineWidth=z*.0135,E.beginPath(),E.moveTo(s+ra*u,s+sa*
u),E.lineTo(s+ra*(u+Zt),s+sa*(u+Zt)),E.stroke()}if(q){Y.getFloatTimeDomainData(lt);let j=0;for(let se=0;se<512;se++){let xe=Math.abs(lt[se]);xe>j&&(j=xe)}ye=Math.max(j,ye*.9),Se.style.transform=`scaleX(${Math.min(1,Math.
pow(ye,.6)).toFixed(3)})`}if(Q){let j=.5+.5*Math.sin(e/420);E.strokeStyle=`rgba(255,70,20,${.25+j*.35})`,E.lineWidth=2,E.beginPath(),E.arc(s,s,u-5,0,7),E.stroke()}}requestAnimationFrame(je);let Ie=null,Oe=null,At=e=>h.querySelectorAll(
"[data-grabarme]").forEach(s=>tt(s,e));function rt(){if(Ie||f!=="lista")return;if(Oe){Oe.pause(),Oe=null,$e();return}if(!H||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(Nt)?Nt:"",s=new MediaRecorder(it.
stream,e?{mimeType:e}:{}),u=[];Ie=s;let S=6,Q=()=>{At(S?"Habla ahora… "+S:"Un momento…"),Ze("Grabando tu prueba. Solo la oyes tú.","bien"),S-- >0?setTimeout(Q,1e3):s.stop()};s.ondataavailable=j=>{j.data.size&&u.push(
j.data)},s.onstop=()=>{Ie=null;let j=URL.createObjectURL(new Blob(u,{type:s.mimeType})),se=new Audio(j);Oe=se,Ve.por(se),se.onended=se.onpause=()=>{URL.revokeObjectURL(j),Oe===se&&(Oe=null),$e()},se.play().catch(()=>{Oe=
null,$e()}),$e()},s.start(),Q()}let wt=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+t.shortcode+"/",kt=(e,s)=>JSON.stringify({type:"hello",data:{mime:Nt,user:e.u,password:e.p,audio:{channels:2,
bitrate:s}}});function n(e,s){let u=String(e&&e.reason||"");return/auth/i.test(u)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(u)?{clave:!0,t:"Falta el usuario\
 o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(u)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:s?"La emisora\
 cortó la conexión"+(u?" («"+u+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let l=()=>{let e=i("usuario").value.trim(),s=i("clave").value;return e&&s?{u:e,
p:s}:null};function c(){let e=l();if(!e)return _t("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let s=i("comprobar");return s.disabled=!0,s.textContent="Comprobando…",_t(""),new Promise(u=>{let S=!1,
Q=!1,j=0,se=(ht,Rt,Zt)=>{Q||(Q=!0,clearTimeout(j),s.disabled=!1,s.textContent="Comprobar la clave",Xe=ht,_t(Rt,Zt),ht&&T(e),$e(),u(ht))},xe;try{xe=new WebSocket(wt(),"webcast")}catch{se(!1,"No se pudo llegar a la emisora\
.","mal");return}j=setTimeout(()=>{try{xe.close()}catch{}se(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),xe.onopen=()=>{S=!0,xe.send(kt(e,128)),setTimeout(()=>{xe.readyState===1&&(se(!0,"Clave correcta. N\
o salió nada al aire.","bien"),xe.close(1e3))},ka)},xe.onclose=ht=>{let Rt=n(ht,S);se(!1,Rt.t,"mal")}})}function T(e){if(p.usuario=e.u,v(),Xe=!0,window.PasswordCredential&&navigator.credentials)try{navigator.credentials.
store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function N(){if(f!=="lista")return st();if(Et(""),!window.MediaRecorder||!MediaRecorder.isTypeSupported(
Nt))return Et(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en Chrome.");if(yt(),
!i("titulo").value.trim())return Et("Ponle nombre a tu programa.","titulo");if(!l())return Et("Falta tu clave de locutor.",i("usuario").value.trim()?"clave":"usuario");if(!H){if(!await y())return Et("Primero hay que abri\
r el micrófono.");Ve.abierto()}if(Oe&&Oe.pause(),de&&de.live&&de.live.is_live&&(await U(),de&&de.live&&de.live.is_live))return Et("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.");Qt(
O),Be||b?F():V()}function _(){Qt(!1),O&&H&&(W(),Ve.cerrado())}function V(){let e=0,s=u=>()=>{clearInterval(e),St(),u()};zt("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p\
><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",s(()=>Et("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",s(F)]]),e=setInterval(()=>{i("hoja").hidden?clearInterval(e):Be&&
s(F)()},150)}let G=0;function F(){let e=b?5:3;f="conectando",Te.cerrar(),$t("mic"),$e(),window.scrollTo(0,0);let s=()=>zt("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${e+1}</p><p>${b?"<b>Entras con el micrófo\
no cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(b?[["Abrir mi micrófono",()=>{O=!1,Qt(!1),s()}]]:[]).concat([["Todavía no",()=>{clearTimeout(
G),f="lista",_(),St(),$e()}]]));s();let u=()=>{let S=i("cuenta");if(S&&(S.textContent=e),e-- >0){G=setTimeout(u,1e3);return}Ft=i("mic"),St(),ot=l(),$=0,ne=0,ue=0,me=0,L=!1,we()};u()}function we(){clearTimeout(le),le=0;let e=Number(
p.kbps)||128,s={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};X=s,$e();try{s.ws=new WebSocket(wt(),"webcast")}catch{return Ue(s,null)}let u=setTimeout(()=>{if(!s.abierto){try{s.ws.close()}catch{}Ue(s,null)}},12e3);s.ws.onopen=
()=>{if(clearTimeout(u),s.abierto=!0,X!==s){s.ws.close(1e3);return}s.ws.send(kt(ot,e)),s.rec=new MediaRecorder(it.stream,{mimeType:Nt,audioBitsPerSecond:e*1e3}),s.rec.ondataavailable=S=>{S.data.size&&s.ws.readyState===1&&
s.ws.send(S.data)},s.rec.start(1e3),setTimeout(()=>{X===s&&s.ws.readyState===1&&at(s)},ka)},s.ws.onclose=S=>{clearTimeout(u),Ue(s,S)}}function at(e){e.seguro=!0;let s=f==="volviendo";if(f="aire",ue=0,$||($=Date.now()),T(
ot),_t(""),Bt(),!s){Xt(),Ht();try{history.pushState({afCabina:1},"")}catch{}}ut(),Te.alDia(),$e(),setTimeout(U,4e3)}function Ue(e,s){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}if(X!==
e)return;X=null;let u=n(s,e.abierto);if(!$||u.clave){mt(!!$?u.t:""),u.clave&&(Xe=!1,_t(u.t,"mal")),Et(u.t,u.clave?"clave":"");return}if(f="volviendo",L=!1,ue||(ue=Date.now(),ne=0),Date.now()-ue>Ga){mt("Se perdió la conex\
ión y no se pudo volver.");return}le=setTimeout(we,Sa[Math.min(ne++,Sa.length-1)]),$e()}window.addEventListener("online",()=>{f==="volviendo"&&!X&&(clearTimeout(le),we())});function st(){if(f==="conectando"){mt("");return}
zt("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",St],["Sí, terminar",()=>{St(),Ge(ke,0,.25),setTimeout(()=>{mt("fin"),Ge(ke,1)},900)},"fuerte"]])}function mt(e){clearTimeout(
le),clearTimeout(G),le=0;let s=$?(Date.now()-$)/1e3:0,u=X;if(X=null,ot=null,u){if(u.fin=!0,u.rec&&u.rec.state!=="inactive")try{u.rec.stop()}catch{}try{u.ws.close(1e3)}catch{}}f="lista",$=0,s&&(O=!1),_(),s&&(Te.callar(),nt.
acabo()),ve&&(ve.release().catch(()=>{}),ve=null);let S=Ot();try{history.state&&history.state.afCabina&&history.back()}catch{}$e(),U(),s&&S.then(Q=>{Z=Q,zt(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e===
"fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Ca(s)}</dd>${me?`<dt>Máximo de oyentes</dt><dd>${me}</dd>`:""}${Q?`<dt>Tu copia</dt><dd>${Za(Q.peso)}</dd\
>`:""}</dl>`,(Q?[["Descargar la copia",()=>{let j=document.createElement("a");j.href=Q.url,j.download=Q.nombre,document.body.appendChild(j),j.click(),j.remove()},"queda"]]:[]).concat([["Listo",St,"fuerte"]]))})}let Dt=null,
Ct="",qt=0,Vt=e=>{Ct=e.title+"|"+e.artist,qt=0,X&&X.ws&&X.ws.readyState===1&&X.ws.send(JSON.stringify({type:"metadata",data:e}))};function Bt(){let e=i("titulo").value.trim(),s=i("habla").value.trim();p.titulo=e,p.habla=
s,v(),Dt={title:e||"En vivo",artist:s||t.station},Vt(Dt)}function Gt(){if(f!=="aire"||!Dt)return;let e=p.anuncia!==!1&&b&&Te.cancion(),s=e?{title:e.t,artist:e.f?t.station:e.a||t.station}:Dt;s.title+"|"+s.artist===Ct?qt=0:
qt?Date.now()-qt>1400&&Vt(s):qt=Date.now()}function Ht(){let e=i("titulo").value.trim(),s=i("habla").value.trim();e&&(p.recientes=[{t:e,h:s}].concat((p.recientes||[]).filter(u=>u.t!==e)).slice(0,5),v(),xt())}function xt(){
let e=i("recientes"),s=(p.recientes||[]).filter(u=>u.t!==i("titulo").value.trim());e.textContent="",e.hidden=!s.length||f!=="lista",s.forEach(u=>{let S=document.createElement("button");S.type="button",S.textContent=u.t,S.
onclick=()=>{i("titulo").value=u.t,i("habla").value=u.h||"",p.titulo=u.t,p.habla=u.h||"",v(),xt()},e.appendChild(S)})}let It=null;function Xt(){if(p.copia)try{let e=new MediaRecorder(it.stream,{mimeType:Nt,audioBitsPerSecond:128e3}),
s=[];e.ondataavailable=u=>{u.data.size&&s.push(u.data)},e.start(5e3),It={r:e,partes:s,t:i("titulo").value.trim(),d:new Date}}catch{It=null}}function Ot(){let e=It;return It=null,e?(Z&&(URL.revokeObjectURL(Z.url),Z=null),
new Promise(s=>{let u=()=>{let S=new Blob(e.partes,{type:"audio/webm"}),Q=e.d,j=se=>String(se).padStart(2,"0");s(S.size?{url:URL.createObjectURL(S),peso:S.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+
" "+Q.getFullYear()+"-"+j(Q.getMonth()+1)+"-"+j(Q.getDate())+" "+j(Q.getHours())+"."+j(Q.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")u();else{e.r.onstop=u;try{e.r.stop()}catch{u()}}})):Promise.resolve(null)}let Wt=0,
B=0;function U(){return clearTimeout(Wt),fetch("/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{de=e,B=Date.now();let s=e.listeners&&e.listeners.current||0,u=!!(e.live&&
e.live.is_live);f==="aire"&&(me=Math.max(me,s),u&&(L=!0)),i("oyentes").innerHTML=_e.gente+" "+s+(s===1?" oyente":" oyentes"),i("oyentes").hidden=!1,ce()}).catch(()=>{de=null,ce()}).then(()=>{Wt=setTimeout(U,f==="aire"&&!L?
4e3:12e3)})}function ce(){let e=de&&de.now_playing&&de.now_playing.song,s=i("suena");if(f==="aire")s.textContent=L?"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(f===
"volviendo")s.textContent="Se cortó la conexión. Volviendo a entrar sola…";else if(f==="conectando")s.textContent="Entrando a la emisora…";else if(!de)s.textContent=navigator.onLine===!1?"Este equipo está sin inter\
net.":"No se pudo consultar la emisora. Reintentando…";else if(de.live&&de.live.is_live)s.textContent="Ahora mismo hay alguien al aire: "+(C(e&&e.title)||"programa en vivo");else{let u=Math.round((de.now_playing&&de.now_playing.
remaining||0)-(Date.now()-B)/1e3);tt(s,"En la radio suena "+(C(e&&e.title)||"la programación")+(u>0?" · le quedan "+Math.floor(u/60)+":"+String(u%60).padStart(2,"0"):""))}}async function ut(){try{navigator.wakeLock&&f!==
"lista"&&!ve&&(ve=await navigator.wakeLock.request("screen"),ve.addEventListener("release",()=>{ve=null}))}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden||(ut(),q&&q.state!=="running"&&q.resume().
catch(()=>{}),f==="lista"&&U())}),window.addEventListener("beforeunload",e=>{(f==="aire"||f==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(!Te.atras()&&(f==="aire"||f===
"volviendo")){try{history.pushState({afCabina:1},"")}catch{}st()}});let Te=ha({$:i,I:_e,CFG:t,O:p,recordar:v,motor:yt,limpiarTitulo:C,movil:d,tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!i("hoja").hidden),
ver:e=>$t(e),alAire:()=>f!=="lista",hablaLuego:()=>P,sinFonos:()=>f!=="lista"&&!!H&&!b&&!Ve.oye(),sinMusica:()=>{P&&(Qt(!1),oe("Terminó la música: tu micrófono está abierto.",!0),Ut([220]))}}),Ut=e=>{try{navigator.vibrate&&
navigator.vibrate(e)}catch{}},Ve=Aa({$:i,O:p,recordar:v,motor:yt,suave:Ge,hoja:zt,cerrarHoja:St,abrirMic:y,avisar:e=>oe(e,!0),pintar:()=>$e(),yo:()=>({fase:f,mudo:b,flujo:H,crudo:fe,senal:Ne,mics:pe,ocupado:!!Ie||Fe||Qe})}),
nt=Ma({$:i,O:p,recordar:v,motor:yt,pintar:()=>$e(),yo:()=>({aire:f!=="lista",abierto:!!H,oye:Ve.oye()})}),tt=(e,s)=>{e.textContent!==s&&(e.textContent=s)};function Ze(e,s){let u=i("dice");tt(u,e),u.dataset.tono=s||""}function _t(e,s){
let u=i("entrada-dice");u.hidden=!e,tt(u,e),u.dataset.tono=s||""}let La={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"};function $t(e){h.dataset.vista!==e&&(h.dataset.vista=e,h.querySelectorAll(
"[data-ver]").forEach(s=>{s.dataset.ver===e?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),e==="separadores"&&Te.precargar(),e==="efectos"&&(yt(),nt.
preparar())}function Et(e,s){let u=i("falta");if(u.hidden=!e,tt(u,e),s){$t(La[s]);let S=i(s);S.scrollIntoView({block:"center",behavior:ae?"auto":"smooth"}),setTimeout(()=>S.focus({preventScroll:!0}),ae?0:350)}}let Ft=null;
function zt(e,s,u){i("hoja").hidden&&(Ft=document.activeElement),i("hoja-t").textContent=e,i("hoja-c").innerHTML=s;let S=i("hoja-b");S.textContent="",(u||[["Entendido",St,"fuerte"]]).forEach(([Q,j,se])=>{let xe=document.
createElement("button");xe.type="button",xe.textContent=Q,xe.className=se==="fuerte"?"cb-fuerte":"cb-suave",xe.onclick=j,S.appendChild(xe)}),i("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),S.lastChild.
focus({preventScroll:!0})}function St(){i("hoja").hidden=!0,document.documentElement.classList.toggle("cb-tapado",Te.abierta()),Ft&&Ft.focus&&Ft.focus({preventScroll:!0})}function $e(){let e=f==="aire",s=e||f==="volviend\
o";h.dataset.fase=f,h.dataset.mic=H?b?"mudo":"abierto":"cerrado",document.documentElement.classList.toggle("cb-vivo",s),tt(i("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[f]),
i("reloj").hidden=!s;let u=i("mic");u.querySelector(".cb-i").innerHTML=(H?b:O)?_e.micno:_e.mic;let S=Fe?"Abriendo…":H?s?b?"Hablar":"Silenciar":"Cerrar":O?"Abrir micrófono":"Probar micrófono";tt(u.querySelector("b"),S),
i("prueba").hidden=!H||f!=="lista",i("listos").hidden=f!=="lista",tt(i("m-donde"),s?"Sale al aire":"Fuera del aire solo la oyes tú"),i("m-donde").classList.toggle("cb-sale",s),Ie||At(Oe?"Parar la prueba":"Grabar 6 segun\
dos y oírme");let Q=i("aire");Q.classList.toggle("cb-fin",f!=="lista"),tt(Q.querySelector("b"),f==="lista"?"Salir al aire":f==="conectando"?"Cancelar":"Terminar"),tt(Q.querySelector("small"),f==="lista"?"Te escucharán e\
n toda la radio":f==="conectando"?"Todavía no te oyen":"La radio sigue con su programación"),i("cambiar").hidden=!e,i("p-entrada").hidden=s,i("entrada-bien").hidden=!Xe,["kbps","copia"].forEach(j=>{i(j).disabled=s}),h.
querySelectorAll("[data-modo]").forEach(j=>j.setAttribute("aria-pressed",String(j.dataset.modo===p.modo))),xt(),ce(),Ve.pintar(),nt.pintar(),Kt(),document.title=s?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}
let Jt=0;function Kt(){let e=f==="aire"||f==="volviendo",s=Te.queda(),u=b&&(s>0||!!Te.cancion());h.querySelectorAll("[data-llave]").forEach(se=>{se.hidden=!e;let xe=String(b);se.dataset.cerrado!==xe&&(se.dataset.cerrado=
xe,se.firstChild.innerHTML=b?_e.micno:_e.mic),tt(se.querySelector("b"),b?P&&s>0&&s<6?"Se abre en "+Math.ceil(s):"Micrófono cerrado":"Te oyen"),tt(se.querySelector("small"),b?"Toca para hablar":"Toca para silenciar tu vo\
z")});let S=i("alfin"),Q=i("voz-on"),j=nt.activa();if(Q.hidden=j==="natural"||j==="locutor",S.hidden=!e||!b||!(u||P),S.setAttribute("aria-pressed",String(P)),tt(S,(P?"Hablas al terminar":"Hablar al terminar")+(Q.hidden?"\
 la canción":"")+(P&&s?" · "+Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"")),!Q.hidden){let se=nt.nombre(),xe=/^voz/i.test(se)?se:"Voz: "+se;Q.dataset.t!==xe&&(Q.dataset.t=xe,Q.innerHTML=xe+_e.quitar,
Q.setAttribute("aria-label",xe+". Quitar el efecto"))}i("chips").hidden=S.hidden&&Q.hidden,h.dataset.extra=String(+!i("chips").hidden+ +!i("mini").hidden),P&&s>0&&s<5.2?Jt||(Jt=1,Ut([60,80,60])):Jt=0}setInterval(()=>{Kt();
let e=new Date;tt(i("hora"),(e.getHours()%12||12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m.":" p. m.")),Gt(),f==="lista"&&(ce(),ja()),$&&tt(i("reloj"),Ca((Date.now()-$)/1e3));let s=i("senal"),u=X&&
X.ws?X.ws.bufferedAmount:0;if(s.hidden=f!=="aire",f==="aire"){let S=u>p.kbps*125*4;tt(s,S?"Internet lento: puede cortarse":"Conexión buena"),s.dataset.tono=S?"mal":"bien"}},500);function ja(){let e=!!i("clave").value;try{
e=e||i("clave").matches(":-webkit-autofill")}catch{}let s={mic:!!H&&Be||O,titulo:!!i("titulo").value.trim(),clave:Xe||e&&!!i("usuario").value.trim()};h.querySelectorAll("[data-ir]").forEach(u=>{let S=String(s[u.dataset.ir]);
u.dataset.si!==S&&(u.dataset.si=S,u.setAttribute("aria-label",u.textContent+(s[u.dataset.ir]?": listo":": falta")))})}function Qt(e){P=!1,b=e,q&&Ge(Je,e?0:1,.012),ie=0,Te.alDia(),$e()}let ea=()=>{H?Qt(!b):i("mic").click()};
h.querySelectorAll("[data-llave]").forEach(e=>{e.onclick=ea}),i("alfin").onclick=()=>{P=!P,Te.alDia(),Kt()},i("voz-on").onclick=()=>nt.voz("natural"),i("e-probar").onclick=()=>rt(),i("mic").onclick=async()=>{if(!H){await y()&&
(O=!1,$e(),Ze("Habla para probar: el fuego se mueve con tu voz.","bien"),Ve.abierto());return}if(f==="lista"){W(),Ve.cerrado(),O=!0,Ze("Micrófono cerrado: si sales así, no te oyen."),$e();return}ea()},i("aire").onclick=
N,i("grabarme").onclick=rt,i("entrada").addEventListener("submit",e=>{e.preventDefault(),c()}),i("ver").onclick=e=>{let s=i("clave"),u=s.type==="password";s.type=u?"text":"password",e.currentTarget.setAttribute("aria-pre\
ssed",String(u)),e.currentTarget.setAttribute("aria-label",u?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>i(e).addEventListener("input",()=>{Xe=!1,i("entrada-bien").hidden=!0,_t(e==="usuario"&&/@/.
test(i("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Et("")})),i("titulo").addEventListener("input",()=>{p.titulo=i("titulo").value,v(),Et(""),xt()}),i("habla").addEventListener("\
input",()=>{p.habla=i("habla").value,v()}),i("cambiar").onclick=()=>{Bt(),Ht();let e=i("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},1800)},i("cual").onchange=e=>{Ee=
e.target.value,bt=0,pt=vt.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),H&&y()},h.querySelectorAll("[data-modo]").forEach(e=>{e.onclick=()=>{p.modo=e.dataset.
modo,v(),ct(),$e(),H&&y()}}),i("vol").oninput=e=>{p.vol=Number(e.target.value),v(),q&&Ge(Ye,p.vol/100)},i("kbps").onchange=e=>{p.kbps=Number(e.target.value),v()},i("copia").onchange=e=>{p.copia=e.target.checked,v()},i("a\
nuncia").onchange=e=>{p.anuncia=e.target.checked,v()},h.querySelectorAll("[data-ver]").forEach(e=>{e.onclick=()=>$t(e.dataset.ver)}),h.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=()=>{e.dataset.ir==="mic"?($t("mi\
c"),H||i("mic").click()):Et("",e.dataset.ir)}}),h.addEventListener("click",e=>{let s=e.target.closest("[data-hoja]");if(s){let[u,S]=Ya(t)[s.dataset.hoja];zt(u,S)}else e.target.id==="cb-hoja"&&f!=="conectando"&&St()}),document.
addEventListener("keydown",e=>{if(e.key==="Escape"&&!i("hoja").hidden&&f!=="conectando"){St();return}let s=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",u=!e.ctrlKey&&
!e.metaKey&&!e.altKey&&!s&&i("hoja").hidden;if((e.key==="m"||e.key==="M")&&u&&!e.repeat&&H&&f!=="lista"){ea();return}if((e.key==="e"||e.key==="E")&&u&&H){nt.tecla(!0);return}!e.ctrlKey&&!e.metaKey&&!e.altKey&&i("hoja").hidden&&
(Te.abierta()||!s)&&Te.tecla(e)||Te.abierta()||(e.key==="o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&i("hoja").hidden&&Ve.alternar()}),document.
addEventListener("keyup",e=>{(e.key==="e"||e.key==="E")&&nt.tecla(!1)}),window.addEventListener("blur",()=>nt.tecla(!1)),Ke(),i("titulo").value=p.titulo||"",i("habla").value=p.habla||"",i("vol").value=p.vol,i("kbps").value=
String(p.kbps),i("copia").checked=p.copia!==!1,i("anuncia").checked=p.anuncia!==!1,p.usuario&&(i("usuario").value=p.usuario,i("usuario").autocomplete="username",i("clave").autocomplete="current-password"),location.pathname.
indexOf("/dj")>0&&location.hostname!==t.officialHost&&/sslip\.io$/.test(location.hostname)&&Ze("Estás en la dirección antigua. Mejor abre la cabina en "+t.officialHost+".","ojo"),$e(),U(),window.__afCabina={fase:()=>f,
mudo:()=>b,confirmada:()=>L,nivel:()=>r,sale:()=>ye,mesa:()=>Te._(),efectos:()=>nt._(),audifonos:()=>Ve._(),opciones:()=>Object.assign({},p)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="28";var t={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(t.gamesUrl="http://localhost:5073/juegos?incrustado=radio",t.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",t.officialHost="localhost",t.webOrigin=(function(){var a="";try{var r=location.ancestorOrigins;r&&r.length&&(a=r[0])}catch{}if(!a)try{a=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(a)?a:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(a){a.preventDefault(),window.__afInstallPrompt=
a;var r=document.getElementById("af-cta-install");r&&r.classList.add("ready")});var o=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,m=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),C=/[?&]afforce=1/.test(location.search),d=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);d&&document.documentElement.classList.add("af-account");var D="Vol\
vemos en un momento";d||(function(){var a=window.vueComponent;function r(w){return typeof w!="function"?w:function(R,I){try{I.locale="es_ES",I.localeShort="es",I.localeWithDashes="es-US";var ie=I.componentProps&&I.componentProps.
player;ie&&!ie.offlineText&&(ie.offlineText=D)}catch{}return w.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return a},set:function(w){a=r(w)}}),a&&(window.vueComponent=
a)}catch{}})();var A=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),x=A&&/[?&]original=1/.test(location.search),h=A&&!x,i=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),p=!d&&/^(embed|history|embed-requests)$/.test(i),v=!d&&/^(podcasts?|ondemand)(\/|$)/.test(i);if(p?document.documentElement.classList.add("af-widget"):v?document.documentElement.classList.add("af-segunda"):!d&&!A&&
document.documentElement.classList.add("af-radio"),i==="schedule"){location.replace("/public/"+t.shortcode+"#programacion");return}if(h){document.documentElement.classList.add("af-cabina");var f=function(){var a=document.
getElementById("webdj");return a&&(a.id="webdj-original",a.hidden=!0),!!a};if(!f()){var O=new MutationObserver(function(){f()&&O.disconnect()});O.observe(document.documentElement,{childList:!0,subtree:!0})}}var P=(function(){
try{return window.self!==window.top}catch{return!0}})();P&&document.documentElement.classList.add("af-embedded");var b=!P&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);b&&document.documentElement.classList.add("af-standalone");var $=!1;if(P){window.addEventListener("message",function(a){if(!(a.source!==window.parent||a.origin!==t.webOrigin)){var r=a.data;r&&r.af==="web"&&r.tipo==="\
hola"&&($=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},t.webOrigin)}catch{}}function ne(a){if(!$)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:a},t.webOrigin),!0}catch{return!1}}
function ue(a){try{window.open(a,"_blank","noopener")}catch{}}(function(){var a=document.querySelector('meta[name="theme-color"]');a||(a=document.createElement("meta"),a.name="theme-color",document.head.appendChild(a)),a.
content=t.themeColor,d||(document.title=A?"Cabina · Avivando el Fuego Radio":t.title),document.documentElement.lang="es"})();var le=(function(){var a,r,w,R,I=0,ie=!1,te=0,re=0,M,E,k,ae,z,J=[],ye=0,Se=.75,qe=.75,We=12,je=new Float32Array(
We*3),Ie=1e3/30,Oe=!1,At="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",rt=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+We+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+We+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function wt(V,G){var F=r.createShader(V);return r.shaderSource(F,G),r.compileShader(F),r.getShaderParameter(F,r.COMPILE_STATUS)?F:(console.warn("[af13]",r.getShaderInfoLog(F)),null)}function kt(){var V=wt(r.VERTEX_SHADER,
At),G=wt(r.FRAGMENT_SHADER,rt);if(!V||!G||(w=r.createProgram(),r.attachShader(w,V),r.attachShader(w,G),r.linkProgram(w),!r.getProgramParameter(w,r.LINK_STATUS)))return!1;r.useProgram(w);var F=r.createBuffer();r.bindBuffer(
r.ARRAY_BUFFER,F),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW);var we=r.getAttribLocation(w,"p");return r.enableVertexAttribArray(we),r.vertexAttribPointer(we,2,r.FLOAT,!1,0,0),M=r.getUniformLocation(
w,"uTime"),E=r.getUniformLocation(w,"uTrail"),k=r.getUniformLocation(w,"uAspect"),ae=r.getUniformLocation(w,"uBoost"),R=r.createTexture(),r.bindTexture(r.TEXTURE_2D,R),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,
ca()),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,
r.TEXTURE_MAG_FILTER,r.LINEAR),r.uniform1i(r.getUniformLocation(w,"uMask"),0),r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),!0}function n(V){if(z=V,a=document.createElement("canvas"),a.id="af-firetext-\
canvas",r=a.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!r||!kt())return r=null,!1;V.appendChild(a),l(),window.addEventListener("resize",l,{passive:!0}),a.addEventListener("webglcontextlost",function(F){
F.preventDefault(),Oe=!0,N(),z.classList.remove("af-arde")}),a.addEventListener("webglcontextrestored",function(){Oe=!1,kt()&&(l(),o?_():document.hidden||T())});function G(F,we){var at=z.getBoundingClientRect(),Ue=(F-at.
left)/at.width,st=1-(we-at.top)/at.height;Ue<-.1||Ue>1.1||st<-.1||st>1.1||(J.unshift({x:Ue,y:st,s:1}),J.length>We&&(J.length=We),ye=performance.now())}return window.addEventListener("pointermove",function(F){G(F.clientX,
F.clientY)},{passive:!0}),window.addEventListener("touchmove",function(F){var we=F.touches[0];we&&G(we.clientX,we.clientY)},{passive:!0}),!0}function l(){if(a){var V=Math.min(window.devicePixelRatio||1,m?3:2),G=a.clientWidth||
700,F=a.clientHeight||350;a.width=Math.round(G*V),a.height=Math.round(F*V),r.viewport(0,0,a.width,a.height),k&&(r.useProgram(w),r.uniform1f(k,G/F))}}function c(V){if(ie&&(C?I=setTimeout(function(){c(performance.now())},50):
I=requestAnimationFrame(c),!(!C&&V-re<Ie))){re=V,te||(te=V);var G=(V-te)/1e3;Se+=(qe-Se)*.06,V-ye>2200&&(J.unshift({x:.5+.38*Math.sin(G*.5),y:.62+.18*Math.sin(G*.33+1.7),s:.6}),J.length>We&&(J.length=We));for(var F=0;F<We;F++){
var we=J[F];we?(we.s*=.945,je[F*3]=we.x,je[F*3+1]=we.y,je[F*3+2]=we.s):je[F*3+2]=0}r.uniform1f(M,G),r.uniform1f(ae,Se),r.uniform3fv(E,je),r.drawArrays(r.TRIANGLE_STRIP,0,4),z.classList.add("af-arde")}}function T(){ie||!r||
Oe||(ie=!0,re=0,C?I=setTimeout(function(){c(performance.now())},30):I=requestAnimationFrame(c))}function N(){C||(ie=!1,I&&(cancelAnimationFrame(I),clearTimeout(I)),I=0)}function _(){!r||Oe||(r.uniform1f(M,6),r.uniform1f(
ae,.9),je[0]=.5,je[1]=.6,je[2]=.9,r.uniform3fv(E,je),r.drawArrays(r.TRIANGLE_STRIP,0,4),z.classList.add("af-arde"))}return{mount:function(V){V.setAttribute("role","img"),V.setAttribute("aria-label","Avivando el Fuego"),V.
innerHTML=ta("grande");var G=!1;try{G=n(V)}catch{}G&&(o?_():T())},play:function(){o||T()},pause:N,setIntensity:function(V){qe=.55+Math.max(0,Math.min(1,V))*.75}}})(),me=(function(){var a=28,r=[],w,R=0,I=!1,ie=0;function te(M){
w=document.createElement("div"),w.id="af-viz";for(var E=0;E<a;E++){var k=document.createElement("span");k.className="af-viz-bar",w.appendChild(k),r.push(k)}M.appendChild(w)}function re(){if(I){var M=0;ie+=.06;for(var E=0;E<
a;E++){var k=.45+.4*Math.sin(ie+E*.5)*Math.sin(ie*.7+E);k=.15+Math.abs(k)*.85,r[E].style.transform="scaleY("+k.toFixed(3)+")",M+=k}le.setIntensity(M/a||0),C?R=setTimeout(re,90):R=requestAnimationFrame(re)}}return{mount:function(M){
te(M)},play:function(){I||(I=!0,re())},pause:function(){C||(I=!1,R&&(cancelAnimationFrame(R),clearTimeout(R)),R=0)}}})();function L(a){var r=document.createElement("div");return r.innerHTML=a.trim(),r.firstChild}var X='<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-\
5 0-8z"/></svg>',ot='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3\
"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Xe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hid\
den="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',de='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidd\
en="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',ve='<svg viewBox="0 0 24 24" fill="none" stroke="curren\
tColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',Z='<header id="af-hero"><span id="af-live" role="status"><i></i><\
b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+t.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-gam\
es" type="button">'+de+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+t.ministryUrl+'" target="_blank" rel="noopener">'+X+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+ot+'<span>Comp\
artir</span></button><button id="af-cta-install" type="button">'+Xe+"<span>Instalar app</span></button></div></header>",q='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">\
&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+t.station+'</b><\
/div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',ke='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;\
</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button c\
lass="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>C\
ompartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página \
en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div cl\
ass="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li><\
/ol></div></div></div>',ze='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para \
dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="a\
f-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',it='\
<div id="af-toast" role="status" aria-live="polite"></div>',Ye='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="but\
ton" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+t.ministryUrl+'" target="_blank" rel="noopener">'+X+'<span>Mi\
nisterio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',K=(function(){var a=[1e3,2e3,4e3,8e3,15e3,3e4],r=12e3,w=15e3,R=2e4,
I="/listen/"+t.shortcode+"/",ie="/hls/"+t.shortcode+"/",te={normal:[["mp3",I+"radio.mp3"],["hls",ie+"aac_hifi.m3u8"],["aac",I+"ligero.aac"]],ligero:[["aac",I+"ligero.aac"],["hls",ie+"aac_lofi.m3u8"],["mp3",I+"radio.mp3"]]},
re=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,M={},E=0;(function(){try{var B=JSON.parse(localStorage.getItem("af:senal")||"null");B&&B.ua===navigator.userAgent&&B.no.forEach(
function(U){M[U]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(M.mp3=2)})();var k=null,ae=!1,z="idle",J=0,ye=0,Se=0,qe=0,We=0,je=0,Ie=0,Oe=-1,At=0,rt=kt(),wt=[];function kt(){try{var B=localStorage.getItem("af:ca\
lidad");if(B==="normal"||B==="ligero")return B}catch{}var U=navigator.connection;return U&&(U.saveData||/(^|-)(2g|3g)$/.test(String(U.effectiveType||"")))?"ligero":"normal"}function n(){for(var B=[],U=[/^https:/.test(location.
protocol)&&location.hostname!=="localhost"?location.origin:null].concat(t.servers),ce=0;ce<U.length;ce++)U[ce]&&B.indexOf(U[ce])<0&&B.push(U[ce]);return B}function l(){for(var B=te[rt],U=0;U<B.length;U++)if(!M[B[U][0]])return B[U];
return M={},B[0]}function c(B){if(ae){M[l()[0]]=B;for(var U=0,ce=te[rt];U<ce.length;U++)if(!M[ce[U][0]]){F();return}Ct()}}function T(){var B=n(),U=l(),ce=B[ye%B.length]+U[1];return U[0]==="hls"?ce:ce+"?af="+Date.now()}function N(B){
z!==B&&(z=B,_())}function _(){for(var B=0;B<wt.length;B++)try{wt[B](z)}catch{}}function V(){return a[Math.min(Math.max(J,1)-1,a.length-1)]}function G(){return k||(k=new Audio,k.preload="none",k.setAttribute("playsinline",
""),k.addEventListener("playing",we),k.addEventListener("timeupdate",Ue),k.addEventListener("waiting",mt),k.addEventListener("stalled",mt),k.addEventListener("progress",function(){!E&&k.readyState===0&&(E=setTimeout(function(){
k.readyState===0&&c(2)},re))}),k.addEventListener("error",function(){k.getAttribute("src")&&(ae&&l()[0]==="hls"?c(1):Ct())}),k.addEventListener("ended",function(){Ct()}),k.addEventListener("pause",qt),xt(),k)}function F(){
if(clearTimeout(Se),clearTimeout(qe),clearTimeout(E),Se=E=0,!!ae){if(G(),navigator.onLine===!1){N("offline");return}N(J?"reconnecting":"connecting"),At=Date.now()+1500;try{k.pause()}catch{}k.src=T(),Ie=Date.now(),Oe=-1;var B=null;
try{B=k.play()}catch{}B&&B.catch&&B.catch(function(U){if(ae){var ce=U&&U.name;if(ce!=="AbortError"){if(ce==="NotAllowedError"){N("tap");return}Ct()}}}),qe=setTimeout(Ct,w),Dt()}}function we(){clearTimeout(qe),Ie=Date.now(),
N("playing"),at(),clearTimeout(We),J&&(We=setTimeout(function(){J=0,_()},R))}function at(){var B=[];for(var U in M)M[U]===2&&B.push(U);try{B.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.userAgent,
no:B}))}catch{}}function Ue(){var B=k.currentTime;B!==Oe&&(Oe=B,Ie=Date.now(),ae&&(z==="buffering"||z==="reconnecting"||z==="connecting")&&!k.paused&&N("playing"))}var st=0;function mt(){st||!ae||z!=="playing"||k.readyState>
2||(st=setTimeout(function(){st=0,ae&&z==="playing"&&k.readyState<3&&N("buffering")},450))}function Dt(){clearInterval(je),je=setInterval(function(){if(!ae){clearInterval(je),je=0;return}(z==="playing"||z==="buffering")&&
Date.now()-Ie>r&&Ct()},2e3)}function Ct(){if(ae&&!(z==="reconnecting"&&Se)){clearTimeout(qe),clearTimeout(We),clearTimeout(E);for(var B in M)M[B]===1&&delete M[B];if(J++,ye++,navigator.onLine===!1){N("offline");return}N(
"reconnecting"),Se=setTimeout(F,V())}}function qt(){!ae||Date.now()<At||z==="reconnecting"&&Se||(clearTimeout(qe),J++,N("reconnecting"),Se=setTimeout(F,J<=1?1500:V()))}function Vt(){ae=!0,J=0,ye=0,G(),F(),Re.manejar(),Re.
actualizar()}function Bt(){if(ae=!1,clearTimeout(Se),clearTimeout(qe),clearTimeout(We),clearTimeout(E),clearInterval(je),Se=qe=We=je=0,k){At=Date.now()+1500;try{k.pause()}catch{}k.removeAttribute("src");try{k.load()}catch{}}
N(k?"paused":"idle")}function Gt(){ae&&z!=="tap"?Bt():Vt()}function Ht(B){if(!(B!=="normal"&&B!=="ligero")){try{localStorage.setItem("af:calidad",B)}catch{}B!==rt&&(rt=B,ye=0,ae&&(J=0,F()),_())}}function xt(){if(k){var B=document.
querySelector('.radio-control-volume-slider input[type="range"]');if(B){var U=Number(B.value)/(Number(B.max)||100);isFinite(U)&&(k.volume=Math.max(0,Math.min(1,U)))}var ce=document.querySelector(".radio-control-volume bu\
tton");if(ce){var ut=String(ce.getAttribute("aria-label")||ce.getAttribute("title")||"").toLowerCase();k.muted=!!ut&&!/^(silenciar|mute)/.test(ut)}}}function It(B){var U=B.closest&&B.closest(".dropdown");if(U){var ce=U.querySelector(
".dropdown-toggle"),ut=U.querySelector(".dropdown-menu");ce&&(ce.classList.remove("show"),ce.setAttribute("aria-expanded","false")),ut&&ut.classList.remove("show")}}var Xt={connecting:"Conectando con la radio…",buffering:"\
Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Ot(){var B=document.documentElement,U=ae&&z!=="tap";B.classList.toggle("af-son\
ando",U),B.classList.toggle("af-ocupado",U&&z!=="playing");var ce=document.querySelector(".radio-control-play-button");if(ce){var ut=U?"Pausar la radio":"Escuchar la radio",Yt=U?z==="playing"?"Detener":z==="offline"?"Sin\
 internet":z==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ce.getAttribute("data-af")!==Yt&&ce.setAttribute("data-af",Yt),ce.getAttribute("aria-label")!==ut&&(ce.setAttribute("aria-label",ut),ce.setAttribute(
"title",ut))}var Te=document.getElementById("af-estado"),Ut=document.querySelector(".radio-controls");if(!Te&&Ut&&(Te=L('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Ut.insertAdjacentElement("afterend",
Te)),Te){var Ve=ae?z==="reconnecting"?J>2?"Se cortó la señal · reconectando sola (intento "+J+")…":"Se cortó la señal · volviendo a conectar…":Xt[z]||"":"";Te.textContent!==Ve&&(Te.textContent=Ve),Te.hidden=!Ve}
var nt=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(nt&&nt.firstChild&&nt.firstChild.nodeType===3){var tt=rt==="ligero"?"Ahorra datos":"Calidad normal";nt.firstChild.nodeValue!==tt&&(nt.firstChild.
nodeValue=tt)}}function Wt(){document.addEventListener("click",function(U){var ce=U.target;if(!(!ce||!ce.closest)){if(ce.closest(".radio-control-play-button")){U.preventDefault(),U.stopImmediatePropagation(),Gt();return}
var ut=ce.closest(".radio-control-select-stream .dropdown-item");if(ut){U.preventDefault(),U.stopImmediatePropagation(),Ht(/ahorra|ligero|64\s?kbps|\.aac/i.test(ut.textContent||"")?"ligero":"normal"),It(ut),Ot();return}ce.
closest(".radio-control-volume button")&&setTimeout(xt,0)}},!0),document.addEventListener("input",function(U){U.target&&U.target.closest&&U.target.closest(".radio-control-volume-slider")&&xt()},!0),window.addEventListener(
"online",function(){ae&&z!=="playing"&&(J=Math.max(J,1),F())}),window.addEventListener("offline",function(){ae&&z!=="playing"&&(clearTimeout(Se),Se=0,N("offline"))});function B(){document.hidden||!ae||(z==="reconnecting"||
z==="offline"||k&&k.paused&&z!=="tap"||(z==="playing"||z==="buffering")&&Date.now()-Ie>r)&&(J=Math.max(J,1),F())}document.addEventListener("visibilitychange",B),window.addEventListener("pageshow",B),window.addEventListener(
"focus",B),wt.push(function(){Ot(),Re.actualizar()})}return{instalar:Wt,play:Vt,pause:Bt,toggle:Gt,pintar:Ot,ponerCalidad:Ht,estado:function(){return z},sonando:function(){return ae&&z!=="tap"},calidad:function(){return rt},
_audio:function(){return k},_intento:function(){return J},_forma:function(){return l()[0]}}})();function be(a){return String(a||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Re=(function(){var a="mediaSession"in navigator?navigator.mediaSession:null,r="",w=null,R=0;function I(){if(!a)return;function M(E,k){
try{a.setActionHandler(E,k)}catch{}}M("play",function(){K.play()}),M("pause",function(){K.pause()}),M("stop",function(){K.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(E){
M(E,null)})}function ie(){var M=Ce();return w&&(!M.title||w.at>Date.now()-3e4)&&(M={title:w.title||M.title,artist:w.artist||M.artist,art:w.art||M.art}),M}function te(){if(a){var M=ie(),E=be(M.title)||t.station,k=be(M.artist)||
(M.title?t.station:t.tagline),ae=M.art||t.logo,z=E+"|"+k+"|"+ae,J=a.metadata,ye=!!J&&J.title===E&&J.artist===k&&!!J.artwork&&J.artwork.length===6;if((z!==r||!ye)&&typeof window.MediaMetadata=="function")try{a.metadata=new window.
MediaMetadata({title:E,artist:k,album:t.station,artwork:[96,128,192,256,384,512].map(function(Se){return{src:ae,sizes:Se+"x"+Se}})}),r=z}catch{}try{a.playbackState=K.sonando()?"playing":K.estado()==="idle"?"none":"paused"}catch{}
clearTimeout(R),K.sonando()&&(R=setTimeout(re,2e4))}}function re(){!window.fetch||!K.sonando()||fetch("/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(function(M){return M.json()}).then(function(M){var E=M&&M.now_playing&&
M.now_playing.song;E&&(w={title:E.title||E.text||"",artist:E.artist||"",art:E.art||"",at:Date.now()})}).catch(function(){}).then(te)}return{manejar:I,actualizar:te,consultar:re}})();!d&&!A&&K.instalar(),window.__afRadio=
K;function Je(){var a=navigator.userAgent;return/iPhone|iPad|iPod/i.test(a)?"ios":/Android/i.test(a)?"android":"desktop"}var g='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="\
round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Y=(function(){var a=0;function r(M){var E=String(M.title||M.name||"").
trim();return M.type==="streamer"?/@/.test(E)||!E?"Programa en vivo":E:/pr[eé]dica/i.test(E)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(E)?"Adoración y ministración":/alabanza|coros/i.test(E)?"Alabanza y coros":
E}function w(M){return new Date(M).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function R(M){var E=new Date(M),k=new Date,ae=new Date(Date.now()+864e5);return E.
toDateString()===k.toDateString()?"Hoy":E.toDateString()===ae.toDateString()?"Mañana":E.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(z){return z.toUpperCase()})}function I(M){var E=[];return M.slice().
sort(function(k,ae){return k.start_timestamp-ae.start_timestamp}).forEach(function(k){var ae=k.start_timestamp*1e3,z=Math.ceil(k.end_timestamp/300)*3e5,J=r(k),ye=E[E.length-1];if(ye&&ye.n===J&&ae<=ye.f+6e4){ye.f=Math.max(
ye.f,z);return}E.push({n:J,a:ae,f:z,vivo:k.type==="streamer"})}),E}function ie(M){var E=document.getElementById("af-prog-lista"),k=Date.now(),ae="";E&&(E.textContent="",I(M).filter(function(z){return z.f>k}).forEach(function(z){
var J=z.a<=k+6e4,ye=J?"Ahora":R(z.a);if(ye!==ae){var Se=document.createElement("li");Se.className="af-dia",Se.textContent=ye,E.appendChild(Se),ae=ye}var qe=document.createElement("li"),We=document.createElement("b"),je=document.
createElement("span");if(qe.className="af-bloque"+(J?" on":"")+(z.vivo?" vivo":""),We.textContent=z.n,je.textContent=(J?"Hasta las ":w(z.a)+" a ")+w(z.f),qe.appendChild(We),qe.appendChild(je),J){var Ie=document.createElement(
"i");Ie.style.width=Math.min(100,Math.max(3,(k-z.a)/(z.f-z.a)*100))+"%",qe.appendChild(Ie)}E.appendChild(qe)}),E.children.length||te("Música cristiana las 24 horas."))}function te(M){var E=document.getElementById("af-pr\
og-lista");if(E){E.textContent="";var k=document.createElement("li");k.className="af-dia",k.textContent=M,E.appendChild(k)}}function re(){fe("af-prog"),!(Date.now()-a<6e4)&&(a||te("Buscando la programación…"),fetch("/\
api/station/"+t.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(M){return M.ok?M.json():Promise.reject()}).then(function(M){a=Date.now(),ie(M)}).catch(function(){a=0,te("No se pudo cargar la programación.\
 Ciérrala y vuelve a tocar.")}))}return{abrir:re}})(),Me='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Progra\
mación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';function H(){if(!(d||x||document.getElementById("af-hero"))){var a=document.querySelector("main")||document.querySelector(
".public-page")||document.body;if(p){Be(),setInterval(function(){K.pintar(),Re.actualizar()},1500);return}if(h){xa({CFG:t,letras:ta("chico"),donde:a,limpiarTitulo:be,movil:m});return}a.insertAdjacentElement("afterbegin",
L(Z)),document.body.appendChild(L(Me)),v&&document.getElementById("af-hero").appendChild(L('<a id="af-volver" href="/public/'+t.shortcode+'">Volver a la radio</a>')),document.body.appendChild(L(q)),document.body.appendChild(
L(ke)),document.body.appendChild(L(ze)),document.body.appendChild(L(it)),P||document.body.appendChild(L(Ye)),le.mount(document.getElementById("af-firetext")),me.mount(document.getElementById("af-viz-mount")),o||me.play();
var r=Je(),w=document.querySelector('.af-tab[data-tab="'+r+'"]'),R=document.querySelector('.af-pane[data-pane="'+r+'"]');if(w&&w.classList.add("active"),R&&R.classList.add("active"),Ne(),Be(),et(),!P&&location.hash==="#j\
uegos"&&location.hostname===t.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Qe.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.
pathname+location.search)}catch{}Y.abrir()}if(!P&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}b||fe("af-inst")}}}function Ce(){function a(R){var I=document.
querySelector(R);return I?(I.innerText||"").trim():""}var r=document.querySelector("img.album_art"),w=a(".now-playing-title");return w===D&&(w=""),{title:w,artist:a(".now-playing-artist"),art:r?r.src:""}}function Fe(){var a=Ce();
document.getElementById("af-np-art").src=a.art||"",document.getElementById("af-np-title").textContent=a.title||"—",document.getElementById("af-np-artist").textContent=a.artist||""}function Be(){Re.manejar(),Re.actualizar(),
K.pintar()}function fe(a){var r=document.getElementById(a);r&&(a==="af-np"&&(Fe(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Fe,1500)),r.classList.add("show"),document.body.style.overflow="h\
idden")}function Ee(a){var r=document.getElementById(a);r&&(r.classList.remove("show"),document.body.style.overflow="",a==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function Tt(){window.
__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),fe("af-inst")}function Ne(){document.addEventListener("click",function(a){var r=a.
target.closest&&a.target.closest("a.album-art");if(r){a.preventDefault(),fe("af-np");return}if(a.target.closest&&a.target.closest("#af-cta-install")){if(a.preventDefault(),P){ue(t.radioUrl+"#instalar");return}Tt();return}
if(a.target.closest&&a.target.closest("#af-cta-share")){a.preventDefault(),yt();return}if(a.target.closest&&a.target.closest("#af-cta-games")){if(a.preventDefault(),ne(t.webGames))return;if(P){ue(t.radioUrl+"#juegos");return}
Qe.open();return}if(a.target.closest&&a.target.closest("#af-cta-ministry")&&ne(t.webMinistry)){a.preventDefault();return}if(a.target.closest&&a.target.closest("#af-games-x")){a.preventDefault(),Qe.close(!0);return}if(a.target.
closest&&a.target.closest("#af-games-play")){a.preventDefault();var w=document.querySelector(".radio-control-play-button");w&&w.click(),setTimeout(Qe.sync,250);return}if(a.target.closest&&a.target.closest("#af-prog-chip")){
a.preventDefault(),Y.abrir();return}if(a.target.closest&&a.target.closest("#af-timer-chip")){a.preventDefault();var R=document.getElementById("af-timer-cancel");R&&(R.hidden=!ee.end),fe("af-timer");return}var I=a.target.
closest&&a.target.closest(".af-opt");if(I){De(parseInt(I.getAttribute("data-min"),10));return}if(a.target.closest&&a.target.closest("#af-timer-cancel")){oe(!1);return}var ie=a.target.getAttribute&&a.target.getAttribute("\
data-close");if(ie){Ee(ie);return}if(a.target.classList&&a.target.classList.contains("af-overlay")){Ee(a.target.id);return}var te=a.target.getAttribute&&a.target.getAttribute("data-tab");if(te){document.querySelectorAll(
".af-tab").forEach(function(M){M.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(M){M.classList.remove("active")}),a.target.classList.add("active");var re=document.querySelector('.af-p\
ane[data-pane="'+te+'"]');re&&re.classList.add("active")}}),document.addEventListener("keydown",function(a){a.key==="Escape"&&(Ee("af-np"),Ee("af-inst"),Ee("af-timer"))})}var Qe=(function(){var a=null,r=!1,w=0;function R(){
if(a){var te=Pe(),re=document.getElementById("af-games-play");re&&(re.classList.toggle("on",te),re.setAttribute("aria-label",te?"Pausar la radio":"Seguir la radio"));var M=Ce(),E=document.getElementById("af-games-np");E&&
(E.querySelector("span").textContent=te?"La radio sigue sonando":"La radio está en pausa",E.querySelector("b").textContent=M.title?M.title+(M.artist?" · "+M.artist:""):"")}}function I(){if(location.hostname!==t.officialHost){
location.href=t.radioUrl+"#juegos";return}if(a=a||document.getElementById("af-games"),!(!a||r)){var te=document.getElementById("af-games-frame");if(!te.firstChild){var re=document.createElement("iframe");re.src=t.gamesUrl,
re.title="Juegos del ministerio",re.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),re.setAttribute("allowfullscreen",""),te.appendChild(re)}a.hidden=!1,r=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}R(),clearInterval(w),w=setInterval(R,2e3)}}function ie(te){if(!(!a||!r)&&(a.hidden=!0,r=!1,document.documentElement.classList.remove("af-games-o\
pen"),clearInterval(w),w=0,te))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){r&&ie(!1)}),{open:I,close:ie,sync:R}})(),pt=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function gt(){for(var a=document.querySelectorAll(".radio-control-select-stream"),r=0;r<a.length;r++)for(var w=document.createTreeWalker(
a[r],NodeFilter.SHOW_TEXT,null),R;R=w.nextNode();){var I=(R.nodeValue||"").trim();if(I){for(var ie=0;ie<pt.length;ie++)if(pt[ie][0].test(I)){I!==pt[ie][1]&&(R.nodeValue=pt[ie][1]);break}}}}var bt=0;function vt(a){var r=document.
getElementById("af-toast");r&&(r.textContent=a,r.classList.add("show"),clearTimeout(bt),bt=setTimeout(function(){r.classList.remove("show")},3400))}function lt(){var a=t.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(t.shareUrl).then(function(){vt("Enlace copiado: "+a)},function(){vt("Comparte: "+a)}):vt("Comparte: "+a)}function yt(){var a={title:t.station,text:"Escucha "+t.
station+" en vivo, las 24 horas.",url:t.shareUrl};if(navigator.share){navigator.share(a).catch(function(r){(!r||r.name!=="AbortError")&&lt()});return}lt()}function ct(){var a=document.querySelector(".public-page .card .c\
ard-body.buttons");if(a){document.getElementById("af-next")||(a.insertAdjacentElement("afterbegin",L('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),Ge="",y()),document.getElementById("af-timer-chip")||
(a.appendChild(L('<button id="af-timer-chip" type="button">'+ve+"<span>Temporizador</span></button>")),Ke()),document.getElementById("af-prog-chip")||a.appendChild(L('<button id="af-prog-chip" type="button">'+g+"<span>Pr\
ogramación</span></button>"));var r=a.querySelector('a:not([href$=".pls"]) span');r&&r.textContent!=="Historial"&&(r.textContent="Historial")}}var Ge="";function y(){document.hidden||!window.fetch||fetch("/api/nowplayin\
g/"+t.shortcode,{cache:"no-store"}).then(function(a){return a.json()}).then(function(a){W.poner(a);var r=a&&!(a.live&&a.live.is_live)&&a.playing_next&&a.playing_next.song,w=document.getElementById("af-next");if(w){var R=r?
r.title?r.title+(r.artist?" · "+r.artist:""):r.text||"":"";R&&R!==Ge&&(w.querySelector("b").textContent=R,Ge=R),w.hidden=!R}}).catch(function(){})}var W=(function(){var a="";function r(w){var R=w&&w.live&&w.live.is_live,
I=R&&w.now_playing&&w.now_playing.song||{},ie=R&&!/@/.test(w.live.streamer_name||"")?be(w.live.streamer_name):"",te=R?be(I.title):"",re=R?be(I.artist):"";(/^en vivo\b/i.test(te)||te===t.station)&&(te="");var M=R?"v|"+ie+
"|"+te+"|"+re:"";if(M!==a){a=M,document.documentElement.classList.toggle("af-envivo",!!R);var E=document.querySelector("#af-live b"),k=document.getElementById("af-envivo"),ae=document.querySelector(".af-np-live b");if(E&&
(E.textContent=R?"EN VIVO AHORA":"AL AIRE · 24/7"),ae&&(ae.textContent=R?"EN VIVO AHORA":"AL AIRE"),k&&(k.textContent="",k.hidden=!R,R)){var z=document.createElement("b");z.textContent=te||"Estamos en vivo",k.appendChild(
z);var J=re||ie;if(J){var ye=document.createElement("span");ye.textContent="con "+J,k.appendChild(ye)}}document.title=R?"● En vivo: "+(te||ie||re||t.station):t.title}}return{poner:r}})();(function(){if(d||A||!window.fetch)
return;var a=Date.now(),r=!1;function w(){return!K.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function R(){r&&w()&&!document.hidden&&(r=!1,location.
reload())}function I(ie){if(!document.hidden){if(r){R();return}Date.now()-a<ie||(a=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(te){return te.ok?te.text():""}).then(function(te){var re=/__afVersion\s*=\s*["']([^"']+)["']/.
exec(te);re&&re[1]!==window.__afVersion&&(r=!0,R())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){I(20*6e4)}),window.addEventListener("pageshow",function(ie){I(ie.persisted?6e4:20*6e4)}),
window.__afMirarVersion=I})();var ee={end:0,iv:0};function Pe(){return K.sonando()}function pe(){for(var a=document.querySelectorAll("audio"),r=0;r<a.length;r++){var w=a[r];if(w.getAttribute("src")){var R=!w.paused;try{w.
pause()}catch{}w.removeAttribute("src");try{w.load()}catch{}R&&!K.sonando()&&K.play()}}}function He(){K.sonando()&&K.pause()}function Ae(a){return(a<10?"0":"")+a}function he(a){return a<60?a+" min":Math.floor(a/60)+" h"+
(a%60?" "+a%60:"")}function Ke(){var a=document.getElementById("af-timer-chip");if(a){var r=a.querySelector("span"),w=ee.end-Date.now();if(!ee.end||w<=0){r.textContent="Temporizador",a.classList.remove("on"),a.setAttribute(
"aria-label","Temporizador para apagar la radio");return}var R=Math.floor(w/6e4),I=Math.floor(w%6e4/1e3);r.textContent="Se apaga en "+R+":"+Ae(I),a.classList.add("on"),a.setAttribute("aria-label","La radio se apaga en "+
(R+1)+" minutos. Toca para cambiarlo")}}function ge(){if(ee.end&&Date.now()>=ee.end){oe(!0),He(),vt("La radio se apagó. ¡Que descanses!");return}Ke()}function De(a){a&&(ee.end=Date.now()+a*6e4,clearInterval(ee.iv),ee.iv=
setInterval(ge,1e3),Ke(),Ee("af-timer"),vt("La radio se apagará en "+he(a)+"."))}function oe(a){ee.end=0,clearInterval(ee.iv),ee.iv=0,Ke(),a||(Ee("af-timer"),vt("Temporizador quitado."))}function et(){gt(),ct();var a=!1,
r=new MutationObserver(function(){a||(a=!0,setTimeout(function(){a=!1,gt(),ct(),pe(),K.pintar(),Re.actualizar()},60))});r.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),
setInterval(y,3e4),window.addEventListener("pageshow",ge),window.addEventListener("focus",ge)}document.addEventListener("visibilitychange",function(){d||A||(document.hidden?(le.pause(),me.pause()):(le.play(),o||me.play(),
y(),ge()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",H):H()})();})();