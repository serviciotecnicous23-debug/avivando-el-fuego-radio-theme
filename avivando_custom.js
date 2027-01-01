/* AVIVANDO EL FUEGO · Radio · v34 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var jt=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function Dt(){let t=document.createElement("canvas");t.width=1408,t.height=704;let n=t.getContext("2d");n.fillStyle="#fff";for(let p of jt)n.save(),n.translate(
p.x,p.y),n.scale(p.e,p.e),n.fill(new Path2D(p.d)),n.restore();return t}function ft(t){return'<svg class="af-letras" viewBox="'+(t==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+t+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+jt.map(p=>'<path \
fill="url(#af-g-'+t+')" transform="translate('+p.x+" "+p.y+") scale("+p.e+')" d="'+p.d+'"/>').join("")+"</svg>"}var Ua=t=>(t=Math.max(0,Math.round(t||0)),Math.floor(t/60)+":"+String(t%60).padStart(2,"0")),zt=t=>{let n=Math.max(1,Math.round(t/60));return n<60?n+" min":Math.floor(n/60)+" h"+(n%60?" "+n%60+" min":"")},pt=t=>String(t||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),To=t=>t.charAt(0).toUpperCase()+t.slice(1),So=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Pt=t=>To(So.reduce((n,[p,J])=>n.replace(p,J),t)),Rt=t=>t+(t===1?" canción":" canciones"),mt=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],Ao=t=>{let n=mt.find(([p])=>p.test(t));return n?n[1]:t},bt='<div class="cb-abre" data-abre role="group" aria-label="Tu mi\
crófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dejar cerrado</button></div>',vt='<button type="button" class="cb-llave" data-llave \
hidden><i></i><span><b></b><small></small></span></button>',It=t=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${t.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${t.sigue}</button>
        </div>`,_t=t=>`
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
    </section>`,Nt=t=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${t.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${t.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,Ot=t=>`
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
    <div class="cb-bib-aire">${bt}${vt}</div>
  </div></div>`;function Bt(t){let{$:n,I:p,CFG:J,O:v,recordar:ne,motor:te,limpiarTitulo:$,movil:g}=t,u="/api/station/"+J.shortcode+"/",E=o=>o.f?o.u||(o.u=URL.createObjectURL(o.f)):u+"file/"+o.id+"/play",j=(o,l,c)=>{let T=document.
createElement(o);return l&&(T.className=l),c!=null&&(T.textContent=c),o==="button"&&(T.type="button"),T},b=(o,l)=>{o.textContent!==l&&(o.textContent=l)},ie=null,D,R,ae,S,L,P,A,f=null,x=!1,V=!1,Ne=1,qe=0,Me=0,U=(v.fila||[]).
slice(),Q=U.length?0:-1,Ge=(o,l)=>(o==null?l:o)/100,je=(o,l,c)=>{let T=ie.currentTime,K=o.gain,F=K.value;K.cancelScheduledValues(T),K.setValueAtTime(F,T),K.linearRampToValueAtTime(l,T+c)};function Pe(o){ie=o.ctx,D=o.G(Ge(
v.volMus,60)),R=o.G(1),ae=o.G(Ge(v.volSep,80)),D.connect(R),[R,ae].forEach(c=>{c.connect(o.maestro),c.connect(o.casa)});let l=(c,T)=>{let K=new Audio,F=o.G(T);K.preload="auto",ie.createMediaElementSource(K).connect(F),F.
connect(c);try{K.load()}catch{}return{a:K,g:F,m:null,src:"",t:0,espera:!1}};S=l(D,0),L=l(D,0),P=l(ae,1),A=l(o.casa,1),[S,L].forEach(c=>{c.a.addEventListener("timeupdate",()=>{c===f&&!c.a.loop&&!c.a.paused&&!x&&We()&&c.a.
duration>20&&c.a.duration-c.a.currentTime<1.4+.8&&H(Q+1)}),c.a.addEventListener("ended",()=>{c===f&&Ee()}),c.a.addEventListener("error",()=>{c===f&&c.src&&c.m&&ia(c)}),["playing","pause","waiting"].forEach(T=>c.a.addEventListener(
T,()=>{c===f&&(c.espera=T==="waiting",xe())}))}),P.a.addEventListener("ended",()=>{qe=0,a()}),P.a.addEventListener("error",()=>{!qe||!P.src||(qe=0,a(),N())}),A.a.addEventListener("ended",()=>wa())}let We=()=>v.sola!==!1&&
!!U[Q+1]&&!t.hablaLuego(),re=()=>!!(f&&f.m&&!f.a.paused&&!f.a.ended);function H(o){let l=U[o];if(!l)return;te(),wa(),t.empieza();let c=f===S?L:S,T=f,K=re();clearTimeout(c.t),x=V=!1,T&&(clearTimeout(T.t),je(T.g,0,K?1.4:.04),
T.t=setTimeout(()=>{T.a.pause(),T.m=null,Se()},K?1.4*1e3+80:60)),f=c,Q=o,c.m=l,c.espera=!0;let F=E(l);c.src!==F||c.a.error?(c.src=F,c.a.src=F):c.a.currentTime>.2&&(c.a.currentTime=0),c.a.loop=w(),je(c.g,1,K?.5:.05);let ue=c.
a.play();ue&&ue.catch(()=>{c===f&&xe()}),Ie(),T||setTimeout(Se,1500)}let w=()=>!!v.repite&&!t.hablaLuego();function Y(){f&&(f.a.loop=w()),xe()}function Se(){if(!ie||!f)return;let o=f===S?L:S,l=U[Q+1];if(!l||!o.a.paused)return;
let c=E(l);o.src!==c&&(o.src=c,o.a.src=c)}function ye(){if(re()&&!x){let o=f;clearTimeout(o.t),je(o.g,0,.12),o.t=setTimeout(()=>o.a.pause(),140);return}if(f&&f.m&&f.m===U[Q]&&!f.a.ended&&!f.a.error){te(),t.empieza(),clearTimeout(
f.t),x=!1,je(f.g,1,.15);let o=f.a.play();o&&o.catch(()=>{}),xe();return}H(Math.max(Q,0))}function Re(){if(!re()||x)return;let o=f;x=!0,clearTimeout(o.t),je(o.g,0,3),o.t=setTimeout(()=>{o.a.pause(),o.m=null,x=!1,U[Q+1]&&Q++,
Ie(),t.sinMusica()},3*1e3+60),xe()}function Ee(){if(We()){H(Q+1);return}f.m=null,U[Q+1]?Q++:V=!0,Ie(),t.sinMusica()}function ia(o){let l=o.m;if(o.m=null,o.src="",Ye="«"+l.t+"» no se pudo tocar.",De=Date.now()+6e3,l.id&&
N(),Ie(),t.hablaLuego()){t.sinMusica();return}v.sola!==!1&&U[Q+1]&&q.e!=="cerrada"&&setTimeout(()=>{!re()&&U[Q+1]&&H(Q+1)},900)}let Ye="",De=0;function Le(){if(wa(),re()){clearTimeout(f.t),x=!1,je(f.g,0,.2);let o=f;o.t=setTimeout(
()=>o.a.pause(),230)}qe&&(qe=0,P.a.pause(),a())}let ke=!1,ce=!1;function ea(o){if(ce=o,!ie)return;let l=Math.min(o&&v.baja!==!1?.18:1,qe?.3:1,ke?.3:1);l!==Ne&&(R.gain.setTargetAtTime(l,ie.currentTime,l<Ne?ke?.03:.09:.5),
Ne=l);let c=Ge(v.volSep,80)*(o&&v.baja!==!1?.5:1);c!==la&&(ae.gain.setTargetAtTime(c,ie.currentTime,.1),la=c)}let la=-1,h=o=>{ke!==o&&(ke=o,ea(ce))};function I(){if(!re()||x)return;let o=f;x=!0,clearTimeout(o.t),je(o.g,0,
1.3),o.t=setTimeout(()=>{o.a.pause(),x=!1,xe(),t.sinMusica()},1360),xe()}function W(){if(!re()||x)return!1;let o=f,l=o.a,c=performance.now(),T=1500;x=!0,clearTimeout(o.t);let K=He=>{l.preservesPitch=l.webkitPreservesPitch=
l.mozPreservesPitch=He};K(!1);let F=ie.currentTime,ue=o.g.gain;ue.cancelScheduledValues(F),ue.setValueAtTime(ue.value,F),ue.setValueAtTime(1,F+T/1e3-.35),ue.linearRampToValueAtTime(0,F+T/1e3);let Te=setInterval(()=>{let He=(performance.
now()-c)/T;if(He<1&&f===o&&x){try{l.playbackRate=Math.max(.07,Math.pow(1-He,1.25))}catch{}return}clearInterval(Te);try{l.playbackRate=1}catch{}K(!0),!(He<1)&&(l.pause(),o.m=null,x=!1,U[Q+1]&&Q++,Ie(),t.sinMusica())},16);
return xe(),!0}function me(){let o=U[Q];return re()&&!x?o:!o||V||o.id&&q.e==="cerrada"?null:(ye(),o)}let oe=()=>{U[Q+1]&&H(Q+1)},Oe=()=>{v.fila=U.filter(o=>o.id).slice(0,80).map(({id:o,t:l,a:c,s:T,art:K})=>({id:o,t:l,a:c,
s:T,art:K})),ne()};function Ze(o){U.push(o),Q<0?Q=0:V&&!re()&&(Q=U.length-1,V=!1),Oe(),Se(),Ie()}function Je(o){for(let l of o){if(l.type&&!/^(audio|video)\//.test(l.type))continue;let c={f:l,t:$(l.name.replace(/\.[^.]+$/,
""))||l.name,a:"De este equipo",s:0},T=new Audio;T.preload="metadata",T.onloadedmetadata=()=>{isFinite(T.duration)&&(c.s=T.duration,Ie()),T.removeAttribute("src")},T.src=E(c),Ze(c)}}function k(o){let l=U[o];if(l){if(f&&f.
m===l){let c=f;clearTimeout(c.t),x=!1,je(c.g,0,.3),c.m=null,c.t=setTimeout(()=>{c.a.pause(),re()||t.sinMusica()},320)}U.splice(o,1),l.u&&setTimeout(()=>URL.revokeObjectURL(l.u),800),(o<Q||Q>=U.length)&&(Q=U.length?Math.max(
Q-1,0):-1),Oe(),Ie()}}function fe(o,l){if(l<0||l>=U.length||l===o)return;let c=U[Q],[T]=U.splice(o,1);U.splice(l,0,T),Q=U.indexOf(c),Oe(),Se(),Qe()}let he=o=>fe(o,o<Q?Q:Q+1),Ae=!1;function $e(o,l,c){if(o.button)return;o.
preventDefault();let T=o.currentTarget,K=[...n("lista").children],F=K.length>1?Math.abs(K[1].offsetTop-K[0].offsetTop):l.offsetHeight,ue=o.clientY,Te=c;Ae=!0;try{T.setPointerCapture(o.pointerId)}catch{}l.classList.add("c\
b-lleva");let He=Ea=>{let ma=Ea.clientY-ue;l.style.transform=`translateY(${ma}px)`,Te=Math.max(0,Math.min(K.length-1,c+Math.round(ma/F))),K.forEach((La,Sa)=>{La!==l&&(La.style.transform=Sa>c&&Sa<=Te?`translateY(${-F}px)`:
Sa<c&&Sa>=Te?`translateY(${F}px)`:"")})},oa=()=>{T.removeEventListener("pointermove",He),Ae=!1,Te!==c?fe(c,Te):Qe()};T.addEventListener("pointermove",He),T.addEventListener("pointerup",oa,{once:!0}),T.addEventListener("p\
ointercancel",oa,{once:!0})}function Qe(){if(Ae)return;let o=n("lista");o.textContent="",U.forEach((c,T)=>{let K=j("li",T===Q?"on":T<Q?"ya":""),F=j("button","cb-mango"),ue=j("button","cb-cancion"),Te=j("button","cb-x"),He=j(
"span"),oa=T===Q?"Ahora":T===Q+1?"Sigue":"";F.innerHTML=p.mango,F.setAttribute("aria-label","Mover «"+c.t+"»: arrastra, o usa las flechas"),F.onpointerdown=ma=>$e(ma,K,T),F.onkeydown=ma=>{let La=ma.key==="ArrowUp"?-1:ma.
key==="ArrowDown"?1:0;if(!La)return;ma.preventDefault(),fe(T,T+La);let Sa=o.children[Math.max(0,Math.min(U.length-1,T+La))];Sa&&Sa.firstChild.focus()};let Ea=j("small","",[c.a,c.s?Ua(c.s):""].filter(Boolean).join(" · "));
if(oa&&Ea.prepend(j("em","",oa)),He.append(j("b","",c.t),Ea),ue.append(He),ue.setAttribute("aria-label","Tocar ya «"+c.t+"»"),ue.onclick=()=>H(T),Te.innerHTML=p.quitar,Te.setAttribute("aria-label","Quitar «"+c.t+"» de\
 la fila"),Te.onclick=()=>k(T),K.append(F,ue),!oa&&U.length>2){let ma=j("button","cb-luego-b","Que siga");ma.setAttribute("aria-label","Que «"+c.t+"» sea la que sigue"),ma.onclick=()=>he(T),K.append(ma)}K.append(Te),o.
appendChild(K)});let l=U.reduce((c,T)=>c+(T.s||0),0);n("m-cabeza").hidden=!U.length,b(n("m-total"),Rt(U.length)+(l?" · "+zt(l):""))}function xe(){let o=U[Q],l=re(),c=U[Q+1];if(n("mini").hidden=!o||!(l||t.alAire()),n("pl\
ato").hidden=!o,n("m-vacia").hidden=!!o,!o)return;b(n("m-que"),o.t),b(n("m-quien"),Date.now()<De?Ye:l&&f.espera?"Cargando…":x?"Bajando…":o.a||"De la radio");let T=n("m-foto"),K=o.art||"/static/img/generic_song.jpg";T.
dataset.de!==K&&(T.dataset.de=K,T.src=K);let F=n("m-play"),ue=l&&!x;F.dataset.va!==String(ue)&&(F.dataset.va=String(ue),F.firstChild.innerHTML=ue?p.pausa:p.play,b(F.lastChild,ue?"Pausa":"Tocar")),n("m-sigue").disabled=!U[Q+
1],n("m-parar").disabled=!ue,n("m-repite").setAttribute("aria-pressed",String(!!v.repite));let Te=t.hablaLuego()?"Al terminar se abre tu micrófono":v.repite?"Se repite hasta que la pares":c?v.sola===!1?"Al terminar se d\
etiene. Después: "+c.t:"Sigue: "+c.t:"No hay otra después";b(n("m-luego"),Te);let He=n("mini-play");He.dataset.va!==String(ue)&&(He.dataset.va=String(ue),He.innerHTML=ue?p.pausa:p.play,He.setAttribute("aria-label",ue?"\
Pausar la música":"Tocar la música")),n("mini-otra").disabled=!c,b(n("mini-que"),o.t),Be=Te,m()}let Ie=()=>{Qe(),xe()},ba=!1,Be="",i=()=>re()&&isFinite(f.a.duration)?Math.max(0,f.a.duration-f.a.currentTime):0;function m(){
let o=U[Q];if(o){let l=f&&f.m===o?f.a:null,c=l&&isFinite(l.duration)&&l.duration?l.duration:o.s||0,T=l?l.currentTime:0,K=n("m-avance");ba||(K.value=c?Math.round(T/c*1e3):0,b(n("m-va"),Ua(T)),b(n("m-falta"),"-"+Ua(c-T))),
K.disabled=!l,b(n("mini-luego"),(re()?"Quedan "+Ua(c-T):"En pausa")+" · "+Be),n("m-falta").dataset.tono=re()&&!v.repite&&c-T<20?"ojo":""}if(qe){let l=n("pads").querySelector("[aria-pressed=true]"),c=P.a;l&&c.duration&&(l.
querySelector("i").style.transform=`scaleX(${c.currentTime/c.duration})`,b(l.querySelector("small"),"Quedan "+Math.ceil(c.duration-c.currentTime)+" s"))}}setInterval(m,250);let C=new Map,_=()=>(v.sep||[]).slice(0,12);function a(){
let o=n("pads"),l=_();o.textContent="",l.forEach((c,T)=>{let K=j("button","cb-pad");K.dataset.k=c.k||"",K.setAttribute("aria-pressed",String(qe===c.id)),K.append(j("i"),j("b","",c.t),j("small","",[c.a,c.s?Math.round(c.s)+
" s":""].filter(Boolean).join(" · "))),T<9&&!g&&K.append(j("kbd","",String(T+1))),K.onclick=()=>r(c),o.appendChild(K)}),n("s-volumen").hidden=!l.length,b(n("s-nota"),l.length?"Toca uno y suena encima de la música. Tócal\
o otra vez para pararlo.":q.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":q.e==="lista"?"Elige los que quieras tener a mano.":q.e==="error"?"No se pudieron traer. Toca «Elegir» \
para intentar otra vez.":"Trayendo los separadores de la radio…")}function r(o){if(te(),clearTimeout(P.t),qe===o.id){qe=0,je(P.g,0,.25),P.t=setTimeout(()=>P.a.pause(),270),a();return}qe=o.id,P.g.gain.cancelScheduledValues(
0),P.g.gain.value=1,P.src=C.get(o.id)||E(o),P.a.src=P.src;let l=P.a.play();l&&l.catch(()=>{}),a(),setTimeout(z,400)}let y=!1;async function z(){if(!(y||q.e!=="lista")){y=!0;for(let o of _())if(!C.has(o.id))try{let l=await fetch(
E(o));l.ok&&C.set(o.id,URL.createObjectURL(await l.blob()))}catch{}y=!1}}let q={e:"nada",todas:[],grupos:[],p:null},se=async o=>{let l=await fetch(u+o,{headers:{Accept:"application/json"}});if(l.status===401||l.status===
403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!l.ok)throw new Error(String(l.status));return l.json()},le=o=>{let l=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(o||"");if(!l)return{t:$(o)||"Separador",a:"",k:""};
let c=pt(l[2]);return{t:Pt(l[3]),a:Pt(l[1]),k:/fuego/.test(c)?"fuego":/adorac/.test(c)?"adoracion":/alabanza/.test(c)?"alabanza":""}};function pe(){return q.e==="cargando"||q.e==="lista"?q.p:(q.e="cargando",ga(),q.p=Promise.
all([se("files"),se("playlists").catch(()=>[])]).then(([o,l])=>{let c=new Set(l.filter(F=>F.is_enabled).map(F=>F.id)),T=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});q.todas=(Array.isArray(o)?o:o.rows||[]).map(
F=>{let ue=[...new Set((F.playlists||[]).filter(Ea=>!c.size||c.has(Ea.id)).map(Ea=>Ao(Ea.name)))],Te=ue.includes("Separadores")?le(F.title):null,He=Te?Te.t:$(F.title)||String(F.path||"").split("/").pop().replace(/\.[^.]+$/,
""),oa=Te?Te.a:$(F.artist)||"";return{id:F.id,t:He,a:oa,s:F.length||0,art:F.art?String(F.art).replace(/^https?:\/\/[^/]+/,""):"",g:ue,k:Te?Te.k:"",n:Te?F.artist||"":He,q:pt([He,oa,F.title,F.artist,F.album].concat(ue).join(
" "))}}).sort((F,ue)=>T.compare(F.n,ue.n));let K=new Map;q.todas.forEach(F=>F.g.forEach(ue=>K.set(ue,(K.get(ue)||0)+1))),q.grupos=mt.map(F=>F[1]).filter(F=>K.has(F)).concat([...K.keys()].filter(F=>!mt.some(ue=>ue[1]===F))).
map(F=>[F,K.get(F)]),q.e="lista",v.sep||(v.sep=q.todas.filter(F=>F.g.includes("Separadores")).slice(0,8).map(O),ne())}).catch(o=>{q.e=o.cerrada?"cerrada":"error"}).then(()=>{ga(),a()}))}function N(){se("playlists").catch(
o=>{o.cerrada&&(q.e="cerrada",a(),t.alAire()||Ke("fila"))})}let G=()=>{(q.e==="cerrada"||q.e==="error")&&(q.e="nada",pe())};document.addEventListener("visibilitychange",()=>{!document.hidden&&q.e==="cerrada"&&G()});let O=({
id:o,t:l,a:c,s:T,k:K})=>({id:o,t:l,a:c,s:T,k:K}),ve=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},Z="fila",be="",ze="",ge=80,ta=null;function Ke(o){Z=o,be=o==="s\
ep"?"Separadores":"",ze="",ge=80,n("busca").value="",n("bib").hidden&&(ta=ve()?document.activeElement:null),b(n("bib-t"),o==="sep"?"Elige tus separadores":"Canciones de la radio"),n("bib").hidden=!1,t.tapar(!0),n("cancio\
nes").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}G(),pe(),ga(),n(g?"bib-x":"busca").focus({preventScroll:!0})}let _e=0;function pa(o){if(!n("bib").hidden&&(wa(),n("bib").hidden=!0,t.tapar(!1),ta?ta.focus({preventScroll:!0}):
document.activeElement&&document.activeElement.blur(),!o))try{history.state&&history.state.afBib&&(_e++,history.back())}catch{}}let ya=()=>_e?(_e--,!0):n("bib").hidden?!1:(pa(!0),!0),ka=o=>Z==="sep"?_().some(l=>l.id===o.
id):U.some(l=>l.id===o.id);function ha(o,l){let c=ka(l);o.classList.toggle("on",c);let T=o.querySelector(".cb-signo");T.innerHTML=c?p.bien:p.mas,o.querySelector(".cb-cancion").setAttribute("aria-label",(Z==="sep"?c?"Quit\
ar ":"Poner ":"Agregar a la fila ")+"«"+l.t+"»")}function qa(o){let l=j("li"),c=j("button","cb-redondo cb-oir"),T=j("button","cb-cancion"),K=j("span");return l.dataset.id=o.id,c.innerHTML=Me===o.id?p.pausa:p.play,c.setAttribute(
"aria-label","Oír antes «"+o.t+"», solo tú"),c.onclick=()=>Ta(o),K.append(j("b","",o.t),j("small","",[o.a,Ua(o.s)].filter(Boolean).join(" · "))),T.append(K,j("i","cb-signo")),T.onclick=()=>{if(Z==="fila")Ze({id:o.id,
t:o.t,a:o.a,s:o.s,art:o.art});else if(ka(o))v.sep=_().filter(F=>F.id!==o.id),ne(),a();else if(_().length>=12){b(n("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else v.sep=_().concat([O(o)]),ne(),a(),z();ha(
l,o),Ma()},l.append(c,T),ha(l,o),l}function Ma(){let o=U.length,l=U.reduce((c,T)=>c+(T.s||0),0);b(n("bib-cuenta"),q.e!=="lista"?"":Z==="sep"?_().length+" de 12 a mano":o?"En tu fila: "+Rt(o)+" · "+zt(l):"Toca una canció\
n para agregarla")}function ga(){if(n("bib").hidden)return;let o=n("canciones"),l=n("bib-dice"),c=n("grupos"),T=q.e==="lista";if(o.textContent="",l.textContent="",c.textContent="",n("busca").disabled=!T,Ma(),!T){let ue=j(
"p","",q.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":q.e==="error"?"No se pudo traer la lista. Revisa e\
l internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(l.appendChild(ue),q.e==="cerrada"){let Te=j("a","cb-fuerte","Entrar al panel");Te.href="/login",Te.target="_blank",Te.rel="noopener",l.appendChild(
Te)}if(q.e!=="cargando"){let Te=j("button","cb-suave",q.e==="cerrada"?"Ya entré":"Intentar otra vez");Te.onclick=()=>{G()},l.appendChild(Te)}return}[["",q.todas.length]].concat(q.grupos).forEach(([ue,Te])=>{let He=j("bu\
tton","",(ue||"Todas")+" "+Te);He.setAttribute("aria-pressed",String(ue===be)),He.onclick=()=>{be=ue,ge=80,ga(),o.scrollTop=0},c.appendChild(He)});let K=pt(ze).split(/\s+/).filter(Boolean),F=q.todas.filter(ue=>(!be||ue.g.
includes(be))&&K.every(Te=>ue.q.includes(Te)));F.length||l.appendChild(j("p","",ze?`No encuentro «${ze}»${be?" en "+be:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),F.slice(0,ge).forEach(ue=>o.appendChild(
qa(ue))),o.dataset.hay=String(F.length>ge)}n("canciones").addEventListener("scroll",o=>{let l=o.currentTarget;if(l.dataset.hay==="true"&&l.scrollTop+l.clientHeight>l.scrollHeight-500){let c=l.scrollTop;ge+=80,ga(),l.scrollTop=
c}},{passive:!0});function ra(){n("canciones").querySelectorAll("li").forEach(o=>{let l=Number(o.dataset.id)===Me;o.firstChild.innerHTML=l?p.pausa:p.play,o.firstChild.classList.toggle("on",l)})}function Ta(o){if(te(),Me===
o.id){wa();return}Me=o.id,A.src=E(o),A.a.src=A.src;let l=A.a.play();l&&l.catch(()=>{}),ra(),b(n("bib-cuenta"),t.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+o.t+"». Esto no sal\
e al aire.")}function wa(){Me&&(Me=0,A.a.pause(),ra(),Ma())}n("m-vol").value=v.volMus==null?60:v.volMus,n("s-vol").value=v.volSep==null?80:v.volSep,n("m-baja").checked=v.baja!==!1,n("m-sola").checked=v.sola!==!1,n("m-pla\
y").onclick=ye,n("m-sigue").onclick=()=>H(Q+1),n("m-parar").onclick=Re,n("m-repite").onclick=()=>{v.repite=!v.repite,ne(),Y()},n("mini-play").onclick=ye,n("mini-otra").onclick=()=>H(Q+1),n("mini-ver").onclick=()=>t.ver("\
musica"),n("m-vol").oninput=o=>{v.volMus=Number(o.target.value),ne(),ie&&D.gain.setTargetAtTime(v.volMus/100,ie.currentTime,.03)},n("s-vol").oninput=o=>{v.volSep=Number(o.target.value),ne()},n("m-baja").onchange=o=>{v.baja=
o.target.checked,ne()},n("m-sola").onchange=o=>{v.sola=o.target.checked,ne(),xe()},n("m-avance").oninput=o=>{let l=f&&f.a;if(!l||!isFinite(l.duration))return;ba=!0;let c=Number(o.target.value)/1e3*l.duration;b(n("m-va"),
Ua(c)),b(n("m-falta"),"-"+Ua(l.duration-c))},n("m-avance").onchange=o=>{let l=f&&f.a;ba=!1,l&&isFinite(l.duration)&&(l.currentTime=Math.min(Number(o.target.value)/1e3*l.duration,l.duration-1))},n("m-vaciar").onclick=()=>{
let o=re()?f.m:null;for(let l=U.length-1;l>=0;l--)U[l]!==o&&k(l);o||(Q=-1,Ie())},n("m-radio").onclick=()=>Ke("fila"),n("s-elige").onclick=()=>Ke("sep"),n("archivos").onchange=o=>{Je(o.target.files),o.target.value=""},n("\
bib-x").onclick=n("bib-listo").onclick=()=>pa(),n("bib").addEventListener("click",o=>{o.target.id==="cb-bib"&&pa()});let ua=0;n("busca").oninput=o=>{clearTimeout(ua);let l=o.target.value.trim();ua=setTimeout(()=>{ze=l,ge=
80,ga(),n("canciones").scrollTop=0},120)},n("busca").onkeydown=o=>{o.key==="Enter"&&o.target.blur()},n("m-foto").onerror=o=>{let l=o.target;l.src.indexOf("generic_song")<0&&(l.src="/static/img/generic_song.jpg")};function Ca(o){
if(!n("bib").hidden)return o.key==="Escape"?(pa(),!0):!1;if(o.key===" "&&U.length&&!ve())return o.preventDefault(),document.activeElement&&document.activeElement.blur(),ye(),!0;let l=/^[1-9]$/.test(o.key)?_()[Number(o.key)-
1]:null;return l?(r(l),!0):!1}return Ie(),a(),setTimeout(pe,700),{conectar:Pe,nivelar:ea,agachar:h,hacerSitio:I,frenar:W,seguirla:me,otra:oe,alternar:ye,callar:Le,alDia:Y,queda:i,precargar:z,tecla:Ca,atras:ya,cerrar:pa,abierta:()=>!n(
"bib").hidden,cancion:()=>re()&&!x?f.m:null,separador:()=>qe,_:()=>({lista:U.map(o=>o.t),i:Q,suena:re(),bib:q.e,todas:q.todas.length,va:f?f.a.currentTime:0,nivel:Ne,guardados:C.size,plato:f===S?"A":f===L?"B":""})}}var Ut="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",it=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Ft=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Vt={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},Mo=[["platillo","Platillo","",{}]],Ht=([t,n,p,J],v)=>Object.assign({id:t,
n,d:p,g:v},v==="fondos"?{fondo:!0}:{},J),rt=Object.keys(Vt).flatMap(t=>Vt[t].map(n=>Ht(n,t))).concat(Mo.map(t=>Ht(t,"")));var gt='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Co='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',ht=12,Lo=30*1048576,$t=t=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${gt}Favoritos</button>${it.map(([n,p,J])=>`<button type="button" \
data-grupo="${n}" data-k="${J}" aria-pressed="false">${p}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${gt}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Co}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${t.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${t.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Qt(t){let{$:n,O:p,recordar:J,motor:v,movil:ne}=t,
te=window.AF_SONIDOS||Ut,$=null,g,u,E,j,b,ie=!1,D="",R=!1,ae=[],S=null,L=0,P=new Map,A=new Map,f=new Set,x=new Map,V=new Set,Ne=()=>p.favs||Ft,qe=new Map(rt.map(i=>[i.id,i])),Me=i=>qe.get(i)||ae.find(m=>m.id===i),U=(i,m,C)=>{
let _=$.currentTime,a=i.gain,r=a.value;a.cancelScheduledValues(_),a.setValueAtTime(r,_),a.linearRampToValueAtTime(m,_+C)},Q=i=>Math.pow(i/80,1.5),Ge=()=>Q(p.volSon==null?80:p.volSon),je=()=>.55*Q(p.volFon==null?80:p.volFon);
function Pe(i,m){$=i.ctx,g=i.G,b=m,u=g(Ge()),E=g(je()),j=g(1),u.connect(b),E.connect(j),j.connect(b);let C=g(1);return u.connect(C),j.connect(C),C}let We=i=>new Promise((m,C)=>{let _=$.decodeAudioData(i,m,C);_&&_.then&&_.
then(m,C)});async function re(i){if(i.mio)return i.blob.arrayBuffer();let m=te+(i.archivo||i.id)+".mp3",C=null;try{C=await caches.open("af-sonidos");let a=await C.match(m);if(a)return a.arrayBuffer()}catch{}let _=await fetch(
m,{credentials:"omit"});if(!_.ok)throw new Error(String(_.status));return C&&C.put(m,_.clone()).catch(()=>{}),_.arrayBuffer()}function H(i){if(P.has(i)){let _=P.get(i);return P.delete(i),P.set(i,_),Promise.resolve(_)}if(A.
has(i))return A.get(i);let m=Me(i),C=re(m).then(We).then(_=>{A.delete(i),V.delete(i),P.set(i,_);let a=ne?26:70;if(m.fondo)for(let r of P.keys())r!==i&&Me(r)&&Me(r).fondo&&!x.has(r)&&P.delete(r);for(let r of P.keys()){if(P.
size<=a)break;!x.has(r)&&!Ne().includes(r)&&P.delete(r)}return _},_=>{throw A.delete(i),_});return A.set(i,C),C}let w=0;function Y(){if(!$||w)return;let i=Ne().concat(h().map(m=>m.id),ne?[]:rt.map(m=>m.id)).find(m=>{let C=Me(
m);return C&&!C.fondo&&!P.has(m)&&!V.has(m)});i&&(w=1,H(i).catch(()=>{V.add(i)}).then(()=>{w=0,setTimeout(Y,30)}))}async function Se(i){let m=Me(i);if(m){if(v(),x.has(i)){m.remate&&!x.get(i).cae?ia(i):Ee(i);return}if(f.delete(
i)){k(i);return}if(m.frena&&t.frenar&&!ie&&t.frenar()){fe(i,1.5);return}if(!P.has(i)){f.add(i),V.delete(i),k(i);let C=Date.now();try{await H(i)}catch{let a=f.delete(i);V.add(i),k(i),a&&Je("«"+m.n+"» no se pudo bajar. Re\
visa tu internet y tócalo otra vez.","mal");return}if(!f.delete(i))return;if(Date.now()-C>(m.fondo?9e3:2500)){k(i),Je("«"+m.n+"» ya está listo. Tócalo otra vez.");return}}ye(m,P.get(i)),m.remate&&H(m.remate).catch(()=>{})}}
function ye(i,m){let C=$.createBufferSource(),_=g(i.fondo?0:i.gana||1),a={n:C,g:_,s:i,t:0};if(C.buffer=m,C.connect(_),_.connect(i.fondo?E:u),i.vuelta||i.fondo){let[r,y]=i.vuelta||[0,m.duration];C.loop=!0,C.loopStart=r,C.
loopEnd=y}if(i.fondo){for(let[r,y]of x)y.s.fondo&&Ee(r,1.4);ie||(t.calla(),p.ultFon=i.id,J()),U(_,i.gana||1,.9),C.start(0,i.vuelta?i.vuelta[0]:0)}else C.start(),C.loop||(a.t=setTimeout(()=>Re(i.id,a),m.duration*1e3),a.cola=
setTimeout(()=>{a.cae=!0,De()},Math.max(150,(m.duration-Math.min(1.2,m.duration*.3))*1e3)));x.set(i.id,a),a.desde=Date.now(),a.dura=C.loop?0:m.duration,De(),k(i.id),t.pintar()}let Re=(i,m)=>{if(x.get(i)===m){x.delete(i);
try{m.g.disconnect()}catch{}De(),k(i),t.pintar()}};function Ee(i,m){let C=x.get(i);if(!C)return;clearTimeout(C.t),clearTimeout(C.cola);let _=m||(C.s.fondo?1.6:.16);U(C.g,0,_),x.delete(i),setTimeout(()=>{try{C.n.stop(),C.
g.disconnect()}catch{}},_*1e3+60),De(),k(i),t.pintar()}function ia(i){let m=Me(i).remate;Ee(i,.12),H(m).then(C=>ye(Object.assign({},Me(m),{id:i}),C)).catch(()=>{})}let Ye=i=>{f.clear();for(let m of[...x.keys()])Ee(m,i);me()},
De=()=>t.agachar(!ie&&[...x.values()].some(i=>!i.s.fondo&&!i.cae));function Le(i){if(!$)return;let m=(i?.42:1)*([...x.values()].some(C=>!C.s.fondo&&!C.cae)?.5:1);m!==S&&(j.gain.setTargetAtTime(m,$.currentTime,S==null||m<
S?.12:.6),S=m)}let ke=()=>{for(let i of x.values())if(i.s.fondo)return i.s;return null},ce=()=>Me(p.ultFon)&&Me(p.ultFon).fondo?p.ultFon:"fondo-oracion";async function ea(){if(!ke()){let i=ce(),m=await H(i);ke()||ye(Me(i),
m)}return ke()}let la=i=>{let m=ke();m&&Ee(m.id,i||1.6)};function h(){return D==="favoritos"?Ne().map(Me).filter(Boolean):D==="mios"?ae:rt.filter(i=>i.g===D)}let I=i=>i.mio?"mio":(it.find(m=>m[0]===i.g)||[])[2],W=i=>f.has(
i.id)?"Cargando…":V.has(i.id)?"No se pudo bajar":x.has(i.id)&&i.remate&&!x.get(i.id).cae?"Toca: platillo":x.has(i.id)&&i.fondo?"Sonando":i.d||"";function me(){let i=n("sonidos"),m=h(),C=Ne();i.textContent="",i.dataset.
elige=String(R),m.forEach((a,r)=>{let y=document.createElement("button"),z=(se,le)=>{let pe=document.createElement(se);return le&&(pe.textContent=le),y.append(pe),pe};y.type="button",y.className="cb-pad",y.dataset.sonido=
a.id,y.dataset.k=I(a),a.fondo&&(y.dataset.fondo=""),z("i"),z("b",a.n),z("small");let q=z("em");if(q.innerHTML=gt,q.hidden=!C.includes(a.id)||D==="favoritos",D==="favoritos"&&!ne&&r<9&&!R&&z("kbd","⇧"+(r+1)),y.onclick=()=>R?
Ae(a.id):Se(a.id),i.append(y),R&&a.mio){let se=document.createElement("div");se.className="cb-mio",se.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se \
repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[le,pe]=se.querySelectorAll("input");le.value=a.n,pe.checked=!!a.fondo,le.onchange=()=>{a.n=le.value.trim()||a.n,Qe(a)},pe.onchange=
()=>{Ee(a.id),a.fondo=pe.checked,Qe(a)},se.lastChild.onclick=()=>xe(a),i.append(se)}k(a.id)});let _=D==="mios"&&!ae.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en\
 este equipo.":D==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":R?"Toca los que quieras tener a mano. Hasta "+ht+".":D==="favoritos"&&!m.length?"Toca «Elegir favoritos» \
y marca los que más uses.":"";clearTimeout(Oe),Ze(_),n("son-elige").setAttribute("aria-pressed",String(R)),n("son-elige").lastChild.textContent=R?"Listo":D==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll(
"#cb-son-g button").forEach(a=>a.setAttribute("aria-pressed",String(a.dataset.grupo===D)))}let oe="",Oe=0,Ze=i=>{oe=i;let m=n("son-nota");m.dataset.tono="",m.textContent=i,m.hidden=!i},Je=(i,m)=>{let C=n("son-nota");C.hidden=
!1,C.dataset.tono=m||"",C.textContent=i,clearTimeout(Oe),Oe=setTimeout(()=>Ze(oe),6e3)};function k(i){let m=n("sonidos").querySelector('[data-sonido="'+i+'"]'),C=Me(i);if(!m||!C)return;let _=x.get(i),a=m.firstChild;if(m.
setAttribute("aria-pressed",String(!!_)),m.toggleAttribute("data-espera",f.has(i)),m.toggleAttribute("data-sigue",!!_&&!_.dura),m.querySelector("small").textContent=W(C),a.style.transition="none",a.style.transform="",_&&
_.dura){let r=(Date.now()-_.desde)/1e3;a.style.transform=`scaleX(${Math.min(1,r/_.dura)})`,a.offsetWidth,a.style.transition="transform "+Math.max(0,_.dura-r)+"s linear",a.style.transform="scaleX(1)"}}let fe=(i,m)=>{let C=n(
"sonidos").querySelector('[data-sonido="'+i+'"]');C&&(C.setAttribute("aria-pressed","true"),setTimeout(()=>k(i),m*1e3))},he=i=>{D=i,p.grupoSon=i,J(),me(),Y()};function Ae(i){let m=Ne().slice(),C=m.indexOf(i);if(C>=0)m.splice(
C,1);else if(m.length>=ht){Je("Ya tienes "+ht+". Quita uno para poner otro.","ojo");return}else m.push(i);p.favs=m,J();let _=n("sonidos").scrollTop;me(),n("sonidos").scrollTop=_}let $e=(i,m)=>new Promise((C,_)=>{let a=indexedDB.
open("af-cabina",1);a.onupgradeneeded=()=>a.result.createObjectStore("sonidos",{keyPath:"id"}),a.onerror=()=>_(a.error),a.onsuccess=()=>{let r=a.result,y=r.transaction("sonidos",i),z=m(y.objectStore("sonidos"));y.oncomplete=
()=>{r.close(),C(z&&z.result)},y.onabort=y.onerror=()=>{r.close(),_(y.error)}}}),Qe=({id:i,n:m,d:C,fondo:_,gana:a,blob:r,cuando:y})=>$e("readwrite",z=>z.put({id:i,n:m,d:C,fondo:_,gana:a,blob:r,cuando:y,mio:!0})).catch(()=>Je(
"No se pudo guardar en este equipo.","mal"));async function xe(i){Ee(i.id),ae=ae.filter(m=>m!==i),P.delete(i.id),p.favs&&(p.favs=p.favs.filter(m=>m!==i.id),J()),me(),await $e("readwrite",m=>m.delete(i.id)).catch(()=>{})}
function Ie(i){let m=i.getChannelData(0),C=i.numberOfChannels>1?i.getChannelData(1):m,_=Math.round(i.sampleRate*.4),a=0,r=0;for(let y=0;y<m.length;y+=_>>1){let z=0,q=Math.min(m.length,y+_);for(let se=y;se<q;se++){let le=m[se],
pe=C[se];z+=le*le+pe*pe;let N=Math.max(Math.abs(le),Math.abs(pe));N>r&&(r=N)}a=Math.max(a,z/(2*_))}return Math.min(6,.26/(Math.sqrt(a)+1e-6),1.3/(r+1e-6))}async function ba(i){v();let m=0,C=null;for(let _ of i){if(_.size>
Lo){Je("«"+_.name+"» pesa demasiado: hasta 30 MB.","mal");continue}Je("Preparando «"+_.name+"»…");try{let a=await We(await _.arrayBuffer()),r="mio-"+Date.now().toString(36)+m,y=(_.name.replace(/\.[^.]+$/,"").replace(
/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);C={id:r,n:y.charAt(0).toUpperCase()+y.slice(1),d:a.duration<60?Math.max(1,Math.round(a.duration))+" s":Math.round(a.duration/60)+" min",fondo:a.duration>
45,gana:Ie(a),blob:_,cuando:Date.now(),mio:!0},await Qe(C),ae.push(C),P.set(r,a),m++}catch{Je("«"+_.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}m&&(D="mios",p.grupoSon=D,J(),me(),Be(),Je(m===
1?"«"+C.n+"» quedó en «Míos».":m+" sonidos quedaron en «Míos»."))}$e("readonly",i=>i.getAll()).then(i=>{ae=(i||[]).sort((m,C)=>m.cuando-C.cuando),me()}).catch(()=>{});function Be(){let i=n("son-g"),m=i.querySelector(
"[aria-pressed=true]");m&&i.scrollTo({left:m.offsetLeft-i.offsetLeft-(i.clientWidth-m.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(i=>{i.onclick=()=>{he(i.dataset.grupo),
Be()}}),n("son-elige").onclick=()=>{R=!R,me()},n("son-mas").querySelector("input").onchange=i=>{let m=[...i.target.files];i.target.value="",m.length&&ba(m)},n("e-vol").value=p.volSon==null?80:p.volSon,n("e-vol").oninput=
i=>{p.volSon=Number(i.target.value),J(),$&&u.gain.setTargetAtTime(Ge(),$.currentTime,.03)},n("e-fon").value=p.volFon==null?80:p.volFon,n("e-fon").oninput=i=>{p.volFon=Number(i.target.value),J(),$&&E.gain.setTargetAtTime(
je(),$.currentTime,.03)},D=["favoritos",...it.map(i=>i[0])].includes(p.grupoSon)?p.grupoSon:"favoritos",me(),{conectar:Pe,preparar:Y,tocar:Se,parar:Ee,pararTodo:Ye,pararFondo:la,nivelar:Le,fondo:ke,acompana:ea,alistarFondo:()=>H(
ce()).catch(()=>{}),suenan:()=>x.size,largo:()=>[...x.values()].some(i=>!i.dura||i.dura>2.5),probar:i=>{ie=i,Ye(.05)},favorito:i=>{let m=Ne()[i];m&&Se(m)},_:()=>({vivos:[...x.keys()],hechos:P.size,pide:[...f],fallo:[...V],
grupo:D,favs:Ne(),mios:ae.map(i=>({id:i.id,n:i.n,gana:i.gana,fondo:i.fondo})),fondo:(ke()||{}).id||"",volumen:u?u.gain.value:0,baja:j?j.gain.value:1})}}var Wt=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],xo=["Suave","Normal","Fuerte"],Jt=t=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${t.efecto}</i>Sonidos</h2>${$t(t)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${t.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Wt.map(([n,p,J])=>`<button type="button" data-voz="${n}" aria-pressed="false"><b>${p}</b><small>${J}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${xo.map((n,p)=>`<button type="button" data-fuerza="${p}" aria-pressed="false">${n}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,ko=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,yt=new WeakMap;async function Gt(t){if(!yt.has(t)){let n=URL.createObjectURL(new Blob([ko],{type:"text/javas\
cript"}));yt.set(t,t.audioWorklet.addModule(n).finally(()=>URL.revokeObjectURL(n)))}return await yt.get(t),new AudioWorkletNode(t,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function qo(t,n){let p=Math.
round(n*t.sampleRate),J=t.createBuffer(2,p,t.sampleRate);for(let v=0;v<2;v++){let ne=J.getChannelData(v),te=0;for(let $=0;$<p;$++){let g=$/p,u=.5*Math.pow(1-g,1.5)+.05;te+=(Math.random()*2-1-te)*u,ne[$]=te/Math.sqrt(u)*Math.
pow(10,-3*g)*Math.min(1,$/500)}}return J}function jo(t){let n=t.sampleRate*3,p=t.createBuffer(1,n,t.sampleRate),J=p.getChannelData(0);for(let v=0;v<n;v++)J[v]=(Math.random()*2-1)*.1;for(let v=0;v<46;v++){let ne=Math.floor(
Math.random()*(n-300)),te=Math.pow(Math.random(),3)*1.6+.25;for(let $=0;$<120;$++)J[ne+$]+=(Math.random()*2-1)*te*Math.exp(-$/16)}return p}var Do=t=>{let n=new Float32Array(1025);for(let p=0;p<1025;p++)n[p]=Math.tanh(t*(p/
512-1))/Math.tanh(t);return n};function zo(t,n,p,J){let v=D=>{let R=t.createGain();return R.gain.value=D,R},ne=v(1),te=v(1),$=[],g=(D,R,ae,S)=>{let L=t.createBiquadFilter();return L.type=D,L.frequency.value=R,ae!=null&&(L.
Q.value=ae),S!=null&&(L.gain.value=S),L},u=(...D)=>{D.reduce((R,ae)=>(R.connect(ae),ae))},E=(D,R)=>{let ae=t.createDynamicsCompressor();return ae.threshold.value=D,ae.knee.value=10,ae.ratio.value=R,ae.attack.value=.004,ae.
release.value=.16,ae},j=D=>{let R=t.createWaveShaper();return R.curve=Do(D),R.oversample="2x",R},b=!1,ie=.06;if(n==="locutor")u(ne,g("lowshelf",160,null,[3,5,7][p]),g("peaking",390,1,[-2,-3,-4][p]),g("peaking",3300,.9,[2.5,
4,5.5][p]),g("highshelf",9500,null,[1,2,3][p]),E(-30,4),v([.8,.72,.64][p]),te);else if(n==="templo"){b=!0,ie=3.2;let D=t.createDelay(.1),R=t.createConvolver();D.delayTime.value=.022,R.buffer=qo(t,3),u(ne,D,g("highpass",220),
g("lowpass",5200),R,v([.45,.85,1.5][p]),te)}else if(n==="eco"){b=!0,ie=4;let D=t.createDelay(1),R=v([.3,.42,.55][p]),ae=g("lowpass",3200),S=g("highpass",240);D.delayTime.value=.33,u(ne,ae,S,D,v([.34,.5,.68][p]),te),D.connect(
R),R.connect(ae)}else if(n==="telefono")u(ne,g("highpass",430),g("highpass",430),g("lowpass",3e3),g("lowpass",3e3),g("peaking",1700,1,5),E(-26,6),v([1.4,2.2,3.4][p]),j([1.2,2,3.2][p]),v([.66,.39,.26][p]),te);else if(n===
"antigua"){let D=t.createDelay(.05),R=t.createOscillator(),ae=v(5e-4),S=t.createBufferSource(),L=v([.1,.17,.28][p]),P=g("highpass",520);D.delayTime.value=.008,R.frequency.value=.9,R.connect(ae),ae.connect(D.delayTime),R.
start(),S.buffer=jo(t),S.loop=!0,S.start(),u(ne,E(-28,5),v([1.8,2.8,4.4][p]),j([1.6,2.6,4][p]),D,P,g("highpass",520),g("lowpass",2500),g("lowpass",2500),g("peaking",1150,1.1,4),v([.56,.4,.31][p]),te),S.connect(L),L.connect(
P),$.push(R,S)}else n==="profunda"&&(J.parameters.get("r").value=[.87,.8,.73][p],u(ne,J,g("lowshelf",170,null,3),g("peaking",2600,.8,3),v(.8),te),ie=.08);return{e:ne,s:te,seco:b,cola:ie,quitar:()=>{$.forEach(D=>{try{D.stop()}catch{}});
try{te.disconnect(),n==="profunda"&&J.disconnect()}catch{}}}}function Xt({$:t,O:n,recordar:p,motor:J,pintar:v,yo:ne,movil:te,mesa:$}){let g=null,u,E,j,b,ie,D=!1,R=0,ae=!1,S={id:n.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},L={id:"natural",rama:null,grave:null},P=()=>D?L:S,A=Qt({$:t,O:n,recordar:p,motor:J,movil:te,pintar:v,agachar:w=>$().agachar(w),frenar:()=>$().frenar(),calla:()=>$().hacerSitio()}),f=(w,Y)=>t("p-voz").querySelectorAll(
w).forEach(Y),x=w=>{let Y=(n.fuerza||{})[w];return Y==null?1:Y},V=(w,Y,Se)=>{let ye=g.currentTime,Re=w.gain,Ee=Re.value;Re.cancelScheduledValues(ye),Re.setValueAtTime(Ee,ye),Re.linearRampToValueAtTime(Y,ye+Se)};function Ne(w){
g=w.ctx,u=w.G,E=u(1),S.seco=u(1),S.sale=u(1),j=u(1),b=u(1),ie=u(1),L.seco=u(1),L.sale=u(0),E.connect(S.seco),S.seco.connect(S.sale),S.sale.connect(b),b.connect(ie),L.seco.connect(L.sale),L.sale.connect(ie),j.connect(w.maestro);
let Y=A.conectar(w,j);return g.audioWorklet?Gt(g).then(Se=>{S.grave=Se,S.id==="profunda"&&Me(S)}).catch(qe):qe(),S.id!=="natural"&&Me(S),{entra:E,sale:S.sale,oreja:ie,sonidos:Y}}let qe=()=>{ae=!0,f("[data-voz=profunda]",
w=>{w.hidden=!0}),P().id==="profunda"&&U("natural")};function Me(w){if(!g)return;let Y=w.rama;if(w.rama=null,Y)try{V(Y.e,0,.03),Y.seco||V(Y.s,0,.03),setTimeout(()=>{(!w.rama||w.rama.id!=="profunda"||Y.id!=="profunda")&&Y.
quitar();try{E.disconnect(Y.e)}catch{}},Y.cola*1e3+60)}catch{}if(w.id!=="natural"&&(w.id!=="profunda"||w.grave)){if(Y&&Y.id==="profunda"&&w.id==="profunda"){w.rama=Y,w.grave.parameters.get("r").value=[.87,.8,.73][x(w.id)],
V(Y.e,1,.03),V(Y.s,1,.03);return}w.rama=zo(g,w.id,x(w.id),w.grave),w.rama.id=w.id,w.rama.e.gain.value=0,E.connect(w.rama.e),w.rama.s.connect(w.sale),V(w.rama.e,1,.03)}V(w.seco,!w.rama||w.rama.seco?1:0,.03)}function U(w){
let Y=P();w===Y.id||w==="profunda"&&ae||(Y.id=w,D||(n.voz=w,p()),Me(Y),re(),v())}function Q(w){if(w!==D){if(J(),clearTimeout(R),A.probar(w),D=w,w)L.id=S.id,E.connect(L.seco),!L.grave&&!ae&&Gt(g).then(Y=>{L.grave=Y,D&&L.id===
"profunda"&&Me(L)}).catch(()=>{}),Me(L),V(j,0,.01);else{L.id="natural",Me(L);try{E.disconnect(L.seco)}catch{}R=setTimeout(()=>V(j,1,.03),260)}V(L.sale,w?1:0,.04),V(b,w?0:1,.04),re(),v()}}let Ge=()=>{let w=L.id;Q(!1),U(w)};
function je(w,Y){let Se=0,ye=0,Re="",Ee=!1,ia=0,Ye=0;w.addEventListener("pointerdown",Le=>{Le.button||(J(),Re=P().id,Ee=!1,ye=performance.now(),ia=Le.clientX,Ye=Le.clientY,clearTimeout(Se),Se=setTimeout(()=>{Ee=!0,U(Y)},
Le.pointerType==="mouse"?0:80))});let De=Le=>{if(!ye)return;clearTimeout(Se);let ke=performance.now()-ye>450;ye=0,Le.type==="pointercancel"?Ee&&U(Re):U(ke?Re:Re===Y?"natural":Y)};w.addEventListener("pointermove",Le=>{ye&&
performance.now()-ye<350&&Math.hypot(Le.clientX-ia,Le.clientY-Ye)>14&&De({type:"pointercancel"})}),w.addEventListener("pointerup",De),w.addEventListener("pointercancel",De),w.addEventListener("contextmenu",Le=>Le.preventDefault()),
w.addEventListener("click",Le=>{Le.detail===0&&(J(),U(P().id===Y?"natural":Y))})}let Pe="";function We(w){if(w){if(Pe)return;Pe=P().id==="eco"?"natural":P().id,J(),U("eco")}else Pe&&(U(Pe),Pe="")}function re(){let w=ne(),
Y=P();f("[data-voz]",De=>De.setAttribute("aria-pressed",String(De.dataset.voz===Y.id))),t("fuerza").hidden=Y.id==="natural",f("[data-fuerza]",De=>De.setAttribute("aria-pressed",String(Number(De.dataset.fuerza)===x(Y.id))));
let Se=t("e-prueba"),ye=t("e-sacar"),Re=D?w.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":"Solo lo oyes tú; los oyentes, no",Ee="Sacar al aire: "+H(L.id);Se.hidden=!w.aire,Se.firstChild.
checked=D,Se.dataset.si=String(D),t("p-efectos").dataset.prueba=t("p-voz").dataset.prueba=String(D),Se.querySelector("small").textContent!==Re&&(Se.querySelector("small").textContent=Re),ye.hidden=!D||L.id===S.id,ye.setAttribute(
"aria-label",Ee);let ia="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(w.aire||w.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Ye=t("e-dice");Ye.textContent!==ia&&(Ye.textContent=
ia),t("e-probar").hidden=w.aire||!w.abierto}f("[data-voz]",w=>{w.dataset.voz==="natural"?w.onclick=()=>U("natural"):je(w,w.dataset.voz)}),f("[data-fuerza]",w=>{w.onclick=()=>{n.fuerza=Object.assign({},n.fuerza,{[P().id]:Number(
w.dataset.fuerza)}),p(),Me(P()),re()}}),t("e-prueba").firstChild.onchange=w=>Q(w.target.checked),t("e-sacar").onclick=Ge;function H(w){return(Wt.find(Y=>Y[0]===w)||[])[1]}return re(),{conectar:Ne,son:A,dejarPrueba:()=>{D&&
Q(!1)},tecla:We,pintar:re,voz:U,activa:()=>S.id,nombre:()=>H(S.id),quitar:()=>{Q(!1),U("natural")},acabo:()=>{Q(!1),A.pararTodo(.3),S.id!=="locutor"&&U("natural")},_:()=>({activa:P().id,enAire:S.id,prueba:D,nivel:x(P().id),
son:A._(),grave:!!S.grave,aire:j?j.gain.value:1})}}var Po=[1875,2344,2812],wt=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,Ro=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Yt=t=>new Promise(n=>setTimeout(n,t)),Zt=t=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${t.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${t.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function Io(t){t=t.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let n=/^(.+?)\s*\((.+)\)$/.exec(t),p=n?n[1]:t,J=n?n[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(n?n[2]:"")?"Pantalla "+p:(wt.test(p)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(p)?"Parlantes":p)+(J?" · "+J:"")}function Kt({$:t,O:n,recordar:p,motor:J,suave:v,hoja:ne,cerrarHoja:te,avisar:$,pintar:g,abrirMic:u,yo:E}){let j=null,b=null,ie=null,D=null,R=!1,ae=!1,S=!1,L="",P="",A="",f=0,x=[],V=()=>n.
volOido==null?100:n.volOido,Ne=(k,fe)=>{k.textContent!==fe&&(k.textContent=fe)};function qe(k){j=k.ctx,b=k.G(1),ie=k.G(0),D=k.G(V()/100);let fe=k.limitador();return k.voz.connect(ie),ie.connect(b),b.connect(fe),fe.connect(
D),D.connect(j.destination),je(),b}function Me(k){k=k.filter(he=>he.kind==="audiooutput"&&he.label);let fe=k.find(he=>he.deviceId==="default");x=k.filter(he=>he.deviceId&&!/^(default|communications)$/.test(he.deviceId)).
map(he=>({id:he.deviceId,t:he.label,n:Io(he.label),base:!!fe&&fe.label.endsWith(he.label)})),je()}let U=()=>x.find(k=>k.id===n.salida)||x.find(k=>k.base)||{id:"",t:"",n:""},Q=()=>x.length>1&&!!(j&&j.setSinkId),Ge=()=>[n.
salida||""].concat(E().mics.map(k=>k.id),x.map(k=>k.id)).join("|");async function je(){if(!j||!j.setSinkId)return;let k=x.some(fe=>fe.id===n.salida)?n.salida:"";if(j.sinkId!==k){try{await j.setSinkId(k)}catch{if(k)try{await j.
setSinkId("")}catch{}}j.state!=="running"&&j.resume().catch(()=>{})}}let Pe=k=>{k.setSinkId&&x.some(fe=>fe.id===n.salida)&&k.setSinkId(n.salida).catch(()=>{})};function We(k,fe){let he=($e,Qe)=>{let xe=document.createElement(
"option");xe.value=$e,xe.textContent=Qe,k.appendChild(xe)},Ae=x.find($e=>$e.base);he("",Ae?Ae.n+" (la de este equipo)":"La de este equipo"),x.forEach($e=>{$e!==Ae&&he($e.id,$e.n)}),k.value=x.some($e=>$e.id===n.salida&&$e!==
Ae)?n.salida:"",k.onchange=async()=>{n.salida=k.value,p(),L="",R&&v(ie,0,.005),await je(),fe()}}let re=()=>{let k=E().flujo;return!!k&&k.getAudioTracks()[0].getSettings().echoCancellation===!0},H=()=>ae||R||!!n.oirme&&!S,
w=()=>{E().flujo&&n.modo!=="mesa"&&!re()&&!H()&&u(!0)};async function Y(k){if(ae||E().ocupado)return;if(R){n.oirme=!1,p(),ye();return}n.oirme=!0,p(),ae=!0,S=!1,J(),g();let fe="";try{if((!E().flujo||re())&&!await u(!!E().
flujo))return;fe=E().fase==="lista"?await Re():L===Ge()||wt.test(U().t)?"bien":"aire"}finally{ae=!1,g()}fe==="bien"?Se():fe==="bocina"?(S=!0,w(),k?$("Eso suena por la bocina. Conecta tus audífonos para oírte."):Ee("boc\
ina")):fe==="aire"?Ee("aire"):k||$("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function Se(){E().flujo&&(R=!0,S=!1,L=Ge(),ea=ke=W=I=0,Le.length=0,v(ie,1,.04),g(),setTimeout(
g,1600))}function ye(){R=!1,ie&&v(ie,0,.008),g(),E().fase==="lista"&&w()}async function Re(){for(let Be=0;Be<12&&!E().senal;Be++)await Yt(100);if(!E().senal)return"sordo";let k=E().crudo,fe=new Float32Array(k.frequencyBinCount),
he=j.sampleRate/k.fftSize,Ae=Po.map(Be=>Math.round(Be/he)),$e=j.currentTime+.14,Qe=[];k.smoothingTimeConstant=0,Ae.forEach((Be,i)=>{let m=j.createOscillator(),C=j.createGain(),_=$e+i*.17;m.frequency.value=Be*he,C.gain.setValueAtTime(
0,_),C.gain.linearRampToValueAtTime(.13,_+.012),C.gain.setValueAtTime(.13,_+.09),C.gain.exponentialRampToValueAtTime(4e-4,_+.27),m.connect(C),C.connect(j.destination),m.start(_),m.stop(_+.3)});for(let Be=performance.now()+
1250;performance.now()<Be;await Yt(15))k.getFloatFrequencyData(fe),Qe.push({t:j.currentTime,nota:Ae.map(i=>Math.max(fe[i-1],fe[i],fe[i+1])),lado:Ae.map(i=>Math.max(fe[i-5],fe[i+5]))});if(Qe.length<20)return"sordo";let xe=Be=>Be.
sort((i,m)=>i-m)[Be.length>>1],Ie=n.fuga&&n.fuga.con===Ge()?Math.min(-40,n.fuga.db+8):-66,ba=0;f=-99;for(let Be=0;Be<.6;Be+=.015){let i=Ae.map((m,C)=>{let _=$e+C*.17+Be,a=Qe.filter(z=>z.t>=_+.02&&z.t<=_+.1),r=Qe.filter(z=>z.
t>=_-.075&&z.t<=_-.01);if(!a.length||!r.length)return 0;let y=xe(a.map(z=>z.nota[C]));return y>Ie&&y-xe(a.map(z=>z.lado[C]))>8&&y-xe(r.map(z=>z.nota[C]))>8?y:0}).filter(Boolean);i.length>ba&&(ba=i.length,f=Math.min(...i),
A=ba+" de 3, "+Math.round(f)+" dB, "+Math.round(Be*1e3)+" ms")}return ba||(A="ninguno"),ba>1?"bocina":"bien"}function Ee(k){let fe=()=>{te(),n.oirme=!1,p()},he=()=>{te(),R&&(R=!1,v(ie,0,.008)),Y()},Ae=()=>{te(),S=!1,re()?
u(!0).then(Se):Se()},[$e,Qe,xe]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba o\
tra vez.</p>",[["Ahora no",fe],["Sí, son audífonos",()=>{n.fuga={con:Ge(),db:Math.round(f)},p(),Ae()}],["Probar otra vez",he,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al aire. Si tu voz sale por un\
a bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{fe(),w()}],["Sí, oírme",Ae,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga\
 volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(E().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",E().fase==="lista"?[["Cerrar",te],["Probar",he,"fuerte"]]:[["\
Entendido",te,"fuerte"]]]}[k];ne($e,Qe+(Q()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),xe),t("sal\
ida")&&We(t("salida"),()=>{(k!=="aire"||wt.test(U().t))&&he()})}function ia(){P||(P=Ge()),R&&v(ie,0,.005)}function Ye(){let k=P!==Ge();if(P="",je(),!k){R&&v(ie,1,.05);return}let fe=R;R=!1,L="",S=!1,g(),E().fase==="lista"?
n.oirme&&E().flujo&&setTimeout(()=>{!R&&n.oirme&&Y(!0)},700):fe&&($("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),S=!0,w())}let De=new Float32Array(512),Le=[],ke=0,ce=0,ea=0,la=0,h=0,I=0,W=0;function me(k){
if(!R){Le.length=0;return}let fe=E().crudo;fe.smoothingTimeConstant=0,fe.getFloatFrequencyData(De);let he=8,Ae=1e-12,$e=0;for(let Ie=8;Ie<420;Ie++)Ae+=Math.pow(10,De[Ie]/10),De[Ie]>De[he]&&(he=Ie);let Qe=10*Math.log10(Ae);
if(ea){if(k-ea>150&&(h=Math.min(h,Qe)),k-ea<560)return;if(ea=0,Le.length=0,ke=-30,h>la-10){I=k+Math.min(9e4,4e3*Math.pow(3,W++)),v(ie,1,.05);return}R=!1,S=!0,L="",g(),$("Tu voz estaba saliendo por la bocina y la apagué. \
Conecta tus audífonos."),w();return}Le.push(Qe),Le.length>12&&Le.shift(),la=Le.reduce((Ie,ba)=>Ie+ba,0)/Le.length;for(let Ie=he-2;Ie<=he+2;Ie++)$e+=Math.pow(10,De[Ie]/10);ke=De[he]>-34&&$e>.8*Ae&&Math.abs(he-ce)<2?ke+1:
Math.min(ke,0),ce=he;let xe=k>I&&Le.length===12&&la>-42&&Math.max(...Le)-Math.min(...Le)<8;(ke>=4||xe)&&(xe||(la=Qe),ea=k,h=0,v(ie,0,.004))}let oe=()=>Ro.test(U().t)||!!j&&(j.baseLatency||0)+(j.outputLatency||0)>.15;function Oe(){
let k=t("oirme"),fe=E();k.setAttribute("aria-checked",String(R)),k.dataset.prueba=String(ae),Ne(k.querySelector("b"),ae?"Un momento…":R?"Te estás oyendo":"Oírme en mis audífonos"),Ne(k.querySelector("small"),ae?fe.fase===
"lista"?"Suenan tres toques suaves":"Preparando el micrófono":R?fe.mudo?"Solo tú: los oyentes no te escuchan":oe()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música, al momento"),t("oid\
os-mas").hidden=!R&&V()===100,t("oido-no").hidden=!R}t("oirme").onclick=()=>Y(),t("oido-no").onclick=()=>Ee("nada"),t("voido").value=V(),t("voido").oninput=k=>{n.volOido=Number(k.target.value),p(),D&&v(D,n.volOido/100,.03)};
let Ze=null,Je=null;return{conectar:qe,leer:Me,por:Pe,oye:()=>R,sinEco:H,alternar:Y,antes:ia,cambio:Ye,vigilar:me,pintar:Oe,revisar:je,abierto:()=>{n.oirme&&!R&&E().fase==="lista"&&Y(!0)},cerrado:()=>{R=!1,ie&&v(ie,0,.008)},
_:()=>{b&&!Ze&&(Ze=j.createAnalyser(),Ze.fftSize=2048,D.connect(Ze),Je=new Float32Array(2048));let k=0;if(Ze){Ze.getFloatTimeDomainData(Je);for(let fe of Je)k=Math.max(k,Math.abs(fe))}return{si:R,probando:ae,bocina:S,eco:re(),
oye:k,medida:A,sale:U().n,salidas:x.map(fe=>fe.n)}}}}function _o(){let n=new DataView(new ArrayBuffer(160044)),p=(J,v)=>{for(let ne=0;ne<v.length;ne++)n.setUint8(J+ne,v.charCodeAt(ne))};p(0,"RIFF"),n.setUint32(4,36+8e4*2,!0),p(8,"WAVEfmt "),n.setUint32(16,16,!0),n.setUint16(
20,1,!0),n.setUint16(22,1,!0),n.setUint32(24,8e3,!0),n.setUint32(28,16e3,!0),n.setUint16(32,2,!0),n.setUint16(34,16,!0),p(36,"data"),n.setUint32(40,8e4*2,!0);for(let J=0;J<8e4;J++)n.setInt16(44+J*2,Math.round(Math.random()*
2-1),!0);return new Blob([n.buffer],{type:"audio/wav"})}function eo(t){let n=null,p=!1,J=null,v=0,ne=0,te=0,$=null,g="",u=!1;function E(){n||(n=new Audio(URL.createObjectURL(_o())),n.loop=!0,n.addEventListener("pause",()=>{
p&&setTimeout(()=>{p&&n.paused&&n.play().catch(()=>{})},250)})),p=!0,n.play().catch(()=>{}),b()}function j(){p=!1,n&&n.pause(),D(),$=null,u=!1,g="";let A=navigator.mediaSession;if(A)try{A.metadata=null,A.playbackState="n\
one",["play","pause","nexttrack"].forEach(f=>A.setActionHandler(f,null))}catch{}}function b(){let A=navigator.mediaSession;if(!A||!p)return;let f=t.yo(),x=f.cancion?"Suena «"+f.cancion.t+"»":f.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(x!==g){g=x;try{A.metadata=new MediaMetadata({title:"Estás al aire",artist:x,album:"Avivando el Fuego Radio",artwork:[{src:f.cancion&&f.cancion.art||t.foto}]}),A.playbackState="playing",A.
setActionHandler("play",()=>t.mesa().alternar()),A.setActionHandler("pause",()=>{t.mesa().alternar(),n.play().catch(()=>{})}),A.setActionHandler("nexttrack",()=>t.mesa().otra())}catch{}}}function ie(){try{let A=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),f=new Worker(A);f.onmessage=ae,J=()=>{f.terminate(),URL.revokeObjectURL(A)}}catch{let f=setInterval(ae,200);J=()=>clearInterval(f)}}let D=()=>{
J&&(J(),J=null)};function R(){$={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},v=0,te=Date.now(),u=!1,J||ie()}function ae(){let A=Date.now(),f=t.yo();if(!$||!f.aire){D();return}t.mirar(),b();let x=Math.
min(A-te,2e3);if(te=A,!$.cedida){if(f.suena||f.voz){v=0,$.fondoEn&&!f.voz&&t.son().fondo()&&A-$.fondoEn>(window.AF_RATO||18e4)&&($.cedida=!0,t.ceder(),t.son().pararFondo(.1));return}$.nada+=x,v=v||A,A-v>(t.movil?100:1500)&&
A>ne&&S(A)}}function S(A){ne=A+4e3,t.sinPrueba();let f=$.canciones.length<40&&t.mesa().seguirla();if(f){$.canciones[$.canciones.length-1]!==f.t&&$.canciones.push(f.t),ne=A+1500;return}let x=$;t.son().acompana().then(V=>{
$!==x||!V||($.fondo=V.n,$.fondoEn=$.fondoEn||Date.now())},()=>{$===x&&!$.cedida&&t.yo().aire&&($.cedida=!0,t.ceder())})}function L(){D();let A=$;if($=null,!A)return null;if(A.cedida){let f=()=>{u=!!t.son().fondo(),t.retomar()};
t.son().acompana().then(f,f)}else u=!!A.fondo&&!!t.son().fondo();return A}function P(){u&&(u=!1,t.son().pararFondo(5))}return{sostener:E,soltar:j,rotular:b,sale:R,vuelve:L,habla:P,_:()=>({puesto:p,suena:!!n&&!n.paused,r:$,
sueltaFondo:u,dicho:g})}}var ao=(t,n)=>`<section class="cb-marco" id="cb-p-${t}" data-marco="${t}" aria-label="${t==="guion"?"Guion":"Mensajes de los oyentes"}" aria-hidden="true"><div class="cb-marco-dice"><p>${n}</p><button type="button" class\
="cb-suave" data-otra-vez="${t}" hidden>Intentar otra vez</button></div></section>`,to=()=>ao("guion","Abriendo tu guion…"),oo=()=>ao("mensajes","Abriendo los mensajes…");function no(t){let{$:n}=t,p={guion:null,mensajes:null},
J=!1,v=!1,ne=0,te=0,$=0,g="",u=0,E={guion:"tu guion",mensajes:"los mensajes"};function j(S){let L=p[S];if(L&&!L.fallo)return;let P=n("p-"+S),A=P.querySelector(".cb-marco-dice");L&&L.f.remove();let f=document.createElement(
"iframe"),x=p[S]={f,hola:!1,fallo:!1,t:0};f.title=S==="guion"?"Guion":"Mensajes de los oyentes",f.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",f.src=t.web+"/cabina/"+S+"?incrustado=cabina",A.hidden=
!1,A.firstChild.textContent="Abriendo "+E[S]+"…",A.lastChild.hidden=!0;let V=()=>{x.hola||p[S]!==x||(x.fallo=!0,A.hidden=!1,A.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo a\
brir "+E[S]+".",A.lastChild.hidden=!1)};x.t=setTimeout(()=>{x.cargo||V()},15e3),f.onload=()=>{fetch(f.src,{mode:"no-cors",credentials:"omit"}).then(()=>{x.cargo=!0,x.fallo=!1,A.hidden=!0},()=>{clearTimeout(x.t),V()})},P.
append(f)}let b=(S,L)=>{let P=p[S];if(P&&P.hola)try{P.f.contentWindow.postMessage(Object.assign({af:"cabina"},L),t.web)}catch{}};window.addEventListener("message",S=>{if(S.origin!==t.web||!S.data)return;let L=S.data.af,P=p[L];
if(!P||S.source!==P.f.contentWindow)return;let A=S.data;A.tipo==="hola"?(P.hola=!0,P.fallo=!1,clearTimeout(P.t),n("p-"+L).querySelector(".cb-marco-dice").hidden=!0,b(L,{tipo:"hola"}),b(L,ie()),b(L,{tipo:"visible",si:t.seVe(
L)})):L==="guion"&&A.tipo==="voz"?(J=!!A.quiero,J&&b(L,{tipo:"voz",hablando:v})):L==="guion"&&A.tipo==="pantalla"?t.pantalla(!!A.completa):L==="mensajes"&&A.tipo==="sin-leer"?t.sinLeer(Math.max(0,Math.min(999,Number(A.cuantos)||
0))):L==="mensajes"&&A.tipo==="ir"&&A.parte==="guion"&&(j("guion"),t.ver("guion"))}),["guion","mensajes"].forEach(S=>{n("p-"+S).querySelector("[data-otra-vez]").onclick=()=>j(S)});let ie=()=>Object.assign({tipo:"estado"},
t.yo());function D(){if(!p.guion&&!p.mensajes)return;let S=t.yo(),L=[S.alAire,S.desde,S.microfono,S.cancion].join("|"),P=Date.now();if(L===g&&!(S.cancion&&P-u>5e3))return;g=L,u=P;let A=ie();b("guion",A),b("mensajes",A)}function R(S){
if(!J)return;let L=Date.now();S?(ne=ne||L,te=L):v||(ne=0);let P=v;!v&&ne&&L-ne>=150?v=!0:v&&L-te>=700&&(v=!1,ne=0),(v!==P||v&&L-$>1e3)&&($=L,b("guion",{tipo:"voz",hablando:v}))}function ae(S){for(let L of["guion","mensaj\
es"]){let P=S.includes(L),A=n("p-"+L);P&&j(L),A.dataset.si!==String(P)&&(A.dataset.si=String(P),A.setAttribute("aria-hidden",String(!P)),b(L,{tipo:"visible",si:P}))}}return{abrir:j,mostrar:ae,estado:D,voz:R,_:()=>({guion:!!p.
guion,mensajes:!!p.mensajes,holaG:!!(p.guion&&p.guion.hola),holaM:!!(p.mensajes&&p.mensajes.hola),habla:v,quiereVoz:J})}}var Wa="audio/webm;codecs=opus",io=[1e3,2e3,4e3,8e3,15e3],No=600*1e3,ro=1600,Oo=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Ve={mic:'<\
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
4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},so=t=>{t=Math.max(0,Math.floor(t));
let n=Math.floor(t/3600),p=Math.floor(t/60)%60,J=t%60;return(n?n+":":"")+String(p).padStart(2,"0")+":"+String(J).padStart(2,"0")},Bo=t=>(t/1048576<10?(t/1048576).toFixed(1).replace(".",","):Math.round(t/1048576))+" MB",Vo=(t,n)=>`\

<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${n.shortcode}" aria-label="Volver a la radio">${Ve.atras}</a>
    <div class="cb-marca">${t}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Zt(Ve)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${Ve.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${Ve.atras}</button>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${bt}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button></di\
v>${It(Ve)}
        <div class="cb-mando">${vt}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Ve.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Ve.nota}Música</button>
          <button type="button" data-ver="sonidos">${Ve.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${Ve.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${Ve.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Ve.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${Ve.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${Ve.
hojita}Guion</button></div>
${_t(Ve)}
${to()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${Ve.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${Ve.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Nt(Ve)}
${Jt(Ve)}
${oo()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Ve.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Ve.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Ve.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Ve.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${Ot(Ve)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Ho=t=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${t.officialHost}</dd><dt>Puerto</dt><dd>${t.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function lo({CFG:t,letras:n,donde:p,limpiarTitulo:J,movil:v}){let ne=document.getElementById("webdj-original");ne&&(ne.hidden=!0);let te=document.getElementById("footer");te&&(te.hidden=!0);let $=document.
createElement("div");$.innerHTML=Vo(n,t).trim(),p.insertAdjacentElement("afterbegin",$.firstChild);let g=document.getElementById("cb"),u=e=>document.getElementById("cb-"+e),E={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{E=Object.assign(E,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in E&&(v?E.microfono=E.mic:E.mic&&E.vol>130&&(E.vol=100),delete E.mic);let j=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(E))}catch{}},b="lista",ie=!1,D=!1,R=!1,ae=0,S=0,L=null,P=null,A=null,f=!1,x=0,V=0,Ne=0,qe=0,Me=0,U=!1,Q=null,Ge=null,je=!1,Pe=null,We=null,re=null,H=null,w,Y,Se,ye,Re,Ee,ia,
Ye,De,Le,ke,ce=null,ea=null,la=!1,h=!1,I,W=E.microfono||"",me=0,oe=0,Oe=!1,Ze=!1,Je="",k=0,fe=new Set,he=new Float32Array(1024);function Ae(){if(!H){H=new(window.AudioContext||window.webkitAudioContext);let e=B=>{let we=H.
createGain();return we.gain.value=B,we},s=()=>{let B=H.createDynamicsCompressor();return B.threshold.value=-3,B.knee.value=0,B.ratio.value=20,B.attack.value=.002,B.release.value=.2,B};w=e(1),Y=s(),Se=H.createMediaStreamDestination();
try{Se.channelCount=2}catch{}w.connect(Y),Y.connect(Se),ye=e(E.vol/100),Ye=e(1),Re=H.createBiquadFilter(),Re.type="highpass",Re.frequency.value=80,Ee=H.createDynamicsCompressor(),Ee.threshold.value=-26,Ee.knee.value=14,Ee.
ratio.value=3,Ee.attack.value=.005,Ee.release.value=.25,De=H.createAnalyser(),De.fftSize=1024,ke=H.createAnalyser(),ke.fftSize=256,ke.smoothingTimeConstant=.72,ye.connect(De),ye.connect(ke);let d=Fe.conectar({ctx:H,G:e,maestro:w});
ia=d.entra,d.sale.connect(Ye),Ye.connect(w);let M=P=ca.conectar({ctx:H,voz:d.oreja,G:e,limitador:s});d.sonidos.connect(M),$e(),Le=H.createAnalyser(),Le.fftSize=512,Y.connect(Le),Ue.conectar({ctx:H,maestro:w,casa:M,G:e});
let ee=H.createConstantSource();ee.offset.value=0,ee.connect(w),ee.start(),setTimeout(Fe.son.preparar,v?600:1500)}return H.state!=="running"&&H.resume().catch(()=>{}),H}function $e(){if(H){try{ye.disconnect(Re)}catch{}try{
ye.disconnect(ia)}catch{}Re.disconnect(),Ee.disconnect(),E.modo==="mesa"?ye.connect(ia):(ye.connect(Re),Re.connect(Ee),Ee.connect(ia))}}let Qe=(e,s,d=.02)=>{H&&e.gain.setTargetAtTime(s,H.currentTime,d)};async function xe(e){
if(la)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return fa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;la=!0,Ae(),na(),!Oe&&!e&&fa("Abrie\
ndo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let s=setTimeout(()=>{la=!1,na(),fa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abri\
rlo y entra otra vez.","mal")},9e3),d=E.modo!=="mesa",M={echoCancellation:d&&!ca.sinEco(),noiseSuppression:d,autoGainControl:d,channelCount:{ideal:d?1:2}};await C();let ee=_();ee?M.deviceId={exact:ee.id}:W&&(M.deviceId={
exact:W});try{let B;try{B=await navigator.mediaDevices.getUserMedia({audio:M})}catch(sa){if(!M.deviceId||!/NotFound|Overconstrained/.test(sa.name))throw sa;W="",delete M.deviceId,B=await navigator.mediaDevices.getUserMedia(
{audio:M})}!v&&!M.deviceId&&(await C(),ee=_(),ee&&Be(B.getAudioTracks()[0].label)!==ee.n&&(B.getTracks().forEach(sa=>sa.stop()),B=await navigator.mediaDevices.getUserMedia({audio:Object.assign(M,{deviceId:{exact:ee.id}})})));
let we=r();return Ie(),ce=B,ea=H.createMediaStreamSource(B),ea.connect(ye),I=H.createAnalyser(),I.fftSize=1024,ea.connect(I),me=Date.now(),oe=0,B.getAudioTracks()[0].addEventListener("ended",()=>{ce===B&&(Ie(),ca.cerrado(),
fa("El micrófono se desconectó. Conéctalo y toca el círculo.","mal"),na(),b!=="lista"&&ba())}),pe=Date.now(),le=-99,we!==r()&&(h=!1),await a(),!0}catch(B){let we=B&&B.name;return fa(we==="NotAllowedError"||we==="Secu\
rityError"?v?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, pe\
rmite el micrófono y vuelve a intentar.":we==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":we==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":
"No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(s),la=!1,na()}}function Ie(){if(ea){try{ea.disconnect()}catch{}ea=null}if(ce){let e=ce;ce=null,e.getTracks().forEach(
s=>s.stop())}}function ba(){setTimeout(()=>{!ce&&b!=="lista"&&xe().then(e=>{e||ba()})},2500)}let Be=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,
"$1"),i=[],m=0;async function C(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}ca.leer(e),e=e.filter(d=>d.kind==="audioinput"&&d.label);let s=e.find(d=>d.deviceId==="default");i=e.filter(d=>d.deviceId&&
!/^(default|communications)$/.test(d.deviceId)).map(d=>({id:d.deviceId,n:Be(d.label),raro:Oo.test(d.label),equipo:!!s&&s.label.endsWith(d.label)})),i.sort((d,M)=>d.raro-M.raro||M.equipo-d.equipo)}let _=()=>i.find(e=>e.id===
W)||(v?null:i[0])||null;async function a(){if(await C(),!i.length)return;let e=u("cual");e.textContent="";let s=(M,ee)=>{let B=document.createElement("option");B.value=M,B.textContent=ee,e.appendChild(B)};v&&s("","El de \
este equipo"),i.forEach(M=>s(M.id,M.n+(M.equipo?" (el de este equipo)":M.raro?" · programa, no micrófono":"")));let d=ce&&!v&&i.find(M=>M.n===r());e.value=(d||_()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.
addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{ca.antes(),clearTimeout(m),m=setTimeout(async()=>{await C(),await a(),ca.cambio()},250)});let r=()=>ce?Be(ce.getAudioTracks()[0].label):"",y=!1,
z=(e,s)=>{Je=e,y=!!s,k=Date.now()+7e3,fa(e,"ojo")};async function q(){if(Oe||v||b!=="lista")return;Oe=!0;let e=r(),s=W;fe.add(e),fa(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let d=new Set([e]);for(let{id:M,
n:ee}of i.slice())if(!(d.has(ee)||!ce||b!=="lista")&&(d.add(ee),W=M,!!await xe())){for(let B=0;B<14&&!oe;B++)await new Promise(we=>setTimeout(we,100));if(oe){Oe=!1,z(`«${e}» no da sonido, así que puse «${ee}». Habla \
para probarlo.`),ca.abierto();return}fe.add(ee)}ce&&b==="lista"&&(W=s,await xe()),Oe=!1,Ze=!0}let se=0,le=-99,pe=0,N=0,G=0,O=0,ve=0,Z=()=>{De.getFloatTimeDomainData(he);let e=0,s=0;for(let d of he){e+=d*d;let M=Math.abs(
d);M>s&&(s=M)}return s>.985&&(N=Date.now()),10*Math.log10(e/he.length+1e-10)};function be(e){if(ce){I.getFloatTimeDomainData(he);for(let s of he)if(s>1e-5||s<-1e-5){!oe&&E.microfono!==W&&(E.microfono=W,j()),oe=e;return}}}
setInterval(()=>{if(!H)return;let e=Date.now();if(b!=="lista"&&H.state!=="running"&&e-se>1200&&(se=e,ca.revisar(),H.resume().catch(()=>{}),fa("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal")),!ce){Ue.nivelar(
!1),Fe.son.nivelar(!1),Ha.voz(!1),g.style.setProperty("--n",0);return}let s=Z();be(e);let d=e-Math.max(oe,me);!oe&&d>1500&&!Ze&&!Oe&&!v&&b==="lista"&&q(),le=Math.max(le-1.1,s),s>-52&&(pe=e),s>-38&&(G=e,h=!0);let M=!f&&e-
G<900;M&&!A&&Na.habla(),Ue.nivelar(M),Fe.son.nivelar(M),Ha.voz(!f&&s>-38),ca.vigilar(e),g.style.setProperty("--n",Math.max(0,Math.min(1,(s+58)/46)).toFixed(2));let ee=String(f&&b!=="lista"&&e-G<700);g.dataset.habla!==ee&&
(g.dataset.habla=ee);let B=f&&b==="aire"&&ya<.01&&!Ue.cancion()&&!Ue.separador()&&!Fe.son.suenan();B||(ve=e),!(ga||la||Oe||e-O<700)&&(O=e,f?fa(e<k&&y?Je:Ue.cancion()?"Micrófono cerrado: solo se oye la música.":Fe.son.fondo()?
"Micrófono cerrado: solo se oye el fondo.":B?"Micrófono cerrado y sin música: la radio está en silencio.":"Micrófono cerrado: los oyentes no te escuchan.",e-ve>4e3?"mal":"ojo"):d>2500&&!(v&&oe)?fa(oe?"No entra nada \
por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo\
 y vuelve a abrirlo.","mal"):e<k&&(y||!h)?fa(Je,"ojo"):e-pe>3500?fa(b==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, to\
do va bien.","ojo"):e-N<1800?fa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):le<-34?fa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):b==="volviendo"?fa("Tu micrófono está \
listo: en cuanto vuelva la conexión te oyen.","ojo"):fa(b==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let ze=u("fuego"),ge=ze.getContext("2d"),ta=new Uint8Array(128),Ke=window.
matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,_e=0,pa=0,ya=0,ka=u("nivel"),ha=new Float32Array(72);function qa(){let e=ze.clientWidth||260,s=Math.min(window.devicePixelRatio||1,2);_e=e,ze.width=ze.height=
Math.round(e*s),ge.setTransform(s,0,0,s,0,0)}function Ma(e){if(requestAnimationFrame(Ma),document.hidden||e-pa<32)return;pa=e,(!_e||ze.clientWidth!==_e)&&qa();let s=_e/2,d=_e*.315,M=!!(H&&ce),ee=b==="aire";M&&ke.getByteFrequencyData(
ta),ge.clearRect(0,0,_e,_e),ge.lineCap="round";for(let B=0;B<72;B++){let we=Math.abs((B+36)%72-36)/36,Xe=M?Math.pow(ta[2+Math.floor(we*58)]/255,1.5):0,sa=Ke?.05:.05+.035*Math.sin(e/700+B*.7);ha[B]+=(Math.max(Xe,sa)-ha[B])*
.38;let xa=B/72*Math.PI*2+Math.PI/2,aa=3+ha[B]*_e*.15,Da=Math.cos(xa),qt=Math.sin(xa);ge.strokeStyle=f?"rgba(180,160,200,.35)":`hsla(${8+ha[B]*42},100%,${46+ha[B]*24}%,${M?.95:.4})`,ge.lineWidth=_e*.0135,ge.beginPath(),ge.
moveTo(s+Da*d,s+qt*d),ge.lineTo(s+Da*(d+aa),s+qt*(d+aa)),ge.stroke()}if(H){Le.getFloatTimeDomainData(he);let B=0;for(let we=0;we<512;we++){let Xe=Math.abs(he[we]);Xe>B&&(B=Xe)}ya=Math.max(B,ya*.9),ka.style.transform=`sca\
leX(${Math.min(1,Math.pow(ya,.6)).toFixed(3)})`}if(ee){let B=.5+.5*Math.sin(e/420);ge.strokeStyle=`rgba(255,70,20,${.25+B*.35})`,ge.lineWidth=2,ge.beginPath(),ge.arc(s,s,d-5,0,7),ge.stroke()}}requestAnimationFrame(Ma);let ga=null,
ra=null,Ta=e=>g.querySelectorAll("[data-grabarme]").forEach(s=>da(s,e));function wa(){if(ga||b!=="lista")return;if(ra){ra.pause(),ra=null,na();return}if(!ce||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(
Wa)?Wa:"",s=new MediaRecorder(Se.stream,e?{mimeType:e}:{}),d=[];ga=s;let M=6,ee=()=>{Ta(M?"Habla ahora… "+M:"Un momento…"),fa("Grabando tu prueba. Solo la oyes tú.","bien"),M-- >0?setTimeout(ee,1e3):s.stop()};s.ondataavailable=
B=>{B.data.size&&d.push(B.data)},s.onstop=()=>{ga=null;let B=URL.createObjectURL(new Blob(d,{type:s.mimeType})),we=new Audio(B);ra=we,ca.por(we),we.onended=we.onpause=()=>{URL.revokeObjectURL(B),ra===we&&(ra=null),na()},
we.play().catch(()=>{ra=null,na()}),na()},s.start(),ee()}let ua=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+t.shortcode+"/",Ca=(e,s)=>JSON.stringify({type:"hello",data:{mime:Wa,user:e.u,password:e.
p,audio:{channels:2,bitrate:s}}});function o(e,s){let d=String(e&&e.reason||"");return/auth/i.test(d)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(d)?{clave:!0,
t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(d)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:
{t:s?"La emisora cortó la conexión"+(d?" («"+d+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let l=()=>{let e=u("usuario").value.trim(),s=u("clave").value;
return e&&s?{u:e,p:s}:null};function c(){let e=l();if(!e)return Qa("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let s=u("comprobar");return s.disabled=!0,s.textContent="Comprobando…",Qa(""),new Promise(
d=>{let M=!1,ee=!1,B=0,we=(sa,xa,aa)=>{ee||(ee=!0,clearTimeout(B),s.disabled=!1,s.textContent="Comprobar la clave",je=sa,Qa(xa,aa),sa&&T(e),na(),d(sa))},Xe;try{Xe=new WebSocket(ua(),"webcast")}catch{we(!1,"No se pudo lle\
gar a la emisora.","mal");return}B=setTimeout(()=>{try{Xe.close()}catch{}we(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Xe.onopen=()=>{M=!0,Xe.send(Ca(e,128)),setTimeout(()=>{Xe.readyState===1&&(we(!0,"C\
lave correcta. No salió nada al aire.","bien"),Xe.close(1e3))},ro)},Xe.onclose=sa=>{let xa=o(sa,M);we(!1,xa.t,"mal")}})}function T(e){if(E.usuario=e.u,j(),je=!0,window.PasswordCredential&&navigator.credentials)try{navigator.
credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function K(){if(b!=="lista")return Ja();if(Aa(""),!window.MediaRecorder||!MediaRecorder.
isTypeSupported(Wa))return Aa(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en C\
hrome.");if(Ae(),!u("titulo").value.trim())return Aa("Ponle nombre a tu programa.","titulo");if(!l())return Aa("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");Na.sostener();let e=s=>(Na.soltar(),
Aa(s));if(!ce){if(!await xe())return e("Primero hay que abrir el micrófono.");ca.abierto()}if(ra&&ra.pause(),Pe&&Pe.live&&Pe.live.is_live&&(await Ra(),Pe&&Pe.live&&Pe.live.is_live))return e("Ahora mismo hay alguien al a\
ire. Si eras tú, espera medio minuto y vuelve a tocar.");Ba(D),h||f?He():ue()}function F(){Ba(!1),D&&ce&&(Ie(),ca.cerrado())}function ue(){let e=0,s=d=>()=>{clearInterval(e),ja(),d()};Ga("Di unas palabras","<p>Todavía n\
o entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",s(()=>Aa("Elige otro micrófono y habla para probarlo.","cual"))],["Salir as\
í",s(He)]]),e=setInterval(()=>{u("hoja").hidden?clearInterval(e):h&&s(He)()},150)}let Te=0;function He(){let e=f?5:3;b="conectando",Ue.cerrar(),Oa("mic"),na(),window.scrollTo(0,0);let s=()=>Ga("Sales al aire en",`<p cla\
ss="cb-cuenta" id="cb-cuenta">${e+1}</p><p>${f?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(f?[["Abrir mi mic\
rófono",()=>{D=!1,Ba(!1),s()}]]:[]).concat([["Todavía no",()=>{clearTimeout(Te),Na.soltar(),b="lista",F(),ja(),na()}]]));s();let d=()=>{let M=u("cuenta");if(M&&(M.textContent=e),e-- >0){Te=setTimeout(d,1e3);return}Ya=u(
"mic"),ja(),Ge=l(),x=0,V=0,Ne=0,Me=0,U=!1,oa()};d()}function oa(){clearTimeout(qe),qe=0;let e=Number(E.kbps)||128,s={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};Q=s,na();try{s.ws=new WebSocket(ua(),"webcast")}catch{return ma(
s,null)}let d=setTimeout(()=>{if(!s.abierto){try{s.ws.close()}catch{}ma(s,null)}},12e3);s.ws.onopen=()=>{if(clearTimeout(d),s.abierto=!0,Q!==s){s.ws.close(1e3);return}s.ws.send(Ca(Ge,e)),s.rec=new MediaRecorder(Se.stream,
{mimeType:Wa,audioBitsPerSecond:e*1e3}),s.rec.ondataavailable=M=>{M.data.size&&s.ws.readyState===1&&s.ws.send(M.data)},s.rec.start(1e3),setTimeout(()=>{Q===s&&s.ws.readyState===1&&Ea(s)},ro)},s.ws.onclose=M=>{clearTimeout(
d),ma(s,M)}}function Ea(e){e.seguro=!0;let s=b==="volviendo";if(b="aire",Ne=0,x||(x=Date.now()),T(Ge),Qa(""),X(),!s){Pa(),Ce();try{history.pushState({afCabina:1},"")}catch{}}St(),Ue.alDia(),na(),setTimeout(Ra,4e3),Fe.son.
alistarFondo()}function ma(e,s){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}if(Q!==e||(Q=null,ie))return;let d=o(s,e.abierto);if(!x||d.clave){Ia(!!x?d.t:""),d.clave&&(je=!1,Qa(d.t,
"mal")),Aa(d.t,d.clave?"clave":"");return}if(A&&(A.cayo=!0),b="volviendo",U=!1,Ne||(Ne=Date.now(),V=0),Date.now()-Ne>No&&!A){Ia("Se perdió la conexión y no se pudo volver.");return}qe=setTimeout(oa,io[Math.min(V++,io.length-
1)]),na()}window.addEventListener("online",()=>{b==="volviendo"&&!Q&&!ie&&(clearTimeout(qe),oa())});function La(){clearTimeout(qe),qe=0;let e=Q;if(Q=null,ie=!0,Ne=0,b="volviendo",U=!1,e){if(e.fin=!0,e.rec&&e.rec.state!==
"inactive")try{e.rec.stop()}catch{}try{e.ws.close(1e3)}catch{}}na()}function Sa(){ie=!1,V=0,Ba(!0),oa()}function Ja(){if(b==="conectando"){Ia("");return}Ga("¿Terminar la transmisión?","<p>La radio sigue sola con su pro\
gramación.</p>",[["Seguir al aire",ja],["Sí, terminar",()=>{ja(),Qe(w,0,.25),setTimeout(()=>{Ia("fin"),Qe(w,1)},900)},"fuerte"]])}function Ia(e){clearTimeout(qe),clearTimeout(Te),qe=0;let s=x?(Date.now()-x)/1e3:0,d=Q;if(Q=
null,Ge=null,d){if(d.fin=!0,d.rec&&d.rec.state!=="inactive")try{d.rec.stop()}catch{}try{d.ws.close(1e3)}catch{}}ie=!1,Na.soltar(),b="lista",x=0,s&&(D=!1),F(),s&&(Ue.callar(),Fe.acabo()),We&&(We.release().catch(()=>{}),We=
null);let M=at();try{history.state&&history.state.afCabina&&history.back()}catch{}na(),Ra(),s&&M.then(ee=>{re=ee,Ga(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya \
sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${so(s)}</dd>${Me?`<dt>Máximo de oyentes</dt><dd>${Me}</dd>`:""}${ee?`<dt>Tu copia</dt><dd>${Bo(ee.peso)}</dd>`:""}</dl>`,(ee?[["Descargar la copi\
a",()=>{let B=document.createElement("a");B.href=ee.url,B.download=ee.nombre,document.body.appendChild(B),B.click(),B.remove()},"queda"]]:[]).concat([["Listo",ja,"fuerte"]]))})}let Fa=null,Ka="",za=0,et=e=>{Ka=e.title+"|"+
e.artist,za=0,Q&&Q.ws&&Q.ws.readyState===1&&Q.ws.send(JSON.stringify({type:"metadata",data:e}))};function X(){let e=u("titulo").value.trim(),s=u("habla").value.trim();E.titulo=e,E.habla=s,j(),Fa={title:e||"En vivo",artist:s||
t.station},et(Fa)}function de(){if(b!=="aire"||!Fa)return;let e=E.anuncia!==!1&&f&&Ue.cancion(),s=e?{title:e.t,artist:e.f?t.station:e.a||t.station}:Fa;s.title+"|"+s.artist===Ka?za=0:za?Date.now()-za>1400&&et(s):za=Date.now()}
function Ce(){let e=u("titulo").value.trim(),s=u("habla").value.trim();e&&(E.recientes=[{t:e,h:s}].concat((E.recientes||[]).filter(d=>d.t!==e)).slice(0,5),j(),va())}function va(){let e=u("recientes"),s=(E.recientes||[]).
filter(d=>d.t!==u("titulo").value.trim());e.textContent="",e.hidden=!s.length||b!=="lista",s.forEach(d=>{let M=document.createElement("button");M.type="button",M.textContent=d.t,M.onclick=()=>{u("titulo").value=d.t,u("ha\
bla").value=d.h||"",E.titulo=d.t,E.habla=d.h||"",j(),va()},e.appendChild(M)})}let Va=null;function Pa(){if(E.copia)try{let e=new MediaRecorder(Se.stream,{mimeType:Wa,audioBitsPerSecond:128e3}),s=[];e.ondataavailable=d=>{
d.data.size&&s.push(d.data)},e.start(5e3),Va={r:e,partes:s,t:u("titulo").value.trim(),d:new Date}}catch{Va=null}}function at(){let e=Va;return Va=null,e?(re&&(URL.revokeObjectURL(re.url),re=null),new Promise(s=>{let d=()=>{
let M=new Blob(e.partes,{type:"audio/webm"}),ee=e.d,B=we=>String(we).padStart(2,"0");s(M.size?{url:URL.createObjectURL(M),peso:M.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+ee.getFullYear()+"-"+
B(ee.getMonth()+1)+"-"+B(ee.getDate())+" "+B(ee.getHours())+"."+B(ee.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")d();else{e.r.onstop=d;try{e.r.stop()}catch{d()}}})):Promise.resolve(null)}let $a=0,_a=0;function Ra(){
return clearTimeout($a),fetch("/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{Pe=e,_a=Date.now();let s=e.listeners&&e.listeners.current||0,d=!!(e.live&&e.live.is_live);
b==="aire"&&(Me=Math.max(Me,s),d&&(U=!0)),u("oyentes").innerHTML=Ve.gente+" "+s+(s===1?" oyente":" oyentes"),u("oyentes").hidden=!1,tt()}).catch(()=>{Pe=null,tt()}).then(()=>{$a=setTimeout(Ra,b==="aire"&&!U?4e3:12e3)})}function tt(){
let e=Pe&&Pe.now_playing&&Pe.now_playing.song,s=u("suena");if(b==="aire")s.textContent=U?v?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oy\
entes te oirán en unos segundos.";else if(b==="volviendo")s.textContent=ie?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(b==="conectando")s.textContent=
"Entrando a la emisora…";else if(!Pe)s.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(Pe.live&&Pe.live.is_live)s.textContent="Ahora mismo \
hay alguien al aire: "+(J(e&&e.title)||"programa en vivo");else{let d=Math.round((Pe.now_playing&&Pe.now_playing.remaining||0)-(Date.now()-_a)/1e3);da(s,"En la radio suena "+(J(e&&e.title)||"la programación")+(d>0?" · l\
e quedan "+Math.floor(d/60)+":"+String(d%60).padStart(2,"0"):""))}}async function St(){try{navigator.wakeLock&&b!=="lista"&&!We&&(We=await navigator.wakeLock.request("screen"),We.addEventListener("release",()=>{We=null}))}catch{}}
document.addEventListener("visibilitychange",()=>{if(document.hidden){(b==="aire"||b==="volviendo")&&H&&(A={en:Date.now(),reloj:H.currentTime,cayo:!1},Na.sale());return}let e=A;A=null,St(),H&&H.state!=="running"&&H.resume().
catch(()=>{}),b==="lista"?Ra():e&&mo(e)});let po=e=>e<60?Math.round(e)+" segundos":Math.floor(e/60)+" min "+Math.round(e%60)+" s";function mo(e){let s=(Date.now()-e.en)/1e3,d=Na.vuelve()||{canciones:[],nada:0},M=s-(H.currentTime-
e.reloj),ee=d.canciones,B="la radio siguió con su programación.";if(ce&&!f&&setTimeout(()=>{b!=="lista"&&ce&&!document.hidden&&Date.now()-oe>1200&&xe(!0)},1300),d.cedida){nt("Volviste al aire"+(Fe.son.fondo()?" con un \
fondo suave":"")+". Mientras no estabas, "+B+" Abre tu micrófono para hablar.",!0);return}if(e.cayo){nt((b==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+B,!0);return}
if(M>7){nt("Sigues al aire. Tu teléfono detuvo la Cabina "+po(M)+" y en ese rato "+B,!0);return}s<3||!v&&!ee.length&&!d.fondo&&!e.cerro||nt("Sigues al aire. "+(ee.length?"Mientras no estabas siguió tu música: «"+ee[ee.
length-1]+"».":d.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(f?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",e=>{(b==="aire"||b==="volviend\
o")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(!Ue.atras()&&(b==="aire"||b==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Ja()}});let Ue=Bt({$:u,I:Ve,CFG:t,O:E,recordar:j,
motor:Ae,limpiarTitulo:J,movil:v,tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!u("hoja").hidden),ver:e=>Oa(e),alAire:()=>b!=="lista",hablaLuego:()=>R&&ut(),sinFonos:()=>b!=="lista"&&!!ce&&!f&&!ca.oye(),
sinMusica:()=>wo(),empieza:()=>Fe.son.pararFondo()}),At=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}},ca=Kt({$:u,O:E,recordar:j,motor:Ae,suave:Qe,hoja:Ga,cerrarHoja:ja,abrirMic:xe,avisar:e=>z(e,!0),pintar:()=>na(),
yo:()=>({fase:b,mudo:f,flujo:ce,crudo:I,senal:oe,mics:i,ocupado:!!ga||la||Oe})}),Fe=Xt({$:u,O:E,recordar:j,motor:Ae,movil:v,mesa:()=>Ue,pintar:()=>na(),yo:()=>({aire:b!=="lista",abierto:!!ce,oye:ca.oye()})}),Na=eo({movil:v,
foto:t.logo,mirar:()=>be(Date.now()),mesa:()=>Ue,son:()=>Fe.son,sinPrueba:()=>Fe.dejarPrueba(),ceder:La,retomar:Sa,yo:()=>({aire:b==="aire"||b==="volviendo",mudo:f,voz:!!ce&&!f&&H.state==="running"&&Date.now()-oe<(document.
hidden?400:700),suena:!!Ue.cancion()||!!Ue.separador()||Fe.son.suenan()>0,cancion:Ue.cancion()})}),bo=window.AF_WEB||t.webOrigin,Ha=no({$:u,web:bo,ver:e=>Oa(e),seVe:e=>(window.innerWidth<900?g.dataset.vista:e==="guion"?g.
dataset.centro:g.dataset.derecha)===e,sinLeer:vo,pantalla:e=>{g.dataset.pantalla=String(e),ot()},yo:()=>{let e=Ue.cancion(),s=Ue.queda();return{alAire:b==="aire"||b==="volviendo",desde:x||null,microfono:ce?f?"cerrado":"a\
bierto":"apagado",cancion:e?e.t:null,quedan:e&&s?Math.round(s):null}}});function vo(e){st=e,g.querySelectorAll(".cb-cuantos").forEach(s=>{s.hidden=!e,da(s,e>99?"99+":String(e))}),u("ver-mens").setAttribute("aria-label",e?
"Mensajes, "+e+" sin leer":"Mensajes"),Lt()}let st=0,da=(e,s)=>{e.textContent!==s&&(e.textContent=s)};function fa(e,s){let d=u("dice");da(d,e),d.dataset.tono=s||""}function Qa(e,s){let d=u("entrada-dice");d.hidden=!e,da(
d,e),d.dataset.tono=s||""}let ho={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},Mt={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},lt="efectos";function Oa(e){e==="son\
idos"?e=lt:Mt[e]==="sonidos"&&(lt=e);let s=Mt[e]||e;e==="guion"||e==="musica"?Xa("centro",e):(e==="mensajes"||s==="sonidos")&&Xa("derecha",e==="mensajes"?e:"sonidos"),g.dataset.vista!==e&&(g.dataset.vista=e,g.querySelectorAll(
"[data-ver]").forEach(d=>{d.dataset.ver===s?d.setAttribute("aria-current","page"):d.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),g.querySelectorAll(".cb-lados button").forEach(d=>d.setAttribute(
"aria-pressed",String(d.dataset.lado===lt))),e==="separadores"&&Ue.precargar(),e==="efectos"&&(Ae(),Fe.son.preparar()),ct()}function Xa(e,s){g.dataset[e]=s,g.querySelectorAll("[data-"+e+"]").forEach(d=>{d!==g&&d.setAttribute(
"aria-pressed",String(d.dataset[e]===s))}),ct()}let ct=()=>{Ha.mostrar(window.innerWidth<900?[g.dataset.vista]:[g.dataset.centro,g.dataset.derecha]),ot()};function ot(){let e=window.visualViewport,s=window.innerHeight,d=window.
innerWidth<900&&!!e&&e.scale<1.1&&s-e.height>130&&["guion","mensajes"].includes(g.dataset.vista);g.dataset.teclado=String(d);let M=d?e.offsetTop:g.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,ee=d?
s-e.offsetTop-e.height:s-g.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;g.style.setProperty("--arriba",Math.round(g.dataset.pantalla==="true"&&!d?0:M)+"px"),g.style.setProperty("--abajo",Math.round(Math.
max(0,ee))+"px")}function Aa(e,s){let d=u("falta");if(d.hidden=!e,d.dataset.bien="false",da(d,e),s){Oa(ho[s]);let M=u(s);M.scrollIntoView({block:"center",behavior:Ke?"auto":"smooth"}),setTimeout(()=>M.focus({preventScroll:!0}),
Ke?0:350)}}let Ct=0;function nt(e,s){Aa(e),u("falta").dataset.bien=String(s),clearTimeout(Ct),Ct=setTimeout(()=>{u("falta").textContent===e&&Aa("")},s?8e3:25e3)}let Ya=null;function Ga(e,s,d){u("hoja").hidden&&(Ya=document.
activeElement),u("hoja-t").textContent=e,u("hoja-c").innerHTML=s;let M=u("hoja-b");M.textContent="",(d||[["Entendido",ja,"fuerte"]]).forEach(([ee,B,we])=>{let Xe=document.createElement("button");Xe.type="button",Xe.textContent=
ee,Xe.className=we==="fuerte"?"cb-fuerte":"cb-suave",Xe.onclick=B,M.appendChild(Xe)}),u("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),M.lastChild.focus({preventScroll:!0})}function ja(){u("hoja").
hidden=!0,document.documentElement.classList.toggle("cb-tapado",Ue.abierta()),Ya&&Ya.focus&&Ya.focus({preventScroll:!0})}function na(){let e=b==="aire",s=e||b==="volviendo";g.dataset.fase=b,g.dataset.mic=ce?f?"mudo":"abi\
erto":"cerrado",document.documentElement.classList.toggle("cb-vivo",s),da(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[b]),u("reloj").hidden=!s;let d=u("mic");d.querySelector(
".cb-i").innerHTML=(ce?f:D)?Ve.micno:Ve.mic;let M=la?"Abriendo…":ce?s?f?"Hablar":"Silenciar":"Cerrar":D?"Abrir micrófono":"Probar micrófono";da(d.querySelector("b"),M),u("prueba").hidden=!ce||b!=="lista",u("listos").
hidden=b!=="lista",da(u("m-donde"),s?"Sale al aire":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",s),ga||Ta(ra?"Parar la prueba":"Grabar 6 segundos y oírme");let ee=u("aire");ee.classList.toggle(
"cb-fin",b!=="lista"),da(ee.querySelector("b"),b==="lista"?"Salir al aire":b==="conectando"?"Cancelar":"Terminar"),da(ee.querySelector("small"),b==="lista"?"Te escucharán en toda la radio":b==="conectando"?"Todavía no t\
e oyen":"La radio sigue con su programación"),u("cambiar").hidden=!e,u("p-entrada").hidden=s,u("entrada-bien").hidden=!je,["kbps","copia"].forEach(Xe=>{u(Xe).disabled=s}),g.querySelectorAll("[data-modo]").forEach(Xe=>Xe.
setAttribute("aria-pressed",String(Xe.dataset.modo===E.modo))),va(),tt(),ca.pintar(),Fe.pintar(),Za(),Lt();let B=u("titulo").value.trim(),we=u("habla").value.trim();da(u("a-prog"),B?[B,we].filter(Boolean).join(" · "):"N\
ombre, quién habla y tu clave"),Ha.estado()}let Lt=()=>{let e=(st?"("+st+") ":"")+(b==="aire"||b==="volviendo"?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==e&&(document.title=e)};function Za(){
let e=yo(),s=e!=null&&e<=10;if(s){if(S||(S=Date.now(),At([60,80,60])),e<=3.6&&Eo(e),ae&&Date.now()>=ae){xt();return}}else S&&(S=0,kt());g.querySelectorAll("[data-abre]").forEach(aa=>{aa.hidden=!s,s&&da(aa.firstChild,"Tu \
micrófono se abre en "+Math.max(1,Math.ceil(e)))});let d=b==="aire"||b==="volviendo",M=Ue.queda(),ee=f&&(M>0||!!Ue.cancion());g.querySelectorAll("[data-llave]").forEach(aa=>{aa.hidden=!d;let Da=String(f);aa.dataset.cerrado!==
Da&&(aa.dataset.cerrado=Da,aa.firstChild.innerHTML=f?Ve.micno:Ve.mic),da(aa.querySelector("b"),f?"Micrófono cerrado":"Te oyen"),da(aa.querySelector("small"),f?"Toca para hablar":"Toca para silenciar tu voz")});let B=u("\
alfin"),we=u("voz-on"),Xe=Fe.activa();if(we.hidden=Xe==="natural"||Xe==="locutor",B.hidden=!d||!f||s||!(ee||R),B.setAttribute("aria-pressed",String(R)),da(B,(R?"Hablas al terminar":"Hablar al terminar")+(we.hidden?" la c\
anción":"")+(R&&M?" · "+Math.floor(M/60)+":"+String(Math.floor(M%60)).padStart(2,"0"):"")),!we.hidden){let aa=Fe.nombre(),Da=/^voz/i.test(aa)?aa:"Voz: "+aa;we.dataset.t!==Da&&(we.dataset.t=Da,we.innerHTML=Da+Ve.quitar,
we.setAttribute("aria-label",Da+". Quitar el efecto"))}let sa=u("son-on"),xa=Fe.son.fondo();if(sa.hidden=!xa&&!Fe.son.largo(),!sa.hidden){let aa=xa?"Fondo: "+xa.n:"Parar sonidos";sa.dataset.t!==aa&&(sa.dataset.t=aa,sa.innerHTML=
aa+Ve.quitar,sa.setAttribute("aria-label",xa?aa+". Quitar":aa))}u("chips").hidden=B.hidden&&we.hidden&&sa.hidden,g.dataset.extra=String(Math.min(2,(s?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{Za(),Ha.
estado();let e=new Date;if(da(u("hora"),(e.getHours()%12||12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m.":" p. m.")),de(),b==="lista"&&(tt(),go()),x){let M=so((Date.now()-x)/1e3);da(u("reloj"),M),
da(u("vivito"),M)}let s=u("senal"),d=Q&&Q.ws?Q.ws.bufferedAmount:0;if(s.hidden=b!=="aire",b==="aire"){let M=d>E.kbps*125*4;da(s,M?"Internet lento: puede cortarse":"Conexión buena"),s.dataset.tono=M?"mal":"bien"}},500);function go(){
let e=!!u("clave").value;try{e=e||u("clave").matches(":-webkit-autofill")}catch{}let s={mic:!!ce&&h||D,titulo:!!u("titulo").value.trim(),clave:je||e&&!!u("usuario").value.trim()};g.querySelectorAll("[data-ir]").forEach(d=>{
let M=String(s[d.dataset.ir]);d.dataset.si!==M&&(d.dataset.si=M,d.setAttribute("aria-label",d.textContent+(s[d.dataset.ir]?": listo":": falta")))})}function Ba(e){R=!1,ae=S=0,kt(),f=e,H&&Qe(Ye,e?0:1,.012),O=0,Ue.alDia(),
na()}let ut=()=>!document.hidden||ca.oye(),yo=()=>{if(!R||!f||!ut())return null;if(ae)return Math.max(0,(ae-Date.now())/1e3);let e=Ue.queda();return e>0?e:null};function xt(){Ba(!1),z("Tu micrófono está abierto: ya te oy\
en.",!0),At([220])}function wo(){if(R){if(!ut()){R=!1,A&&(A.cerro=!0),Za();return}S&&Date.now()-S>3500?xt():(ae=Date.now()+5e3,S=S||Date.now(),Za())}}function kt(){if(L){try{L.disconnect()}catch{}L=null}}function Eo(e){L||
!P||!ca.oye()||(L=H.createGain(),L.gain.value=.14,L.connect(P),[3,2,1].forEach(s=>{let d=H.currentTime+e-s;if(d<H.currentTime)return;let M=H.createOscillator(),ee=H.createGain();M.frequency.value=s>1?880:1320,ee.gain.setValueAtTime(
0,d),ee.gain.linearRampToValueAtTime(1,d+.01),ee.gain.exponentialRampToValueAtTime(.001,d+.16),M.connect(ee),ee.connect(L),M.start(d),M.stop(d+.18)}))}g.querySelectorAll("[data-abre-ya]").forEach(e=>{e.onclick=()=>Ba(!1)}),
g.querySelectorAll("[data-abre-no]").forEach(e=>{e.onclick=()=>{Ba(!0),z("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let dt=()=>{ce?Ba(!f):u("mic").click()};if(g.querySelectorAll("[data-llave]").forEach(
e=>{e.onclick=dt}),u("alfin").onclick=()=>{R=!R,Ue.alDia(),Za()},u("voz-on").onclick=()=>Fe.quitar(),u("son-on").onclick=()=>{Fe.son.largo()&&!Fe.son.fondo()?Fe.son.pararTodo():Fe.son.pararFondo()},u("e-probar").onclick=
()=>wa(),u("mic").onclick=async()=>{if(!ce){await xe()&&(D=!1,na(),fa("Habla para probar: el fuego se mueve con tu voz.","bien"),ca.abierto());return}if(b==="lista"){Ie(),ca.cerrado(),D=!0,fa("Micrófono cerrado: si sales\
 así, no te oyen."),na();return}dt()},u("aire").onclick=K,u("grabarme").onclick=wa,u("entrada").addEventListener("submit",e=>{e.preventDefault(),c()}),u("ver").onclick=e=>{let s=u("clave"),d=s.type==="password";s.type=d?
"text":"password",e.currentTarget.setAttribute("aria-pressed",String(d)),e.currentTarget.setAttribute("aria-label",d?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>u(e).addEventListener("input",()=>{
je=!1,u("entrada-bien").hidden=!0,Qa(e==="usuario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Aa("")})),u("titulo").addEventListener("input",()=>{E.titulo=u("titulo").
value,j(),Aa(""),va()}),u("habla").addEventListener("input",()=>{E.habla=u("habla").value,j()}),u("cambiar").onclick=()=>{X(),Ce();let e=u("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que\
 ven los oyentes"},1800)},u("cual").onchange=e=>{W=e.target.value,k=0,Ze=fe.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),ce&&xe()},g.querySelectorAll("[d\
ata-modo]").forEach(e=>{e.onclick=()=>{E.modo=e.dataset.modo,j(),$e(),na(),ce&&xe()}}),u("vol").oninput=e=>{E.vol=Number(e.target.value),j(),H&&Qe(ye,E.vol/100)},u("kbps").onchange=e=>{E.kbps=Number(e.target.value),j()},
u("copia").onchange=e=>{E.copia=e.target.checked,j()},u("anuncia").onchange=e=>{E.anuncia=e.target.checked,j()},g.querySelectorAll("[data-ver]").forEach(e=>{e.onclick=()=>Oa(e.dataset.ver)}),g.querySelectorAll(".cb-lados\
 button").forEach(e=>{e.onclick=()=>Oa(e.dataset.lado)}),["centro","derecha"].forEach(e=>g.querySelectorAll(".cb-pest [data-"+e+"]").forEach(s=>{s.onclick=()=>Xa(e,s.dataset[e])})),g.querySelector(".cb-alto a").addEventListener(
"click",e=>{window.innerWidth<900&&g.dataset.vista==="programa"&&(e.preventDefault(),Oa("mic"))}),window.ResizeObserver){let e=new ResizeObserver(ot);e.observe(g.querySelector(".cb-barra")),e.observe(g.querySelector(".cb\
-alto"))}window.addEventListener("resize",ct),window.visualViewport&&["resize","scroll"].forEach(e=>window.visualViewport.addEventListener(e,ot)),g.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=()=>{e.dataset.ir===
"mic"?(Oa("mic"),ce||u("mic").click()):Aa("",e.dataset.ir)}}),g.addEventListener("click",e=>{let s=e.target.closest("[data-hoja]");if(s){let[d,M]=Ho(t)[s.dataset.hoja];Ga(d,M)}else e.target.id==="cb-hoja"&&b!=="conectand\
o"&&ja()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!u("hoja").hidden&&b!=="conectando"){ja();return}let s=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!==
"range",d=!e.ctrlKey&&!e.metaKey&&!e.altKey&&!s&&u("hoja").hidden;if((e.key==="m"||e.key==="M")&&d&&!e.repeat&&ce&&b!=="lista"){dt();return}if((e.key==="e"||e.key==="E")&&d&&ce){Fe.tecla(!0);return}if(e.shiftKey&&d&&!e.repeat&&
!Ue.abierta()&&/^Digit[1-9]$/.test(e.code)){e.preventDefault(),Fe.son.favorito(Number(e.code.slice(5))-1);return}!e.ctrlKey&&!e.metaKey&&!e.altKey&&u("hoja").hidden&&(Ue.abierta()||!s)&&Ue.tecla(e)||Ue.abierta()||(e.key===
"o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&u("hoja").hidden&&ca.alternar()}),document.addEventListener("keyup",e=>{(e.key==="e"||e.key==="E")&&
Fe.tecla(!1)}),window.addEventListener("blur",()=>Fe.tecla(!1)),a(),u("titulo").value=E.titulo||"",u("habla").value=E.habla||"",u("vol").value=E.vol,u("kbps").value=String(E.kbps),u("copia").checked=E.copia!==!1,u("anunc\
ia").checked=E.anuncia!==!1,E.usuario&&(u("usuario").value=E.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==t.officialHost&&
/sslip\.io$/.test(location.hostname)&&fa("Estás en la dirección antigua. Mejor abre la cabina en "+t.officialHost+".","ojo"),Xa("centro","musica"),Xa("derecha","sonidos"),na(),Ra(),setTimeout(()=>Ha.abrir("mensajes"),1200),
window.__afCabina={fase:()=>b,mudo:()=>f,confirmada:()=>U,nivel:()=>le,sale:()=>ya,mesa:()=>Ue._(),efectos:()=>Fe._(),parar:()=>Fe.son.pararTodo(.1),audifonos:()=>ca._(),ausencia:()=>Na._(),marcos:()=>Ha._(),opciones:()=>Object.
assign({},E)}}var Et="af:escribenos",Tt="af:escribenos:mas";var co=[["saludo","Saludo","¿Desde dónde nos escuchas?"],["oracion","Oración","¿Por qué quieres que oremos?"],["testimonio","Testimonio","¿Qué ha hecho Dios en tu vida?"],["versiculo","Versículo","Un versículo pa\
ra compartir"],["pregunta","Pregunta","¿Qué quieres preguntar?"]],Uo="Escribe tu respuesta",Fo={saludo:"Saludo",oracion:"Oración",testimonio:"Testimonio",versiculo:"Versículo",pregunta:"Pregunta",opinion:"Tu respuest\
a"},uo='Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para espa\
ñol, marca 2.',$o='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11\
h.01M15.500 11h.01"/></svg>',Qo='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>',Go='<svg class="t" viewBox="0 0 24 24"\
 fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidd\
en="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',Wo=`<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${Go}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label=\
"Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="p\
ide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${co.map(([t,n])=>`<button type="button" data-tipo="${t}" aria-pressed="false">${n}</button>`).join("")}</div>
    <p class="af-c-urge" hidden>${uo}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${Qo}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" pla\
ceholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</opti\
on></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;function fo(t){let n=document.documentElement,p={},J=h=>{try{return localStorage.getItem(h)||p[h]||""}catch{return p[h]||""}},v=(h,I)=>{p[h]=I;try{I?localStorage.setItem(h,I):localStorage.removeItem(h)}catch{}},
ne=J(Et),te={};try{te=JSON.parse(J(Tt)||"{}")||{}}catch{}let $=h=>{Object.assign(te,h),v(Tt,JSON.stringify(te))},g=null,u=!1,E="saludo",j={},b=new Map,ie=0,D=new Set,R=0,ae=!1,S=!1,L=600,P=!0,A={},f=!1,x=null,V=h=>g.querySelector(
h),Ne=()=>window.innerWidth<760;function qe(h,I,W){let me=new AbortController,oe=setTimeout(()=>me.abort(),15e3),Oe={};return ne&&(Oe["X-Conversacion"]=ne),I&&(Oe["Content-Type"]="application/json"),fetch(t.api+(W||""),{
method:h,mode:"cors",credentials:"omit",cache:"no-store",headers:Oe,body:I?JSON.stringify(I):void 0,signal:me.signal}).then(Ze=>(Ze.status===204?Promise.resolve({}):Ze.json().catch(()=>({}))).then(Je=>{if(!Ze.ok){let k=new Error(
Je.message||"No se pudo. Prueba otra vez en un momento.");throw k.suyo=!0,k}return Je})).finally(()=>clearTimeout(oe))}let Me=()=>{let h=0;return b.forEach(I=>{h=Math.max(h,I.id)}),h},U=()=>{let h=0;return b.forEach(I=>{
!I.mio&&I.id>(te.visto||0)&&h++}),h};function Q(h,I){I&&(b=new Map);let W=U();if((h.mensajes||[]).forEach(me=>b.set(me.id,me)),ie=h.vistoHasta||0,D=new Set(h.atendidos||[]),h.maximo&&(L=h.maximo),P=h.abierto!==!1,g){V(".\
af-c-saludo").textContent=h.saludo||"";let me=V(".af-c-preg"),oe=me.hidden?"":me.querySelector("span").textContent;me.hidden=!h.pregunta||!P,me.querySelector("span").textContent=h.pregunta||"",!h.pregunta&&E==="opinion"&&
ye("saludo"),h.pregunta&&h.pregunta!==oe&&u&&H(),!te.nombre&&h.nombre&&$({nombre:h.nombre,lugar:h.lugar||""}),w()}U()>W&&!u&&t.aviso("Te contestaron en la radio"),Y()}function Ge(h){if(clearTimeout(R),ae||document.hidden)
return je();ae=!0;let I=Me();qe("GET",null,!h&&I?"?desde="+I:"").then(W=>{Q(W,h),u&&We("")},W=>{u&&h&&!b.size&&We(navigator.onLine===!1?"Este equipo está sin internet.":W.suyo?W.message:"No se pudo abrir la conversación\
. Seguimos intentando.")}).then(()=>{ae=!1,je()})}function je(){if(clearTimeout(R),document.hidden)return;let h=u?6e3:ne&&Date.now()-(te.escribio||0)<108e5?3e4:0;h&&(R=setTimeout(Ge,h))}let Pe=h=>{let I=new Date(h),W=I.toLocaleTimeString(
"es-US",{hour:"numeric",minute:"2-digit"});return I.toDateString()===new Date().toDateString()?W:I.toLocaleDateString("es-US",{day:"numeric",month:"short"})+", "+W},We=h=>{let I=V(".af-c-mal");I.hidden=!h,I.textContent=h||
""},re=()=>{let h=V(".af-c-lista");return h.scrollHeight-h.scrollTop-h.clientHeight<60},H=()=>{let h=V(".af-c-lista");h.scrollTop=h.scrollHeight};function w(){let h=re(),I=V(".af-c-mens"),W=[...b.values()].sort((oe,Oe)=>oe.
id-Oe.id),me=JSON.stringify([W.map(oe=>oe.id),ie,[...D],A]);if(V(".af-c-fuera").hidden=!W.length,V(".af-c-pie").hidden=!P,I.dataset.huella!==me){I.dataset.huella=me,I.textContent="";for(let oe of W){let Oe=document.createElement(
"div"),Ze=document.createElement("p"),Je=document.createElement("small");if(Oe.className="af-c-m "+(oe.mio?"mio":"suyo"),Ze.textContent=oe.texto,Je.textContent=oe.mio?[Fo[oe.tipo]||"",Pe(oe.cuando),D.has(oe.id)?"Atendido":
oe.id<=ie?"Visto":"Enviado"].filter(Boolean).join(" · "):"La radio · "+Pe(oe.cuando),Oe.append(Ze,Je),I.append(Oe),A[oe.id]){let k=document.createElement("p");k.className="af-c-urge",/988/.test(A[oe.id])?k.innerHTML=uo:
k.textContent=A[oe.id],I.append(k)}}h&&H()}}function Y(){let h=document.getElementById("af-escribe"),I=u?0:U();if(!h)return;h.classList.toggle("af-nuevo",!!I);let W=h.querySelector("small"),me=I?"Te contestaron. Toca par\
a leer":"Saluda o pide oración";W.textContent!==me&&(W.textContent=me)}function Se(){let h=document.getElementById("af-envivo"),I=n.classList.contains("af-envivo")&&h&&!h.hidden?[h.querySelector("b"),h.querySelector("sp\
an")].map(oe=>oe?oe.textContent.trim():"").filter(Boolean).join(" · "):"",W=I?"En vivo: "+I:t.sonando()?"La radio sigue sonando":"Te leemos en la radio",me=document.getElementById("af-c-sub");me.textContent!==W&&(me.textContent=
W),g.classList.toggle("af-c-suena",t.sonando())}function ye(h){E=h,g.querySelectorAll("[data-tipo]").forEach(W=>W.setAttribute("aria-pressed",String(W.dataset.tipo===h)));let I=co.find(W=>W[0]===h);V("textarea").placeholder=
I?I[2]:Uo,V(".af-c-pie > .af-c-urge").hidden=h!=="oracion",V("select").value=j[h]||(h==="oracion"?"no":"nombre"),V(".af-c-preg").classList.toggle("on",h==="opinion"),re()&&requestAnimationFrame(H)}function Re(){let h=te.
sabe&&!f;V(".af-c-quien").hidden=!!h,V(".af-c-soy").hidden=!h,V(".af-c-soy span").textContent=[te.nombre,te.lugar].filter(Boolean).join(" · ")||"Escribes sin nombre",V(".af-c-soy button").textContent=te.nombre?"Cambiar":
"Poner mi nombre",V("[name=nombre]").value=te.nombre||"",V("[name=lugar]").value=te.lugar||""}function Ee(){let h=V("textarea");h.style.height="auto",h.style.height=Math.min(h.scrollHeight,132)+"px";let I=h.value.length,
W=V(".af-c-van");W.hidden=I<L-100,W.textContent=I>L?"Te pasaste por "+(I-L)+" letras.":"Te quedan "+(L-I)+" letras.",W.classList.toggle("mucho",I>L)}function ia(){let h=window.visualViewport;if(!h||!u)return;let I=Ne()&&
window.innerHeight-h.height>130&&h.scale<1.1;g.classList.toggle("af-c-teclado",I),g.style.setProperty("--abajo",I?Math.max(0,window.innerHeight-h.height-h.offsetTop)+"px":"0px"),g.style.setProperty("--alto",I?Math.round(
h.height-6)+"px":""),I&&H()}function Ye(){let h=V("textarea"),I=h.value.trim();if(S)return;if(!I){We("Escribe algo primero."),h.focus();return}if(I.length>L)return;if(!ne){let oe=crypto.getRandomValues(new Uint8Array(32));
ne=btoa(String.fromCharCode(...oe)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),v(Et,ne)}let W=V("[name=nombre]").value.trim(),me=V("[name=lugar]").value.trim();S=!0,g.classList.add("af-c-manda"),We(""),qe("P\
OST",{texto:I,tipo:E,nombre:W,lugar:me,lectura:V("select").value,web:V(".af-c-web").value}).then(oe=>{oe.mensaje&&(b.set(oe.mensaje.id,Object.assign({mio:!0,tipo:E,texto:I,cuando:new Date().toISOString()},oe.mensaje)),oe.
ayuda&&(A[oe.mensaje.id]=oe.ayuda)),h.value="",$({escribio:Date.now(),nombre:W,lugar:me,sabe:!0}),f=!1,Re(),Ee(),E==="opinion"&&ye("saludo"),w(),H()},oe=>We(oe.suyo?oe.message:navigator.onLine===!1?"Este equipo está sin \
internet. Lo que escribiste sigue aquí.":"No salió. Lo que escribiste sigue aquí: prueba otra vez.")).then(()=>{S=!1,g.classList.remove("af-c-manda"),je()})}function De(h){let I=V(".af-c-fuera");if(h==="pide"){I.innerHTML=
'¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>',H();return}let W=()=>{I.innerHTML='<button type="button" data-borra="pide">B\
orrar mi conversación</button>'};if(h==="no")return W();qe("DELETE").then(()=>{ne="",v(Et,""),te={},v(Tt,""),b=new Map,A={},W(),Re(),w(),Y(),t.aviso("Tu conversación se borró")},me=>{W(),We(me.suyo?me.message:"No se p\
udo borrar. Prueba otra vez.")})}function Le(){let h=document.createElement("div");h.innerHTML=Wo,g=h.firstElementChild,document.body.append(g);let I=document.createElement("div");I.id="af-c-sombra",I.onclick=ce,g.before(
I),g.addEventListener("click",W=>{let me=W.target.closest("button");me&&(me.classList.contains("af-c-x")?ce():me.classList.contains("af-c-radio")?(t.tocar(),setTimeout(Se,300)):me.dataset.tipo?(ye(me.dataset.tipo),Ne()||
V("textarea").focus()):me.dataset.borra?De(me.dataset.borra):me.parentNode.classList.contains("af-c-preg")?(ye("opinion"),V("textarea").focus()):me.parentNode.classList.contains("af-c-soy")&&(f=!0,Re(),V("[name=nombre]").
focus()))}),V("form").addEventListener("submit",W=>{W.preventDefault(),Ye()}),V("textarea").addEventListener("input",()=>{Ee(),We("")}),V("textarea").addEventListener("keydown",W=>{W.key==="Enter"&&!W.shiftKey&&!W.isComposing&&
!Ne()&&(W.preventDefault(),Ye())}),V("select").addEventListener("change",()=>{j[E]=V("select").value}),g.addEventListener("keydown",W=>{W.key==="Escape"&&(W.stopPropagation(),ce())}),window.visualViewport&&["resize","scr\
oll"].forEach(W=>window.visualViewport.addEventListener(W,ia)),ye("saludo"),Re()}function ke(){if(u)return;g||Le(),x=document.activeElement,u=!0;let h=document.getElementById("af-toast");h&&h.classList.remove("show"),g.hidden=
!1,n.classList.add("af-chat-abierto"),Se(),w(),H(),Y(),ia(),Ne()?g.querySelector(".af-c-x").focus({preventScroll:!0}):V("textarea").focus(),ea(),Ge(!0)}function ce(){u&&(ea(),u=!1,g.hidden=!0,n.classList.remove("af-chat-\
abierto"),Y(),je(),x&&x.focus&&x.focus({preventScroll:!0}))}function ea(){let h=Me();h>(te.visto||0)&&$({visto:h})}function la(){if(document.getElementById("af-escribe"))return;let h=document.querySelector(".public-page \
.radio-control-play-button");if(!h)return;let I=document.createElement("button");I.id="af-escribe",I.type="button",I.innerHTML=$o+'<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"><\
/i>',I.onclick=ke,h.after(I),Y()}return document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(R);return}(u||ne&&Date.now()-(te.escribio||0)<108e5)&&Ge()}),setInterval(()=>{u&&(Se(),ea())},1e3),
ne&&Ge(!0),{poner:la,abrir:ke,cerrar:ce,abierta:()=>u,ocupado:()=>u||!!(g&&V("textarea").value.trim())}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="34";var t={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(t.gamesUrl="http://localhost:5073/juegos?incrustado=radio",t.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",t.officialHost="localhost",t.webOrigin=(function(){var a="";try{var r=location.ancestorOrigins;r&&r.length&&(a=r[0])}catch{}if(!a)try{a=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(a)?a:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(a){a.preventDefault(),window.__afInstallPrompt=
a;var r=document.getElementById("af-cta-install");r&&r.classList.add("ready")});var n=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,p=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),J=/[?&]afforce=1/.test(location.search),v=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);v&&document.documentElement.classList.add("af-account");var ne="Vo\
lvemos en un momento";v||(function(){var a=window.vueComponent;function r(y){return typeof y!="function"?y:function(z,q){try{q.locale="es_ES",q.localeShort="es",q.localeWithDashes="es-US";var se=q.componentProps&&q.componentProps.
player;se&&!se.offlineText&&(se.offlineText=ne)}catch{}return y.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return a},set:function(y){a=r(y)}}),a&&(window.vueComponent=
a)}catch{}})();var te=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),$=te&&/[?&]original=1/.test(location.search),g=te&&!$,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),E=!v&&/^(embed|history|embed-requests)$/.test(u),j=!v&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(E?document.documentElement.classList.add("af-widget"):j?document.documentElement.classList.add("af-segunda"):!v&&!te&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+t.shortcode+"#programacion");return}if(g){document.documentElement.classList.add("af-cabina");var b=function(){var a=document.
getElementById("webdj");return a&&(a.id="webdj-original",a.hidden=!0),!!a};if(!b()){var ie=new MutationObserver(function(){b()&&ie.disconnect()});ie.observe(document.documentElement,{childList:!0,subtree:!0})}}var D=(function(){
try{return window.self!==window.top}catch{return!0}})();D&&document.documentElement.classList.add("af-embedded");var R=!D&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);R&&document.documentElement.classList.add("af-standalone");var ae=!1;if(D){window.addEventListener("message",function(a){if(!(a.source!==window.parent||a.origin!==t.webOrigin)){var r=a.data;r&&r.af==="web"&&r.tipo===
"hola"&&(ae=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},t.webOrigin)}catch{}}function S(a){if(!ae)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:a},t.webOrigin),!0}catch{return!1}}
function L(a){try{window.open(a,"_blank","noopener")}catch{}}(function(){var a=document.querySelector('meta[name="theme-color"]');a||(a=document.createElement("meta"),a.name="theme-color",document.head.appendChild(a)),a.
content=t.themeColor,v||(document.title=te?"Cabina · Avivando el Fuego Radio":t.title),document.documentElement.lang="es"})();var P=(function(){var a,r,y,z,q=0,se=!1,le=0,pe=0,N,G,O,ve,Z,be=[],ze=0,ge=.75,ta=.75,Ke=12,_e=new Float32Array(
Ke*3),pa=1e3/30,ya=!1,ka="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",ha=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ke+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ke+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function qa(o,l){var c=r.createShader(o);return r.shaderSource(c,l),r.compileShader(c),r.getShaderParameter(c,r.COMPILE_STATUS)?c:(console.warn("[af13]",r.getShaderInfoLog(c)),null)}function Ma(){var o=qa(r.VERTEX_SHADER,
ka),l=qa(r.FRAGMENT_SHADER,ha);if(!o||!l||(y=r.createProgram(),r.attachShader(y,o),r.attachShader(y,l),r.linkProgram(y),!r.getProgramParameter(y,r.LINK_STATUS)))return!1;r.useProgram(y);var c=r.createBuffer();r.bindBuffer(
r.ARRAY_BUFFER,c),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),r.STATIC_DRAW);var T=r.getAttribLocation(y,"p");return r.enableVertexAttribArray(T),r.vertexAttribPointer(T,2,r.FLOAT,!1,0,0),N=r.getUniformLocation(
y,"uTime"),G=r.getUniformLocation(y,"uTrail"),O=r.getUniformLocation(y,"uAspect"),ve=r.getUniformLocation(y,"uBoost"),z=r.createTexture(),r.bindTexture(r.TEXTURE_2D,z),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,
Dt()),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,
r.TEXTURE_MAG_FILTER,r.LINEAR),r.uniform1i(r.getUniformLocation(y,"uMask"),0),r.enable(r.BLEND),r.blendFunc(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA),!0}function ga(o){if(Z=o,a=document.createElement("canvas"),a.id="af-firetext\
-canvas",r=a.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!r||!Ma())return r=null,!1;o.appendChild(a),ra(),window.addEventListener("resize",ra,{passive:!0}),a.addEventListener("webglcontextlost",function(c){
c.preventDefault(),ya=!0,ua(),Z.classList.remove("af-arde")}),a.addEventListener("webglcontextrestored",function(){ya=!1,Ma()&&(ra(),n?Ca():document.hidden||wa())});function l(c,T){var K=Z.getBoundingClientRect(),F=(c-K.
left)/K.width,ue=1-(T-K.top)/K.height;F<-.1||F>1.1||ue<-.1||ue>1.1||(be.unshift({x:F,y:ue,s:1}),be.length>Ke&&(be.length=Ke),ze=performance.now())}return window.addEventListener("pointermove",function(c){l(c.clientX,c.clientY)},
{passive:!0}),window.addEventListener("touchmove",function(c){var T=c.touches[0];T&&l(T.clientX,T.clientY)},{passive:!0}),!0}function ra(){if(a){var o=Math.min(window.devicePixelRatio||1,p?3:2),l=a.clientWidth||700,c=a.clientHeight||
350;a.width=Math.round(l*o),a.height=Math.round(c*o),r.viewport(0,0,a.width,a.height),O&&(r.useProgram(y),r.uniform1f(O,l/c))}}function Ta(o){if(se&&(J?q=setTimeout(function(){Ta(performance.now())},50):q=requestAnimationFrame(
Ta),!(!J&&o-pe<pa))){pe=o,le||(le=o);var l=(o-le)/1e3;ge+=(ta-ge)*.06,o-ze>2200&&(be.unshift({x:.5+.38*Math.sin(l*.5),y:.62+.18*Math.sin(l*.33+1.7),s:.6}),be.length>Ke&&(be.length=Ke));for(var c=0;c<Ke;c++){var T=be[c];T?
(T.s*=.945,_e[c*3]=T.x,_e[c*3+1]=T.y,_e[c*3+2]=T.s):_e[c*3+2]=0}r.uniform1f(N,l),r.uniform1f(ve,ge),r.uniform3fv(G,_e),r.drawArrays(r.TRIANGLE_STRIP,0,4),Z.classList.add("af-arde")}}function wa(){se||!r||ya||(se=!0,pe=0,
J?q=setTimeout(function(){Ta(performance.now())},30):q=requestAnimationFrame(Ta))}function ua(){J||(se=!1,q&&(cancelAnimationFrame(q),clearTimeout(q)),q=0)}function Ca(){!r||ya||(r.uniform1f(N,6),r.uniform1f(ve,.9),_e[0]=
.5,_e[1]=.6,_e[2]=.9,r.uniform3fv(G,_e),r.drawArrays(r.TRIANGLE_STRIP,0,4),Z.classList.add("af-arde"))}return{mount:function(o){o.setAttribute("role","img"),o.setAttribute("aria-label","Avivando el Fuego"),o.innerHTML=ft(
"grande");var l=!1;try{l=ga(o)}catch{}l&&(n?Ca():wa())},play:function(){n||wa()},pause:ua,setIntensity:function(o){ta=.55+Math.max(0,Math.min(1,o))*.75}}})(),A=(function(){var a=28,r=[],y,z=0,q=!1,se=0;function le(N){y=document.
createElement("div"),y.id="af-viz";for(var G=0;G<a;G++){var O=document.createElement("span");O.className="af-viz-bar",y.appendChild(O),r.push(O)}N.appendChild(y)}function pe(){if(q){var N=0;se+=.06;for(var G=0;G<a;G++){var O=.45+
.4*Math.sin(se+G*.5)*Math.sin(se*.7+G);O=.15+Math.abs(O)*.85,r[G].style.transform="scaleY("+O.toFixed(3)+")",N+=O}P.setIntensity(N/a||0),J?z=setTimeout(pe,90):z=requestAnimationFrame(pe)}}return{mount:function(N){le(N)},
play:function(){q||(q=!0,pe())},pause:function(){J||(q=!1,z&&(cancelAnimationFrame(z),clearTimeout(z)),z=0)}}})();function f(a){var r=document.createElement("div");return r.innerHTML=a.trim(),r.firstChild}var x='<svg vie\
wBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"\
/></svg>',V='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circ\
le cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',Ne='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="tru\
e"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',qe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true\
"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',Me='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" \
stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',U='<header id="af-hero"><span id="af-live" role="status"><i></i><b>AL AIR\
E · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+t.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-games" type\
="button">'+qe+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+t.ministryUrl+'" target="_blank" rel="noopener">'+x+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+V+'<span>Compartir</sp\
an></button><button id="af-cta-install" type="button">'+Ne+"<span>Instalar app</span></button></div></header>",Q='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</\
button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+t.station+'</b></div><div\
><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',Ge='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button>\
<h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-\
tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir<\
/strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página en <stron\
g>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div class="af-p\
ane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div\
></div></div>',je='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte \
escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="af-opt" ty\
pe="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Pe='<div id=\
"af-toast" role="status" aria-live="polite"></div>',We='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="button" ari\
a-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+t.ministryUrl+'" target="_blank" rel="noopener">'+x+'<span>Ministerio\
</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',re=(function(){var a=[1e3,2e3,4e3,8e3,15e3,3e4],r=12e3,y=15e3,z=2e4,q="/lis\
ten/"+t.shortcode+"/",se="/hls/"+t.shortcode+"/",le={normal:[["mp3",q+"radio.mp3"],["hls",se+"aac_hifi.m3u8"],["aac",q+"ligero.aac"]],ligero:[["aac",q+"ligero.aac"],["hls",se+"aac_lofi.m3u8"],["mp3",q+"radio.mp3"]]},pe=/Mobi|Android|iPhone|iPad/i.
test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,N={},G=0;(function(){try{var X=JSON.parse(localStorage.getItem("af:senal")||"null");X&&X.ua===navigator.userAgent&&X.no.forEach(function(de){N[de]=2})}catch{}
/\bEdg\/159\./.test(navigator.userAgent)&&(N.mp3=2)})();var O=null,ve=!1,Z="idle",be=0,ze=0,ge=0,ta=0,Ke=0,_e=0,pa=0,ya=-1,ka=0,ha=Ma(),qa=[];function Ma(){try{var X=localStorage.getItem("af:calidad");if(X==="normal"||X===
"ligero")return X}catch{}var de=navigator.connection;return de&&(de.saveData||/(^|-)(2g|3g)$/.test(String(de.effectiveType||"")))?"ligero":"normal"}function ga(){for(var X=[],de=[/^https:/.test(location.protocol)&&location.
hostname!=="localhost"?location.origin:null].concat(t.servers),Ce=0;Ce<de.length;Ce++)de[Ce]&&X.indexOf(de[Ce])<0&&X.push(de[Ce]);return X}function ra(){for(var X=le[ha],de=0;de<X.length;de++)if(!N[X[de][0]])return X[de];
return N={},X[0]}function Ta(X){if(ve){N[ra()[0]]=X;for(var de=0,Ce=le[ha];de<Ce.length;de++)if(!N[Ce[de][0]]){c();return}oa()}}function wa(){var X=ga(),de=ra(),Ce=X[ze%X.length]+de[1];return de[0]==="hls"?Ce:Ce+"?af="+Date.
now()}function ua(X){Z!==X&&(Z=X,Ca())}function Ca(){for(var X=0;X<qa.length;X++)try{qa[X](Z)}catch{}}function o(){return a[Math.min(Math.max(be,1)-1,a.length-1)]}function l(){return O||(O=new Audio,O.preload="none",O.setAttribute(
"playsinline",""),O.addEventListener("playing",T),O.addEventListener("timeupdate",F),O.addEventListener("waiting",Te),O.addEventListener("stalled",Te),O.addEventListener("progress",function(){!G&&O.readyState===0&&(G=setTimeout(
function(){O.readyState===0&&Ta(2)},pe))}),O.addEventListener("error",function(){O.getAttribute("src")&&(ve&&ra()[0]==="hls"?Ta(1):oa())}),O.addEventListener("ended",function(){oa()}),O.addEventListener("pause",Ea),Ia(),
O)}function c(){if(clearTimeout(ge),clearTimeout(ta),clearTimeout(G),ge=G=0,!!ve){if(l(),navigator.onLine===!1){ua("offline");return}ua(be?"reconnecting":"connecting"),ka=Date.now()+1500;try{O.pause()}catch{}O.src=wa(),pa=
Date.now(),ya=-1;var X=null;try{X=O.play()}catch{}X&&X.catch&&X.catch(function(de){if(ve){var Ce=de&&de.name;if(Ce!=="AbortError"){if(Ce==="NotAllowedError"){ua("tap");return}oa()}}}),ta=setTimeout(oa,y),He()}}function T(){
clearTimeout(ta),pa=Date.now(),ua("playing"),K(),clearTimeout(Ke),be&&(Ke=setTimeout(function(){be=0,Ca()},z))}function K(){var X=[];for(var de in N)N[de]===2&&X.push(de);try{X.length&&localStorage.setItem("af:senal",JSON.
stringify({ua:navigator.userAgent,no:X}))}catch{}}function F(){var X=O.currentTime;X!==ya&&(ya=X,pa=Date.now(),ve&&(Z==="buffering"||Z==="reconnecting"||Z==="connecting")&&!O.paused&&ua("playing"))}var ue=0;function Te(){
ue||!ve||Z!=="playing"||O.readyState>2||(ue=setTimeout(function(){ue=0,ve&&Z==="playing"&&O.readyState<3&&ua("buffering")},450))}function He(){clearInterval(_e),_e=setInterval(function(){if(!ve){clearInterval(_e),_e=0;return}
(Z==="playing"||Z==="buffering")&&Date.now()-pa>r&&oa()},2e3)}function oa(){if(ve&&!(Z==="reconnecting"&&ge)){clearTimeout(ta),clearTimeout(Ke),clearTimeout(G);for(var X in N)N[X]===1&&delete N[X];if(be++,ze++,navigator.
onLine===!1){ua("offline");return}ua("reconnecting"),ge=setTimeout(c,o())}}function Ea(){!ve||Date.now()<ka||Z==="reconnecting"&&ge||(clearTimeout(ta),be++,ua("reconnecting"),ge=setTimeout(c,be<=1?1500:o()))}function ma(){
ve=!0,be=0,ze=0,l(),c(),w.manejar(),w.actualizar()}function La(){if(ve=!1,clearTimeout(ge),clearTimeout(ta),clearTimeout(Ke),clearTimeout(G),clearInterval(_e),ge=ta=Ke=_e=0,O){ka=Date.now()+1500;try{O.pause()}catch{}O.removeAttribute(
"src");try{O.load()}catch{}}ua(O?"paused":"idle")}function Sa(){ve&&Z!=="tap"?La():ma()}function Ja(X){if(!(X!=="normal"&&X!=="ligero")){try{localStorage.setItem("af:calidad",X)}catch{}X!==ha&&(ha=X,ze=0,ve&&(be=0,c()),Ca())}}
function Ia(){if(O){var X=document.querySelector('.radio-control-volume-slider input[type="range"]');if(X){var de=Number(X.value)/(Number(X.max)||100);isFinite(de)&&(O.volume=Math.max(0,Math.min(1,de)))}var Ce=document.querySelector(
".radio-control-volume button");if(Ce){var va=String(Ce.getAttribute("aria-label")||Ce.getAttribute("title")||"").toLowerCase();O.muted=!!va&&!/^(silenciar|mute)/.test(va)}}}function Fa(X){var de=X.closest&&X.closest(".d\
ropdown");if(de){var Ce=de.querySelector(".dropdown-toggle"),va=de.querySelector(".dropdown-menu");Ce&&(Ce.classList.remove("show"),Ce.setAttribute("aria-expanded","false")),va&&va.classList.remove("show")}}var Ka={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function za(){var X=document.documentElement,de=ve&&
Z!=="tap";X.classList.toggle("af-sonando",de),X.classList.toggle("af-ocupado",de&&Z!=="playing");var Ce=document.querySelector(".radio-control-play-button");if(Ce){var va=de?"Pausar la radio":"Escuchar la radio",Va=de?Z===
"playing"?"Detener":Z==="offline"?"Sin internet":Z==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";Ce.getAttribute("data-af")!==Va&&Ce.setAttribute("data-af",Va),Ce.getAttribute("aria-label")!==va&&(Ce.setAttribute(
"aria-label",va),Ce.setAttribute("title",va))}var Pa=document.getElementById("af-estado"),at=document.querySelector(".radio-controls");if(!Pa&&at&&(Pa=f('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),at.
insertAdjacentElement("afterend",Pa)),Pa){var $a=ve?Z==="reconnecting"?be>2?"Se cortó la señal · reconectando sola (intento "+be+")…":"Se cortó la señal · volviendo a conectar…":Ka[Z]||"":"";Pa.textContent!==$a&&
(Pa.textContent=$a),Pa.hidden=!$a}var _a=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(_a&&_a.firstChild&&_a.firstChild.nodeType===3){var Ra=ha==="ligero"?"Ahorra datos":"Calidad normal";_a.firstChild.
nodeValue!==Ra&&(_a.firstChild.nodeValue=Ra)}}function et(){document.addEventListener("click",function(de){var Ce=de.target;if(!(!Ce||!Ce.closest)){if(Ce.closest(".radio-control-play-button")){de.preventDefault(),de.stopImmediatePropagation(),
Sa();return}var va=Ce.closest(".radio-control-select-stream .dropdown-item");if(va){de.preventDefault(),de.stopImmediatePropagation(),Ja(/ahorra|ligero|64\s?kbps|\.aac/i.test(va.textContent||"")?"ligero":"normal"),Fa(va),
za();return}Ce.closest(".radio-control-volume button")&&setTimeout(Ia,0)}},!0),document.addEventListener("input",function(de){de.target&&de.target.closest&&de.target.closest(".radio-control-volume-slider")&&Ia()},!0),window.
addEventListener("online",function(){ve&&Z!=="playing"&&(be=Math.max(be,1),c())}),window.addEventListener("offline",function(){ve&&Z!=="playing"&&(clearTimeout(ge),ge=0,ua("offline"))});function X(){document.hidden||!ve||
(Z==="reconnecting"||Z==="offline"||O&&O.paused&&Z!=="tap"||(Z==="playing"||Z==="buffering")&&Date.now()-pa>r)&&(be=Math.max(be,1),c())}document.addEventListener("visibilitychange",X),window.addEventListener("pageshow",X),
window.addEventListener("focus",X),qa.push(function(){za(),w.actualizar()})}return{instalar:et,play:ma,pause:La,toggle:Sa,pintar:za,ponerCalidad:Ja,estado:function(){return Z},sonando:function(){return ve&&Z!=="tap"},calidad:function(){
return ha},_audio:function(){return O},_intento:function(){return be},_forma:function(){return ra()[0]}}})();function H(a){return String(a||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var w=(function(){var a="mediaSession"in navigator?navigator.mediaSession:null,r="",y=null,z=0;function q(){if(!a)return;function N(G,O){
try{a.setActionHandler(G,O)}catch{}}N("play",function(){re.play()}),N("pause",function(){re.pause()}),N("stop",function(){re.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(G){
N(G,null)})}function se(){var N=Ye();return y&&(!N.title||y.at>Date.now()-3e4)&&(N={title:y.title||N.title,artist:y.artist||N.artist,art:y.art||N.art}),N}function le(){if(a){var N=se(),G=H(N.title)||t.station,O=H(N.artist)||
(N.title?t.station:t.tagline),ve=N.art||t.logo,Z=G+"|"+O+"|"+ve,be=a.metadata,ze=!!be&&be.title===G&&be.artist===O&&!!be.artwork&&be.artwork.length===6;if((Z!==r||!ze)&&typeof window.MediaMetadata=="function")try{a.metadata=
new window.MediaMetadata({title:G,artist:O,album:t.station,artwork:[96,128,192,256,384,512].map(function(ge){return{src:ve,sizes:ge+"x"+ge}})}),r=Z}catch{}try{a.playbackState=re.sonando()?"playing":re.estado()==="idle"?"\
none":"paused"}catch{}clearTimeout(z),re.sonando()&&(z=setTimeout(pe,2e4))}}function pe(){!window.fetch||!re.sonando()||fetch("/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(function(N){return N.json()}).then(function(N){
var G=N&&N.now_playing&&N.now_playing.song;G&&(y={title:G.title||G.text||"",artist:G.artist||"",art:G.art||"",at:Date.now()})}).catch(function(){}).then(le)}return{manejar:q,actualizar:le,consultar:pe}})();!v&&!te&&re.instalar(),
window.__afRadio=re;function Y(){var a=navigator.userAgent;return/iPhone|iPad|iPod/i.test(a)?"ios":/Android/i.test(a)?"android":"desktop"}var Se='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2\
" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',ye=(function(){var a=0;function r(N){var G=String(N.
title||N.name||"").trim();return N.type==="streamer"?/@/.test(G)||!G?"Programa en vivo":G:/pr[eé]dica/i.test(G)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(G)?"Adoración y ministración":/alabanza|coros/i.test(G)?
"Alabanza y coros":G}function y(N){return new Date(N).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function z(N){var G=new Date(N),O=new Date,ve=new Date(Date.now()+
864e5);return G.toDateString()===O.toDateString()?"Hoy":G.toDateString()===ve.toDateString()?"Mañana":G.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(Z){return Z.toUpperCase()})}function q(N){var G=[];
return N.slice().sort(function(O,ve){return O.start_timestamp-ve.start_timestamp}).forEach(function(O){var ve=O.start_timestamp*1e3,Z=Math.ceil(O.end_timestamp/300)*3e5,be=r(O),ze=G[G.length-1];if(ze&&ze.n===be&&ve<=ze.f+
6e4){ze.f=Math.max(ze.f,Z);return}G.push({n:be,a:ve,f:Z,vivo:O.type==="streamer"})}),G}function se(N){var G=document.getElementById("af-prog-lista"),O=Date.now(),ve="";G&&(G.textContent="",q(N).filter(function(Z){return Z.
f>O}).forEach(function(Z){var be=Z.a<=O+6e4,ze=be?"Ahora":z(Z.a);if(ze!==ve){var ge=document.createElement("li");ge.className="af-dia",ge.textContent=ze,G.appendChild(ge),ve=ze}var ta=document.createElement("li"),Ke=document.
createElement("b"),_e=document.createElement("span");if(ta.className="af-bloque"+(be?" on":"")+(Z.vivo?" vivo":""),Ke.textContent=Z.n,_e.textContent=(be?"Hasta las ":y(Z.a)+" a ")+y(Z.f),ta.appendChild(Ke),ta.appendChild(
_e),be){var pa=document.createElement("i");pa.style.width=Math.min(100,Math.max(3,(O-Z.a)/(Z.f-Z.a)*100))+"%",ta.appendChild(pa)}G.appendChild(ta)}),G.children.length||le("Música cristiana las 24 horas."))}function le(N){
var G=document.getElementById("af-prog-lista");if(G){G.textContent="";var O=document.createElement("li");O.className="af-dia",O.textContent=N,G.appendChild(O)}}function pe(){ke("af-prog"),!(Date.now()-a<6e4)&&(a||le("Bus\
cando la programación…"),fetch("/api/station/"+t.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(N){return N.ok?N.json():Promise.reject()}).then(function(N){a=Date.now(),se(N)}).catch(function(){a=0,le(
"No se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:pe}})(),Re='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label\
="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>',Ee=null;function ia(){if(!(v||$||document.getElementById("af-hero"))){var a=document.
querySelector("main")||document.querySelector(".public-page")||document.body;if(E){Le(),setInterval(function(){re.pintar(),w.actualizar()},1500);return}if(g){lo({CFG:t,letras:ft("chico"),donde:a,limpiarTitulo:H,movil:p});
return}a.insertAdjacentElement("afterbegin",f(U)),document.body.appendChild(f(Re)),j&&document.getElementById("af-hero").appendChild(f('<a id="af-volver" href="/public/'+t.shortcode+'">Volver a la radio</a>')),document.body.
appendChild(f(Q)),document.body.appendChild(f(Ge)),document.body.appendChild(f(je)),document.body.appendChild(f(Pe)),D||document.body.appendChild(f(We)),P.mount(document.getElementById("af-firetext")),A.mount(document.getElementById(
"af-viz-mount")),n||A.play();var r=Y(),y=document.querySelector('.af-tab[data-tab="'+r+'"]'),z=document.querySelector('.af-pane[data-pane="'+r+'"]');if(y&&y.classList.add("active"),z&&z.classList.add("active"),Ee=fo({api:(window.
AF_WEB||t.webOrigin)+"/api/radio/escribenos",aviso:oe,sonando:function(){return re.sonando()},tocar:function(){re.toggle()}}),la(),Le(),_(),!D&&location.hash==="#juegos"&&location.hostname===t.officialHost){try{history.replaceState(
history.state,"",location.pathname+location.search)}catch{}h.open()}if(location.hash==="#escribenos"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Ee.abrir()}if(location.hash==="#pr\
ogramacion"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}ye.abrir()}if(!D&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}
R||ke("af-inst")}}}function Ye(){function a(z){var q=document.querySelector(z);return q?(q.innerText||"").trim():""}var r=document.querySelector("img.album_art"),y=a(".now-playing-title");return y===ne&&(y=""),{title:y,artist:a(
".now-playing-artist"),art:r?r.src:""}}function De(){var a=Ye();document.getElementById("af-np-art").src=a.art||"",document.getElementById("af-np-title").textContent=a.title||"—",document.getElementById("af-np-artist").
textContent=a.artist||""}function Le(){w.manejar(),w.actualizar(),re.pintar()}function ke(a){var r=document.getElementById(a);r&&(a==="af-np"&&(De(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(
De,1500)),r.classList.add("show"),document.body.style.overflow="hidden")}function ce(a){var r=document.getElementById(a);r&&(r.classList.remove("show"),document.body.style.overflow="",a==="af-np"&&window.__afNPT&&(clearInterval(
window.__afNPT),window.__afNPT=null))}function ea(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),ke("af-inst")}function la(){
document.addEventListener("click",function(a){var r=a.target.closest&&a.target.closest("a.album-art");if(r){a.preventDefault(),ke("af-np");return}if(a.target.closest&&a.target.closest("#af-cta-install")){if(a.preventDefault(),
D){L(t.radioUrl+"#instalar");return}ea();return}if(a.target.closest&&a.target.closest("#af-cta-share")){a.preventDefault(),Ze();return}if(a.target.closest&&a.target.closest("#af-cta-games")){if(a.preventDefault(),S(t.webGames))
return;if(D){L(t.radioUrl+"#juegos");return}h.open();return}if(a.target.closest&&a.target.closest("#af-cta-ministry")&&S(t.webMinistry)){a.preventDefault();return}if(a.target.closest&&a.target.closest("#af-games-x")){a.preventDefault(),
h.close(!0);return}if(a.target.closest&&a.target.closest("#af-games-play")){a.preventDefault();var y=document.querySelector(".radio-control-play-button");y&&y.click(),setTimeout(h.sync,250);return}if(a.target.closest&&a.
target.closest("#af-prog-chip")){a.preventDefault(),ye.abrir();return}if(a.target.closest&&a.target.closest("#af-timer-chip")){a.preventDefault();var z=document.getElementById("af-timer-cancel");z&&(z.hidden=!Ae.end),ke(
"af-timer");return}var q=a.target.closest&&a.target.closest(".af-opt");if(q){m(parseInt(q.getAttribute("data-min"),10));return}if(a.target.closest&&a.target.closest("#af-timer-cancel")){C(!1);return}var se=a.target.getAttribute&&
a.target.getAttribute("data-close");if(se){ce(se);return}if(a.target.classList&&a.target.classList.contains("af-overlay")){ce(a.target.id);return}var le=a.target.getAttribute&&a.target.getAttribute("data-tab");if(le){document.
querySelectorAll(".af-tab").forEach(function(N){N.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(N){N.classList.remove("active")}),a.target.classList.add("active");var pe=document.querySelector(
'.af-pane[data-pane="'+le+'"]');pe&&pe.classList.add("active")}}),document.addEventListener("keydown",function(a){a.key==="Escape"&&(ce("af-np"),ce("af-inst"),ce("af-timer"))})}var h=(function(){var a=null,r=!1,y=0;function z(){
if(a){var le=$e(),pe=document.getElementById("af-games-play");pe&&(pe.classList.toggle("on",le),pe.setAttribute("aria-label",le?"Pausar la radio":"Seguir la radio"));var N=Ye(),G=document.getElementById("af-games-np");G&&
(G.querySelector("span").textContent=le?"La radio sigue sonando":"La radio está en pausa",G.querySelector("b").textContent=N.title?N.title+(N.artist?" · "+N.artist:""):"")}}function q(){if(location.hostname!==t.officialHost){
location.href=t.radioUrl+"#juegos";return}if(a=a||document.getElementById("af-games"),!(!a||r)){var le=document.getElementById("af-games-frame");if(!le.firstChild){var pe=document.createElement("iframe");pe.src=t.gamesUrl,
pe.title="Juegos del ministerio",pe.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),pe.setAttribute("allowfullscreen",""),le.appendChild(pe)}a.hidden=!1,r=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}z(),clearInterval(y),y=setInterval(z,2e3)}}function se(le){if(!(!a||!r)&&(a.hidden=!0,r=!1,document.documentElement.classList.remove("af-games-o\
pen"),clearInterval(y),y=0,le))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){r&&se(!1)}),{open:q,close:se,sync:z}})(),I=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function W(){for(var a=document.querySelectorAll(".radio-control-select-stream"),r=0;r<a.length;r++)for(var y=document.createTreeWalker(
a[r],NodeFilter.SHOW_TEXT,null),z;z=y.nextNode();){var q=(z.nodeValue||"").trim();if(q){for(var se=0;se<I.length;se++)if(I[se][0].test(q)){q!==I[se][1]&&(z.nodeValue=I[se][1]);break}}}}var me=0;function oe(a){var r=document.
getElementById("af-toast");r&&(r.textContent=a,r.classList.add("show"),clearTimeout(me),me=setTimeout(function(){r.classList.remove("show")},3400))}function Oe(){var a=t.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(t.shareUrl).then(function(){oe("Enlace copiado: "+a)},function(){oe("Comparte: "+a)}):oe("Comparte: "+a)}function Ze(){var a={title:t.station,text:"Escucha "+t.
station+" en vivo, las 24 horas.",url:t.shareUrl};if(navigator.share){navigator.share(a).catch(function(r){(!r||r.name!=="AbortError")&&Oe()});return}Oe()}function Je(){Ee&&Ee.poner();var a=document.querySelector(".publi\
c-page .card .card-body.buttons");if(a){document.getElementById("af-next")||(a.insertAdjacentElement("afterbegin",f('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),k="",fe()),document.getElementById("a\
f-timer-chip")||(a.appendChild(f('<button id="af-timer-chip" type="button">'+Me+"<span>Temporizador</span></button>")),Be()),document.getElementById("af-prog-chip")||a.appendChild(f('<button id="af-prog-chip" type="butto\
n">'+Se+"<span>Programación</span></button>"));var r=a.querySelector('a:not([href$=".pls"]) span');r&&r.textContent!=="Historial"&&(r.textContent="Historial")}}var k="";function fe(){document.hidden||!window.fetch||fetch(
"/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(function(a){return a.json()}).then(function(a){he.poner(a);var r=a&&!(a.live&&a.live.is_live)&&a.playing_next&&a.playing_next.song,y=document.getElementById("af-nex\
t");if(y){var z=r?r.title?r.title+(r.artist?" · "+r.artist:""):r.text||"":"";z&&z!==k&&(y.querySelector("b").textContent=z,k=z),y.hidden=!z}}).catch(function(){})}var he=(function(){var a="";function r(y){var z=y&&y.live&&
y.live.is_live,q=z&&y.now_playing&&y.now_playing.song||{},se=z&&!/@/.test(y.live.streamer_name||"")?H(y.live.streamer_name):"",le=z?H(q.title):"",pe=z?H(q.artist):"";(/^en vivo\b/i.test(le)||le===t.station)&&(le="");var N=z?
"v|"+se+"|"+le+"|"+pe:"";if(N!==a){a=N,document.documentElement.classList.toggle("af-envivo",!!z);var G=document.querySelector("#af-live b"),O=document.getElementById("af-envivo"),ve=document.querySelector(".af-np-live b");
if(G&&(G.textContent=z?"EN VIVO AHORA":"AL AIRE · 24/7"),ve&&(ve.textContent=z?"EN VIVO AHORA":"AL AIRE"),O&&(O.textContent="",O.hidden=!z,z)){var Z=document.createElement("b");Z.textContent=le||"Estamos en vivo",O.appendChild(
Z);var be=pe||se;if(be){var ze=document.createElement("span");ze.textContent="con "+be,O.appendChild(ze)}}document.title=z?"● En vivo: "+(le||se||pe||t.station):t.title}}return{poner:r}})();(function(){if(v||te||!window.
fetch)return;var a=Date.now(),r=!1;function y(){return!re.sonando()&&!(Ee&&Ee.ocupado())&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function z(){r&&y()&&!document.
hidden&&(r=!1,location.reload())}function q(se){if(!document.hidden){if(r){z();return}Date.now()-a<se||(a=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(le){return le.ok?le.text():""}).
then(function(le){var pe=/__afVersion\s*=\s*["']([^"']+)["']/.exec(le);pe&&pe[1]!==window.__afVersion&&(r=!0,z())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){q(20*6e4)}),window.addEventListener(
"pageshow",function(se){q(se.persisted?6e4:20*6e4)}),window.__afMirarVersion=q})();var Ae={end:0,iv:0};function $e(){return re.sonando()}function Qe(){for(var a=document.querySelectorAll("audio"),r=0;r<a.length;r++){var y=a[r];
if(y.getAttribute("src")){var z=!y.paused;try{y.pause()}catch{}y.removeAttribute("src");try{y.load()}catch{}z&&!re.sonando()&&re.play()}}}function xe(){re.sonando()&&re.pause()}function Ie(a){return(a<10?"0":"")+a}function ba(a){
return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60:"")}function Be(){var a=document.getElementById("af-timer-chip");if(a){var r=a.querySelector("span"),y=Ae.end-Date.now();if(!Ae.end||y<=0){r.textContent="Temporiz\
ador",a.classList.remove("on"),a.setAttribute("aria-label","Temporizador para apagar la radio");return}var z=Math.floor(y/6e4),q=Math.floor(y%6e4/1e3);r.textContent="Se apaga en "+z+":"+Ie(q),a.classList.add("on"),a.setAttribute(
"aria-label","La radio se apaga en "+(z+1)+" minutos. Toca para cambiarlo")}}function i(){if(Ae.end&&Date.now()>=Ae.end){C(!0),xe(),oe("La radio se apagó. ¡Que descanses!");return}Be()}function m(a){a&&(Ae.end=Date.now()+
a*6e4,clearInterval(Ae.iv),Ae.iv=setInterval(i,1e3),Be(),ce("af-timer"),oe("La radio se apagará en "+ba(a)+"."))}function C(a){Ae.end=0,clearInterval(Ae.iv),Ae.iv=0,Be(),a||(ce("af-timer"),oe("Temporizador quitado."))}function _(){
W(),Je();var a=!1,r=new MutationObserver(function(){a||(a=!0,setTimeout(function(){a=!1,W(),Je(),Qe(),re.pintar(),w.actualizar()},60))});r.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,
characterData:!0}),setInterval(fe,3e4),window.addEventListener("pageshow",i),window.addEventListener("focus",i)}document.addEventListener("visibilitychange",function(){v||te||(document.hidden?(P.pause(),A.pause()):(P.play(),
n||A.play(),fe(),i()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ia):ia()})();})();