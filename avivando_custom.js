/* AVIVANDO EL FUEGO · Radio · v30 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var gt=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function yt(){let a=document.createElement("canvas");a.width=1408,a.height=704;let o=a.getContext("2d");o.fillStyle="#fff";for(let b of gt)o.save(),o.translate(
b.x,b.y),o.scale(b.e,b.e),o.fill(new Path2D(b.d)),o.restore();return a}function it(a){return'<svg class="af-letras" viewBox="'+(a==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+a+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+gt.map(b=>'<path \
fill="url(#af-g-'+a+')" transform="translate('+b.x+" "+b.y+") scale("+b.e+')" d="'+b.d+'"/>').join("")+"</svg>"}var Va=a=>(a=Math.max(0,Math.round(a||0)),Math.floor(a/60)+":"+String(a%60).padStart(2,"0")),wt=a=>{let o=Math.max(1,Math.round(a/60));return o<60?o+" min":Math.floor(o/60)+" h"+(o%60?" "+o%60+" min":"")},rt=a=>String(a||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Gt=a=>a.charAt(0).toUpperCase()+a.slice(1),Wt=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Et=a=>Gt(Wt.reduce((o,[b,C])=>o.replace(b,C),a)),Mt=a=>a+(a===1?" canción":" canciones"),st=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],Zt=a=>{let o=st.find(([b])=>b.test(a));return o?o[1]:a},lt='<div class="cb-abre" data-abre role="group" aria-label="Tu mi\
crófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dejar cerrado</button></div>',ct='<button type="button" class="cb-llave" data-llave \
hidden><i></i><span><b></b><small></small></span></button>',Tt=a=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${a.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${a.sigue}</button>
        </div>`,At=a=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${a.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <p class="cb-luego" id="cb-m-luego"></p>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${a.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${a.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${a.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${a.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${a.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${a.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,St=a=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${a.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${a.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,kt=a=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${a.quitar}</button>
      <div class="cb-busca">${a.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${lt}${ct}</div>
  </div></div>`;function Ct(a){let{$:o,I:b,CFG:C,O:d,recordar:I,motor:E,limpiarTitulo:T,movil:v}=a,i="/api/station/"+C.shortcode+"/",f=t=>t.f?t.u||(t.u=URL.createObjectURL(t.f)):i+"file/"+t.id+"/play",h=(t,l,u)=>{let M=document.
createElement(t);return l&&(M.className=l),u!=null&&(M.textContent=u),t==="button"&&(M.type="button"),M},p=(t,l)=>{t.textContent!==l&&(t.textContent=l)},O=null,P,D,W,ee,fe,U,$,y=null,pe=!1,je=!1,Qe=1,he=0,ea=0,F=(d.fila||
[]).slice(),K=F.length?0:-1,ge=(t,l)=>(t==null?l:t)/100,de=(t,l,u)=>{let M=O.currentTime,V=t.gain,_=V.value;V.cancelScheduledValues(M),V.setValueAtTime(_,M),V.linearRampToValueAtTime(l,M+u)};function fa(t){O=t.ctx,P=t.G(
ge(d.volMus,60)),D=t.G(1),W=t.G(ge(d.volSep,80)),P.connect(D),[D,W].forEach(u=>{u.connect(t.maestro),u.connect(t.casa)});let l=(u,M)=>{let V=new Audio,_=t.G(M);V.preload="auto",O.createMediaElementSource(V).connect(_),_.
connect(u);try{V.load()}catch{}return{a:V,g:_,m:null,src:"",t:0,espera:!1}};ee=l(P,0),fe=l(P,0),U=l(W,1),$=l(t.casa,1),[ee,fe].forEach(u=>{u.a.addEventListener("timeupdate",()=>{u===y&&!u.a.loop&&!u.a.paused&&!pe&&ga()&&
u.a.duration>20&&u.a.duration-u.a.currentTime<1.4+.8&&ye(K+1)}),u.a.addEventListener("ended",()=>{u===y&&pa()}),u.a.addEventListener("error",()=>{u===y&&u.src&&u.m&&la(u)}),["playing","pause","waiting"].forEach(M=>u.a.addEventListener(
M,()=>{u===y&&(u.espera=M==="waiting",Ye())}))}),U.a.addEventListener("ended",()=>{he=0,Te()}),U.a.addEventListener("error",()=>{!he||!U.src||(he=0,Te(),w())}),$.a.addEventListener("ended",()=>ca())}let ga=()=>d.sola!==!1&&
!!F[K+1]&&!a.hablaLuego(),L=()=>!!(y&&y.m&&!y.a.paused&&!y.a.ended);function ye(t){let l=F[t];if(!l)return;E(),ca();let u=y===ee?fe:ee,M=y,V=L();clearTimeout(u.t),pe=je=!1,M&&(clearTimeout(M.t),de(M.g,0,V?1.4:.04),M.t=setTimeout(
()=>{M.a.pause(),M.m=null,_e()},V?1.4*1e3+80:60)),y=u,K=t,u.m=l,u.espera=!0;let _=f(l);u.src!==_||u.a.error?(u.src=_,u.a.src=_):u.a.currentTime>.2&&(u.a.currentTime=0),u.a.loop=Ie(),de(u.g,1,V?.5:.05);let R=u.a.play();R&&
R.catch(()=>{u===y&&Ye()}),S(),M||setTimeout(_e,1500)}let Ie=()=>!!d.repite&&!a.hablaLuego();function ze(){y&&(y.a.loop=Ie()),Ye()}function _e(){if(!O||!y)return;let t=y===ee?fe:ee,l=F[K+1];if(!l||!t.a.paused)return;let u=f(
l);t.src!==u&&(t.src=u,t.a.src=u)}function aa(){if(L()&&!pe){let t=y;clearTimeout(t.t),de(t.g,0,.12),t.t=setTimeout(()=>t.a.pause(),140);return}if(y&&y.m&&y.m===F[K]&&!y.a.ended&&!y.a.error){E(),clearTimeout(y.t),pe=!1,de(
y.g,1,.15);let t=y.a.play();t&&t.catch(()=>{}),Ye();return}ye(Math.max(K,0))}function Ge(){if(!L()||pe)return;let t=y;pe=!0,clearTimeout(t.t),de(t.g,0,3),t.t=setTimeout(()=>{t.a.pause(),t.m=null,pe=!1,F[K+1]&&K++,S(),a.sinMusica()},
3*1e3+60),Ye()}function pa(){if(ga()){ye(K+1);return}y.m=null,F[K+1]?K++:je=!0,S(),a.sinMusica()}function la(t){let l=t.m;if(t.m=null,t.src="",ma="«"+l.t+"» no se pudo tocar.",m=Date.now()+6e3,l.id&&w(),S(),a.hablaLuego()){
a.sinMusica();return}d.sola!==!1&&F[K+1]&&oe.e!=="cerrada"&&setTimeout(()=>{!L()&&F[K+1]&&ye(K+1)},900)}let ma="",m=0;function x(){if(ca(),L()){clearTimeout(y.t),pe=!1,de(y.g,0,.2);let t=y;t.t=setTimeout(()=>t.a.pause(),
230)}he&&(he=0,U.a.pause(),Te())}function N(t){if(!O)return;let l=Math.min(t&&d.baja!==!1?.18:1,he?.3:1);l!==Qe&&(D.gain.setTargetAtTime(l,O.currentTime,l<Qe?.09:.5),Qe=l);let u=ge(d.volSep,80)*(t&&d.baja!==!1?.5:1);u!==
me&&(W.gain.setTargetAtTime(u,O.currentTime,.1),me=u)}let me=-1,be=()=>{d.fila=F.filter(t=>t.id).slice(0,80).map(({id:t,t:l,a:u,s:M,art:V})=>({id:t,t:l,a:u,s:M,art:V})),I()};function Le(t){F.push(t),K<0?K=0:je&&!L()&&(K=
F.length-1,je=!1),be(),_e(),S()}function Re(t){for(let l of t){if(l.type&&!/^(audio|video)\//.test(l.type))continue;let u={f:l,t:T(l.name.replace(/\.[^.]+$/,""))||l.name,a:"De este equipo",s:0},M=new Audio;M.preload="met\
adata",M.onloadedmetadata=()=>{isFinite(M.duration)&&(u.s=M.duration,S()),M.removeAttribute("src")},M.src=f(u),Le(u)}}function we(t){let l=F[t];if(l){if(y&&y.m===l){let u=y;clearTimeout(u.t),pe=!1,de(u.g,0,.3),u.m=null,u.
t=setTimeout(()=>{u.a.pause(),L()||a.sinMusica()},320)}F.splice(t,1),l.u&&setTimeout(()=>URL.revokeObjectURL(l.u),800),(t<K||K>=F.length)&&(K=F.length?Math.max(K-1,0):-1),be(),S()}}function Xe(t,l){if(l<0||l>=F.length||l===
t)return;let u=F[K],[M]=F.splice(t,1);F.splice(l,0,M),K=F.indexOf(u),be(),_e(),ra()}let Ne=t=>Xe(t,t<K?K:K+1),ia=!1;function xa(t,l,u){if(t.button)return;t.preventDefault();let M=t.currentTarget,V=[...o("lista").children],
_=V.length>1?Math.abs(V[1].offsetTop-V[0].offsetTop):l.offsetHeight,R=t.clientY,J=u;ia=!0;try{M.setPointerCapture(t.pointerId)}catch{}l.classList.add("cb-lleva");let X=na=>{let Je=na.clientY-R;l.style.transform=`translat\
eY(${Je}px)`,J=Math.max(0,Math.min(V.length-1,u+Math.round(Je/_))),V.forEach((oa,va)=>{oa!==l&&(oa.style.transform=va>u&&va<=J?`translateY(${-_}px)`:va<u&&va>=J?`translateY(${_}px)`:"")})},Ce=()=>{M.removeEventListener("\
pointermove",X),ia=!1,J!==u?Xe(u,J):ra()};M.addEventListener("pointermove",X),M.addEventListener("pointerup",Ce,{once:!0}),M.addEventListener("pointercancel",Ce,{once:!0})}function ra(){if(ia)return;let t=o("lista");t.textContent=
"",F.forEach((u,M)=>{let V=h("li",M===K?"on":M<K?"ya":""),_=h("button","cb-mango"),R=h("button","cb-cancion"),J=h("button","cb-x"),X=h("span"),Ce=M===K?"Ahora":M===K+1?"Sigue":"";_.innerHTML=b.mango,_.setAttribute("aria-\
label","Mover «"+u.t+"»: arrastra, o usa las flechas"),_.onpointerdown=Je=>xa(Je,V,M),_.onkeydown=Je=>{let oa=Je.key==="ArrowUp"?-1:Je.key==="ArrowDown"?1:0;if(!oa)return;Je.preventDefault(),Xe(M,M+oa);let va=t.children[Math.
max(0,Math.min(F.length-1,M+oa))];va&&va.firstChild.focus()};let na=h("small","",[u.a,u.s?Va(u.s):""].filter(Boolean).join(" · "));if(Ce&&na.prepend(h("em","",Ce)),X.append(h("b","",u.t),na),R.append(X),R.setAttribute("\
aria-label","Tocar ya «"+u.t+"»"),R.onclick=()=>ye(M),J.innerHTML=b.quitar,J.setAttribute("aria-label","Quitar «"+u.t+"» de la fila"),J.onclick=()=>we(M),V.append(_,R),!Ce&&F.length>2){let Je=h("button","cb-luego-b",
"Que siga");Je.setAttribute("aria-label","Que «"+u.t+"» sea la que sigue"),Je.onclick=()=>Ne(M),V.append(Je)}V.append(J),t.appendChild(V)});let l=F.reduce((u,M)=>u+(M.s||0),0);o("m-cabeza").hidden=!F.length,p(o("m-tota\
l"),Mt(F.length)+(l?" · "+wt(l):""))}function Ye(){let t=F[K],l=L(),u=F[K+1];if(o("mini").hidden=!t||!(l||a.alAire()),o("plato").hidden=!t,o("m-vacia").hidden=!!t,!t)return;p(o("m-que"),t.t),p(o("m-quien"),Date.now()<m?
ma:l&&y.espera?"Cargando…":pe?"Bajando…":t.a||"De la radio");let M=o("m-foto"),V=t.art||"/static/img/generic_song.jpg";M.dataset.de!==V&&(M.dataset.de=V,M.src=V);let _=o("m-play"),R=l&&!pe;_.dataset.va!==String(R)&&(_.
dataset.va=String(R),_.firstChild.innerHTML=R?b.pausa:b.play,p(_.lastChild,R?"Pausa":"Tocar")),o("m-sigue").disabled=!F[K+1],o("m-parar").disabled=!R,o("m-repite").setAttribute("aria-pressed",String(!!d.repite));let J=a.
hablaLuego()?"Al terminar se abre tu micrófono":d.repite?"Se repite hasta que la pares":u?d.sola===!1?"Al terminar se detiene. Después: "+u.t:"Sigue: "+u.t:"No hay otra después";p(o("m-luego"),J);let X=o("mini-play");
X.dataset.va!==String(R)&&(X.dataset.va=String(R),X.innerHTML=R?b.pausa:b.play,X.setAttribute("aria-label",R?"Pausar la música":"Tocar la música")),o("mini-otra").disabled=!u,p(o("mini-que"),t.t),ae=J,Ee()}let S=()=>{ra(),
Ye()},Y=!1,ae="",Ve=()=>L()&&isFinite(y.a.duration)?Math.max(0,y.a.duration-y.a.currentTime):0;function Ee(){let t=F[K];if(t){let l=y&&y.m===t?y.a:null,u=l&&isFinite(l.duration)&&l.duration?l.duration:t.s||0,M=l?l.currentTime:
0,V=o("m-avance");Y||(V.value=u?Math.round(M/u*1e3):0,p(o("m-va"),Va(M)),p(o("m-falta"),"-"+Va(u-M))),V.disabled=!l,p(o("mini-luego"),(L()?"Quedan "+Va(u-M):"En pausa")+" · "+ae),o("m-falta").dataset.tono=L()&&!d.repite&&
u-M<20?"ojo":""}if(he){let l=o("pads").querySelector("[aria-pressed=true]"),u=U.a;l&&u.duration&&(l.querySelector("i").style.transform=`scaleX(${u.currentTime/u.duration})`,p(l.querySelector("small"),"Quedan "+Math.ceil(
u.duration-u.currentTime)+" s"))}}setInterval(Ee,250);let Me=new Map,ke=()=>(d.sep||[]).slice(0,12);function Te(){let t=o("pads"),l=ke();t.textContent="",l.forEach((u,M)=>{let V=h("button","cb-pad");V.dataset.k=u.k||"",V.
setAttribute("aria-pressed",String(he===u.id)),V.append(h("i"),h("b","",u.t),h("small","",[u.a,u.s?Math.round(u.s)+" s":""].filter(Boolean).join(" · "))),M<9&&!v&&V.append(h("kbd","",String(M+1))),V.onclick=()=>ta(u),t.
appendChild(V)}),o("s-volumen").hidden=!l.length,p(o("s-nota"),l.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":oe.e==="cerrada"?"Entra al panel en este navegador para traer los separadore\
s de la radio.":oe.e==="lista"?"Elige los que quieras tener a mano.":oe.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function ta(t){if(E(),clearTimeout(
U.t),he===t.id){he=0,de(U.g,0,.25),U.t=setTimeout(()=>U.a.pause(),270),Te();return}he=t.id,U.g.gain.cancelScheduledValues(0),U.g.gain.value=1,U.src=Me.get(t.id)||f(t),U.a.src=U.src;let l=U.a.play();l&&l.catch(()=>{}),Te(),
setTimeout(Be,400)}let ve=!1;async function Be(){if(!(ve||oe.e!=="lista")){ve=!0;for(let t of ke())if(!Me.has(t.id))try{let l=await fetch(f(t));l.ok&&Me.set(t.id,URL.createObjectURL(await l.blob()))}catch{}ve=!1}}let oe={
e:"nada",todas:[],grupos:[],p:null},We=async t=>{let l=await fetch(i+t,{headers:{Accept:"application/json"}});if(l.status===401||l.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!l.ok)throw new Error(
String(l.status));return l.json()},n=t=>{let l=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(t||"");if(!l)return{t:T(t)||"Separador",a:"",k:""};let u=rt(l[2]);return{t:Et(l[3]),a:Et(l[1]),k:/fuego/.test(u)?"fuego":/adorac/.test(
u)?"adoracion":/alabanza/.test(u)?"alabanza":""}};function s(){return oe.e==="cargando"||oe.e==="lista"?oe.p:(oe.e="cargando",He(),oe.p=Promise.all([We("files"),We("playlists").catch(()=>[])]).then(([t,l])=>{let u=new Set(
l.filter(_=>_.is_enabled).map(_=>_.id)),M=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});oe.todas=(Array.isArray(t)?t:t.rows||[]).map(_=>{let R=[...new Set((_.playlists||[]).filter(na=>!u.size||u.has(na.id)).map(
na=>Zt(na.name)))],J=R.includes("Separadores")?n(_.title):null,X=J?J.t:T(_.title)||String(_.path||"").split("/").pop().replace(/\.[^.]+$/,""),Ce=J?J.a:T(_.artist)||"";return{id:_.id,t:X,a:Ce,s:_.length||0,art:_.art?String(
_.art).replace(/^https?:\/\/[^/]+/,""):"",g:R,k:J?J.k:"",n:J?_.artist||"":X,q:rt([X,Ce,_.title,_.artist,_.album].concat(R).join(" "))}}).sort((_,R)=>M.compare(_.n,R.n));let V=new Map;oe.todas.forEach(_=>_.g.forEach(R=>V.
set(R,(V.get(R)||0)+1))),oe.grupos=st.map(_=>_[1]).filter(_=>V.has(_)).concat([...V.keys()].filter(_=>!st.some(R=>R[1]===_))).map(_=>[_,V.get(_)]),oe.e="lista",d.sep||(d.sep=oe.todas.filter(_=>_.g.includes("Separadores")).
slice(0,8).map(B),I())}).catch(t=>{oe.e=t.cerrada?"cerrada":"error"}).then(()=>{He(),Te()}))}function w(){We("playlists").catch(t=>{t.cerrada&&(oe.e="cerrada",Te(),a.alAire()||ie("fila"))})}let z=()=>{(oe.e==="cerrada"||
oe.e==="error")&&(oe.e="nada",s())};document.addEventListener("visibilitychange",()=>{!document.hidden&&oe.e==="cerrada"&&z()});let B=({id:t,t:l,a:u,s:M,k:V})=>({id:t,t:l,a:u,s:M,k:V}),se=()=>{try{return document.activeElement.
matches("button:focus-visible, a:focus-visible")}catch{return!1}},ne="fila",re="",A="",j=80,k=null;function ie(t){ne=t,re=t==="sep"?"Separadores":"",A="",j=80,o("busca").value="",o("bib").hidden&&(k=se()?document.activeElement:
null),p(o("bib-t"),t==="sep"?"Elige tus separadores":"Canciones de la radio"),o("bib").hidden=!1,a.tapar(!0),o("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}z(),s(),He(),o(v?"bib-x":"busca").focus({
preventScroll:!0})}let Q=0;function te(t){if(!o("bib").hidden&&(ca(),o("bib").hidden=!0,a.tapar(!1),k?k.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!t))try{history.state&&history.state.
afBib&&(Q++,history.back())}catch{}}let ce=()=>Q?(Q--,!0):o("bib").hidden?!1:(te(!0),!0),Ae=t=>ne==="sep"?ke().some(l=>l.id===t.id):F.some(l=>l.id===t.id);function Oe(t,l){let u=Ae(l);t.classList.toggle("on",u);let M=t.querySelector(
".cb-signo");M.innerHTML=u?b.bien:b.mas,t.querySelector(".cb-cancion").setAttribute("aria-label",(ne==="sep"?u?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+l.t+"»")}function Se(t){let l=h("li"),u=h("button","cb-redondo\
 cb-oir"),M=h("button","cb-cancion"),V=h("span");return l.dataset.id=t.id,u.innerHTML=ea===t.id?b.pausa:b.play,u.setAttribute("aria-label","Oír antes «"+t.t+"», solo tú"),u.onclick=()=>wa(t),V.append(h("b","",t.t),h(
"small","",[t.a,Va(t.s)].filter(Boolean).join(" · "))),M.append(V,h("i","cb-signo")),M.onclick=()=>{if(ne==="fila")Le({id:t.id,t:t.t,a:t.a,s:t.s,art:t.art});else if(Ae(t))d.sep=ke().filter(_=>_.id!==t.id),I(),Te();else if(ke().
length>=12){p(o("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else d.sep=ke().concat([B(t)]),I(),Te(),Be();Oe(l,t),De()},l.append(u,M),Oe(l,t),l}function De(){let t=F.length,l=F.reduce((u,M)=>u+(M.s||0),0);
p(o("bib-cuenta"),oe.e!=="lista"?"":ne==="sep"?ke().length+" de 12 a mano":t?"En tu fila: "+Mt(t)+" · "+wt(l):"Toca una canción para agregarla")}function He(){if(o("bib").hidden)return;let t=o("canciones"),l=o("bib-dic\
e"),u=o("grupos"),M=oe.e==="lista";if(t.textContent="",l.textContent="",u.textContent="",o("busca").disabled=!M,De(),!M){let R=h("p","",oe.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al\
 panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":oe.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(l.appendChild(
R),oe.e==="cerrada"){let J=h("a","cb-fuerte","Entrar al panel");J.href="/login",J.target="_blank",J.rel="noopener",l.appendChild(J)}if(oe.e!=="cargando"){let J=h("button","cb-suave",oe.e==="cerrada"?"Ya entré":"Intentar\
 otra vez");J.onclick=()=>{z()},l.appendChild(J)}return}[["",oe.todas.length]].concat(oe.grupos).forEach(([R,J])=>{let X=h("button","",(R||"Todas")+" "+J);X.setAttribute("aria-pressed",String(R===re)),X.onclick=()=>{re=R,
j=80,He(),t.scrollTop=0},u.appendChild(X)});let V=rt(A).split(/\s+/).filter(Boolean),_=oe.todas.filter(R=>(!re||R.g.includes(re))&&V.every(J=>R.q.includes(J)));_.length||l.appendChild(h("p","",A?`No encuentro «${A}»${re?
" en "+re:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),_.slice(0,j).forEach(R=>t.appendChild(Se(R))),t.dataset.hay=String(_.length>j)}o("canciones").addEventListener("scroll",t=>{let l=t.currentTarget;if(l.
dataset.hay==="true"&&l.scrollTop+l.clientHeight>l.scrollHeight-500){let u=l.scrollTop;j+=80,He(),l.scrollTop=u}},{passive:!0});function ya(){o("canciones").querySelectorAll("li").forEach(t=>{let l=Number(t.dataset.id)===
ea;t.firstChild.innerHTML=l?b.pausa:b.play,t.firstChild.classList.toggle("on",l)})}function wa(t){if(E(),ea===t.id){ca();return}ea=t.id,$.src=f(t),$.a.src=$.src;let l=$.a.play();l&&l.catch(()=>{}),ya(),p(o("bib-cuenta"),
a.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+t.t+"». Esto no sale al aire.")}function ca(){ea&&(ea=0,$.a.pause(),ya(),De())}o("m-vol").value=d.volMus==null?60:d.volMus,o("s-\
vol").value=d.volSep==null?80:d.volSep,o("m-baja").checked=d.baja!==!1,o("m-sola").checked=d.sola!==!1,o("m-play").onclick=aa,o("m-sigue").onclick=()=>ye(K+1),o("m-parar").onclick=Ge,o("m-repite").onclick=()=>{d.repite=!d.
repite,I(),ze()},o("mini-play").onclick=aa,o("mini-otra").onclick=()=>ye(K+1),o("mini-ver").onclick=()=>a.ver("musica"),o("m-vol").oninput=t=>{d.volMus=Number(t.target.value),I(),O&&P.gain.setTargetAtTime(d.volMus/100,O.
currentTime,.03)},o("s-vol").oninput=t=>{d.volSep=Number(t.target.value),I()},o("m-baja").onchange=t=>{d.baja=t.target.checked,I()},o("m-sola").onchange=t=>{d.sola=t.target.checked,I(),Ye()},o("m-avance").oninput=t=>{let l=y&&
y.a;if(!l||!isFinite(l.duration))return;Y=!0;let u=Number(t.target.value)/1e3*l.duration;p(o("m-va"),Va(u)),p(o("m-falta"),"-"+Va(l.duration-u))},o("m-avance").onchange=t=>{let l=y&&y.a;Y=!1,l&&isFinite(l.duration)&&(l.currentTime=
Math.min(Number(t.target.value)/1e3*l.duration,l.duration-1))},o("m-vaciar").onclick=()=>{let t=L()?y.m:null;for(let l=F.length-1;l>=0;l--)F[l]!==t&&we(l);t||(K=-1,S())},o("m-radio").onclick=()=>ie("fila"),o("s-elige").onclick=
()=>ie("sep"),o("archivos").onchange=t=>{Re(t.target.files),t.target.value=""},o("bib-x").onclick=o("bib-listo").onclick=()=>te(),o("bib").addEventListener("click",t=>{t.target.id==="cb-bib"&&te()});let Ta=0;o("busca").oninput=
t=>{clearTimeout(Ta);let l=t.target.value.trim();Ta=setTimeout(()=>{A=l,j=80,He(),o("canciones").scrollTop=0},120)},o("busca").onkeydown=t=>{t.key==="Enter"&&t.target.blur()},o("m-foto").onerror=t=>{let l=t.target;l.src.
indexOf("generic_song")<0&&(l.src="/static/img/generic_song.jpg")};function Ea(t){if(!o("bib").hidden)return t.key==="Escape"?(te(),!0):!1;if(t.key===" "&&F.length&&!se())return t.preventDefault(),document.activeElement&&
document.activeElement.blur(),aa(),!0;let l=/^[1-9]$/.test(t.key)?ke()[Number(t.key)-1]:null;return l?(ta(l),!0):!1}return S(),Te(),setTimeout(s,700),{conectar:fa,nivelar:N,callar:x,alDia:ze,queda:Ve,precargar:Be,tecla:Ea,
atras:ce,cerrar:te,abierta:()=>!o("bib").hidden,cancion:()=>L()&&!pe?y.m:null,separador:()=>he,_:()=>({lista:F.map(t=>t.t),i:K,suena:L(),bib:oe.e,todas:oe.todas.length,va:y?y.a.currentTime:0,nivel:Qe,guardados:Me.size,plato:y===
ee?"A":y===fe?"B":""})}}var Lt=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],qt=[["rafaga","Ráfaga","Cambiar de tema","fuego"],["golpe","Golpe","Un titular","fuego"],["subida","Subida","Crear expectativa","fuego"],
["redoble","Redoble","Antes de anunciar","alabanza"],["aplausos","Aplausos","Celebrar","alabanza"],["campana","Campana","Llamar la atención","adoracion"],["destello","Destello","Algo bonito","adoracion"],["shofar","Shof\
ar","Llamar a orar","alabanza"]],Xt=["Suave","Normal","Fuerte"],jt=a=>`
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2><i class="cb-nota-i">${a.efecto}</i>Efectos</h2>
        <div class="cb-lados" role="group" aria-label="Qué efectos ver"><button type="button" data-lado="voz" aria-pressed="true">Tu voz</button><button type="button" data-lado="sonidos" aria-pressed="false">Sonidos</but\
ton></div>
        <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" \
hidden>Sacar al aire</button></div>
        <div data-zona="voz">
        <h3 id="cb-e-voz">Tu voz</h3>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Lt.map(([o,b,C])=>`<button type="button" data-voz="${o}" aria-pressed="false"><b>${b}</b><small>${C}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${Xt.map((o,b)=>`<button type="button" data-fuerza="${b}" aria-pressed="false">${o}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
        </div><div data-zona="sonidos">
        <h3 id="cb-e-son">Sonidos</h3>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son">${qt.map(([o,b,C,d])=>`<button type="button" class="cb-pad" data-sonido="${o}" data-k="${d}" aria-pressed="false"><i></i><b>${b}</b>\
<small>${C}</small></button>`).join("")}</div>
        <label class="cb-volumen">${a.bocina}<input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los sonidos"></label></div>
      </section>`,Yt=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,ut=new WeakMap;async function xt(a){if(!ut.has(a)){let o=URL.createObjectURL(new Blob([Yt],{type:"text/javas\
cript"}));ut.set(a,a.audioWorklet.addModule(o).finally(()=>URL.revokeObjectURL(o)))}return await ut.get(a),new AudioWorkletNode(a,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Jt(a,o){let b=Math.
round(o*a.sampleRate),C=a.createBuffer(2,b,a.sampleRate);for(let d=0;d<2;d++){let I=C.getChannelData(d),E=0;for(let T=0;T<b;T++){let v=T/b,i=.5*Math.pow(1-v,1.5)+.05;E+=(Math.random()*2-1-E)*i,I[T]=E/Math.sqrt(i)*Math.pow(
10,-3*v)*Math.min(1,T/500)}}return C}function Kt(a){let o=a.sampleRate*3,b=a.createBuffer(1,o,a.sampleRate),C=b.getChannelData(0);for(let d=0;d<o;d++)C[d]=(Math.random()*2-1)*.1;for(let d=0;d<46;d++){let I=Math.floor(Math.
random()*(o-300)),E=Math.pow(Math.random(),3)*1.6+.25;for(let T=0;T<120;T++)C[I+T]+=(Math.random()*2-1)*E*Math.exp(-T/16)}return b}var en=a=>{let o=new Float32Array(1025);for(let b=0;b<1025;b++)o[b]=Math.tanh(a*(b/512-1))/
Math.tanh(a);return o};function an(a,o,b,C){let d=P=>{let D=a.createGain();return D.gain.value=P,D},I=d(1),E=d(1),T=[],v=(P,D,W,ee)=>{let fe=a.createBiquadFilter();return fe.type=P,fe.frequency.value=D,W!=null&&(fe.Q.value=
W),ee!=null&&(fe.gain.value=ee),fe},i=(...P)=>{P.reduce((D,W)=>(D.connect(W),W))},f=(P,D)=>{let W=a.createDynamicsCompressor();return W.threshold.value=P,W.knee.value=10,W.ratio.value=D,W.attack.value=.004,W.release.value=
.16,W},h=P=>{let D=a.createWaveShaper();return D.curve=en(P),D.oversample="2x",D},p=!1,O=.06;if(o==="locutor")i(I,v("lowshelf",160,null,[3,5,7][b]),v("peaking",390,1,[-2,-3,-4][b]),v("peaking",3300,.9,[2.5,4,5.5][b]),v("\
highshelf",9500,null,[1,2,3][b]),f(-30,4),d([.8,.72,.64][b]),E);else if(o==="templo"){p=!0,O=3.2;let P=a.createDelay(.1),D=a.createConvolver();P.delayTime.value=.022,D.buffer=Jt(a,3),i(I,P,v("highpass",220),v("lowpass",5200),
D,d([.45,.85,1.5][b]),E)}else if(o==="eco"){p=!0,O=4;let P=a.createDelay(1),D=d([.3,.42,.55][b]),W=v("lowpass",3200),ee=v("highpass",240);P.delayTime.value=.33,i(I,W,ee,P,d([.34,.5,.68][b]),E),P.connect(D),D.connect(W)}else if(o===
"telefono")i(I,v("highpass",430),v("highpass",430),v("lowpass",3e3),v("lowpass",3e3),v("peaking",1700,1,5),f(-26,6),d([1.4,2.2,3.4][b]),h([1.2,2,3.2][b]),d([.66,.39,.26][b]),E);else if(o==="antigua"){let P=a.createDelay(
.05),D=a.createOscillator(),W=d(5e-4),ee=a.createBufferSource(),fe=d([.1,.17,.28][b]),U=v("highpass",520);P.delayTime.value=.008,D.frequency.value=.9,D.connect(W),W.connect(P.delayTime),D.start(),ee.buffer=Kt(a),ee.loop=
!0,ee.start(),i(I,f(-28,5),d([1.8,2.8,4.4][b]),h([1.6,2.6,4][b]),P,U,v("highpass",520),v("lowpass",2500),v("lowpass",2500),v("peaking",1150,1.1,4),d([.56,.4,.31][b]),E),ee.connect(fe),fe.connect(U),T.push(D,ee)}else o===
"profunda"&&(C.parameters.get("r").value=[.87,.8,.73][b],i(I,C,v("lowshelf",170,null,3),v("peaking",2600,.8,3),d(.8),E),O=.08);return{e:I,s:E,seco:p,cola:O,quitar:()=>{T.forEach(P=>{try{P.stop()}catch{}});try{E.disconnect(),
o==="profunda"&&C.disconnect()}catch{}}}}var qe=44100,Sa=Math.PI*2,ua=()=>Math.random()*2-1,Ia=a=>[new Float32Array(Math.round(a*qe)),new Float32Array(Math.round(a*qe))],da=a=>{let o=0,b=0;return(C,d)=>{let I=2*Math.sin(
Math.PI*Math.min(d,9500)/qe);o+=I*b;let E=C-o-a*b;return b+=I*E,[o,b,E]}};function za(a,o,b){return a.forEach((C,d)=>{let I=new Float32Array(C.length);[1557,1617,1491,1422,1277,1356].forEach(E=>{E+=d*23;let T=new Float32Array(
E),v=0,i=0;for(let f=0;f<C.length;f++){let h=T[v];i+=(h-i)*.62,T[v]=C[f]*.5+i*b,I[f]+=h,++v>=E&&(v=0)}}),[225,556].forEach(E=>{E+=d*23;let T=new Float32Array(E),v=0;for(let i=0;i<I.length;i++){let f=T[v],h=f-I[i]*.5;T[v]=
I[i]+h*.5,I[i]=h,++v>=E&&(v=0)}});for(let E=0;E<C.length;E++)C[E]+=I[E]*o}),a}var tn={rafaga(){let a=Ia(1.5),o=qe*1.05,b=da(.35),C=da(.7);for(let d=0;d<o;d++){let I=d/o,E=Math.pow(Math.sin(Math.PI*Math.pow(I,.8)),2.2),T=170*
Math.pow(11,Math.sin(Math.PI*Math.pow(I,.9))),v=(b(ua(),T)[1]*.8+C(ua(),T*.35)[1]*.7)*E,i=I;a[0][d]+=v*Math.cos(i*Math.PI/2),a[1][d]+=v*Math.sin(i*Math.PI/2)}return za(a,.12,.7)},golpe(){let a=Ia(3),o=da(.9),b=0;for(let C=0;C<
a[0].length;C++){let d=C/qe;b+=Sa*(36+120*Math.exp(-d*22))/qe;let I=Math.tanh(2.2*Math.sin(b)*Math.exp(-d*2.6))*.8+o(ua()*Math.exp(-d*26),1700)[0]*.9+ua()*Math.exp(-d*320)*.5;a[0][C]=a[1][C]=I*Math.min(1,C/40)}return za(
a,.17,.86)},subida(){let a=Ia(3.6),o=qe*2.7,b=da(.3),C=da(.3),d=[0,0,0,0];for(let I=0;I<o;I++){let E=I/o,T=Math.pow(E,1.15)*(.35+.65*E)*Math.min(1,(o-I)/260),v=220*Math.pow(26,E),i=0;d.forEach((h,p)=>{d[p]=(d[p]+98*Math.
pow(4,E)*[1,1.006,1.5,2.01][p]/qe)%1,i+=d[p]*2-1});let f=i*.07*(1+.5*Math.sin(Sa*9*E*E*2.7));a[0][I]=(b(ua(),v)[1]*.6+f)*T,a[1][I]=(C(ua(),v*1.05)[1]*.6+f)*T}return za(a,.16,.84)},campana(){let a=Ia(4.6),o=392;[[.5,.55,.55],
[1,.8,.9],[1.183,.6,1.1],[1.506,.35,1.4],[2,1,1.5],[2.514,.35,2.4],[2.662,.3,2.6],[3.011,.4,3],[4.166,.28,4.2],[5.43,.2,6],[6.79,.13,8]].forEach(([C,d,I],E)=>{let T=Sa*o*C/qe,v=Sa*(o*C+.35+E*.17)/qe;for(let i=0;i<a[0].length;i++){
let f=d*Math.exp(-i/qe*I)*Math.min(1,i/60);a[0][i]+=Math.sin(T*i)*f,a[1][i]+=(Math.sin(T*i)*.5+Math.sin(v*i)*.5)*f}});let b=da(.8);for(let C=0;C<1500;C++){let d=b(ua(),3400)[1]*Math.exp(-C/260)*.9;a[0][C]+=d,a[1][C]+=d}return za(
a,.12,.86)},destello(){let a=Ia(3);return[0,2,4,7,9,12,14,16,19,21,24].forEach((o,b)=>{let C=1046.5*Math.pow(2,o/12),d=Math.round(qe*(.02+b*.058)),I=.5+.42*Math.sin(b*2.1),E=.55+.45*b/10;for(let T=0;T<qe*1.5;T++){let v=d+
T;if(v>=a[0].length)break;let i=T/qe,f=E*Math.min(1,T/50)*(Math.sin(Sa*C*i)*Math.exp(-i*4.5)+.3*Math.sin(Sa*C*2.76*i)*Math.exp(-i*11));a[0][v]+=f*(1-I),a[1][v]+=f*I}}),za(a,.22,.86)},redoble(){let a=Ia(4.8),o=2.7,b=(T,v,i)=>{
let f=da(.9),h=da(1.1),p=.5+ua()*.1;for(let O=0,P=Math.round(T*qe);O<qe*i&&P<a[0].length;O++,P++){let D=O/qe,W=ua(),ee=v*(f(W,3300)[1]*.55*Math.exp(-D*34)+h(W,1500)[1]*.35*Math.exp(-D*48)+Math.sin(Sa*(185+90*Math.exp(-D*
90))*D)*.55*Math.exp(-D*30));a[0][P]+=ee*(1-p)*1.4,a[1][P]+=ee*p*1.4}};for(let T=0,v=0;T<o;v++)b(T,(.42+.95*Math.pow(T/o,1.5))*(v%2?.86:1)*(.9+Math.random()*.2),.14),T+=.0405+ua()*.003;b(o,1.5,.3);let C=da(.7),d=da(.7),I=0,
E=[3127,4210,5383,6271,7649,8843];for(let T=0,v=Math.round(o*qe);v<a[0].length;T++,v++){let i=T/qe,f=Math.exp(-i*2.3)*Math.min(1,T/30);I+=Sa*(45+110*Math.exp(-i*30))/qe;let h=0;E.forEach((O,P)=>{h+=Math.sin(Sa*O*i+2.4*Math.
sin(Sa*O*.37*i+P))});let p=Math.sin(I)*Math.exp(-i*9)*1.1;a[0][v]+=p+f*(C(ua(),5600)[1]*.42+h*.03),a[1][v]+=p+f*(d(ua(),6e3)[1]*.42+h*.03)}return za(a,.09,.78)},aplausos(){let a=Ia(5.4),o=[];for(let b=0;b<34;b++){let C=650+
Math.pow(Math.random(),1.4)*1700,d=da(.45+Math.random()*.5),I=da(1.2),E=da(1.3),T=1150,v=new Float32Array(T),i=110+Math.random()*190,f=0;for(let h=0;h<T;h++){let p=ua();v[h]=E(I(d(p,C)[1]+p*.05,4200)[0],4600)[0]*Math.exp(
-h/i)*Math.min(1,h/12),f=Math.max(f,Math.abs(v[h]))}o.push(v.map(h=>h/f))}for(let b=0;b<58;b++){let C=.17+Math.random()*.11,d=o[b%34],I=Math.random(),E=.16+.55*Math.pow(1-I,2.4),T=Math.random(),v=3.1+Math.random()*1.9;for(let i=.02+
Math.pow(Math.random(),1.5)*.55;i<v;i+=C*(1+ua()*.13)){let f=E*(.7+Math.random()*.45)*Math.min(1,(v-i)/1.1+.12),h=Math.round(i*qe),p=Math.round(T*14);for(let O=0;O<1150;O++){let P=h+O;if(P+14>=a[0].length)break;a[0][P+p]+=
d[O]*f*(1-T*.75),a[1][P+14-p]+=d[O]*f*(.25+T*.75)}}}return za(a,.1,.8)},shofar(){let a=Ia(4.4),o=qe*3.5,b=da(.55),C=da(.7),d=da(.6),I=new Float32Array(1),E=0,T=0,v=0;for(let i=0;i<o;i++){let f=i/qe,h=1/(1+Math.exp(-(f-.78)*
60)),p=f>3.12?Math.pow((f-3.12)/.38,2)*.1:0;T+=Sa*5.1/qe,v+=(ua()-v)*.0012;let O=311*(1-.13*Math.exp(-f*26))*(1+h*.4983)*(1+p)*(1+v*.22+.0045*Math.sin(T)*Math.min(1,Math.max(0,f-1.4))),P=Math.min(1,f/.07)*(f<.78?.62:.66+
.34*Math.min(1,(f-.78)/1.3))*(1-.5*Math.exp(-Math.pow((f-.78)/.025,2)))*Math.min(1,(3.5-f)/.1);E+=Sa*O/qe;let D=0;for(let fe=1;fe<=15&&fe*O<9e3;fe++)D+=Math.sin(E*fe)*Math.exp(-(fe-1)*(.62-.36*P))*(fe===1?.7:1);let W=Math.
tanh(D*.9)*P;I[0]=W;let ee=W*.45+b(W,980)[1]*.42+C(W,2150)[1]*.22+d(ua(),1500)[1]*.035*P;a[0][i]=ee,a[1][i]=ee}return za(a,.17,.88)}},nn={rafaga:.13,golpe:.2,subida:.13,campana:.13,destello:.1,redoble:.13,aplausos:.14,shofar:.15};
function on(a,o){let b=tn[o](),C=0,d=0,I=Math.round(qe*.3);b.forEach(i=>{let f=0;for(let h=0;h<i.length;h++){let p=i[h];C=Math.max(C,Math.abs(p)),f+=p*p-(h>=I?i[h-I]*i[h-I]:0),d=Math.max(d,f/I)}});let E=Math.min(nn[o]/Math.
sqrt(d),.95/C),T=a.createBuffer(2,b[0].length,qe),v=b[0].length;return b.forEach((i,f)=>{let h=T.getChannelData(f);for(let p=0;p<v;p++)h[p]=i[p]*E*Math.min(1,(v-p)/4e3)}),T}function Dt({$:a,O:o,recordar:b,motor:C,pintar:d,
yo:I}){let E=null,T,v,i,f,h,p,O=!1,P=0,D=!1,W="",ee=null,fe=0,U={id:o.voz==="locutor"?"locutor":"natural",rama:null,grave:null},$={id:"natural",rama:null,grave:null},y=()=>O?$:U,pe=new Map,je=(m,x)=>a("p-efectos").querySelectorAll(
m).forEach(x),Qe=m=>{let x=(o.fuerza||{})[m];return x==null?1:x},he=(m,x,N)=>{let me=E.currentTime,be=m.gain,Le=be.value;be.cancelScheduledValues(me),be.setValueAtTime(Le,me),be.linearRampToValueAtTime(x,me+N)};function ea(m){
return E=m.ctx,T=m.G,v=T(1),U.seco=T(1),U.sale=T(1),i=T((o.volEfe==null?80:o.volEfe)/100),f=T(1),h=T(1),p=T(1),$.seco=T(1),$.sale=T(0),v.connect(U.seco),U.seco.connect(U.sale),U.sale.connect(h),h.connect(p),$.seco.connect(
$.sale),$.sale.connect(p),i.connect(f),f.connect(m.maestro),E.audioWorklet?xt(E).then(x=>{U.grave=x,U.id==="profunda"&&K(U)}).catch(F):F(),U.id!=="natural"&&K(U),{entra:v,sale:U.sale,oreja:p,sonidos:i}}let F=()=>{D=!0,je(
"[data-voz=profunda]",m=>{m.hidden=!0}),y().id==="profunda"&&ge("natural")};function K(m){if(!E)return;let x=m.rama;if(m.rama=null,x)try{he(x.e,0,.03),x.seco||he(x.s,0,.03),setTimeout(()=>{(!m.rama||m.rama.id!=="profunda"||
x.id!=="profunda")&&x.quitar();try{v.disconnect(x.e)}catch{}},x.cola*1e3+60)}catch{}if(m.id!=="natural"&&(m.id!=="profunda"||m.grave)){if(x&&x.id==="profunda"&&m.id==="profunda"){m.rama=x,m.grave.parameters.get("r").value=
[.87,.8,.73][Qe(m.id)],he(x.e,1,.03),he(x.s,1,.03);return}m.rama=an(E,m.id,Qe(m.id),m.grave),m.rama.id=m.id,m.rama.e.gain.value=0,v.connect(m.rama.e),m.rama.s.connect(m.sale),he(m.rama.e,1,.03)}he(m.seco,!m.rama||m.rama.
seco?1:0,.03)}function ge(m){let x=y();m===x.id||m==="profunda"&&D||(x.id=m,O||(o.voz=m,b()),K(x),ze(),d())}function de(m){if(m!==O){if(C(),clearTimeout(P),Ge(.03),O=m,m)$.id=U.id,v.connect($.seco),!$.grave&&!D&&xt(E).then(
x=>{$.grave=x,O&&$.id==="profunda"&&K($)}).catch(()=>{}),K($),he(f,0,.01);else{$.id="natural",K($);try{v.disconnect($.seco)}catch{}P=setTimeout(()=>he(f,1,.03),260)}he($.sale,m?1:0,.04),he(h,m?0:1,.04),ze(),d()}}let fa=()=>{
let m=$.id;de(!1),ge(m)};function ga(m,x){let N=0,me=0,be="",Le=!1;m.addEventListener("pointerdown",we=>{we.button||(C(),be=y().id,Le=!1,me=performance.now(),clearTimeout(N),N=setTimeout(()=>{Le=!0,ge(x)},we.pointerType===
"mouse"?0:80))});let Re=we=>{if(!me)return;clearTimeout(N);let Xe=performance.now()-me>450;me=0,we.type==="pointercancel"?Le&&ge(be):ge(Xe?be:be===x?"natural":x)};m.addEventListener("pointerup",Re),m.addEventListener("po\
intercancel",Re),m.addEventListener("contextmenu",we=>we.preventDefault()),m.addEventListener("click",we=>{we.detail===0&&(C(),ge(y().id===x?"natural":x))})}let L=m=>{document.getElementById("cb").dataset.lado=m,je("[dat\
a-lado]:not(#cb)",x=>x.setAttribute("aria-pressed",String(x.dataset.lado===m)))};je("button[data-lado]",m=>{m.onclick=()=>L(m.dataset.lado)}),L("voz");let ye="";function Ie(m){if(m){if(ye)return;ye=y().id==="eco"?"natura\
l":y().id,C(),ge("eco")}else ye&&(ge(ye),ye="")}function ze(){let m=I(),x=y();je("[data-voz]",Xe=>Xe.setAttribute("aria-pressed",String(Xe.dataset.voz===x.id))),a("fuerza").hidden=x.id==="natural",je("[data-fuerza]",Xe=>Xe.
setAttribute("aria-pressed",String(Number(Xe.dataset.fuerza)===Qe(x.id))));let N=a("e-prueba"),me=a("e-sacar"),be=O?m.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":"Solo lo oyes tú; l\
os oyentes, no",Le="Sacar al aire: "+ma($.id);N.hidden=!m.aire,N.firstChild.checked=O,N.dataset.si=String(O),a("p-efectos").dataset.prueba=String(O),N.querySelector("small").textContent!==be&&(N.querySelector("small").textContent=
be),me.hidden=!O||$.id===U.id,me.setAttribute("aria-label",Le);let Re="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(m.aire||m.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),we=a(
"e-dice");we.textContent!==Re&&(we.textContent=Re),a("e-probar").hidden=m.aire||!m.abierto}let _e=m=>(pe.has(m)||pe.set(m,on(E,m)),pe.get(m));function aa(){if(!E)return;let m=qt.find(x=>!pe.has(x[0]));m&&setTimeout(()=>{
_e(m[0]),aa()},60)}function Ge(m){if(!ee)return;let x=ee;ee=null,W="",clearTimeout(fe),he(x.g,0,m||.12),setTimeout(()=>{try{x.n.stop(),x.g.disconnect()}catch{}},200+(m||0)*1e3),la()}function pa(m){if(C(),W===m){Ge();return}
Ge(.05);let x=_e(m),N=E.createBufferSource(),me=T(1),be={n:N,g:me};N.buffer=x,N.connect(me),me.connect(i),N.start(),ee=be,W=m,fe=setTimeout(()=>{ee===be&&(ee=null,W="",la())},x.duration*1e3),la(x.duration)}function la(m){
je("[data-sonido]",x=>{let N=x.dataset.sonido===W,me=x.firstChild;x.setAttribute("aria-pressed",String(N)),me.style.transition="none",me.style.transform="",N&&m&&(me.offsetWidth,me.style.transition="transform "+m+"s line\
ar",me.style.transform="scaleX(1)")})}je("[data-voz]",m=>{m.dataset.voz==="natural"?m.onclick=()=>ge("natural"):ga(m,m.dataset.voz)}),je("[data-fuerza]",m=>{m.onclick=()=>{o.fuerza=Object.assign({},o.fuerza,{[y().id]:Number(
m.dataset.fuerza)}),b(),K(y()),ze()}}),a("e-prueba").firstChild.onchange=m=>de(m.target.checked),a("e-sacar").onclick=fa,je("[data-sonido]",m=>{m.onclick=()=>pa(m.dataset.sonido)}),a("e-vol").value=o.volEfe==null?80:o.volEfe,
a("e-vol").oninput=m=>{o.volEfe=Number(m.target.value),b(),E&&i.gain.setTargetAtTime(o.volEfe/100,E.currentTime,.03)};function ma(m){return(Lt.find(x=>x[0]===m)||[])[1]}return ze(),{conectar:ea,preparar:aa,tecla:Ie,pintar:ze,
voz:ge,parar:Ge,activa:()=>U.id,nombre:()=>ma(U.id),quitar:()=>{de(!1),ge("natural")},acabo:()=>{de(!1),Ge(.2),U.id!=="locutor"&&ge("natural")},_:()=>({activa:y().id,enAire:U.id,prueba:O,nivel:Qe(y().id),suena:W,hechos:pe.
size,grave:!!U.grave,aire:f?f.gain.value:1})}}var rn=[1875,2344,2812],dt=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,sn=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Pt=a=>new Promise(o=>setTimeout(o,a)),It=a=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${a.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${a.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function ln(a){a=a.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let o=/^(.+?)\s*\((.+)\)$/.exec(a),b=o?o[1]:a,C=o?o[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(o?o[2]:"")?"Pantalla "+b:(dt.test(b)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(b)?"Parlantes":b)+(C?" · "+C:"")}function zt({$:a,O:o,recordar:b,motor:C,suave:d,hoja:I,cerrarHoja:E,avisar:T,pintar:v,abrirMic:i,yo:f}){let h=null,p=null,O=null,P=null,D=!1,W=!1,ee=!1,fe="",U="",$="",y=0,pe=[],je=()=>o.
volOido==null?100:o.volOido,Qe=(S,Y)=>{S.textContent!==Y&&(S.textContent=Y)};function he(S){h=S.ctx,p=S.G(1),O=S.G(0),P=S.G(je()/100);let Y=S.limitador();return S.voz.connect(O),O.connect(p),p.connect(Y),Y.connect(P),P.connect(
h.destination),de(),p}function ea(S){S=S.filter(ae=>ae.kind==="audiooutput"&&ae.label);let Y=S.find(ae=>ae.deviceId==="default");pe=S.filter(ae=>ae.deviceId&&!/^(default|communications)$/.test(ae.deviceId)).map(ae=>({id:ae.
deviceId,t:ae.label,n:ln(ae.label),base:!!Y&&Y.label.endsWith(ae.label)})),de()}let F=()=>pe.find(S=>S.id===o.salida)||pe.find(S=>S.base)||{id:"",t:"",n:""},K=()=>pe.length>1&&!!(h&&h.setSinkId),ge=()=>[o.salida||""].concat(
f().mics.map(S=>S.id),pe.map(S=>S.id)).join("|");async function de(){if(!h||!h.setSinkId)return;let S=pe.some(Y=>Y.id===o.salida)?o.salida:"";if(h.sinkId!==S){try{await h.setSinkId(S)}catch{if(S)try{await h.setSinkId("")}catch{}}
h.state!=="running"&&h.resume().catch(()=>{})}}let fa=S=>{S.setSinkId&&pe.some(Y=>Y.id===o.salida)&&S.setSinkId(o.salida).catch(()=>{})};function ga(S,Y){let ae=(Ee,Me)=>{let ke=document.createElement("option");ke.value=
Ee,ke.textContent=Me,S.appendChild(ke)},Ve=pe.find(Ee=>Ee.base);ae("",Ve?Ve.n+" (la de este equipo)":"La de este equipo"),pe.forEach(Ee=>{Ee!==Ve&&ae(Ee.id,Ee.n)}),S.value=pe.some(Ee=>Ee.id===o.salida&&Ee!==Ve)?o.salida:
"",S.onchange=async()=>{o.salida=S.value,b(),fe="",D&&d(O,0,.005),await de(),Y()}}let L=()=>{let S=f().flujo;return!!S&&S.getAudioTracks()[0].getSettings().echoCancellation===!0},ye=()=>W||D||!!o.oirme&&!ee,Ie=()=>{f().flujo&&
o.modo!=="mesa"&&!L()&&!ye()&&i(!0)};async function ze(S){if(W||f().ocupado)return;if(D){o.oirme=!1,b(),aa();return}o.oirme=!0,b(),W=!0,ee=!1,C(),v();let Y="";try{if((!f().flujo||L())&&!await i(!!f().flujo))return;Y=f().
fase==="lista"?await Ge():fe===ge()||dt.test(F().t)?"bien":"aire"}finally{W=!1,v()}Y==="bien"?_e():Y==="bocina"?(ee=!0,Ie(),S?T("Eso suena por la bocina. Conecta tus audífonos para oírte."):pa("bocina")):Y==="aire"?pa(
"aire"):S||T("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function _e(){f().flujo&&(D=!0,ee=!1,fe=ge(),be=N=Xe=we=0,x.length=0,d(O,1,.04),v(),setTimeout(v,1600))}function aa(){
D=!1,O&&d(O,0,.008),v(),f().fase==="lista"&&Ie()}async function Ge(){for(let ve=0;ve<12&&!f().senal;ve++)await Pt(100);if(!f().senal)return"sordo";let S=f().crudo,Y=new Float32Array(S.frequencyBinCount),ae=h.sampleRate/S.
fftSize,Ve=rn.map(ve=>Math.round(ve/ae)),Ee=h.currentTime+.14,Me=[];S.smoothingTimeConstant=0,Ve.forEach((ve,Be)=>{let oe=h.createOscillator(),We=h.createGain(),n=Ee+Be*.17;oe.frequency.value=ve*ae,We.gain.setValueAtTime(
0,n),We.gain.linearRampToValueAtTime(.13,n+.012),We.gain.setValueAtTime(.13,n+.09),We.gain.exponentialRampToValueAtTime(4e-4,n+.27),oe.connect(We),We.connect(h.destination),oe.start(n),oe.stop(n+.3)});for(let ve=performance.
now()+1250;performance.now()<ve;await Pt(15))S.getFloatFrequencyData(Y),Me.push({t:h.currentTime,nota:Ve.map(Be=>Math.max(Y[Be-1],Y[Be],Y[Be+1])),lado:Ve.map(Be=>Math.max(Y[Be-5],Y[Be+5]))});if(Me.length<20)return"sordo";
let ke=ve=>ve.sort((Be,oe)=>Be-oe)[ve.length>>1],Te=o.fuga&&o.fuga.con===ge()?Math.min(-40,o.fuga.db+8):-66,ta=0;y=-99;for(let ve=0;ve<.6;ve+=.015){let Be=Ve.map((oe,We)=>{let n=Ee+We*.17+ve,s=Me.filter(B=>B.t>=n+.02&&B.
t<=n+.1),w=Me.filter(B=>B.t>=n-.075&&B.t<=n-.01);if(!s.length||!w.length)return 0;let z=ke(s.map(B=>B.nota[We]));return z>Te&&z-ke(s.map(B=>B.lado[We]))>8&&z-ke(w.map(B=>B.nota[We]))>8?z:0}).filter(Boolean);Be.length>ta&&
(ta=Be.length,y=Math.min(...Be),$=ta+" de 3, "+Math.round(y)+" dB, "+Math.round(ve*1e3)+" ms")}return ta||($="ninguno"),ta>1?"bocina":"bien"}function pa(S){let Y=()=>{E(),o.oirme=!1,b()},ae=()=>{E(),D&&(D=!1,d(O,0,.008)),
ze()},Ve=()=>{E(),ee=!1,L()?i(!0).then(_e):_e()},[Ee,Me,ke]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta \
tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",Y],["Sí, son audífonos",()=>{o.fuga={con:ge(),db:Math.round(y)},b(),Ve()}],["Probar otra vez",ae,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al\
 aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{Y(),Ie()}],["Sí, oírme",Ve,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conect\
ados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(f().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",f().fase==="lista"?[["Cerrar",E],
["Probar",ae,"fuerte"]]:[["Entendido",E,"fuerte"]]]}[S];I(Ee,Me+(K()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombr\
e.</p>':""),ke),a("salida")&&ga(a("salida"),()=>{(S!=="aire"||dt.test(F().t))&&ae()})}function la(){U||(U=ge()),D&&d(O,0,.005)}function ma(){let S=U!==ge();if(U="",de(),!S){D&&d(O,1,.05);return}let Y=D;D=!1,fe="",ee=!1,v(),
f().fase==="lista"?o.oirme&&f().flujo&&setTimeout(()=>{!D&&o.oirme&&ze(!0)},700):Y&&(T("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),ee=!0,Ie())}let m=new Float32Array(512),x=[],N=0,me=0,be=0,Le=0,
Re=0,we=0,Xe=0;function Ne(S){if(!D){x.length=0;return}let Y=f().crudo;Y.smoothingTimeConstant=0,Y.getFloatFrequencyData(m);let ae=8,Ve=1e-12,Ee=0;for(let Te=8;Te<420;Te++)Ve+=Math.pow(10,m[Te]/10),m[Te]>m[ae]&&(ae=Te);let Me=10*
Math.log10(Ve);if(be){if(S-be>150&&(Re=Math.min(Re,Me)),S-be<560)return;if(be=0,x.length=0,N=-30,Re>Le-10){we=S+Math.min(9e4,4e3*Math.pow(3,Xe++)),d(O,1,.05);return}D=!1,ee=!0,fe="",v(),T("Tu voz estaba saliendo por la b\
ocina y la apagué. Conecta tus audífonos."),Ie();return}x.push(Me),x.length>12&&x.shift(),Le=x.reduce((Te,ta)=>Te+ta,0)/x.length;for(let Te=ae-2;Te<=ae+2;Te++)Ee+=Math.pow(10,m[Te]/10);N=m[ae]>-34&&Ee>.8*Ve&&Math.abs(ae-
me)<2?N+1:Math.min(N,0),me=ae;let ke=S>we&&x.length===12&&Le>-42&&Math.max(...x)-Math.min(...x)<8;(N>=4||ke)&&(ke||(Le=Me),be=S,Re=0,d(O,0,.004))}let ia=()=>sn.test(F().t)||!!h&&(h.baseLatency||0)+(h.outputLatency||0)>.15;
function xa(){let S=a("oirme"),Y=f();S.setAttribute("aria-checked",String(D)),S.dataset.prueba=String(W),Qe(S.querySelector("b"),W?"Un momento…":D?"Te estás oyendo":"Oírme en mis audífonos"),Qe(S.querySelector("smal\
l"),W?Y.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":D?Y.mudo?"Solo tú: los oyentes no te escuchan":ia()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música, al mom\
ento"),a("oidos-mas").hidden=!D&&je()===100,a("oido-no").hidden=!D}a("oirme").onclick=()=>ze(),a("oido-no").onclick=()=>pa("nada"),a("voido").value=je(),a("voido").oninput=S=>{o.volOido=Number(S.target.value),b(),P&&d(P,
o.volOido/100,.03)};let ra=null,Ye=null;return{conectar:he,leer:ea,por:fa,oye:()=>D,sinEco:ye,alternar:ze,antes:la,cambio:ma,vigilar:Ne,pintar:xa,revisar:de,abierto:()=>{o.oirme&&!D&&f().fase==="lista"&&ze(!0)},cerrado:()=>{
D=!1,O&&d(O,0,.008)},_:()=>{p&&!ra&&(ra=h.createAnalyser(),ra.fftSize=2048,P.connect(ra),Ye=new Float32Array(2048));let S=0;if(ra){ra.getFloatTimeDomainData(Ye);for(let Y of Ye)S=Math.max(S,Math.abs(Y))}return{si:D,probando:W,
bocina:ee,eco:L(),oye:S,medida:$,sale:F().n,salidas:pe.map(Y=>Y.n)}}}}var Ua="audio/webm;codecs=opus",_t=[1e3,2e3,4e3,8e3,15e3],cn=600*1e3,Rt=1600,un=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Pe={mic:'<\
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
oke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},Nt=a=>{a=Math.max(0,Math.floor(a));let o=Math.floor(
a/3600),b=Math.floor(a/60)%60,C=a%60;return(o?o+":":"")+String(b).padStart(2,"0")+":"+String(C).padStart(2,"0")},dn=a=>(a/1048576<10?(a/1048576).toFixed(1).replace(".",","):Math.round(a/1048576))+" MB",fn=(a,o)=>`
<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${o.shortcode}" aria-label="Volver a la radio">${Pe.atras}</a>
    <div class="cb-marca">${a}<h1>Cabina</h1></div>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${It(Pe)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${lt}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button></div>${Tt(Pe)}
        <div class="cb-mando">${ct}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Pe.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Pe.nota}Música</button>
          <button type="button" data-ver="separadores">${Pe.rayo}Separadores</button>
          <button type="button" data-ver="efectos">${Pe.efecto}Efectos</button>
          <button type="button" data-ver="programa">${Pe.hojita}Programa</button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Pe.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
${At(Pe)}
    <div class="cb-der">
${St(Pe)}
${jt(Pe)}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Pe.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Pe.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Pe.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Pe.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${kt(Pe)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,pn=a=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <li>No lo hagas mientras hablas: lo normal es que el teléfono corte tu micrófono, y los oyentes dejan de oírte.</li>
    <li>La pantalla se queda encendida sola mientras estás al aire. Las canciones se buscan aquí mismo, sin salir.</li>
    <li>Si tienes que salir un momento, cierra tu micrófono y deja una canción. En algunos teléfonos también se para la música.</li>
    <li>Al volver, la Cabina te dice si te siguieron oyendo o cuánto se cortó, y conecta otra vez tu micrófono si se cayó.</li>
    <li>Tu micrófono nunca se abre solo mientras no estás mirando la página, salvo que te estés oyendo en los audífonos.</li></ul>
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${a.officialHost}</dd><dt>Puerto</dt><dd>${a.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function Vt({CFG:a,letras:o,donde:b,limpiarTitulo:C,movil:d}){let I=document.getElementById("webdj-original");I&&(I.hidden=!0);let E=document.getElementById("footer");E&&(E.hidden=!0);let T=document.createElement(
"div");T.innerHTML=fn(o,a).trim(),b.insertAdjacentElement("afterbegin",T.firstChild);let v=document.getElementById("cb"),i=e=>document.getElementById("cb-"+e),f={usuario:"",microfono:"",modo:"voz",kbps:128,vol:100,copia:!0,
titulo:"",habla:"",recientes:[]};try{f=Object.assign(f,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in f&&(d?f.microfono=f.mic:f.mic&&f.vol>130&&(f.vol=100),delete f.mic);let h=()=>{try{localStorage.setItem(
"af:cabina",JSON.stringify(f))}catch{}},p="lista",O=!1,P=!1,D=0,W=0,ee=null,fe=null,U=null,$=!1,y=0,pe=0,je=0,Qe=0,he=0,ea=!1,F=null,K=null,ge=!1,de=null,fa=null,ga=null,L=null,ye,Ie,ze,_e,aa,Ge,pa,la,ma,m,x,N=null,me=null,
be=!1,Le=!1,Re,we=f.microfono||"",Xe=0,Ne=0,ia=!1,xa=!1,ra="",Ye=0,S=new Set,Y=new Float32Array(1024);function ae(){if(!L){L=new(window.AudioContext||window.webkitAudioContext);let e=q=>{let le=L.createGain();return le.gain.
value=q,le},r=()=>{let q=L.createDynamicsCompressor();return q.threshold.value=-3,q.knee.value=0,q.ratio.value=20,q.attack.value=.002,q.release.value=.2,q};ye=e(1),Ie=r(),ze=L.createMediaStreamDestination();try{ze.channelCount=
2}catch{}ye.connect(Ie),Ie.connect(ze),_e=e(f.vol/100),la=e(1),aa=L.createBiquadFilter(),aa.type="highpass",aa.frequency.value=80,Ge=L.createDynamicsCompressor(),Ge.threshold.value=-26,Ge.knee.value=14,Ge.ratio.value=3,Ge.
attack.value=.005,Ge.release.value=.25,ma=L.createAnalyser(),ma.fftSize=1024,x=L.createAnalyser(),x.fftSize=256,x.smoothingTimeConstant=.72,_e.connect(ma),_e.connect(x);let c=Aa.conectar({ctx:L,G:e,maestro:ye});pa=c.entra,
c.sale.connect(la),la.connect(ye);let g=fe=Ze.conectar({ctx:L,voz:c.oreja,G:e,limitador:r});c.sonidos.connect(g),Ve(),m=L.createAnalyser(),m.fftSize=512,Ie.connect(m),Ue.conectar({ctx:L,maestro:ye,casa:g,G:e});let G=L.createConstantSource();
G.offset.value=0,G.connect(ye),G.start(),d||setTimeout(Aa.preparar,2500)}return L.state!=="running"&&L.resume().catch(()=>{}),L}function Ve(){if(L){try{_e.disconnect(aa)}catch{}try{_e.disconnect(pa)}catch{}aa.disconnect(),
Ge.disconnect(),f.modo==="mesa"?_e.connect(pa):(_e.connect(aa),aa.connect(Ge),Ge.connect(pa))}}let Ee=(e,r,c=.02)=>{L&&e.gain.setTargetAtTime(r,L.currentTime,c)};async function Me(e){if(be)return!1;if(!navigator.mediaDevices||
!navigator.mediaDevices.getUserMedia)return Ke("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;be=!0,ae(),$e(),!ia&&!e&&Ke("Abriendo el micrófono… Si el navegador te pregun\
ta, toca «Permitir».","ojo");let r=setTimeout(()=>{be=!1,$e(),Ke("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.","mal")},9e3),c=f.modo!==
"mesa",g={echoCancellation:c&&!Ze.sinEco(),noiseSuppression:c,autoGainControl:c,channelCount:{ideal:c?1:2}};await oe();let G=We();G?g.deviceId={exact:G.id}:we&&(g.deviceId={exact:we});try{let q;try{q=await navigator.mediaDevices.
getUserMedia({audio:g})}catch(xe){if(!g.deviceId||!/NotFound|Overconstrained/.test(xe.name))throw xe;we="",delete g.deviceId,q=await navigator.mediaDevices.getUserMedia({audio:g})}!d&&!g.deviceId&&(await oe(),G=We(),G&&ta(
q.getAudioTracks()[0].label)!==G.n&&(q.getTracks().forEach(xe=>xe.stop()),q=await navigator.mediaDevices.getUserMedia({audio:Object.assign(g,{deviceId:{exact:G.id}})})));let le=s();return ke(),N=q,me=L.createMediaStreamSource(
q),me.connect(_e),Re=L.createAnalyser(),Re.fftSize=1024,me.connect(Re),Xe=Date.now(),Ne=0,q.getAudioTracks()[0].addEventListener("ended",()=>{N===q&&(ke(),Ze.cerrado(),Ke("El micrófono se desconectó. Conéctalo y toca el \
círculo.","mal"),$e(),p!=="lista"&&Te())}),re=Date.now(),ne=-99,le!==s()&&(Le=!1),await n(),!0}catch(q){let le=q&&q.name;return Ke(le==="NotAllowedError"||le==="SecurityError"?d?"El micrófono está bloqueado. Toca el can\
dado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.":le==="Not\
FoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":le==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No se pudo abrir el micrófono. Vuelve a tocar \
para intentar otra vez.","mal"),!1}finally{clearTimeout(r),be=!1,$e()}}function ke(){if(me){try{me.disconnect()}catch{}me=null}if(N){let e=N;N=null,e.getTracks().forEach(r=>r.stop())}}function Te(){setTimeout(()=>{!N&&p!==
"lista"&&Me().then(e=>{e||Te()})},2500)}let ta=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,"$1"),ve=[],Be=0;
async function oe(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}Ze.leer(e),e=e.filter(c=>c.kind==="audioinput"&&c.label);let r=e.find(c=>c.deviceId==="default");ve=e.filter(c=>c.deviceId&&!/^(default|communications)$/.
test(c.deviceId)).map(c=>({id:c.deviceId,n:ta(c.label),raro:un.test(c.label),equipo:!!r&&r.label.endsWith(c.label)})),ve.sort((c,g)=>c.raro-g.raro||g.equipo-c.equipo)}let We=()=>ve.find(e=>e.id===we)||(d?null:ve[0])||null;
async function n(){if(await oe(),!ve.length)return;let e=i("cual");e.textContent="";let r=(g,G)=>{let q=document.createElement("option");q.value=g,q.textContent=G,e.appendChild(q)};d&&r("","El de este equipo"),ve.forEach(
g=>r(g.id,g.n+(g.equipo?" (el de este equipo)":g.raro?" · programa, no micrófono":"")));let c=N&&!d&&ve.find(g=>g.n===s());e.value=(c||We()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.addEventListener&&
navigator.mediaDevices.addEventListener("devicechange",()=>{Ze.antes(),clearTimeout(Be),Be=setTimeout(async()=>{await oe(),await n(),Ze.cambio()},250)});let s=()=>N?ta(N.getAudioTracks()[0].label):"",w=!1,z=(e,r)=>{ra=e,
w=!!r,Ye=Date.now()+7e3,Ke(e,"ojo")};async function B(){if(ia||d||p!=="lista")return;ia=!0;let e=s(),r=we;S.add(e),Ke(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let c=new Set([e]);for(let{id:g,n:G}of ve.slice())
if(!(c.has(G)||!N||p!=="lista")&&(c.add(G),we=g,!!await Me())){for(let q=0;q<14&&!Ne;q++)await new Promise(le=>setTimeout(le,100));if(Ne){ia=!1,z(`«${e}» no da sonido, así que puse «${G}». Habla para probarlo.`),Ze.
abierto();return}S.add(G)}N&&p==="lista"&&(we=r,await Me()),ia=!1,xa=!0}let se=0,ne=-99,re=0,A=0,j=0,k=0,ie=0,Q=()=>{ma.getFloatTimeDomainData(Y);let e=0,r=0;for(let c of Y){e+=c*c;let g=Math.abs(c);g>r&&(r=g)}return r>.985&&
(A=Date.now()),10*Math.log10(e/Y.length+1e-10)};setInterval(()=>{if(!L)return;let e=Date.now();p!=="lista"&&L.state!=="running"&&e-se>1200&&(se=e,Ze.revisar(),L.resume().catch(()=>{}),Ke("El sonido se detuvo. Lo estoy en\
cendiendo otra vez…","mal"));let r=U?e-U.tic:0;if(U&&(U.tic=e),!N){U&&(U.sin+=r),Ue.nivelar(!1),v.style.setProperty("--n",0);return}let c=Q();Re.getFloatTimeDomainData(Y);for(let le of Y)if(le>1e-5||le<-1e-5){!Ne&&f.microfono!==
we&&(f.microfono=we,h()),Ne=e;break}U&&Ne!==e&&(U.sin+=r);let g=e-Math.max(Ne,Xe);!Ne&&g>1500&&!xa&&!ia&&!d&&p==="lista"&&B(),ne=Math.max(ne-1.1,c),c>-52&&(re=e),c>-38&&(j=e,Le=!0),Ue.nivelar(!$&&e-j<900),Ze.vigilar(e),v.
style.setProperty("--n",Math.max(0,Math.min(1,(c+58)/46)).toFixed(2));let G=String($&&p!=="lista"&&e-j<700);v.dataset.habla!==G&&(v.dataset.habla=G);let q=$&&p==="aire"&&He<.01&&!Ue.cancion()&&!Ue.separador();q||(ie=e),!(Ea||
be||ia||e-k<700)&&(k=e,$?Ke(e<Ye&&w?ra:Ue.cancion()?"Micrófono cerrado: solo se oye la música.":q?"Micrófono cerrado y sin música: la radio está en silencio.":"Micrófono cerrado: los oyentes no te escuchan.",e-ie>4e3?
"mal":"ojo"):g>2500&&!(d&&Ne)?Ke(Ne?"No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro \
abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","mal"):e<Ye&&(w||!Le)?Ke(ra,"ojo"):e-re>3500?Ke(p==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro a\
bajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):e-A<1800?Ke("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):ne<-34?Ke("Se oye bajito. Acércate o sube el volumen del micrófon\
o.","ojo"):p==="volviendo"?Ke("Tu micrófono está listo: en cuanto vuelva la conexión te oyen.","ojo"):Ke(p==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let te=i("fuego"),
ce=te.getContext("2d"),Ae=new Uint8Array(128),Oe=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,Se=0,De=0,He=0,ya=i("nivel"),wa=new Float32Array(72);function ca(){let e=te.clientWidth||260,r=Math.
min(window.devicePixelRatio||1,2);Se=e,te.width=te.height=Math.round(e*r),ce.setTransform(r,0,0,r,0,0)}function Ta(e){if(requestAnimationFrame(Ta),document.hidden||e-De<32)return;De=e,(!Se||te.clientWidth!==Se)&&ca();let r=Se/
2,c=Se*.315,g=!!(L&&N),G=p==="aire";g&&x.getByteFrequencyData(Ae),ce.clearRect(0,0,Se,Se),ce.lineCap="round";for(let q=0;q<72;q++){let le=Math.abs((q+36)%72-36)/36,Fe=g?Math.pow(Ae[2+Math.floor(le*58)]/255,1.5):0,xe=Oe?.05:
.05+.035*Math.sin(e/700+q*.7);wa[q]+=(Math.max(Fe,xe)-wa[q])*.38;let ha=q/72*Math.PI*2+Math.PI/2,tt=3+wa[q]*Se*.15,vt=Math.cos(ha),ht=Math.sin(ha);ce.strokeStyle=$?"rgba(180,160,200,.35)":`hsla(${8+wa[q]*42},100%,${46+wa[q]*
24}%,${g?.95:.4})`,ce.lineWidth=Se*.0135,ce.beginPath(),ce.moveTo(r+vt*c,r+ht*c),ce.lineTo(r+vt*(c+tt),r+ht*(c+tt)),ce.stroke()}if(L){m.getFloatTimeDomainData(Y);let q=0;for(let le=0;le<512;le++){let Fe=Math.abs(Y[le]);Fe>
q&&(q=Fe)}He=Math.max(q,He*.9),ya.style.transform=`scaleX(${Math.min(1,Math.pow(He,.6)).toFixed(3)})`}if(G){let q=.5+.5*Math.sin(e/420);ce.strokeStyle=`rgba(255,70,20,${.25+q*.35})`,ce.lineWidth=2,ce.beginPath(),ce.arc(r,
r,c-5,0,7),ce.stroke()}}requestAnimationFrame(Ta);let Ea=null,t=null,l=e=>v.querySelectorAll("[data-grabarme]").forEach(r=>sa(r,e));function u(){if(Ea||p!=="lista")return;if(t){t.pause(),t=null,$e();return}if(!N||!window.
MediaRecorder)return;let e=MediaRecorder.isTypeSupported(Ua)?Ua:"",r=new MediaRecorder(ze.stream,e?{mimeType:e}:{}),c=[];Ea=r;let g=6,G=()=>{l(g?"Habla ahora… "+g:"Un momento…"),Ke("Grabando tu prueba. Solo la oyes t\
ú.","bien"),g-- >0?setTimeout(G,1e3):r.stop()};r.ondataavailable=q=>{q.data.size&&c.push(q.data)},r.onstop=()=>{Ea=null;let q=URL.createObjectURL(new Blob(c,{type:r.mimeType})),le=new Audio(q);t=le,Ze.por(le),le.onended=
le.onpause=()=>{URL.revokeObjectURL(q),t===le&&(t=null),$e()},le.play().catch(()=>{t=null,$e()}),$e()},r.start(),G()}let M=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+a.shortcode+"/",V=(e,r)=>JSON.
stringify({type:"hello",data:{mime:Ua,user:e.u,password:e.p,audio:{channels:2,bitrate:r}}});function _(e,r){let c=String(e&&e.reason||"");return/auth/i.test(c)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de\
 locutor no es la del panel."}:/hello/i.test(c)?{clave:!0,t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(c)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:
navigator.onLine===!1?{t:"Este equipo está sin internet."}:{t:r?"La emisora cortó la conexión"+(c?" («"+c+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let R=()=>{
let e=i("usuario").value.trim(),r=i("clave").value;return e&&r?{u:e,p:r}:null};function J(){let e=R();if(!e)return Oa("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let r=i("comprobar");return r.disabled=
!0,r.textContent="Comprobando…",Oa(""),new Promise(c=>{let g=!1,G=!1,q=0,le=(xe,ha,tt)=>{G||(G=!0,clearTimeout(q),r.disabled=!1,r.textContent="Comprobar la clave",ge=xe,Oa(ha,tt),xe&&X(e),$e(),c(xe))},Fe;try{Fe=new WebSocket(
M(),"webcast")}catch{le(!1,"No se pudo llegar a la emisora.","mal");return}q=setTimeout(()=>{try{Fe.close()}catch{}le(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Fe.onopen=()=>{g=!0,Fe.send(V(e,128)),setTimeout(
()=>{Fe.readyState===1&&(le(!0,"Clave correcta. No salió nada al aire.","bien"),Fe.close(1e3))},Rt)},Fe.onclose=xe=>{let ha=_(xe,g);le(!1,ha.t,"mal")}})}function X(e){if(f.usuario=e.u,h(),ge=!0,window.PasswordCredential&&
navigator.credentials)try{navigator.credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function Ce(){if(p!=="lista")return Qa();if(Ma(""),
!window.MediaRecorder||!MediaRecorder.isTypeSupported(Ua))return Ma(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no\
 puede transmitir. Abre la cabina en Chrome.");if(ae(),!i("titulo").value.trim())return Ma("Ponle nombre a tu programa.","titulo");if(!R())return Ma("Falta tu clave de locutor.",i("usuario").value.trim()?"clave":"usuario");
if(!N){if(!await Me())return Ma("Primero hay que abrir el micrófono.");Ze.abierto()}if(t&&t.pause(),de&&de.live&&de.live.is_live&&(await qa(),de&&de.live&&de.live.is_live))return Ma("Ahora mismo hay alguien al aire. Si \
eras tú, espera medio minuto y vuelve a tocar.");Na(O),Le||$?va():Je()}function na(){Na(!1),O&&N&&(ke(),Ze.cerrado())}function Je(){let e=0,r=c=>()=>{clearInterval(e),Ca(),c()};Ha("Di unas palabras","<p>Todavía no entra\
 tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",r(()=>Ma("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",r(va)]]),
e=setInterval(()=>{i("hoja").hidden?clearInterval(e):Le&&r(va)()},150)}let oa=0;function va(){let e=$?5:3;p="conectando",Ue.cerrar(),Xa("mic"),$e(),window.scrollTo(0,0);let r=()=>Ha("Sales al aire en",`<p class="cb-cuent\
a" id="cb-cuenta">${e+1}</p><p>${$?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,($?[["Abrir mi micrófono",()=>{
O=!1,Na(!1),r()}]]:[]).concat([["Todavía no",()=>{clearTimeout(oa),p="lista",na(),Ca(),$e()}]]));r();let c=()=>{let g=i("cuenta");if(g&&(g.textContent=e),e-- >0){oa=setTimeout(c,1e3);return}Ya=i("mic"),Ca(),K=R(),y=0,pe=
0,je=0,he=0,ea=!1,$a()};c()}function $a(){clearTimeout(Qe),Qe=0;let e=Number(f.kbps)||128,r={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};F=r,$e();try{r.ws=new WebSocket(M(),"webcast")}catch{return Fa(r,null)}let c=setTimeout(
()=>{if(!r.abierto){try{r.ws.close()}catch{}Fa(r,null)}},12e3);r.ws.onopen=()=>{if(clearTimeout(c),r.abierto=!0,F!==r){r.ws.close(1e3);return}r.ws.send(V(K,e)),r.rec=new MediaRecorder(ze.stream,{mimeType:Ua,audioBitsPerSecond:e*
1e3}),r.rec.ondataavailable=g=>{g.data.size&&r.ws.readyState===1&&r.ws.send(g.data)},r.rec.start(1e3),setTimeout(()=>{F===r&&r.ws.readyState===1&&ja(r)},Rt)},r.ws.onclose=g=>{clearTimeout(c),Fa(r,g)}}function ja(e){e.seguro=
!0;let r=p==="volviendo";if(p="aire",je=0,y||(y=Date.now()),X(K),Oa(""),et(),!r){ue(),at();try{history.pushState({afCabina:1},"")}catch{}}Pa(),Ue.alDia(),$e(),setTimeout(qa,4e3)}function Fa(e,r){if(e.fin)return;if(e.fin=
!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}if(F!==e)return;F=null;let c=_(r,e.abierto);if(!y||c.clave){_a(!!y?c.t:""),c.clave&&(ge=!1,Oa(c.t,"mal")),Ma(c.t,c.clave?"clave":"");return}if(U&&(U.cayo=!0),p="\
volviendo",ea=!1,je||(je=Date.now(),pe=0),Date.now()-je>cn){_a("Se perdió la conexión y no se pudo volver.");return}Qe=setTimeout($a,_t[Math.min(pe++,_t.length-1)]),$e()}window.addEventListener("online",()=>{p==="volvi\
endo"&&!F&&(clearTimeout(Qe),$a())});function Qa(){if(p==="conectando"){_a("");return}Ha("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",Ca],["Sí, terminar",()=>{Ca(),
Ee(ye,0,.25),setTimeout(()=>{_a("fin"),Ee(ye,1)},900)},"fuerte"]])}function _a(e){clearTimeout(Qe),clearTimeout(oa),Qe=0;let r=y?(Date.now()-y)/1e3:0,c=F;if(F=null,K=null,c){if(c.fin=!0,c.rec&&c.rec.state!=="inactive")try{
c.rec.stop()}catch{}try{c.ws.close(1e3)}catch{}}p="lista",y=0,r&&(O=!1),na(),r&&(Ue.callar(),Aa.acabo()),fa&&(fa.release().catch(()=>{}),fa=null);let g=ba();try{history.state&&history.state.afCabina&&history.back()}catch{}
$e(),qa(),r&&g.then(G=>{ga=G,Ha(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Nt(r)}</d\
d>${he?`<dt>Máximo de oyentes</dt><dd>${he}</dd>`:""}${G?`<dt>Tu copia</dt><dd>${dn(G.peso)}</dd>`:""}</dl>`,(G?[["Descargar la copia",()=>{let q=document.createElement("a");q.href=G.url,q.download=G.nombre,document.body.
appendChild(q),q.click(),q.remove()},"queda"]]:[]).concat([["Listo",Ca,"fuerte"]]))})}let Ra=null,Ga="",La=0,Ka=e=>{Ga=e.title+"|"+e.artist,La=0,F&&F.ws&&F.ws.readyState===1&&F.ws.send(JSON.stringify({type:"metadata",data:e}))};
function et(){let e=i("titulo").value.trim(),r=i("habla").value.trim();f.titulo=e,f.habla=r,h(),Ra={title:e||"En vivo",artist:r||a.station},Ka(Ra)}function Wa(){if(p!=="aire"||!Ra)return;let e=f.anuncia!==!1&&$&&Ue.cancion(),
r=e?{title:e.t,artist:e.f?a.station:e.a||a.station}:Ra;r.title+"|"+r.artist===Ga?La=0:La?Date.now()-La>1400&&Ka(r):La=Date.now()}function at(){let e=i("titulo").value.trim(),r=i("habla").value.trim();e&&(f.recientes=[{t:e,
h:r}].concat((f.recientes||[]).filter(c=>c.t!==e)).slice(0,5),h(),H())}function H(){let e=i("recientes"),r=(f.recientes||[]).filter(c=>c.t!==i("titulo").value.trim());e.textContent="",e.hidden=!r.length||p!=="lista",r.forEach(
c=>{let g=document.createElement("button");g.type="button",g.textContent=c.t,g.onclick=()=>{i("titulo").value=c.t,i("habla").value=c.h||"",f.titulo=c.t,f.habla=c.h||"",h(),H()},e.appendChild(g)})}let Z=null;function ue(){
if(f.copia)try{let e=new MediaRecorder(ze.stream,{mimeType:Ua,audioBitsPerSecond:128e3}),r=[];e.ondataavailable=c=>{c.data.size&&r.push(c.data)},e.start(5e3),Z={r:e,partes:r,t:i("titulo").value.trim(),d:new Date}}catch{Z=
null}}function ba(){let e=Z;return Z=null,e?(ga&&(URL.revokeObjectURL(ga.url),ga=null),new Promise(r=>{let c=()=>{let g=new Blob(e.partes,{type:"audio/webm"}),G=e.d,q=le=>String(le).padStart(2,"0");r(g.size?{url:URL.createObjectURL(
g),peso:g.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+G.getFullYear()+"-"+q(G.getMonth()+1)+"-"+q(G.getDate())+" "+q(G.getHours())+"."+q(G.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")
c();else{e.r.onstop=c;try{e.r.stop()}catch{c()}}})):Promise.resolve(null)}let Za=0,ka=0;function qa(){return clearTimeout(Za),fetch("/api/nowplaying/"+a.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).
then(e=>{de=e,ka=Date.now();let r=e.listeners&&e.listeners.current||0,c=!!(e.live&&e.live.is_live);p==="aire"&&(he=Math.max(he,r),c&&(ea=!0)),i("oyentes").innerHTML=Pe.gente+" "+r+(r===1?" oyente":" oyentes"),i("oyentes").
hidden=!1,Da()}).catch(()=>{de=null,Da()}).then(()=>{Za=setTimeout(qa,p==="aire"&&!ea?4e3:12e3)})}function Da(){let e=de&&de.now_playing&&de.now_playing.song,r=i("suena");if(p==="aire")r.textContent=ea?d&&!$?"Estás en to\
da la radio. Si sales de aquí, puede cortarse tu voz.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(p==="volviendo")r.textContent="Se cortó la conexión. V\
olviendo a entrar sola…";else if(p==="conectando")r.textContent="Entrando a la emisora…";else if(!de)r.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentand\
o…";else if(de.live&&de.live.is_live)r.textContent="Ahora mismo hay alguien al aire: "+(C(e&&e.title)||"programa en vivo");else{let c=Math.round((de.now_playing&&de.now_playing.remaining||0)-(Date.now()-ka)/1e3);sa(r,"\
En la radio suena "+(C(e&&e.title)||"la programación")+(c>0?" · le quedan "+Math.floor(c/60)+":"+String(c%60).padStart(2,"0"):""))}}async function Pa(){try{navigator.wakeLock&&p!=="lista"&&!fa&&(fa=await navigator.wakeLock.
request("screen"),fa.addEventListener("release",()=>{fa=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(document.hidden)p!=="lista"&&L&&(U={en:Date.now(),tic:Date.now(),reloj:L.currentTime,sin:0,cayo:!1});else{
let e=U;U=null,Pa(),L&&L.state!=="running"&&L.resume().catch(()=>{}),p==="lista"?qa():e&&Bt(e)}});let Ba=e=>e<60?Math.round(e)+" segundos":Math.floor(e/60)+" min "+Math.round(e%60)+" s";function Bt(e){let r=(Date.now()-e.
en)/1e3,c=r-(L.currentTime-e.reloj),g=Math.min(r,Math.max(e.sin/1e3,c)),G=e.cayo||g>=2;r<3||!G&&!d&&!e.cerro||(Ht((e.cayo?"Mientras no estabas aquí se cortó la transmisión. La Cabina vuelve a entrar sola.":c>=2?"Tu te\
léfono paró la Cabina "+Ba(g)+" mientras no estabas aquí, y los oyentes no oyeron nada.":g>=2?"Se cortó tu micrófono "+Ba(g)+" mientras no estabas aquí."+(Ue.cancion()?" La música siguió.":""):"Estuviste "+Ba(r)+
" fuera y "+($?"la transmisión siguió.":"te siguieron oyendo."))+(G?" Quédate en esta página mientras hablas.":"")+(e.cerro?" La música terminó y tu micrófono sigue cerrado.":""),!G&&!e.cerro),g>=2&&setTimeout(()=>{
p!=="lista"&&N&&!document.hidden&&Date.now()-Ne>1200&&Me(!0)},1500))}window.addEventListener("beforeunload",e=>{(p==="aire"||p==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{
if(!Ue.atras()&&(p==="aire"||p==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Qa()}});let Ue=Ct({$:i,I:Pe,CFG:a,O:f,recordar:h,motor:ae,limpiarTitulo:C,movil:d,tapar:e=>document.documentElement.classList.toggle(
"cb-tapado",e||!i("hoja").hidden),ver:e=>Xa(e),alAire:()=>p!=="lista",hablaLuego:()=>P&&nt(),sinFonos:()=>p!=="lista"&&!!N&&!$&&!Ze.oye(),sinMusica:()=>Ft()}),ft=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}},Ze=zt(
{$:i,O:f,recordar:h,motor:ae,suave:Ee,hoja:Ha,cerrarHoja:Ca,abrirMic:Me,avisar:e=>z(e,!0),pintar:()=>$e(),yo:()=>({fase:p,mudo:$,flujo:N,crudo:Re,senal:Ne,mics:ve,ocupado:!!Ea||be||ia})}),Aa=Dt({$:i,O:f,recordar:h,motor:ae,
pintar:()=>$e(),yo:()=>({aire:p!=="lista",abierto:!!N,oye:Ze.oye()})}),sa=(e,r)=>{e.textContent!==r&&(e.textContent=r)};function Ke(e,r){let c=i("dice");sa(c,e),c.dataset.tono=r||""}function Oa(e,r){let c=i("entrada-dice");
c.hidden=!e,sa(c,e),c.dataset.tono=r||""}let Ot={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"};function Xa(e){v.dataset.vista!==e&&(v.dataset.vista=e,v.querySelectorAll("[data-ver]").forEach(
r=>{r.dataset.ver===e?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),e==="separadores"&&Ue.precargar(),e==="efectos"&&(ae(),Aa.preparar())}function Ma(e,r){
let c=i("falta");if(c.hidden=!e,c.dataset.bien="false",sa(c,e),r){Xa(Ot[r]);let g=i(r);g.scrollIntoView({block:"center",behavior:Oe?"auto":"smooth"}),setTimeout(()=>g.focus({preventScroll:!0}),Oe?0:350)}}let pt=0;function Ht(e,r){
Ma(e),i("falta").dataset.bien=String(r),clearTimeout(pt),pt=setTimeout(()=>{i("falta").textContent===e&&Ma("")},r?8e3:25e3)}let Ya=null;function Ha(e,r,c){i("hoja").hidden&&(Ya=document.activeElement),i("hoja-t").textContent=
e,i("hoja-c").innerHTML=r;let g=i("hoja-b");g.textContent="",(c||[["Entendido",Ca,"fuerte"]]).forEach(([G,q,le])=>{let Fe=document.createElement("button");Fe.type="button",Fe.textContent=G,Fe.className=le==="fuerte"?"cb-\
fuerte":"cb-suave",Fe.onclick=q,g.appendChild(Fe)}),i("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),g.lastChild.focus({preventScroll:!0})}function Ca(){i("hoja").hidden=!0,document.documentElement.
classList.toggle("cb-tapado",Ue.abierta()),Ya&&Ya.focus&&Ya.focus({preventScroll:!0})}function $e(){let e=p==="aire",r=e||p==="volviendo";v.dataset.fase=p,v.dataset.mic=N?$?"mudo":"abierto":"cerrado",document.documentElement.
classList.toggle("cb-vivo",r),sa(i("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[p]),i("reloj").hidden=!r;let c=i("mic");c.querySelector(".cb-i").innerHTML=(N?$:O)?Pe.micno:
Pe.mic;let g=be?"Abriendo…":N?r?$?"Hablar":"Silenciar":"Cerrar":O?"Abrir micrófono":"Probar micrófono";sa(c.querySelector("b"),g),i("prueba").hidden=!N||p!=="lista",i("listos").hidden=p!=="lista",sa(i("m-donde"),r?"S\
ale al aire":"Fuera del aire solo la oyes tú"),i("m-donde").classList.toggle("cb-sale",r),Ea||l(t?"Parar la prueba":"Grabar 6 segundos y oírme");let G=i("aire");G.classList.toggle("cb-fin",p!=="lista"),sa(G.querySelector(
"b"),p==="lista"?"Salir al aire":p==="conectando"?"Cancelar":"Terminar"),sa(G.querySelector("small"),p==="lista"?"Te escucharán en toda la radio":p==="conectando"?"Todavía no te oyen":"La radio sigue con su programació\
n"),i("cambiar").hidden=!e,i("p-entrada").hidden=r,i("entrada-bien").hidden=!ge,["kbps","copia"].forEach(q=>{i(q).disabled=r}),v.querySelectorAll("[data-modo]").forEach(q=>q.setAttribute("aria-pressed",String(q.dataset.modo===
f.modo))),H(),Da(),Ze.pintar(),Aa.pintar(),Ja(),document.title=r?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}function Ja(){let e=$t(),r=e!=null&&e<=10;if(r){if(W||(W=Date.now(),ft([60,80,60])),e<=3.6&&Qt(
e),D&&Date.now()>=D){mt();return}}else W&&(W=0,bt());v.querySelectorAll("[data-abre]").forEach(xe=>{xe.hidden=!r,r&&sa(xe.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(e)))});let c=p==="aire"||p==="volviend\
o",g=Ue.queda(),G=$&&(g>0||!!Ue.cancion());v.querySelectorAll("[data-llave]").forEach(xe=>{xe.hidden=!c;let ha=String($);xe.dataset.cerrado!==ha&&(xe.dataset.cerrado=ha,xe.firstChild.innerHTML=$?Pe.micno:Pe.mic),sa(xe.querySelector(
"b"),$?"Micrófono cerrado":"Te oyen"),sa(xe.querySelector("small"),$?"Toca para hablar":"Toca para silenciar tu voz")});let q=i("alfin"),le=i("voz-on"),Fe=Aa.activa();if(le.hidden=Fe==="natural"||Fe==="locutor",q.hidden=
!c||!$||r||!(G||P),q.setAttribute("aria-pressed",String(P)),sa(q,(P?"Hablas al terminar":"Hablar al terminar")+(le.hidden?" la canción":"")+(P&&g?" · "+Math.floor(g/60)+":"+String(Math.floor(g%60)).padStart(2,"0"):"")),
!le.hidden){let xe=Aa.nombre(),ha=/^voz/i.test(xe)?xe:"Voz: "+xe;le.dataset.t!==ha&&(le.dataset.t=ha,le.innerHTML=ha+Pe.quitar,le.setAttribute("aria-label",ha+". Quitar el efecto"))}i("chips").hidden=q.hidden&&le.hidden,
v.dataset.extra=String(Math.min(2,(r?2:+!i("chips").hidden)+ +!i("mini").hidden))}setInterval(()=>{Ja();let e=new Date;sa(i("hora"),(e.getHours()%12||12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m\
.":" p. m.")),Wa(),p==="lista"&&(Da(),Ut()),y&&sa(i("reloj"),Nt((Date.now()-y)/1e3));let r=i("senal"),c=F&&F.ws?F.ws.bufferedAmount:0;if(r.hidden=p!=="aire",p==="aire"){let g=c>f.kbps*125*4;sa(r,g?"Internet lento: puede \
cortarse":"Conexión buena"),r.dataset.tono=g?"mal":"bien"}},500);function Ut(){let e=!!i("clave").value;try{e=e||i("clave").matches(":-webkit-autofill")}catch{}let r={mic:!!N&&Le||O,titulo:!!i("titulo").value.trim(),clave:ge||
e&&!!i("usuario").value.trim()};v.querySelectorAll("[data-ir]").forEach(c=>{let g=String(r[c.dataset.ir]);c.dataset.si!==g&&(c.dataset.si=g,c.setAttribute("aria-label",c.textContent+(r[c.dataset.ir]?": listo":": falta")))})}
function Na(e){P=!1,D=W=0,bt(),$=e,L&&Ee(la,e?0:1,.012),k=0,Ue.alDia(),$e()}let nt=()=>!document.hidden||Ze.oye(),$t=()=>{if(!P||!$||!nt())return null;if(D)return Math.max(0,(D-Date.now())/1e3);let e=Ue.queda();return e>
0?e:null};function mt(){Na(!1),z("Tu micrófono está abierto: ya te oyen.",!0),ft([220])}function Ft(){if(P){if(!nt()){P=!1,U&&(U.cerro=!0),Ja();return}W&&Date.now()-W>3500?mt():(D=Date.now()+5e3,W=W||Date.now(),Ja())}}
function bt(){if(ee){try{ee.disconnect()}catch{}ee=null}}function Qt(e){ee||!fe||!Ze.oye()||(ee=L.createGain(),ee.gain.value=.14,ee.connect(fe),[3,2,1].forEach(r=>{let c=L.currentTime+e-r;if(c<L.currentTime)return;let g=L.
createOscillator(),G=L.createGain();g.frequency.value=r>1?880:1320,G.gain.setValueAtTime(0,c),G.gain.linearRampToValueAtTime(1,c+.01),G.gain.exponentialRampToValueAtTime(.001,c+.16),g.connect(G),G.connect(ee),g.start(c),
g.stop(c+.18)}))}v.querySelectorAll("[data-abre-ya]").forEach(e=>{e.onclick=()=>Na(!1)}),v.querySelectorAll("[data-abre-no]").forEach(e=>{e.onclick=()=>{Na(!0),z("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});
let ot=()=>{N?Na(!$):i("mic").click()};v.querySelectorAll("[data-llave]").forEach(e=>{e.onclick=ot}),i("alfin").onclick=()=>{P=!P,Ue.alDia(),Ja()},i("voz-on").onclick=()=>Aa.quitar(),i("e-probar").onclick=()=>u(),i("mic").
onclick=async()=>{if(!N){await Me()&&(O=!1,$e(),Ke("Habla para probar: el fuego se mueve con tu voz.","bien"),Ze.abierto());return}if(p==="lista"){ke(),Ze.cerrado(),O=!0,Ke("Micrófono cerrado: si sales así, no te oyen."),
$e();return}ot()},i("aire").onclick=Ce,i("grabarme").onclick=u,i("entrada").addEventListener("submit",e=>{e.preventDefault(),J()}),i("ver").onclick=e=>{let r=i("clave"),c=r.type==="password";r.type=c?"text":"password",e.
currentTarget.setAttribute("aria-pressed",String(c)),e.currentTarget.setAttribute("aria-label",c?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>i(e).addEventListener("input",()=>{ge=!1,i("entrada-\
bien").hidden=!0,Oa(e==="usuario"&&/@/.test(i("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Ma("")})),i("titulo").addEventListener("input",()=>{f.titulo=i("titulo").value,h(),Ma(""),
H()}),i("habla").addEventListener("input",()=>{f.habla=i("habla").value,h()}),i("cambiar").onclick=()=>{et(),at();let e=i("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},
1800)},i("cual").onchange=e=>{we=e.target.value,Ye=0,xa=S.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),N&&Me()},v.querySelectorAll("[data-modo]").forEach(
e=>{e.onclick=()=>{f.modo=e.dataset.modo,h(),Ve(),$e(),N&&Me()}}),i("vol").oninput=e=>{f.vol=Number(e.target.value),h(),L&&Ee(_e,f.vol/100)},i("kbps").onchange=e=>{f.kbps=Number(e.target.value),h()},i("copia").onchange=e=>{
f.copia=e.target.checked,h()},i("anuncia").onchange=e=>{f.anuncia=e.target.checked,h()},v.querySelectorAll("[data-ver]").forEach(e=>{e.onclick=()=>Xa(e.dataset.ver)}),v.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=
()=>{e.dataset.ir==="mic"?(Xa("mic"),N||i("mic").click()):Ma("",e.dataset.ir)}}),v.addEventListener("click",e=>{let r=e.target.closest("[data-hoja]");if(r){let[c,g]=pn(a)[r.dataset.hoja];Ha(c,g)}else e.target.id==="cb-ho\
ja"&&p!=="conectando"&&Ca()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!i("hoja").hidden&&p!=="conectando"){Ca();return}let r=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.
activeElement.type!=="range",c=!e.ctrlKey&&!e.metaKey&&!e.altKey&&!r&&i("hoja").hidden;if((e.key==="m"||e.key==="M")&&c&&!e.repeat&&N&&p!=="lista"){ot();return}if((e.key==="e"||e.key==="E")&&c&&N){Aa.tecla(!0);return}!e.
ctrlKey&&!e.metaKey&&!e.altKey&&i("hoja").hidden&&(Ue.abierta()||!r)&&Ue.tecla(e)||Ue.abierta()||(e.key==="o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&
i("hoja").hidden&&Ze.alternar()}),document.addEventListener("keyup",e=>{(e.key==="e"||e.key==="E")&&Aa.tecla(!1)}),window.addEventListener("blur",()=>Aa.tecla(!1)),n(),i("titulo").value=f.titulo||"",i("habla").value=f.habla||
"",i("vol").value=f.vol,i("kbps").value=String(f.kbps),i("copia").checked=f.copia!==!1,i("anuncia").checked=f.anuncia!==!1,f.usuario&&(i("usuario").value=f.usuario,i("usuario").autocomplete="username",i("clave").autocomplete=
"current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==a.officialHost&&/sslip\.io$/.test(location.hostname)&&Ke("Estás en la dirección antigua. Mejor abre la cabina en "+a.officialHost+".","ojo"),$e(),
qa(),window.__afCabina={fase:()=>p,mudo:()=>$,confirmada:()=>ea,nivel:()=>ne,sale:()=>He,mesa:()=>Ue._(),efectos:()=>Aa._(),audifonos:()=>Ze._(),opciones:()=>Object.assign({},f)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="30";var a={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(a.gamesUrl="http://localhost:5073/juegos?incrustado=radio",a.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",a.officialHost="localhost",a.webOrigin=(function(){var n="";try{var s=location.ancestorOrigins;s&&s.length&&(n=s[0])}catch{}if(!n)try{n=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(n)?n:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(n){n.preventDefault(),window.__afInstallPrompt=
n;var s=document.getElementById("af-cta-install");s&&s.classList.add("ready")});var o=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,b=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),C=/[?&]afforce=1/.test(location.search),d=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);d&&document.documentElement.classList.add("af-account");var I="Vol\
vemos en un momento";d||(function(){var n=window.vueComponent;function s(w){return typeof w!="function"?w:function(z,B){try{B.locale="es_ES",B.localeShort="es",B.localeWithDashes="es-US";var se=B.componentProps&&B.componentProps.
player;se&&!se.offlineText&&(se.offlineText=I)}catch{}return w.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return n},set:function(w){n=s(w)}}),n&&(window.vueComponent=
n)}catch{}})();var E=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),T=E&&/[?&]original=1/.test(location.search),v=E&&!T,i=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),f=!d&&/^(embed|history|embed-requests)$/.test(i),h=!d&&/^(podcasts?|ondemand)(\/|$)/.test(i);if(f?document.documentElement.classList.add("af-widget"):h?document.documentElement.classList.add("af-segunda"):!d&&!E&&
document.documentElement.classList.add("af-radio"),i==="schedule"){location.replace("/public/"+a.shortcode+"#programacion");return}if(v){document.documentElement.classList.add("af-cabina");var p=function(){var n=document.
getElementById("webdj");return n&&(n.id="webdj-original",n.hidden=!0),!!n};if(!p()){var O=new MutationObserver(function(){p()&&O.disconnect()});O.observe(document.documentElement,{childList:!0,subtree:!0})}}var P=(function(){
try{return window.self!==window.top}catch{return!0}})();P&&document.documentElement.classList.add("af-embedded");var D=!P&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);D&&document.documentElement.classList.add("af-standalone");var W=!1;if(P){window.addEventListener("message",function(n){if(!(n.source!==window.parent||n.origin!==a.webOrigin)){var s=n.data;s&&s.af==="web"&&s.tipo==="\
hola"&&(W=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},a.webOrigin)}catch{}}function ee(n){if(!W)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:n},a.webOrigin),!0}catch{return!1}}
function fe(n){try{window.open(n,"_blank","noopener")}catch{}}(function(){var n=document.querySelector('meta[name="theme-color"]');n||(n=document.createElement("meta"),n.name="theme-color",document.head.appendChild(n)),n.
content=a.themeColor,d||(document.title=E?"Cabina · Avivando el Fuego Radio":a.title),document.documentElement.lang="es"})();var U=(function(){var n,s,w,z,B=0,se=!1,ne=0,re=0,A,j,k,ie,Q,te=[],ce=0,Ae=.75,Oe=.75,Se=12,De=new Float32Array(
Se*3),He=1e3/30,ya=!1,wa="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ca=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Se+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Se+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function Ta(R,J){var X=s.createShader(R);return s.shaderSource(X,J),s.compileShader(X),s.getShaderParameter(X,s.COMPILE_STATUS)?X:(console.warn("[af13]",s.getShaderInfoLog(X)),null)}function Ea(){var R=Ta(s.VERTEX_SHADER,
wa),J=Ta(s.FRAGMENT_SHADER,ca);if(!R||!J||(w=s.createProgram(),s.attachShader(w,R),s.attachShader(w,J),s.linkProgram(w),!s.getProgramParameter(w,s.LINK_STATUS)))return!1;s.useProgram(w);var X=s.createBuffer();s.bindBuffer(
s.ARRAY_BUFFER,X),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW);var Ce=s.getAttribLocation(w,"p");return s.enableVertexAttribArray(Ce),s.vertexAttribPointer(Ce,2,s.FLOAT,!1,0,0),A=s.getUniformLocation(
w,"uTime"),j=s.getUniformLocation(w,"uTrail"),k=s.getUniformLocation(w,"uAspect"),ie=s.getUniformLocation(w,"uBoost"),z=s.createTexture(),s.bindTexture(s.TEXTURE_2D,z),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,
yt()),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,
s.TEXTURE_MAG_FILTER,s.LINEAR),s.uniform1i(s.getUniformLocation(w,"uMask"),0),s.enable(s.BLEND),s.blendFunc(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA),!0}function t(R){if(Q=R,n=document.createElement("canvas"),n.id="af-firetext-\
canvas",s=n.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!s||!Ea())return s=null,!1;R.appendChild(n),l(),window.addEventListener("resize",l,{passive:!0}),n.addEventListener("webglcontextlost",function(X){
X.preventDefault(),ya=!0,V(),Q.classList.remove("af-arde")}),n.addEventListener("webglcontextrestored",function(){ya=!1,Ea()&&(l(),o?_():document.hidden||M())});function J(X,Ce){var na=Q.getBoundingClientRect(),Je=(X-na.
left)/na.width,oa=1-(Ce-na.top)/na.height;Je<-.1||Je>1.1||oa<-.1||oa>1.1||(te.unshift({x:Je,y:oa,s:1}),te.length>Se&&(te.length=Se),ce=performance.now())}return window.addEventListener("pointermove",function(X){J(X.clientX,
X.clientY)},{passive:!0}),window.addEventListener("touchmove",function(X){var Ce=X.touches[0];Ce&&J(Ce.clientX,Ce.clientY)},{passive:!0}),!0}function l(){if(n){var R=Math.min(window.devicePixelRatio||1,b?3:2),J=n.clientWidth||
700,X=n.clientHeight||350;n.width=Math.round(J*R),n.height=Math.round(X*R),s.viewport(0,0,n.width,n.height),k&&(s.useProgram(w),s.uniform1f(k,J/X))}}function u(R){if(se&&(C?B=setTimeout(function(){u(performance.now())},50):
B=requestAnimationFrame(u),!(!C&&R-re<He))){re=R,ne||(ne=R);var J=(R-ne)/1e3;Ae+=(Oe-Ae)*.06,R-ce>2200&&(te.unshift({x:.5+.38*Math.sin(J*.5),y:.62+.18*Math.sin(J*.33+1.7),s:.6}),te.length>Se&&(te.length=Se));for(var X=0;X<
Se;X++){var Ce=te[X];Ce?(Ce.s*=.945,De[X*3]=Ce.x,De[X*3+1]=Ce.y,De[X*3+2]=Ce.s):De[X*3+2]=0}s.uniform1f(A,J),s.uniform1f(ie,Ae),s.uniform3fv(j,De),s.drawArrays(s.TRIANGLE_STRIP,0,4),Q.classList.add("af-arde")}}function M(){
se||!s||ya||(se=!0,re=0,C?B=setTimeout(function(){u(performance.now())},30):B=requestAnimationFrame(u))}function V(){C||(se=!1,B&&(cancelAnimationFrame(B),clearTimeout(B)),B=0)}function _(){!s||ya||(s.uniform1f(A,6),s.uniform1f(
ie,.9),De[0]=.5,De[1]=.6,De[2]=.9,s.uniform3fv(j,De),s.drawArrays(s.TRIANGLE_STRIP,0,4),Q.classList.add("af-arde"))}return{mount:function(R){R.setAttribute("role","img"),R.setAttribute("aria-label","Avivando el Fuego"),R.
innerHTML=it("grande");var J=!1;try{J=t(R)}catch{}J&&(o?_():M())},play:function(){o||M()},pause:V,setIntensity:function(R){Oe=.55+Math.max(0,Math.min(1,R))*.75}}})(),$=(function(){var n=28,s=[],w,z=0,B=!1,se=0;function ne(A){
w=document.createElement("div"),w.id="af-viz";for(var j=0;j<n;j++){var k=document.createElement("span");k.className="af-viz-bar",w.appendChild(k),s.push(k)}A.appendChild(w)}function re(){if(B){var A=0;se+=.06;for(var j=0;j<
n;j++){var k=.45+.4*Math.sin(se+j*.5)*Math.sin(se*.7+j);k=.15+Math.abs(k)*.85,s[j].style.transform="scaleY("+k.toFixed(3)+")",A+=k}U.setIntensity(A/n||0),C?z=setTimeout(re,90):z=requestAnimationFrame(re)}}return{mount:function(A){
ne(A)},play:function(){B||(B=!0,re())},pause:function(){C||(B=!1,z&&(cancelAnimationFrame(z),clearTimeout(z)),z=0)}}})();function y(n){var s=document.createElement("div");return s.innerHTML=n.trim(),s.firstChild}var pe='\
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1\
-5 0-8z"/></svg>',je='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="\
3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Qe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hi\
dden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',he='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hid\
den="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',ea='<svg viewBox="0 0 24 24" fill="none" stroke="curre\
ntColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',F='<header id="af-hero"><span id="af-live" role="status"><i></i>\
<b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+a.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-ga\
mes" type="button">'+he+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+a.ministryUrl+'" target="_blank" rel="noopener">'+pe+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+je+'<span>Co\
mpartir</span></button><button id="af-cta-install" type="button">'+Qe+"<span>Instalar app</span></button></div></header>",K='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np\
">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+a.station+'</b\
></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',ge='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&time\
s;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button\
 class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong\
>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta págin\
a en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div \
class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li\
></ol></div></div></div>',de='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Par\
a dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class=\
"af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',fa='\
<div id="af-toast" role="status" aria-live="polite"></div>',ga='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="but\
ton" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+a.ministryUrl+'" target="_blank" rel="noopener">'+pe+'<span>M\
inisterio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',L=(function(){var n=[1e3,2e3,4e3,8e3,15e3,3e4],s=12e3,w=15e3,z=2e4,
B="/listen/"+a.shortcode+"/",se="/hls/"+a.shortcode+"/",ne={normal:[["mp3",B+"radio.mp3"],["hls",se+"aac_hifi.m3u8"],["aac",B+"ligero.aac"]],ligero:[["aac",B+"ligero.aac"],["hls",se+"aac_lofi.m3u8"],["mp3",B+"radio.mp3"]]},
re=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,A={},j=0;(function(){try{var H=JSON.parse(localStorage.getItem("af:senal")||"null");H&&H.ua===navigator.userAgent&&H.no.forEach(
function(Z){A[Z]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(A.mp3=2)})();var k=null,ie=!1,Q="idle",te=0,ce=0,Ae=0,Oe=0,Se=0,De=0,He=0,ya=-1,wa=0,ca=Ea(),Ta=[];function Ea(){try{var H=localStorage.getItem("af:c\
alidad");if(H==="normal"||H==="ligero")return H}catch{}var Z=navigator.connection;return Z&&(Z.saveData||/(^|-)(2g|3g)$/.test(String(Z.effectiveType||"")))?"ligero":"normal"}function t(){for(var H=[],Z=[/^https:/.test(location.
protocol)&&location.hostname!=="localhost"?location.origin:null].concat(a.servers),ue=0;ue<Z.length;ue++)Z[ue]&&H.indexOf(Z[ue])<0&&H.push(Z[ue]);return H}function l(){for(var H=ne[ca],Z=0;Z<H.length;Z++)if(!A[H[Z][0]])return H[Z];
return A={},H[0]}function u(H){if(ie){A[l()[0]]=H;for(var Z=0,ue=ne[ca];Z<ue.length;Z++)if(!A[ue[Z][0]]){X();return}ja()}}function M(){var H=t(),Z=l(),ue=H[ce%H.length]+Z[1];return Z[0]==="hls"?ue:ue+"?af="+Date.now()}function V(H){
Q!==H&&(Q=H,_())}function _(){for(var H=0;H<Ta.length;H++)try{Ta[H](Q)}catch{}}function R(){return n[Math.min(Math.max(te,1)-1,n.length-1)]}function J(){return k||(k=new Audio,k.preload="none",k.setAttribute("playsinline",
""),k.addEventListener("playing",Ce),k.addEventListener("timeupdate",Je),k.addEventListener("waiting",va),k.addEventListener("stalled",va),k.addEventListener("progress",function(){!j&&k.readyState===0&&(j=setTimeout(function(){
k.readyState===0&&u(2)},re))}),k.addEventListener("error",function(){k.getAttribute("src")&&(ie&&l()[0]==="hls"?u(1):ja())}),k.addEventListener("ended",function(){ja()}),k.addEventListener("pause",Fa),La(),k)}function X(){
if(clearTimeout(Ae),clearTimeout(Oe),clearTimeout(j),Ae=j=0,!!ie){if(J(),navigator.onLine===!1){V("offline");return}V(te?"reconnecting":"connecting"),wa=Date.now()+1500;try{k.pause()}catch{}k.src=M(),He=Date.now(),ya=-1;
var H=null;try{H=k.play()}catch{}H&&H.catch&&H.catch(function(Z){if(ie){var ue=Z&&Z.name;if(ue!=="AbortError"){if(ue==="NotAllowedError"){V("tap");return}ja()}}}),Oe=setTimeout(ja,w),$a()}}function Ce(){clearTimeout(Oe),
He=Date.now(),V("playing"),na(),clearTimeout(Se),te&&(Se=setTimeout(function(){te=0,_()},z))}function na(){var H=[];for(var Z in A)A[Z]===2&&H.push(Z);try{H.length&&localStorage.setItem("af:senal",JSON.stringify({ua:navigator.
userAgent,no:H}))}catch{}}function Je(){var H=k.currentTime;H!==ya&&(ya=H,He=Date.now(),ie&&(Q==="buffering"||Q==="reconnecting"||Q==="connecting")&&!k.paused&&V("playing"))}var oa=0;function va(){oa||!ie||Q!=="playing"||
k.readyState>2||(oa=setTimeout(function(){oa=0,ie&&Q==="playing"&&k.readyState<3&&V("buffering")},450))}function $a(){clearInterval(De),De=setInterval(function(){if(!ie){clearInterval(De),De=0;return}(Q==="playing"||Q===
"buffering")&&Date.now()-He>s&&ja()},2e3)}function ja(){if(ie&&!(Q==="reconnecting"&&Ae)){clearTimeout(Oe),clearTimeout(Se),clearTimeout(j);for(var H in A)A[H]===1&&delete A[H];if(te++,ce++,navigator.onLine===!1){V("offl\
ine");return}V("reconnecting"),Ae=setTimeout(X,R())}}function Fa(){!ie||Date.now()<wa||Q==="reconnecting"&&Ae||(clearTimeout(Oe),te++,V("reconnecting"),Ae=setTimeout(X,te<=1?1500:R()))}function Qa(){ie=!0,te=0,ce=0,J(),X(),
Ie.manejar(),Ie.actualizar()}function _a(){if(ie=!1,clearTimeout(Ae),clearTimeout(Oe),clearTimeout(Se),clearTimeout(j),clearInterval(De),Ae=Oe=Se=De=0,k){wa=Date.now()+1500;try{k.pause()}catch{}k.removeAttribute("src");try{
k.load()}catch{}}V(k?"paused":"idle")}function Ra(){ie&&Q!=="tap"?_a():Qa()}function Ga(H){if(!(H!=="normal"&&H!=="ligero")){try{localStorage.setItem("af:calidad",H)}catch{}H!==ca&&(ca=H,ce=0,ie&&(te=0,X()),_())}}function La(){
if(k){var H=document.querySelector('.radio-control-volume-slider input[type="range"]');if(H){var Z=Number(H.value)/(Number(H.max)||100);isFinite(Z)&&(k.volume=Math.max(0,Math.min(1,Z)))}var ue=document.querySelector(".ra\
dio-control-volume button");if(ue){var ba=String(ue.getAttribute("aria-label")||ue.getAttribute("title")||"").toLowerCase();k.muted=!!ba&&!/^(silenciar|mute)/.test(ba)}}}function Ka(H){var Z=H.closest&&H.closest(".dropdo\
wn");if(Z){var ue=Z.querySelector(".dropdown-toggle"),ba=Z.querySelector(".dropdown-menu");ue&&(ue.classList.remove("show"),ue.setAttribute("aria-expanded","false")),ba&&ba.classList.remove("show")}}var et={connecting:"C\
onectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function Wa(){var H=document.documentElement,Z=ie&&
Q!=="tap";H.classList.toggle("af-sonando",Z),H.classList.toggle("af-ocupado",Z&&Q!=="playing");var ue=document.querySelector(".radio-control-play-button");if(ue){var ba=Z?"Pausar la radio":"Escuchar la radio",Za=Z?Q==="p\
laying"?"Detener":Q==="offline"?"Sin internet":Q==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ue.getAttribute("data-af")!==Za&&ue.setAttribute("data-af",Za),ue.getAttribute("aria-label")!==ba&&(ue.setAttribute(
"aria-label",ba),ue.setAttribute("title",ba))}var ka=document.getElementById("af-estado"),qa=document.querySelector(".radio-controls");if(!ka&&qa&&(ka=y('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),qa.
insertAdjacentElement("afterend",ka)),ka){var Da=ie?Q==="reconnecting"?te>2?"Se cortó la señal · reconectando sola (intento "+te+")…":"Se cortó la señal · volviendo a conectar…":et[Q]||"":"";ka.textContent!==Da&&
(ka.textContent=Da),ka.hidden=!Da}var Pa=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Pa&&Pa.firstChild&&Pa.firstChild.nodeType===3){var Ba=ca==="ligero"?"Ahorra datos":"Calidad normal";Pa.firstChild.
nodeValue!==Ba&&(Pa.firstChild.nodeValue=Ba)}}function at(){document.addEventListener("click",function(Z){var ue=Z.target;if(!(!ue||!ue.closest)){if(ue.closest(".radio-control-play-button")){Z.preventDefault(),Z.stopImmediatePropagation(),
Ra();return}var ba=ue.closest(".radio-control-select-stream .dropdown-item");if(ba){Z.preventDefault(),Z.stopImmediatePropagation(),Ga(/ahorra|ligero|64\s?kbps|\.aac/i.test(ba.textContent||"")?"ligero":"normal"),Ka(ba),Wa();
return}ue.closest(".radio-control-volume button")&&setTimeout(La,0)}},!0),document.addEventListener("input",function(Z){Z.target&&Z.target.closest&&Z.target.closest(".radio-control-volume-slider")&&La()},!0),window.addEventListener(
"online",function(){ie&&Q!=="playing"&&(te=Math.max(te,1),X())}),window.addEventListener("offline",function(){ie&&Q!=="playing"&&(clearTimeout(Ae),Ae=0,V("offline"))});function H(){document.hidden||!ie||(Q==="reconnectin\
g"||Q==="offline"||k&&k.paused&&Q!=="tap"||(Q==="playing"||Q==="buffering")&&Date.now()-He>s)&&(te=Math.max(te,1),X())}document.addEventListener("visibilitychange",H),window.addEventListener("pageshow",H),window.addEventListener(
"focus",H),Ta.push(function(){Wa(),Ie.actualizar()})}return{instalar:at,play:Qa,pause:_a,toggle:Ra,pintar:Wa,ponerCalidad:Ga,estado:function(){return Q},sonando:function(){return ie&&Q!=="tap"},calidad:function(){return ca},
_audio:function(){return k},_intento:function(){return te},_forma:function(){return l()[0]}}})();function ye(n){return String(n||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var Ie=(function(){var n="mediaSession"in navigator?navigator.mediaSession:null,s="",w=null,z=0;function B(){if(!n)return;function A(j,k){
try{n.setActionHandler(j,k)}catch{}}A("play",function(){L.play()}),A("pause",function(){L.pause()}),A("stop",function(){L.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(j){
A(j,null)})}function se(){var A=la();return w&&(!A.title||w.at>Date.now()-3e4)&&(A={title:w.title||A.title,artist:w.artist||A.artist,art:w.art||A.art}),A}function ne(){if(n){var A=se(),j=ye(A.title)||a.station,k=ye(A.artist)||
(A.title?a.station:a.tagline),ie=A.art||a.logo,Q=j+"|"+k+"|"+ie,te=n.metadata,ce=!!te&&te.title===j&&te.artist===k&&!!te.artwork&&te.artwork.length===6;if((Q!==s||!ce)&&typeof window.MediaMetadata=="function")try{n.metadata=
new window.MediaMetadata({title:j,artist:k,album:a.station,artwork:[96,128,192,256,384,512].map(function(Ae){return{src:ie,sizes:Ae+"x"+Ae}})}),s=Q}catch{}try{n.playbackState=L.sonando()?"playing":L.estado()==="idle"?"no\
ne":"paused"}catch{}clearTimeout(z),L.sonando()&&(z=setTimeout(re,2e4))}}function re(){!window.fetch||!L.sonando()||fetch("/api/nowplaying/"+a.shortcode,{cache:"no-store"}).then(function(A){return A.json()}).then(function(A){
var j=A&&A.now_playing&&A.now_playing.song;j&&(w={title:j.title||j.text||"",artist:j.artist||"",art:j.art||"",at:Date.now()})}).catch(function(){}).then(ne)}return{manejar:B,actualizar:ne,consultar:re}})();!d&&!E&&L.instalar(),
window.__afRadio=L;function ze(){var n=navigator.userAgent;return/iPhone|iPad|iPod/i.test(n)?"ios":/Android/i.test(n)?"android":"desktop"}var _e='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2\
" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',aa=(function(){var n=0;function s(A){var j=String(A.
title||A.name||"").trim();return A.type==="streamer"?/@/.test(j)||!j?"Programa en vivo":j:/pr[eé]dica/i.test(j)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(j)?"Adoración y ministración":/alabanza|coros/i.test(j)?
"Alabanza y coros":j}function w(A){return new Date(A).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function z(A){var j=new Date(A),k=new Date,ie=new Date(Date.now()+
864e5);return j.toDateString()===k.toDateString()?"Hoy":j.toDateString()===ie.toDateString()?"Mañana":j.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Q){return Q.toUpperCase()})}function B(A){var j=[];
return A.slice().sort(function(k,ie){return k.start_timestamp-ie.start_timestamp}).forEach(function(k){var ie=k.start_timestamp*1e3,Q=Math.ceil(k.end_timestamp/300)*3e5,te=s(k),ce=j[j.length-1];if(ce&&ce.n===te&&ie<=ce.f+
6e4){ce.f=Math.max(ce.f,Q);return}j.push({n:te,a:ie,f:Q,vivo:k.type==="streamer"})}),j}function se(A){var j=document.getElementById("af-prog-lista"),k=Date.now(),ie="";j&&(j.textContent="",B(A).filter(function(Q){return Q.
f>k}).forEach(function(Q){var te=Q.a<=k+6e4,ce=te?"Ahora":z(Q.a);if(ce!==ie){var Ae=document.createElement("li");Ae.className="af-dia",Ae.textContent=ce,j.appendChild(Ae),ie=ce}var Oe=document.createElement("li"),Se=document.
createElement("b"),De=document.createElement("span");if(Oe.className="af-bloque"+(te?" on":"")+(Q.vivo?" vivo":""),Se.textContent=Q.n,De.textContent=(te?"Hasta las ":w(Q.a)+" a ")+w(Q.f),Oe.appendChild(Se),Oe.appendChild(
De),te){var He=document.createElement("i");He.style.width=Math.min(100,Math.max(3,(k-Q.a)/(Q.f-Q.a)*100))+"%",Oe.appendChild(He)}j.appendChild(Oe)}),j.children.length||ne("Música cristiana las 24 horas."))}function ne(A){
var j=document.getElementById("af-prog-lista");if(j){j.textContent="";var k=document.createElement("li");k.className="af-dia",k.textContent=A,j.appendChild(k)}}function re(){x("af-prog"),!(Date.now()-n<6e4)&&(n||ne("Busc\
ando la programación…"),fetch("/api/station/"+a.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(A){return A.ok?A.json():Promise.reject()}).then(function(A){n=Date.now(),se(A)}).catch(function(){n=0,ne(
"No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:re}})(),Ge='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label\
="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';function pa(){if(!(d||T||document.getElementById("af-hero"))){var n=document.
querySelector("main")||document.querySelector(".public-page")||document.body;if(f){m(),setInterval(function(){L.pintar(),Ie.actualizar()},1500);return}if(v){Vt({CFG:a,letras:it("chico"),donde:n,limpiarTitulo:ye,movil:b});
return}n.insertAdjacentElement("afterbegin",y(F)),document.body.appendChild(y(Ge)),h&&document.getElementById("af-hero").appendChild(y('<a id="af-volver" href="/public/'+a.shortcode+'">Volver a la radio</a>')),document.body.
appendChild(y(K)),document.body.appendChild(y(ge)),document.body.appendChild(y(de)),document.body.appendChild(y(fa)),P||document.body.appendChild(y(ga)),U.mount(document.getElementById("af-firetext")),$.mount(document.getElementById(
"af-viz-mount")),o||$.play();var s=ze(),w=document.querySelector('.af-tab[data-tab="'+s+'"]'),z=document.querySelector('.af-pane[data-pane="'+s+'"]');if(w&&w.classList.add("active"),z&&z.classList.add("active"),be(),m(),
We(),!P&&location.hash==="#juegos"&&location.hostname===a.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Le.open()}if(location.hash==="#programacion"){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}aa.abrir()}if(!P&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}D||x("af-inst")}}}function la(){
function n(z){var B=document.querySelector(z);return B?(B.innerText||"").trim():""}var s=document.querySelector("img.album_art"),w=n(".now-playing-title");return w===I&&(w=""),{title:w,artist:n(".now-playing-artist"),art:s?
s.src:""}}function ma(){var n=la();document.getElementById("af-np-art").src=n.art||"",document.getElementById("af-np-title").textContent=n.title||"—",document.getElementById("af-np-artist").textContent=n.artist||""}function m(){
Ie.manejar(),Ie.actualizar(),L.pintar()}function x(n){var s=document.getElementById(n);s&&(n==="af-np"&&(ma(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(ma,1500)),s.classList.add("show"),document.
body.style.overflow="hidden")}function N(n){var s=document.getElementById(n);s&&(s.classList.remove("show"),document.body.style.overflow="",n==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}
function me(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),x("af-inst")}function be(){document.addEventListener("click",
function(n){var s=n.target.closest&&n.target.closest("a.album-art");if(s){n.preventDefault(),x("af-np");return}if(n.target.closest&&n.target.closest("#af-cta-install")){if(n.preventDefault(),P){fe(a.radioUrl+"#instalar");
return}me();return}if(n.target.closest&&n.target.closest("#af-cta-share")){n.preventDefault(),xa();return}if(n.target.closest&&n.target.closest("#af-cta-games")){if(n.preventDefault(),ee(a.webGames))return;if(P){fe(a.radioUrl+
"#juegos");return}Le.open();return}if(n.target.closest&&n.target.closest("#af-cta-ministry")&&ee(a.webMinistry)){n.preventDefault();return}if(n.target.closest&&n.target.closest("#af-games-x")){n.preventDefault(),Le.close(
!0);return}if(n.target.closest&&n.target.closest("#af-games-play")){n.preventDefault();var w=document.querySelector(".radio-control-play-button");w&&w.click(),setTimeout(Le.sync,250);return}if(n.target.closest&&n.target.
closest("#af-prog-chip")){n.preventDefault(),aa.abrir();return}if(n.target.closest&&n.target.closest("#af-timer-chip")){n.preventDefault();var z=document.getElementById("af-timer-cancel");z&&(z.hidden=!ae.end),x("af-time\
r");return}var B=n.target.closest&&n.target.closest(".af-opt");if(B){Be(parseInt(B.getAttribute("data-min"),10));return}if(n.target.closest&&n.target.closest("#af-timer-cancel")){oe(!1);return}var se=n.target.getAttribute&&
n.target.getAttribute("data-close");if(se){N(se);return}if(n.target.classList&&n.target.classList.contains("af-overlay")){N(n.target.id);return}var ne=n.target.getAttribute&&n.target.getAttribute("data-tab");if(ne){document.
querySelectorAll(".af-tab").forEach(function(A){A.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(A){A.classList.remove("active")}),n.target.classList.add("active");var re=document.querySelector(
'.af-pane[data-pane="'+ne+'"]');re&&re.classList.add("active")}}),document.addEventListener("keydown",function(n){n.key==="Escape"&&(N("af-np"),N("af-inst"),N("af-timer"))})}var Le=(function(){var n=null,s=!1,w=0;function z(){
if(n){var ne=Ve(),re=document.getElementById("af-games-play");re&&(re.classList.toggle("on",ne),re.setAttribute("aria-label",ne?"Pausar la radio":"Seguir la radio"));var A=la(),j=document.getElementById("af-games-np");j&&
(j.querySelector("span").textContent=ne?"La radio sigue sonando":"La radio está en pausa",j.querySelector("b").textContent=A.title?A.title+(A.artist?" · "+A.artist:""):"")}}function B(){if(location.hostname!==a.officialHost){
location.href=a.radioUrl+"#juegos";return}if(n=n||document.getElementById("af-games"),!(!n||s)){var ne=document.getElementById("af-games-frame");if(!ne.firstChild){var re=document.createElement("iframe");re.src=a.gamesUrl,
re.title="Juegos del ministerio",re.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),re.setAttribute("allowfullscreen",""),ne.appendChild(re)}n.hidden=!1,s=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}z(),clearInterval(w),w=setInterval(z,2e3)}}function se(ne){if(!(!n||!s)&&(n.hidden=!0,s=!1,document.documentElement.classList.remove("af-games-o\
pen"),clearInterval(w),w=0,ne))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){s&&se(!1)}),{open:B,close:se,sync:z}})(),Re=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function we(){for(var n=document.querySelectorAll(".radio-control-select-stream"),s=0;s<n.length;s++)for(var w=document.createTreeWalker(
n[s],NodeFilter.SHOW_TEXT,null),z;z=w.nextNode();){var B=(z.nodeValue||"").trim();if(B){for(var se=0;se<Re.length;se++)if(Re[se][0].test(B)){B!==Re[se][1]&&(z.nodeValue=Re[se][1]);break}}}}var Xe=0;function Ne(n){var s=document.
getElementById("af-toast");s&&(s.textContent=n,s.classList.add("show"),clearTimeout(Xe),Xe=setTimeout(function(){s.classList.remove("show")},3400))}function ia(){var n=a.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(a.shareUrl).then(function(){Ne("Enlace copiado: "+n)},function(){Ne("Comparte: "+n)}):Ne("Comparte: "+n)}function xa(){var n={title:a.station,text:"Escucha "+a.
station+" en vivo, las 24 horas.",url:a.shareUrl};if(navigator.share){navigator.share(n).catch(function(s){(!s||s.name!=="AbortError")&&ia()});return}ia()}function ra(){var n=document.querySelector(".public-page .card .c\
ard-body.buttons");if(n){document.getElementById("af-next")||(n.insertAdjacentElement("afterbegin",y('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),Ye="",S()),document.getElementById("af-timer-chip")||
(n.appendChild(y('<button id="af-timer-chip" type="button">'+ea+"<span>Temporizador</span></button>")),ta()),document.getElementById("af-prog-chip")||n.appendChild(y('<button id="af-prog-chip" type="button">'+_e+"<span>P\
rogramación</span></button>"));var s=n.querySelector('a:not([href$=".pls"]) span');s&&s.textContent!=="Historial"&&(s.textContent="Historial")}}var Ye="";function S(){document.hidden||!window.fetch||fetch("/api/nowplayi\
ng/"+a.shortcode,{cache:"no-store"}).then(function(n){return n.json()}).then(function(n){Y.poner(n);var s=n&&!(n.live&&n.live.is_live)&&n.playing_next&&n.playing_next.song,w=document.getElementById("af-next");if(w){var z=s?
s.title?s.title+(s.artist?" · "+s.artist:""):s.text||"":"";z&&z!==Ye&&(w.querySelector("b").textContent=z,Ye=z),w.hidden=!z}}).catch(function(){})}var Y=(function(){var n="";function s(w){var z=w&&w.live&&w.live.is_live,
B=z&&w.now_playing&&w.now_playing.song||{},se=z&&!/@/.test(w.live.streamer_name||"")?ye(w.live.streamer_name):"",ne=z?ye(B.title):"",re=z?ye(B.artist):"";(/^en vivo\b/i.test(ne)||ne===a.station)&&(ne="");var A=z?"v|"+se+
"|"+ne+"|"+re:"";if(A!==n){n=A,document.documentElement.classList.toggle("af-envivo",!!z);var j=document.querySelector("#af-live b"),k=document.getElementById("af-envivo"),ie=document.querySelector(".af-np-live b");if(j&&
(j.textContent=z?"EN VIVO AHORA":"AL AIRE · 24/7"),ie&&(ie.textContent=z?"EN VIVO AHORA":"AL AIRE"),k&&(k.textContent="",k.hidden=!z,z)){var Q=document.createElement("b");Q.textContent=ne||"Estamos en vivo",k.appendChild(
Q);var te=re||se;if(te){var ce=document.createElement("span");ce.textContent="con "+te,k.appendChild(ce)}}document.title=z?"● En vivo: "+(ne||se||re||a.station):a.title}}return{poner:s}})();(function(){if(d||E||!window.
fetch)return;var n=Date.now(),s=!1;function w(){return!L.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function z(){s&&w()&&!document.hidden&&(s=!1,
location.reload())}function B(se){if(!document.hidden){if(s){z();return}Date.now()-n<se||(n=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(ne){return ne.ok?ne.text():""}).then(function(ne){
var re=/__afVersion\s*=\s*["']([^"']+)["']/.exec(ne);re&&re[1]!==window.__afVersion&&(s=!0,z())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){B(20*6e4)}),window.addEventListener("pagesho\
w",function(se){B(se.persisted?6e4:20*6e4)}),window.__afMirarVersion=B})();var ae={end:0,iv:0};function Ve(){return L.sonando()}function Ee(){for(var n=document.querySelectorAll("audio"),s=0;s<n.length;s++){var w=n[s];if(w.
getAttribute("src")){var z=!w.paused;try{w.pause()}catch{}w.removeAttribute("src");try{w.load()}catch{}z&&!L.sonando()&&L.play()}}}function Me(){L.sonando()&&L.pause()}function ke(n){return(n<10?"0":"")+n}function Te(n){
return n<60?n+" min":Math.floor(n/60)+" h"+(n%60?" "+n%60:"")}function ta(){var n=document.getElementById("af-timer-chip");if(n){var s=n.querySelector("span"),w=ae.end-Date.now();if(!ae.end||w<=0){s.textContent="Temporiz\
ador",n.classList.remove("on"),n.setAttribute("aria-label","Temporizador para apagar la radio");return}var z=Math.floor(w/6e4),B=Math.floor(w%6e4/1e3);s.textContent="Se apaga en "+z+":"+ke(B),n.classList.add("on"),n.setAttribute(
"aria-label","La radio se apaga en "+(z+1)+" minutos. Toca para cambiarlo")}}function ve(){if(ae.end&&Date.now()>=ae.end){oe(!0),Me(),Ne("La radio se apagó. ¡Que descanses!");return}ta()}function Be(n){n&&(ae.end=Date.
now()+n*6e4,clearInterval(ae.iv),ae.iv=setInterval(ve,1e3),ta(),N("af-timer"),Ne("La radio se apagará en "+Te(n)+"."))}function oe(n){ae.end=0,clearInterval(ae.iv),ae.iv=0,ta(),n||(N("af-timer"),Ne("Temporizador quitado\
."))}function We(){we(),ra();var n=!1,s=new MutationObserver(function(){n||(n=!0,setTimeout(function(){n=!1,we(),ra(),Ee(),L.pintar(),Ie.actualizar()},60))});s.observe(document.querySelector(".public-page")||document.body,
{childList:!0,subtree:!0,characterData:!0}),setInterval(S,3e4),window.addEventListener("pageshow",ve),window.addEventListener("focus",ve)}document.addEventListener("visibilitychange",function(){d||E||(document.hidden?(U.
pause(),$.pause()):(U.play(),o||$.play(),S(),ve()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",pa):pa()})();})();