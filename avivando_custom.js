/* AVIVANDO EL FUEGO · Radio · v31 · código. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */
(()=>{var gt=[{e:.166016,x:96.88,y:333.2,d:"M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862\
 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6\
252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 \
-1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6\
773 -308 6819 -308Z"},{e:.124023,x:285.05,y:595.72,d:"M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q\
3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-176\
0H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279\
 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q582\
4 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -145\
2 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z"}];function yt(){let o=document.createElement("canvas");o.width=1408,o.height=704;let r=o.getContext("2d");r.fillStyle="#fff";for(let v of gt)r.save(),r.translate(
v.x,v.y),r.scale(v.e,v.e),r.fill(new Path2D(v.d)),r.restore();return o}function ot(o){return'<svg class="af-letras" viewBox="'+(o==="chico"?"0 24 1408 590":"0 0 1408 704")+'" aria-hidden="true" focusable="false"><defs><l\
inearGradient id="af-g-'+o+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>'+gt.map(v=>'<path \
fill="url(#af-g-'+o+')" transform="translate('+v.x+" "+v.y+") scale("+v.e+')" d="'+v.d+'"/>').join("")+"</svg>"}var Na=o=>(o=Math.max(0,Math.round(o||0)),Math.floor(o/60)+":"+String(o%60).padStart(2,"0")),wt=o=>{let r=Math.max(1,Math.round(o/60));return r<60?r+" min":Math.floor(r/60)+" h"+(r%60?" "+r%60+" min":"")},nt=o=>String(o||
"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),Jt=o=>o.charAt(0).toUpperCase()+o.slice(1),Kt=[[/\bespiritu santo\b/gi,"Espíritu Santo"],[/\bespiritu\b/gi,"Espíritu"],[/\bjesus\b/gi,"Jesús"],[/\bdios\b/gi,
"Dios"],[/\babraham\b/gi,"Abraham"],[/\bagnus dei\b/gi,"Agnus Dei"],[/\btu eres\b/gi,"tú eres"],[/\bllename\b/gi,"lléname"],[/\bsubire\b/gi,"subiré"],[/\brevelate\b/gi,"revélate"],[/\bangelica\b/gi,"Angélica"],[/\bsenor\b/gi,
"Señor"],[/\buncion\b/gi,"unción"],[/\bcorazon\b/gi,"corazón"]],Tt=o=>Jt(Kt.reduce((r,[v,ie])=>r.replace(v,ie),o)),Et=o=>o+(o===1?" canción":" canciones"),it=[[/alabanza/i,"Alabanza"],[/adoraci/i,"Adoración"],[/separador|jingle|cuña/i,
"Separadores"],[/ministerio/i,"Del ministerio"],[/biblia/i,"Biblia"],[/pr[eé]dica/i,"Prédicas"]],eo=o=>{let r=it.find(([v])=>v.test(o));return r?r[1]:o},rt='<div class="cb-abre" data-abre role="group" aria-label="Tu mi\
crófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dejar cerrado</button></div>',st='<button type="button" class="cb-llave" data-llave \
hidden><i></i><span><b></b><small></small></span></button>',St=o=>`
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${o.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${o.sigue}</button>
        </div>`,At=o=>`
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${o.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <p class="cb-luego" id="cb-m-luego"></p>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${o.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${o.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${o.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${o.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${o.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${o.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`,Mt=o=>`
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${o.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${o.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`,kt=o=>`
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${o.quitar}</button>
      <div class="cb-busca">${o.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="fal\
se" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${rt}${st}</div>
  </div></div>`;function Ct(o){let{$:r,I:v,CFG:ie,O:h,recordar:we,motor:me,limpiarTitulo:ce,movil:_}=o,f="/api/station/"+ie.shortcode+"/",A=t=>t.f?t.u||(t.u=URL.createObjectURL(t.f)):f+"file/"+t.id+"/play",k=(t,s,u)=>{let p=document.
createElement(t);return s&&(p.className=s),u!=null&&(p.textContent=u),t==="button"&&(p.type="button"),p},y=(t,s)=>{t.textContent!==s&&(t.textContent=s)},oe=null,C,I,X,F,se,V,K,S=null,U=!1,Te=!1,_e=1,Re=0,Ee=0,P=(h.fila||
[]).slice(),J=P.length?0:-1,He=(t,s)=>(t==null?s:t)/100,ve=(t,s,u)=>{let p=oe.currentTime,N=t.gain,R=N.value;N.cancelScheduledValues(p),N.setValueAtTime(R,p),N.linearRampToValueAtTime(s,p+u)};function Ye(t){oe=t.ctx,C=t.
G(He(h.volMus,60)),I=t.G(1),X=t.G(He(h.volSep,80)),C.connect(I),[I,X].forEach(u=>{u.connect(t.maestro),u.connect(t.casa)});let s=(u,p)=>{let N=new Audio,R=t.G(p);N.preload="auto",oe.createMediaElementSource(N).connect(R),
R.connect(u);try{N.load()}catch{}return{a:N,g:R,m:null,src:"",t:0,espera:!1}};F=s(C,0),se=s(C,0),V=s(X,1),K=s(t.casa,1),[F,se].forEach(u=>{u.a.addEventListener("timeupdate",()=>{u===S&&!u.a.loop&&!u.a.paused&&!U&&ma()&&u.
a.duration>20&&u.a.duration-u.a.currentTime<1.4+.8&&Se(J+1)}),u.a.addEventListener("ended",()=>{u===S&&xe()}),u.a.addEventListener("error",()=>{u===S&&u.src&&u.m&&ea(u)}),["playing","pause","waiting"].forEach(p=>u.a.addEventListener(
p,()=>{u===S&&(u.espera=p==="waiting",he())}))}),V.a.addEventListener("ended",()=>{Re=0,w()}),V.a.addEventListener("error",()=>{!Re||!V.src||(Re=0,w(),ue())}),K.a.addEventListener("ended",()=>va())}let ma=()=>h.sola!==!1&&
!!P[J+1]&&!o.hablaLuego(),M=()=>!!(S&&S.m&&!S.a.paused&&!S.a.ended);function Se(t){let s=P[t];if(!s)return;me(),va(),o.empieza();let u=S===F?se:F,p=S,N=M();clearTimeout(u.t),U=Te=!1,p&&(clearTimeout(p.t),ve(p.g,0,N?1.4:.04),
p.t=setTimeout(()=>{p.a.pause(),p.m=null,be()},N?1.4*1e3+80:60)),S=u,J=t,u.m=s,u.espera=!0;let R=A(s);u.src!==R||u.a.error?(u.src=R,u.a.src=R):u.a.currentTime>.2&&(u.a.currentTime=0),u.a.loop=m(),ve(u.g,1,N?.5:.05);let ae=u.
a.play();ae&&ae.catch(()=>{u===S&&he()}),ye(),p||setTimeout(be,1500)}let m=()=>!!h.repite&&!o.hablaLuego();function $(){S&&(S.a.loop=m()),he()}function be(){if(!oe||!S)return;let t=S===F?se:F,s=P[J+1];if(!s||!t.a.paused)
return;let u=A(s);t.src!==u&&(t.src=u,t.a.src=u)}function Ae(){if(M()&&!U){let t=S;clearTimeout(t.t),ve(t.g,0,.12),t.t=setTimeout(()=>t.a.pause(),140);return}if(S&&S.m&&S.m===P[J]&&!S.a.ended&&!S.a.error){me(),o.empieza(),
clearTimeout(S.t),U=!1,ve(S.g,1,.15);let t=S.a.play();t&&t.catch(()=>{}),he();return}Se(Math.max(J,0))}function Le(){if(!M()||U)return;let t=S;U=!0,clearTimeout(t.t),ve(t.g,0,3),t.t=setTimeout(()=>{t.a.pause(),t.m=null,U=
!1,P[J+1]&&J++,ye(),o.sinMusica()},3*1e3+60),he()}function xe(){if(ma()){Se(J+1);return}S.m=null,P[J+1]?J++:Te=!0,ye(),o.sinMusica()}function ea(t){let s=t.m;if(t.m=null,t.src="",Ze="«"+s.t+"» no se pudo tocar.",Me=Date.
now()+6e3,s.id&&ue(),ye(),o.hablaLuego()){o.sinMusica();return}h.sola!==!1&&P[J+1]&&b.e!=="cerrada"&&setTimeout(()=>{!M()&&P[J+1]&&Se(J+1)},900)}let Ze="",Me=0;function pe(){if(va(),M()){clearTimeout(S.t),U=!1,ve(S.g,0,.2);
let t=S;t.t=setTimeout(()=>t.a.pause(),230)}Re&&(Re=0,V.a.pause(),w())}let Y=!1,ba=!1;function Ge(t){if(ba=t,!oe)return;let s=Math.min(t&&h.baja!==!1?.18:1,Re?.3:1,Y?.35:1);s!==_e&&(I.gain.setTargetAtTime(s,oe.currentTime,
s<_e?Y?.03:.09:.5),_e=s);let u=He(h.volSep,80)*(t&&h.baja!==!1?.5:1);u!==Je&&(X.gain.setTargetAtTime(u,oe.currentTime,.1),Je=u)}let Je=-1,ta=t=>{Y!==t&&(Y=t,Ge(ba))};function Pe(){if(!M()||U)return;let t=S;U=!0,clearTimeout(
t.t),ve(t.g,0,1.3),t.t=setTimeout(()=>{t.a.pause(),U=!1,he(),o.sinMusica()},1360),he()}function wa(){if(!M()||U)return!1;let t=S,s=t.a,u=performance.now(),p=1500;U=!0,clearTimeout(t.t);let N=Ce=>{s.preservesPitch=s.webkitPreservesPitch=
s.mozPreservesPitch=Ce};N(!1);let R=oe.currentTime,ae=t.g.gain;ae.cancelScheduledValues(R),ae.setValueAtTime(ae.value,R),ae.setValueAtTime(1,R+p/1e3-.35),ae.linearRampToValueAtTime(0,R+p/1e3);let le=setInterval(()=>{let Ce=(performance.
now()-u)/p;if(Ce<1&&S===t&&U){try{s.playbackRate=Math.max(.07,Math.pow(1-Ce,1.25))}catch{}return}clearInterval(le);try{s.playbackRate=1}catch{}N(!0),!(Ce<1)&&(s.pause(),t.m=null,U=!1,P[J+1]&&J++,ye(),o.sinMusica())},16);
return he(),!0}let je=()=>{h.fila=P.filter(t=>t.id).slice(0,80).map(({id:t,t:s,a:u,s:p,art:N})=>({id:t,t:s,a:u,s:p,art:N})),we()};function oa(t){P.push(t),J<0?J=0:Te&&!M()&&(J=P.length-1,Te=!1),je(),be(),ye()}function ia(t){
for(let s of t){if(s.type&&!/^(audio|video)\//.test(s.type))continue;let u={f:s,t:ce(s.name.replace(/\.[^.]+$/,""))||s.name,a:"De este equipo",s:0},p=new Audio;p.preload="metadata",p.onloadedmetadata=()=>{isFinite(p.duration)&&
(u.s=p.duration,ye()),p.removeAttribute("src")},p.src=A(u),oa(u)}}function Ie(t){let s=P[t];if(s){if(S&&S.m===s){let u=S;clearTimeout(u.t),U=!1,ve(u.g,0,.3),u.m=null,u.t=setTimeout(()=>{u.a.pause(),M()||o.sinMusica()},320)}
P.splice(t,1),s.u&&setTimeout(()=>URL.revokeObjectURL(s.u),800),(t<J||J>=P.length)&&(J=P.length?Math.max(J-1,0):-1),je(),ye()}}function ra(t,s){if(s<0||s>=P.length||s===t)return;let u=P[J],[p]=P.splice(t,1);P.splice(s,0,
p),J=P.indexOf(u),je(),be(),De()}let z=t=>ra(t,t<J?J:J+1),Z=!1;function ee(t,s,u){if(t.button)return;t.preventDefault();let p=t.currentTarget,N=[...r("lista").children],R=N.length>1?Math.abs(N[1].offsetTop-N[0].offsetTop):
s.offsetHeight,ae=t.clientY,le=u;Z=!0;try{p.setPointerCapture(t.pointerId)}catch{}s.classList.add("cb-lleva");let Ce=ca=>{let ua=ca.clientY-ae;s.style.transform=`translateY(${ua}px)`,le=Math.max(0,Math.min(N.length-1,u+Math.
round(ua/R))),N.forEach((ka,ha)=>{ka!==s&&(ka.style.transform=ha>u&&ha<=le?`translateY(${-R}px)`:ha<u&&ha>=le?`translateY(${R}px)`:"")})},fa=()=>{p.removeEventListener("pointermove",Ce),Z=!1,le!==u?ra(u,le):De()};p.addEventListener(
"pointermove",Ce),p.addEventListener("pointerup",fa,{once:!0}),p.addEventListener("pointercancel",fa,{once:!0})}function De(){if(Z)return;let t=r("lista");t.textContent="",P.forEach((u,p)=>{let N=k("li",p===J?"on":p<J?"y\
a":""),R=k("button","cb-mango"),ae=k("button","cb-cancion"),le=k("button","cb-x"),Ce=k("span"),fa=p===J?"Ahora":p===J+1?"Sigue":"";R.innerHTML=v.mango,R.setAttribute("aria-label","Mover «"+u.t+"»: arrastra, o usa las fl\
echas"),R.onpointerdown=ua=>ee(ua,N,p),R.onkeydown=ua=>{let ka=ua.key==="ArrowUp"?-1:ua.key==="ArrowDown"?1:0;if(!ka)return;ua.preventDefault(),ra(p,p+ka);let ha=t.children[Math.max(0,Math.min(P.length-1,p+ka))];ha&&ha.firstChild.
focus()};let ca=k("small","",[u.a,u.s?Na(u.s):""].filter(Boolean).join(" · "));if(fa&&ca.prepend(k("em","",fa)),Ce.append(k("b","",u.t),ca),ae.append(Ce),ae.setAttribute("aria-label","Tocar ya «"+u.t+"»"),ae.onclick=()=>Se(
p),le.innerHTML=v.quitar,le.setAttribute("aria-label","Quitar «"+u.t+"» de la fila"),le.onclick=()=>Ie(p),N.append(R,ae),!fa&&P.length>2){let ua=k("button","cb-luego-b","Que siga");ua.setAttribute("aria-label","Que «"+
u.t+"» sea la que sigue"),ua.onclick=()=>z(p),N.append(ua)}N.append(le),t.appendChild(N)});let s=P.reduce((u,p)=>u+(p.s||0),0);r("m-cabeza").hidden=!P.length,y(r("m-total"),Et(P.length)+(s?" · "+wt(s):""))}function he(){
let t=P[J],s=M(),u=P[J+1];if(r("mini").hidden=!t||!(s||o.alAire()),r("plato").hidden=!t,r("m-vacia").hidden=!!t,!t)return;y(r("m-que"),t.t),y(r("m-quien"),Date.now()<Me?Ze:s&&S.espera?"Cargando…":U?"Bajando…":t.a||"D\
e la radio");let p=r("m-foto"),N=t.art||"/static/img/generic_song.jpg";p.dataset.de!==N&&(p.dataset.de=N,p.src=N);let R=r("m-play"),ae=s&&!U;R.dataset.va!==String(ae)&&(R.dataset.va=String(ae),R.firstChild.innerHTML=ae?v.
pausa:v.play,y(R.lastChild,ae?"Pausa":"Tocar")),r("m-sigue").disabled=!P[J+1],r("m-parar").disabled=!ae,r("m-repite").setAttribute("aria-pressed",String(!!h.repite));let le=o.hablaLuego()?"Al terminar se abre tu micrófon\
o":h.repite?"Se repite hasta que la pares":u?h.sola===!1?"Al terminar se detiene. Después: "+u.t:"Sigue: "+u.t:"No hay otra después";y(r("m-luego"),le);let Ce=r("mini-play");Ce.dataset.va!==String(ae)&&(Ce.dataset.va=String(
ae),Ce.innerHTML=ae?v.pausa:v.play,Ce.setAttribute("aria-label",ae?"Pausar la música":"Tocar la música")),r("mini-otra").disabled=!u,y(r("mini-que"),t.t),Fe=le,d()}let ye=()=>{De(),he()},Ne=!1,Fe="",i=()=>M()&&isFinite(
S.a.duration)?Math.max(0,S.a.duration-S.a.currentTime):0;function d(){let t=P[J];if(t){let s=S&&S.m===t?S.a:null,u=s&&isFinite(s.duration)&&s.duration?s.duration:t.s||0,p=s?s.currentTime:0,N=r("m-avance");Ne||(N.value=u?
Math.round(p/u*1e3):0,y(r("m-va"),Na(p)),y(r("m-falta"),"-"+Na(u-p))),N.disabled=!s,y(r("mini-luego"),(M()?"Quedan "+Na(u-p):"En pausa")+" · "+Fe),r("m-falta").dataset.tono=M()&&!h.repite&&u-p<20?"ojo":""}if(Re){let s=r(
"pads").querySelector("[aria-pressed=true]"),u=V.a;s&&u.duration&&(s.querySelector("i").style.transform=`scaleX(${u.currentTime/u.duration})`,y(s.querySelector("small"),"Quedan "+Math.ceil(u.duration-u.currentTime)+" s"))}}
setInterval(d,250);let T=new Map,x=()=>(h.sep||[]).slice(0,12);function w(){let t=r("pads"),s=x();t.textContent="",s.forEach((u,p)=>{let N=k("button","cb-pad");N.dataset.k=u.k||"",N.setAttribute("aria-pressed",String(Re===
u.id)),N.append(k("i"),k("b","",u.t),k("small","",[u.a,u.s?Math.round(u.s)+" s":""].filter(Boolean).join(" · "))),p<9&&!_&&N.append(k("kbd","",String(p+1))),N.onclick=()=>a(u),t.appendChild(N)}),r("s-volumen").hidden=!s.
length,y(r("s-nota"),s.length?"Toca uno y suena encima de la música. Tócalo otra vez para pararlo.":b.e==="cerrada"?"Entra al panel en este navegador para traer los separadores de la radio.":b.e==="lista"?"Elige los qu\
e quieras tener a mano.":b.e==="error"?"No se pudieron traer. Toca «Elegir» para intentar otra vez.":"Trayendo los separadores de la radio…")}function a(t){if(me(),clearTimeout(V.t),Re===t.id){Re=0,ve(V.g,0,.25),V.t=
setTimeout(()=>V.a.pause(),270),w();return}Re=t.id,V.g.gain.cancelScheduledValues(0),V.g.gain.value=1,V.src=T.get(t.id)||A(t),V.a.src=V.src;let s=V.a.play();s&&s.catch(()=>{}),w(),setTimeout(g,400)}let n=!1;async function g(){
if(!(n||b.e!=="lista")){n=!0;for(let t of x())if(!T.has(t.id))try{let s=await fetch(A(t));s.ok&&T.set(t.id,URL.createObjectURL(await s.blob()))}catch{}n=!1}}let b={e:"nada",todas:[],grupos:[],p:null},L=async t=>{let s=await fetch(
f+t,{headers:{Accept:"application/json"}});if(s.status===401||s.status===403)throw Object.assign(new Error("sesión"),{cerrada:!0});if(!s.ok)throw new Error(String(s.status));return s.json()},te=t=>{let s=/^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.
exec(t||"");if(!s)return{t:ce(t)||"Separador",a:"",k:""};let u=nt(s[2]);return{t:Tt(s[3]),a:Tt(s[1]),k:/fuego/.test(u)?"fuego":/adorac/.test(u)?"adoracion":/alabanza/.test(u)?"alabanza":""}};function Q(){return b.e==="ca\
rgando"||b.e==="lista"?b.p:(b.e="cargando",la(),b.p=Promise.all([L("files"),L("playlists").catch(()=>[])]).then(([t,s])=>{let u=new Set(s.filter(R=>R.is_enabled).map(R=>R.id)),p=new Intl.Collator("es",{numeric:!0,sensitivity:"\
base"});b.todas=(Array.isArray(t)?t:t.rows||[]).map(R=>{let ae=[...new Set((R.playlists||[]).filter(ca=>!u.size||u.has(ca.id)).map(ca=>eo(ca.name)))],le=ae.includes("Separadores")?te(R.title):null,Ce=le?le.t:ce(R.title)||
String(R.path||"").split("/").pop().replace(/\.[^.]+$/,""),fa=le?le.a:ce(R.artist)||"";return{id:R.id,t:Ce,a:fa,s:R.length||0,art:R.art?String(R.art).replace(/^https?:\/\/[^/]+/,""):"",g:ae,k:le?le.k:"",n:le?R.artist||"":
Ce,q:nt([Ce,fa,R.title,R.artist,R.album].concat(ae).join(" "))}}).sort((R,ae)=>p.compare(R.n,ae.n));let N=new Map;b.todas.forEach(R=>R.g.forEach(ae=>N.set(ae,(N.get(ae)||0)+1))),b.grupos=it.map(R=>R[1]).filter(R=>N.has(R)).
concat([...N.keys()].filter(R=>!it.some(ae=>ae[1]===R))).map(R=>[R,N.get(R)]),b.e="lista",h.sep||(h.sep=b.todas.filter(R=>R.g.includes("Separadores")).slice(0,8).map(O),we())}).catch(t=>{b.e=t.cerrada?"cerrada":"error"}).
then(()=>{la(),w()}))}function ue(){L("playlists").catch(t=>{t.cerrada&&(b.e="cerrada",w(),o.alAire()||Ue("fila"))})}let q=()=>{(b.e==="cerrada"||b.e==="error")&&(b.e="nada",Q())};document.addEventListener("visibilitycha\
nge",()=>{!document.hidden&&b.e==="cerrada"&&q()});let O=({id:t,t:s,a:u,s:p,k:N})=>({id:t,t:s,a:u,s:p,k:N}),j=()=>{try{return document.activeElement.matches("button:focus-visible, a:focus-visible")}catch{return!1}},re="f\
ila",H="",ne="",fe=80,qe=null;function Ue(t){re=t,H=t==="sep"?"Separadores":"",ne="",fe=80,r("busca").value="",r("bib").hidden&&(qe=j()?document.activeElement:null),y(r("bib-t"),t==="sep"?"Elige tus separadores":"Cancion\
es de la radio"),r("bib").hidden=!1,o.tapar(!0),r("canciones").scrollTop=0;try{history.pushState({afBib:1},"")}catch{}q(),Q(),la(),r(_?"bib-x":"busca").focus({preventScroll:!0})}let ke=0;function ze(t){if(!r("bib").hidden&&
(va(),r("bib").hidden=!0,o.tapar(!1),qe?qe.focus({preventScroll:!0}):document.activeElement&&document.activeElement.blur(),!t))try{history.state&&history.state.afBib&&(ke++,history.back())}catch{}}let sa=()=>ke?(ke--,!0):
r("bib").hidden?!1:(ze(!0),!0),Ta=t=>re==="sep"?x().some(s=>s.id===t.id):P.some(s=>s.id===t.id);function ya(t,s){let u=Ta(s);t.classList.toggle("on",u);let p=t.querySelector(".cb-signo");p.innerHTML=u?v.bien:v.mas,t.querySelector(
".cb-cancion").setAttribute("aria-label",(re==="sep"?u?"Quitar ":"Poner ":"Agregar a la fila ")+"«"+s.t+"»")}function Ma(t){let s=k("li"),u=k("button","cb-redondo cb-oir"),p=k("button","cb-cancion"),N=k("span");return s.
dataset.id=t.id,u.innerHTML=Ee===t.id?v.pausa:v.play,u.setAttribute("aria-label","Oír antes «"+t.t+"», solo tú"),u.onclick=()=>Sa(t),N.append(k("b","",t.t),k("small","",[t.a,Na(t.s)].filter(Boolean).join(" · "))),p.
append(N,k("i","cb-signo")),p.onclick=()=>{if(re==="fila")oa({id:t.id,t:t.t,a:t.a,s:t.s,art:t.art});else if(Ta(t))h.sep=x().filter(R=>R.id!==t.id),we(),w();else if(x().length>=12){y(r("bib-cuenta"),"Caben 12: quita uno p\
ara poner otro.");return}else h.sep=x().concat([O(t)]),we(),w(),g();ya(s,t),Ea()},s.append(u,p),ya(s,t),s}function Ea(){let t=P.length,s=P.reduce((u,p)=>u+(p.s||0),0);y(r("bib-cuenta"),b.e!=="lista"?"":re==="sep"?x().length+
" de 12 a mano":t?"En tu fila: "+Et(t)+" · "+wt(s):"Toca una canción para agregarla")}function la(){if(r("bib").hidden)return;let t=r("canciones"),s=r("bib-dice"),u=r("grupos"),p=b.e==="lista";if(t.textContent="",s.textContent=
"",u.textContent="",r("busca").disabled=!p,Ea(),!p){let ae=k("p","",b.e==="cerrada"?"Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparece\
n aquí.":b.e==="error"?"No se pudo traer la lista. Revisa el internet y vuelve a intentar.":"Trayendo las canciones de la radio…");if(s.appendChild(ae),b.e==="cerrada"){let le=k("a","cb-fuerte","Entrar al panel");le.href=
"/login",le.target="_blank",le.rel="noopener",s.appendChild(le)}if(b.e!=="cargando"){let le=k("button","cb-suave",b.e==="cerrada"?"Ya entré":"Intentar otra vez");le.onclick=()=>{q()},s.appendChild(le)}return}[["",b.todas.
length]].concat(b.grupos).forEach(([ae,le])=>{let Ce=k("button","",(ae||"Todas")+" "+le);Ce.setAttribute("aria-pressed",String(ae===H)),Ce.onclick=()=>{H=ae,fe=80,la(),t.scrollTop=0},u.appendChild(Ce)});let N=nt(ne).split(
/\s+/).filter(Boolean),R=b.todas.filter(ae=>(!H||ae.g.includes(H))&&N.every(le=>ae.q.includes(le)));R.length||s.appendChild(k("p","",ne?`No encuentro «${ne}»${H?" en "+H:""}. Prueba con otra palabra.`:"No hay canciones\
 aquí.")),R.slice(0,fe).forEach(ae=>t.appendChild(Ma(ae))),t.dataset.hay=String(R.length>fe)}r("canciones").addEventListener("scroll",t=>{let s=t.currentTarget;if(s.dataset.hay==="true"&&s.scrollTop+s.clientHeight>s.scrollHeight-
500){let u=s.scrollTop;fe+=80,la(),s.scrollTop=u}},{passive:!0});function da(){r("canciones").querySelectorAll("li").forEach(t=>{let s=Number(t.dataset.id)===Ee;t.firstChild.innerHTML=s?v.pausa:v.play,t.firstChild.classList.
toggle("on",s)})}function Sa(t){if(me(),Ee===t.id){va();return}Ee=t.id,K.src=A(t),K.a.src=K.src;let s=K.a.play();s&&s.catch(()=>{}),da(),y(r("bib-cuenta"),o.sinFonos()?"Suena en tu equipo. Sin audífonos, silencia antes t\
u micrófono.":"Oyes «"+t.t+"». Esto no sale al aire.")}function va(){Ee&&(Ee=0,K.a.pause(),da(),Ea())}r("m-vol").value=h.volMus==null?60:h.volMus,r("s-vol").value=h.volSep==null?80:h.volSep,r("m-baja").checked=h.baja!==
!1,r("m-sola").checked=h.sola!==!1,r("m-play").onclick=Ae,r("m-sigue").onclick=()=>Se(J+1),r("m-parar").onclick=Le,r("m-repite").onclick=()=>{h.repite=!h.repite,we(),$()},r("mini-play").onclick=Ae,r("mini-otra").onclick=
()=>Se(J+1),r("mini-ver").onclick=()=>o.ver("musica"),r("m-vol").oninput=t=>{h.volMus=Number(t.target.value),we(),oe&&C.gain.setTargetAtTime(h.volMus/100,oe.currentTime,.03)},r("s-vol").oninput=t=>{h.volSep=Number(t.target.
value),we()},r("m-baja").onchange=t=>{h.baja=t.target.checked,we()},r("m-sola").onchange=t=>{h.sola=t.target.checked,we(),he()},r("m-avance").oninput=t=>{let s=S&&S.a;if(!s||!isFinite(s.duration))return;Ne=!0;let u=Number(
t.target.value)/1e3*s.duration;y(r("m-va"),Na(u)),y(r("m-falta"),"-"+Na(s.duration-u))},r("m-avance").onchange=t=>{let s=S&&S.a;Ne=!1,s&&isFinite(s.duration)&&(s.currentTime=Math.min(Number(t.target.value)/1e3*s.duration,
s.duration-1))},r("m-vaciar").onclick=()=>{let t=M()?S.m:null;for(let s=P.length-1;s>=0;s--)P[s]!==t&&Ie(s);t||(J=-1,ye())},r("m-radio").onclick=()=>Ue("fila"),r("s-elige").onclick=()=>Ue("sep"),r("archivos").onchange=t=>{
ia(t.target.files),t.target.value=""},r("bib-x").onclick=r("bib-listo").onclick=()=>ze(),r("bib").addEventListener("click",t=>{t.target.id==="cb-bib"&&ze()});let Ca=0;r("busca").oninput=t=>{clearTimeout(Ca);let s=t.target.
value.trim();Ca=setTimeout(()=>{ne=s,fe=80,la(),r("canciones").scrollTop=0},120)},r("busca").onkeydown=t=>{t.key==="Enter"&&t.target.blur()},r("m-foto").onerror=t=>{let s=t.target;s.src.indexOf("generic_song")<0&&(s.src=
"/static/img/generic_song.jpg")};function na(t){if(!r("bib").hidden)return t.key==="Escape"?(ze(),!0):!1;if(t.key===" "&&P.length&&!j())return t.preventDefault(),document.activeElement&&document.activeElement.blur(),Ae(),
!0;let s=/^[1-9]$/.test(t.key)?x()[Number(t.key)-1]:null;return s?(a(s),!0):!1}return ye(),w(),setTimeout(Q,700),{conectar:Ye,nivelar:Ge,agachar:ta,hacerSitio:Pe,frenar:wa,callar:pe,alDia:$,queda:i,precargar:g,tecla:na,atras:sa,
cerrar:ze,abierta:()=>!r("bib").hidden,cancion:()=>M()&&!U?S.m:null,separador:()=>Re,_:()=>({lista:P.map(t=>t.t),i:J,suena:M(),bib:b.e,todas:b.todas.length,va:S?S.a.currentTime:0,nivel:_e,guardados:T.size,plato:S===F?"A":
S===se?"B":""})}}var qt="https://ministerioavivandoelfuego.com/radio-sonidos/v1/",Ja=[["cambio","Pasar de tema","fuego"],["noticias","Noticias","noticia"],["concurso","Concursos","alabanza"],["publico","Público","publico"],["iglesia","I\
glesia","adoracion"],["fondos","Fondos","fondo"],["mios","Míos","mio"]],jt=["barrido","impacto","fuego","redoble","aplausos","amen","ultima-hora","fondo-oracion"],Lt={cambio:[["barrido","Barrido","Pasar a otro tema"],["\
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
"Saludos","Guitarra latina"],["fondo-concurso","Concurso","Para pensar"]]},ao=[["platillo","Platillo","",{}]],xt=([o,r,v,ie],h)=>Object.assign({id:o,n:r,d:v,g:h},h==="fondos"?{fondo:!0}:{},ie),Ka=Object.keys(Lt).flatMap(
o=>Lt[o].map(r=>xt(r,o))).concat(ao.map(o=>xt(o,"")));var ct='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>',to='<svg viewBox="0 0 \
24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',lt=12,oo=30*1048576,Dt=o=>`
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${ct}Favoritos</button>${Ja.map(([r,v,ie])=>`<button type="button"\
 data-grupo="${r}" data-k="${ie}" aria-pressed="false">${v}</button>`).join("")}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${ct}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${to}<span>Añadir los míos<\
/span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${o.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${o.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;function Pt(o){let{$:r,O:v,recordar:ie,motor:h,movil:we}=o,
me=window.AF_SONIDOS||qt,ce=null,_,f,A,k,y,oe=!1,C="",I=!1,X=[],F=null,se=0,V=new Map,K=new Map,S=new Set,U=new Map,Te=new Set,_e=()=>v.favs||jt,Re=new Map(Ka.map(i=>[i.id,i])),Ee=i=>Re.get(i)||X.find(d=>d.id===i),P=(i,d,T)=>{
let x=ce.currentTime,w=i.gain,a=w.value;w.cancelScheduledValues(x),w.setValueAtTime(a,x),w.linearRampToValueAtTime(d,x+T)},J=i=>Math.pow(i/80,1.5),He=()=>J(v.volSon==null?80:v.volSon),ve=()=>.55*J(v.volFon==null?80:v.volFon);
function Ye(i,d){ce=i.ctx,_=i.G,y=d,f=_(He()),A=_(ve()),k=_(1),f.connect(y),A.connect(k),k.connect(y);let T=_(1);return f.connect(T),k.connect(T),T}let ma=i=>new Promise((d,T)=>{let x=ce.decodeAudioData(i,d,T);x&&x.then&&
x.then(d,T)});async function M(i){if(i.mio)return i.blob.arrayBuffer();let d=me+i.id+".mp3",T=null;try{T=await caches.open("af-sonidos");let w=await T.match(d);if(w)return w.arrayBuffer()}catch{}let x=await fetch(d,{credentials:"\
omit"});if(!x.ok)throw new Error(String(x.status));return T&&T.put(d,x.clone()).catch(()=>{}),x.arrayBuffer()}function Se(i){if(V.has(i)){let x=V.get(i);return V.delete(i),V.set(i,x),Promise.resolve(x)}if(K.has(i))return K.
get(i);let d=Ee(i),T=M(d).then(ma).then(x=>{K.delete(i),Te.delete(i),V.set(i,x);let w=we?26:70;if(d.fondo)for(let a of V.keys())a!==i&&Ee(a)&&Ee(a).fondo&&!U.has(a)&&V.delete(a);for(let a of V.keys()){if(V.size<=w)break;
!U.has(a)&&!_e().includes(a)&&V.delete(a)}return x},x=>{throw K.delete(i),x});return K.set(i,T),T}let m=0;function $(){if(!ce||m)return;let i=_e().concat(Ge().map(d=>d.id),we?[]:Ka.map(d=>d.id)).find(d=>{let T=Ee(d);return T&&
!T.fondo&&!V.has(d)&&!Te.has(d)});i&&(m=1,Se(i).catch(()=>{Te.add(i)}).then(()=>{m=0,setTimeout($,30)}))}async function be(i){let d=Ee(i);if(d){if(h(),U.has(i)){d.remate&&!U.get(i).cae?ea(i):xe(i);return}if(S.delete(i)){
Ie(i);return}if(d.frena&&o.frenar&&!oe&&o.frenar()){ra(i,1.5);return}if(!V.has(i)){S.add(i),Te.delete(i),Ie(i);let T=Date.now();try{await Se(i)}catch{let w=S.delete(i);Te.add(i),Ie(i),w&&ia("«"+d.n+"» no se pudo bajar. \
Revisa tu internet y tócalo otra vez.","mal");return}if(!S.delete(i))return;if(Date.now()-T>(d.fondo?9e3:2500)){Ie(i),ia("«"+d.n+"» ya está listo. Tócalo otra vez.");return}}Ae(d,V.get(i)),d.remate&&Se(d.remate).catch(
()=>{})}}function Ae(i,d){let T=ce.createBufferSource(),x=_(i.fondo?0:i.gana||1),w={n:T,g:x,s:i,t:0};if(T.buffer=d,T.connect(x),x.connect(i.fondo?A:f),i.vuelta||i.fondo){let[a,n]=i.vuelta||[0,d.duration];T.loop=!0,T.loopStart=
a,T.loopEnd=n}if(i.fondo){for(let[a,n]of U)n.s.fondo&&xe(a,1.4);oe||o.calla(),P(x,i.gana||1,.9),T.start(0,i.vuelta?i.vuelta[0]:0)}else T.start(),T.loop||(w.t=setTimeout(()=>Le(i.id,w),d.duration*1e3),w.cola=setTimeout(()=>{
w.cae=!0,Me()},Math.max(150,(d.duration-Math.min(1.2,d.duration*.3))*1e3)));U.set(i.id,w),w.desde=Date.now(),w.dura=T.loop?0:d.duration,Me(),Ie(i.id),o.pintar()}let Le=(i,d)=>{if(U.get(i)===d){U.delete(i);try{d.g.disconnect()}catch{}
Me(),Ie(i),o.pintar()}};function xe(i,d){let T=U.get(i);if(!T)return;clearTimeout(T.t),clearTimeout(T.cola);let x=d||(T.s.fondo?1.6:.16);P(T.g,0,x),U.delete(i),setTimeout(()=>{try{T.n.stop(),T.g.disconnect()}catch{}},x*1e3+
60),Me(),Ie(i),o.pintar()}function ea(i){let d=Ee(i).remate;xe(i,.12),Se(d).then(T=>Ae(Object.assign({},Ee(d),{id:i}),T)).catch(()=>{})}let Ze=i=>{S.clear();for(let d of[...U.keys()])xe(d,i);Pe()},Me=()=>o.agachar(!oe&&[
...U.values()].some(i=>!i.s.fondo&&!i.cae));function pe(i){if(!ce)return;let d=(i?.42:1)*([...U.values()].some(T=>!T.s.fondo&&!T.cae)?.5:1);d!==F&&(k.gain.setTargetAtTime(d,ce.currentTime,F==null||d<F?.12:.6),F=d)}let Y=()=>{
for(let i of U.values())if(i.s.fondo)return i.s;return null},ba=i=>{let d=Y();d&&xe(d.id,i||1.6)};function Ge(){return C==="favoritos"?_e().map(Ee).filter(Boolean):C==="mios"?X:Ka.filter(i=>i.g===C)}let Je=i=>i.mio?"mio":
(Ja.find(d=>d[0]===i.g)||[])[2],ta=i=>S.has(i.id)?"Cargando…":Te.has(i.id)?"No se pudo bajar":U.has(i.id)&&i.remate&&!U.get(i.id).cae?"Toca: platillo":U.has(i.id)&&i.fondo?"Sonando":i.d||"";function Pe(){let i=r("sonid\
os"),d=Ge(),T=_e();i.textContent="",i.dataset.elige=String(I),d.forEach((w,a)=>{let n=document.createElement("button"),g=(L,te)=>{let Q=document.createElement(L);return te&&(Q.textContent=te),n.append(Q),Q};n.type="butto\
n",n.className="cb-pad",n.dataset.sonido=w.id,n.dataset.k=Je(w),w.fondo&&(n.dataset.fondo=""),g("i"),g("b",w.n),g("small");let b=g("em");if(b.innerHTML=ct,b.hidden=!T.includes(w.id)||C==="favoritos",C==="favoritos"&&!we&&
a<9&&!I&&g("kbd","⇧"+(a+1)),n.onclick=()=>I?Z(w.id):be(w.id),i.append(n),I&&w.mio){let L=document.createElement("div");L.className="cb-mio",L.innerHTML='<input type="text" maxlength="28" aria-label="Nombre"><label clas\
s="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>';let[te,Q]=L.querySelectorAll("input");te.value=w.n,Q.checked=!!w.fondo,te.onchange=()=>{w.
n=te.value.trim()||w.n,De(w)},Q.onchange=()=>{xe(w.id),w.fondo=Q.checked,De(w)},L.lastChild.onclick=()=>he(w),i.append(L)}Ie(w.id)});let x=C==="mios"&&!X.length?"Aquí van los tuyos: tu cortina, la voz de un hermano, un e\
fecto que te guste. Se guardan solo en este equipo.":C==="fondos"?"Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.":I?"Toca los que quieras tener a mano. Hasta "+lt+".":C==="favoritos"&&
!d.length?"Toca «Elegir favoritos» y marca los que más uses.":"";clearTimeout(je),oa(x),r("son-elige").setAttribute("aria-pressed",String(I)),r("son-elige").lastChild.textContent=I?"Listo":C==="mios"?"Cambiar o quitar":
"Elegir favoritos",document.querySelectorAll("#cb-son-g button").forEach(w=>w.setAttribute("aria-pressed",String(w.dataset.grupo===C)))}let wa="",je=0,oa=i=>{wa=i;let d=r("son-nota");d.dataset.tono="",d.textContent=i,d.hidden=
!i},ia=(i,d)=>{let T=r("son-nota");T.hidden=!1,T.dataset.tono=d||"",T.textContent=i,clearTimeout(je),je=setTimeout(()=>oa(wa),6e3)};function Ie(i){let d=r("sonidos").querySelector('[data-sonido="'+i+'"]'),T=Ee(i);if(!d||
!T)return;let x=U.get(i),w=d.firstChild;if(d.setAttribute("aria-pressed",String(!!x)),d.toggleAttribute("data-espera",S.has(i)),d.toggleAttribute("data-sigue",!!x&&!x.dura),d.querySelector("small").textContent=ta(T),w.style.
transition="none",w.style.transform="",x&&x.dura){let a=(Date.now()-x.desde)/1e3;w.style.transform=`scaleX(${Math.min(1,a/x.dura)})`,w.offsetWidth,w.style.transition="transform "+Math.max(0,x.dura-a)+"s linear",w.style.transform=
"scaleX(1)"}}let ra=(i,d)=>{let T=r("sonidos").querySelector('[data-sonido="'+i+'"]');T&&(T.setAttribute("aria-pressed","true"),setTimeout(()=>Ie(i),d*1e3))},z=i=>{C=i,v.grupoSon=i,ie(),Pe(),$()};function Z(i){let d=_e().
slice(),T=d.indexOf(i);if(T>=0)d.splice(T,1);else if(d.length>=lt){ia("Ya tienes "+lt+". Quita uno para poner otro.","ojo");return}else d.push(i);v.favs=d,ie();let x=r("sonidos").scrollTop;Pe(),r("sonidos").scrollTop=x}let ee=(i,d)=>new Promise(
(T,x)=>{let w=indexedDB.open("af-cabina",1);w.onupgradeneeded=()=>w.result.createObjectStore("sonidos",{keyPath:"id"}),w.onerror=()=>x(w.error),w.onsuccess=()=>{let a=w.result,n=a.transaction("sonidos",i),g=d(n.objectStore(
"sonidos"));n.oncomplete=()=>{a.close(),T(g&&g.result)},n.onabort=n.onerror=()=>{a.close(),x(n.error)}}}),De=({id:i,n:d,d:T,fondo:x,gana:w,blob:a,cuando:n})=>ee("readwrite",g=>g.put({id:i,n:d,d:T,fondo:x,gana:w,blob:a,cuando:n,
mio:!0})).catch(()=>ia("No se pudo guardar en este equipo.","mal"));async function he(i){xe(i.id),X=X.filter(d=>d!==i),V.delete(i.id),v.favs&&(v.favs=v.favs.filter(d=>d!==i.id),ie()),Pe(),await ee("readwrite",d=>d.delete(
i.id)).catch(()=>{})}function ye(i){let d=i.getChannelData(0),T=i.numberOfChannels>1?i.getChannelData(1):d,x=Math.round(i.sampleRate*.4),w=0,a=0;for(let n=0;n<d.length;n+=x>>1){let g=0,b=Math.min(d.length,n+x);for(let L=n;L<
b;L++){let te=d[L],Q=T[L];g+=te*te+Q*Q;let ue=Math.max(Math.abs(te),Math.abs(Q));ue>a&&(a=ue)}w=Math.max(w,g/(2*x))}return Math.min(6,.26/(Math.sqrt(w)+1e-6),1.3/(a+1e-6))}async function Ne(i){h();let d=0,T=null;for(let x of i){
if(x.size>oo){ia("«"+x.name+"» pesa demasiado: hasta 30 MB.","mal");continue}ia("Preparando «"+x.name+"»…");try{let w=await ma(await x.arrayBuffer()),a="mio-"+Date.now().toString(36)+d,n=(x.name.replace(/\.[^.]+$/,
"").replace(/[_-]+/g," ").replace(/\s+/g," ").trim()||"Mi sonido").slice(0,28);T={id:a,n:n.charAt(0).toUpperCase()+n.slice(1),d:w.duration<60?Math.max(1,Math.round(w.duration))+" s":Math.round(w.duration/60)+" min",fondo:w.
duration>45,gana:ye(w),blob:x,cuando:Date.now(),mio:!0},await De(T),X.push(T),V.set(a,w),d++}catch{ia("«"+x.name+"» no se pudo abrir: no parece un archivo de sonido.","mal");return}}d&&(C="mios",v.grupoSon=C,ie(),Pe(),
Fe(),ia(d===1?"«"+T.n+"» quedó en «Míos».":d+" sonidos quedaron en «Míos»."))}ee("readonly",i=>i.getAll()).then(i=>{X=(i||[]).sort((d,T)=>d.cuando-T.cuando),Pe()}).catch(()=>{});function Fe(){let i=r("son-g"),d=i.
querySelector("[aria-pressed=true]");d&&i.scrollTo({left:d.offsetLeft-i.offsetLeft-(i.clientWidth-d.offsetWidth)/2,behavior:"smooth"})}return document.querySelectorAll("#cb-son-g button").forEach(i=>{i.onclick=()=>{z(i.dataset.
grupo),Fe()}}),r("son-elige").onclick=()=>{I=!I,Pe()},r("son-mas").querySelector("input").onchange=i=>{let d=[...i.target.files];i.target.value="",d.length&&Ne(d)},r("e-vol").value=v.volSon==null?80:v.volSon,r("e-vol").oninput=
i=>{v.volSon=Number(i.target.value),ie(),ce&&f.gain.setTargetAtTime(He(),ce.currentTime,.03)},r("e-fon").value=v.volFon==null?80:v.volFon,r("e-fon").oninput=i=>{v.volFon=Number(i.target.value),ie(),ce&&A.gain.setTargetAtTime(
ve(),ce.currentTime,.03)},C=["favoritos",...Ja.map(i=>i[0])].includes(v.grupoSon)?v.grupoSon:"favoritos",Pe(),{conectar:Ye,preparar:$,tocar:be,parar:xe,pararTodo:Ze,pararFondo:ba,nivelar:pe,fondo:Y,suenan:()=>U.size,largo:()=>[
...U.values()].some(i=>!i.dura||i.dura>2.5),probar:i=>{oe=i,Ze(.05)},favorito:i=>{let d=_e()[i];d&&be(d)},_:()=>({vivos:[...U.keys()],hechos:V.size,pide:[...S],fallo:[...Te],grupo:C,favs:_e(),mios:X.map(i=>({id:i.id,n:i.
n,gana:i.gana,fondo:i.fondo})),fondo:(Y()||{}).id||"",volumen:f?f.gain.value:0,baja:k?k.gain.value:1})}}var Rt=[["natural","Natural","Tu voz tal como es"],["locutor","Locutor","Voz con más cuerpo"],["templo","Templo","Iglesia grande"],["eco","Eco","Repite lo último"],["telefono","Teléfono","Como una llamada"],["antigua",
"Radio antigua","Como las de antes"],["profunda","Voz profunda","Grave y solemne"]],no=["Suave","Normal","Fuerte"],_t=o=>`
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hi\
dden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${o.efecto}</i>Sonidos</h2>${Dt(o)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${o.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${Rt.map(([r,v,ie])=>`<button type="button" data-voz="${r}" aria-pressed="false"><b>${v}</b><small>${ie}</small></button>`).join("")}</d\
iv>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${no.map((r,v)=>`<button type="button" data-fuerza="${v}" aria-pressed="false">${r}</button>`).join("")}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`,io=`registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`,ut=new WeakMap;async function zt(o){if(!ut.has(o)){let r=URL.createObjectURL(new Blob([io],{type:"text/javas\
cript"}));ut.set(o,o.audioWorklet.addModule(r).finally(()=>URL.revokeObjectURL(r)))}return await ut.get(o),new AudioWorkletNode(o,"af-grave",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1]})}function ro(o,r){let v=Math.
round(r*o.sampleRate),ie=o.createBuffer(2,v,o.sampleRate);for(let h=0;h<2;h++){let we=ie.getChannelData(h),me=0;for(let ce=0;ce<v;ce++){let _=ce/v,f=.5*Math.pow(1-_,1.5)+.05;me+=(Math.random()*2-1-me)*f,we[ce]=me/Math.sqrt(
f)*Math.pow(10,-3*_)*Math.min(1,ce/500)}}return ie}function so(o){let r=o.sampleRate*3,v=o.createBuffer(1,r,o.sampleRate),ie=v.getChannelData(0);for(let h=0;h<r;h++)ie[h]=(Math.random()*2-1)*.1;for(let h=0;h<46;h++){let we=Math.
floor(Math.random()*(r-300)),me=Math.pow(Math.random(),3)*1.6+.25;for(let ce=0;ce<120;ce++)ie[we+ce]+=(Math.random()*2-1)*me*Math.exp(-ce/16)}return v}var lo=o=>{let r=new Float32Array(1025);for(let v=0;v<1025;v++)r[v]=Math.
tanh(o*(v/512-1))/Math.tanh(o);return r};function co(o,r,v,ie){let h=C=>{let I=o.createGain();return I.gain.value=C,I},we=h(1),me=h(1),ce=[],_=(C,I,X,F)=>{let se=o.createBiquadFilter();return se.type=C,se.frequency.value=
I,X!=null&&(se.Q.value=X),F!=null&&(se.gain.value=F),se},f=(...C)=>{C.reduce((I,X)=>(I.connect(X),X))},A=(C,I)=>{let X=o.createDynamicsCompressor();return X.threshold.value=C,X.knee.value=10,X.ratio.value=I,X.attack.value=
.004,X.release.value=.16,X},k=C=>{let I=o.createWaveShaper();return I.curve=lo(C),I.oversample="2x",I},y=!1,oe=.06;if(r==="locutor")f(we,_("lowshelf",160,null,[3,5,7][v]),_("peaking",390,1,[-2,-3,-4][v]),_("peaking",3300,
.9,[2.5,4,5.5][v]),_("highshelf",9500,null,[1,2,3][v]),A(-30,4),h([.8,.72,.64][v]),me);else if(r==="templo"){y=!0,oe=3.2;let C=o.createDelay(.1),I=o.createConvolver();C.delayTime.value=.022,I.buffer=ro(o,3),f(we,C,_("hig\
hpass",220),_("lowpass",5200),I,h([.45,.85,1.5][v]),me)}else if(r==="eco"){y=!0,oe=4;let C=o.createDelay(1),I=h([.3,.42,.55][v]),X=_("lowpass",3200),F=_("highpass",240);C.delayTime.value=.33,f(we,X,F,C,h([.34,.5,.68][v]),
me),C.connect(I),I.connect(X)}else if(r==="telefono")f(we,_("highpass",430),_("highpass",430),_("lowpass",3e3),_("lowpass",3e3),_("peaking",1700,1,5),A(-26,6),h([1.4,2.2,3.4][v]),k([1.2,2,3.2][v]),h([.66,.39,.26][v]),me);else if(r===
"antigua"){let C=o.createDelay(.05),I=o.createOscillator(),X=h(5e-4),F=o.createBufferSource(),se=h([.1,.17,.28][v]),V=_("highpass",520);C.delayTime.value=.008,I.frequency.value=.9,I.connect(X),X.connect(C.delayTime),I.start(),
F.buffer=so(o),F.loop=!0,F.start(),f(we,A(-28,5),h([1.8,2.8,4.4][v]),k([1.6,2.6,4][v]),C,V,_("highpass",520),_("lowpass",2500),_("lowpass",2500),_("peaking",1150,1.1,4),h([.56,.4,.31][v]),me),F.connect(se),se.connect(V),
ce.push(I,F)}else r==="profunda"&&(ie.parameters.get("r").value=[.87,.8,.73][v],f(we,ie,_("lowshelf",170,null,3),_("peaking",2600,.8,3),h(.8),me),oe=.08);return{e:we,s:me,seco:y,cola:oe,quitar:()=>{ce.forEach(C=>{try{C.stop()}catch{}});
try{me.disconnect(),r==="profunda"&&ie.disconnect()}catch{}}}}function It({$:o,O:r,recordar:v,motor:ie,pintar:h,yo:we,movil:me,mesa:ce}){let _=null,f,A,k,y,oe,C=!1,I=0,X=!1,F={id:r.voz==="locutor"?"locutor":"natural",rama:null,
grave:null},se={id:"natural",rama:null,grave:null},V=()=>C?se:F,K=Pt({$:o,O:r,recordar:v,motor:ie,movil:me,pintar:h,agachar:m=>ce().agachar(m),frenar:()=>ce().frenar(),calla:()=>ce().hacerSitio()}),S=(m,$)=>o("p-voz").querySelectorAll(
m).forEach($),U=m=>{let $=(r.fuerza||{})[m];return $==null?1:$},Te=(m,$,be)=>{let Ae=_.currentTime,Le=m.gain,xe=Le.value;Le.cancelScheduledValues(Ae),Le.setValueAtTime(xe,Ae),Le.linearRampToValueAtTime($,Ae+be)};function _e(m){
_=m.ctx,f=m.G,A=f(1),F.seco=f(1),F.sale=f(1),k=f(1),y=f(1),oe=f(1),se.seco=f(1),se.sale=f(0),A.connect(F.seco),F.seco.connect(F.sale),F.sale.connect(y),y.connect(oe),se.seco.connect(se.sale),se.sale.connect(oe),k.connect(
m.maestro);let $=K.conectar(m,k);return _.audioWorklet?zt(_).then(be=>{F.grave=be,F.id==="profunda"&&Ee(F)}).catch(Re):Re(),F.id!=="natural"&&Ee(F),{entra:A,sale:F.sale,oreja:oe,sonidos:$}}let Re=()=>{X=!0,S("[data-voz=p\
rofunda]",m=>{m.hidden=!0}),V().id==="profunda"&&P("natural")};function Ee(m){if(!_)return;let $=m.rama;if(m.rama=null,$)try{Te($.e,0,.03),$.seco||Te($.s,0,.03),setTimeout(()=>{(!m.rama||m.rama.id!=="profunda"||$.id!=="p\
rofunda")&&$.quitar();try{A.disconnect($.e)}catch{}},$.cola*1e3+60)}catch{}if(m.id!=="natural"&&(m.id!=="profunda"||m.grave)){if($&&$.id==="profunda"&&m.id==="profunda"){m.rama=$,m.grave.parameters.get("r").value=[.87,.8,
.73][U(m.id)],Te($.e,1,.03),Te($.s,1,.03);return}m.rama=co(_,m.id,U(m.id),m.grave),m.rama.id=m.id,m.rama.e.gain.value=0,A.connect(m.rama.e),m.rama.s.connect(m.sale),Te(m.rama.e,1,.03)}Te(m.seco,!m.rama||m.rama.seco?1:0,.03)}
function P(m){let $=V();m===$.id||m==="profunda"&&X||($.id=m,C||(r.voz=m,v()),Ee($),M(),h())}function J(m){if(m!==C){if(ie(),clearTimeout(I),K.probar(m),C=m,m)se.id=F.id,A.connect(se.seco),!se.grave&&!X&&zt(_).then($=>{se.
grave=$,C&&se.id==="profunda"&&Ee(se)}).catch(()=>{}),Ee(se),Te(k,0,.01);else{se.id="natural",Ee(se);try{A.disconnect(se.seco)}catch{}I=setTimeout(()=>Te(k,1,.03),260)}Te(se.sale,m?1:0,.04),Te(y,m?0:1,.04),M(),h()}}let He=()=>{
let m=se.id;J(!1),P(m)};function ve(m,$){let be=0,Ae=0,Le="",xe=!1,ea=0,Ze=0;m.addEventListener("pointerdown",pe=>{pe.button||(ie(),Le=V().id,xe=!1,Ae=performance.now(),ea=pe.clientX,Ze=pe.clientY,clearTimeout(be),be=setTimeout(
()=>{xe=!0,P($)},pe.pointerType==="mouse"?0:80))});let Me=pe=>{if(!Ae)return;clearTimeout(be);let Y=performance.now()-Ae>450;Ae=0,pe.type==="pointercancel"?xe&&P(Le):P(Y?Le:Le===$?"natural":$)};m.addEventListener("pointe\
rmove",pe=>{Ae&&performance.now()-Ae<350&&Math.hypot(pe.clientX-ea,pe.clientY-Ze)>14&&Me({type:"pointercancel"})}),m.addEventListener("pointerup",Me),m.addEventListener("pointercancel",Me),m.addEventListener("contextmenu",
pe=>pe.preventDefault()),m.addEventListener("click",pe=>{pe.detail===0&&(ie(),P(V().id===$?"natural":$))})}let Ye="";function ma(m){if(m){if(Ye)return;Ye=V().id==="eco"?"natural":V().id,ie(),P("eco")}else Ye&&(P(Ye),Ye="")}
function M(){let m=we(),$=V();S("[data-voz]",Me=>Me.setAttribute("aria-pressed",String(Me.dataset.voz===$.id))),o("fuerza").hidden=$.id==="natural",S("[data-fuerza]",Me=>Me.setAttribute("aria-pressed",String(Number(Me.dataset.
fuerza)===U($.id))));let be=o("e-prueba"),Ae=o("e-sacar"),Le=C?m.oye?"Probando: solo tú lo oyes":"Probando. Enciende «Oírme en mis audífonos»":"Solo lo oyes tú; los oyentes, no",xe="Sacar al aire: "+Se(se.id);be.hidden=
!m.aire,be.firstChild.checked=C,be.dataset.si=String(C),o("p-efectos").dataset.prueba=o("p-voz").dataset.prueba=String(C),be.querySelector("small").textContent!==Le&&(be.querySelector("small").textContent=Le),Ae.hidden=!C||
se.id===F.id,Ae.setAttribute("aria-label",xe);let ea="Un toque lo deja puesto. Apretado, dura lo que aprietes."+(m.aire||m.oye?"":" Para probarlos, enciende «Oírme en mis audífonos» o grábate."),Ze=o("e-dice");Ze.textContent!==
ea&&(Ze.textContent=ea),o("e-probar").hidden=m.aire||!m.abierto}S("[data-voz]",m=>{m.dataset.voz==="natural"?m.onclick=()=>P("natural"):ve(m,m.dataset.voz)}),S("[data-fuerza]",m=>{m.onclick=()=>{r.fuerza=Object.assign({},
r.fuerza,{[V().id]:Number(m.dataset.fuerza)}),v(),Ee(V()),M()}}),o("e-prueba").firstChild.onchange=m=>J(m.target.checked),o("e-sacar").onclick=He;function Se(m){return(Rt.find($=>$[0]===m)||[])[1]}return M(),{conectar:_e,
son:K,tecla:ma,pintar:M,voz:P,activa:()=>F.id,nombre:()=>Se(F.id),quitar:()=>{J(!1),P("natural")},acabo:()=>{J(!1),K.pararTodo(.3),F.id!=="locutor"&&P("natural")},_:()=>({activa:V().id,enAire:F.id,prueba:C,nivel:U(V().id),
son:K._(),grave:!!F.grave,aire:k?k.gain.value:1})}}var uo=[1875,2344,2812],dt=/head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i,fo=/bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i,Nt=o=>new Promise(r=>setTimeout(r,o)),Vt=o=>`
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${o.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${o.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;function po(o){o=o.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"");let r=/^(.+?)\s*\((.+)\)$/.exec(o),v=r?r[1]:o,ie=r?r[2].replace(
/\s*(high definition )?audio( device)?$/i,""):"";return/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(r?r[2]:"")?"Pantalla "+v:(dt.test(v)?"Audífonos":/^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.
test(v)?"Parlantes":v)+(ie?" · "+ie:"")}function Ot({$:o,O:r,recordar:v,motor:ie,suave:h,hoja:we,cerrarHoja:me,avisar:ce,pintar:_,abrirMic:f,yo:A}){let k=null,y=null,oe=null,C=null,I=!1,X=!1,F=!1,se="",V="",K="",S=0,U=[],
Te=()=>r.volOido==null?100:r.volOido,_e=(z,Z)=>{z.textContent!==Z&&(z.textContent=Z)};function Re(z){k=z.ctx,y=z.G(1),oe=z.G(0),C=z.G(Te()/100);let Z=z.limitador();return z.voz.connect(oe),oe.connect(y),y.connect(Z),Z.connect(
C),C.connect(k.destination),ve(),y}function Ee(z){z=z.filter(ee=>ee.kind==="audiooutput"&&ee.label);let Z=z.find(ee=>ee.deviceId==="default");U=z.filter(ee=>ee.deviceId&&!/^(default|communications)$/.test(ee.deviceId)).map(
ee=>({id:ee.deviceId,t:ee.label,n:po(ee.label),base:!!Z&&Z.label.endsWith(ee.label)})),ve()}let P=()=>U.find(z=>z.id===r.salida)||U.find(z=>z.base)||{id:"",t:"",n:""},J=()=>U.length>1&&!!(k&&k.setSinkId),He=()=>[r.salida||
""].concat(A().mics.map(z=>z.id),U.map(z=>z.id)).join("|");async function ve(){if(!k||!k.setSinkId)return;let z=U.some(Z=>Z.id===r.salida)?r.salida:"";if(k.sinkId!==z){try{await k.setSinkId(z)}catch{if(z)try{await k.setSinkId(
"")}catch{}}k.state!=="running"&&k.resume().catch(()=>{})}}let Ye=z=>{z.setSinkId&&U.some(Z=>Z.id===r.salida)&&z.setSinkId(r.salida).catch(()=>{})};function ma(z,Z){let ee=(he,ye)=>{let Ne=document.createElement("option");
Ne.value=he,Ne.textContent=ye,z.appendChild(Ne)},De=U.find(he=>he.base);ee("",De?De.n+" (la de este equipo)":"La de este equipo"),U.forEach(he=>{he!==De&&ee(he.id,he.n)}),z.value=U.some(he=>he.id===r.salida&&he!==De)?r.salida:
"",z.onchange=async()=>{r.salida=z.value,v(),se="",I&&h(oe,0,.005),await ve(),Z()}}let M=()=>{let z=A().flujo;return!!z&&z.getAudioTracks()[0].getSettings().echoCancellation===!0},Se=()=>X||I||!!r.oirme&&!F,m=()=>{A().flujo&&
r.modo!=="mesa"&&!M()&&!Se()&&f(!0)};async function $(z){if(X||A().ocupado)return;if(I){r.oirme=!1,v(),Ae();return}r.oirme=!0,v(),X=!0,F=!1,ie(),_();let Z="";try{if((!A().flujo||M())&&!await f(!!A().flujo))return;Z=A().fase===
"lista"?await Le():se===He()||dt.test(P().t)?"bien":"aire"}finally{X=!1,_()}Z==="bien"?be():Z==="bocina"?(F=!0,m(),z?ce("Eso suena por la bocina. Conecta tus audífonos para oírte."):xe("bocina")):Z==="aire"?xe("aire"):
z||ce("Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.")}function be(){A().flujo&&(I=!0,F=!1,se=He(),Ge=Y=wa=Pe=0,pe.length=0,h(oe,1,.04),_(),setTimeout(_,1600))}function Ae(){
I=!1,oe&&h(oe,0,.008),_(),A().fase==="lista"&&m()}async function Le(){for(let d=0;d<12&&!A().senal;d++)await Nt(100);if(!A().senal)return"sordo";let z=A().crudo,Z=new Float32Array(z.frequencyBinCount),ee=k.sampleRate/z.fftSize,
De=uo.map(d=>Math.round(d/ee)),he=k.currentTime+.14,ye=[];z.smoothingTimeConstant=0,De.forEach((d,T)=>{let x=k.createOscillator(),w=k.createGain(),a=he+T*.17;x.frequency.value=d*ee,w.gain.setValueAtTime(0,a),w.gain.linearRampToValueAtTime(
.13,a+.012),w.gain.setValueAtTime(.13,a+.09),w.gain.exponentialRampToValueAtTime(4e-4,a+.27),x.connect(w),w.connect(k.destination),x.start(a),x.stop(a+.3)});for(let d=performance.now()+1250;performance.now()<d;await Nt(15))
z.getFloatFrequencyData(Z),ye.push({t:k.currentTime,nota:De.map(T=>Math.max(Z[T-1],Z[T],Z[T+1])),lado:De.map(T=>Math.max(Z[T-5],Z[T+5]))});if(ye.length<20)return"sordo";let Ne=d=>d.sort((T,x)=>T-x)[d.length>>1],Fe=r.fuga&&
r.fuga.con===He()?Math.min(-40,r.fuga.db+8):-66,i=0;S=-99;for(let d=0;d<.6;d+=.015){let T=De.map((x,w)=>{let a=he+w*.17+d,n=ye.filter(L=>L.t>=a+.02&&L.t<=a+.1),g=ye.filter(L=>L.t>=a-.075&&L.t<=a-.01);if(!n.length||!g.length)
return 0;let b=Ne(n.map(L=>L.nota[w]));return b>Fe&&b-Ne(n.map(L=>L.lado[w]))>8&&b-Ne(g.map(L=>L.nota[w]))>8?b:0}).filter(Boolean);T.length>i&&(i=T.length,S=Math.min(...T),K=i+" de 3, "+Math.round(S)+" dB, "+Math.round(d*
1e3)+" ms")}return i||(K="ninguno"),i>1?"bocina":"bien"}function xe(z){let Z=()=>{me(),r.oirme=!1,v()},ee=()=>{me(),I&&(I=!1,h(oe,0,.008)),$()},De=()=>{me(),F=!1,M()?f(!0).then(be):be()},[he,ye,Ne]={bocina:["Eso sonó por\
 la bocina","<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra vez.</p>",[["Ahora no",Z],["Sí, son audífonos",
()=>{r.fuga={con:He(),db:Math.round(S)},v(),De()}],["Probar otra vez",ee,"fuerte"]]],aire:["¿Tienes puestos los audífonos?","<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>",[["Todavía \
no",()=>{Z(),m()}],["Sí, oírme",De,"fuerte"]]],nada:["Si no te oyes",'<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene q\
ue mover.</li>'+(A().fase==="lista"?"<li>Toca «Probar»: suenan tres toques suaves.</li>":"")+"</ul>",A().fase==="lista"?[["Cerrar",me],["Probar",ee,"fuerte"]]:[["Entendido",me,"fuerte"]]]}[z];we(he,ye+(J()?'<label>Por \
dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>':""),Ne),o("salida")&&ma(o("salida"),()=>{(z!=="aire"||dt.test(P().t))&&
ee()})}function ea(){V||(V=He()),I&&h(oe,0,.005)}function Ze(){let z=V!==He();if(V="",ve(),!z){I&&h(oe,1,.05);return}let Z=I;I=!1,se="",F=!1,_(),A().fase==="lista"?r.oirme&&A().flujo&&setTimeout(()=>{!I&&r.oirme&&$(!0)},
700):Z&&(ce("Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme»."),F=!0,m())}let Me=new Float32Array(512),pe=[],Y=0,ba=0,Ge=0,Je=0,ta=0,Pe=0,wa=0;function je(z){if(!I){pe.length=0;return}let Z=A().crudo;
Z.smoothingTimeConstant=0,Z.getFloatFrequencyData(Me);let ee=8,De=1e-12,he=0;for(let Fe=8;Fe<420;Fe++)De+=Math.pow(10,Me[Fe]/10),Me[Fe]>Me[ee]&&(ee=Fe);let ye=10*Math.log10(De);if(Ge){if(z-Ge>150&&(ta=Math.min(ta,ye)),z-
Ge<560)return;if(Ge=0,pe.length=0,Y=-30,ta>Je-10){Pe=z+Math.min(9e4,4e3*Math.pow(3,wa++)),h(oe,1,.05);return}I=!1,F=!0,se="",_(),ce("Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos."),m();return}
pe.push(ye),pe.length>12&&pe.shift(),Je=pe.reduce((Fe,i)=>Fe+i,0)/pe.length;for(let Fe=ee-2;Fe<=ee+2;Fe++)he+=Math.pow(10,Me[Fe]/10);Y=Me[ee]>-34&&he>.8*De&&Math.abs(ee-ba)<2?Y+1:Math.min(Y,0),ba=ee;let Ne=z>Pe&&pe.length===
12&&Je>-42&&Math.max(...pe)-Math.min(...pe)<8;(Y>=4||Ne)&&(Ne||(Je=ye),Ge=z,ta=0,h(oe,0,.004))}let oa=()=>fo.test(P().t)||!!k&&(k.baseLatency||0)+(k.outputLatency||0)>.15;function ia(){let z=o("oirme"),Z=A();z.setAttribute(
"aria-checked",String(I)),z.dataset.prueba=String(X),_e(z.querySelector("b"),X?"Un momento…":I?"Te estás oyendo":"Oírme en mis audífonos"),_e(z.querySelector("small"),X?Z.fase==="lista"?"Suenan tres toques suaves":"\
Preparando el micrófono":I?Z.mudo?"Solo tú: los oyentes no te escuchan":oa()?"Sin cable te llega un poco tarde":"Igual que sale al aire":"Tu voz con la música, al momento"),o("oidos-mas").hidden=!I&&Te()===100,o("oido\
-no").hidden=!I}o("oirme").onclick=()=>$(),o("oido-no").onclick=()=>xe("nada"),o("voido").value=Te(),o("voido").oninput=z=>{r.volOido=Number(z.target.value),v(),C&&h(C,r.volOido/100,.03)};let Ie=null,ra=null;return{conectar:Re,
leer:Ee,por:Ye,oye:()=>I,sinEco:Se,alternar:$,antes:ea,cambio:Ze,vigilar:je,pintar:ia,revisar:ve,abierto:()=>{r.oirme&&!I&&A().fase==="lista"&&$(!0)},cerrado:()=>{I=!1,oe&&h(oe,0,.008)},_:()=>{y&&!Ie&&(Ie=k.createAnalyser(),
Ie.fftSize=2048,C.connect(Ie),ra=new Float32Array(2048));let z=0;if(Ie){Ie.getFloatTimeDomainData(ra);for(let Z of ra)z=Math.max(z,Math.abs(Z))}return{si:I,probando:X,bocina:F,eco:M(),oye:z,medida:K,sale:P().n,salidas:U.
map(Z=>Z.n)}}}}var Fa="audio/webm;codecs=opus",Bt=[1e3,2e3,4e3,8e3,15e3],mo=600*1e3,Ht=1600,bo=/iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i,Qe={mic:'<\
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
oke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>'},Ft=o=>{o=Math.max(0,Math.floor(o));let r=Math.floor(
o/3600),v=Math.floor(o/60)%60,ie=o%60;return(r?r+":":"")+String(v).padStart(2,"0")+":"+String(ie).padStart(2,"0")},vo=o=>(o/1048576<10?(o/1048576).toFixed(1).replace(".",","):Math.round(o/1048576))+" MB",ho=(o,r)=>`
<div id="cb" data-fase="lista" data-vista="mic">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${r.shortcode}" aria-label="Volver a la radio">${Qe.atras}</a>
    <div class="cb-marca">${o}<h1>Cabina</h1></div>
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
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${Vt(Qe)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${rt}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button></di\
v>${St(Qe)}
        <div class="cb-mando">${st}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${Qe.mic}Micrófono</button>
          <button type="button" data-ver="musica">${Qe.nota}Música</button>
          <button type="button" data-ver="sonidos">${Qe.efecto}Sonidos</button>
          <button type="button" data-ver="programa">${Qe.hojita}Programa</button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${Qe.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
${At(Qe)}
    <div class="cb-der">
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data\
-lado="voz">Tu voz</button></div>
${Mt(Qe)}
${_t(Qe)}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${Qe.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${Qe.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false\
">${Qe.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${Qe.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></lab\
el>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>
      </section>
    </div>
  </div>
${kt(Qe)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div>\
</div></div>
</div>`,go=o=>({ayuda:["Cómo salir en vivo",`<ol class="cb-lista">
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
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${o.officialHost}</dd><dt>Puerto</dt><dd>${o.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps\
</dd></dl>`]});function Ut({CFG:o,letras:r,donde:v,limpiarTitulo:ie,movil:h}){let we=document.getElementById("webdj-original");we&&(we.hidden=!0);let me=document.getElementById("footer");me&&(me.hidden=!0);let ce=document.
createElement("div");ce.innerHTML=ho(r,o).trim(),v.insertAdjacentElement("afterbegin",ce.firstChild);let _=document.getElementById("cb"),f=e=>document.getElementById("cb-"+e),A={usuario:"",microfono:"",modo:"voz",kbps:128,
vol:100,copia:!0,titulo:"",habla:"",recientes:[]};try{A=Object.assign(A,JSON.parse(localStorage.getItem("af:cabina")||"{}"))}catch{}"mic"in A&&(h?A.microfono=A.mic:A.mic&&A.vol>130&&(A.vol=100),delete A.mic);let k=()=>{try{
localStorage.setItem("af:cabina",JSON.stringify(A))}catch{}},y="lista",oe=!1,C=!1,I=0,X=0,F=null,se=null,V=null,K=!1,S=0,U=0,Te=0,_e=0,Re=0,Ee=!1,P=null,J=null,He=!1,ve=null,Ye=null,ma=null,M=null,Se,m,$,be,Ae,Le,xe,ea,Ze,
Me,pe,Y=null,ba=null,Ge=!1,Je=!1,ta,Pe=A.microfono||"",wa=0,je=0,oa=!1,ia=!1,Ie="",ra=0,z=new Set,Z=new Float32Array(1024);function ee(){if(!M){M=new(window.AudioContext||window.webkitAudioContext);let e=D=>{let de=M.createGain();
return de.gain.value=D,de},l=()=>{let D=M.createDynamicsCompressor();return D.threshold.value=-3,D.knee.value=0,D.ratio.value=20,D.attack.value=.002,D.release.value=.2,D};Se=e(1),m=l(),$=M.createMediaStreamDestination();
try{$.channelCount=2}catch{}Se.connect(m),m.connect($),be=e(A.vol/100),ea=e(1),Ae=M.createBiquadFilter(),Ae.type="highpass",Ae.frequency.value=80,Le=M.createDynamicsCompressor(),Le.threshold.value=-26,Le.knee.value=14,Le.
ratio.value=3,Le.attack.value=.005,Le.release.value=.25,Ze=M.createAnalyser(),Ze.fftSize=1024,pe=M.createAnalyser(),pe.fftSize=256,pe.smoothingTimeConstant=.72,be.connect(Ze),be.connect(pe);let c=Oe.conectar({ctx:M,G:e,maestro:Se});
xe=c.entra,c.sale.connect(ea),ea.connect(Se);let E=se=Ke.conectar({ctx:M,voz:c.oreja,G:e,limitador:l});c.sonidos.connect(E),De(),Me=M.createAnalyser(),Me.fftSize=512,m.connect(Me),Ve.conectar({ctx:M,maestro:Se,casa:E,G:e});
let G=M.createConstantSource();G.offset.value=0,G.connect(Se),G.start(),setTimeout(Oe.son.preparar,h?600:1500)}return M.state!=="running"&&M.resume().catch(()=>{}),M}function De(){if(M){try{be.disconnect(Ae)}catch{}try{be.
disconnect(xe)}catch{}Ae.disconnect(),Le.disconnect(),A.modo==="mesa"?be.connect(xe):(be.connect(Ae),Ae.connect(Le),Le.connect(xe))}}let he=(e,l,c=.02)=>{M&&e.gain.setTargetAtTime(l,M.currentTime,c)};async function ye(e){
if(Ge)return!1;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return aa("Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.","mal"),!1;Ge=!0,ee(),We(),!oa&&!e&&aa("Abrie\
ndo el micrófono… Si el navegador te pregunta, toca «Permitir».","ojo");let l=setTimeout(()=>{Ge=!1,We(),aa("El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abri\
rlo y entra otra vez.","mal")},9e3),c=A.modo!=="mesa",E={echoCancellation:c&&!Ke.sinEco(),noiseSuppression:c,autoGainControl:c,channelCount:{ideal:c?1:2}};await x();let G=w();G?E.deviceId={exact:G.id}:Pe&&(E.deviceId={exact:Pe});
try{let D;try{D=await navigator.mediaDevices.getUserMedia({audio:E})}catch(Xe){if(!E.deviceId||!/NotFound|Overconstrained/.test(Xe.name))throw Xe;Pe="",delete E.deviceId,D=await navigator.mediaDevices.getUserMedia({audio:E})}
!h&&!E.deviceId&&(await x(),G=w(),G&&i(D.getAudioTracks()[0].label)!==G.n&&(D.getTracks().forEach(Xe=>Xe.stop()),D=await navigator.mediaDevices.getUserMedia({audio:Object.assign(E,{deviceId:{exact:G.id}})})));let de=n();
return Ne(),Y=D,ba=M.createMediaStreamSource(D),ba.connect(be),ta=M.createAnalyser(),ta.fftSize=1024,ba.connect(ta),wa=Date.now(),je=0,D.getAudioTracks()[0].addEventListener("ended",()=>{Y===D&&(Ne(),Ke.cerrado(),aa("El \
micrófono se desconectó. Conéctalo y toca el círculo.","mal"),We(),y!=="lista"&&Fe())}),ue=Date.now(),Q=-99,de!==n()&&(Je=!1),await a(),!0}catch(D){let de=D&&D.name;return aa(de==="NotAllowedError"||de==="SecurityErr\
or"?h?"El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.":"El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite e\
l micrófono y vuelve a intentar.":de==="NotFoundError"?"No encuentro ningún micrófono. Conecta uno y vuelve a tocar.":de==="NotReadableError"?"Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.":"No\
 se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.","mal"),!1}finally{clearTimeout(l),Ge=!1,We()}}function Ne(){if(ba){try{ba.disconnect()}catch{}ba=null}if(Y){let e=Y;Y=null,e.getTracks().forEach(l=>l.
stop())}}function Fe(){setTimeout(()=>{!Y&&y!=="lista"&&ye().then(e=>{e||Fe()})},2500)}let i=e=>e.replace(/^(predeterminado|default)\s*-\s*/i,"").replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i,"").replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i,
"$1"),d=[],T=0;async function x(){let e=[];try{e=await navigator.mediaDevices.enumerateDevices()}catch{}Ke.leer(e),e=e.filter(c=>c.kind==="audioinput"&&c.label);let l=e.find(c=>c.deviceId==="default");d=e.filter(c=>c.deviceId&&
!/^(default|communications)$/.test(c.deviceId)).map(c=>({id:c.deviceId,n:i(c.label),raro:bo.test(c.label),equipo:!!l&&l.label.endsWith(c.label)})),d.sort((c,E)=>c.raro-E.raro||E.equipo-c.equipo)}let w=()=>d.find(e=>e.id===
Pe)||(h?null:d[0])||null;async function a(){if(await x(),!d.length)return;let e=f("cual");e.textContent="";let l=(E,G)=>{let D=document.createElement("option");D.value=E,D.textContent=G,e.appendChild(D)};h&&l("","El de e\
ste equipo"),d.forEach(E=>l(E.id,E.n+(E.equipo?" (el de este equipo)":E.raro?" · programa, no micrófono":"")));let c=Y&&!h&&d.find(E=>E.n===n());e.value=(c||w()||{id:""}).id}navigator.mediaDevices&&navigator.mediaDevices.
addEventListener&&navigator.mediaDevices.addEventListener("devicechange",()=>{Ke.antes(),clearTimeout(T),T=setTimeout(async()=>{await x(),await a(),Ke.cambio()},250)});let n=()=>Y?i(Y.getAudioTracks()[0].label):"",g=!1,b=(e,l)=>{
Ie=e,g=!!l,ra=Date.now()+7e3,aa(e,"ojo")};async function L(){if(oa||h||y!=="lista")return;oa=!0;let e=n(),l=Pe;z.add(e),aa(`«${e}» no da sonido. Pruebo otro micrófono…`,"ojo");let c=new Set([e]);for(let{id:E,n:G}of d.
slice())if(!(c.has(G)||!Y||y!=="lista")&&(c.add(G),Pe=E,!!await ye())){for(let D=0;D<14&&!je;D++)await new Promise(de=>setTimeout(de,100));if(je){oa=!1,b(`«${e}» no da sonido, así que puse «${G}». Habla para probarlo\
.`),Ke.abierto();return}z.add(G)}Y&&y==="lista"&&(Pe=l,await ye()),oa=!1,ia=!0}let te=0,Q=-99,ue=0,q=0,O=0,j=0,re=0,H=()=>{Ze.getFloatTimeDomainData(Z);let e=0,l=0;for(let c of Z){e+=c*c;let E=Math.abs(c);E>l&&(l=E)}return l>
.985&&(q=Date.now()),10*Math.log10(e/Z.length+1e-10)};setInterval(()=>{if(!M)return;let e=Date.now();y!=="lista"&&M.state!=="running"&&e-te>1200&&(te=e,Ke.revisar(),M.resume().catch(()=>{}),aa("El sonido se detuvo. Lo es\
toy encendiendo otra vez…","mal"));let l=V?e-V.tic:0;if(V&&(V.tic=e),!Y){V&&(V.sin+=l),Ve.nivelar(!1),Oe.son.nivelar(!1),_.style.setProperty("--n",0);return}let c=H();ta.getFloatTimeDomainData(Z);for(let Be of Z)if(Be>
1e-5||Be<-1e-5){!je&&A.microfono!==Pe&&(A.microfono=Pe,k()),je=e;break}V&&je!==e&&(V.sin+=l);let E=e-Math.max(je,wa);!je&&E>1500&&!ia&&!oa&&!h&&y==="lista"&&L(),Q=Math.max(Q-1.1,c),c>-52&&(ue=e),c>-38&&(O=e,Je=!0);let G=!K&&
e-O<900;Ve.nivelar(G),Oe.son.nivelar(G),Ke.vigilar(e),_.style.setProperty("--n",Math.max(0,Math.min(1,(c+58)/46)).toFixed(2));let D=String(K&&y!=="lista"&&e-O<700);_.dataset.habla!==D&&(_.dataset.habla=D);let de=K&&y==="\
aire"&&sa<.01&&!Ve.cancion()&&!Ve.separador()&&!Oe.son.suenan();de||(re=e),!(la||Ge||oa||e-j<700)&&(j=e,K?aa(e<ra&&g?Ie:Ve.cancion()?"Micrófono cerrado: solo se oye la música.":Oe.son.fondo()?"Micrófono cerrado: solo s\
e oye el fondo.":de?"Micrófono cerrado y sin música: la radio está en silencio.":"Micrófono cerrado: los oyentes no te escuchan.",e-re>4e3?"mal":"ojo"):E>2500&&!(h&&je)?aa(je?"No entra nada por el micrófono. Si no es\
tás en silencio, mira si tocaste su botón de apagar.":"No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.","m\
al"):e<ra&&(g||!Je)?aa(Ie,"ojo"):e-ue>3500?aa(y==="lista"?"Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.":"No se oye tu voz. Si estás en silencio, todo va bien.","ojo"):e-
q<1800?aa("Muy fuerte: aléjate un poco o baja el volumen del micrófono.","ojo"):Q<-34?aa("Se oye bajito. Acércate o sube el volumen del micrófono.","ojo"):y==="volviendo"?aa("Tu micrófono está listo: en cuanto vuelva\
 la conexión te oyen.","ojo"):aa(y==="aire"?"Te están oyendo bien.":"Se oye bien. Cuando quieras, sal al aire.","bien"))},100);let ne=f("fuego"),fe=ne.getContext("2d"),qe=new Uint8Array(128),Ue=window.matchMedia&&matchMedia(
"(prefers-reduced-motion: reduce)").matches,ke=0,ze=0,sa=0,Ta=f("nivel"),ya=new Float32Array(72);function Ma(){let e=ne.clientWidth||260,l=Math.min(window.devicePixelRatio||1,2);ke=e,ne.width=ne.height=Math.round(e*l),fe.
setTransform(l,0,0,l,0,0)}function Ea(e){if(requestAnimationFrame(Ea),document.hidden||e-ze<32)return;ze=e,(!ke||ne.clientWidth!==ke)&&Ma();let l=ke/2,c=ke*.315,E=!!(M&&Y),G=y==="aire";E&&pe.getByteFrequencyData(qe),fe.clearRect(
0,0,ke,ke),fe.lineCap="round";for(let D=0;D<72;D++){let de=Math.abs((D+36)%72-36)/36,Be=E?Math.pow(qe[2+Math.floor(de*58)]/255,1.5):0,Xe=Ue?.05:.05+.035*Math.sin(e/700+D*.7);ya[D]+=(Math.max(Be,Xe)-ya[D])*.38;let La=D/72*
Math.PI*2+Math.PI/2,$e=3+ya[D]*ke*.15,ja=Math.cos(La),ht=Math.sin(La);fe.strokeStyle=K?"rgba(180,160,200,.35)":`hsla(${8+ya[D]*42},100%,${46+ya[D]*24}%,${E?.95:.4})`,fe.lineWidth=ke*.0135,fe.beginPath(),fe.moveTo(l+ja*c,
l+ht*c),fe.lineTo(l+ja*(c+$e),l+ht*(c+$e)),fe.stroke()}if(M){Me.getFloatTimeDomainData(Z);let D=0;for(let de=0;de<512;de++){let Be=Math.abs(Z[de]);Be>D&&(D=Be)}sa=Math.max(D,sa*.9),Ta.style.transform=`scaleX(${Math.min(1,
Math.pow(sa,.6)).toFixed(3)})`}if(G){let D=.5+.5*Math.sin(e/420);fe.strokeStyle=`rgba(255,70,20,${.25+D*.35})`,fe.lineWidth=2,fe.beginPath(),fe.arc(l,l,c-5,0,7),fe.stroke()}}requestAnimationFrame(Ea);let la=null,da=null,
Sa=e=>_.querySelectorAll("[data-grabarme]").forEach(l=>pa(l,e));function va(){if(la||y!=="lista")return;if(da){da.pause(),da=null,We();return}if(!Y||!window.MediaRecorder)return;let e=MediaRecorder.isTypeSupported(Fa)?Fa:
"",l=new MediaRecorder($.stream,e?{mimeType:e}:{}),c=[];la=l;let E=6,G=()=>{Sa(E?"Habla ahora… "+E:"Un momento…"),aa("Grabando tu prueba. Solo la oyes tú.","bien"),E-- >0?setTimeout(G,1e3):l.stop()};l.ondataavailable=
D=>{D.data.size&&c.push(D.data)},l.onstop=()=>{la=null;let D=URL.createObjectURL(new Blob(c,{type:l.mimeType})),de=new Audio(D);da=de,Ke.por(de),de.onended=de.onpause=()=>{URL.revokeObjectURL(D),da===de&&(da=null),We()},
de.play().catch(()=>{da=null,We()}),We()},l.start(),G()}let Ca=()=>(location.protocol==="https:"?"wss://":"ws://")+location.host+"/webdj/"+o.shortcode+"/",na=(e,l)=>JSON.stringify({type:"hello",data:{mime:Fa,user:e.u,password:e.
p,audio:{channels:2,bitrate:l}}});function t(e,l){let c=String(e&&e.reason||"");return/auth/i.test(c)?{clave:!0,t:"La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel."}:/hello/i.test(c)?{clave:!0,
t:"Falta el usuario o la clave de locutor."}:/mount|taken|already|busy|connected/i.test(c)?{t:"Ya hay alguien al aire. Espera a que termine y vuelve a intentar."}:navigator.onLine===!1?{t:"Este equipo está sin internet."}:
{t:l?"La emisora cortó la conexión"+(c?" («"+c+"»)":"")+". Vuelve a intentar.":"No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar."}}let s=()=>{let e=f("usuario").value.trim(),l=f("clave").value;
return e&&l?{u:e,p:l}:null};function u(){let e=s();if(!e)return Oa("Escribe tu usuario y tu clave de locutor.","mal"),Promise.resolve(!1);let l=f("comprobar");return l.disabled=!0,l.textContent="Comprobando…",Oa(""),new Promise(
c=>{let E=!1,G=!1,D=0,de=(Xe,La,$e)=>{G||(G=!0,clearTimeout(D),l.disabled=!1,l.textContent="Comprobar la clave",He=Xe,Oa(La,$e),Xe&&p(e),We(),c(Xe))},Be;try{Be=new WebSocket(Ca(),"webcast")}catch{de(!1,"No se pudo llegar\
 a la emisora.","mal");return}D=setTimeout(()=>{try{Be.close()}catch{}de(!1,"La emisora no contesta. Vuelve a intentar.","mal")},9e3),Be.onopen=()=>{E=!0,Be.send(na(e,128)),setTimeout(()=>{Be.readyState===1&&(de(!0,"Clav\
e correcta. No salió nada al aire.","bien"),Be.close(1e3))},Ht)},Be.onclose=Xe=>{let La=t(Xe,E);de(!1,La.t,"mal")}})}function p(e){if(A.usuario=e.u,k(),He=!0,window.PasswordCredential&&navigator.credentials)try{navigator.
credentials.store(new window.PasswordCredential({id:e.u,password:e.p,name:"Locutor · Avivando el Fuego"})).catch(()=>{})}catch{}}async function N(){if(y!=="lista")return ka();if(Aa(""),!window.MediaRecorder||!MediaRecorder.
isTypeSupported(Fa))return Aa(/iPhone|iPad/.test(navigator.userAgent)?"Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.":"Este navegador no puede transmitir. Abre la cabina en C\
hrome.");if(ee(),!f("titulo").value.trim())return Aa("Ponle nombre a tu programa.","titulo");if(!s())return Aa("Falta tu clave de locutor.",f("usuario").value.trim()?"clave":"usuario");if(!Y){if(!await ye())return Aa("Pr\
imero hay que abrir el micrófono.");Ke.abierto()}if(da&&da.pause(),ve&&ve.live&&ve.live.is_live&&(await Pa(),ve&&ve.live&&ve.live.is_live))return Aa("Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vu\
elve a tocar.");Ia(oe),Je||K?Ce():ae()}function R(){Ia(!1),oe&&Y&&(Ne(),Ke.cerrado())}function ae(){let e=0,l=c=>()=>{clearInterval(e),qa(),c()};Ha("Di unas palabras","<p>Todavía no entra tu voz por el micrófono. En cuan\
to te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>",[["Elegir otro",l(()=>Aa("Elige otro micrófono y habla para probarlo.","cual"))],["Salir así",l(Ce)]]),e=setInterval(()=>{f("hoja").
hidden?clearInterval(e):Je&&l(Ce)()},150)}let le=0;function Ce(){let e=K?5:3;y="conectando",Ve.cerrar(),Ba("mic"),We(),window.scrollTo(0,0);let l=()=>Ha("Sales al aire en",`<p class="cb-cuenta" id="cb-cuenta">${e+1}</p><\
p>${K?"<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.":"Respira. En cuanto llegue a cero te escuchan."}</p>`,(K?[["Abrir mi micrófono",()=>{oe=!1,Ia(!1),l()}]]:[]).concat(
[["Todavía no",()=>{clearTimeout(le),y="lista",R(),qa(),We()}]]));l();let c=()=>{let E=f("cuenta");if(E&&(E.textContent=e),e-- >0){le=setTimeout(c,1e3);return}Ga=f("mic"),qa(),J=s(),S=0,U=0,Te=0,Re=0,Ee=!1,fa()};c()}function fa(){
clearTimeout(_e),_e=0;let e=Number(A.kbps)||128,l={ws:null,rec:null,abierto:!1,seguro:!1,fin:!1};P=l,We();try{l.ws=new WebSocket(Ca(),"webcast")}catch{return ua(l,null)}let c=setTimeout(()=>{if(!l.abierto){try{l.ws.close()}catch{}
ua(l,null)}},12e3);l.ws.onopen=()=>{if(clearTimeout(c),l.abierto=!0,P!==l){l.ws.close(1e3);return}l.ws.send(na(J,e)),l.rec=new MediaRecorder($.stream,{mimeType:Fa,audioBitsPerSecond:e*1e3}),l.rec.ondataavailable=E=>{E.data.
size&&l.ws.readyState===1&&l.ws.send(E.data)},l.rec.start(1e3),setTimeout(()=>{P===l&&l.ws.readyState===1&&ca(l)},Ht)},l.ws.onclose=E=>{clearTimeout(c),ua(l,E)}}function ca(e){e.seguro=!0;let l=y==="volviendo";if(y="aire",
Te=0,S||(S=Date.now()),p(J),Oa(""),Ya(),!l){ge(),Za();try{history.pushState({afCabina:1},"")}catch{}}Ra(),Ve.alDia(),We(),setTimeout(Pa,4e3)}function ua(e,l){if(e.fin)return;if(e.fin=!0,e.rec&&e.rec.state!=="inactive")try{
e.rec.stop()}catch{}if(P!==e)return;P=null;let c=t(l,e.abierto);if(!S||c.clave){ha(!!S?c.t:""),c.clave&&(He=!1,Oa(c.t,"mal")),Aa(c.t,c.clave?"clave":"");return}if(V&&(V.cayo=!0),y="volviendo",Ee=!1,Te||(Te=Date.now(),U=0),
Date.now()-Te>mo){ha("Se perdió la conexión y no se pudo volver.");return}_e=setTimeout(fa,Bt[Math.min(U++,Bt.length-1)]),We()}window.addEventListener("online",()=>{y==="volviendo"&&!P&&(clearTimeout(_e),fa())});function ka(){
if(y==="conectando"){ha("");return}Ha("¿Terminar la transmisión?","<p>La radio sigue sola con su programación.</p>",[["Seguir al aire",qa],["Sí, terminar",()=>{qa(),he(Se,0,.25),setTimeout(()=>{ha("fin"),he(Se,1)},900)},
"fuerte"]])}function ha(e){clearTimeout(_e),clearTimeout(le),_e=0;let l=S?(Date.now()-S)/1e3:0,c=P;if(P=null,J=null,c){if(c.fin=!0,c.rec&&c.rec.state!=="inactive")try{c.rec.stop()}catch{}try{c.ws.close(1e3)}catch{}}y="li\
sta",S=0,l&&(oe=!1),R(),l&&(Ve.callar(),Oe.acabo()),Ye&&(Ye.release().catch(()=>{}),Ye=null);let E=ga();try{history.state&&history.state.afCabina&&history.back()}catch{}We(),Pa(),l&&E.then(G=>{ma=G,Ha(e==="fin"?"Programa\
 terminado":"Se cortó el programa",`<p>${e==="fin"?"Gracias por servir. La radio ya sigue con su programación.":e}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${Ft(l)}</dd>${Re?`<dt>Máximo de oyentes</dt><dd>${Re}</dd>`:
""}${G?`<dt>Tu copia</dt><dd>${vo(G.peso)}</dd>`:""}</dl>`,(G?[["Descargar la copia",()=>{let D=document.createElement("a");D.href=G.url,D.download=G.nombre,document.body.appendChild(D),D.click(),D.remove()},"queda"]]:[]).
concat([["Listo",qa,"fuerte"]]))})}let _a=null,Ua="",Da=0,Xa=e=>{Ua=e.title+"|"+e.artist,Da=0,P&&P.ws&&P.ws.readyState===1&&P.ws.send(JSON.stringify({type:"metadata",data:e}))};function Ya(){let e=f("titulo").value.trim(),
l=f("habla").value.trim();A.titulo=e,A.habla=l,k(),_a={title:e||"En vivo",artist:l||o.station},Xa(_a)}function $a(){if(y!=="aire"||!_a)return;let e=A.anuncia!==!1&&K&&Ve.cancion(),l=e?{title:e.t,artist:e.f?o.station:e.a||
o.station}:_a;l.title+"|"+l.artist===Ua?Da=0:Da?Date.now()-Da>1400&&Xa(l):Da=Date.now()}function Za(){let e=f("titulo").value.trim(),l=f("habla").value.trim();e&&(A.recientes=[{t:e,h:l}].concat((A.recientes||[]).filter(c=>c.
t!==e)).slice(0,5),k(),B())}function B(){let e=f("recientes"),l=(A.recientes||[]).filter(c=>c.t!==f("titulo").value.trim());e.textContent="",e.hidden=!l.length||y!=="lista",l.forEach(c=>{let E=document.createElement("but\
ton");E.type="button",E.textContent=c.t,E.onclick=()=>{f("titulo").value=c.t,f("habla").value=c.h||"",A.titulo=c.t,A.habla=c.h||"",k(),B()},e.appendChild(E)})}let W=null;function ge(){if(A.copia)try{let e=new MediaRecorder(
$.stream,{mimeType:Fa,audioBitsPerSecond:128e3}),l=[];e.ondataavailable=c=>{c.data.size&&l.push(c.data)},e.start(5e3),W={r:e,partes:l,t:f("titulo").value.trim(),d:new Date}}catch{W=null}}function ga(){let e=W;return W=null,
e?(ma&&(URL.revokeObjectURL(ma.url),ma=null),new Promise(l=>{let c=()=>{let E=new Blob(e.partes,{type:"audio/webm"}),G=e.d,D=de=>String(de).padStart(2,"0");l(E.size?{url:URL.createObjectURL(E),peso:E.size,nombre:(e.t||"P\
rograma").replace(/[\\/:*?"<>|]+/g," ").trim()+" "+G.getFullYear()+"-"+D(G.getMonth()+1)+"-"+D(G.getDate())+" "+D(G.getHours())+"."+D(G.getMinutes())+".webm"}:null)};if(e.r.state==="inactive")c();else{e.r.onstop=c;try{e.
r.stop()}catch{c()}}})):Promise.resolve(null)}let Qa=0,xa=0;function Pa(){return clearTimeout(Qa),fetch("/api/nowplaying/"+o.shortcode,{cache:"no-store"}).then(e=>e.ok?e.json():Promise.reject()).then(e=>{ve=e,xa=Date.now();
let l=e.listeners&&e.listeners.current||0,c=!!(e.live&&e.live.is_live);y==="aire"&&(Re=Math.max(Re,l),c&&(Ee=!0)),f("oyentes").innerHTML=Qe.gente+" "+l+(l===1?" oyente":" oyentes"),f("oyentes").hidden=!1,za()}).catch(()=>{
ve=null,za()}).then(()=>{Qa=setTimeout(Pa,y==="aire"&&!Ee?4e3:12e3)})}function za(){let e=ve&&ve.now_playing&&ve.now_playing.song,l=f("suena");if(y==="aire")l.textContent=Ee?h&&!K?"Estás en toda la radio. Si sales de aqu\
í, puede cortarse tu voz.":"La emisora confirma: estás en toda la radio.":"Entrando… los oyentes te oirán en unos segundos.";else if(y==="volviendo")l.textContent="Se cortó la conexión. Volviendo a entrar sola…";else if(y===
"conectando")l.textContent="Entrando a la emisora…";else if(!ve)l.textContent=navigator.onLine===!1?"Este equipo está sin internet.":"No se pudo consultar la emisora. Reintentando…";else if(ve.live&&ve.live.is_live)
l.textContent="Ahora mismo hay alguien al aire: "+(ie(e&&e.title)||"programa en vivo");else{let c=Math.round((ve.now_playing&&ve.now_playing.remaining||0)-(Date.now()-xa)/1e3);pa(l,"En la radio suena "+(ie(e&&e.title)||"\
la programación")+(c>0?" · le quedan "+Math.floor(c/60)+":"+String(c%60).padStart(2,"0"):""))}}async function Ra(){try{navigator.wakeLock&&y!=="lista"&&!Ye&&(Ye=await navigator.wakeLock.request("screen"),Ye.addEventListener(
"release",()=>{Ye=null}))}catch{}}document.addEventListener("visibilitychange",()=>{if(document.hidden)y!=="lista"&&M&&(V={en:Date.now(),tic:Date.now(),reloj:M.currentTime,sin:0,cayo:!1});else{let e=V;V=null,Ra(),M&&M.state!==
"running"&&M.resume().catch(()=>{}),y==="lista"?Pa():e&&$t(e)}});let Va=e=>e<60?Math.round(e)+" segundos":Math.floor(e/60)+" min "+Math.round(e%60)+" s";function $t(e){let l=(Date.now()-e.en)/1e3,c=l-(M.currentTime-e.reloj),
E=Math.min(l,Math.max(e.sin/1e3,c)),G=e.cayo||E>=2;l<3||!G&&!h&&!e.cerro||(Gt((e.cayo?"Mientras no estabas aquí se cortó la transmisión. La Cabina vuelve a entrar sola.":c>=2?"Tu teléfono paró la Cabina "+Va(E)+" mi\
entras no estabas aquí, y los oyentes no oyeron nada.":E>=2?"Se cortó tu micrófono "+Va(E)+" mientras no estabas aquí."+(Ve.cancion()?" La música siguió.":""):"Estuviste "+Va(l)+" fuera y "+(K?"la transmisión sigui\
ó.":"te siguieron oyendo."))+(G?" Quédate en esta página mientras hablas.":"")+(e.cerro?" La música terminó y tu micrófono sigue cerrado.":""),!G&&!e.cerro),E>=2&&setTimeout(()=>{y!=="lista"&&Y&&!document.hidden&&Date.
now()-je>1200&&ye(!0)},1500))}window.addEventListener("beforeunload",e=>{(y==="aire"||y==="volviendo")&&(e.preventDefault(),e.returnValue="")}),window.addEventListener("popstate",()=>{if(!Ve.atras()&&(y==="aire"||y==="vo\
lviendo")){try{history.pushState({afCabina:1},"")}catch{}ka()}});let Ve=Ct({$:f,I:Qe,CFG:o,O:A,recordar:k,motor:ee,limpiarTitulo:ie,movil:h,tapar:e=>document.documentElement.classList.toggle("cb-tapado",e||!f("hoja").hidden),
ver:e=>Ba(e),alAire:()=>y!=="lista",hablaLuego:()=>C&&at(),sinFonos:()=>y!=="lista"&&!!Y&&!K&&!Ke.oye(),sinMusica:()=>Yt(),empieza:()=>Oe.son.pararFondo()}),ft=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}},Ke=Ot(
{$:f,O:A,recordar:k,motor:ee,suave:he,hoja:Ha,cerrarHoja:qa,abrirMic:ye,avisar:e=>b(e,!0),pintar:()=>We(),yo:()=>({fase:y,mudo:K,flujo:Y,crudo:ta,senal:je,mics:d,ocupado:!!la||Ge||oa})}),Oe=It({$:f,O:A,recordar:k,motor:ee,
movil:h,mesa:()=>Ve,pintar:()=>We(),yo:()=>({aire:y!=="lista",abierto:!!Y,oye:Ke.oye()})}),pa=(e,l)=>{e.textContent!==l&&(e.textContent=l)};function aa(e,l){let c=f("dice");pa(c,e),c.dataset.tono=l||""}function Oa(e,l){let c=f(
"entrada-dice");c.hidden=!e,pa(c,e),c.dataset.tono=l||""}let Qt={mic:"mic",cual:"mic",titulo:"programa",clave:"programa",usuario:"programa"},pt={efectos:"sonidos",voz:"sonidos",separadores:"sonidos"},et="efectos";function Ba(e){
e==="sonidos"?e=et:pt[e]&&(et=e);let l=pt[e]||e;_.dataset.vista!==e&&(_.dataset.vista=e,_.querySelectorAll("[data-ver]").forEach(c=>{c.dataset.ver===l?c.setAttribute("aria-current","page"):c.removeAttribute("aria-current")}),
window.innerWidth<900&&window.scrollTo(0,0)),_.querySelectorAll(".cb-lados button").forEach(c=>c.setAttribute("aria-pressed",String(c.dataset.lado===et))),e==="separadores"&&Ve.precargar(),e==="efectos"&&(ee(),Oe.son.preparar())}
function Aa(e,l){let c=f("falta");if(c.hidden=!e,c.dataset.bien="false",pa(c,e),l){Ba(Qt[l]);let E=f(l);E.scrollIntoView({block:"center",behavior:Ue?"auto":"smooth"}),setTimeout(()=>E.focus({preventScroll:!0}),Ue?0:350)}}
let mt=0;function Gt(e,l){Aa(e),f("falta").dataset.bien=String(l),clearTimeout(mt),mt=setTimeout(()=>{f("falta").textContent===e&&Aa("")},l?8e3:25e3)}let Ga=null;function Ha(e,l,c){f("hoja").hidden&&(Ga=document.activeElement),
f("hoja-t").textContent=e,f("hoja-c").innerHTML=l;let E=f("hoja-b");E.textContent="",(c||[["Entendido",qa,"fuerte"]]).forEach(([G,D,de])=>{let Be=document.createElement("button");Be.type="button",Be.textContent=G,Be.className=
de==="fuerte"?"cb-fuerte":"cb-suave",Be.onclick=D,E.appendChild(Be)}),f("hoja").hidden=!1,document.documentElement.classList.add("cb-tapado"),E.lastChild.focus({preventScroll:!0})}function qa(){f("hoja").hidden=!0,document.
documentElement.classList.toggle("cb-tapado",Ve.abierta()),Ga&&Ga.focus&&Ga.focus({preventScroll:!0})}function We(){let e=y==="aire",l=e||y==="volviendo";_.dataset.fase=y,_.dataset.mic=Y?K?"mudo":"abierto":"cerrado",document.
documentElement.classList.toggle("cb-vivo",l),pa(f("luz"),{lista:"Fuera del aire",conectando:"Entrando…",aire:"Al aire",volviendo:"Volviendo…"}[y]),f("reloj").hidden=!l;let c=f("mic");c.querySelector(".cb-i").innerHTML=
(Y?K:oe)?Qe.micno:Qe.mic;let E=Ge?"Abriendo…":Y?l?K?"Hablar":"Silenciar":"Cerrar":oe?"Abrir micrófono":"Probar micrófono";pa(c.querySelector("b"),E),f("prueba").hidden=!Y||y!=="lista",f("listos").hidden=y!=="lista",pa(
f("m-donde"),l?"Sale al aire":"Fuera del aire solo la oyes tú"),f("m-donde").classList.toggle("cb-sale",l),la||Sa(da?"Parar la prueba":"Grabar 6 segundos y oírme");let G=f("aire");G.classList.toggle("cb-fin",y!=="lista"),
pa(G.querySelector("b"),y==="lista"?"Salir al aire":y==="conectando"?"Cancelar":"Terminar"),pa(G.querySelector("small"),y==="lista"?"Te escucharán en toda la radio":y==="conectando"?"Todavía no te oyen":"La radio sigue\
 con su programación"),f("cambiar").hidden=!e,f("p-entrada").hidden=l,f("entrada-bien").hidden=!He,["kbps","copia"].forEach(D=>{f(D).disabled=l}),_.querySelectorAll("[data-modo]").forEach(D=>D.setAttribute("aria-pressed",
String(D.dataset.modo===A.modo))),B(),za(),Ke.pintar(),Oe.pintar(),Wa(),document.title=l?"● AL AIRE · Cabina":"Cabina · Avivando el Fuego Radio"}function Wa(){let e=Xt(),l=e!=null&&e<=10;if(l){if(X||(X=Date.now(),ft(
[60,80,60])),e<=3.6&&Zt(e),I&&Date.now()>=I){bt();return}}else X&&(X=0,vt());_.querySelectorAll("[data-abre]").forEach($e=>{$e.hidden=!l,l&&pa($e.firstChild,"Tu micrófono se abre en "+Math.max(1,Math.ceil(e)))});let c=y===
"aire"||y==="volviendo",E=Ve.queda(),G=K&&(E>0||!!Ve.cancion());_.querySelectorAll("[data-llave]").forEach($e=>{$e.hidden=!c;let ja=String(K);$e.dataset.cerrado!==ja&&($e.dataset.cerrado=ja,$e.firstChild.innerHTML=K?Qe.micno:
Qe.mic),pa($e.querySelector("b"),K?"Micrófono cerrado":"Te oyen"),pa($e.querySelector("small"),K?"Toca para hablar":"Toca para silenciar tu voz")});let D=f("alfin"),de=f("voz-on"),Be=Oe.activa();if(de.hidden=Be==="natur\
al"||Be==="locutor",D.hidden=!c||!K||l||!(G||C),D.setAttribute("aria-pressed",String(C)),pa(D,(C?"Hablas al terminar":"Hablar al terminar")+(de.hidden?" la canción":"")+(C&&E?" · "+Math.floor(E/60)+":"+String(Math.floor(
E%60)).padStart(2,"0"):"")),!de.hidden){let $e=Oe.nombre(),ja=/^voz/i.test($e)?$e:"Voz: "+$e;de.dataset.t!==ja&&(de.dataset.t=ja,de.innerHTML=ja+Qe.quitar,de.setAttribute("aria-label",ja+". Quitar el efecto"))}let Xe=f("\
son-on"),La=Oe.son.fondo();if(Xe.hidden=!La&&!Oe.son.largo(),!Xe.hidden){let $e=La?"Fondo: "+La.n:"Parar sonidos";Xe.dataset.t!==$e&&(Xe.dataset.t=$e,Xe.innerHTML=$e+Qe.quitar,Xe.setAttribute("aria-label",La?$e+". Quitar":
$e))}f("chips").hidden=D.hidden&&de.hidden&&Xe.hidden,_.dataset.extra=String(Math.min(2,(l?2:+!f("chips").hidden)+ +!f("mini").hidden))}setInterval(()=>{Wa();let e=new Date;pa(f("hora"),(e.getHours()%12||12)+":"+String(e.
getMinutes()).padStart(2,"0")+(e.getHours()<12?" a. m.":" p. m.")),$a(),y==="lista"&&(za(),Wt()),S&&pa(f("reloj"),Ft((Date.now()-S)/1e3));let l=f("senal"),c=P&&P.ws?P.ws.bufferedAmount:0;if(l.hidden=y!=="aire",y==="aire"){
let E=c>A.kbps*125*4;pa(l,E?"Internet lento: puede cortarse":"Conexión buena"),l.dataset.tono=E?"mal":"bien"}},500);function Wt(){let e=!!f("clave").value;try{e=e||f("clave").matches(":-webkit-autofill")}catch{}let l={mic:!!Y&&
Je||oe,titulo:!!f("titulo").value.trim(),clave:He||e&&!!f("usuario").value.trim()};_.querySelectorAll("[data-ir]").forEach(c=>{let E=String(l[c.dataset.ir]);c.dataset.si!==E&&(c.dataset.si=E,c.setAttribute("aria-label",c.
textContent+(l[c.dataset.ir]?": listo":": falta")))})}function Ia(e){C=!1,I=X=0,vt(),K=e,M&&he(ea,e?0:1,.012),j=0,Ve.alDia(),We()}let at=()=>!document.hidden||Ke.oye(),Xt=()=>{if(!C||!K||!at())return null;if(I)return Math.
max(0,(I-Date.now())/1e3);let e=Ve.queda();return e>0?e:null};function bt(){Ia(!1),b("Tu micrófono está abierto: ya te oyen.",!0),ft([220])}function Yt(){if(C){if(!at()){C=!1,V&&(V.cerro=!0),Wa();return}X&&Date.now()-X>
3500?bt():(I=Date.now()+5e3,X=X||Date.now(),Wa())}}function vt(){if(F){try{F.disconnect()}catch{}F=null}}function Zt(e){F||!se||!Ke.oye()||(F=M.createGain(),F.gain.value=.14,F.connect(se),[3,2,1].forEach(l=>{let c=M.currentTime+
e-l;if(c<M.currentTime)return;let E=M.createOscillator(),G=M.createGain();E.frequency.value=l>1?880:1320,G.gain.setValueAtTime(0,c),G.gain.linearRampToValueAtTime(1,c+.01),G.gain.exponentialRampToValueAtTime(.001,c+.16),
E.connect(G),G.connect(F),E.start(c),E.stop(c+.18)}))}_.querySelectorAll("[data-abre-ya]").forEach(e=>{e.onclick=()=>Ia(!1)}),_.querySelectorAll("[data-abre-no]").forEach(e=>{e.onclick=()=>{Ia(!0),b("Tu micrófono sigue c\
errado. Ábrelo cuando quieras.",!0)}});let tt=()=>{Y?Ia(!K):f("mic").click()};_.querySelectorAll("[data-llave]").forEach(e=>{e.onclick=tt}),f("alfin").onclick=()=>{C=!C,Ve.alDia(),Wa()},f("voz-on").onclick=()=>Oe.quitar(),
f("son-on").onclick=()=>{Oe.son.largo()&&!Oe.son.fondo()?Oe.son.pararTodo():Oe.son.pararFondo()},f("e-probar").onclick=()=>va(),f("mic").onclick=async()=>{if(!Y){await ye()&&(oe=!1,We(),aa("Habla para probar: el fuego se\
 mueve con tu voz.","bien"),Ke.abierto());return}if(y==="lista"){Ne(),Ke.cerrado(),oe=!0,aa("Micrófono cerrado: si sales así, no te oyen."),We();return}tt()},f("aire").onclick=N,f("grabarme").onclick=va,f("entrada").addEventListener(
"submit",e=>{e.preventDefault(),u()}),f("ver").onclick=e=>{let l=f("clave"),c=l.type==="password";l.type=c?"text":"password",e.currentTarget.setAttribute("aria-pressed",String(c)),e.currentTarget.setAttribute("aria-label",
c?"Ocultar la clave":"Mostrar la clave")},["usuario","clave"].forEach(e=>f(e).addEventListener("input",()=>{He=!1,f("entrada-bien").hidden=!0,Oa(e==="usuario"&&/@/.test(f("usuario").value)?"Ese parece el usuario del pane\
l. Aquí va el de locutor.":"","ojo"),Aa("")})),f("titulo").addEventListener("input",()=>{A.titulo=f("titulo").value,k(),Aa(""),B()}),f("habla").addEventListener("input",()=>{A.habla=f("habla").value,k()}),f("cambiar").onclick=
()=>{Ya(),Za();let e=f("cambiar");e.textContent="Cambiado",setTimeout(()=>{e.textContent="Cambiar lo que ven los oyentes"},1800)},f("cual").onchange=e=>{Pe=e.target.value,ra=0,ia=z.has(e.target.selectedOptions[0].textContent.
replace(/ (\(el de este equipo\)|· programa, no micrófono)$/,"")),Y&&ye()},_.querySelectorAll("[data-modo]").forEach(e=>{e.onclick=()=>{A.modo=e.dataset.modo,k(),De(),We(),Y&&ye()}}),f("vol").oninput=e=>{A.vol=Number(e.
target.value),k(),M&&he(be,A.vol/100)},f("kbps").onchange=e=>{A.kbps=Number(e.target.value),k()},f("copia").onchange=e=>{A.copia=e.target.checked,k()},f("anuncia").onchange=e=>{A.anuncia=e.target.checked,k()},_.querySelectorAll(
"[data-ver]").forEach(e=>{e.onclick=()=>Ba(e.dataset.ver)}),_.querySelectorAll(".cb-lados button").forEach(e=>{e.onclick=()=>Ba(e.dataset.lado)}),_.querySelectorAll("[data-ir]").forEach(e=>{e.onclick=()=>{e.dataset.ir===
"mic"?(Ba("mic"),Y||f("mic").click()):Aa("",e.dataset.ir)}}),_.addEventListener("click",e=>{let l=e.target.closest("[data-hoja]");if(l){let[c,E]=go(o)[l.dataset.hoja];Ha(c,E)}else e.target.id==="cb-hoja"&&y!=="conectando"&&
qa()}),document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!f("hoja").hidden&&y!=="conectando"){qa();return}let l=/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&document.activeElement.type!==
"range",c=!e.ctrlKey&&!e.metaKey&&!e.altKey&&!l&&f("hoja").hidden;if((e.key==="m"||e.key==="M")&&c&&!e.repeat&&Y&&y!=="lista"){tt();return}if((e.key==="e"||e.key==="E")&&c&&Y){Oe.tecla(!0);return}if(e.shiftKey&&c&&!e.repeat&&
!Ve.abierta()&&/^Digit[1-9]$/.test(e.code)){e.preventDefault(),Oe.son.favorito(Number(e.code.slice(5))-1);return}!e.ctrlKey&&!e.metaKey&&!e.altKey&&f("hoja").hidden&&(Ve.abierta()||!l)&&Ve.tecla(e)||Ve.abierta()||(e.key===
"o"||e.key==="O")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(input|select|textarea)$/i.test(document.activeElement.tagName)&&f("hoja").hidden&&Ke.alternar()}),document.addEventListener("keyup",e=>{(e.key==="e"||e.key==="E")&&
Oe.tecla(!1)}),window.addEventListener("blur",()=>Oe.tecla(!1)),a(),f("titulo").value=A.titulo||"",f("habla").value=A.habla||"",f("vol").value=A.vol,f("kbps").value=String(A.kbps),f("copia").checked=A.copia!==!1,f("anunc\
ia").checked=A.anuncia!==!1,A.usuario&&(f("usuario").value=A.usuario,f("usuario").autocomplete="username",f("clave").autocomplete="current-password"),location.pathname.indexOf("/dj")>0&&location.hostname!==o.officialHost&&
/sslip\.io$/.test(location.hostname)&&aa("Estás en la dirección antigua. Mejor abre la cabina en "+o.officialHost+".","ojo"),We(),Pa(),window.__afCabina={fase:()=>y,mudo:()=>K,confirmada:()=>Ee,nivel:()=>Q,sale:()=>sa,
mesa:()=>Ve._(),efectos:()=>Oe._(),parar:()=>Oe.son.pararTodo(.1),audifonos:()=>Ke._(),opciones:()=>Object.assign({},A)}}(function(){"use strict";if(window.__afThemeV14)return;window.__afThemeV14=!0,window.__afVersion="31";var o={ministryUrl:"https://ministerioavivandoelfuego.com/bienvenida?desde=radio",shareUrl:"https://radio.ministerioav\
ivandoelfuego.com",gamesUrl:"https://ministerioavivandoelfuego.com/juegos?incrustado=radio",radioUrl:"https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego",officialHost:"radio.ministerioavivandoelfuego.co\
m",webOrigin:"https://ministerioavivandoelfuego.com",webGames:"/juegos",webMinistry:"/bienvenida?desde=radio",shortcode:"avivando_el_fuego",servers:["https://radio.ministerioavivandoelfuego.com","https://40.160.2.176.ssl\
ip.io"],logo:"https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg",themeColor:"#13062a",title:"Avivando el Fuego Radio · 24/7",djPort:8005,station:"Avivando el F\
uego Radio",tagline:"Radio cristiana · Adoración y fuego 24/7",word1:"AVIVANDO",word2:"EL FUEGO"};/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(o.gamesUrl="http://localhost:5073/juegos?incrustado=radio",o.radioUrl=
"http://localhost:"+(location.port||"8137")+"/dev/preview.html",o.officialHost="localhost",o.webOrigin=(function(){var a="";try{var n=location.ancestorOrigins;n&&n.length&&(a=n[0])}catch{}if(!a)try{a=new URL(document.referrer).
origin}catch{}return/^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(a)?a:"http://localhost:5073"})()),window.addEventListener("beforeinstallprompt",function(a){a.preventDefault(),window.__afInstallPrompt=
a;var n=document.getElementById("af-cta-install");n&&n.classList.add("ready")});var r=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches,v=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||
/[?&]afmobile=1/.test(location.search),ie=/[?&]afforce=1/.test(location.search),h=/^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);h&&document.documentElement.classList.add("af-account");var we="V\
olvemos en un momento";h||(function(){var a=window.vueComponent;function n(g){return typeof g!="function"?g:function(b,L){try{L.locale="es_ES",L.localeShort="es",L.localeWithDashes="es-US";var te=L.componentProps&&L.componentProps.
player;te&&!te.offlineText&&(te.offlineText=we)}catch{}return g.apply(this,arguments)}}try{Object.defineProperty(window,"vueComponent",{configurable:!0,get:function(){return a},set:function(g){a=n(g)}}),a&&(window.vueComponent=
a)}catch{}})();var me=/^\/public\/[^/]+\/dj\/?$/.test(location.pathname)||/[?&]cabina=1/.test(location.search),ce=me&&/[?&]original=1/.test(location.search),_=me&&!ce,f=location.pathname.replace(/^\/public\/[^/]+\/?/,"").
replace(/\/$/,""),A=!h&&/^(embed|history|embed-requests)$/.test(f),k=!h&&/^(podcasts?|ondemand)(\/|$)/.test(f);if(A?document.documentElement.classList.add("af-widget"):k?document.documentElement.classList.add("af-segunda"):
!h&&!me&&document.documentElement.classList.add("af-radio"),f==="schedule"){location.replace("/public/"+o.shortcode+"#programacion");return}if(_){document.documentElement.classList.add("af-cabina");var y=function(){var a=document.
getElementById("webdj");return a&&(a.id="webdj-original",a.hidden=!0),!!a};if(!y()){var oe=new MutationObserver(function(){y()&&oe.disconnect()});oe.observe(document.documentElement,{childList:!0,subtree:!0})}}var C=(function(){
try{return window.self!==window.top}catch{return!0}})();C&&document.documentElement.classList.add("af-embedded");var I=!C&&(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===
!0);I&&document.documentElement.classList.add("af-standalone");var X=!1;if(C){window.addEventListener("message",function(a){if(!(a.source!==window.parent||a.origin!==o.webOrigin)){var n=a.data;n&&n.af==="web"&&n.tipo==="\
hola"&&(X=!0)}});try{window.parent.postMessage({af:"radio",tipo:"hola"},o.webOrigin)}catch{}}function F(a){if(!X)return!1;try{return window.parent.postMessage({af:"radio",tipo:"ir",ruta:a},o.webOrigin),!0}catch{return!1}}
function se(a){try{window.open(a,"_blank","noopener")}catch{}}(function(){var a=document.querySelector('meta[name="theme-color"]');a||(a=document.createElement("meta"),a.name="theme-color",document.head.appendChild(a)),a.
content=o.themeColor,h||(document.title=me?"Cabina · Avivando el Fuego Radio":o.title),document.documentElement.lang="es"})();var V=(function(){var a,n,g,b,L=0,te=!1,Q=0,ue=0,q,O,j,re,H,ne=[],fe=0,qe=.75,Ue=.75,ke=12,ze=new Float32Array(
ke*3),sa=1e3/30,Ta=!1,ya="attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}",Ma=["precision highp float;","varying vec2 vUv;","uniform sampler2D uMask;","uniform float uTime;","uni\
form float uAspect;","uniform float uBoost;","uniform vec3 uTrail["+ke+"];","float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}","float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);",
" float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));"," return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}","float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*\
=0.5;}return v;}","float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}","void main(){"," vec2 uv=vUv;"," float t=uTime;"," float m=M(uv);"," float th=0.0;"," for(int i=0;i<"+ke+";i++){vec3 p=uTrail[i];vec2 d\
=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}"," th=clamp(th,0.0,1.6)*uBoost;"," float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));"," float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));"," float smolder=m*(0.\
44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));"," float ign=m*th*(0.95+0.6*n);"," float up=(0.06+th*0.16)*n + 0.02*n2;"," float lick=M(uv+vec2((n-0.5)*0.05,-up));"," float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));"," float fl=(lic\
k*0.85+lick2*0.38)*n*(0.30+th*1.1);"," float cloud=th*0.20*n;"," float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);"," vec3 col=vec3(0.0);"," col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));"," col=mix(col,vec\
3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));"," col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));"," col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));"," col=mix(col,vec3(1.0,0.97,0.83),smoothstep\
(0.94,1.30,heat));"," float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);"," col+=sp*vec3(1.0,0.8,0.42)*0.9;"," float alpha=clamp(heat*1.6+sp,0.0,1.0);"," gl_FragColor=vec4(\
col,alpha);","}"].join(`
`);function Ea(s,u){var p=n.createShader(s);return n.shaderSource(p,u),n.compileShader(p),n.getShaderParameter(p,n.COMPILE_STATUS)?p:(console.warn("[af13]",n.getShaderInfoLog(p)),null)}function la(){var s=Ea(n.VERTEX_SHADER,
ya),u=Ea(n.FRAGMENT_SHADER,Ma);if(!s||!u||(g=n.createProgram(),n.attachShader(g,s),n.attachShader(g,u),n.linkProgram(g),!n.getProgramParameter(g,n.LINK_STATUS)))return!1;n.useProgram(g);var p=n.createBuffer();n.bindBuffer(
n.ARRAY_BUFFER,p),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);var N=n.getAttribLocation(g,"p");return n.enableVertexAttribArray(N),n.vertexAttribPointer(N,2,n.FLOAT,!1,0,0),q=n.getUniformLocation(
g,"uTime"),O=n.getUniformLocation(g,"uTrail"),j=n.getUniformLocation(g,"uAspect"),re=n.getUniformLocation(g,"uBoost"),b=n.createTexture(),n.bindTexture(n.TEXTURE_2D,b),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,
yt()),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,
n.TEXTURE_MAG_FILTER,n.LINEAR),n.uniform1i(n.getUniformLocation(g,"uMask"),0),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),!0}function da(s){if(H=s,a=document.createElement("canvas"),a.id="af-firetext\
-canvas",n=a.getContext("webgl",{premultipliedAlpha:!1,alpha:!0,antialias:!0}),!n||!la())return n=null,!1;s.appendChild(a),Sa(),window.addEventListener("resize",Sa,{passive:!0}),a.addEventListener("webglcontextlost",function(p){
p.preventDefault(),Ta=!0,na(),H.classList.remove("af-arde")}),a.addEventListener("webglcontextrestored",function(){Ta=!1,la()&&(Sa(),r?t():document.hidden||Ca())});function u(p,N){var R=H.getBoundingClientRect(),ae=(p-R.
left)/R.width,le=1-(N-R.top)/R.height;ae<-.1||ae>1.1||le<-.1||le>1.1||(ne.unshift({x:ae,y:le,s:1}),ne.length>ke&&(ne.length=ke),fe=performance.now())}return window.addEventListener("pointermove",function(p){u(p.clientX,p.
clientY)},{passive:!0}),window.addEventListener("touchmove",function(p){var N=p.touches[0];N&&u(N.clientX,N.clientY)},{passive:!0}),!0}function Sa(){if(a){var s=Math.min(window.devicePixelRatio||1,v?3:2),u=a.clientWidth||
700,p=a.clientHeight||350;a.width=Math.round(u*s),a.height=Math.round(p*s),n.viewport(0,0,a.width,a.height),j&&(n.useProgram(g),n.uniform1f(j,u/p))}}function va(s){if(te&&(ie?L=setTimeout(function(){va(performance.now())},
50):L=requestAnimationFrame(va),!(!ie&&s-ue<sa))){ue=s,Q||(Q=s);var u=(s-Q)/1e3;qe+=(Ue-qe)*.06,s-fe>2200&&(ne.unshift({x:.5+.38*Math.sin(u*.5),y:.62+.18*Math.sin(u*.33+1.7),s:.6}),ne.length>ke&&(ne.length=ke));for(var p=0;p<
ke;p++){var N=ne[p];N?(N.s*=.945,ze[p*3]=N.x,ze[p*3+1]=N.y,ze[p*3+2]=N.s):ze[p*3+2]=0}n.uniform1f(q,u),n.uniform1f(re,qe),n.uniform3fv(O,ze),n.drawArrays(n.TRIANGLE_STRIP,0,4),H.classList.add("af-arde")}}function Ca(){te||
!n||Ta||(te=!0,ue=0,ie?L=setTimeout(function(){va(performance.now())},30):L=requestAnimationFrame(va))}function na(){ie||(te=!1,L&&(cancelAnimationFrame(L),clearTimeout(L)),L=0)}function t(){!n||Ta||(n.uniform1f(q,6),n.uniform1f(
re,.9),ze[0]=.5,ze[1]=.6,ze[2]=.9,n.uniform3fv(O,ze),n.drawArrays(n.TRIANGLE_STRIP,0,4),H.classList.add("af-arde"))}return{mount:function(s){s.setAttribute("role","img"),s.setAttribute("aria-label","Avivando el Fuego"),s.
innerHTML=ot("grande");var u=!1;try{u=da(s)}catch{}u&&(r?t():Ca())},play:function(){r||Ca()},pause:na,setIntensity:function(s){Ue=.55+Math.max(0,Math.min(1,s))*.75}}})(),K=(function(){var a=28,n=[],g,b=0,L=!1,te=0;function Q(q){
g=document.createElement("div"),g.id="af-viz";for(var O=0;O<a;O++){var j=document.createElement("span");j.className="af-viz-bar",g.appendChild(j),n.push(j)}q.appendChild(g)}function ue(){if(L){var q=0;te+=.06;for(var O=0;O<
a;O++){var j=.45+.4*Math.sin(te+O*.5)*Math.sin(te*.7+O);j=.15+Math.abs(j)*.85,n[O].style.transform="scaleY("+j.toFixed(3)+")",q+=j}V.setIntensity(q/a||0),ie?b=setTimeout(ue,90):b=requestAnimationFrame(ue)}}return{mount:function(q){
Q(q)},play:function(){L||(L=!0,ue())},pause:function(){ie||(L=!1,b&&(cancelAnimationFrame(b),clearTimeout(b)),b=0)}}})();function S(a){var n=document.createElement("div");return n.innerHTML=a.trim(),n.firstChild}var U='<\
svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-\
5 0-8z"/></svg>',Te='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3\
"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',_e='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hid\
den="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>',Re='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidd\
en="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>',Ee='<svg viewBox="0 0 24 24" fill="none" stroke="curren\
tColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',P='<header id="af-hero"><span id="af-live" role="status"><i></i><\
b>AL AIRE · 24/7</b></span><div id="af-firetext"></div><p id="af-tagline">'+o.tagline.replace(/ 24\/7$/,"")+'</p><p id="af-envivo" hidden></p><div id="af-viz-mount"></div><div id="af-hero-actions"><button id="af-cta-gam\
es" type="button">'+Re+'<span>Juegos</span></button><a id="af-cta-ministry" href="'+o.ministryUrl+'" target="_blank" rel="noopener">'+U+'<span>Ministerio</span></a><button id="af-cta-share" type="button">'+Te+'<span>Comp\
artir</span></button><button id="af-cta-install" type="button">'+_e+"<span>Instalar app</span></button></div></header>",J='<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">\
&times;</button><span class="af-np-live"><i></i><b>AL AIRE</b></span><img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p><div id="af-np-grid"><div><span>Estación</span><b>'+o.station+'</b><\
/div><div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div></div></div></div>',He='<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;\
</button><h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p><div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button c\
lass="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div><div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>C\
ompartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div><div class="af-pane" data-pane="android"><ol><li>Abre esta página \
en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div><div cl\
ass="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li><\
/ol></div></div></div>',ve='<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button><h3>Apagar la radio en…</h3><p class="af-muted">Para \
dormirte escuchando: la radio se apaga sola.</p><div id="af-timer-opts"><button class="af-opt" type="button" data-min="15">15 min</button><button class="af-opt" type="button" data-min="30">30 min</button><button class="a\
f-opt" type="button" data-min="60">1 hora</button><button class="af-opt" type="button" data-min="90">1 h 30</button></div><button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button></div></div>',Ye='\
<div id="af-toast" role="status" aria-live="polite"></div>',ma='<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden><div id="af-games-bar"><button id="af-games-play" type="but\
ton" aria-label="Pausar o seguir la radio"><i></i></button><p id="af-games-np"><span>La radio sigue sonando</span><b></b></p><a id="af-games-ministry" href="'+o.ministryUrl+'" target="_blank" rel="noopener">'+U+'<span>Mi\
nisterio</span></a><button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button></div><div id="af-games-frame"></div></section>',M=(function(){var a=[1e3,2e3,4e3,8e3,15e3,3e4],n=12e3,g=15e3,b=2e4,
L="/listen/"+o.shortcode+"/",te="/hls/"+o.shortcode+"/",Q={normal:[["mp3",L+"radio.mp3"],["hls",te+"aac_hifi.m3u8"],["aac",L+"ligero.aac"]],ligero:[["aac",L+"ligero.aac"],["hls",te+"aac_lofi.m3u8"],["mp3",L+"radio.mp3"]]},
ue=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||navigator.maxTouchPoints>1?7e3:2500,q={},O=0;(function(){try{var B=JSON.parse(localStorage.getItem("af:senal")||"null");B&&B.ua===navigator.userAgent&&B.no.forEach(
function(W){q[W]=2})}catch{}/\bEdg\/159\./.test(navigator.userAgent)&&(q.mp3=2)})();var j=null,re=!1,H="idle",ne=0,fe=0,qe=0,Ue=0,ke=0,ze=0,sa=0,Ta=-1,ya=0,Ma=la(),Ea=[];function la(){try{var B=localStorage.getItem("af:c\
alidad");if(B==="normal"||B==="ligero")return B}catch{}var W=navigator.connection;return W&&(W.saveData||/(^|-)(2g|3g)$/.test(String(W.effectiveType||"")))?"ligero":"normal"}function da(){for(var B=[],W=[/^https:/.test(location.
protocol)&&location.hostname!=="localhost"?location.origin:null].concat(o.servers),ge=0;ge<W.length;ge++)W[ge]&&B.indexOf(W[ge])<0&&B.push(W[ge]);return B}function Sa(){for(var B=Q[Ma],W=0;W<B.length;W++)if(!q[B[W][0]])return B[W];
return q={},B[0]}function va(B){if(re){q[Sa()[0]]=B;for(var W=0,ge=Q[Ma];W<ge.length;W++)if(!q[ge[W][0]]){p();return}ca()}}function Ca(){var B=da(),W=Sa(),ge=B[fe%B.length]+W[1];return W[0]==="hls"?ge:ge+"?af="+Date.now()}
function na(B){H!==B&&(H=B,t())}function t(){for(var B=0;B<Ea.length;B++)try{Ea[B](H)}catch{}}function s(){return a[Math.min(Math.max(ne,1)-1,a.length-1)]}function u(){return j||(j=new Audio,j.preload="none",j.setAttribute(
"playsinline",""),j.addEventListener("playing",N),j.addEventListener("timeupdate",ae),j.addEventListener("waiting",Ce),j.addEventListener("stalled",Ce),j.addEventListener("progress",function(){!O&&j.readyState===0&&(O=setTimeout(
function(){j.readyState===0&&va(2)},ue))}),j.addEventListener("error",function(){j.getAttribute("src")&&(re&&Sa()[0]==="hls"?va(1):ca())}),j.addEventListener("ended",function(){ca()}),j.addEventListener("pause",ua),Da(),
j)}function p(){if(clearTimeout(qe),clearTimeout(Ue),clearTimeout(O),qe=O=0,!!re){if(u(),navigator.onLine===!1){na("offline");return}na(ne?"reconnecting":"connecting"),ya=Date.now()+1500;try{j.pause()}catch{}j.src=Ca(),sa=
Date.now(),Ta=-1;var B=null;try{B=j.play()}catch{}B&&B.catch&&B.catch(function(W){if(re){var ge=W&&W.name;if(ge!=="AbortError"){if(ge==="NotAllowedError"){na("tap");return}ca()}}}),Ue=setTimeout(ca,g),fa()}}function N(){
clearTimeout(Ue),sa=Date.now(),na("playing"),R(),clearTimeout(ke),ne&&(ke=setTimeout(function(){ne=0,t()},b))}function R(){var B=[];for(var W in q)q[W]===2&&B.push(W);try{B.length&&localStorage.setItem("af:senal",JSON.stringify(
{ua:navigator.userAgent,no:B}))}catch{}}function ae(){var B=j.currentTime;B!==Ta&&(Ta=B,sa=Date.now(),re&&(H==="buffering"||H==="reconnecting"||H==="connecting")&&!j.paused&&na("playing"))}var le=0;function Ce(){le||!re||
H!=="playing"||j.readyState>2||(le=setTimeout(function(){le=0,re&&H==="playing"&&j.readyState<3&&na("buffering")},450))}function fa(){clearInterval(ze),ze=setInterval(function(){if(!re){clearInterval(ze),ze=0;return}(H===
"playing"||H==="buffering")&&Date.now()-sa>n&&ca()},2e3)}function ca(){if(re&&!(H==="reconnecting"&&qe)){clearTimeout(Ue),clearTimeout(ke),clearTimeout(O);for(var B in q)q[B]===1&&delete q[B];if(ne++,fe++,navigator.onLine===
!1){na("offline");return}na("reconnecting"),qe=setTimeout(p,s())}}function ua(){!re||Date.now()<ya||H==="reconnecting"&&qe||(clearTimeout(Ue),ne++,na("reconnecting"),qe=setTimeout(p,ne<=1?1500:s()))}function ka(){re=!0,ne=
0,fe=0,u(),p(),m.manejar(),m.actualizar()}function ha(){if(re=!1,clearTimeout(qe),clearTimeout(Ue),clearTimeout(ke),clearTimeout(O),clearInterval(ze),qe=Ue=ke=ze=0,j){ya=Date.now()+1500;try{j.pause()}catch{}j.removeAttribute(
"src");try{j.load()}catch{}}na(j?"paused":"idle")}function _a(){re&&H!=="tap"?ha():ka()}function Ua(B){if(!(B!=="normal"&&B!=="ligero")){try{localStorage.setItem("af:calidad",B)}catch{}B!==Ma&&(Ma=B,fe=0,re&&(ne=0,p()),t())}}
function Da(){if(j){var B=document.querySelector('.radio-control-volume-slider input[type="range"]');if(B){var W=Number(B.value)/(Number(B.max)||100);isFinite(W)&&(j.volume=Math.max(0,Math.min(1,W)))}var ge=document.querySelector(
".radio-control-volume button");if(ge){var ga=String(ge.getAttribute("aria-label")||ge.getAttribute("title")||"").toLowerCase();j.muted=!!ga&&!/^(silenciar|mute)/.test(ga)}}}function Xa(B){var W=B.closest&&B.closest(".dr\
opdown");if(W){var ge=W.querySelector(".dropdown-toggle"),ga=W.querySelector(".dropdown-menu");ge&&(ge.classList.remove("show"),ge.setAttribute("aria-expanded","false")),ga&&ga.classList.remove("show")}}var Ya={connecting:"\
Conectando con la radio…",buffering:"Cargando la señal…",offline:"Sin internet · vuelve a sonar sola cuando regrese la señal",tap:"Toca ▶ para seguir escuchando"};function $a(){var B=document.documentElement,W=re&&
H!=="tap";B.classList.toggle("af-sonando",W),B.classList.toggle("af-ocupado",W&&H!=="playing");var ge=document.querySelector(".radio-control-play-button");if(ge){var ga=W?"Pausar la radio":"Escuchar la radio",Qa=W?H==="p\
laying"?"Detener":H==="offline"?"Sin internet":H==="reconnecting"?"Volviendo…":"Conectando…":"Escuchar";ge.getAttribute("data-af")!==Qa&&ge.setAttribute("data-af",Qa),ge.getAttribute("aria-label")!==ga&&(ge.setAttribute(
"aria-label",ga),ge.setAttribute("title",ga))}var xa=document.getElementById("af-estado"),Pa=document.querySelector(".radio-controls");if(!xa&&Pa&&(xa=S('<p id="af-estado" role="status" aria-live="polite" hidden></p>'),Pa.
insertAdjacentElement("afterend",xa)),xa){var za=re?H==="reconnecting"?ne>2?"Se cortó la señal · reconectando sola (intento "+ne+")…":"Se cortó la señal · volviendo a conectar…":Ya[H]||"":"";xa.textContent!==za&&
(xa.textContent=za),xa.hidden=!za}var Ra=document.querySelector(".radio-control-select-stream .dropdown-toggle");if(Ra&&Ra.firstChild&&Ra.firstChild.nodeType===3){var Va=Ma==="ligero"?"Ahorra datos":"Calidad normal";Ra.firstChild.
nodeValue!==Va&&(Ra.firstChild.nodeValue=Va)}}function Za(){document.addEventListener("click",function(W){var ge=W.target;if(!(!ge||!ge.closest)){if(ge.closest(".radio-control-play-button")){W.preventDefault(),W.stopImmediatePropagation(),
_a();return}var ga=ge.closest(".radio-control-select-stream .dropdown-item");if(ga){W.preventDefault(),W.stopImmediatePropagation(),Ua(/ahorra|ligero|64\s?kbps|\.aac/i.test(ga.textContent||"")?"ligero":"normal"),Xa(ga),$a();
return}ge.closest(".radio-control-volume button")&&setTimeout(Da,0)}},!0),document.addEventListener("input",function(W){W.target&&W.target.closest&&W.target.closest(".radio-control-volume-slider")&&Da()},!0),window.addEventListener(
"online",function(){re&&H!=="playing"&&(ne=Math.max(ne,1),p())}),window.addEventListener("offline",function(){re&&H!=="playing"&&(clearTimeout(qe),qe=0,na("offline"))});function B(){document.hidden||!re||(H==="reconnecti\
ng"||H==="offline"||j&&j.paused&&H!=="tap"||(H==="playing"||H==="buffering")&&Date.now()-sa>n)&&(ne=Math.max(ne,1),p())}document.addEventListener("visibilitychange",B),window.addEventListener("pageshow",B),window.addEventListener(
"focus",B),Ea.push(function(){$a(),m.actualizar()})}return{instalar:Za,play:ka,pause:ha,toggle:_a,pintar:$a,ponerCalidad:Ua,estado:function(){return H},sonando:function(){return re&&H!=="tap"},calidad:function(){return Ma},
_audio:function(){return j},_intento:function(){return ne},_forma:function(){return Sa()[0]}}})();function Se(a){return String(a||"").replace(/\|/g," ").replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi,
" ").replace(/\s{2,}/g," ").replace(/^[\s\-–—·]+|[\s\-–—·]+$/g,"").trim()}var m=(function(){var a="mediaSession"in navigator?navigator.mediaSession:null,n="",g=null,b=0;function L(){if(!a)return;function q(O,j){
try{a.setActionHandler(O,j)}catch{}}q("play",function(){M.play()}),q("pause",function(){M.pause()}),q("stop",function(){M.pause()}),["seekbackward","seekforward","seekto","previoustrack","nexttrack"].forEach(function(O){
q(O,null)})}function te(){var q=ea();return g&&(!q.title||g.at>Date.now()-3e4)&&(q={title:g.title||q.title,artist:g.artist||q.artist,art:g.art||q.art}),q}function Q(){if(a){var q=te(),O=Se(q.title)||o.station,j=Se(q.artist)||
(q.title?o.station:o.tagline),re=q.art||o.logo,H=O+"|"+j+"|"+re,ne=a.metadata,fe=!!ne&&ne.title===O&&ne.artist===j&&!!ne.artwork&&ne.artwork.length===6;if((H!==n||!fe)&&typeof window.MediaMetadata=="function")try{a.metadata=
new window.MediaMetadata({title:O,artist:j,album:o.station,artwork:[96,128,192,256,384,512].map(function(qe){return{src:re,sizes:qe+"x"+qe}})}),n=H}catch{}try{a.playbackState=M.sonando()?"playing":M.estado()==="idle"?"no\
ne":"paused"}catch{}clearTimeout(b),M.sonando()&&(b=setTimeout(ue,2e4))}}function ue(){!window.fetch||!M.sonando()||fetch("/api/nowplaying/"+o.shortcode,{cache:"no-store"}).then(function(q){return q.json()}).then(function(q){
var O=q&&q.now_playing&&q.now_playing.song;O&&(g={title:O.title||O.text||"",artist:O.artist||"",art:O.art||"",at:Date.now()})}).catch(function(){}).then(Q)}return{manejar:L,actualizar:Q,consultar:ue}})();!h&&!me&&M.instalar(),
window.__afRadio=M;function $(){var a=navigator.userAgent;return/iPhone|iPad|iPod/i.test(a)?"ios":/Android/i.test(a)?"android":"desktop"}var be='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"\
 stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>',Ae=(function(){var a=0;function n(q){var O=String(q.title||
q.name||"").trim();return q.type==="streamer"?/@/.test(O)||!O?"Programa en vivo":O:/pr[eé]dica/i.test(O)?"Prédicas":/adoraci[oó]n|ministraci[oó]n/i.test(O)?"Adoración y ministración":/alabanza|coros/i.test(O)?"Alab\
anza y coros":O}function g(q){return new Date(q).toLocaleTimeString("es-US",{hour:"numeric",minute:"2-digit"}).replace(":00","").replace(/\u202f/g," ")}function b(q){var O=new Date(q),j=new Date,re=new Date(Date.now()+864e5);
return O.toDateString()===j.toDateString()?"Hoy":O.toDateString()===re.toDateString()?"Mañana":O.toLocaleDateString("es-US",{weekday:"long"}).replace(/^./,function(H){return H.toUpperCase()})}function L(q){var O=[];return q.
slice().sort(function(j,re){return j.start_timestamp-re.start_timestamp}).forEach(function(j){var re=j.start_timestamp*1e3,H=Math.ceil(j.end_timestamp/300)*3e5,ne=n(j),fe=O[O.length-1];if(fe&&fe.n===ne&&re<=fe.f+6e4){fe.
f=Math.max(fe.f,H);return}O.push({n:ne,a:re,f:H,vivo:j.type==="streamer"})}),O}function te(q){var O=document.getElementById("af-prog-lista"),j=Date.now(),re="";O&&(O.textContent="",L(q).filter(function(H){return H.f>j}).
forEach(function(H){var ne=H.a<=j+6e4,fe=ne?"Ahora":b(H.a);if(fe!==re){var qe=document.createElement("li");qe.className="af-dia",qe.textContent=fe,O.appendChild(qe),re=fe}var Ue=document.createElement("li"),ke=document.createElement(
"b"),ze=document.createElement("span");if(Ue.className="af-bloque"+(ne?" on":"")+(H.vivo?" vivo":""),ke.textContent=H.n,ze.textContent=(ne?"Hasta las ":g(H.a)+" a ")+g(H.f),Ue.appendChild(ke),Ue.appendChild(ze),ne){var sa=document.
createElement("i");sa.style.width=Math.min(100,Math.max(3,(j-H.a)/(H.f-H.a)*100))+"%",Ue.appendChild(sa)}O.appendChild(Ue)}),O.children.length||Q("Música cristiana las 24 horas."))}function Q(q){var O=document.getElementById(
"af-prog-lista");if(O){O.textContent="";var j=document.createElement("li");j.className="af-dia",j.textContent=q,O.appendChild(j)}}function ue(){pe("af-prog"),!(Date.now()-a<6e4)&&(a||Q("Buscando la programación…"),fetch(
"/api/station/"+o.shortcode+"/schedule?rows=60",{cache:"no-store"}).then(function(q){return q.ok?q.json():Promise.reject()}).then(function(q){a=Date.now(),te(q)}).catch(function(){a=0,Q("No se pudo cargar la programación\
. Ciérrala y vuelve a tocar.")}))}return{abrir:ue}})(),Le='<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Progr\
amación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';function xe(){if(!(h||ce||document.getElementById("af-hero"))){var a=document.querySelector("main")||document.querySelector(
".public-page")||document.body;if(A){Me(),setInterval(function(){M.pintar(),m.actualizar()},1500);return}if(_){Ut({CFG:o,letras:ot("chico"),donde:a,limpiarTitulo:Se,movil:v});return}a.insertAdjacentElement("afterbegin",S(
P)),document.body.appendChild(S(Le)),k&&document.getElementById("af-hero").appendChild(S('<a id="af-volver" href="/public/'+o.shortcode+'">Volver a la radio</a>')),document.body.appendChild(S(J)),document.body.appendChild(
S(He)),document.body.appendChild(S(ve)),document.body.appendChild(S(Ye)),C||document.body.appendChild(S(ma)),V.mount(document.getElementById("af-firetext")),K.mount(document.getElementById("af-viz-mount")),r||K.play();var n=$(),
g=document.querySelector('.af-tab[data-tab="'+n+'"]'),b=document.querySelector('.af-pane[data-pane="'+n+'"]');if(g&&g.classList.add("active"),b&&b.classList.add("active"),Ge(),Me(),w(),!C&&location.hash==="#juegos"&&location.
hostname===o.officialHost){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}Je.open()}if(location.hash==="#programacion"){try{history.replaceState(history.state,"",location.pathname+location.
search)}catch{}Ae.abrir()}if(!C&&location.hash==="#instalar"){try{history.replaceState(history.state,"",location.pathname+location.search)}catch{}I||pe("af-inst")}}}function ea(){function a(b){var L=document.querySelector(
b);return L?(L.innerText||"").trim():""}var n=document.querySelector("img.album_art"),g=a(".now-playing-title");return g===we&&(g=""),{title:g,artist:a(".now-playing-artist"),art:n?n.src:""}}function Ze(){var a=ea();document.
getElementById("af-np-art").src=a.art||"",document.getElementById("af-np-title").textContent=a.title||"—",document.getElementById("af-np-artist").textContent=a.artist||""}function Me(){m.manejar(),m.actualizar(),M.pintar()}
function pe(a){var n=document.getElementById(a);n&&(a==="af-np"&&(Ze(),window.__afNPT&&clearInterval(window.__afNPT),window.__afNPT=setInterval(Ze,1500)),n.classList.add("show"),document.body.style.overflow="hidden")}function Y(a){
var n=document.getElementById(a);n&&(n.classList.remove("show"),document.body.style.overflow="",a==="af-np"&&window.__afNPT&&(clearInterval(window.__afNPT),window.__afNPT=null))}function ba(){window.__afInstallPrompt&&(window.
__afInstallPrompt.prompt(),window.__afInstallPrompt.userChoice.then(function(){window.__afInstallPrompt=null})),pe("af-inst")}function Ge(){document.addEventListener("click",function(a){var n=a.target.closest&&a.target.closest(
"a.album-art");if(n){a.preventDefault(),pe("af-np");return}if(a.target.closest&&a.target.closest("#af-cta-install")){if(a.preventDefault(),C){se(o.radioUrl+"#instalar");return}ba();return}if(a.target.closest&&a.target.closest(
"#af-cta-share")){a.preventDefault(),ia();return}if(a.target.closest&&a.target.closest("#af-cta-games")){if(a.preventDefault(),F(o.webGames))return;if(C){se(o.radioUrl+"#juegos");return}Je.open();return}if(a.target.closest&&
a.target.closest("#af-cta-ministry")&&F(o.webMinistry)){a.preventDefault();return}if(a.target.closest&&a.target.closest("#af-games-x")){a.preventDefault(),Je.close(!0);return}if(a.target.closest&&a.target.closest("#af-ga\
mes-play")){a.preventDefault();var g=document.querySelector(".radio-control-play-button");g&&g.click(),setTimeout(Je.sync,250);return}if(a.target.closest&&a.target.closest("#af-prog-chip")){a.preventDefault(),Ae.abrir();
return}if(a.target.closest&&a.target.closest("#af-timer-chip")){a.preventDefault();var b=document.getElementById("af-timer-cancel");b&&(b.hidden=!ee.end),pe("af-timer");return}var L=a.target.closest&&a.target.closest(".a\
f-opt");if(L){T(parseInt(L.getAttribute("data-min"),10));return}if(a.target.closest&&a.target.closest("#af-timer-cancel")){x(!1);return}var te=a.target.getAttribute&&a.target.getAttribute("data-close");if(te){Y(te);return}
if(a.target.classList&&a.target.classList.contains("af-overlay")){Y(a.target.id);return}var Q=a.target.getAttribute&&a.target.getAttribute("data-tab");if(Q){document.querySelectorAll(".af-tab").forEach(function(q){q.classList.
remove("active")}),document.querySelectorAll(".af-pane").forEach(function(q){q.classList.remove("active")}),a.target.classList.add("active");var ue=document.querySelector('.af-pane[data-pane="'+Q+'"]');ue&&ue.classList.add(
"active")}}),document.addEventListener("keydown",function(a){a.key==="Escape"&&(Y("af-np"),Y("af-inst"),Y("af-timer"))})}var Je=(function(){var a=null,n=!1,g=0;function b(){if(a){var Q=De(),ue=document.getElementById("af\
-games-play");ue&&(ue.classList.toggle("on",Q),ue.setAttribute("aria-label",Q?"Pausar la radio":"Seguir la radio"));var q=ea(),O=document.getElementById("af-games-np");O&&(O.querySelector("span").textContent=Q?"La radio \
sigue sonando":"La radio está en pausa",O.querySelector("b").textContent=q.title?q.title+(q.artist?" · "+q.artist:""):"")}}function L(){if(location.hostname!==o.officialHost){location.href=o.radioUrl+"#juegos";return}if(a=
a||document.getElementById("af-games"),!(!a||n)){var Q=document.getElementById("af-games-frame");if(!Q.firstChild){var ue=document.createElement("iframe");ue.src=o.gamesUrl,ue.title="Juegos del ministerio",ue.setAttribute(
"allow","fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write"),ue.setAttribute("allowfullscreen",""),Q.appendChild(ue)}a.hidden=!1,n=!0,document.documentElement.classList.add("af-games-open");try{history.pushState(
{afGames:1},"")}catch{}b(),clearInterval(g),g=setInterval(b,2e3)}}function te(Q){if(!(!a||!n)&&(a.hidden=!0,n=!1,document.documentElement.classList.remove("af-games-open"),clearInterval(g),g=0,Q))try{history.state&&history.
state.afGames&&history.back()}catch{}}return window.addEventListener("popstate",function(){n&&te(!1)}),{open:L,close:te,sync:b}})(),ta=[[/ligero|ahorra|\.aac|64\s?kbps/i,"Ahorra datos · 64 kbps"],[/radio\.mp3|192\s?kbps/i,
"Calidad normal · 192 kbps"]];function Pe(){for(var a=document.querySelectorAll(".radio-control-select-stream"),n=0;n<a.length;n++)for(var g=document.createTreeWalker(a[n],NodeFilter.SHOW_TEXT,null),b;b=g.nextNode();){var L=(b.
nodeValue||"").trim();if(L){for(var te=0;te<ta.length;te++)if(ta[te][0].test(L)){L!==ta[te][1]&&(b.nodeValue=ta[te][1]);break}}}}var wa=0;function je(a){var n=document.getElementById("af-toast");n&&(n.textContent=a,n.classList.
add("show"),clearTimeout(wa),wa=setTimeout(function(){n.classList.remove("show")},3400))}function oa(){var a=o.shareUrl.replace(/^https?:\/\//,"");navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(
o.shareUrl).then(function(){je("Enlace copiado: "+a)},function(){je("Comparte: "+a)}):je("Comparte: "+a)}function ia(){var a={title:o.station,text:"Escucha "+o.station+" en vivo, las 24 horas.",url:o.shareUrl};if(navigator.
share){navigator.share(a).catch(function(n){(!n||n.name!=="AbortError")&&oa()});return}oa()}function Ie(){var a=document.querySelector(".public-page .card .card-body.buttons");if(a){document.getElementById("af-next")||(a.
insertAdjacentElement("afterbegin",S('<p id="af-next" hidden><span>A continuación</span><b></b></p>')),ra="",z()),document.getElementById("af-timer-chip")||(a.appendChild(S('<button id="af-timer-chip" type="button">'+Ee+
"<span>Temporizador</span></button>")),i()),document.getElementById("af-prog-chip")||a.appendChild(S('<button id="af-prog-chip" type="button">'+be+"<span>Programación</span></button>"));var n=a.querySelector('a:not([hre\
f$=".pls"]) span');n&&n.textContent!=="Historial"&&(n.textContent="Historial")}}var ra="";function z(){document.hidden||!window.fetch||fetch("/api/nowplaying/"+o.shortcode,{cache:"no-store"}).then(function(a){return a.json()}).
then(function(a){Z.poner(a);var n=a&&!(a.live&&a.live.is_live)&&a.playing_next&&a.playing_next.song,g=document.getElementById("af-next");if(g){var b=n?n.title?n.title+(n.artist?" · "+n.artist:""):n.text||"":"";b&&b!==ra&&
(g.querySelector("b").textContent=b,ra=b),g.hidden=!b}}).catch(function(){})}var Z=(function(){var a="";function n(g){var b=g&&g.live&&g.live.is_live,L=b&&g.now_playing&&g.now_playing.song||{},te=b&&!/@/.test(g.live.streamer_name||
"")?Se(g.live.streamer_name):"",Q=b?Se(L.title):"",ue=b?Se(L.artist):"";(/^en vivo\b/i.test(Q)||Q===o.station)&&(Q="");var q=b?"v|"+te+"|"+Q+"|"+ue:"";if(q!==a){a=q,document.documentElement.classList.toggle("af-envivo",!!b);
var O=document.querySelector("#af-live b"),j=document.getElementById("af-envivo"),re=document.querySelector(".af-np-live b");if(O&&(O.textContent=b?"EN VIVO AHORA":"AL AIRE · 24/7"),re&&(re.textContent=b?"EN VIVO AHORA":
"AL AIRE"),j&&(j.textContent="",j.hidden=!b,b)){var H=document.createElement("b");H.textContent=Q||"Estamos en vivo",j.appendChild(H);var ne=ue||te;if(ne){var fe=document.createElement("span");fe.textContent="con "+ne,j.
appendChild(fe)}}document.title=b?"● En vivo: "+(Q||te||ue||o.station):o.title}}return{poner:n}})();(function(){if(h||me||!window.fetch)return;var a=Date.now(),n=!1;function g(){return!M.sonando()&&!document.querySelector(
".af-overlay.show")&&!document.documentElement.classList.contains("af-games-open")}function b(){n&&g()&&!document.hidden&&(n=!1,location.reload())}function L(te){if(!document.hidden){if(n){b();return}Date.now()-a<te||(a=
Date.now(),fetch(location.pathname+location.search,{cache:"no-store"}).then(function(Q){return Q.ok?Q.text():""}).then(function(Q){var ue=/__afVersion\s*=\s*["']([^"']+)["']/.exec(Q);ue&&ue[1]!==window.__afVersion&&(n=!0,
b())}).catch(function(){}))}}document.addEventListener("visibilitychange",function(){L(20*6e4)}),window.addEventListener("pageshow",function(te){L(te.persisted?6e4:20*6e4)}),window.__afMirarVersion=L})();var ee={end:0,iv:0};
function De(){return M.sonando()}function he(){for(var a=document.querySelectorAll("audio"),n=0;n<a.length;n++){var g=a[n];if(g.getAttribute("src")){var b=!g.paused;try{g.pause()}catch{}g.removeAttribute("src");try{g.load()}catch{}
b&&!M.sonando()&&M.play()}}}function ye(){M.sonando()&&M.pause()}function Ne(a){return(a<10?"0":"")+a}function Fe(a){return a<60?a+" min":Math.floor(a/60)+" h"+(a%60?" "+a%60:"")}function i(){var a=document.getElementById(
"af-timer-chip");if(a){var n=a.querySelector("span"),g=ee.end-Date.now();if(!ee.end||g<=0){n.textContent="Temporizador",a.classList.remove("on"),a.setAttribute("aria-label","Temporizador para apagar la radio");return}var b=Math.
floor(g/6e4),L=Math.floor(g%6e4/1e3);n.textContent="Se apaga en "+b+":"+Ne(L),a.classList.add("on"),a.setAttribute("aria-label","La radio se apaga en "+(b+1)+" minutos. Toca para cambiarlo")}}function d(){if(ee.end&&Date.
now()>=ee.end){x(!0),ye(),je("La radio se apagó. ¡Que descanses!");return}i()}function T(a){a&&(ee.end=Date.now()+a*6e4,clearInterval(ee.iv),ee.iv=setInterval(d,1e3),i(),Y("af-timer"),je("La radio se apagará en "+Fe(a)+
"."))}function x(a){ee.end=0,clearInterval(ee.iv),ee.iv=0,i(),a||(Y("af-timer"),je("Temporizador quitado."))}function w(){Pe(),Ie();var a=!1,n=new MutationObserver(function(){a||(a=!0,setTimeout(function(){a=!1,Pe(),Ie(),
he(),M.pintar(),m.actualizar()},60))});n.observe(document.querySelector(".public-page")||document.body,{childList:!0,subtree:!0,characterData:!0}),setInterval(z,3e4),window.addEventListener("pageshow",d),window.addEventListener(
"focus",d)}document.addEventListener("visibilitychange",function(){h||me||(document.hidden?(V.pause(),K.pause()):(V.play(),r||K.play(),z(),d()))}),document.readyState==="loading"?document.addEventListener("DOMContentLoad\
ed",xe):xe()})();})();