/* AVIVANDO EL FUEGO · Radio · v33 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var xt=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function qt(){let t=document.createElement("canvas");t.width=1408,t.height=704;let i=t.getContext("2d");i.fillStyle="#fff";for(let p of xt)i.save(),i.translate(
p.x,p.y),i.scale(p.e,p.e),i.fill(new Path2D(p.d)),i.restore();return t}function ft(t){return'<svg class="af-letras" viewBox="'+(t==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+t+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+xt.map(p=>'<path \
fill="url(#af-g-'+t+')" transform="translate('+p.x+" "+p.y+") scale("+p.e+')" d="'+p.d+'"/>').join("")+"</svg>"}var Ba=t=>(t=Math.max(0,Math.round(t||0)),Math.floor(t/60)+":"+String(t%60).padStart(2,"0")),jt=t=>{let i=Math.max(1,Math.round(t/60));return i<60?i+" min":Math.floor(i/60)+" h"+(i%60?" "+i%60+" min":"")},pt=t=>String(t||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),ho=t=>t.charAt(0).toUpperCase()+t.slice(1),go=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Dt=t=>ho(go.reduce((i,[p,$])=>i.replace(p,$),t)),zt=t=>t+(t===1?" canción":" canciones"),mt=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],yo=t=>{let i=mt.find(([p])=>p.test(t));return i?i[1]:t},bt='<div class="cb-abre" data-abre role="group" aria-label="Tu mi\
crófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dejar cerrado</button></div>',vt='<button type="button" class="cb-llave" data-llave \
hidden><i></i><span><b></b><small></small></span></button>',Pt=t=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${t.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${t.sigue}</button>
        </div>`,Rt=t=>`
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
    </section>`,_t=t=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${t.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${t.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,It=t=>`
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
  </div></div>`;function Nt(t){let{$:i,I:p,CFG:$,O:b,recordar:re,motor:ce,limpiarTitulo:U,movil:y}=t,u="/api/station/"+$.shortcode+"/",E=n=>n.f?n.u||(n.u=URL.createObjectURL(n.f)):u+"file/"+n.id+"/play",L=(n,l,d)=>{let k=document.
createElement(n);return l&&(k.className=l),d!=null&&(k.textContent=d),n==="button"&&(k.type="button"),k},h=(n,l)=>{n.textContent!==l&&(n.textContent=l)},ee=null,q,R,J,S,j,P,C,f=null,x=!1,fe=!1,He=1,De=0,ge=0,H=(b.fila||[]).
slice(),B=H.length?0:-1,We=(n,l)=>(n==null?l:n)/100,_e=(n,l,d)=>{let k=ee.currentTime,G=n.gain,V=G.value;G.cancelScheduledValues(k),G.setValueAtTime(V,k),G.linearRampToValueAtTime(l,k+d)};function ze(n){ee=n.ctx,q=n.G(We(
b.volMus,60)),R=n.G(1),J=n.G(We(b.volSep,80)),q.connect(R),[R,J].forEach(d=>{d.connect(n.maestro),d.connect(n.casa)});let l=(d,k)=>{let G=new Audio,V=n.G(k);G.preload="auto",ee.createMediaElementSource(G).connect(V),V.connect(
d);try{G.load()}catch{}return{a:G,g:V,m:null,src:"",t:0,espera:!1}};S=l(q,0),j=l(q,0),P=l(J,1),C=l(n.casa,1),[S,j].forEach(d=>{d.a.addEventListener("timeupdate",()=>{d===f&&!d.a.loop&&!d.a.paused&&!x&&fa()&&d.a.duration>
20&&d.a.duration-d.a.currentTime<1.4+.8&&F(B+1)}),d.a.addEventListener("ended",()=>{d===f&&Ee()}),d.a.addEventListener("error",()=>{d===f&&d.src&&d.m&&ra(d)}),["playing","pause","waiting"].forEach(k=>d.a.addEventListener(
k,()=>{d===f&&(d.espera=k==="waiting",we())}))}),P.a.addEventListener("ended",()=>{De=0,o()}),P.a.addEventListener("error",()=>{!De||!P.src||(De=0,o(),O())}),C.a.addEventListener("ended",()=>Qe())}let fa=()=>b.sola!==!1&&
!!H[B+1]&&!t.hablaLuego(),te=()=>!!(f&&f.m&&!f.a.paused&&!f.a.ended);function F(n){let l=H[n];if(!l)return;ce(),Qe(),t.empieza();let d=f===S?j:S,k=f,G=te();clearTimeout(d.t),x=fe=!1,k&&(clearTimeout(k.t),_e(k.g,0,G?1.4:.04),
k.t=setTimeout(()=>{k.a.pause(),k.m=null,ye()},G?1.4*1e3+80:60)),f=d,B=n,d.m=l,d.espera=!0;let V=E(l);d.src!==V||d.a.error?(d.src=V,d.a.src=V):d.a.currentTime>.2&&(d.a.currentTime=0),d.a.loop=g(),_e(d.g,1,G?.5:.05);let ie=d.
a.play();ie&&ie.catch(()=>{d===f&&we()}),Me(),k||setTimeout(ye,1500)}let g=()=>!!b.repite&&!t.hablaLuego();function Y(){f&&(f.a.loop=g()),we()}function ye(){if(!ee||!f)return;let n=f===S?j:S,l=H[B+1];if(!l||!n.a.paused)return;
let d=E(l);n.src!==d&&(n.src=d,n.a.src=d)}function ve(){if(te()&&!x){let n=f;clearTimeout(n.t),_e(n.g,0,.12),n.t=setTimeout(()=>n.a.pause(),140);return}if(f&&f.m&&f.m===H[B]&&!f.a.ended&&!f.a.error){ce(),t.empieza(),clearTimeout(
f.t),x=!1,_e(f.g,1,.15);let n=f.a.play();n&&n.catch(()=>{}),we();return}F(Math.max(B,0))}function Ne(){if(!te()||x)return;let n=f;x=!0,clearTimeout(n.t),_e(n.g,0,3),n.t=setTimeout(()=>{n.a.pause(),n.m=null,x=!1,H[B+1]&&B++,
Me(),t.sinMusica()},3*1e3+60),we()}function Ee(){if(fa()){F(B+1);return}f.m=null,H[B+1]?B++:fe=!0,Me(),t.sinMusica()}function ra(n){let l=n.m;if(n.m=null,n.src="",aa="«"+l.t+"» no se pudo tocar.",ke=Date.now()+6e3,l.id&&
O(),Me(),t.hablaLuego()){t.sinMusica();return}b.sola!==!1&&H[B+1]&&N.e!=="cerrada"&&setTimeout(()=>{!te()&&H[B+1]&&F(B+1)},900)}let aa="",ke=0;function me(){if(Qe(),te()){clearTimeout(f.t),x=!1,_e(f.g,0,.2);let n=f;n.t=setTimeout(
()=>n.a.pause(),230)}De&&(De=0,P.a.pause(),o())}let Ae=!1,ue=!1;function sa(n){if(ue=n,!ee)return;let l=Math.min(n&&b.baja!==!1?.18:1,De?.3:1,Ae?.3:1);l!==He&&(R.gain.setTargetAtTime(l,ee.currentTime,l<He?Ae?.03:.09:.5),
He=l);let d=We(b.volSep,80)*(n&&b.baja!==!1?.5:1);d!==Xe&&(J.gain.setTargetAtTime(d,ee.currentTime,.1),Xe=d)}let Xe=-1,ta=n=>{Ae!==n&&(Ae=n,sa(ue))};function ha(){if(!te()||x)return;let n=f;x=!0,clearTimeout(n.t),_e(n.g,
0,1.3),n.t=setTimeout(()=>{n.a.pause(),x=!1,we(),t.sinMusica()},1360),we()}function la(){if(!te()||x)return!1;let n=f,l=n.a,d=performance.now(),k=1500;x=!0,clearTimeout(n.t);let G=Se=>{l.preservesPitch=l.webkitPreservesPitch=
l.mozPreservesPitch=Se};G(!1);let V=ee.currentTime,ie=n.g.gain;ie.cancelScheduledValues(V),ie.setValueAtTime(ie.value,V),ie.setValueAtTime(1,V+k/1e3-.35),ie.linearRampToValueAtTime(0,V+k/1e3);let pe=setInterval(()=>{let Se=(performance.
now()-d)/k;if(Se<1&&f===n&&x){try{l.playbackRate=Math.max(.07,Math.pow(1-Se,1.25))}catch{}return}clearInterval(pe);try{l.playbackRate=1}catch{}G(!0),!(Se<1)&&(l.pause(),n.m=null,x=!1,H[B+1]&&B++,Me(),t.sinMusica())},16);
return we(),!0}function Ye(){let n=H[B];return te()&&!x?n:!n||fe||n.id&&N.e==="cerrada"?null:(ve(),n)}let Je=()=>{H[B+1]&&F(B+1)},ca=()=>{b.fila=H.filter(n=>n.id).slice(0,80).map(({id:n,t:l,a:d,s:k,art:G})=>({id:n,t:l,a:d,
s:k,art:G})),re()};function pa(n){H.push(n),B<0?B=0:fe&&!te()&&(B=H.length-1,fe=!1),ca(),ye(),Me()}function Ze(n){for(let l of n){if(l.type&&!/^(audio|video)\//.test(l.type))continue;let d={f:l,t:U(l.name.replace(/\.[^.]+$/,
""))||l.name,a:"De este equipo",s:0},k=new Audio;k.preload="metadata",k.onloadedmetadata=()=>{isFinite(k.duration)&&(d.s=k.duration,Me()),k.removeAttribute("src")},k.src=E(d),pa(d)}}function D(n){let l=H[n];if(l){if(f&&f.
m===l){let d=f;clearTimeout(d.t),x=!1,_e(d.g,0,.3),d.m=null,d.t=setTimeout(()=>{d.a.pause(),te()||t.sinMusica()},320)}H.splice(n,1),l.u&&setTimeout(()=>URL.revokeObjectURL(l.u),800),(n<B||B>=H.length)&&(B=H.length?Math.max(
B-1,0):-1),ca(),Me()}}function oe(n,l){if(l<0||l>=H.length||l===n)return;let d=H[B],[k]=H.splice(n,1);H.splice(l,0,k),B=H.indexOf(d),ca(),ye(),Ve()}let ae=n=>oe(n,n<B?B:B+1),Le=!1;function Ie(n,l,d){if(n.button)return;n.
preventDefault();let k=n.currentTarget,G=[...i("lista").children],V=G.length>1?Math.abs(G[1].offsetTop-G[0].offsetTop):l.offsetHeight,ie=n.clientY,pe=d;Le=!0;try{k.setPointerCapture(n.pointerId)}catch{}l.classList.add("c\
b-lleva");let Se=wa=>{let ma=wa.clientY-ie;l.style.transform=`translateY(${ma}px)`,pe=Math.max(0,Math.min(G.length-1,d+Math.round(ma/V))),G.forEach((ka,Aa)=>{ka!==l&&(ka.style.transform=Aa>d&&Aa<=pe?`translateY(${-V}px)`:
Aa<d&&Aa>=pe?`translateY(${V}px)`:"")})},ba=()=>{k.removeEventListener("pointermove",Se),Le=!1,pe!==d?oe(d,pe):Ve()};k.addEventListener("pointermove",Se),k.addEventListener("pointerup",ba,{once:!0}),k.addEventListener("p\
ointercancel",ba,{once:!0})}function Ve(){if(Le)return;let n=i("lista");n.textContent="",H.forEach((d,k)=>{let G=L("li",k===B?"on":k<B?"ya":""),V=L("button","cb-mango"),ie=L("button","cb-cancion"),pe=L("button","cb-x"),Se=L(
"span"),ba=k===B?"Ahora":k===B+1?"Sigue":"";V.innerHTML=p.mango,V.setAttribute("aria-label","Mover «"+d.t+"»: arrastra, o usa las flechas"),V.onpointerdown=ma=>Ie(ma,G,k),V.onkeydown=ma=>{let ka=ma.key==="ArrowUp"?-1:ma.
key==="ArrowDown"?1:0;if(!ka)return;ma.preventDefault(),oe(k,k+ka);let Aa=n.children[Math.max(0,Math.min(H.length-1,k+ka))];Aa&&Aa.firstChild.focus()};let wa=L("small","",[d.a,d.s?Ba(d.s):""].filter(Boolean).join(" · "));
if(ba&&wa.prepend(L("em","",ba)),Se.append(L("b","",d.t),wa),ie.append(Se),ie.setAttribute("aria-label","Tocar ya «"+d.t+"»"),ie.onclick=()=>F(k),pe.innerHTML=p.quitar,pe.setAttribute("aria-label","Quitar «"+d.t+"» de\
 la fila"),pe.onclick=()=>D(k),G.append(V,ie),!ba&&H.length>2){let ma=L("button","cb-luego-b","Que siga");ma.setAttribute("aria-label","Que «"+d.t+"» sea la que sigue"),ma.onclick=()=>ae(k),G.append(ma)}G.append(pe),n.
appendChild(G)});let l=H.reduce((d,k)=>d+(k.s||0),0);i("m-cabeza").hidden=!H.length,h(i("m-total"),zt(H.length)+(l?" · "+jt(l):""))}function we(){let n=H[B],l=te(),d=H[B+1];if(i("mini").hidden=!n||!(l||t.alAire()),i("pl\
ato").hidden=!n,i("m-vacia").hidden=!!n,!n)return;h(i("m-que"),n.t),h(i("m-quien"),Date.now()<ke?aa:l&&f.espera?"Cargando…":x?"Bajando…":n.a||"De la radio");let k=i("m-foto"),G=n.art||"/static/img/generic_song.jpg";k.
dataset.de!==G&&(k.dataset.de=G,k.src=G);let V=i("m-play"),ie=l&&!x;V.dataset.va!==String(ie)&&(V.dataset.va=String(ie),V.firstChild.innerHTML=ie?p.pausa:p.play,h(V.lastChild,ie?"Pausa":"Tocar")),i("m-sigue").disabled=!H[B+
1],i("m-parar").disabled=!ie,i("m-repite").setAttribute("aria-pressed",String(!!b.repite));let pe=t.hablaLuego()?"Al terminar se abre tu micrófono":b.repite?"Se repite hasta que la pares":d?b.sola===!1?"Al terminar se d\
etiene. Después: "+d.t:"Sigue: "+d.t:"No hay otra después";h(i("m-luego"),pe);let Se=i("mini-play");Se.dataset.va!==String(ie)&&(Se.dataset.va=String(ie),Se.innerHTML=ie?p.pausa:p.play,Se.setAttribute("aria-label",ie?"\
Pausar la música":"Tocar la música")),i("mini-otra").disabled=!d,h(i("mini-que"),n.t),xe=pe,m()}let Me=()=>{Ve(),we()},oa=!1,xe="",r=()=>te()&&isFinite(f.a.duration)?Math.max(0,f.a.duration-f.a.currentTime):0;function m(){
let n=H[B];if(n){let l=f&&f.m===n?f.a:null,d=l&&isFinite(l.duration)&&l.duration?l.duration:n.s||0,k=l?l.currentTime:0,G=i("m-avance");oa||(G.value=d?Math.round(k/d*1e3):0,h(i("m-va"),Ba(k)),h(i("m-falta"),"-"+Ba(d-k))),
G.disabled=!l,h(i("mini-luego"),(te()?"Quedan "+Ba(d-k):"En pausa")+" · "+xe),i("m-falta").dataset.tono=te()&&!b.repite&&d-k<20?"ojo":""}if(De){let l=i("pads").querySelector("[aria-pressed=true]"),d=P.a;l&&d.duration&&(l.
querySelector("i").style.transform=`scaleX(${d.currentTime/d.duration})`,h(l.querySelector("small"),"Quedan "+Math.ceil(d.duration-d.currentTime)+" s"))}}setInterval(m,250);let A=new Map,a=()=>(b.sep||[]).slice(0,12);function o(){
let n=i("pads"),l=a();n.textContent="",l.forEach((d,k)=>{let G=L("button","cb-pad");G.dataset.k=d.k||"",G.setAttribute("aria-pressed",String(De===d.id)),G.append(L("i"),L("b","",d.t),L("small","",[d.a,d.s?Math.round(d.s)+
" s":""].filter(Boolean).join(" · "))),k<9&&!y&&G.append(L("kbd","",String(k+1))),G.onclick=()=>v(d),n.appendChild(G)}),i("s-volumen").hidden=!l.length,h(i("s-nota"),l.length?"Toca uno y suena encima de la música. Tócal\
o otra vez para pararlo.":N.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":N.e==="lista"?"Elige los que quieras tener a mano.":N.e==="error"?"No se pudieron traer. Toca «Elegir» \
para intentar otra vez.":"Trayendo los separadores de la radio…")}function v(n){if(ce(),clearTimeout(P.t),De===n.id){De=0,_e(P.g,0,.25),P.t=setTimeout(()=>P.a.pause(),270),o();return}De=n.id,P.g.gain.cancelScheduledValues(
0),P.g.gain.value=1,P.src=A.get(n.id)||E(n),P.a.src=P.src;let l=P.a.play();l&&l.catch(()=>{}),o(),setTimeout(z,400)}let T=!1;async function z(){if(!(T||N.e!=="lista")){T=!0;for(let n of a())if(!A.has(n.id))try{let l=await fetch(
E(n));l.ok&&A.set(n.id,URL.createObjectURL(await l.blob()))}catch{}T=!1}}let N={e:"nada",todas:[],grupos:[],p:null},Z=async n=>{let l=await fetch(u+n,{headers:{Accept:"application/json"}});if(l.status===401||l.status===403)
throw Object.assign(new Error("sesión"),{cerrada:!0});if(!l.ok)throw new Error(String(l.status));return l.json()},ne=n=>{let l=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(n||"");if(!l)return{t:U(n)||"Separador",a:"",k:""};let d=pt(
l[2]);return{t:Dt(l[3]),a:Dt(l[1]),k:/fuego/.test(d)?"fuego":/adorac/.test(d)?"adoracion":/alabanza/.test(d)?"alabanza":""}};function M(){return N.e==="cargando"||N.e==="lista"?N.p:(N.e="cargando",Ke(),N.p=Promise.all([Z(
"files"),Z("playlists").catch(()=>[])]).then(([n,l])=>{let d=new Set(l.filter(V=>V.is_enabled).map(V=>V.id)),k=new Intl.Collator("es",{numeric:!0,sensitivity:"base"});N.todas=(Array.isArray(n)?n:n.rows||[]).map(V=>{let ie=[
...new Set((V.playlists||[]).filter(wa=>!d.size||d.has(wa.id)).map(wa=>yo(wa.name)))],pe=ie.includes("Separadores")?ne(V.title):null,Se=pe?pe.t:U(V.title)||String(V.path||"").split("/").pop().replace(/\.[^.]+$/,""),ba=pe?
pe.a:U(V.artist)||"";return{id:V.id,t:Se,a:ba,s:V.length||0,art:V.art?String(V.art).replace(/^https?:\/\/[^/]+/,""):"",g:ie,k:pe?pe.k:"",n:pe?V.artist||"":Se,q:pt([Se,ba,V.title,V.artist,V.album].concat(ie).join(" "))}}).
sort((V,ie)=>k.compare(V.n,ie.n));let G=new Map;N.todas.forEach(V=>V.g.forEach(ie=>G.set(ie,(G.get(ie)||0)+1))),N.grupos=mt.map(V=>V[1]).filter(V=>G.has(V)).concat([...G.keys()].filter(V=>!mt.some(ie=>ie[1]===V))).map(V=>[
V,G.get(V)]),N.e="lista",b.sep||(b.sep=N.todas.filter(V=>V.g.includes("Separadores")).slice(0,8).map(le),re())}).catch(n=>{N.e=n.cerrada?"cerrada":"error"}).then(()=>{Ke(),o()}))}function O(){Z("playlists").catch(n=>{n.cerrada&&
(N.e="cerrada",o(),t.alAire()||Oe("fila"))})}let _=()=>{(N.e==="cerrada"||N.e==="error")&&(N.e="nada",M())};document.addEventListener("visibilitychange",()=>{!document.hidden&&N.e==="cerrada"&&_()});let le=({id:n,t:l,a:d,
s:k,k:G})=>({id:n,t:l,a:d,s:k,k:G}),X=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},se="fila",Ce="",Te="",he=80,Ue=null;function Oe(n){se=n,Ce=n==="sep"?"Separad\
ores":"",Te="",he=80,i("busca").value="",i("bib").hidden&&(Ue=X()?document.activeElement:null),h(i("bib-t"),n==="sep"?"Elige tus separadores":"Canciones de la radio"),i("bib").hidden=!1,t.tapar(!0),i("canciones").scrollTop=
0;try{history.pushState({afBib:1},"")}catch{}_(),M(),Ke(),i(y?"bib-x":"busca").focus({preventScroll:!0})}let Fe=0;function va(n){if(!i("bib").hidden&&(Qe(),i("bib").hidden=!0,t.tapar(!1),Ue?Ue.focus({preventScroll:!0}):document.
activeElement&&document.activeElement.blur(),!n))try{history.state&&history.state.afBib&&(Fe++,history.back())}catch{}}let Ea=()=>Fe?(Fe--,!0):i("bib").hidden?!1:(va(!0),!0),Ta=n=>se==="sep"?a().some(l=>l.id===n.id):H.some(
l=>l.id===n.id);function ya(n,l){let d=Ta(l);n.classList.toggle("on",d);let k=n.querySelector(".cb-signo");k.innerHTML=d?p.bien:p.mas,n.querySelector(".cb-cancion").setAttribute("aria-label",(se==="sep"?d?"Quitar ":"Pone\
r ":"Agregar a la fila ")+"«"+l.t+"»")}function za(n){let l=L("li"),d=L("button","cb-redondo cb-oir"),k=L("button","cb-cancion"),G=L("span");return l.dataset.id=n.id,d.innerHTML=ge===n.id?p.pausa:p.play,d.setAttribute(
"aria-label","Oír antes «"+n.t+"», solo tú"),d.onclick=()=>qa(n),G.append(L("b","",n.t),L("small","",[n.a,Ba(n.s)].filter(Boolean).join(" · "))),k.append(G,L("i","cb-signo")),k.onclick=()=>{if(se==="fila")pa({id:n.id,
t:n.t,a:n.a,s:n.s,art:n.art});else if(Ta(n))b.sep=a().filter(V=>V.id!==n.id),re(),o();else if(a().length>=12){h(i("bib-cuenta"),"Caben 12: quita uno para poner otro.");return}else b.sep=a().concat([le(n)]),re(),o(),z();ya(
l,n),xa()},l.append(d,k),ya(l,n),l}function xa(){let n=H.length,l=H.reduce((d,k)=>d+(k.s||0),0);h(i("bib-cuenta"),N.e!=="lista"?"":se==="sep"?a().length+" de 12 a mano":n?"En tu fila: "+zt(n)+" · "+jt(l):"Toca una canci\
ón para agregarla")}function Ke(){if(i("bib").hidden)return;let n=i("canciones"),l=i("bib-dice"),d=i("grupos"),k=N.e==="lista";if(n.textContent="",l.textContent="",d.textContent="",i("busca").disabled=!k,xa(),!k){let ie=L(
"p","",N.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.":N.e==="error"?"No se pudo traer la lista. Revisa e\
l internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(l.appendChild(ie),N.e==="cerrada"){let pe=L("a","cb-fuerte","Entrar al panel");pe.href="/login",pe.target="_blank",pe.rel="noopener",l.appendChild(
pe)}if(N.e!=="cargando"){let pe=L("button","cb-suave",N.e==="cerrada"?"Ya entré":"Intentar otra vez");pe.onclick=()=>{_()},l.appendChild(pe)}return}[["",N.todas.length]].concat(N.grupos).forEach(([ie,pe])=>{let Se=L("bu\
tton","",(ie||"Todas")+" "+pe);Se.setAttribute("aria-pressed",String(ie===Ce)),Se.onclick=()=>{Ce=ie,he=80,Ke(),n.scrollTop=0},d.appendChild(Se)});let G=pt(Te).split(/\s+/).filter(Boolean),V=N.todas.filter(ie=>(!Ce||ie.g.
includes(Ce))&&G.every(pe=>ie.q.includes(pe)));V.length||l.appendChild(L("p","",Te?`No encuentro «${Te}»${Ce?" en "+Ce:""}. Prueba con otra palabra.`:"No hay canciones aquí.")),V.slice(0,he).forEach(ie=>n.appendChild(
za(ie))),n.dataset.hay=String(V.length>he)}i("canciones").addEventListener("scroll",n=>{let l=n.currentTarget;if(l.dataset.hay==="true"&&l.scrollTop+l.clientHeight>l.scrollHeight-500){let d=l.scrollTop;he+=80,Ke(),l.scrollTop=
d}},{passive:!0});function na(){i("canciones").querySelectorAll("li").forEach(n=>{let l=Number(n.dataset.id)===ge;n.firstChild.innerHTML=l?p.pausa:p.play,n.firstChild.classList.toggle("on",l)})}function qa(n){if(ce(),ge===
n.id){Qe();return}ge=n.id,C.src=E(n),C.a.src=C.src;let l=C.a.play();l&&l.catch(()=>{}),na(),h(i("bib-cuenta"),t.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.":"Oyes «"+n.t+"». Esto no sal\
e al aire.")}function Qe(){ge&&(ge=0,C.a.pause(),na(),xa())}i("m-vol").value=b.volMus==null?60:b.volMus,i("s-vol").value=b.volSep==null?80:b.volSep,i("m-baja").checked=b.baja!==!1,i("m-sola").checked=b.sola!==!1,i("m-pla\
y").onclick=ve,i("m-sigue").onclick=()=>F(B+1),i("m-parar").onclick=Ne,i("m-repite").onclick=()=>{b.repite=!b.repite,re(),Y()},i("mini-play").onclick=ve,i("mini-otra").onclick=()=>F(B+1),i("mini-ver").onclick=()=>t.ver("\
musica"),i("m-vol").oninput=n=>{b.volMus=Number(n.target.value),re(),ee&&q.gain.setTargetAtTime(b.volMus/100,ee.currentTime,.03)},i("s-vol").oninput=n=>{b.volSep=Number(n.target.value),re()},i("m-baja").onchange=n=>{b.baja=
n.target.checked,re()},i("m-sola").onchange=n=>{b.sola=n.target.checked,re(),we()},i("m-avance").oninput=n=>{let l=f&&f.a;if(!l||!isFinite(l.duration))return;oa=!0;let d=Number(n.target.value)/1e3*l.duration;h(i("m-va"),
Ba(d)),h(i("m-falta"),"-"+Ba(l.duration-d))},i("m-avance").onchange=n=>{let l=f&&f.a;oa=!1,l&&isFinite(l.duration)&&(l.currentTime=Math.min(Number(n.target.value)/1e3*l.duration,l.duration-1))},i("m-vaciar").onclick=()=>{
let n=te()?f.m:null;for(let l=H.length-1;l>=0;l--)H[l]!==n&&D(l);n||(B=-1,Me())},i("m-radio").onclick=()=>Oe("fila"),i("s-elige").onclick=()=>Oe("sep"),i("archivos").onchange=n=>{Ze(n.target.files),n.target.value=""},i("\
bib-x").onclick=i("bib-listo").onclick=()=>va(),i("bib").addEventListener("click",n=>{n.target.id==="cb-bib"&&va()});let Sa=0;i("busca").oninput=n=>{clearTimeout(Sa);let l=n.target.value.trim();Sa=setTimeout(()=>{Te=l,he=
80,Ke(),i("canciones").scrollTop=0},120)},i("busca").onkeydown=n=>{n.key==="Enter"&&n.target.blur()},i("m-foto").onerror=n=>{let l=n.target;l.src.indexOf("generic_song")<0&&(l.src="/static/img/generic_song.jpg")};function qe(n){
if(!i("bib").hidden)return n.key==="Escape"?(va(),!0):!1;if(n.key===" "&&H.length&&!X())return n.preventDefault(),document.activeElement&&document.activeElement.blur(),ve(),!0;let l=/^[1-9]$/.test(n.key)?a()[Number(n.key)-
1]:null;return l?(v(l),!0):!1}return Me(),o(),setTimeout(M,700),{conectar:ze,nivelar:sa,agachar:ta,hacerSitio:ha,frenar:la,seguirla:Ye,otra:Je,alternar:ve,callar:me,alDia:Y,queda:r,precargar:z,tecla:qe,atras:Ea,cerrar:va,
abierta:()=>!i("bib").hidden,cancion:()=>te()&&!x?f.m:null,separador:()=>De,_:()=>({lista:H.map(n=>n.t),i:B,suena:te(),bib:N.e,todas:N.todas.length,va:f?f.a.currentTime:0,nivel:He,guardados:A.size,plato:f===S?"A":f===j?"\
B":""})}}var Bt="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",it=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],Ht=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Vt={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
latigazo","Latigazo","Cambio rápido"],["impacto","Impacto","Algo fuerte"],["subida","Subida","Crear expectativa"],["subida-golpe","Subida y golpe","Presentar algo grande"],["bajada","Bajada","Cerrar un tema"],["fuego","\
Fuego","Se enciende la llama"],["viento","Viento recio","Como en Pentecostés"],["arpa","Arpa","Algo bonito"],["freno","Frenar la música","Se detiene el disco",{frena:!0}],["rebobinar","Rebobinar","Volver atrás"],["sin\
tonizar","Sintonizar","Buscar emisora"]],noticias:[["noticias","Cortinilla","Empiezan las noticias"],["ultima-hora","Última hora","Una noticia urgente"],["titular","Titular","Entre una y otra"],["teletipo","Teletipo","S\
ala de redacción"],["hora","Hora exacta","Seis señales"],["cuenta","Cuenta regresiva","Del cinco al uno"],["atencion","Atención","Un anuncio"],["mensaje","Mensaje","Alguien escribió"]],concurso:[["correcto","¡Correct\
o!","Acertó"],["incorrecto","Incorrecto","Falló"],["tiempo","Tiempo","Diez segundos y campana"],["redoble","Redoble","Otro toque: platillo",{remate:"platillo",vuelta:[1,5.2]}],["remate","Remate","Después de un chiste"],
["tachan","¡Tachán!","Presentar a alguien"],["fanfarria","Fanfarria","Hay ganador"],["suspenso","Suspenso","Qué pasará"],["trompeta-triste","Trompeta triste","Casi, casi"],["bocina","Bocina","Fiesta"],["grillos","Gri\
llos","Nadie contesta"],["rayado","Disco rayado","¿Qué dijo?"]],publico:[["aplausos","Aplausos","Un templo lleno"],["ovacion","Ovación","Aplausos y gritos"],["risas","Risas","Todos se ríen"],["asombro","¡Oooh!","Aso\
mbro"],["ternura","¡Aaay!","Qué lindo"],["ninos","¡Bieeen!","Los niños celebran"]],iglesia:[["amen","¡Amén!","Toda la iglesia"],["gloria","¡Gloria a Dios!","Toda la iglesia"],["aleluya","¡Aleluya!","Toda la igles\
ia"],["clamor","Clamor","Todos oran a la vez"],["jubilo","Júbilo","La música del gozo"],["organo","Órgano","Detrás de una frase"],["coro","Coro","Voces del cielo"],["pandero","Pandero","Alegría"],["shofar","Shofar",
"Llamar a orar"],["campanas","Campanas","Llamar la atención"],["trueno","Trueno","Voz de Jehová"],["campanitas","Campanitas","Algo del cielo"],["acorde","Gran acorde","Órgano de tubos"]],fondos:[["fondo-oracion","Orac\
ión","Suave, para orar",{vuelta:[.5,57.2434]}],["fondo-testimonio","Testimonio","Guitarra y piano",{vuelta:[.5,51.0207]}],["fondo-mensaje","Mensaje","Órgano de fondo",{vuelta:[.5,56.9533]}],["fondo-reflexion","Lectura \
bíblica","Cuerdas y piano",{vuelta:[.5,72.5]}],["fondo-noticias","Noticias","Con ritmo",{vuelta:[.5,49.2016]}],["fondo-alegre","Alegre","Para conversar",{vuelta:[.5,69.6917]}],["fondo-saludos","Saludos","Guitarra latina",
{vuelta:[.5,69.0714]}],["fondo-concurso","Concurso","Para pensar",{vuelta:[.5,56.4224]}]]},wo=[["platillo","Platillo","",{}]],Ot=([t,i,p,$],b)=>Object.assign({id:t,n:i,d:p,g:b},b==="fondos"?{fondo:!0}:{},$),rt=Object.keys(
Vt).flatMap(t=>Vt[t].map(i=>Ot(i,t))).concat(wo.map(t=>Ot(t,"")));var gt='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',Eo='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',ht=12,To=30*1048576,Ut=t=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${gt}Favoritos</button>${it.map(([i,p,$])=>`<button type="button" \
data-grupo="${i}" data-k="${$}" aria-pressed="false">${p}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${gt}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${Eo}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${t.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${t.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Ft(t){let{$:i,O:p,recordar:$,motor:b,movil:re}=t,
ce=window.AF_SONIDOS||Bt,U=null,y,u,E,L,h,ee=!1,q="",R=!1,J=[],S=null,j=0,P=new Map,C=new Map,f=new Set,x=new Map,fe=new Set,He=()=>p.favs||Ht,De=new Map(rt.map(r=>[r.id,r])),ge=r=>De.get(r)||J.find(m=>m.id===r),H=(r,m,A)=>{
let a=U.currentTime,o=r.gain,v=o.value;o.cancelScheduledValues(a),o.setValueAtTime(v,a),o.linearRampToValueAtTime(m,a+A)},B=r=>Math.pow(r/80,1.5),We=()=>B(p.volSon==null?80:p.volSon),_e=()=>.55*B(p.volFon==null?80:p.volFon);
function ze(r,m){U=r.ctx,y=r.G,h=m,u=y(We()),E=y(_e()),L=y(1),u.connect(h),E.connect(L),L.connect(h);let A=y(1);return u.connect(A),L.connect(A),A}let fa=r=>new Promise((m,A)=>{let a=U.decodeAudioData(r,m,A);a&&a.then&&a.
then(m,A)});async function te(r){if(r.mio)return r.blob.arrayBuffer();let m=ce+r.id+".mp3",A=null;try{A=await caches.open("af-sonidos");let o=await A.match(m);if(o)return o.arrayBuffer()}catch{}let a=await fetch(m,{credentials:"\
omit"});if(!a.ok)throw new Error(String(a.status));return A&&A.put(m,a.clone()).catch(()=>{}),a.arrayBuffer()}function F(r){if(P.has(r)){let a=P.get(r);return P.delete(r),P.set(r,a),Promise.resolve(a)}if(C.has(r))return C.
get(r);let m=ge(r),A=te(m).then(fa).then(a=>{C.delete(r),fe.delete(r),P.set(r,a);let o=re?26:70;if(m.fondo)for(let v of P.keys())v!==r&&ge(v)&&ge(v).fondo&&!x.has(v)&&P.delete(v);for(let v of P.keys()){if(P.size<=o)break;
!x.has(v)&&!He().includes(v)&&P.delete(v)}return a},a=>{throw C.delete(r),a});return C.set(r,A),A}let g=0;function Y(){if(!U||g)return;let r=He().concat(ta().map(m=>m.id),re?[]:rt.map(m=>m.id)).find(m=>{let A=ge(m);return A&&
!A.fondo&&!P.has(m)&&!fe.has(m)});r&&(g=1,F(r).catch(()=>{fe.add(r)}).then(()=>{g=0,setTimeout(Y,30)}))}async function ye(r){let m=ge(r);if(m){if(b(),x.has(r)){m.remate&&!x.get(r).cae?ra(r):Ee(r);return}if(f.delete(r)){D(
r);return}if(m.frena&&t.frenar&&!ee&&t.frenar()){oe(r,1.5);return}if(!P.has(r)){f.add(r),fe.delete(r),D(r);let A=Date.now();try{await F(r)}catch{let o=f.delete(r);fe.add(r),D(r),o&&Ze("«"+m.n+"» no se pudo bajar. Revisa\
 tu internet y tócalo otra vez.","mal");return}if(!f.delete(r))return;if(Date.now()-A>(m.fondo?9e3:2500)){D(r),Ze("«"+m.n+"» ya está listo. Tócalo otra vez.");return}}ve(m,P.get(r)),m.remate&&F(m.remate).catch(()=>{})}}
function ve(r,m){let A=U.createBufferSource(),a=y(r.fondo?0:r.gana||1),o={n:A,g:a,s:r,t:0};if(A.buffer=m,A.connect(a),a.connect(r.fondo?E:u),r.vuelta||r.fondo){let[v,T]=r.vuelta||[0,m.duration];A.loop=!0,A.loopStart=v,A.
loopEnd=T}if(r.fondo){for(let[v,T]of x)T.s.fondo&&Ee(v,1.4);ee||(t.calla(),p.ultFon=r.id,$()),H(a,r.gana||1,.9),A.start(0,r.vuelta?r.vuelta[0]:0)}else A.start(),A.loop||(o.t=setTimeout(()=>Ne(r.id,o),m.duration*1e3),o.cola=
setTimeout(()=>{o.cae=!0,ke()},Math.max(150,(m.duration-Math.min(1.2,m.duration*.3))*1e3)));x.set(r.id,o),o.desde=Date.now(),o.dura=A.loop?0:m.duration,ke(),D(r.id),t.pintar()}let Ne=(r,m)=>{if(x.get(r)===m){x.delete(r);
try{m.g.disconnect()}catch{}ke(),D(r),t.pintar()}};function Ee(r,m){let A=x.get(r);if(!A)return;clearTimeout(A.t),clearTimeout(A.cola);let a=m||(A.s.fondo?1.6:.16);H(A.g,0,a),x.delete(r),setTimeout(()=>{try{A.n.stop(),A.
g.disconnect()}catch{}},a*1e3+60),ke(),D(r),t.pintar()}function ra(r){let m=ge(r).remate;Ee(r,.12),F(m).then(A=>ve(Object.assign({},ge(m),{id:r}),A)).catch(()=>{})}let aa=r=>{f.clear();for(let m of[...x.keys()])Ee(m,r);Ye()},
ke=()=>t.agachar(!ee&&[...x.values()].some(r=>!r.s.fondo&&!r.cae));function me(r){if(!U)return;let m=(r?.42:1)*([...x.values()].some(A=>!A.s.fondo&&!A.cae)?.5:1);m!==S&&(L.gain.setTargetAtTime(m,U.currentTime,S==null||m<
S?.12:.6),S=m)}let Ae=()=>{for(let r of x.values())if(r.s.fondo)return r.s;return null},ue=()=>ge(p.ultFon)&&ge(p.ultFon).fondo?p.ultFon:"fondo-oracion";async function sa(){if(!Ae()){let r=ue(),m=await F(r);Ae()||ve(ge(r),
m)}return Ae()}let Xe=r=>{let m=Ae();m&&Ee(m.id,r||1.6)};function ta(){return q==="favoritos"?He().map(ge).filter(Boolean):q==="mios"?J:rt.filter(r=>r.g===q)}let ha=r=>r.mio?"mio":(it.find(m=>m[0]===r.g)||[])[2],la=r=>f.
has(r.id)?"Cargando…":fe.has(r.id)?"No se pudo bajar":x.has(r.id)&&r.remate&&!x.get(r.id).cae?"Toca: platillo":x.has(r.id)&&r.fondo?"Sonando":r.d||"";function Ye(){let r=i("sonidos"),m=ta(),A=He();r.textContent="",r.dataset.
elige=String(R),m.forEach((o,v)=>{let T=document.createElement("button"),z=(Z,ne)=>{let M=document.createElement(Z);return ne&&(M.textContent=ne),T.append(M),M};T.type="button",T.className="cb-pad",T.dataset.sonido=o.id,
T.dataset.k=ha(o),o.fondo&&(T.dataset.fondo=""),z("i"),z("b",o.n),z("small");let N=z("em");if(N.innerHTML=gt,N.hidden=!A.includes(o.id)||q==="favoritos",q==="favoritos"&&!re&&v<9&&!R&&z("kbd","⇧"+(v+1)),T.onclick=()=>R?
Le(o.id):ye(o.id),r.append(T),R&&o.mio){let Z=document.createElement("div");Z.className="cb-mio",Z.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se rep\
ite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[ne,M]=Z.querySelectorAll("input");ne.value=o.n,M.checked=!!o.fondo,ne.onchange=()=>{o.n=ne.value.trim()||o.n,Ve(o)},M.onchange=()=>{
Ee(o.id),o.fondo=M.checked,Ve(o)},Z.lastChild.onclick=()=>we(o),r.append(Z)}D(o.id)});let a=q==="mios"&&!J.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equ\
ipo.":q==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":R?"Toca los que quieras tener a mano. Hasta "+ht+".":q==="favoritos"&&!m.length?"Toca «Elegir favoritos» y marca l\
os que más uses.":"";clearTimeout(ca),pa(a),i("son-elige").setAttribute("aria-pressed",String(R)),i("son-elige").lastChild.textContent=R?"Listo":q==="mios"?"Cambiar o quitar":"Elegir favoritos",document.querySelectorAll(
"#cb-son-g button").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.grupo===q)))}let Je="",ca=0,pa=r=>{Je=r;let m=i("son-nota");m.dataset.tono="",m.textContent=r,m.hidden=!r},Ze=(r,m)=>{let A=i("son-nota");A.hidden=
!1,A.dataset.tono=m||"",A.textContent=r,clearTimeout(ca),ca=setTimeout(()=>pa(Je),6e3)};function D(r){let m=i("sonidos").querySelector('[data-sonido="'+r+'"]'),A=ge(r);if(!m||!A)return;let a=x.get(r),o=m.firstChild;if(m.
setAttribute("aria-pressed",String(!!a)),m.toggleAttribute("data-espera",f.has(r)),m.toggleAttribute("data-sigue",!!a&&!a.dura),m.querySelector("small").textContent=la(A),o.style.transition="none",o.style.transform="",a&&
a.dura){let v=(Date.now()-a.desde)/1e3;o.style.transform=`scaleX(${Math.min(1,v/a.dura)})`,o.offsetWidth,o.style.transition="transform "+Math.max(0,a.dura-v)+"s linear",o.style.transform="scaleX(1)"}}let oe=(r,m)=>{let A=i(
"sonidos").querySelector('[data-sonido="'+r+'"]');A&&(A.setAttribute("aria-pressed","true"),setTimeout(()=>D(r),m*1e3))},ae=r=>{q=r,p.grupoSon=r,$(),Ye(),Y()};function Le(r){let m=He().slice(),A=m.indexOf(r);if(A>=0)m.splice(
A,1);else if(m.length>=ht){Ze("Ya tienes "+ht+". Quita uno para poner otro.","ojo");return}else m.push(r);p.favs=m,$();let a=i("sonidos").scrollTop;Ye(),i("sonidos").scrollTop=a}let Ie=(r,m)=>new Promise((A,a)=>{let o=indexedDB.
open("af-cabina",1);o.onupgradeneeded=()=>o.result.createObjectStore("sonidos",{keyPath:"id"}),o.onerror=()=>a(o.error),o.onsuccess=()=>{let v=o.result,T=v.transaction("sonidos",r),z=m(T.objectStore("sonidos"));T.oncomplete=
()=>{v.close(),A(z&&z.result)},T.onabort=T.onerror=()=>{v.close(),a(T.error)}}}),Ve=({id:r,n:m,d:A,fondo:a,gana:o,blob:v,cuando:T})=>Ie("readwrite",z=>z.put({id:r,n:m,d:A,fondo:a,gana:o,blob:v,cuando:T,mio:!0})).catch(()=>Ze(
"No se pudo guardar en este equipo.","mal"));async function we(r){Ee(r.id),J=J.filter(m=>m!==r),P.delete(r.id),p.favs&&(p.favs=p.favs.filter(m=>m!==r.id),$()),Ye(),await Ie("readwrite",m=>m.delete(r.id)).catch(()=>{})}function Me(r){
let m=r.getChannelData(0),A=r.numberOfChannels>1?r.getChannelData(1):m,a=Math.round(r.sampleRate*.4),o=0,v=0;for(let T=0;T<m.length;T+=a>>1){let z=0,N=Math.min(m.length,T+a);for(let Z=T;Z<N;Z++){let ne=m[Z],M=A[Z];z+=ne*
ne+M*M;let O=Math.max(Math.abs(ne),Math.abs(M));O>v&&(v=O)}o=Math.max(o,z/(2*a))}return Math.min(6,.26/(Math.sqrt(o)+1e-6),1.3/(v+1e-6))}async function oa(r){b();let m=0,A=null;for(let a of r){if(a.size>To){Ze("«"+a.name+
"» pesa demasiado: hasta 30 MB.","mal");continue}Ze("Preparando «"+a.name+"»…");try{let o=await fa(await a.arrayBuffer()),v="mio-"+Date.now().toString(36)+m,T=(a.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," ").replace(
/\s+/g," ").trim()||"Mi sonido").slice(0,28);A={id:v,n:T.charAt(0).toUpperCase()+T.slice(1),d:o.duration<60?Math.max(1,Math.round(o.duration))+" s":Math.round(o.duration/60)+" min",fondo:o.duration>45,gana:Me(o),blob:a,cuando:Date.
now(),mio:!0},await Ve(A),J.push(A),P.set(v,o),m++}catch{Ze("«"+a.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}m&&(q="mios",p.grupoSon=q,$(),Ye(),xe(),Ze(m===1?"«"+A.n+"» quedó en «Míos».":
m+" sonidos quedaron en «Míos»."))}Ie("readonly",r=>r.getAll()).then(r=>{J=(r||[]).sort((m,A)=>m.cuando-A.cuando),Ye()}).catch(()=>{});function xe(){let r=i("son-g"),m=r.querySelector("[aria-pressed=true]");m&&r.scrollTo(
{left:m.offsetLeft-r.offsetLeft-(r.clientWidth-m.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(r=>{r.onclick=()=>{ae(r.dataset.grupo),xe()}}),i("son-elige").onclick=()=>{
R=!R,Ye()},i("son-mas").querySelector("input").onchange=r=>{let m=[...r.target.files];r.target.value="",m.length&&oa(m)},i("e-vol").value=p.volSon==null?80:p.volSon,i("e-vol").oninput=r=>{p.volSon=Number(r.target.value),
$(),U&&u.gain.setTargetAtTime(We(),U.currentTime,.03)},i("e-fon").value=p.volFon==null?80:p.volFon,i("e-fon").oninput=r=>{p.volFon=Number(r.target.value),$(),U&&E.gain.setTargetAtTime(_e(),U.currentTime,.03)},q=["favorit\
os",...it.map(r=>r[0])].includes(p.grupoSon)?p.grupoSon:"favoritos",Ye(),{conectar:ze,preparar:Y,tocar:ye,parar:Ee,pararTodo:aa,pararFondo:Xe,nivelar:me,fondo:Ae,acompana:sa,alistarFondo:()=>F(ue()).catch(()=>{}),suenan:()=>x.
size,largo:()=>[...x.values()].some(r=>!r.dura||r.dura>2.5),probar:r=>{ee=r,aa(.05)},favorito:r=>{let m=He()[r];m&&ye(m)},_:()=>({vivos:[...x.keys()],hechos:P.size,pide:[...f],fallo:[...fe],grupo:q,favs:He(),mios:J.map(r=>({
id:r.id,n:r.n,gana:r.gana,fondo:r.fondo})),fondo:(Ae()||{}).id||"",volumen:u?u.gain.value:0,baja:L?L.gain.value:1})}}var Qt=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],So=["Suave","Normal","Fuerte"],Gt=t=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${t.efecto}</i>Sonidos</h2>${Ut(t)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${t.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Qt.map(([i,p,$])=>`<button type="button" data-voz="${i}" aria-pressed="false"><b>${p}</b><small>${$}</small></button>`).join("")}</div\
>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${So.map((i,p)=>`<button type="button" data-fuerza="${p}" aria-pressed="false">${i}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,Ao=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,yt=new WeakMap;async function $t(t){if(!yt.has(t)){let i=URL.createObjectURL(new Blob([Ao],{type:"text/javas\
cript"}));yt.set(t,t.audioWorklet.addModule(i).finally(()=>URL.revokeObjectURL(i)))}return await yt.get(t),new AudioWorkletNode(t,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function Mo(t,i){let p=Math.
round(i*t.sampleRate),$=t.createBuffer(2,p,t.sampleRate);for(let b=0;b<2;b++){let re=$.getChannelData(b),ce=0;for(let U=0;U<p;U++){let y=U/p,u=.5*Math.pow(1-y,1.5)+.05;ce+=(Math.random()*2-1-ce)*u,re[U]=ce/Math.sqrt(u)*Math.
pow(10,-3*y)*Math.min(1,U/500)}}return $}function Co(t){let i=t.sampleRate*3,p=t.createBuffer(1,i,t.sampleRate),$=p.getChannelData(0);for(let b=0;b<i;b++)$[b]=(Math.random()*2-1)*.1;for(let b=0;b<46;b++){let re=Math.floor(
Math.random()*(i-300)),ce=Math.pow(Math.random(),3)*1.6+.25;for(let U=0;U<120;U++)$[re+U]+=(Math.random()*2-1)*ce*Math.exp(-U/16)}return p}var ko=t=>{let i=new Float32Array(1025);for(let p=0;p<1025;p++)i[p]=Math.tanh(t*(p/
512-1))/Math.tanh(t);return i};function Lo(t,i,p,$){let b=q=>{let R=t.createGain();return R.gain.value=q,R},re=b(1),ce=b(1),U=[],y=(q,R,J,S)=>{let j=t.createBiquadFilter();return j.type=q,j.frequency.value=R,J!=null&&(j.
Q.value=J),S!=null&&(j.gain.value=S),j},u=(...q)=>{q.reduce((R,J)=>(R.connect(J),J))},E=(q,R)=>{let J=t.createDynamicsCompressor();return J.threshold.value=q,J.knee.value=10,J.ratio.value=R,J.attack.value=.004,J.release.
value=.16,J},L=q=>{let R=t.createWaveShaper();return R.curve=ko(q),R.oversample="2x",R},h=!1,ee=.06;if(i==="locutor")u(re,y("lowshelf",160,null,[3,5,7][p]),y("peaking",390,1,[-2,-3,-4][p]),y("peaking",3300,.9,[2.5,4,5.5][p]),
y("highshelf",9500,null,[1,2,3][p]),E(-30,4),b([.8,.72,.64][p]),ce);else if(i==="templo"){h=!0,ee=3.2;let q=t.createDelay(.1),R=t.createConvolver();q.delayTime.value=.022,R.buffer=Mo(t,3),u(re,q,y("highpass",220),y("lowp\
ass",5200),R,b([.45,.85,1.5][p]),ce)}else if(i==="eco"){h=!0,ee=4;let q=t.createDelay(1),R=b([.3,.42,.55][p]),J=y("lowpass",3200),S=y("highpass",240);q.delayTime.value=.33,u(re,J,S,q,b([.34,.5,.68][p]),ce),q.connect(R),R.
connect(J)}else if(i==="telefono")u(re,y("highpass",430),y("highpass",430),y("lowpass",3e3),y("lowpass",3e3),y("peaking",1700,1,5),E(-26,6),b([1.4,2.2,3.4][p]),L([1.2,2,3.2][p]),b([.66,.39,.26][p]),ce);else if(i==="antig\
ua"){let q=t.createDelay(.05),R=t.createOscillator(),J=b(5e-4),S=t.createBufferSource(),j=b([.1,.17,.28][p]),P=y("highpass",520);q.delayTime.value=.008,R.frequency.value=.9,R.connect(J),J.connect(q.delayTime),R.start(),S.
buffer=Co(t),S.loop=!0,S.start(),u(re,E(-28,5),b([1.8,2.8,4.4][p]),L([1.6,2.6,4][p]),q,P,y("highpass",520),y("lowpass",2500),y("lowpass",2500),y("peaking",1150,1.1,4),b([.56,.4,.31][p]),ce),S.connect(j),j.connect(P),U.push(
R,S)}else i==="profunda"&&($.parameters.get("r").value=[.87,.8,.73][p],u(re,$,y("lowshelf",170,null,3),y("peaking",2600,.8,3),b(.8),ce),ee=.08);return{e:re,s:ce,seco:h,cola:ee,quitar:()=>{U.forEach(q=>{try{q.stop()}catch{}});
try{ce.disconnect(),i==="profunda"&&$.disconnect()}catch{}}}}function Wt({$:t,O:i,recordar:p,motor:$,pintar:b,yo:re,movil:ce,mesa:U}){let y=null,u,E,L,h,ee,q=!1,R=0,J=!1,S={id:i.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},j={id:"natural",rama:null,grave:null},P=()=>q?j:S,C=Ft({$:t,O:i,recordar:p,motor:$,movil:ce,pintar:b,agachar:g=>U().agachar(g),frenar:()=>U().frenar(),calla:()=>U().hacerSitio()}),f=(g,Y)=>t("p-voz").querySelectorAll(
g).forEach(Y),x=g=>{let Y=(i.fuerza||{})[g];return Y==null?1:Y},fe=(g,Y,ye)=>{let ve=y.currentTime,Ne=g.gain,Ee=Ne.value;Ne.cancelScheduledValues(ve),Ne.setValueAtTime(Ee,ve),Ne.linearRampToValueAtTime(Y,ve+ye)};function He(g){
y=g.ctx,u=g.G,E=u(1),S.seco=u(1),S.sale=u(1),L=u(1),h=u(1),ee=u(1),j.seco=u(1),j.sale=u(0),E.connect(S.seco),S.seco.connect(S.sale),S.sale.connect(h),h.connect(ee),j.seco.connect(j.sale),j.sale.connect(ee),L.connect(g.maestro);
let Y=C.conectar(g,L);return y.audioWorklet?$t(y).then(ye=>{S.grave=ye,S.id==="profunda"&&ge(S)}).catch(De):De(),S.id!=="natural"&&ge(S),{entra:E,sale:S.sale,oreja:ee,sonidos:Y}}let De=()=>{J=!0,f("[data-voz=profunda]",g=>{
g.hidden=!0}),P().id==="profunda"&&H("natural")};function ge(g){if(!y)return;let Y=g.rama;if(g.rama=null,Y)try{fe(Y.e,0,.03),Y.seco||fe(Y.s,0,.03),setTimeout(()=>{(!g.rama||g.rama.id!=="profunda"||Y.id!=="profunda")&&Y.quitar();
try{E.disconnect(Y.e)}catch{}},Y.cola*1e3+60)}catch{}if(g.id!=="natural"&&(g.id!=="profunda"||g.grave)){if(Y&&Y.id==="profunda"&&g.id==="profunda"){g.rama=Y,g.grave.parameters.get("r").value=[.87,.8,.73][x(g.id)],fe(Y.e,
1,.03),fe(Y.s,1,.03);return}g.rama=Lo(y,g.id,x(g.id),g.grave),g.rama.id=g.id,g.rama.e.gain.value=0,E.connect(g.rama.e),g.rama.s.connect(g.sale),fe(g.rama.e,1,.03)}fe(g.seco,!g.rama||g.rama.seco?1:0,.03)}function H(g){let Y=P();
g===Y.id||g==="profunda"&&J||(Y.id=g,q||(i.voz=g,p()),ge(Y),te(),b())}function B(g){if(g!==q){if($(),clearTimeout(R),C.probar(g),q=g,g)j.id=S.id,E.connect(j.seco),!j.grave&&!J&&$t(y).then(Y=>{j.grave=Y,q&&j.id==="profund\
a"&&ge(j)}).catch(()=>{}),ge(j),fe(L,0,.01);else{j.id="natural",ge(j);try{E.disconnect(j.seco)}catch{}R=setTimeout(()=>fe(L,1,.03),260)}fe(j.sale,g?1:0,.04),fe(h,g?0:1,.04),te(),b()}}let We=()=>{let g=j.id;B(!1),H(g)};function _e(g,Y){
let ye=0,ve=0,Ne="",Ee=!1,ra=0,aa=0;g.addEventListener("pointerdown",me=>{me.button||($(),Ne=P().id,Ee=!1,ve=performance.now(),ra=me.clientX,aa=me.clientY,clearTimeout(ye),ye=setTimeout(()=>{Ee=!0,H(Y)},me.pointerType===
"mouse"?0:80))});let ke=me=>{if(!ve)return;clearTimeout(ye);let Ae=performance.now()-ve>450;ve=0,me.type==="pointercancel"?Ee&&H(Ne):H(Ae?Ne:Ne===Y?"natural":Y)};g.addEventListener("pointermove",me=>{ve&&performance.now()-
ve<350&&Math.hypot(me.clientX-ra,me.clientY-aa)>14&&ke({type:"pointercancel"})}),g.addEventListener("pointerup",ke),g.addEventListener("pointercancel",ke),g.addEventListener("contextmenu",me=>me.preventDefault()),g.addEventListener(
"click",me=>{me.detail===0&&($(),H(P().id===Y?"natural":Y))})}let ze="";function fa(g){if(g){if(ze)return;ze=P().id==="eco"?"natural":P().id,$(),H("eco")}else ze&&(H(ze),ze="")}function te(){let g=re(),Y=P();f("[data-voz\
]",ke=>ke.setAttribute("aria-pressed",String(ke.dataset.voz===Y.id))),t("fuerza").hidden=Y.id==="natural",f("[data-fuerza]",ke=>ke.setAttribute("aria-pressed",String(Number(ke.dataset.fuerza)===x(Y.id))));let ye=t("e-pru\
eba"),ve=t("e-sacar"),Ne=q?g.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":"Solo lo oyes tú; los oyentes, no",Ee="Sacar al aire: "+F(j.id);ye.hidden=!g.aire,ye.firstChild.checked=q,ye.
dataset.si=String(q),t("p-efectos").dataset.prueba=t("p-voz").dataset.prueba=String(q),ye.querySelector("small").textContent!==Ne&&(ye.querySelector("small").textContent=Ne),ve.hidden=!q||j.id===S.id,ve.setAttribute("ari\
a-label",Ee);let ra="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(g.aire||g.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),aa=t("e-dice");aa.textContent!==ra&&(aa.textContent=ra),
t("e-probar").hidden=g.aire||!g.abierto}f("[data-voz]",g=>{g.dataset.voz==="natural"?g.onclick=()=>H("natural"):_e(g,g.dataset.voz)}),f("[data-fuerza]",g=>{g.onclick=()=>{i.fuerza=Object.assign({},i.fuerza,{[P().id]:Number(
g.dataset.fuerza)}),p(),ge(P()),te()}}),t("e-prueba").firstChild.onchange=g=>B(g.target.checked),t("e-sacar").onclick=We;function F(g){return(Qt.find(Y=>Y[0]===g)||[])[1]}return te(),{conectar:He,son:C,dejarPrueba:()=>{q&&
B(!1)},tecla:fa,pintar:te,voz:H,activa:()=>S.id,nombre:()=>F(S.id),quitar:()=>{B(!1),H("natural")},acabo:()=>{B(!1),C.pararTodo(.3),S.id!=="locutor"&&H("natural")},_:()=>({activa:P().id,enAire:S.id,prueba:q,nivel:x(P().id),
son:C._(),grave:!!S.grave,aire:L?L.gain.value:1})}}var xo=[1875,2344,2812],wt=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,qo=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Xt=t=>new Promise(i=>setTimeout(i,t)),Yt=t=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${t.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${t.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function jo(t){t=t.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let i=/^(.+?)\s*\((.+)\)$/.exec(t),p=i?i[1]:t,$=i?i[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(i?i[2]:"")?"Pantalla "+p:(wt.test(p)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(p)?"Parlantes":p)+($?" · "+$:"")}function Jt({$:t,O:i,recordar:p,motor:$,suave:b,hoja:re,cerrarHoja:ce,avisar:U,pintar:y,abrirMic:u,yo:E}){let L=null,h=null,ee=null,q=null,R=!1,J=!1,S=!1,j="",P="",C="",f=0,x=[],fe=()=>i.
volOido==null?100:i.volOido,He=(D,oe)=>{D.textContent!==oe&&(D.textContent=oe)};function De(D){L=D.ctx,h=D.G(1),ee=D.G(0),q=D.G(fe()/100);let oe=D.limitador();return D.voz.connect(ee),ee.connect(h),h.connect(oe),oe.connect(
q),q.connect(L.destination),_e(),h}function ge(D){D=D.filter(ae=>ae.kind==="audiooutput"&&ae.label);let oe=D.find(ae=>ae.deviceId==="default");x=D.filter(ae=>ae.deviceId&&!/^(default|communications)$/.test(ae.deviceId)).
map(ae=>({id:ae.deviceId,t:ae.label,n:jo(ae.label),base:!!oe&&oe.label.endsWith(ae.label)})),_e()}let H=()=>x.find(D=>D.id===i.salida)||x.find(D=>D.base)||{id:"",t:"",n:""},B=()=>x.length>1&&!!(L&&L.setSinkId),We=()=>[i.
salida||""].concat(E().mics.map(D=>D.id),x.map(D=>D.id)).join("|");async function _e(){if(!L||!L.setSinkId)return;let D=x.some(oe=>oe.id===i.salida)?i.salida:"";if(L.sinkId!==D){try{await L.setSinkId(D)}catch{if(D)try{await L.
setSinkId("")}catch{}}L.state!=="running"&&L.resume().catch(()=>{})}}let ze=D=>{D.setSinkId&&x.some(oe=>oe.id===i.salida)&&D.setSinkId(i.salida).catch(()=>{})};function fa(D,oe){let ae=(Ie,Ve)=>{let we=document.createElement(
"option");we.value=Ie,we.textContent=Ve,D.appendChild(we)},Le=x.find(Ie=>Ie.base);ae("",Le?Le.n+" (la de este equipo)":"La de este equipo"),x.forEach(Ie=>{Ie!==Le&&ae(Ie.id,Ie.n)}),D.value=x.some(Ie=>Ie.id===i.salida&&Ie!==
Le)?i.salida:"",D.onchange=async()=>{i.salida=D.value,p(),j="",R&&b(ee,0,.005),await _e(),oe()}}let te=()=>{let D=E().flujo;return!!D&&D.getAudioTracks()[0].getSettings().echoCancellation===!0},F=()=>J||R||!!i.oirme&&!S,
g=()=>{E().flujo&&i.modo!=="mesa"&&!te()&&!F()&&u(!0)};async function Y(D){if(J||E().ocupado)return;if(R){i.oirme=!1,p(),ve();return}i.oirme=!0,p(),J=!0,S=!1,$(),y();let oe="";try{if((!E().flujo||te())&&!await u(!!E().flujo))
return;oe=E().fase==="lista"?await Ne():j===We()||wt.test(H().t)?"bien":"aire"}finally{J=!1,y()}oe==="bien"?ye():oe==="bocina"?(S=!0,g(),D?U("Eso suena por la bocina. Conecta tus audífonos para oírte."):Ee("bocina")):oe===
"aire"?Ee("aire"):D||U("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function ye(){E().flujo&&(R=!0,S=!1,j=We(),sa=Ae=la=ha=0,me.length=0,b(ee,1,.04),y(),setTimeout(
y,1600))}function ve(){R=!1,ee&&b(ee,0,.008),y(),E().fase==="lista"&&g()}async function Ne(){for(let xe=0;xe<12&&!E().senal;xe++)await Xt(100);if(!E().senal)return"sordo";let D=E().crudo,oe=new Float32Array(D.frequencyBinCount),
ae=L.sampleRate/D.fftSize,Le=xo.map(xe=>Math.round(xe/ae)),Ie=L.currentTime+.14,Ve=[];D.smoothingTimeConstant=0,Le.forEach((xe,r)=>{let m=L.createOscillator(),A=L.createGain(),a=Ie+r*.17;m.frequency.value=xe*ae,A.gain.setValueAtTime(
0,a),A.gain.linearRampToValueAtTime(.13,a+.012),A.gain.setValueAtTime(.13,a+.09),A.gain.exponentialRampToValueAtTime(4e-4,a+.27),m.connect(A),A.connect(L.destination),m.start(a),m.stop(a+.3)});for(let xe=performance.now()+
1250;performance.now()<xe;await Xt(15))D.getFloatFrequencyData(oe),Ve.push({t:L.currentTime,nota:Le.map(r=>Math.max(oe[r-1],oe[r],oe[r+1])),lado:Le.map(r=>Math.max(oe[r-5],oe[r+5]))});if(Ve.length<20)return"sordo";let we=xe=>xe.
sort((r,m)=>r-m)[xe.length>>1],Me=i.fuga&&i.fuga.con===We()?Math.min(-40,i.fuga.db+8):-66,oa=0;f=-99;for(let xe=0;xe<.6;xe+=.015){let r=Le.map((m,A)=>{let a=Ie+A*.17+xe,o=Ve.filter(z=>z.t>=a+.02&&z.t<=a+.1),v=Ve.filter(z=>z.
t>=a-.075&&z.t<=a-.01);if(!o.length||!v.length)return 0;let T=we(o.map(z=>z.nota[A]));return T>Me&&T-we(o.map(z=>z.lado[A]))>8&&T-we(v.map(z=>z.nota[A]))>8?T:0}).filter(Boolean);r.length>oa&&(oa=r.length,f=Math.min(...r),
C=oa+" de 3, "+Math.round(f)+" dB, "+Math.round(xe*1e3)+" ms")}return oa||(C="ninguno"),oa>1?"bocina":"bien"}function Ee(D){let oe=()=>{ce(),i.oirme=!1,p()},ae=()=>{ce(),R&&(R=!1,b(ee,0,.008)),Y()},Le=()=>{ce(),S=!1,te()?
u(!0).then(ye):ye()},[Ie,Ve,we]={bocina:["Eso sonó por la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba o\
tra vez.</p>",[["Ahora no",oe],["Sí, son audífonos",()=>{i.fuga={con:We(),db:Math.round(f)},p(),Le()}],["Probar otra vez",ae,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al aire. Si tu voz sale por un\
a bocina, en la radio se oye un eco.</p>",[["Todavía no",()=>{oe(),g()}],["Sí, oírme",Le,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga\
 volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>'+(E().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",E().fase==="lista"?[["Cerrar",ce],["Probar",ae,"fuerte"]]:[["\
Entendido",ce,"fuerte"]]]}[D];re(Ie,Ve+(B()?'<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),we),t("sal\
ida")&&fa(t("salida"),()=>{(D!=="aire"||wt.test(H().t))&&ae()})}function ra(){P||(P=We()),R&&b(ee,0,.005)}function aa(){let D=P!==We();if(P="",_e(),!D){R&&b(ee,1,.05);return}let oe=R;R=!1,j="",S=!1,y(),E().fase==="lista"?
i.oirme&&E().flujo&&setTimeout(()=>{!R&&i.oirme&&Y(!0)},700):oe&&(U("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),S=!0,g())}let ke=new Float32Array(512),me=[],Ae=0,ue=0,sa=0,Xe=0,ta=0,ha=0,la=0;
function Ye(D){if(!R){me.length=0;return}let oe=E().crudo;oe.smoothingTimeConstant=0,oe.getFloatFrequencyData(ke);let ae=8,Le=1e-12,Ie=0;for(let Me=8;Me<420;Me++)Le+=Math.pow(10,ke[Me]/10),ke[Me]>ke[ae]&&(ae=Me);let Ve=10*
Math.log10(Le);if(sa){if(D-sa>150&&(ta=Math.min(ta,Ve)),D-sa<560)return;if(sa=0,me.length=0,Ae=-30,ta>Xe-10){ha=D+Math.min(9e4,4e3*Math.pow(3,la++)),b(ee,1,.05);return}R=!1,S=!0,j="",y(),U("Tu voz estaba saliendo por la \
bocina y la apagué. Conecta tus audífonos."),g();return}me.push(Ve),me.length>12&&me.shift(),Xe=me.reduce((Me,oa)=>Me+oa,0)/me.length;for(let Me=ae-2;Me<=ae+2;Me++)Ie+=Math.pow(10,ke[Me]/10);Ae=ke[ae]>-34&&Ie>.8*Le&&Math.
abs(ae-ue)<2?Ae+1:Math.min(Ae,0),ue=ae;let we=D>ha&&me.length===12&&Xe>-42&&Math.max(...me)-Math.min(...me)<8;(Ae>=4||we)&&(we||(Xe=Ve),sa=D,ta=0,b(ee,0,.004))}let Je=()=>qo.test(H().t)||!!L&&(L.baseLatency||0)+(L.outputLatency||
0)>.15;function ca(){let D=t("oirme"),oe=E();D.setAttribute("aria-checked",String(R)),D.dataset.prueba=String(J),He(D.querySelector("b"),J?"Un momento…":R?"Te estás oyendo":"Oírme en mis audífonos"),He(D.querySelector(
"small"),J?oe.fase==="lista"?"Suenan tres toques suaves":"Preparando el micrófono":R?oe.mudo?"Solo tú: los oyentes no te escuchan":Je()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música,\
 al momento"),t("oidos-mas").hidden=!R&&fe()===100,t("oido-no").hidden=!R}t("oirme").onclick=()=>Y(),t("oido-no").onclick=()=>Ee("nada"),t("voido").value=fe(),t("voido").oninput=D=>{i.volOido=Number(D.target.value),p(),q&&
b(q,i.volOido/100,.03)};let pa=null,Ze=null;return{conectar:De,leer:ge,por:ze,oye:()=>R,sinEco:F,alternar:Y,antes:ra,cambio:aa,vigilar:Ye,pintar:ca,revisar:_e,abierto:()=>{i.oirme&&!R&&E().fase==="lista"&&Y(!0)},cerrado:()=>{
R=!1,ee&&b(ee,0,.008)},_:()=>{h&&!pa&&(pa=L.createAnalyser(),pa.fftSize=2048,q.connect(pa),Ze=new Float32Array(2048));let D=0;if(pa){pa.getFloatTimeDomainData(Ze);for(let oe of Ze)D=Math.max(D,Math.abs(oe))}return{si:R,probando:J,
bocina:S,eco:te(),oye:D,medida:C,sale:H().n,salidas:x.map(oe=>oe.n)}}}}function Do(){let i=new DataView(new ArrayBuffer(160044)),p=($,b)=>{for(let re=0;re<b.length;re++)i.setUint8($+re,b.charCodeAt(re))};p(0,"RIFF"),i.setUint32(4,36+8e4*2,!0),p(8,"WAVEfmt "),i.setUint32(16,16,!0),i.setUint16(
20,1,!0),i.setUint16(22,1,!0),i.setUint32(24,8e3,!0),i.setUint32(28,16e3,!0),i.setUint16(32,2,!0),i.setUint16(34,16,!0),p(36,"data"),i.setUint32(40,8e4*2,!0);for(let $=0;$<8e4;$++)i.setInt16(44+$*2,Math.round(Math.random()*
2-1),!0);return new Blob([i.buffer],{type:"audio/wav"})}function Zt(t){let i=null,p=!1,$=null,b=0,re=0,ce=0,U=null,y="",u=!1;function E(){i||(i=new Audio(URL.createObjectURL(Do())),i.loop=!0,i.addEventListener("pause",()=>{
p&&setTimeout(()=>{p&&i.paused&&i.play().catch(()=>{})},250)})),p=!0,i.play().catch(()=>{}),h()}function L(){p=!1,i&&i.pause(),q(),U=null,u=!1,y="";let C=navigator.mediaSession;if(C)try{C.metadata=null,C.playbackState="n\
one",["play","pause","nexttrack"].forEach(f=>C.setActionHandler(f,null))}catch{}}function h(){let C=navigator.mediaSession;if(!C||!p)return;let f=t.yo(),x=f.cancion?"Suena «"+f.cancion.t+"»":f.mudo?"Micrófono cerrado":
"Tu micrófono está abierto";if(x!==y){y=x;try{C.metadata=new MediaMetadata({title:"Estás al aire",artist:x,album:"Avivando el Fuego Radio",artwork:[{src:f.cancion&&f.cancion.art||t.foto}]}),C.playbackState="playing",C.
setActionHandler("play",()=>t.mesa().alternar()),C.setActionHandler("pause",()=>{t.mesa().alternar(),i.play().catch(()=>{})}),C.setActionHandler("nexttrack",()=>t.mesa().otra())}catch{}}}function ee(){try{let C=URL.createObjectURL(
new Blob(["setInterval(function(){postMessage(0)},200)"],{type:"text/javascript"})),f=new Worker(C);f.onmessage=J,$=()=>{f.terminate(),URL.revokeObjectURL(C)}}catch{let f=setInterval(J,200);$=()=>clearInterval(f)}}let q=()=>{
$&&($(),$=null)};function R(){U={en:Date.now(),nada:0,canciones:[],fondo:"",fondoEn:0,cedida:!1},b=0,ce=Date.now(),u=!1,$||ee()}function J(){let C=Date.now(),f=t.yo();if(!U||!f.aire){q();return}t.mirar(),h();let x=Math.min(
C-ce,2e3);if(ce=C,!U.cedida){if(f.suena||f.voz){b=0,U.fondoEn&&!f.voz&&t.son().fondo()&&C-U.fondoEn>(window.AF_RATO||18e4)&&(U.cedida=!0,t.ceder(),t.son().pararFondo(.1));return}U.nada+=x,b=b||C,C-b>(t.movil?100:1500)&&C>
re&&S(C)}}function S(C){re=C+4e3,t.sinPrueba();let f=U.canciones.length<40&&t.mesa().seguirla();if(f){U.canciones[U.canciones.length-1]!==f.t&&U.canciones.push(f.t),re=C+1500;return}let x=U;t.son().acompana().then(fe=>{U!==
x||!fe||(U.fondo=fe.n,U.fondoEn=U.fondoEn||Date.now())},()=>{U===x&&!U.cedida&&t.yo().aire&&(U.cedida=!0,t.ceder())})}function j(){q();let C=U;if(U=null,!C)return null;if(C.cedida){let f=()=>{u=!!t.son().fondo(),t.retomar()};
t.son().acompana().then(f,f)}else u=!!C.fondo&&!!t.son().fondo();return C}function P(){u&&(u=!1,t.son().pararFondo(5))}return{sostener:E,soltar:L,rotular:h,sale:R,vuelve:j,habla:P,_:()=>({puesto:p,suena:!!i&&!i.paused,r:U,
sueltaFondo:u,dicho:y})}}var Kt=(t,i)=>`<section class="cb-marco" id="cb-p-${t}" data-marco="${t}" aria-label="${t==="guion"?"Guion":"Mensajes de los oyentes"}" aria-hidden="true"><div class="cb-marco-dice"><p>${i}</p><button type="button" class\
="cb-suave" data-otra-vez="${t}" hidden>Intentar otra vez</button></div></section>`,eo=()=>Kt("guion","Abriendo tu guion…"),ao=()=>Kt("mensajes","Abriendo los mensajes…");function to(t){let{$:i}=t,p={guion:null,mensajes:null},
$=!1,b=!1,re=0,ce=0,U=0,y="",u=0,E={guion:"tu guion",mensajes:"los mensajes"};function L(S){let j=p[S];if(j&&!j.fallo)return;let P=i("p-"+S),C=P.querySelector(".cb-marco-dice");j&&j.f.remove();let f=document.createElement(
"iframe"),x=p[S]={f,hola:!1,fallo:!1,t:0};f.title=S==="guion"?"Guion":"Mensajes de los oyentes",f.allow="clipboard-read; clipboard-write; fullscreen; screen-wake-lock",f.src=t.web+"/cabina/"+S+"?incrustado=cabina",C.hidden=
!1,C.firstChild.textContent="Abriendo "+E[S]+"…",C.lastChild.hidden=!0;let fe=()=>{x.hola||p[S]!==x||(x.fallo=!0,C.hidden=!1,C.firstChild.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo \
abrir "+E[S]+".",C.lastChild.hidden=!1)};x.t=setTimeout(()=>{x.cargo||fe()},15e3),f.onload=()=>{fetch(f.src,{mode:"no-cors",credentials:"omit"}).then(()=>{x.cargo=!0,x.fallo=!1,C.hidden=!0},()=>{clearTimeout(x.t),fe()})},
P.append(f)}let h=(S,j)=>{let P=p[S];if(P&&P.hola)try{P.f.contentWindow.postMessage(Object.assign({af:"cabina"},j),t.web)}catch{}};window.addEventListener("message",S=>{if(S.origin!==t.web||!S.data)return;let j=S.data.af,
P=p[j];if(!P||S.source!==P.f.contentWindow)return;let C=S.data;C.tipo==="hola"?(P.hola=!0,P.fallo=!1,clearTimeout(P.t),i("p-"+j).querySelector(".cb-marco-dice").hidden=!0,h(j,{tipo:"hola"}),h(j,ee()),h(j,{tipo:"visible",
si:t.seVe(j)})):j==="guion"&&C.tipo==="voz"?($=!!C.quiero,$&&h(j,{tipo:"voz",hablando:b})):j==="guion"&&C.tipo==="pantalla"?t.pantalla(!!C.completa):j==="mensajes"&&C.tipo==="sin-leer"?t.sinLeer(Math.max(0,Math.min(999,Number(
C.cuantos)||0))):j==="mensajes"&&C.tipo==="ir"&&C.parte==="guion"&&(L("guion"),t.ver("guion"))}),["guion","mensajes"].forEach(S=>{i("p-"+S).querySelector("[data-otra-vez]").onclick=()=>L(S)});let ee=()=>Object.assign({tipo:"\
estado"},t.yo());function q(){if(!p.guion&&!p.mensajes)return;let S=t.yo(),j=[S.alAire,S.desde,S.microfono,S.cancion].join("|"),P=Date.now();if(j===y&&!(S.cancion&&P-u>5e3))return;y=j,u=P;let C=ee();h("guion",C),h("mensa\
jes",C)}function R(S){if(!$)return;let j=Date.now();S?(re=re||j,ce=j):b||(re=0);let P=b;!b&&re&&j-re>=150?b=!0:b&&j-ce>=700&&(b=!1,re=0),(b!==P||b&&j-U>1e3)&&(U=j,h("guion",{tipo:"voz",hablando:b}))}function J(S){for(let j of[
"guion","mensajes"]){let P=S.includes(j),C=i("p-"+j);P&&L(j),C.dataset.si!==String(P)&&(C.dataset.si=String(P),C.setAttribute("aria-hidden",String(!P)),h(j,{tipo:"visible",si:P}))}}return{abrir:L,mostrar:J,estado:q,voz:R,
_:()=>({guion:!!p.guion,mensajes:!!p.mensajes,holaG:!!(p.guion&&p.guion.hola),holaM:!!(p.mensajes&&p.mensajes.hola),habla:b,quiereVoz:$})}}var Xa="audio/webm;codecs=opus",oo=[1e3,2e3,4e3,8e3,15e3],zo=600*1e3,no=1600,Po=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,je={mic:'<\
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
4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},io=t=>{t=Math.max(0,Math.floor(t));
let i=Math.floor(t/3600),p=Math.floor(t/60)%60,$=t%60;return(i?i+":":"")+String(p).padStart(2,"0")+":"+String($).padStart(2,"0")},Ro=t=>(t/1048576<10?(t/1048576).toFixed(1).replace(".",","):Math.round(t/1048576))+" MB",_o=(t,i)=>`\

<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${i.shortcode}" aria-label="Volver a la radio">${je.atras}</a>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Yt(je)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${je.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${je.atras}</button>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${bt}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button></di\
v>${Pt(je)}
        <div class="cb-mando">${vt}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${je.mic}Micrófono</button>
          <button type="button" data-ver="musica">${je.nota}Música</button>
          <button type="button" data-ver="sonidos">${je.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${je.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${je.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${je.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${je.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${je.
hojita}Guion</button></div>
${Rt(je)}
${eo()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${je.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed=\
"false">${je.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${_t(je)}
${Gt(je)}
${ao()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${je.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${je.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${je.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${je.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${It(je)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,Io=t=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
</dd></dl>`]});function ro({CFG:t,letras:i,donde:p,limpiarTitulo:$,movil:b}){let re=document.getElementById("webdj-original");re&&(re.hidden=!0);let ce=document.getElementById("footer");ce&&(ce.hidden=!0);let U=document.
createElement("div");U.innerHTML=_o(i,t).trim(),p.insertAdjacentElement("afterbegin",U.firstChild);let y=document.getElementById("cb"),u=e=>document.getElementById("cb-"+e),E={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{E=Object.assign(E,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in E&&(b?E.microfono=E.mic:E.mic&&E.vol>130&&(E.vol=100),delete E.mic);let L=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(E))}catch{}},h="lista",ee=!1,q=!1,R=!1,J=0,S=0,j=null,P=null,C=null,f=!1,x=0,fe=0,He=0,De=0,ge=0,H=!1,B=null,We=null,_e=!1,ze=null,fa=null,te=null,F=null,g,Y,ye,ve,Ne,Ee,ra,
aa,ke,me,Ae,ue=null,sa=null,Xe=!1,ta=!1,ha,la=E.microfono||"",Ye=0,Je=0,ca=!1,pa=!1,Ze="",D=0,oe=new Set,ae=new Float32Array(1024);function Le(){if(!F){F=new(window.AudioContext||window.webkitAudioContext);let e=I=>{let de=F.
createGain();return de.gain.value=I,de},s=()=>{let I=F.createDynamicsCompressor();return I.threshold.value=-3,I.knee.value=0,I.ratio.value=20,I.attack.value=.002,I.release.value=.2,I};g=e(1),Y=s(),ye=F.createMediaStreamDestination();
try{ye.channelCount=2}catch{}g.connect(Y),Y.connect(ye),ve=e(E.vol/100),aa=e(1),Ne=F.createBiquadFilter(),Ne.type="highpass",Ne.frequency.value=80,Ee=F.createDynamicsCompressor(),Ee.threshold.value=-26,Ee.knee.value=14,Ee.
ratio.value=3,Ee.attack.value=.005,Ee.release.value=.25,ke=F.createAnalyser(),ke.fftSize=1024,Ae=F.createAnalyser(),Ae.fftSize=256,Ae.smoothingTimeConstant=.72,ve.connect(ke),ve.connect(Ae);let c=Re.conectar({ctx:F,G:e,maestro:g});
ra=c.entra,c.sale.connect(aa),aa.connect(g);let w=P=ia.conectar({ctx:F,voz:c.oreja,G:e,limitador:s});c.sonidos.connect(w),Ie(),me=F.createAnalyser(),me.fftSize=512,Y.connect(me),Pe.conectar({ctx:F,maestro:g,casa:w,G:e});
let W=F.createConstantSource();W.offset.value=0,W.connect(g),W.start(),setTimeout(Re.son.preparar,b?600:1500)}return F.state!=="running"&&F.resume().catch(()=>{}),F}function Ie(){if(F){try{ve.disconnect(Ne)}catch{}try{ve.
disconnect(ra)}catch{}Ne.disconnect(),Ee.disconnect(),E.modo==="mesa"?ve.connect(ra):(ve.connect(Ne),Ne.connect(Ee),Ee.connect(ra))}}let Ve=(e,s,c=.02)=>{F&&e.gain.setTargetAtTime(s,F.currentTime,c)};async function we(e){
if(Xe)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return da("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;Xe=!0,Le(),Ge(),!ca&&!e&&da("Abrie\
ndo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let s=setTimeout(()=>{Xe=!1,Ge(),da("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abri\
rlo y entra otra vez.","mal")},9e3),c=E.modo!=="mesa",w={echoCancellation:c&&!ia.sinEco(),noiseSuppression:c,autoGainControl:c,channelCount:{ideal:c?1:2}};await A();let W=a();W?w.deviceId={exact:W.id}:la&&(w.deviceId={exact:la});
try{let I;try{I=await navigator.mediaDevices.getUserMedia({audio:w})}catch(ea){if(!w.deviceId||!/NotFound|Overconstrained/.test(ea.name))throw ea;la="",delete w.deviceId,I=await navigator.mediaDevices.getUserMedia({audio:w})}
!b&&!w.deviceId&&(await A(),W=a(),W&&xe(I.getAudioTracks()[0].label)!==W.n&&(I.getTracks().forEach(ea=>ea.stop()),I=await navigator.mediaDevices.getUserMedia({audio:Object.assign(w,{deviceId:{exact:W.id}})})));let de=v();
return Me(),ue=I,sa=F.createMediaStreamSource(I),sa.connect(ve),ha=F.createAnalyser(),ha.fftSize=1024,sa.connect(ha),Ye=Date.now(),Je=0,I.getAudioTracks()[0].addEventListener("ended",()=>{ue===I&&(Me(),ia.cerrado(),da("E\
l micrófono se desconectó. Conéctalo y toca el círculo.","mal"),Ge(),h!=="lista"&&oa())}),M=Date.now(),ne=-99,de!==v()&&(ta=!1),await o(),!0}catch(I){let de=I&&I.name;return da(de==="NotAllowedError"||de==="SecurityE\
rror"?b?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite\
 el micrófono y vuelve a intentar.":de==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":de==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"\
No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(s),Xe=!1,Ge()}}function Me(){if(sa){try{sa.disconnect()}catch{}sa=null}if(ue){let e=ue;ue=null,e.getTracks().forEach(
s=>s.stop())}}function oa(){setTimeout(()=>{!ue&&h!=="lista"&&we().then(e=>{e||oa()})},2500)}let xe=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,
"$1"),r=[],m=0;async function A(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}ia.leer(e),e=e.filter(c=>c.kind==="audioinput"&&c.label);let s=e.find(c=>c.deviceId==="default");r=e.filter(c=>c.deviceId&&
!/^(default|communications)$/.test(c.deviceId)).map(c=>({id:c.deviceId,n:xe(c.label),raro:Po.test(c.label),equipo:!!s&&s.label.endsWith(c.label)})),r.sort((c,w)=>c.raro-w.raro||w.equipo-c.equipo)}let a=()=>r.find(e=>e.id===
la)||(b?null:r[0])||null;async function o(){if(await A(),!r.length)return;let e=u("cual");e.textContent="";let s=(w,W)=>{let I=document.createElement("option");I.value=w,I.textContent=W,e.appendChild(I)};b&&s("","El de e\
ste equipo"),r.forEach(w=>s(w.id,w.n+(w.equipo?" (el de este equipo)":w.raro?" · programa, no micrófono":"")));let c=ue&&!b&&r.find(w=>w.n===v());e.value=(c||a()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.
addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{ia.antes(),clearTimeout(m),m=setTimeout(async()=>{await A(),await o(),ia.cambio()},250)});let v=()=>ue?xe(ue.getAudioTracks()[0].label):"",T=!1,
z=(e,s)=>{Ze=e,T=!!s,D=Date.now()+7e3,da(e,"ojo")};async function N(){if(ca||b||h!=="lista")return;ca=!0;let e=v(),s=la;oe.add(e),da(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let c=new Set([e]);for(let{id:w,
n:W}of r.slice())if(!(c.has(W)||!ue||h!=="lista")&&(c.add(W),la=w,!!await we())){for(let I=0;I<14&&!Je;I++)await new Promise(de=>setTimeout(de,100));if(Je){ca=!1,z(`«${e}» no da sonido, así que puse «${W}». Habla par\
a probarlo.`),ia.abierto();return}oe.add(W)}ue&&h==="lista"&&(la=s,await we()),ca=!1,pa=!0}let Z=0,ne=-99,M=0,O=0,_=0,le=0,X=0,se=()=>{ke.getFloatTimeDomainData(ae);let e=0,s=0;for(let c of ae){e+=c*c;let w=Math.abs(c);w>
s&&(s=w)}return s>.985&&(O=Date.now()),10*Math.log10(e/ae.length+1e-10)};function Ce(e){if(ue){ha.getFloatTimeDomainData(ae);for(let s of ae)if(s>1e-5||s<-1e-5){!Je&&E.microfono!==la&&(E.microfono=la,L()),Je=e;return}}}setInterval(
()=>{if(!F)return;let e=Date.now();if(h!=="lista"&&F.state!=="running"&&e-Z>1200&&(Z=e,ia.revisar(),F.resume().catch(()=>{}),da("El sonido se detuvo. Lo estoy encendiendo otra vez…","mal")),!ue){Pe.nivelar(!1),Re.son.nivelar(
!1),Oa.voz(!1),y.style.setProperty("--n",0);return}let s=se();Ce(e);let c=e-Math.max(Je,Ye);!Je&&c>1500&&!pa&&!ca&&!b&&h==="lista"&&N(),ne=Math.max(ne-1.1,s),s>-52&&(M=e),s>-38&&(_=e,ta=!0);let w=!f&&e-_<900;w&&!C&&Ra.habla(),
Pe.nivelar(w),Re.son.nivelar(w),Oa.voz(!f&&s>-38),ia.vigilar(e),y.style.setProperty("--n",Math.max(0,Math.min(1,(s+58)/46)).toFixed(2));let W=String(f&&h!=="lista"&&e-_<700);y.dataset.habla!==W&&(y.dataset.habla=W);let I=f&&
h==="aire"&&Ea<.01&&!Pe.cancion()&&!Pe.separador()&&!Re.son.suenan();I||(X=e),!(Ke||Xe||ca||e-le<700)&&(le=e,f?da(e<D&&T?Ze:Pe.cancion()?"Micrófono cerrado: solo se oye la música.":Re.son.fondo()?"Micrófono cerrado: so\
lo se oye el fondo.":I?"Micrófono cerrado y sin música: la radio está en silencio.":"Micrófono cerrado: los oyentes no te escuchan.",e-X>4e3?"mal":"ojo"):c>2500&&!(b&&Je)?da(Je?"No entra nada por el micrófono. Si no \
estás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.",
"mal"):e<D&&(T||!ta)?da(Ze,"ojo"):e-M>3500?da(h==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):e-
O<1800?da("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):ne<-34?da("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):h==="volviendo"?da("Tu micrófono está listo: en cuanto vuelv\
a la conexión te oyen.","ojo"):da(h==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let Te=u("fuego"),he=Te.getContext("2d"),Ue=new Uint8Array(128),Oe=window.matchMedia&&matchMedia(
"(prefers-reduced-motion: reduce)").matches,Fe=0,va=0,Ea=0,Ta=u("nivel"),ya=new Float32Array(72);function za(){let e=Te.clientWidth||260,s=Math.min(window.devicePixelRatio||1,2);Fe=e,Te.width=Te.height=Math.round(e*s),he.
setTransform(s,0,0,s,0,0)}function xa(e){if(requestAnimationFrame(xa),document.hidden||e-va<32)return;va=e,(!Fe||Te.clientWidth!==Fe)&&za();let s=Fe/2,c=Fe*.315,w=!!(F&&ue),W=h==="aire";w&&Ae.getByteFrequencyData(Ue),he.
clearRect(0,0,Fe,Fe),he.lineCap="round";for(let I=0;I<72;I++){let de=Math.abs((I+36)%72-36)/36,Be=w?Math.pow(Ue[2+Math.floor(de*58)]/255,1.5):0,ea=Oe?.05:.05+.035*Math.sin(e/700+I*.7);ya[I]+=(Math.max(Be,ea)-ya[I])*.38;let La=I/
72*Math.PI*2+Math.PI/2,$e=3+ya[I]*Fe*.15,Da=Math.cos(La),Lt=Math.sin(La);he.strokeStyle=f?"rgba(180,160,200,.35)":`hsla(${8+ya[I]*42},100%,${46+ya[I]*24}%,${w?.95:.4})`,he.lineWidth=Fe*.0135,he.beginPath(),he.moveTo(s+Da*
c,s+Lt*c),he.lineTo(s+Da*(c+$e),s+Lt*(c+$e)),he.stroke()}if(F){me.getFloatTimeDomainData(ae);let I=0;for(let de=0;de<512;de++){let Be=Math.abs(ae[de]);Be>I&&(I=Be)}Ea=Math.max(I,Ea*.9),Ta.style.transform=`scaleX(${Math.min(
1,Math.pow(Ea,.6)).toFixed(3)})`}if(W){let I=.5+.5*Math.sin(e/420);he.strokeStyle=`rgba(255,70,20,${.25+I*.35})`,he.lineWidth=2,he.beginPath(),he.arc(s,s,c-5,0,7),he.stroke()}}requestAnimationFrame(xa);let Ke=null,na=null,
qa=e=>y.querySelectorAll("[data-grabarme]").forEach(s=>ua(s,e));function Qe(){if(Ke||h!=="lista")return;if(na){na.pause(),na=null,Ge();return}if(!ue||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(Xa)?Xa:
"",s=new MediaRecorder(ye.stream,e?{mimeType:e}:{}),c=[];Ke=s;let w=6,W=()=>{qa(w?"Habla ahora… "+w:"Un momento…"),da("Grabando tu prueba. Solo la oyes tú.","bien"),w-- >0?setTimeout(W,1e3):s.stop()};s.ondataavailable=
I=>{I.data.size&&c.push(I.data)},s.onstop=()=>{Ke=null;let I=URL.createObjectURL(new Blob(c,{type:s.mimeType})),de=new Audio(I);na=de,ia.por(de),de.onended=de.onpause=()=>{URL.revokeObjectURL(I),na===de&&(na=null),Ge()},
de.play().catch(()=>{na=null,Ge()}),Ge()},s.start(),W()}let Sa=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+t.shortcode+"/",qe=(e,s)=>JSON.stringify({type:"hello",data:{mime:Xa,user:e.u,password:e.
p,audio:{channels:2,bitrate:s}}});function n(e,s){let c=String(e&&e.reason||"");return/auth/i.test(c)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(c)?{clave:!0,
t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(c)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:
{t:s?"La emisora cortó la conexión"+(c?" («"+c+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let l=()=>{let e=u("usuario").value.trim(),s=u("clave").value;
return e&&s?{u:e,p:s}:null};function d(){let e=l();if(!e)return Ga("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let s=u("comprobar");return s.disabled=!0,s.textContent="Comprobando…",Ga(""),new Promise(
c=>{let w=!1,W=!1,I=0,de=(ea,La,$e)=>{W||(W=!0,clearTimeout(I),s.disabled=!1,s.textContent="Comprobar la clave",_e=ea,Ga(La,$e),ea&&k(e),Ge(),c(ea))},Be;try{Be=new WebSocket(Sa(),"webcast")}catch{de(!1,"No se pudo llegar\
 a la emisora.","mal");return}I=setTimeout(()=>{try{Be.close()}catch{}de(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Be.onopen=()=>{w=!0,Be.send(qe(e,128)),setTimeout(()=>{Be.readyState===1&&(de(!0,"Clav\
e correcta. No salió nada al aire.","bien"),Be.close(1e3))},no)},Be.onclose=ea=>{let La=n(ea,w);de(!1,La.t,"mal")}})}function k(e){if(E.usuario=e.u,L(),_e=!0,window.PasswordCredential&&navigator.credentials)try{navigator.
credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function G(){if(h!=="lista")return Ha();if(Ca(""),!window.MediaRecorder||!MediaRecorder.
isTypeSupported(Xa))return Ca(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en C\
hrome.");if(Le(),!u("titulo").value.trim())return Ca("Ponle nombre a tu programa.","titulo");if(!l())return Ca("Falta tu clave de locutor.",u("usuario").value.trim()?"clave":"usuario");Ra.sostener();let e=s=>(Ra.soltar(),
Ca(s));if(!ue){if(!await we())return e("Primero hay que abrir el micrófono.");ia.abierto()}if(na&&na.pause(),ze&&ze.live&&ze.live.is_live&&(await Qa(),ze&&ze.live&&ze.live.is_live))return e("Ahora mismo hay alguien al a\
ire. Si eras tú, espera medio minuto y vuelve a tocar.");Ia(q),ta||f?Se():ie()}function V(){Ia(!1),q&&ue&&(Me(),ia.cerrado())}function ie(){let e=0,s=c=>()=>{clearInterval(e),ja(),c()};Wa("Di unas palabras","<p>Todavía \
no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",s(()=>Ca("Elige otro micrófono y habla para probarlo.","cual"))],["Salir a\
sí",s(Se)]]),e=setInterval(()=>{u("hoja").hidden?clearInterval(e):ta&&s(Se)()},150)}let pe=0;function Se(){let e=f?5:3;h="conectando",Pe.cerrar(),_a("mic"),Ge(),window.scrollTo(0,0);let s=()=>Wa("Sales al aire en",`<p c\
lass="cb-cuenta" id="cb-cuenta">${e+1}</p><p>${f?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(f?[["Abrir mi m\
icrófono",()=>{q=!1,Ia(!1),s()}]]:[]).concat([["Todavía no",()=>{clearTimeout(pe),Ra.soltar(),h="lista",V(),ja(),Ge()}]]));s();let c=()=>{let w=u("cuenta");if(w&&(w.textContent=e),e-- >0){pe=setTimeout(c,1e3);return}Ka=
u("mic"),ja(),We=l(),x=0,fe=0,He=0,ge=0,H=!1,ba()};c()}function ba(){clearTimeout(De),De=0;let e=Number(E.kbps)||128,s={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};B=s,Ge();try{s.ws=new WebSocket(Sa(),"webcast")}catch{
return ma(s,null)}let c=setTimeout(()=>{if(!s.abierto){try{s.ws.close()}catch{}ma(s,null)}},12e3);s.ws.onopen=()=>{if(clearTimeout(c),s.abierto=!0,B!==s){s.ws.close(1e3);return}s.ws.send(qe(We,e)),s.rec=new MediaRecorder(
ye.stream,{mimeType:Xa,audioBitsPerSecond:e*1e3}),s.rec.ondataavailable=w=>{w.data.size&&s.ws.readyState===1&&s.ws.send(w.data)},s.rec.start(1e3),setTimeout(()=>{B===s&&s.ws.readyState===1&&wa(s)},no)},s.ws.onclose=w=>{clearTimeout(
c),ma(s,w)}}function wa(e){e.seguro=!0;let s=h==="volviendo";if(h="aire",He=0,x||(x=Date.now()),k(We),Ga(""),K(),!s){at(),ga();try{history.pushState({afCabina:1},"")}catch{}}Et(),Pe.alDia(),Ge(),setTimeout(Qa,4e3),Re.son.
alistarFondo()}function ma(e,s){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{e.rec.stop()}catch{}if(B!==e||(B=null,ee))return;let c=n(s,e.abierto);if(!x||c.clave){Ua(!!x?c.t:""),c.clave&&(_e=!1,Ga(c.t,
"mal")),Ca(c.t,c.clave?"clave":"");return}if(C&&(C.cayo=!0),h="volviendo",H=!1,He||(He=Date.now(),fe=0),Date.now()-He>zo&&!C){Ua("Se perdió la conexión y no se pudo volver.");return}De=setTimeout(ba,oo[Math.min(fe++,oo.
length-1)]),Ge()}window.addEventListener("online",()=>{h==="volviendo"&&!B&&!ee&&(clearTimeout(De),ba())});function ka(){clearTimeout(De),De=0;let e=B;if(B=null,ee=!0,He=0,h="volviendo",H=!1,e){if(e.fin=!0,e.rec&&e.rec.state!==
"inactive")try{e.rec.stop()}catch{}try{e.ws.close(1e3)}catch{}}Ge()}function Aa(){ee=!1,fe=0,Ia(!0),ba()}function Ha(){if(h==="conectando"){Ua("");return}Wa("¿Terminar la transmisión?","<p>La radio sigue sola con su pr\
ogramación.</p>",[["Seguir al aire",ja],["Sí, terminar",()=>{ja(),Ve(g,0,.25),setTimeout(()=>{Ua("fin"),Ve(g,1)},900)},"fuerte"]])}function Ua(e){clearTimeout(De),clearTimeout(pe),De=0;let s=x?(Date.now()-x)/1e3:0,c=B;
if(B=null,We=null,c){if(c.fin=!0,c.rec&&c.rec.state!=="inactive")try{c.rec.stop()}catch{}try{c.ws.close(1e3)}catch{}}ee=!1,Ra.soltar(),h="lista",x=0,s&&(q=!1),V(),s&&(Pe.callar(),Re.acabo()),fa&&(fa.release().catch(()=>{}),
fa=null);let w=Ya();try{history.state&&history.state.afCabina&&history.back()}catch{}Ge(),Qa(),s&&w.then(W=>{te=W,Wa(e==="fin"?"Programa terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya\
 sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${io(s)}</dd>${ge?`<dt>Máximo de oyentes</dt><dd>${ge}</dd>`:""}${W?`<dt>Tu copia</dt><dd>${Ro(W.peso)}</dd>`:""}</dl>`,(W?[["Descargar la copia",
()=>{let I=document.createElement("a");I.href=W.url,I.download=W.nombre,document.body.appendChild(I),I.click(),I.remove()},"queda"]]:[]).concat([["Listo",ja,"fuerte"]]))})}let Fa=null,$a="",Na=0,Q=e=>{$a=e.title+"|"+e.artist,
Na=0,B&&B.ws&&B.ws.readyState===1&&B.ws.send(JSON.stringify({type:"metadata",data:e}))};function K(){let e=u("titulo").value.trim(),s=u("habla").value.trim();E.titulo=e,E.habla=s,L(),Fa={title:e||"En vivo",artist:s||t.station},
Q(Fa)}function be(){if(h!=="aire"||!Fa)return;let e=E.anuncia!==!1&&f&&Pe.cancion(),s=e?{title:e.t,artist:e.f?t.station:e.a||t.station}:Fa;s.title+"|"+s.artist===$a?Na=0:Na?Date.now()-Na>1400&&Q(s):Na=Date.now()}function ga(){
let e=u("titulo").value.trim(),s=u("habla").value.trim();e&&(E.recientes=[{t:e,h:s}].concat((E.recientes||[]).filter(c=>c.t!==e)).slice(0,5),L(),Va())}function Va(){let e=u("recientes"),s=(E.recientes||[]).filter(c=>c.t!==
u("titulo").value.trim());e.textContent="",e.hidden=!s.length||h!=="lista",s.forEach(c=>{let w=document.createElement("button");w.type="button",w.textContent=c.t,w.onclick=()=>{u("titulo").value=c.t,u("habla").value=c.h||
"",E.titulo=c.t,E.habla=c.h||"",L(),Va()},e.appendChild(w)})}let Ma=null;function at(){if(E.copia)try{let e=new MediaRecorder(ye.stream,{mimeType:Xa,audioBitsPerSecond:128e3}),s=[];e.ondataavailable=c=>{c.data.size&&s.push(
c.data)},e.start(5e3),Ma={r:e,partes:s,t:u("titulo").value.trim(),d:new Date}}catch{Ma=null}}function Ya(){let e=Ma;return Ma=null,e?(te&&(URL.revokeObjectURL(te.url),te=null),new Promise(s=>{let c=()=>{let w=new Blob(e.
partes,{type:"audio/webm"}),W=e.d,I=de=>String(de).padStart(2,"0");s(w.size?{url:URL.createObjectURL(w),peso:w.size,nombre:(e.t||"Programa").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+W.getFullYear()+"-"+I(W.getMonth()+1)+
"-"+I(W.getDate())+" "+I(W.getHours())+"."+I(W.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")c();else{e.r.onstop=c;try{e.r.stop()}catch{c()}}})):Promise.resolve(null)}let Pa=0,Ja=0;function Qa(){return clearTimeout(
Pa),fetch("/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{ze=e,Ja=Date.now();let s=e.listeners&&e.listeners.current||0,c=!!(e.live&&e.live.is_live);h==="aire"&&(ge=Math.
max(ge,s),c&&(H=!0)),u("oyentes").innerHTML=je.gente+" "+s+(s===1?" oyente":" oyentes"),u("oyentes").hidden=!1,tt()}).catch(()=>{ze=null,tt()}).then(()=>{Pa=setTimeout(Qa,h==="aire"&&!H?4e3:12e3)})}function tt(){let e=ze&&
ze.now_playing&&ze.now_playing.song,s=u("suena");if(h==="aire")s.textContent=H?b?"Estás en toda la radio. Si sales de aquí, tu música sigue.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te o\
irán en unos segundos.";else if(h==="volviendo")s.textContent=ee?"Suena la programación. Al volver entras otra vez.":"Se cortó la conexión. Volviendo a entrar sola…";else if(h==="conectando")s.textContent="Entrando\
 a la emisora…";else if(!ze)s.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(ze.live&&ze.live.is_live)s.textContent="Ahora mismo hay algui\
en al aire: "+($(e&&e.title)||"programa en vivo");else{let c=Math.round((ze.now_playing&&ze.now_playing.remaining||0)-(Date.now()-Ja)/1e3);ua(s,"En la radio suena "+($(e&&e.title)||"la programación")+(c>0?" · le quedan "+
Math.floor(c/60)+":"+String(c%60).padStart(2,"0"):""))}}async function Et(){try{navigator.wakeLock&&h!=="lista"&&!fa&&(fa=await navigator.wakeLock.request("screen"),fa.addEventListener("release",()=>{fa=null}))}catch{}}document.
addEventListener("visibilitychange",()=>{if(document.hidden){(h==="aire"||h==="volviendo")&&F&&(C={en:Date.now(),reloj:F.currentTime,cayo:!1},Ra.sale());return}let e=C;C=null,Et(),F&&F.state!=="running"&&F.resume().catch(
()=>{}),h==="lista"?Qa():e&&lo(e)});let so=e=>e<60?Math.round(e)+" segundos":Math.floor(e/60)+" min "+Math.round(e%60)+" s";function lo(e){let s=(Date.now()-e.en)/1e3,c=Ra.vuelve()||{canciones:[],nada:0},w=s-(F.currentTime-
e.reloj),W=c.canciones,I="la radio siguió con su programación.";if(ue&&!f&&setTimeout(()=>{h!=="lista"&&ue&&!document.hidden&&Date.now()-Je>1200&&we(!0)},1300),c.cedida){nt("Volviste al aire"+(Re.son.fondo()?" con un f\
ondo suave":"")+". Mientras no estabas, "+I+" Abre tu micrófono para hablar.",!0);return}if(e.cayo){nt((h==="aire"?"Estás otra vez al aire.":"Entrando otra vez al aire.")+" Se fue la conexión un momento y "+I,!0);return}
if(w>7){nt("Sigues al aire. Tu teléfono detuvo la Cabina "+so(w)+" y en ese rato "+I,!0);return}s<3||!b&&!W.length&&!c.fondo&&!e.cerro||nt("Sigues al aire. "+(W.length?"Mientras no estabas siguió tu música: «"+W[W.length-
1]+"».":c.fondo?"Mientras no estabas sonó un fondo suave. Se va cuando hables.":"Nada se cortó.")+(f?" Tu micrófono está cerrado.":""),!0)}window.addEventListener("beforeunload",e=>{(h==="aire"||h==="volviendo")&&(e.
preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(!Pe.atras()&&(h==="aire"||h==="volviendo")){try{history.pushState({afCabina:1},"")}catch{}Ha()}});let Pe=Nt({$:u,I:je,CFG:t,O:E,recordar:L,motor:Le,
limpiarTitulo:$,movil:b,tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!u("hoja").hidden),ver:e=>_a(e),alAire:()=>h!=="lista",hablaLuego:()=>R&&ut(),sinFonos:()=>h!=="lista"&&!!ue&&!f&&!ia.oye(),sinMusica:()=>bo(),
empieza:()=>Re.son.pararFondo()}),Tt=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}},ia=Jt({$:u,O:E,recordar:L,motor:Le,suave:Ve,hoja:Wa,cerrarHoja:ja,abrirMic:we,avisar:e=>z(e,!0),pintar:()=>Ge(),yo:()=>({fase:h,
mudo:f,flujo:ue,crudo:ha,senal:Je,mics:r,ocupado:!!Ke||Xe||ca})}),Re=Wt({$:u,O:E,recordar:L,motor:Le,movil:b,mesa:()=>Pe,pintar:()=>Ge(),yo:()=>({aire:h!=="lista",abierto:!!ue,oye:ia.oye()})}),Ra=Zt({movil:b,foto:t.logo,
mirar:()=>Ce(Date.now()),mesa:()=>Pe,son:()=>Re.son,sinPrueba:()=>Re.dejarPrueba(),ceder:ka,retomar:Aa,yo:()=>({aire:h==="aire"||h==="volviendo",mudo:f,voz:!!ue&&!f&&F.state==="running"&&Date.now()-Je<(document.hidden?400:
700),suena:!!Pe.cancion()||!!Pe.separador()||Re.son.suenan()>0,cancion:Pe.cancion()})}),co=window.AF_WEB||t.webOrigin,Oa=to({$:u,web:co,ver:e=>_a(e),seVe:e=>(window.innerWidth<900?y.dataset.vista:e==="guion"?y.dataset.centro:
y.dataset.derecha)===e,sinLeer:uo,pantalla:e=>{y.dataset.pantalla=String(e),ot()},yo:()=>{let e=Pe.cancion(),s=Pe.queda();return{alAire:h==="aire"||h==="volviendo",desde:x||null,microfono:ue?f?"cerrado":"abierto":"apagad\
o",cancion:e?e.t:null,quedan:e&&s?Math.round(s):null}}});function uo(e){st=e,y.querySelectorAll(".cb-cuantos").forEach(s=>{s.hidden=!e,ua(s,e>99?"99+":String(e))}),u("ver-mens").setAttribute("aria-label",e?"Mensajes, "+e+
" sin leer":"Mensajes"),Mt()}let st=0,ua=(e,s)=>{e.textContent!==s&&(e.textContent=s)};function da(e,s){let c=u("dice");ua(c,e),c.dataset.tono=s||""}function Ga(e,s){let c=u("entrada-dice");c.hidden=!e,ua(c,e),c.dataset.
tono=s||""}let fo={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},St={efectos:"sonidos",voz:"sonidos",separadores:"sonidos",programa:"mic"},lt="efectos";function _a(e){e==="sonidos"?e=lt:St[e]===
"sonidos"&&(lt=e);let s=St[e]||e;e==="guion"||e==="musica"?Za("centro",e):(e==="mensajes"||s==="sonidos")&&Za("derecha",e==="mensajes"?e:"sonidos"),y.dataset.vista!==e&&(y.dataset.vista=e,y.querySelectorAll("[data-ver]").
forEach(c=>{c.dataset.ver===s?c.setAttribute("aria-current","page"):c.removeAttribute("aria-current")}),window.innerWidth<900&&window.scrollTo(0,0)),y.querySelectorAll(".cb-lados button").forEach(c=>c.setAttribute("aria-\
pressed",String(c.dataset.lado===lt))),e==="separadores"&&Pe.precargar(),e==="efectos"&&(Le(),Re.son.preparar()),ct()}function Za(e,s){y.dataset[e]=s,y.querySelectorAll("[data-"+e+"]").forEach(c=>{c!==y&&c.setAttribute("\
aria-pressed",String(c.dataset[e]===s))}),ct()}let ct=()=>{Oa.mostrar(window.innerWidth<900?[y.dataset.vista]:[y.dataset.centro,y.dataset.derecha]),ot()};function ot(){let e=window.visualViewport,s=window.innerHeight,c=window.
innerWidth<900&&!!e&&e.scale<1.1&&s-e.height>130&&["guion","mensajes"].includes(y.dataset.vista);y.dataset.teclado=String(c);let w=c?e.offsetTop:y.querySelector(".cb-alto").getBoundingClientRect().bottom+window.scrollY,W=c?
s-e.offsetTop-e.height:s-y.querySelector(".cb-mando").parentNode.getBoundingClientRect().top;y.style.setProperty("--arriba",Math.round(y.dataset.pantalla==="true"&&!c?0:w)+"px"),y.style.setProperty("--abajo",Math.round(Math.
max(0,W))+"px")}function Ca(e,s){let c=u("falta");if(c.hidden=!e,c.dataset.bien="false",ua(c,e),s){_a(fo[s]);let w=u(s);w.scrollIntoView({block:"center",behavior:Oe?"auto":"smooth"}),setTimeout(()=>w.focus({preventScroll:!0}),
Oe?0:350)}}let At=0;function nt(e,s){Ca(e),u("falta").dataset.bien=String(s),clearTimeout(At),At=setTimeout(()=>{u("falta").textContent===e&&Ca("")},s?8e3:25e3)}let Ka=null;function Wa(e,s,c){u("hoja").hidden&&(Ka=document.
activeElement),u("hoja-t").textContent=e,u("hoja-c").innerHTML=s;let w=u("hoja-b");w.textContent="",(c||[["Entendido",ja,"fuerte"]]).forEach(([W,I,de])=>{let Be=document.createElement("button");Be.type="button",Be.textContent=
W,Be.className=de==="fuerte"?"cb-fuerte":"cb-suave",Be.onclick=I,w.appendChild(Be)}),u("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),w.lastChild.focus({preventScroll:!0})}function ja(){u("hoja").hidden=
!0,document.documentElement.classList.toggle("cb-tapado",Pe.abierta()),Ka&&Ka.focus&&Ka.focus({preventScroll:!0})}function Ge(){let e=h==="aire",s=e||h==="volviendo";y.dataset.fase=h,y.dataset.mic=ue?f?"mudo":"abierto":"\
cerrado",document.documentElement.classList.toggle("cb-vivo",s),ua(u("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[h]),u("reloj").hidden=!s;let c=u("mic");c.querySelector(
".cb-i").innerHTML=(ue?f:q)?je.micno:je.mic;let w=Xe?"Abriendo…":ue?s?f?"Hablar":"Silenciar":"Cerrar":q?"Abrir micrófono":"Probar micrófono";ua(c.querySelector("b"),w),u("prueba").hidden=!ue||h!=="lista",u("listos").
hidden=h!=="lista",ua(u("m-donde"),s?"Sale al aire":"Fuera del aire solo la oyes tú"),u("m-donde").classList.toggle("cb-sale",s),Ke||qa(na?"Parar la prueba":"Grabar 6 segundos y oírme");let W=u("aire");W.classList.toggle(
"cb-fin",h!=="lista"),ua(W.querySelector("b"),h==="lista"?"Salir al aire":h==="conectando"?"Cancelar":"Terminar"),ua(W.querySelector("small"),h==="lista"?"Te escucharán en toda la radio":h==="conectando"?"Todavía no te \
oyen":"La radio sigue con su programación"),u("cambiar").hidden=!e,u("p-entrada").hidden=s,u("entrada-bien").hidden=!_e,["kbps","copia"].forEach(Be=>{u(Be).disabled=s}),y.querySelectorAll("[data-modo]").forEach(Be=>Be.setAttribute(
"aria-pressed",String(Be.dataset.modo===E.modo))),Va(),tt(),ia.pintar(),Re.pintar(),et(),Mt();let I=u("titulo").value.trim(),de=u("habla").value.trim();ua(u("a-prog"),I?[I,de].filter(Boolean).join(" · "):"Nombre, quién \
habla y tu clave"),Oa.estado()}let Mt=()=>{let e=(st?"("+st+") ":"")+(h==="aire"||h==="volviendo"?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio");document.title!==e&&(document.title=e)};function et(){let e=mo(),
s=e!=null&&e<=10;if(s){if(S||(S=Date.now(),Tt([60,80,60])),e<=3.6&&vo(e),J&&Date.now()>=J){Ct();return}}else S&&(S=0,kt());y.querySelectorAll("[data-abre]").forEach($e=>{$e.hidden=!s,s&&ua($e.firstChild,"Tu micrófono se \
abre en "+Math.max(1,Math.ceil(e)))});let c=h==="aire"||h==="volviendo",w=Pe.queda(),W=f&&(w>0||!!Pe.cancion());y.querySelectorAll("[data-llave]").forEach($e=>{$e.hidden=!c;let Da=String(f);$e.dataset.cerrado!==Da&&($e.dataset.
cerrado=Da,$e.firstChild.innerHTML=f?je.micno:je.mic),ua($e.querySelector("b"),f?"Micrófono cerrado":"Te oyen"),ua($e.querySelector("small"),f?"Toca para hablar":"Toca para silenciar tu voz")});let I=u("alfin"),de=u("vo\
z-on"),Be=Re.activa();if(de.hidden=Be==="natural"||Be==="locutor",I.hidden=!c||!f||s||!(W||R),I.setAttribute("aria-pressed",String(R)),ua(I,(R?"Hablas al terminar":"Hablar al terminar")+(de.hidden?" la canción":"")+(R&&
w?" · "+Math.floor(w/60)+":"+String(Math.floor(w%60)).padStart(2,"0"):"")),!de.hidden){let $e=Re.nombre(),Da=/^voz/i.test($e)?$e:"Voz: "+$e;de.dataset.t!==Da&&(de.dataset.t=Da,de.innerHTML=Da+je.quitar,de.setAttribute("\
aria-label",Da+". Quitar el efecto"))}let ea=u("son-on"),La=Re.son.fondo();if(ea.hidden=!La&&!Re.son.largo(),!ea.hidden){let $e=La?"Fondo: "+La.n:"Parar sonidos";ea.dataset.t!==$e&&(ea.dataset.t=$e,ea.innerHTML=$e+je.quitar,
ea.setAttribute("aria-label",La?$e+". Quitar":$e))}u("chips").hidden=I.hidden&&de.hidden&&ea.hidden,y.dataset.extra=String(Math.min(2,(s?2:+!u("chips").hidden)+ +!u("mini").hidden))}setInterval(()=>{et(),Oa.estado();let e=new Date;
if(ua(u("hora"),(e.getHours()%12||12)+":"+String(e.getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m.":" p. m.")),be(),h==="lista"&&(tt(),po()),x){let w=io((Date.now()-x)/1e3);ua(u("reloj"),w),ua(u("vivito"),w)}let s=u(
"senal"),c=B&&B.ws?B.ws.bufferedAmount:0;if(s.hidden=h!=="aire",h==="aire"){let w=c>E.kbps*125*4;ua(s,w?"Internet lento: puede cortarse":"Conexión buena"),s.dataset.tono=w?"mal":"bien"}},500);function po(){let e=!!u("cl\
ave").value;try{e=e||u("clave").matches(":-webkit-autofill")}catch{}let s={mic:!!ue&&ta||q,titulo:!!u("titulo").value.trim(),clave:_e||e&&!!u("usuario").value.trim()};y.querySelectorAll("[data-ir]").forEach(c=>{let w=String(
s[c.dataset.ir]);c.dataset.si!==w&&(c.dataset.si=w,c.setAttribute("aria-label",c.textContent+(s[c.dataset.ir]?": listo":": falta")))})}function Ia(e){R=!1,J=S=0,kt(),f=e,F&&Ve(aa,e?0:1,.012),le=0,Pe.alDia(),Ge()}let ut=()=>!document.
hidden||ia.oye(),mo=()=>{if(!R||!f||!ut())return null;if(J)return Math.max(0,(J-Date.now())/1e3);let e=Pe.queda();return e>0?e:null};function Ct(){Ia(!1),z("Tu micrófono está abierto: ya te oyen.",!0),Tt([220])}function bo(){
if(R){if(!ut()){R=!1,C&&(C.cerro=!0),et();return}S&&Date.now()-S>3500?Ct():(J=Date.now()+5e3,S=S||Date.now(),et())}}function kt(){if(j){try{j.disconnect()}catch{}j=null}}function vo(e){j||!P||!ia.oye()||(j=F.createGain(),
j.gain.value=.14,j.connect(P),[3,2,1].forEach(s=>{let c=F.currentTime+e-s;if(c<F.currentTime)return;let w=F.createOscillator(),W=F.createGain();w.frequency.value=s>1?880:1320,W.gain.setValueAtTime(0,c),W.gain.linearRampToValueAtTime(
1,c+.01),W.gain.exponentialRampToValueAtTime(.001,c+.16),w.connect(W),W.connect(j),w.start(c),w.stop(c+.18)}))}y.querySelectorAll("[data-abre-ya]").forEach(e=>{e.onclick=()=>Ia(!1)}),y.querySelectorAll("[data-abre-no]").
forEach(e=>{e.onclick=()=>{Ia(!0),z("Tu micrófono sigue cerrado. Ábrelo cuando quieras.",!0)}});let dt=()=>{ue?Ia(!f):u("mic").click()};if(y.querySelectorAll("[data-llave]").forEach(e=>{e.onclick=dt}),u("alfin").onclick=
()=>{R=!R,Pe.alDia(),et()},u("voz-on").onclick=()=>Re.quitar(),u("son-on").onclick=()=>{Re.son.largo()&&!Re.son.fondo()?Re.son.pararTodo():Re.son.pararFondo()},u("e-probar").onclick=()=>Qe(),u("mic").onclick=async()=>{if(!ue){
await we()&&(q=!1,Ge(),da("Habla para probar: el fuego se mueve con tu voz.","bien"),ia.abierto());return}if(h==="lista"){Me(),ia.cerrado(),q=!0,da("Micrófono cerrado: si sales así, no te oyen."),Ge();return}dt()},u("a\
ire").onclick=G,u("grabarme").onclick=Qe,u("entrada").addEventListener("submit",e=>{e.preventDefault(),d()}),u("ver").onclick=e=>{let s=u("clave"),c=s.type==="password";s.type=c?"text":"password",e.currentTarget.setAttribute(
"aria-pressed",String(c)),e.currentTarget.setAttribute("aria-label",c?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>u(e).addEventListener("input",()=>{_e=!1,u("entrada-bien").hidden=!0,Ga(e==="us\
uario"&&/@/.test(u("usuario").value)?"Ese parece el usuario del panel. Aquí va el de locutor.":"","ojo"),Ca("")})),u("titulo").addEventListener("input",()=>{E.titulo=u("titulo").value,L(),Ca(""),Va()}),u("habla").addEventListener(
"input",()=>{E.habla=u("habla").value,L()}),u("cambiar").onclick=()=>{K(),ga();let e=u("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},1800)},u("cual").onchange=e=>{la=
e.target.value,D=0,pa=oe.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),ue&&we()},y.querySelectorAll("[data-modo]").forEach(e=>{e.onclick=()=>{E.modo=e.dataset.
modo,L(),Ie(),Ge(),ue&&we()}}),u("vol").oninput=e=>{E.vol=Number(e.target.value),L(),F&&Ve(ve,E.vol/100)},u("kbps").onchange=e=>{E.kbps=Number(e.target.value),L()},u("copia").onchange=e=>{E.copia=e.target.checked,L()},u(
"anuncia").onchange=e=>{E.anuncia=e.target.checked,L()},y.querySelectorAll("[data-ver]").forEach(e=>{e.onclick=()=>_a(e.dataset.ver)}),y.querySelectorAll(".cb-lados button").forEach(e=>{e.onclick=()=>_a(e.dataset.lado)}),
["centro","derecha"].forEach(e=>y.querySelectorAll(".cb-pest [data-"+e+"]").forEach(s=>{s.onclick=()=>Za(e,s.dataset[e])})),y.querySelector(".cb-alto a").addEventListener("click",e=>{window.innerWidth<900&&y.dataset.vista===
"programa"&&(e.preventDefault(),_a("mic"))}),window.ResizeObserver){let e=new ResizeObserver(ot);e.observe(y.querySelector(".cb-barra")),e.observe(y.querySelector(".cb-alto"))}window.addEventListener("resize",ct),window.
visualViewport&&["resize","scroll"].forEach(e=>window.visualViewport.addEventListener(e,ot)),y.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=()=>{e.dataset.ir==="mic"?(_a("mic"),ue||u("mic").click()):Ca("",e.dataset.
ir)}}),y.addEventListener("click",e=>{let s=e.target.closest("[data-hoja]");if(s){let[c,w]=Io(t)[s.dataset.hoja];Wa(c,w)}else e.target.id==="cb-hoja"&&h!=="conectando"&&ja()}),document.addEventListener("keydown",e=>{if(e.
key==="Escape"&&!u("hoja").hidden&&h!=="conectando"){ja();return}let s=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!=="range",c=!e.ctrlKey&&!e.metaKey&&!e.altKey&&!s&&u("\
hoja").hidden;if((e.key==="m"||e.key==="M")&&c&&!e.repeat&&ue&&h!=="lista"){dt();return}if((e.key==="e"||e.key==="E")&&c&&ue){Re.tecla(!0);return}if(e.shiftKey&&c&&!e.repeat&&!Pe.abierta()&&/^Digit[1-9]$/.test(e.code)){e.
preventDefault(),Re.son.favorito(Number(e.code.slice(5))-1);return}!e.ctrlKey&&!e.metaKey&&!e.altKey&&u("hoja").hidden&&(Pe.abierta()||!s)&&Pe.tecla(e)||Pe.abierta()||(e.key==="o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.
altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&u("hoja").hidden&&ia.alternar()}),document.addEventListener("keyup",e=>{(e.key==="e"||e.key==="E")&&Re.tecla(!1)}),window.addEventListener("blur",
()=>Re.tecla(!1)),o(),u("titulo").value=E.titulo||"",u("habla").value=E.habla||"",u("vol").value=E.vol,u("kbps").value=String(E.kbps),u("copia").checked=E.copia!==!1,u("anuncia").checked=E.anuncia!==!1,E.usuario&&(u("usu\
ario").value=E.usuario,u("usuario").autocomplete="username",u("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==t.officialHost&&/sslip\.io$/.test(location.hostname)&&da("Es\
tás en la dirección antigua. Mejor abre la cabina en "+t.officialHost+".","ojo"),Za("centro","musica"),Za("derecha","sonidos"),Ge(),Qa(),setTimeout(()=>Oa.abrir("mensajes"),1200),window.__afCabina={fase:()=>h,mudo:()=>f,
confirmada:()=>H,nivel:()=>ne,sale:()=>Ea,mesa:()=>Pe._(),efectos:()=>Re._(),parar:()=>Re.son.pararTodo(.1),audifonos:()=>ia._(),ausencia:()=>Ra._(),marcos:()=>Oa._(),opciones:()=>Object.assign({},E)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="33";var t={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(t.gamesUrl="http://localhost:5073/juegos?incrustado=radio",t.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",t.officialHost="localhost",t.webOrigin=(function(){var a="";try{var o=location.ancestorOrigins;o&&o.length&&(a=o[0])}catch{}if(!a)try{a=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(a)?a:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(a){a.preventDefault(),window.__afInstallPrompt=
a;var o=document.getElementById("af-cta-install");o&&o.classList.add("ready")});var i=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,p=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),$=/[?&]afforce=1/.test(location.search),b=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);b&&document.documentElement.classList.add("af-account");var re="Vo\
lvemos en un momento";b||(function(){var a=window.vueComponent;function o(v){return typeof v!="function"?v:function(T,z){try{z.locale="es_ES",z.localeShort="es",z.localeWithDashes="es-US";var N=z.componentProps&&z.componentProps.
player;N&&!N.offlineText&&(N.offlineText=re)}catch{}return v.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return a},set:function(v){a=o(v)}}),a&&(window.vueComponent=
a)}catch{}})();var ce=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),U=ce&&/[?&]original=1/.test(location.search),y=ce&&!U,u=location.pathname.replace(/^\/public\/[^/]+\/?/,"").replace(
/\/$/,""),E=!b&&/^(embed|history|embed-requests)$/.test(u),L=!b&&/^(podcasts?|ondemand)(\/|$)/.test(u);if(E?document.documentElement.classList.add("af-widget"):L?document.documentElement.classList.add("af-segunda"):!b&&!ce&&
document.documentElement.classList.add("af-radio"),u==="schedule"){location.replace("/public/"+t.shortcode+"#programacion");return}if(y){document.documentElement.classList.add("af-cabina");var h=function(){var a=document.
getElementById("webdj");return a&&(a.id="webdj-original",a.hidden=!0),!!a};if(!h()){var ee=new MutationObserver(function(){h()&&ee.disconnect()});ee.observe(document.documentElement,{childList:!0,subtree:!0})}}var q=(function(){
try{return window.self!==window.top}catch{return!0}})();q&&document.documentElement.classList.add("af-embedded");var R=!q&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);R&&document.documentElement.classList.add("af-standalone");var J=!1;if(q){window.addEventListener("message",function(a){if(!(a.source!==window.parent||a.origin!==t.webOrigin)){var o=a.data;o&&o.af==="web"&&o.tipo==="\
hola"&&(J=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},t.webOrigin)}catch{}}function S(a){if(!J)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:a},t.webOrigin),!0}catch{return!1}}
function j(a){try{window.open(a,"_blank","noopener")}catch{}}(function(){var a=document.querySelector('meta[name="theme-color"]');a||(a=document.createElement("meta"),a.name="theme-color",document.head.appendChild(a)),a.
content=t.themeColor,b||(document.title=ce?"Cabina · Avivando el Fuego Radio":t.title),document.documentElement.lang="es"})();var P=(function(){var a,o,v,T,z=0,N=!1,Z=0,ne=0,M,O,_,le,X,se=[],Ce=0,Te=.75,he=.75,Ue=12,Oe=new Float32Array(
Ue*3),Fe=1e3/30,va=!1,Ea="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ta=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+Ue+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+Ue+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function ya(qe,n){var l=o.createShader(qe);return o.shaderSource(l,n),o.compileShader(l),o.getShaderParameter(l,o.COMPILE_STATUS)?l:(console.warn("[af13]",o.getShaderInfoLog(l)),null)}function za(){var qe=ya(o.VERTEX_SHADER,
Ea),n=ya(o.FRAGMENT_SHADER,Ta);if(!qe||!n||(v=o.createProgram(),o.attachShader(v,qe),o.attachShader(v,n),o.linkProgram(v),!o.getProgramParameter(v,o.LINK_STATUS)))return!1;o.useProgram(v);var l=o.createBuffer();o.bindBuffer(
o.ARRAY_BUFFER,l),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW);var d=o.getAttribLocation(v,"p");return o.enableVertexAttribArray(d),o.vertexAttribPointer(d,2,o.FLOAT,!1,0,0),M=o.getUniformLocation(
v,"uTime"),O=o.getUniformLocation(v,"uTrail"),_=o.getUniformLocation(v,"uAspect"),le=o.getUniformLocation(v,"uBoost"),T=o.createTexture(),o.bindTexture(o.TEXTURE_2D,T),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,
qt()),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,
o.TEXTURE_MAG_FILTER,o.LINEAR),o.uniform1i(o.getUniformLocation(v,"uMask"),0),o.enable(o.BLEND),o.blendFunc(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA),!0}function xa(qe){if(X=qe,a=document.createElement("canvas"),a.id="af-firete\
xt-canvas",o=a.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!o||!za())return o=null,!1;qe.appendChild(a),Ke(),window.addEventListener("resize",Ke,{passive:!0}),a.addEventListener("webglcontextlost",function(l){
l.preventDefault(),va=!0,Qe(),X.classList.remove("af-arde")}),a.addEventListener("webglcontextrestored",function(){va=!1,za()&&(Ke(),i?Sa():document.hidden||qa())});function n(l,d){var k=X.getBoundingClientRect(),G=(l-k.
left)/k.width,V=1-(d-k.top)/k.height;G<-.1||G>1.1||V<-.1||V>1.1||(se.unshift({x:G,y:V,s:1}),se.length>Ue&&(se.length=Ue),Ce=performance.now())}return window.addEventListener("pointermove",function(l){n(l.clientX,l.clientY)},
{passive:!0}),window.addEventListener("touchmove",function(l){var d=l.touches[0];d&&n(d.clientX,d.clientY)},{passive:!0}),!0}function Ke(){if(a){var qe=Math.min(window.devicePixelRatio||1,p?3:2),n=a.clientWidth||700,l=a.
clientHeight||350;a.width=Math.round(n*qe),a.height=Math.round(l*qe),o.viewport(0,0,a.width,a.height),_&&(o.useProgram(v),o.uniform1f(_,n/l))}}function na(qe){if(N&&($?z=setTimeout(function(){na(performance.now())},50):z=
requestAnimationFrame(na),!(!$&&qe-ne<Fe))){ne=qe,Z||(Z=qe);var n=(qe-Z)/1e3;Te+=(he-Te)*.06,qe-Ce>2200&&(se.unshift({x:.5+.38*Math.sin(n*.5),y:.62+.18*Math.sin(n*.33+1.7),s:.6}),se.length>Ue&&(se.length=Ue));for(var l=0;l<
Ue;l++){var d=se[l];d?(d.s*=.945,Oe[l*3]=d.x,Oe[l*3+1]=d.y,Oe[l*3+2]=d.s):Oe[l*3+2]=0}o.uniform1f(M,n),o.uniform1f(le,Te),o.uniform3fv(O,Oe),o.drawArrays(o.TRIANGLE_STRIP,0,4),X.classList.add("af-arde")}}function qa(){N||
!o||va||(N=!0,ne=0,$?z=setTimeout(function(){na(performance.now())},30):z=requestAnimationFrame(na))}function Qe(){$||(N=!1,z&&(cancelAnimationFrame(z),clearTimeout(z)),z=0)}function Sa(){!o||va||(o.uniform1f(M,6),o.uniform1f(
le,.9),Oe[0]=.5,Oe[1]=.6,Oe[2]=.9,o.uniform3fv(O,Oe),o.drawArrays(o.TRIANGLE_STRIP,0,4),X.classList.add("af-arde"))}return{mount:function(qe){qe.setAttribute("role","img"),qe.setAttribute("aria-label","Avivando el Fuego"),
qe.innerHTML=ft("grande");var n=!1;try{n=xa(qe)}catch{}n&&(i?Sa():qa())},play:function(){i||qa()},pause:Qe,setIntensity:function(qe){he=.55+Math.max(0,Math.min(1,qe))*.75}}})(),C=(function(){var a=28,o=[],v,T=0,z=!1,N=0;
function Z(M){v=document.createElement("div"),v.id="af-viz";for(var O=0;O<a;O++){var _=document.createElement("span");_.className="af-viz-bar",v.appendChild(_),o.push(_)}M.appendChild(v)}function ne(){if(z){var M=0;N+=.06;
for(var O=0;O<a;O++){var _=.45+.4*Math.sin(N+O*.5)*Math.sin(N*.7+O);_=.15+Math.abs(_)*.85,o[O].style.transform="scaleY("+_.toFixed(3)+")",M+=_}P.setIntensity(M/a||0),$?T=setTimeout(ne,90):T=requestAnimationFrame(ne)}}return{
mount:function(M){Z(M)},play:function(){z||(z=!0,ne())},pause:function(){$||(z=!1,T&&(cancelAnimationFrame(T),clearTimeout(T)),T=0)}}})();function f(a){var o=document.createElement("div");return o.innerHTML=a.trim(),o.firstChild}
var x='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 \
3 0-3-1-5 0-8z"/></svg>',fe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="\
12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',He='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" \
aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',De='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" a\
ria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',ge='<svg viewBox="0 0 24 24" fill="none" stroke\
="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',H='<header id="af-hero"><span id="af-live" role="status">\
<i></i><b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+t.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af\
-cta-games" type="button">'+De+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+t.ministryUrl+'" target="_blank" rel="noopener">'+x+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+fe+'<s\
pan>Compartir</span></button><button id="af-cta-install" type="button">'+He+"<span>Instalar app</span></button></div></header>",B='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close=\
"af-np">&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+t.station+
'</b></div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',We='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&\
times;</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><bu\
tton class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <st\
rong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta p\
ágina en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><\
div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.\
</li></ol></div></div></div>',_e='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted"\
>Para dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button cl\
ass="af-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div\
>',ze='<div id="af-toast" role="status" aria-live="polite"></div>',fa='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" ty\
pe="button" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+t.ministryUrl+'" target="_blank" rel="noopener">'+x+'<\
span>Ministerio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',te=(function(){var a=[1e3,2e3,4e3,8e3,15e3,3e4],o=12e3,v=15e3,
T=2e4,z="/listen/"+t.shortcode+"/",N="/hls/"+t.shortcode+"/",Z={normal:[["mp3",z+"radio.mp3"],["hls",N+"aac_hifi.m3u8"],["aac",z+"ligero.aac"]],ligero:[["aac",z+"ligero.aac"],["hls",N+"aac_lofi.m3u8"],["mp3",z+"radio.mp3"]]},
ne=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,M={},O=0;(function(){try{var Q=JSON.parse(localStorage.getItem("af:senal")||"null");Q&&Q.ua===navigator.userAgent&&Q.no.forEach(
function(K){M[K]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(M.mp3=2)})();var _=null,le=!1,X="idle",se=0,Ce=0,Te=0,he=0,Ue=0,Oe=0,Fe=0,va=-1,Ea=0,Ta=za(),ya=[];function za(){try{var Q=localStorage.getItem("af:c\
alidad");if(Q==="normal"||Q==="ligero")return Q}catch{}var K=navigator.connection;return K&&(K.saveData||/(^|-)(2g|3g)$/.test(String(K.effectiveType||"")))?"ligero":"normal"}function xa(){for(var Q=[],K=[/^https:/.test(location.
protocol)&&location.hostname!=="localhost"?location.origin:null].concat(t.servers),be=0;be<K.length;be++)K[be]&&Q.indexOf(K[be])<0&&Q.push(K[be]);return Q}function Ke(){for(var Q=Z[Ta],K=0;K<Q.length;K++)if(!M[Q[K][0]])return Q[K];
return M={},Q[0]}function na(Q){if(le){M[Ke()[0]]=Q;for(var K=0,be=Z[Ta];K<be.length;K++)if(!M[be[K][0]]){l();return}Se()}}function qa(){var Q=xa(),K=Ke(),be=Q[Ce%Q.length]+K[1];return K[0]==="hls"?be:be+"?af="+Date.now()}
function Qe(Q){X!==Q&&(X=Q,Sa())}function Sa(){for(var Q=0;Q<ya.length;Q++)try{ya[Q](X)}catch{}}function qe(){return a[Math.min(Math.max(se,1)-1,a.length-1)]}function n(){return _||(_=new Audio,_.preload="none",_.setAttribute(
"playsinline",""),_.addEventListener("playing",d),_.addEventListener("timeupdate",G),_.addEventListener("waiting",ie),_.addEventListener("stalled",ie),_.addEventListener("progress",function(){!O&&_.readyState===0&&(O=setTimeout(
function(){_.readyState===0&&na(2)},ne))}),_.addEventListener("error",function(){_.getAttribute("src")&&(le&&Ke()[0]==="hls"?na(1):Se())}),_.addEventListener("ended",function(){Se()}),_.addEventListener("pause",ba),Ha(),
_)}function l(){if(clearTimeout(Te),clearTimeout(he),clearTimeout(O),Te=O=0,!!le){if(n(),navigator.onLine===!1){Qe("offline");return}Qe(se?"reconnecting":"connecting"),Ea=Date.now()+1500;try{_.pause()}catch{}_.src=qa(),Fe=
Date.now(),va=-1;var Q=null;try{Q=_.play()}catch{}Q&&Q.catch&&Q.catch(function(K){if(le){var be=K&&K.name;if(be!=="AbortError"){if(be==="NotAllowedError"){Qe("tap");return}Se()}}}),he=setTimeout(Se,v),pe()}}function d(){
clearTimeout(he),Fe=Date.now(),Qe("playing"),k(),clearTimeout(Ue),se&&(Ue=setTimeout(function(){se=0,Sa()},T))}function k(){var Q=[];for(var K in M)M[K]===2&&Q.push(K);try{Q.length&&localStorage.setItem("af:senal",JSON.stringify(
{ua:navigator.userAgent,no:Q}))}catch{}}function G(){var Q=_.currentTime;Q!==va&&(va=Q,Fe=Date.now(),le&&(X==="buffering"||X==="reconnecting"||X==="connecting")&&!_.paused&&Qe("playing"))}var V=0;function ie(){V||!le||X!==
"playing"||_.readyState>2||(V=setTimeout(function(){V=0,le&&X==="playing"&&_.readyState<3&&Qe("buffering")},450))}function pe(){clearInterval(Oe),Oe=setInterval(function(){if(!le){clearInterval(Oe),Oe=0;return}(X==="play\
ing"||X==="buffering")&&Date.now()-Fe>o&&Se()},2e3)}function Se(){if(le&&!(X==="reconnecting"&&Te)){clearTimeout(he),clearTimeout(Ue),clearTimeout(O);for(var Q in M)M[Q]===1&&delete M[Q];if(se++,Ce++,navigator.onLine===!1){
Qe("offline");return}Qe("reconnecting"),Te=setTimeout(l,qe())}}function ba(){!le||Date.now()<Ea||X==="reconnecting"&&Te||(clearTimeout(he),se++,Qe("reconnecting"),Te=setTimeout(l,se<=1?1500:qe()))}function wa(){le=!0,se=
0,Ce=0,n(),l(),g.manejar(),g.actualizar()}function ma(){if(le=!1,clearTimeout(Te),clearTimeout(he),clearTimeout(Ue),clearTimeout(O),clearInterval(Oe),Te=he=Ue=Oe=0,_){Ea=Date.now()+1500;try{_.pause()}catch{}_.removeAttribute(
"src");try{_.load()}catch{}}Qe(_?"paused":"idle")}function ka(){le&&X!=="tap"?ma():wa()}function Aa(Q){if(!(Q!=="normal"&&Q!=="ligero")){try{localStorage.setItem("af:calidad",Q)}catch{}Q!==Ta&&(Ta=Q,Ce=0,le&&(se=0,l()),Sa())}}
function Ha(){if(_){var Q=document.querySelector('.radio-control-volume-slider input[type="range"]');if(Q){var K=Number(Q.value)/(Number(Q.max)||100);isFinite(K)&&(_.volume=Math.max(0,Math.min(1,K)))}var be=document.querySelector(
".radio-control-volume button");if(be){var ga=String(be.getAttribute("aria-label")||be.getAttribute("title")||"").toLowerCase();_.muted=!!ga&&!/^(silenciar|mute)/.test(ga)}}}function Ua(Q){var K=Q.closest&&Q.closest(".dr\
opdown");if(K){var be=K.querySelector(".dropdown-toggle"),ga=K.querySelector(".dropdown-menu");be&&(be.classList.remove("show"),be.setAttribute("aria-expanded","false")),ga&&ga.classList.remove("show")}}var Fa={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function $a(){var Q=document.documentElement,K=le&&
X!=="tap";Q.classList.toggle("af-sonando",K),Q.classList.toggle("af-ocupado",K&&X!=="playing");var be=document.querySelector(".radio-control-play-button");if(be){var ga=K?"Pausar la radio":"Escuchar la radio",Va=K?X==="p\
laying"?"Detener":X==="offline"?"Sin internet":X==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";be.getAttribute("data-af")!==Va&&be.setAttribute("data-af",Va),be.getAttribute("aria-label")!==ga&&(be.setAttribute(
"aria-label",ga),be.setAttribute("title",ga))}var Ma=document.getElementById("af-estado"),at=document.querySelector(".radio-controls");if(!Ma&&at&&(Ma=f('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),at.
insertAdjacentElement("afterend",Ma)),Ma){var Ya=le?X==="reconnecting"?se>2?"Se cortó la señal · reconectando sola (intento "+se+")…":"Se cortó la señal · volviendo a conectar…":Fa[X]||"":"";Ma.textContent!==Ya&&
(Ma.textContent=Ya),Ma.hidden=!Ya}var Pa=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Pa&&Pa.firstChild&&Pa.firstChild.nodeType===3){var Ja=Ta==="ligero"?"Ahorra datos":"Calidad normal";Pa.firstChild.
nodeValue!==Ja&&(Pa.firstChild.nodeValue=Ja)}}function Na(){document.addEventListener("click",function(K){var be=K.target;if(!(!be||!be.closest)){if(be.closest(".radio-control-play-button")){K.preventDefault(),K.stopImmediatePropagation(),
ka();return}var ga=be.closest(".radio-control-select-stream .dropdown-item");if(ga){K.preventDefault(),K.stopImmediatePropagation(),Aa(/ahorra|ligero|64\s?kbps|\.aac/i.test(ga.textContent||"")?"ligero":"normal"),Ua(ga),$a();
return}be.closest(".radio-control-volume button")&&setTimeout(Ha,0)}},!0),document.addEventListener("input",function(K){K.target&&K.target.closest&&K.target.closest(".radio-control-volume-slider")&&Ha()},!0),window.addEventListener(
"online",function(){le&&X!=="playing"&&(se=Math.max(se,1),l())}),window.addEventListener("offline",function(){le&&X!=="playing"&&(clearTimeout(Te),Te=0,Qe("offline"))});function Q(){document.hidden||!le||(X==="reconnecti\
ng"||X==="offline"||_&&_.paused&&X!=="tap"||(X==="playing"||X==="buffering")&&Date.now()-Fe>o)&&(se=Math.max(se,1),l())}document.addEventListener("visibilitychange",Q),window.addEventListener("pageshow",Q),window.addEventListener(
"focus",Q),ya.push(function(){$a(),g.actualizar()})}return{instalar:Na,play:wa,pause:ma,toggle:ka,pintar:$a,ponerCalidad:Aa,estado:function(){return X},sonando:function(){return le&&X!=="tap"},calidad:function(){return Ta},
_audio:function(){return _},_intento:function(){return se},_forma:function(){return Ke()[0]}}})();function F(a){return String(a||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var g=(function(){var a="mediaSession"in navigator?navigator.mediaSession:null,o="",v=null,T=0;function z(){if(!a)return;function M(O,_){
try{a.setActionHandler(O,_)}catch{}}M("play",function(){te.play()}),M("pause",function(){te.pause()}),M("stop",function(){te.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(O){
M(O,null)})}function N(){var M=ra();return v&&(!M.title||v.at>Date.now()-3e4)&&(M={title:v.title||M.title,artist:v.artist||M.artist,art:v.art||M.art}),M}function Z(){if(a){var M=N(),O=F(M.title)||t.station,_=F(M.artist)||
(M.title?t.station:t.tagline),le=M.art||t.logo,X=O+"|"+_+"|"+le,se=a.metadata,Ce=!!se&&se.title===O&&se.artist===_&&!!se.artwork&&se.artwork.length===6;if((X!==o||!Ce)&&typeof window.MediaMetadata=="function")try{a.metadata=
new window.MediaMetadata({title:O,artist:_,album:t.station,artwork:[96,128,192,256,384,512].map(function(Te){return{src:le,sizes:Te+"x"+Te}})}),o=X}catch{}try{a.playbackState=te.sonando()?"playing":te.estado()==="idle"?"\
none":"paused"}catch{}clearTimeout(T),te.sonando()&&(T=setTimeout(ne,2e4))}}function ne(){!window.fetch||!te.sonando()||fetch("/api/nowplaying/"+t.shortcode,{cache:"no-store"}).then(function(M){return M.json()}).then(function(M){
var O=M&&M.now_playing&&M.now_playing.song;O&&(v={title:O.title||O.text||"",artist:O.artist||"",art:O.art||"",at:Date.now()})}).catch(function(){}).then(Z)}return{manejar:z,actualizar:Z,consultar:ne}})();!b&&!ce&&te.instalar(),
window.__afRadio=te;function Y(){var a=navigator.userAgent;return/iPhone|iPad|iPod/i.test(a)?"ios":/Android/i.test(a)?"android":"desktop"}var ye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2\
" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',ve=(function(){var a=0;function o(M){var O=String(M.
title||M.name||"").trim();return M.type==="streamer"?/@/.test(O)||!O?"Programa en vivo":O:/pr[eé]dica/i.test(O)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(O)?"Adoración y ministración":/alabanza|coros/i.test(O)?
"Alabanza y coros":O}function v(M){return new Date(M).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function T(M){var O=new Date(M),_=new Date,le=new Date(Date.now()+
864e5);return O.toDateString()===_.toDateString()?"Hoy":O.toDateString()===le.toDateString()?"Mañana":O.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(X){return X.toUpperCase()})}function z(M){var O=[];
return M.slice().sort(function(_,le){return _.start_timestamp-le.start_timestamp}).forEach(function(_){var le=_.start_timestamp*1e3,X=Math.ceil(_.end_timestamp/300)*3e5,se=o(_),Ce=O[O.length-1];if(Ce&&Ce.n===se&&le<=Ce.f+
6e4){Ce.f=Math.max(Ce.f,X);return}O.push({n:se,a:le,f:X,vivo:_.type==="streamer"})}),O}function N(M){var O=document.getElementById("af-prog-lista"),_=Date.now(),le="";O&&(O.textContent="",z(M).filter(function(X){return X.
f>_}).forEach(function(X){var se=X.a<=_+6e4,Ce=se?"Ahora":T(X.a);if(Ce!==le){var Te=document.createElement("li");Te.className="af-dia",Te.textContent=Ce,O.appendChild(Te),le=Ce}var he=document.createElement("li"),Ue=document.
createElement("b"),Oe=document.createElement("span");if(he.className="af-bloque"+(se?" on":"")+(X.vivo?" vivo":""),Ue.textContent=X.n,Oe.textContent=(se?"Hasta las ":v(X.a)+" a ")+v(X.f),he.appendChild(Ue),he.appendChild(
Oe),se){var Fe=document.createElement("i");Fe.style.width=Math.min(100,Math.max(3,(_-X.a)/(X.f-X.a)*100))+"%",he.appendChild(Fe)}O.appendChild(he)}),O.children.length||Z("Música cristiana las 24 horas."))}function Z(M){
var O=document.getElementById("af-prog-lista");if(O){O.textContent="";var _=document.createElement("li");_.className="af-dia",_.textContent=M,O.appendChild(_)}}function ne(){me("af-prog"),!(Date.now()-a<6e4)&&(a||Z("Busc\
ando la programación…"),fetch("/api/station/"+t.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(M){return M.ok?M.json():Promise.reject()}).then(function(M){a=Date.now(),N(M)}).catch(function(){a=0,Z("N\
o se pudo cargar la programación. Ciérrala y vuelve a tocar.")}))}return{abrir:ne}})(),Ne='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="\
Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';function Ee(){if(!(b||U||document.getElementById("af-hero"))){var a=document.querySelector(
"main")||document.querySelector(".public-page")||document.body;if(E){ke(),setInterval(function(){te.pintar(),g.actualizar()},1500);return}if(y){ro({CFG:t,letras:ft("chico"),donde:a,limpiarTitulo:F,movil:p});return}a.insertAdjacentElement(
"afterbegin",f(H)),document.body.appendChild(f(Ne)),L&&document.getElementById("af-hero").appendChild(f('<a id="af-volver" href="/public/'+t.shortcode+'">Volver a la radio</a>')),document.body.appendChild(f(B)),document.
body.appendChild(f(We)),document.body.appendChild(f(_e)),document.body.appendChild(f(ze)),q||document.body.appendChild(f(fa)),P.mount(document.getElementById("af-firetext")),C.mount(document.getElementById("af-viz-mount")),
i||C.play();var o=Y(),v=document.querySelector('.af-tab[data-tab="'+o+'"]'),T=document.querySelector('.af-pane[data-pane="'+o+'"]');if(v&&v.classList.add("active"),T&&T.classList.add("active"),sa(),ke(),A(),!q&&location.
hash==="#juegos"&&location.hostname===t.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Xe.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,
"",location.pathname+location.search)}catch{}ve.abrir()}if(!q&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}R||me("af-inst")}}}function ra(){function a(T){
var z=document.querySelector(T);return z?(z.innerText||"").trim():""}var o=document.querySelector("img.album_art"),v=a(".now-playing-title");return v===re&&(v=""),{title:v,artist:a(".now-playing-artist"),art:o?o.src:""}}
function aa(){var a=ra();document.getElementById("af-np-art").src=a.art||"",document.getElementById("af-np-title").textContent=a.title||"—",document.getElementById("af-np-artist").textContent=a.artist||""}function ke(){
g.manejar(),g.actualizar(),te.pintar()}function me(a){var o=document.getElementById(a);o&&(a==="af-np"&&(aa(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(aa,1500)),o.classList.add("show"),document.
body.style.overflow="hidden")}function Ae(a){var o=document.getElementById(a);o&&(o.classList.remove("show"),document.body.style.overflow="",a==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}
function ue(){window.__afInstallPrompt&&(window.__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),me("af-inst")}function sa(){document.addEventListener("click",
function(a){var o=a.target.closest&&a.target.closest("a.album-art");if(o){a.preventDefault(),me("af-np");return}if(a.target.closest&&a.target.closest("#af-cta-install")){if(a.preventDefault(),q){j(t.radioUrl+"#instalar");
return}ue();return}if(a.target.closest&&a.target.closest("#af-cta-share")){a.preventDefault(),ca();return}if(a.target.closest&&a.target.closest("#af-cta-games")){if(a.preventDefault(),S(t.webGames))return;if(q){j(t.radioUrl+
"#juegos");return}Xe.open();return}if(a.target.closest&&a.target.closest("#af-cta-ministry")&&S(t.webMinistry)){a.preventDefault();return}if(a.target.closest&&a.target.closest("#af-games-x")){a.preventDefault(),Xe.close(
!0);return}if(a.target.closest&&a.target.closest("#af-games-play")){a.preventDefault();var v=document.querySelector(".radio-control-play-button");v&&v.click(),setTimeout(Xe.sync,250);return}if(a.target.closest&&a.target.
closest("#af-prog-chip")){a.preventDefault(),ve.abrir();return}if(a.target.closest&&a.target.closest("#af-timer-chip")){a.preventDefault();var T=document.getElementById("af-timer-cancel");T&&(T.hidden=!ae.end),me("af-tim\
er");return}var z=a.target.closest&&a.target.closest(".af-opt");if(z){r(parseInt(z.getAttribute("data-min"),10));return}if(a.target.closest&&a.target.closest("#af-timer-cancel")){m(!1);return}var N=a.target.getAttribute&&
a.target.getAttribute("data-close");if(N){Ae(N);return}if(a.target.classList&&a.target.classList.contains("af-overlay")){Ae(a.target.id);return}var Z=a.target.getAttribute&&a.target.getAttribute("data-tab");if(Z){document.
querySelectorAll(".af-tab").forEach(function(M){M.classList.remove("active")}),document.querySelectorAll(".af-pane").forEach(function(M){M.classList.remove("active")}),a.target.classList.add("active");var ne=document.querySelector(
'.af-pane[data-pane="'+Z+'"]');ne&&ne.classList.add("active")}}),document.addEventListener("keydown",function(a){a.key==="Escape"&&(Ae("af-np"),Ae("af-inst"),Ae("af-timer"))})}var Xe=(function(){var a=null,o=!1,v=0;function T(){
if(a){var Z=Le(),ne=document.getElementById("af-games-play");ne&&(ne.classList.toggle("on",Z),ne.setAttribute("aria-label",Z?"Pausar la radio":"Seguir la radio"));var M=ra(),O=document.getElementById("af-games-np");O&&(O.
querySelector("span").textContent=Z?"La radio sigue sonando":"La radio está en pausa",O.querySelector("b").textContent=M.title?M.title+(M.artist?" · "+M.artist:""):"")}}function z(){if(location.hostname!==t.officialHost){
location.href=t.radioUrl+"#juegos";return}if(a=a||document.getElementById("af-games"),!(!a||o)){var Z=document.getElementById("af-games-frame");if(!Z.firstChild){var ne=document.createElement("iframe");ne.src=t.gamesUrl,
ne.title="Juegos del ministerio",ne.setAttribute("allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),ne.setAttribute("allowfullscreen",""),Z.appendChild(ne)}a.hidden=!1,o=!0,document.documentElement.
classList.add("af-games-open");try{history.pushState({afGames:1},"")}catch{}T(),clearInterval(v),v=setInterval(T,2e3)}}function N(Z){if(!(!a||!o)&&(a.hidden=!0,o=!1,document.documentElement.classList.remove("af-games-ope\
n"),clearInterval(v),v=0,Z))try{history.state&&history.state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){o&&N(!1)}),{open:z,close:N,sync:T}})(),ta=[[/ligero|ahorra|\.aac|64\s?kbps/i,
"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,"Calidad normal · 192 kbps"]];function ha(){for(var a=document.querySelectorAll(".radio-control-select-stream"),o=0;o<a.length;o++)for(var v=document.createTreeWalker(
a[o],NodeFilter.SHOW_TEXT,null),T;T=v.nextNode();){var z=(T.nodeValue||"").trim();if(z){for(var N=0;N<ta.length;N++)if(ta[N][0].test(z)){z!==ta[N][1]&&(T.nodeValue=ta[N][1]);break}}}}var la=0;function Ye(a){var o=document.
getElementById("af-toast");o&&(o.textContent=a,o.classList.add("show"),clearTimeout(la),la=setTimeout(function(){o.classList.remove("show")},3400))}function Je(){var a=t.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&
navigator.clipboard.writeText?navigator.clipboard.writeText(t.shareUrl).then(function(){Ye("Enlace copiado: "+a)},function(){Ye("Comparte: "+a)}):Ye("Comparte: "+a)}function ca(){var a={title:t.station,text:"Escucha "+t.
station+" en vivo, las 24 horas.",url:t.shareUrl};if(navigator.share){navigator.share(a).catch(function(o){(!o||o.name!=="AbortError")&&Je()});return}Je()}function pa(){var a=document.querySelector(".public-page .card .c\
ard-body.buttons");if(a){document.getElementById("af-next")||(a.insertAdjacentElement("afterbegin",f('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),Ze="",D()),document.getElementById("af-timer-chip")||
(a.appendChild(f('<button id="af-timer-chip" type="button">'+ge+"<span>Temporizador</span></button>")),oa()),document.getElementById("af-prog-chip")||a.appendChild(f('<button id="af-prog-chip" type="button">'+ye+"<span>P\
rogramación</span></button>"));var o=a.querySelector('a:not([href$=".pls"]) span');o&&o.textContent!=="Historial"&&(o.textContent="Historial")}}var Ze="";function D(){document.hidden||!window.fetch||fetch("/api/nowplayi\
ng/"+t.shortcode,{cache:"no-store"}).then(function(a){return a.json()}).then(function(a){oe.poner(a);var o=a&&!(a.live&&a.live.is_live)&&a.playing_next&&a.playing_next.song,v=document.getElementById("af-next");if(v){var T=o?
o.title?o.title+(o.artist?" · "+o.artist:""):o.text||"":"";T&&T!==Ze&&(v.querySelector("b").textContent=T,Ze=T),v.hidden=!T}}).catch(function(){})}var oe=(function(){var a="";function o(v){var T=v&&v.live&&v.live.is_live,
z=T&&v.now_playing&&v.now_playing.song||{},N=T&&!/@/.test(v.live.streamer_name||"")?F(v.live.streamer_name):"",Z=T?F(z.title):"",ne=T?F(z.artist):"";(/^en vivo\b/i.test(Z)||Z===t.station)&&(Z="");var M=T?"v|"+N+"|"+Z+"|"+
ne:"";if(M!==a){a=M,document.documentElement.classList.toggle("af-envivo",!!T);var O=document.querySelector("#af-live b"),_=document.getElementById("af-envivo"),le=document.querySelector(".af-np-live b");if(O&&(O.textContent=
T?"EN VIVO AHORA":"AL AIRE · 24/7"),le&&(le.textContent=T?"EN VIVO AHORA":"AL AIRE"),_&&(_.textContent="",_.hidden=!T,T)){var X=document.createElement("b");X.textContent=Z||"Estamos en vivo",_.appendChild(X);var se=ne||
N;if(se){var Ce=document.createElement("span");Ce.textContent="con "+se,_.appendChild(Ce)}}document.title=T?"● En vivo: "+(Z||N||ne||t.station):t.title}}return{poner:o}})();(function(){if(b||ce||!window.fetch)return;var a=Date.
now(),o=!1;function v(){return!te.sonando()&&!document.querySelector(".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function T(){o&&v()&&!document.hidden&&(o=!1,location.reload())}function z(N){
if(!document.hidden){if(o){T();return}Date.now()-a<N||(a=Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(Z){return Z.ok?Z.text():""}).then(function(Z){var ne=/__afVersion\s*=\s*["']([^"']+)["']/.
exec(Z);ne&&ne[1]!==window.__afVersion&&(o=!0,T())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){z(20*6e4)}),window.addEventListener("pageshow",function(N){z(N.persisted?6e4:20*6e4)}),window.
__afMirarVersion=z})();var ae={end:0,iv:0};function Le(){return te.sonando()}function Ie(){for(var a=document.querySelectorAll("audio"),o=0;o<a.length;o++){var v=a[o];if(v.getAttribute("src")){var T=!v.paused;try{v.pause()}catch{}
v.removeAttribute("src");try{v.load()}catch{}T&&!te.sonando()&&te.play()}}}function Ve(){te.sonando()&&te.pause()}function we(a){return(a<10?"0":"")+a}function Me(a){return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%
60:"")}function oa(){var a=document.getElementById("af-timer-chip");if(a){var o=a.querySelector("span"),v=ae.end-Date.now();if(!ae.end||v<=0){o.textContent="Temporizador",a.classList.remove("on"),a.setAttribute("aria-lab\
el","Temporizador para apagar la radio");return}var T=Math.floor(v/6e4),z=Math.floor(v%6e4/1e3);o.textContent="Se apaga en "+T+":"+we(z),a.classList.add("on"),a.setAttribute("aria-label","La radio se apaga en "+(T+1)+" m\
inutos. Toca para cambiarlo")}}function xe(){if(ae.end&&Date.now()>=ae.end){m(!0),Ve(),Ye("La radio se apagó. ¡Que descanses!");return}oa()}function r(a){a&&(ae.end=Date.now()+a*6e4,clearInterval(ae.iv),ae.iv=setInterval(
xe,1e3),oa(),Ae("af-timer"),Ye("La radio se apagará en "+Me(a)+"."))}function m(a){ae.end=0,clearInterval(ae.iv),ae.iv=0,oa(),a||(Ae("af-timer"),Ye("Temporizador quitado."))}function A(){ha(),pa();var a=!1,o=new MutationObserver(
function(){a||(a=!0,setTimeout(function(){a=!1,ha(),pa(),Ie(),te.pintar(),g.actualizar()},60))});o.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(D,3e4),
window.addEventListener("pageshow",xe),window.addEventListener("focus",xe)}document.addEventListener("visibilitychange",function(){b||ce||(document.hidden?(P.pause(),C.pause()):(P.play(),i||C.play(),D(),xe()))}),document.
readyState==="loading"?document.addEventListener("DOMContentLoaded",Ee):Ee()})();})();