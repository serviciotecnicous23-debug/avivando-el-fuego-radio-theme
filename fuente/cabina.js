/* ============================================================================
   LA CABINA · para salir en vivo desde el teléfono o la computadora
   Reemplaza la mesa de AzuraCast en /public/avivando_el_fuego/dj (la original queda en ?original=1).
   Habla con la emisora igual que ella: un WebSocket «webcast» en /webdj/<emisora>/, un saludo con el
   usuario y la clave de locutor, y el sonido en webm/opus cada segundo. La emisora no contesta si todo
   va bien: si la clave no vale, cierra con «Authentication failed»; por eso «al aire» es seguir
   conectado un momento después del saludo, y además se le pregunta a la emisora si ya nos emite.
   La clave nunca se guarda aquí: vive en su campo y en la memoria de la página mientras se transmite;
   recordarla es cosa del administrador de contraseñas del navegador.
   ========================================================================== */

import { montarMesa, PARTE_MUSICA, PARTE_SEPARADORES, PARTE_BIBLIOTECA, PARTE_MINI, LLAVE, ABRE } from './mesa.js';
import { montarEfectos, PARTE_EFECTOS } from './efectos.js';
import { montarAudifonos, PARTE_AUDIFONOS } from './audifonos.js';
import { montarAusencia } from './ausencia.js';
import { montarAplicacion, PARTE_APP, MANZANA, enVentana } from './aplicacion.js';
import { montarOtra } from './otra.js';
import { montarMarcos, PARTE_GUION, PARTE_MENSAJES, PARTE_REPORTES } from './marcos.js';
import { montarAtras } from './atras.js';
import { montarGrabadora, PARTE_PARA, PARTE_PAUSA, BOTON_PAUSA, PARTE_FICHA } from './grabadora.js';
import { montarProgramas, BOTON_MIS, PARTE_MIS } from './programas.js';
import { montarInvitados, PARTE_INVITADOS, BOTON_INVITAR, BARRA_INVITADOS, PARTE_INVITA } from './invitados.js';
import { montarBitacora } from './bitacora.js';
import { montarEmisora, PARTE_RADIO, HOJAS_RADIO } from './emisora.js';
import { montarOir, PARTE_OYE } from './oir.js';
import { montarPrograma, AJUSTES_PROGRAMA, PARTE_QUEDA, PARTE_DIFUNDE } from './programa.js';

const MIME = 'audio/webm;codecs=opus';
const ESPERAS = [1000, 2000, 4000, 8000, 15000];   // reconexión: la última se repite
const RENDIRSE = 10 * 60 * 1000;                    // tras 10 min sin poder volver, se da por terminada
const AFIANZAR = 1600;                              // si la emisora no nos cerró en este tiempo, la clave vale
const RAROS = /iriun|droidcam|epoccam|obs|virtual|stereo mix|mezcla est|vb-audio|cable output|voicemod|ndi|manycam|snap camera|e2esoft|xsplit/i;

const I = {
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V22M8.5 22h7"/></svg>',
  micno: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10V5.500a3 3 0 0 0-5.900-.8M9 9.500v2a3 3 0 0 0 4.600 2.500M5 11.500a7 7 0 0 0 11 5.700M19 11.500a7 7 0 0 1-.6 2.800M12 18.500V22M8.500 22h7M3.500 3l17 18"/></svg>',
  atras: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg>',
  pausa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>',
  sigue: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 5.500v13l9-6.500zM16 5h2.600v14H16z"/></svg>',
  quitar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  ojo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  gente: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.800" y="13.500" width="4.400" height="6.500" rx="2"/><rect x="16.800" y="13.500" width="4.400" height="6.500" rx="2"/></svg>',
  nota: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5.500l10-2V16"/><circle cx="6.300" cy="18" r="2.700"/><circle cx="16.300" cy="16" r="2.700"/></svg>',
  rayo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2.500L4.500 13.500H11l-1 8 8.500-11H12z"/></svg>',
  efecto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12h2.500l2.200-6.500 3.600 13.500 3.200-11 2 6.500 1.300-2.500H21"/></svg>',
  globo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.500h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11h.01M15.500 11h.01"/></svg>',
  hojita: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8.500L19 7.500V21H6zM14 3v5h5M9 12.500h7M9 16.500h5"/></svg>',
  lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/></svg>',
  mas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  bote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.500 7h15M9.500 7V4.500h5V7M6.500 7l1 12.500h9l1-12.500M10.500 11v5M13.500 11v5"/></svg>',
  bien: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
  mango: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14M5 12h14M5 16h14"/></svg>',
  repite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11V9.500A3.500 3.500 0 0 1 7.500 6H18M15 3l3 3-3 3M20 13v1.500a3.500 3.500 0 0 1-3.500 3.500H6M9 21l-3-3 3-3"/></svg>',
  bocina: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/></svg>',
  baja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v12M9.700 9v9M14.300 12.500V18M19 15.500V18"/></svg>',
  antena: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="10" r="1.800"/><path d="M12 12v9M8.500 21h7M7.900 14a6 6 0 0 1 0-8M16.100 6a6 6 0 0 1 0 8M5 17a10 10 0 0 1 0-14M19 3a10 10 0 0 1 0 14"/></svg>',
  punto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.600" fill="currentColor" stroke="none"/></svg>',
  disco: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5.500" width="18" height="13" rx="2.500"/><circle cx="8.500" cy="11" r="1.900"/><circle cx="15.500" cy="11" r="1.900"/><path d="M8.500 12.900h7M7.500 18.500l1.300-2.700h6.400l1.300 2.700"/></svg>',
  hora: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.500"/><path d="M12 7.300V12l3.200 2"/></svg>',
  estrella: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3.300l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 16.900l-5.300 2.900 1.100-6L3.400 9.600l6-.8z"/></svg>',
  puntos: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.500" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="18.500" cy="12" r="1.900"/></svg>'
};

const reloj = (s) => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0'); };
const megas = (b) => (b / 1048576 < 10 ? (b / 1048576).toFixed(1).replace('.', ',') : Math.round(b / 1048576)) + ' MB';

const PLANTILLA = (letras, CFG) => `
<div id="cb" data-fase="lista" data-vista="mic" data-para="vivo">
  <header class="cb-alto">
    <a class="cb-redondo" href="/public/${CFG.shortcode}" aria-label="Volver a la radio">${I.atras}</a>
    <nav class="cb-espacios" aria-label="Espacios"><button type="button" data-espacio="mic" aria-current="page">Cabina</button><button type="button" data-espacio="radio">La radio</button><button type="button" data-espacio="reportes">Reportes</button></nav>
    <div class="cb-marca">${letras}<h1>Cabina</h1><span class="cb-vivito" aria-hidden="true"><i></i><b id="cb-vivito"></b></span></div>
    <span class="cb-hora" id="cb-hora"></span>
    <button class="cb-pastilla" type="button" data-hoja="ayuda" aria-label="Ayuda"><span>Ayuda</span><b>?</b></button>
  </header>
  <div class="cb-cuerpo">
    <div class="cb-izq">
    <section class="cb-frente" aria-label="Estado y micrófono">${PARTE_PARA(I)}
      <div class="cb-estado">
        <p class="cb-luz" role="status"><i></i><b id="cb-luz">Fuera del aire</b></p>
        <p class="cb-reloj" id="cb-reloj" hidden>00:00</p>${PARTE_QUEDA}
        <p class="cb-suena" id="cb-suena">Buscando la emisora…</p>
        <p class="cb-datos"><span id="cb-oyentes" hidden></span><span id="cb-senal" hidden></span></p>
        <button type="button" class="cb-escucha" id="cb-escucha" aria-pressed="false" hidden><i>${I.play}</i><span>Escuchar la radio</span></button>
      </div>
      <div class="cb-brasa">
        <canvas id="cb-fuego" aria-hidden="true"></canvas>
        <button id="cb-mic" type="button"><span class="cb-i"></span><b>Probar micrófono</b></button>
      </div>
      <p class="cb-dice" id="cb-dice" role="status">Toca el micrófono para probarlo. Esto todavía no sale al aire.</p>
      <div class="cb-nivel" aria-hidden="true"><i id="cb-nivel"></i></div>${PARTE_DIFUNDE(I)}${PARTE_INVITADOS(I)}${PARTE_AUDIFONOS(I)}
      <div class="cb-prueba" id="cb-prueba" hidden>
        <button class="cb-suave" type="button" id="cb-grabarme" data-grabarme>Grabar 6 segundos y oírme</button>
      </div>
      <div class="cb-listos" id="cb-listos" role="group" aria-label="Lo que hace falta para salir">
        <button type="button" data-ir="mic">Micrófono</button><button type="button" data-ir="titulo">Programa</button><button type="button" data-ir="clave">Clave</button>
      </div>
      <button class="cb-a-prog" type="button" data-ver="programa"><i class="cb-nota-i">${I.hojita}</i><span><b>Tu programa</b><small id="cb-a-prog">Nombre, quién habla y tu clave</small></span>${I.atras}</button>
      <div class="cb-a-dos">${BOTON_INVITAR(I)}${BOTON_MIS(I)}</div>
      <div class="cb-barra">
        <p class="cb-falta" id="cb-falta" role="alert" hidden></p>${ABRE}${BARRA_INVITADOS}
        <div class="cb-chips" id="cb-chips" hidden><button type="button" id="cb-alfin" aria-pressed="false"></button><button type="button" id="cb-voz-on"></button><button type="button" id="cb-son-on" hidden></button><button type="button" id="cb-otra-on" aria-label="Otra página al aire. Quitar su sonido" hidden>Otra página${I.quitar}</button><button type="button" id="cb-inv-on" class="cb-chip-inv" hidden><i class="cb-cara" aria-hidden="true"></i><span></span></button></div>${PARTE_PAUSA(I)}${PARTE_MINI(I)}${PARTE_OYE(I)}
        <div class="cb-mando">${LLAVE}${BOTON_PAUSA}<button id="cb-aire" type="button"><b>Salir al aire</b><small>Te escucharán en toda la radio</small></button></div>
        <nav class="cb-vistas" aria-label="Partes de la cabina">
          <button type="button" data-ver="mic" aria-current="page">${I.mic}Micrófono</button>
          <button type="button" data-ver="musica">${I.nota}Música</button>
          <button type="button" data-ver="sonidos">${I.efecto}Sonidos</button>
          <button type="button" data-ver="guion">${I.hojita}Guion</button>
          <button type="button" data-ver="mensajes" id="cb-ver-mens">${I.globo}Mensajes<em class="cb-cuantos" hidden></em></button>
        </nav>
      </div>
    </section>
    <section class="cb-tarjeta" id="cb-p-mic" data-parte="mic">
      <h2><i class="cb-nota-i">${I.mic}</i>Micrófono</h2>
      <label>Cuál uso<select id="cb-cual"><option value="">El de este equipo</option></select></label>
      <div class="cb-dos" role="group" aria-label="Qué va a sonar">
        <button type="button" data-modo="voz">Voz<small>Limpia el ruido</small></button>
        <button type="button" data-modo="mesa">Culto o música<small>Sonido natural</small></button>
      </div>
      <label>Volumen del micrófono<input id="cb-vol" type="range" min="0" max="200" step="5" value="100"></label>
    </section>
    </div>
    <div class="cb-centro">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-centro="musica" aria-pressed="true">${I.nota}Música</button><button type="button" data-centro="guion" aria-pressed="false">${I.hojita}Guion</button></div>
${PARTE_MUSICA(I)}
${PARTE_GUION()}
    </div>
    <div class="cb-der">
      <div class="cb-pest" role="group" aria-label="Qué ver aquí"><button type="button" data-derecha="sonidos" aria-pressed="true">${I.efecto}Sonidos</button><button type="button" data-derecha="mensajes" aria-pressed="false">${I.globo}Mensajes<em class="cb-cuantos" hidden></em></button></div>
      <div class="cb-lados" role="group" aria-label="Qué sonidos ver"><button type="button" data-lado="efectos">Sonidos</button><button type="button" data-lado="separadores">Separadores</button><button type="button" data-lado="voz">Tu voz</button></div>
${PARTE_SEPARADORES(I)}
${PARTE_EFECTOS(I)}
${PARTE_MENSAJES()}
    </div>
    <div class="cb-prog">
      <section class="cb-tarjeta" id="cb-p-programa" data-parte="programa">
        <h2><i class="cb-nota-i">${I.hojita}</i>Tu programa</h2>
        <label>Nombre del programa<input id="cb-titulo" type="text" maxlength="80" autocomplete="off" placeholder="Culto de oración"></label>
        <label>Quién habla<input id="cb-habla" type="text" maxlength="60" autocomplete="off" placeholder="Pastor Luis"></label>
        <div class="cb-fichas" id="cb-recientes" hidden></div>
        <button class="cb-suave" type="button" id="cb-cambiar" hidden>Cambiar lo que ven los oyentes</button>
        <p class="cb-nota">Es lo que se lee en la radio, en el carro y en la pantalla del teléfono.</p>${AJUSTES_PROGRAMA(I)}
      </section>
      <section class="cb-tarjeta" id="cb-p-entrada" data-parte="programa">
        <h2><i class="cb-nota-i">${I.ojo}</i>Tu clave de locutor<span class="cb-bien" id="cb-entrada-bien" hidden>Lista</span></h2>
        <form id="cb-entrada" novalidate>
          <label>Usuario de locutor<input id="cb-usuario" name="username" type="text" autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="off"></label>
          <label>Clave de locutor<span class="cb-clave"><input id="cb-clave" name="password" type="password" autocomplete="new-password"><button type="button" id="cb-ver" aria-label="Mostrar la clave" aria-pressed="false">${I.ojo}</button></span></label>
          <button class="cb-suave" type="submit" id="cb-comprobar">Comprobar la clave</button>
        </form>
        <p class="cb-aviso" id="cb-entrada-dice" role="status" hidden></p>
        <p class="cb-nota"><b>No es la clave del panel.</b> Comprobarla no sale al aire. <button type="button" class="cb-enlace" data-hoja="clave">¿No la tienes?</button></p>
      </section>
      <section class="cb-tarjeta" id="cb-p-mas" data-parte="programa">
        <h2><i class="cb-nota-i">${I.mas}</i>Más opciones</h2>
        <label class="cb-si"><input id="cb-copia" type="checkbox" checked><span>Guardar una copia del programa en este equipo</span></label>
        <label class="cb-si"><input id="cb-anuncia" type="checkbox" checked><span>Mostrar la canción a los oyentes cuando mi micrófono está cerrado</span></label>
        <label>Calidad del envío<select id="cb-kbps"><option value="64">Ligera · para internet lento</option><option value="128" selected>Normal</option><option value="192">Alta · con buen internet</option></select></label>
        <p class="cb-nota"><button type="button" class="cb-enlace" data-hoja="programas">Transmitir con otro programa</button> · <a class="cb-enlace" href="?original=1">Mesa original de AzuraCast</a></p>${PARTE_APP}
      </section>
    </div>
    <div class="cb-espacio">${PARTE_RADIO(I)}
${PARTE_REPORTES()}
    </div>
  </div>
${PARTE_BIBLIOTECA(I)}${PARTE_MIS(I)}${PARTE_FICHA(I)}${PARTE_INVITA(I)}${HOJAS_RADIO(I)}
  <div class="cb-hoja" id="cb-hoja" hidden role="dialog" aria-modal="true" aria-labelledby="cb-hoja-t"><div class="cb-papel"><h2 id="cb-hoja-t"></h2><div id="cb-hoja-c"></div><div class="cb-botones" id="cb-hoja-b"></div></div></div>
</div>`;

/** Lo que pasa al irse a otra página depende del aparato: cada uno lee lo suyo. */
const AFUERA = (movil) => (MANZANA ? `<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
    <li><b>Tu voz sigue al aire.</b> Puedes leer noticias en X, en Instagram o donde quieras.</li>
    <li>Para eso, abre la Cabina en <b>Safari</b>. Si la abres como aplicación, sin la barra de Safari, el iPhone le cierra el micrófono al salir.</li>
    <li>Si en la otra aplicación <b>suena</b> un video, el iPhone le da el sonido a ella y a ti te calla mientras dure. El video no sale al aire. Déjalo en silencio y no pasa nada.</li>
    <li>Cuando ese sonido termina, tu micrófono vuelve. Si no vuelve, regresa a la Cabina: se conecta sin que toques nada.</li></ul>`
  : movil ? `<h3>Si abres otra aplicación o bloqueas el teléfono</h3><ul class="cb-lista">
    <li><b>La radio no se corta.</b> Tu teléfono cierra el micrófono a los pocos segundos, y en ese momento sigue tu música: la fila que preparaste o, si no hay canciones, un fondo suave.</li>
    <li><b>¿Quieres hablar mientras lees otra cosa?</b> Usa la pantalla dividida: la Cabina en una mitad y la otra aplicación en la otra. Así tu micrófono sigue abierto.</li>
    <li>Al volver sigues al aire, sin tocar nada. Tu micrófono se conecta otra vez y la Cabina te cuenta qué sonó mientras tanto.</li>
    <li>Si tardas mucho y ya no quedan canciones, sigue la programación de la radio. Cuando regresas, vuelves a entrar con tu micrófono cerrado: lo abres tú.</li>
    <li>Con el teléfono bloqueado puedes pausar la música o pasar a la que sigue desde la pantalla.</li></ul>`
    : `<h3>Mientras lees otras páginas</h3><ul class="cb-lista">
    <li><b>Tu micrófono sigue abierto.</b> Cambia de pestaña, minimiza la Cabina o abre otro programa: te siguen oyendo igual. Solo se cierra si lo silencias tú.</li>
    <li>Lo que suene en otra página <b>no sale al aire</b>. Ponte audífonos: así tampoco lo recoge tu micrófono. Las otras páginas suenan por donde diga Windows, así que elige ahí esos mismos audífonos.</li>
    ${/Chrome\//.test(navigator.userAgent) ? '<li>¿Quieres que los oyentes oigan un video? En <b>Música</b>, toca <b>Pasar el sonido de otra página</b> y elige la pestaña. Tócalo otra vez para quitarlo.</li>' : ''}
    <li>No cierres la ventana de la Cabina: eso sí termina la transmisión.</li></ul>`);

const HOJAS = (CFG, movil) => ({
  ayuda: ['Cómo salir en vivo', `<ol class="cb-lista">
    <li><b>Prueba el micrófono.</b> Toca el círculo y habla: el fuego tiene que moverse con tu voz.</li>
    <li><b>Escribe el programa</b> y quién habla.</li>
    <li><b>Pon tu clave de locutor</b> y compruébala. Si el navegador ofrece guardarla, dile que sí.</li>
    <li><b>Toca «Salir al aire».</b> La música de la radio se quita sola y entras tú.</li>
    <li><b>Al acabar, toca «Terminar».</b> La radio sigue sola con su programación, y tu programa queda guardado en <b>Mis programas</b>.</li></ol>
    <h3>Grabar sin salir al aire</h3><ul class="cb-lista">
    <li>Arriba, toca <b>Grabar</b> y luego <b>Empezar a grabar</b>. Tienes lo mismo que en vivo: tu voz con sus efectos, la música, los separadores y los sonidos. Nadie lo oye en la radio.</li>
    <li>¿Te equivocaste? Toca <b>Grabando</b> para hacer una pausa, quita los últimos segundos y sigue desde ahí.</li>
    <li>Al terminar lo oyes, recortas el principio y el final, le pones nombre y dices si es un <b>jingle</b> o un <b>programa</b>.</li>
    <li>Mientras grabas se va guardando en este equipo. Si se cierra la página o se acaba la batería, lo encuentras en <b>Mis programas</b>.</li>
    ${MANZANA ? '<li>En Safari puedes salir de la página mientras grabas: no se detiene. Si otra aplicación usa el sonido, se pone en pausa sola.</li>' : movil ? '<li>Si sales de la página, la grabación se pone en pausa sola.</li>' : '<li>Puedes mirar otras páginas mientras grabas: no se detiene.</li>'}</ul>
    <h3>Mis programas</h3><ul class="cb-lista">
    <li>${window.innerWidth < 900 ? 'Se abre arriba, en <b>Programas</b>.' : 'Se abre en <b>Mis programas</b>, debajo del micrófono.'} Ahí están los que salieron en vivo, los que grabaste y tus jingles. Tócalos para oírlos: solo los oyes tú.</li>
    <li>En los tres puntos de cada uno está <b>Compartir</b>: lo manda completo por WhatsApp o por correo, y se oye sin entrar a nada.</li>
    <li>Con <b>Programar</b> les pones cuándo salen: una vez, cada semana o cada día. Entran solos a esa hora. Si en ese momento estás en vivo, salen cuando termines.</li>
    <li>Un jingle puede sonar <b>entre canciones</b>, con los demás de la radio, o quedar a mano en tus separadores.</li></ul>
    <h3>Un programa entre varios</h3><ul class="cb-lista">
    <li>Toca <b>Invitar a alguien</b> y mándale el enlace por WhatsApp. Lo abre en su teléfono o su computadora y escribe su nombre. No necesita cuenta. Caben hasta cuatro.</li>
    <li>Cuando llegue, toca <b>Dejar entrar</b>. Hablan como en una llamada, y a los dos los oye la radio. Él también oye tu música y tus sonidos.</li>
    <li>Sirve <b>en vivo</b> y también para <b>grabar</b>. Si no has salido al aire ni estás grabando, conversan sin que nadie los oiga: así pueden ensayar.</li>
    <li>Cada invitado tiene su volumen y su botón para cerrarle el micrófono. Con <b>Que te vean</b> enciendes tu cámara; lo que se ve queda entre ustedes, la radio solo manda la voz.</li>
    <li><b>Hablar entre ustedes</b> los saca un momento de la radio, sin cortar la música: sirve para ponerse de acuerdo.</li>
    <li>Con <b>audífonos</b> en los dos lados se oye mucho mejor y sin eco.</li></ul>
    <h3>La radio</h3><ul class="cb-lista">
    <li>Arriba, en <b>La radio</b>, ves lo que está sonando y lo que viene, y puedes cambiarlo: <b>Saltar esta</b>, <b>Poner otra</b> o quitar una de las que vienen.</li>
    <li>En <b>Programación</b> está cada día con sus horas. Toca una para cambiarla.</li>
    <li>En <b>Tus listas de música</b> enciendes y apagas listas, les pones sus horas, les agregas canciones y subes música desde tu equipo.</li>
    <li>Con <b>Ponerla ahora por un rato</b>, una lista suena media hora o una hora y después sigue lo de siempre.</li>
    <li>Si un cambio dejaría la radio en silencio, te avisa antes. Mientras estás en vivo, lo que pongas ahí suena cuando termines.</li></ul>
    <h3>Escuchar desde aquí</h3><ul class="cb-lista">
    <li>Con <b>Escuchar la radio</b> la oyes como la oyen todos. Si cambias algo, lo notas unos segundos después.</li>
    <li>Al aire, ese botón dice <b>Oír cómo sale</b>: es tu programa como le llega a la gente, un rato detrás. Mientras lo oyes, tu música y tus sonidos no te suenan dos veces. Hazlo con audífonos o con el micrófono cerrado.</li>
    <li>Lo que escuches aquí, la radio, un programa guardado o una canción, sigue con la <b>pantalla apagada</b> y en otra aplicación. Desde la pantalla bloqueada lo pausas y lo adelantas.</li>
    <li>Un programa largo sigue donde lo dejaste, aunque cierres la Cabina.</li></ul>
    <h3>Reportes</h3><ul class="cb-lista">
    <li>Cada programa deja su reporte: cuánto duró, cuánta gente te oyó y cuándo, la música que pusiste, quién te acompañó, los mensajes que llegaron y lo que pasó minuto a minuto. Se puede bajar en Excel.</li>
    <li>En <b>Oyentes</b> ves quién oye la radio: de qué país, con qué aparato y cuánto rato. El nombre sale cuando entró con su cuenta o te escribió.</li>
    <li>En <b>La radio</b>, lo que más ha sonado y a qué hora oye más gente. En <b>Lo que se ha hecho</b>, cada cambio y quién lo hizo.</li></ul>
    <h3>Silenciar tu micrófono</h3><ul class="cb-lista">
    <li>Al aire, el botón grande de abajo cierra <b>solo tu voz</b>: la transmisión y la música siguen, y tú te sigues oyendo en los audífonos.</li>
    <li>Sirve para un espacio musical: pon la canción, silencia y habla tranquilo con quien esté contigo.</li>
    <li>Con <b>Hablar al terminar</b>, tu micrófono se abre solo cuando se acaba la canción. Diez segundos antes te avisa y puedes tocar <b>Abrir ya</b> o <b>Dejar cerrado</b>.</li>
    <li>¿Quieres empezar con música? Cierra el micrófono antes de tocar «Salir al aire».</li></ul>
    <h3>Tu programa</h3><ul class="cb-lista">
    <li>En <b>Cuánto dura</b> dices cuánto tienes, o hasta qué hora. Junto al reloj ves lo que te queda, y te avisa a los cinco minutos y al último. Nunca corta nada.</li>
    <li>En <b>Al empezar suena</b> eliges tu música de entrada: suena sola al salir al aire, y cuando acaba se abre tu micrófono. Si quieres hablar antes, encima de la música, abre tú el micrófono. Con invitados, mientras suena conversan solo entre ustedes, y al acabar salen todos juntos.</li>
    <li>En <b>Al terminar suena</b>, la de despedida. Cuando digas adiós, toca <b>Terminar</b> y después <b>Despedirme</b>: suena tu música y el programa se cierra solo. Si te arrepientes, abre tu micrófono y sigues al aire.</li>
    <li>Con <b>Guardar este programa para otra vez</b> quedan el nombre, el tiempo, la entrada, la despedida y toda tu fila. La próxima vez tócalo debajo de <b>Quién habla</b>, con su estrella, y ya está armado.</li>
    <li>Ya en vivo, <b>Avisar a todos</b> manda un aviso a los hermanos, y <b>Compartir</b> lleva el enlace de la radio a WhatsApp.</li></ul>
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
    <li><b>Locutor</b>, para todo el programa. <b>Templo</b>, para leer la Biblia u orar. <b>Eco</b>, para remarcar el final de una frase. <b>Teléfono</b>, para imitar una llamada. <b>Radio antigua</b>, para contar algo de antes. <b>Voz profunda</b>, para una presentación solemne.</li>
    <li>Al aire, enciende <b>Probar antes</b> y lo oyes solo tú, en tus audífonos. Si te gusta la voz, toca <b>Sacar al aire</b>.</li></ul>
    <h3>Guion y mensajes</h3><ul class="cb-lista">
    <li>En <b>Guion</b> tienes lo que vas a decir. Puedes ir a la música o a los sonidos y al volver sigue en el mismo renglón.</li>
    <li>En <b>Mensajes</b> llega lo que te escriben los oyentes desde «Escríbenos». Solo lo ves tú; ellos no ven lo de los demás.</li>
    <li>El número rojo son los que no has leído. Tu micrófono y la música se quedan siempre a la vista.</li></ul>
    ${AFUERA(movil)}
    <h3>Oírte mientras hablas</h3><ul class="cb-lista">
    <li>Conecta tus audífonos y toca <b>Oírme en mis audífonos</b>. Oyes tu voz con la música, al momento y como sale al aire.</li>
    <li>El volumen de ahí solo cambia lo que oyes tú.</li>
    <li>Con cable es mejor: los inalámbricos llegan un poco tarde. Si eso te confunde, apágalo y oye solo la música.</li>
    <li>Si te oyes doble, tu micrófono ya te deja oírte por su cuenta: apaga este.</li></ul>
    <h3>Para que salga bien</h3><ul class="cb-lista">
    <li>Usa audífonos y no dejes la radio sonando cerca: se oiría doble.</li>
    <li>Los oyentes te escuchan entre 20 segundos y un minuto después. Es normal: para guiarte al hablar usa <b>Oírme en mis audífonos</b>, que va al momento.</li>
    <li>En el teléfono, conéctalo a la corriente y al wifi.</li>
    <li>Si se va el internet, la cabina vuelve a entrar sola y mientras tanto suena la programación.</li></ul>`],
  clave: ['Poner tu clave de locutor', `<p>Para salir al aire hay una cuenta aparte, la de <b>locutor</b>. Se pone una vez, en el panel de la radio:</p><ol class="cb-lista">
    <li>Abre <a href="/station/1/streamers" target="_blank" rel="noopener">Cuentas de streamer/DJ</a> (pide entrar al panel) y en tu cuenta toca <b>Editar</b>.</li>
    <li>En <b>Nombre de usuario del streamer</b> pon uno corto, por ejemplo <b>luis</b>, distinto al del panel.</li>
    <li>En <b>Nombre para mostrar del streamer</b> pon el que verán los oyentes.</li>
    <li>En <b>Contraseña del streamer</b> escribe una nueva y toca <b>Guardar cambios</b>.</li></ol><p>Después vuelve aquí y escríbela. No hace falta reiniciar nada.</p>`],
  programas: ['Con otro programa', `<p>Con BUTT, Mixxx u otra aplicación, usa estos datos:</p><dl class="cb-dl">
    <dt>Tipo</dt><dd>Icecast 2</dd><dt>Servidor</dt><dd>${CFG.officialHost}</dd><dt>Puerto</dt><dd>${CFG.djPort}</dd><dt>Montaje</dt><dd>/</dd><dt>Usuario y clave</dt><dd>Los de locutor</dd><dt>Formato</dt><dd>MP3 · 128 kbps</dd></dl>`]
});

export function montarCabina({ CFG, letras, donde, limpiarTitulo, movil, radio }) {
  const viejo = document.getElementById('webdj-original'); if (viejo) viejo.hidden = true;
  const pie = document.getElementById('footer'); if (pie) pie.hidden = true;
  const caja = document.createElement('div'); caja.innerHTML = PLANTILLA(letras, CFG).trim();
  donde.insertAdjacentElement('afterbegin', caja.firstChild);
  const cb = document.getElementById('cb'), $ = (id) => document.getElementById('cb-' + id);

  /* ---------------- lo que se recuerda en este equipo (nunca la clave) ---------------- */
  let O = { usuario: '', microfono: '', modo: 'voz', kbps: 128, vol: 100, copia: true, titulo: '', habla: '', recientes: [] };
  try { O = Object.assign(O, JSON.parse(localStorage.getItem('af:cabina') || '{}')); } catch (e) {}
  // Hasta la v22 se recordaba cualquier micrófono, aunque fuera mudo (y se subía el volumen buscando sonido).
  if ('mic' in O) { if (movil) O.microfono = O.mic; else if (O.mic && O.vol > 130) O.vol = 100; delete O.mic; }
  const foto = () => { const f = {}; Object.keys(O).forEach((k) => { f[k] = JSON.stringify(O[k]); }); return f; }, leido = (t) => { try { return JSON.parse(t || '{}') || {}; } catch (e) { return {}; } };
  let guardado = foto();
  /** La Cabina puede estar abierta dos veces (su aplicación y una pestaña de antes): cada ventana escribe solo lo que cambió en ella. */
  function recordar() {
    let de = {}; try { de = leido(localStorage.getItem('af:cabina')); } catch (e) {} const ya = foto();
    Object.keys(ya).forEach((k) => { if (ya[k] !== guardado[k]) de[k] = O[k]; }); guardado = ya; try { localStorage.setItem('af:cabina', JSON.stringify(de)); } catch (e) {}
  }
  // y lo que se va sumando (los programas que salieron, los nombres usados, por dónde iba oyendo) se pone al día en las dos
  window.addEventListener('storage', (e) => { if (e.key !== 'af:cabina') return; const de = leido(e.newValue); ['emisiones', 'recientes', 'oidos', 'armados'].forEach((k) => { if (k in de && JSON.stringify(O[k]) === guardado[k]) { O[k] = de[k]; guardado[k] = JSON.stringify(de[k]); } }); });

  let fase = 'lista';                 // lista · conectando · aire · volviendo · graba (graba sin salir al aire: grabadora.js)
  let cedida = false;                 // él no está y la radio sigue con su programación (ausencia.js)
  // «mudo»: la voz no va a los oyentes; todo lo demás sigue. «callado»: lo cerró él mismo antes de salir, así que entra
  // con el micrófono cerrado. «alFin»: se abre solo cuando acabe la canción.
  let callado = false, alFin = false, abreEn = 0, avisadoEn = 0, tics = null, oido = null;
  // Su música de entrada, mientras no se abra el micrófono; y lo que se hace cuando acabe la de despedida.
  let entrando = null, despide = null, acabando = false;
  let fuera = null;                   // mientras no está en la página: qué siguió y qué se cortó
  let mudo = false, desde = 0, intento = 0, cortadoEn = 0, reintentoT = 0, maximo = 0, confirmada = false, sinVer = 0, dudosa = false;
  let con = null, cred = null, claveBien = false, np = null, candado = null, resumenCopia = null;

  /* ======================================================================
     EL SONIDO: micrófono + música → mezcla → límite para que no sature → emisora
     ====================================================================== */
  let piezas = null, hablanEllos = false, nivelVoz = -99, dicho = '';   // lo que usan los invitados (juntos.js)
  let ctx = null, maestro, bus, intimo, directo, limite, salida, ganMic, grave, pareja, entraVoz, llave, anMic, anSal, anFuego;
  /** Las tabletas y el «sitio para computadora» del teléfono se presentan como computadoras, pero cierran el micrófono igual que un teléfono. */
  const deMano = movil || MANZANA || (/^Linux (arm|aarch)/i.test(navigator.platform) && !/CrOS/.test(navigator.userAgent));
  let flujo = null, nodoMic = null, abriendo = null, pidiendo = 0, perdidoEn = 0, oida = false;   // «abriendo»: la promesa de la apertura en curso
  // v23 · Un micrófono de verdad siempre trae algo de ruido; el de un programa sin usar (Iriun…) da cero absoluto.
  // Solo se recuerda el que ya dio sonido, y si el abierto da cero se busca solo otro que sí.
  let anCrudo, mic = O.microfono || '', abiertoEn = 0, conSenal = 0, buscando = false, insiste = false, aviso = '', avisoHasta = 0; const sinSonido = new Set();
  const muestras = new Float32Array(1024);

  /* El iPhone para todo el sonido de la página en cuanto se pasa a otra aplicación, aunque el micrófono siga abierto, salvo que la
     página diga para qué lo usa. Con «play-and-record» la transmisión sigue, voz incluida; con música sola basta «playback», también
     fuera del aire, y si no suena nada se deja como estaba. (Solo Safari tiene esto; los demás navegadores no hacen nada aquí.) */
  function sesion() { const s = navigator.audioSession; if (!s) return; const t = flujo || pidiendo ? 'play-and-record' : fase !== 'lista' || oir.activo() || !!deAqui() ? 'playback' : 'auto'; if (s.type !== t) try { s.type = t; } catch (e) {} }

  function motor() {
    sesion(); if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const G = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
      const limitador = () => { const l = ctx.createDynamicsCompressor(); l.threshold.value = -3; l.knee.value = 0; l.ratio.value = 20; l.attack.value = 0.002; l.release.value = 0.2; return l; };
      maestro = G(1); bus = G(1); intimo = G(0); limite = limitador();   // «bus»: lo tuyo y las voces de los invitados. «intimo»: tu voz, solo para ellos
      salida = ctx.createMediaStreamDestination(); try { salida.channelCount = 2; } catch (e) {}
      maestro.connect(bus); bus.connect(limite); limite.connect(salida);
      ganMic = G(O.vol / 100); llave = G(1);
      grave = ctx.createBiquadFilter(); grave.type = 'highpass'; grave.frequency.value = 80;
      pareja = ctx.createDynamicsCompressor();   // voz pareja: sube lo bajito, sujeta los gritos
      pareja.threshold.value = -26; pareja.knee.value = 14; pareja.ratio.value = 3; pareja.attack.value = 0.005; pareja.release.value = 0.25;
      anMic = ctx.createAnalyser(); anMic.fftSize = 1024;
      anFuego = ctx.createAnalyser(); anFuego.fftSize = 256; anFuego.smoothingTimeConstant = 0.72;
      ganMic.connect(anMic); ganMic.connect(anFuego);
      // La voz con su efecto se reparte en dos: por la llave (el botón de silenciar) va a los oyentes, y sin pasar por ella, a los audífonos.
      const ef = efectos.conectar({ ctx, G, maestro }); entraVoz = ef.entra; ef.sale.connect(llave); llave.connect(maestro);
      const casa = oido = audifonos.conectar({ ctx, voz: ef.oreja, G, limitador }); ef.oreja.connect(intimo);   // lo que se oye en este equipo
      directo = G(1); directo.connect(casa); ef.sonidos.connect(directo);   // su música y sus sonidos, al momento: se callan mientras oye cómo sale por la radio
      const musica = G(1); musica.connect(directo); piezas = { ctx, bus, casa, maestro, intimo, musica, G, limitador }; ausencia.preparar();
      cadena();
      anSal = ctx.createAnalyser(); anSal.fftSize = 512; limite.connect(anSal);   // lo que de verdad sale
      mesa.conectar({ ctx, maestro, casa: musica, G });
      // Un silencio de fondo: la emisora siempre recibe algo, aunque el micrófono esté apagado.
      const nada = ctx.createConstantSource(); nada.offset.value = 0; nada.connect(maestro); nada.start(); setTimeout(efectos.son.preparar, movil ? 600 : 1500);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    return ctx;
  }
  function cadena() {
    if (!ctx) return;
    try { ganMic.disconnect(grave); } catch (e) {} try { ganMic.disconnect(entraVoz); } catch (e) {}
    grave.disconnect(); pareja.disconnect();
    if (O.modo === 'mesa') ganMic.connect(entraVoz);
    else { ganMic.connect(grave); grave.connect(pareja); pareja.connect(entraVoz); }
  }
  /** Oyéndose en los audífonos no hace falta. Con un invitado sonando por la bocina, sí, aunque esté en «Culto o música»: si no, se oiría repetido. */
  const quitaEco = () => (O.modo !== 'mesa' || invitados.dentro().length > 0) && !audifonos.sinEco();
  const suave = (g, v, t = 0.02) => { if (ctx) g.gain.setTargetAtTime(v, ctx.currentTime, t); };

  /** Si ya se está abriendo, quien lo pida espera el mismo: así tocar dos veces no da un «no abre» que no es verdad. */
  function abrirMic(sinDecir) { if (abriendo) return abriendo; let listo; const va = abriendo = new Promise((ok) => { listo = ok; }); abrirlo(sinDecir, va).then(listo, () => listo(false)); return va; }
  async function abrirlo(sinDecir, va) {
    const ya = () => { if (abriendo === va) abriendo = null; };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { decir('Este navegador no deja usar el micrófono. Abre esta página en Chrome o en Safari.', 'mal'); ya(); return false; }
    pidiendo++; sesion(); motor(); pintar();
    // El navegador puede estar preguntando, o esperar a que esta ventana quede delante: que se sepa.
    if (!buscando && !sinDecir) decir('Abriendo el micrófono… Si el navegador te pregunta, toca «Permitir».', 'ojo');
    const tarda = setTimeout(() => { ya(); pintar(); decir('El navegador no abre el micrófono. Mira si arriba te pide permiso; si no, ciérralo del todo, vuelve a abrirlo y entra otra vez.', 'mal'); }, 9000);
    const voz = O.modo !== 'mesa';
    // «all»: que no entre por el micrófono nada de lo que suena en la computadora, aunque sea de otro programa. Donde no existe, vale como «sí».
    const pide = { echoCancellation: quitaEco() && (movil || 'all'), noiseSuppression: voz, autoGainControl: voz, channelCount: { ideal: voz ? 1 : 2 } };
    const pedir = async () => { try { return await navigator.mediaDevices.getUserMedia({ audio: pide }); } catch (e) { if (pide.echoCancellation !== 'all' || /NotAllowed|Security|NotFound|Overconstrained/.test(e.name)) throw e; pide.echoCancellation = true; return navigator.mediaDevices.getUserMedia({ audio: pide }); } };
    await leerAparatos(); let uso = cualUso(); if (uso) pide.deviceId = { exact: uso.id }; else if (mic) pide.deviceId = { exact: mic };
    try {
      let f;
      try { f = await pedir(); }
      catch (e) { if (!pide.deviceId || !/NotFound|Overconstrained/.test(e.name)) throw e; mic = ''; delete pide.deviceId; f = await pedir(); }
      if (!movil && !pide.deviceId) {   // la primera vez los nombres solo se saben después de permitir: si entregó otro, se cambia
        await leerAparatos(); uso = cualUso();
        if (uso && CLARO(f.getAudioTracks()[0].label) !== uso.n) { f.getTracks().forEach((t) => t.stop()); pide.deviceId = { exact: uso.id }; f = await pedir(); }
      }
      const era = nombreMic(); soltarMic(); flujo = f; nodoMic = ctx.createMediaStreamSource(f); nodoMic.connect(ganMic);
      anCrudo = ctx.createAnalyser(); anCrudo.fftSize = 1024; nodoMic.connect(anCrudo);   // uno nuevo cada vez: el anterior guarda restos del otro micrófono
      abiertoEn = Date.now(); conSenal = 0;
      const pista = f.getAudioTracks()[0]; if (fase === 'lista') perdido = null;
      pista.addEventListener('ended', () => { if (flujo !== f) return; perdidoEn = Date.now(); if (fase !== 'lista' && !movil && !perdido) perdido = { id: (uso && uso.id) || mic, n: nombreMic() }; soltarMic(); audifonos.cerrado(); decir('El micrófono se desconectó. Conéctalo y toca el círculo.', 'mal'); pintar(); if (fase === 'graba' && !mudo) grabadora.corte(); if (fase !== 'lista') recuperarMic(); });
      silencioDesde = Date.now(); pico = -99; if (era !== nombreMic()) oida = false;
      await listar();
      return true;
    } catch (e) {
      const n = e && e.name;
      decir(n === 'NotAllowedError' || n === 'SecurityError'
        ? (movil ? 'El micrófono está bloqueado. Toca el candado (o «aA») junto a la dirección, permite el micrófono y vuelve a intentar.' : 'El micrófono está bloqueado. Toca el ícono junto a la dirección de la página, permite el micrófono y vuelve a intentar.')
        : n === 'NotFoundError' ? 'No encuentro ningún micrófono. Conecta uno y vuelve a tocar.'
          : n === 'NotReadableError' ? 'Otro programa está usando el micrófono. Ciérralo y vuelve a tocar.'
            : 'No se pudo abrir el micrófono. Vuelve a tocar para intentar otra vez.', 'mal');
      return false;
    } finally { clearTimeout(tarda); ya(); pidiendo--; pintar(); }
  }
  function soltarMic() {
    if (nodoMic) { try { nodoMic.disconnect(); } catch (e) {} nodoMic = null; }
    if (flujo) { const f = flujo; flujo = null; f.getTracks().forEach((t) => t.stop()); }
    sesion();
  }
  /* Al aire y sin micrófono (se desconectó): vuelve el suyo en cuanto lo conecte y, mientras tanto, sirve otro de verdad. Uno de
     programa (Iriun) no: da silencio, y parecería que lo oyen. */
  let perdido = null;
  function recuperarMic() {
    setTimeout(async () => {
      if (deMano && document.hidden) return recuperarMic(); if (flujo || fase === 'lista') return;
      if (perdido) { await leerAparatos(); if (!aparatos.some((a) => esSuyo(a) || !a.raro)) { if ($('falta').hidden) contarle('Se soltó tu micrófono y nadie te oye. Conéctalo: vuelve solo.'); return recuperarMic(); } }
      if (await abrirMic()) volvioMic(); else recuperarMic();
    }, 2500);
  }
  const esSuyo = (a) => !!perdido && (a.id === perdido.id || a.n === perdido.n);
  function volvioMic() {
    if (!perdido || !flujo) return; const n = nombreMic(), graba = fase === 'graba';
    if (n === perdido.n) { perdido = null; contarle('Volvió tu micrófono.' + (graba ? ' Toca «Seguir» cuando quieras.' : mudo ? '' : ' Ya te oyen otra vez.'), true); }
    else if (!perdido.dicho) { perdido.dicho = true; contarle('Se soltó «' + perdido.n + '». Mientras vuelve, ' + (graba ? 'puedes seguir con' : 'te oyen por') + ' «' + n + '».'); }
  }
  /** Lo enchufó otra vez: se deja el que lo estaba reemplazando. */
  function vuelveMic() { if (!perdido || fase === 'lista' || abriendo) return; const a = aparatos.find(esSuyo); if (!a || (flujo && nombreMic() === a.n)) return; mic = a.id; abrirMic(true).then((ok) => { if (ok) volvioMic(); }); }

  const CLARO = (t) => t.replace(/^(predeterminado|default)\s*-\s*/i, '').replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i, '').replace(/^(?:microphone|micrófono|mic)\s*\((.+)\)$/i, '$1');
  // v25 · «El del equipo» es un apodo: el navegador guarda su propia preferencia y puede entregar otro (el Edge de Luis
  // entregaba Iriun, mudo, diciendo DGM20). En la computadora se pide siempre uno de verdad, por su id. En el teléfono, si
  // nadie eligió, decide el teléfono.
  let aparatos = [], cambioT = 0;
  async function leerAparatos() {
    let l = []; try { l = await navigator.mediaDevices.enumerateDevices(); } catch (e) {}
    audifonos.leer(l); l = l.filter((d) => d.kind === 'audioinput' && d.label);
    const base = l.find((d) => d.deviceId === 'default');
    aparatos = l.filter((d) => d.deviceId && !/^(default|communications)$/.test(d.deviceId)).map((d) => ({ id: d.deviceId, n: CLARO(d.label), raro: RAROS.test(d.label), equipo: !!base && base.label.endsWith(d.label) }));
    aparatos.sort((a, b) => a.raro - b.raro || b.equipo - a.equipo);
  }
  /** El que se va a usar: el elegido; si no, el del equipo, y los de programas al final. */
  const cualUso = () => aparatos.find((a) => a.id === mic) || (movil ? null : aparatos[0]) || null;
  async function listar() {
    await leerAparatos(); if (!aparatos.length) return;
    const s = $('cual'); s.textContent = '';
    const pon = (v, t) => { const o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); };
    if (movil) pon('', 'El de este equipo');
    aparatos.forEach((a) => pon(a.id, a.n + (a.equipo ? ' (el de este equipo)' : a.raro ? ' · programa, no micrófono' : '')));
    const abierto = flujo && !movil && aparatos.find((a) => a.n === nombreMic()); s.value = (abierto || cualUso() || { id: '' }).id;
  }
  if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) navigator.mediaDevices.addEventListener('devicechange', () => { conFonos = false; audifonos.antes(); clearTimeout(cambioT); cambioT = setTimeout(async () => { await leerAparatos(); await listar(); audifonos.cambio(); vuelveMic(); }, 250); });
  const nombreMic = () => (flujo ? CLARO(flujo.getAudioTracks()[0].label) : '');
  let avisoYa = false;   // este se lee aunque la voz esté entrando bien
  const decirAviso = (t, ya) => { aviso = t; avisoYa = !!ya; avisoHasta = Date.now() + 7000; decir(t, 'ojo'); };
  /** El micrófono abierto da cero absoluto: se prueban los demás y se queda el primero que traiga sonido. */
  async function buscarOtro() {
    if (buscando || movil || fase !== 'lista') return;
    buscando = true;
    const mudoEs = nombreMic(), empezo = mic; sinSonido.add(mudoEs); decir(`«${mudoEs}» no da sonido. Pruebo otro micrófono…`, 'ojo');
    const vistos = new Set([mudoEs]);
    for (const { id, n } of aparatos.slice()) {
      if (vistos.has(n) || !flujo || fase !== 'lista') continue; vistos.add(n);
      mic = id;
      if (!(await abrirMic())) continue;
      for (let i = 0; i < 14 && !conSenal; i++) await new Promise((r) => setTimeout(r, 100));
      if (conSenal) { buscando = false; decirAviso(`«${mudoEs}» no da sonido, así que puse «${n}». Habla para probarlo.`); audifonos.abierto(); return; }
      sinSonido.add(n);
    }
    if (flujo && fase === 'lista') { mic = empezo; await abrirMic(); }
    buscando = false; insiste = true;
  }

  /* ---------------- escuchar el nivel: lo que se dice y bajar la música ---------------- */
  let revive = 0, pico = -99, silencioDesde = 0, fuerte = 0, hablando = 0, ultimoDicho = 0, sonabaEn = 0;
  const db = () => { anMic.getFloatTimeDomainData(muestras); let s = 0, p = 0; for (const v of muestras) { s += v * v; const a = Math.abs(v); if (a > p) p = a; } if (p > 0.985) fuerte = Date.now(); return 10 * Math.log10(s / muestras.length + 1e-10); };
  /** Anota la última vez que el micrófono trajo algo: uno de verdad nunca da cero absoluto, uno cortado por el teléfono sí. */
  function mirarCrudo(ahora) {
    if (!flujo || ctx.state !== 'running') return; anCrudo.getFloatTimeDomainData(muestras);   // con el motor parado repetiría lo último que oyó
    for (const v of muestras) if (v > 1e-5 || v < -1e-5) { if (!conSenal && O.microfono !== mic) { O.microfono = mic; recordar(); } conSenal = ahora; return; }
  }
  /** En la computadora y en el iPhone (en Safari, no desde un ícono) el micrófono sigue abierto aunque esté en otra página. Android lo cierra a los segundos de salir. */
  const sigueFuera = MANZANA ? !enVentana() : !deMano;
  /** ¿Sigue ahí su voz? Callarse un rato para leer no es haber perdido el micrófono, y hay micrófonos que en silencio dan cero absoluto. */
  function hayVoz() {
    if (!flujo || mudo || ctx.state !== 'running') return false; const p = flujo.getAudioTracks()[0], nada = Date.now() - Math.max(conSenal, abiertoEn);
    return nada < (document.hidden ? 400 : 700) || (sigueFuera && !p.muted && p.readyState === 'live' && nada < (deMano ? 8000 : 20000));
  }
  let medido = 0; setInterval(escucho, 100);
  function escucho() {
    if (!ctx) return; const ahora = medido = Date.now();
    // Una llamada o un cambio de bocina pueden detener el sonido: al aire se vuelve a encender solo.
    if (fase !== 'lista' && ctx.state !== 'running' && ahora - revive > 1200) { revive = ahora; audifonos.revisar(); ctx.resume().catch(() => {}); decir('El sonido se detuvo. Lo estoy encendiendo otra vez…', 'mal'); }
    if (entrando && !entrando.solas && invitados.dentro().length) aSolas();
    const graba = fase === 'graba', parada = graba && grabadora.enPausa(), ellos = hablanEllos = invitados.medir(), priv = invitados.privado(), con = fase === 'lista' ? '' : invitados.nombres(), va = [fase, mudo, !!flujo, parada].join(); if (va !== dicho) { dicho = va; invitados.cambio(); } if (ellos && !fuera) ausencia.habla();
    if (!flujo) { nivelVoz = -99; mesa.nivelar(ellos); otra.nivelar(ellos); efectos.son.nivelar(ellos); marcos.voz(false); cb.style.setProperty('--n', 0); if (graba && !abriendo) decir(parada ? 'En pausa: no se está grabando nada.' : 'Se graba sin tu voz. Toca el círculo para abrir tu micrófono.', 'ojo'); return; }
    const n = nivelVoz = db();
    mirarCrudo(ahora);
    const cero = ahora - Math.max(conSenal, abiertoEn);
    if (graba && deMano && !mudo && !parada && !abriendo && conSenal && cero > 2000) grabadora.corte();   // una llamada le quitó el micrófono
    if (!conSenal && cero > 1500 && !insiste && !buscando && !movil && fase === 'lista') buscarOtro();
    pico = Math.max(pico - 1.1, n);
    if (n > -52) silencioDesde = ahora;
    if (n > -38) { hablando = ahora; oida = true; }
    const suVoz = !mudo && ahora - hablando < 900; if ((suVoz || otra.suena()) && !fuera) ausencia.habla(); mesa.nivelar(suVoz || ellos); otra.nivelar(suVoz || ellos); efectos.son.nivelar(suVoz || ellos); marcos.voz(!mudo && n > -38); audifonos.vigilar(ahora);
    cb.style.setProperty('--n', Math.max(0, Math.min(1, (n + 58) / 46)).toFixed(2)); const habla = String(mudo && fase !== 'lista' && ahora - hablando < 700); if (cb.dataset.habla !== habla) cb.dataset.habla = habla;
    const hueco = mudo && fase === 'aire' && sube < 0.01 && !mesa.cancion() && !mesa.separador() && !efectos.son.suenan() && !otra.suena(); if (!hueco) sonabaEn = ahora;   // cerrado y sin música: a los oyentes no les llega nada
    if (grabando || abriendo || buscando || ahora - ultimoDicho < 700) return;
    ultimoDicho = ahora;
    if (parada) decir('En pausa: no se está grabando nada.', 'ojo');
    else if (mudo) decir(ahora < avisoHasta && avisoYa ? aviso : despide ? 'Suena tu despedida. Al acabar se cierra solo. Si quieres seguir, abre tu micrófono.' : entrando && alFin && mesa.cancion() ? (priv ? 'Suena tu entrada. Mientras, hablan solo entre ustedes. Cuando acabe se abren los micrófonos.' : 'Suena tu entrada. Tu micrófono se abre solo cuando acabe.') : priv ? (graba ? 'Hablan entre ustedes: no se graba lo que dicen.' : 'Hablan entre ustedes: los oyentes no los oyen.') : con ? 'Tu micrófono está cerrado. Se oye a ' + con + (mesa.cancion() ? ' y la música.' : '.') : otra.suena() ? 'Micrófono cerrado: se oye la otra página' + (mesa.cancion() ? ' y la música.' : '.') : mesa.cancion() ? 'Micrófono cerrado: solo se oye la música.' : efectos.son.fondo() && efectos.son.suenan() ? 'Micrófono cerrado: solo se oye el fondo.' : hueco ? 'Micrófono cerrado y sin música: la radio está en silencio.' : graba ? 'Micrófono cerrado: tu voz no se graba.' : 'Micrófono cerrado: los oyentes no te escuchan.', ahora - sonabaEn > 4000 && !con && !priv ? 'mal' : 'ojo');
    else if (cero > 2500 && !(movil && conSenal)) decir(conSenal ? 'No entra nada por el micrófono. Si no estás en silencio, mira si tocaste su botón de apagar.' : 'No entra ningún sonido. Mira si el micrófono tiene un botón de silencio o elige otro abajo. Si sigue igual, cierra el navegador del todo y vuelve a abrirlo.', 'mal');
    else if (ahora < avisoHasta && (avisoYa || !oida)) decir(aviso, 'ojo');
    else if (ahora - silencioDesde > 3500) decir(fase === 'lista' ? 'Habla para probarlo: todavía no te oigo. Si ya estás hablando, acércate o elige otro abajo.' : 'No se oye tu voz. Si estás en silencio, todo va bien.', 'ojo');
    else if (ahora - fuerte < 1800) decir('Muy fuerte: aléjate un poco o baja el volumen del micrófono.', 'ojo');
    else if (pico < -34) decir('Se oye bajito. Acércate o sube el volumen del micrófono.', 'ojo');
    else if (fase === 'volviendo') decir('Tu micrófono está listo: en cuanto vuelva la conexión te oyen.', 'ojo');
    else decir(fase === 'aire' ? 'Te están oyendo bien.' : graba ? 'Se está grabando bien.' : grabadora.para() === 'grabar' ? 'Se oye bien. Cuando quieras, empieza a grabar.' : 'Se oye bien. Cuando quieras, sal al aire.', 'bien');
  }

  /* ---------------- el fuego alrededor del micrófono ---------------- */
  const lienzo = $('fuego'), pl = lienzo.getContext('2d'), espectro = new Uint8Array(128), quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lado = 0, previo = 0, sube = 0; const barra = $('nivel'), alturas = new Float32Array(72);
  function medir() { const r = lienzo.clientWidth || 260, d = Math.min(window.devicePixelRatio || 1, 2); lado = r; lienzo.width = lienzo.height = Math.round(r * d); pl.setTransform(d, 0, 0, d, 0, 0); }
  function dibujar(t) {
    requestAnimationFrame(dibujar);
    if (document.hidden || t - previo < 32) return; previo = t;
    if (!lado || lienzo.clientWidth !== lado) medir();
    const c = lado / 2, r = lado * 0.315, vivo = !!(ctx && flujo), aire = fase === 'aire';
    if (vivo) anFuego.getByteFrequencyData(espectro);
    pl.clearRect(0, 0, lado, lado); pl.lineCap = 'round';
    for (let i = 0; i < 72; i++) {
      const k = Math.abs(((i + 36) % 72) - 36) / 36;                        // simétrico: los graves abajo
      const v = vivo ? Math.pow(espectro[2 + Math.floor(k * 58)] / 255, 1.5) : 0;
      const base = quieto ? 0.05 : 0.05 + 0.035 * Math.sin(t / 700 + i * 0.7);
      alturas[i] += (Math.max(v, base) - alturas[i]) * 0.38;
      const a = i / 72 * Math.PI * 2 + Math.PI / 2, h = 3 + alturas[i] * lado * 0.15;
      const x = Math.cos(a), y = Math.sin(a);
      pl.strokeStyle = mudo ? 'rgba(180,160,200,.35)' : `hsla(${8 + alturas[i] * 42},100%,${46 + alturas[i] * 24}%,${vivo ? 0.95 : 0.4})`;
      pl.lineWidth = lado * 0.0135; pl.beginPath(); pl.moveTo(c + x * r, c + y * r); pl.lineTo(c + x * (r + h), c + y * (r + h)); pl.stroke();
    }
    if (ctx) { anSal.getFloatTimeDomainData(muestras); let p = 0; for (let k = 0; k < 512; k++) { const a = Math.abs(muestras[k]); if (a > p) p = a; } sube = Math.max(p, sube * 0.9); barra.style.transform = `scaleX(${Math.min(1, Math.pow(sube, 0.6)).toFixed(3)})`; }
    if (aire || (fase === 'graba' && !grabadora.enPausa())) { const p = 0.5 + 0.5 * Math.sin(t / 420); pl.strokeStyle = `rgba(${aire ? '255,70,20' : '251,238,214'},${0.25 + p * 0.35})`; pl.lineWidth = 2; pl.beginPath(); pl.arc(c, c, r - 5, 0, 7); pl.stroke(); }
  }
  requestAnimationFrame(dibujar);

  /* ---------------- oírse antes de salir ---------------- */
  let grabando = null, repaso = null;
  const rotulo = (t) => cb.querySelectorAll('[data-grabarme]').forEach((b) => poner(b, t));
  function grabarme() {
    if (grabando || fase !== 'lista') return;
    if (repaso) { repaso.pause(); repaso = null; pintar(); return; }
    if (!flujo || !window.MediaRecorder) return;
    const tipo = MediaRecorder.isTypeSupported(MIME) ? MIME : '', r = new MediaRecorder(salida.stream, tipo ? { mimeType: tipo } : {}), partes = [];
    grabando = r; let q = 6;
    const cuenta = () => { if (grabando !== r || r.state === 'inactive') return; rotulo(q ? 'Habla ahora… ' + q : 'Un momento…'); decir('Grabando tu prueba. Solo la oyes tú.', 'bien'); if (q-- > 0) setTimeout(cuenta, 1000); else r.stop(); };
    r.ondataavailable = (e) => { if (e.data.size) partes.push(e.data); };
    r.onstop = () => {
      grabando = null; if (r.callada || fase !== 'lista') { pintar(); return; }   // salió al aire sin esperarla: por los parlantes se metería en el programa
      const u = URL.createObjectURL(new Blob(partes, { type: r.mimeType })), a = new Audio(u); repaso = a; audifonos.por(a);
      a.onended = a.onpause = () => { URL.revokeObjectURL(u); if (repaso === a) repaso = null; pintar(); };
      a.play().catch(() => { repaso = null; pintar(); }); pintar();
    };
    r.start(); cuenta();
  }
  const dejarPrueba = () => { if (grabando) { grabando.callada = true; try { grabando.stop(); } catch (e) {} } if (repaso) repaso.pause(); };

  /* ======================================================================
     LA EMISORA: entrar, seguir, volver sola y salir
     ====================================================================== */
  const direccion = () => (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/webdj/' + CFG.shortcode + '/';
  const saludo = (c, kb) => JSON.stringify({ type: 'hello', data: { mime: MIME, user: c.u, password: c.p, audio: { channels: 2, bitrate: kb } } });

  /** Por qué cerró la emisora, en palabras. */
  function motivo(e, abierto) {
    const r = String((e && e.reason) || '');
    if (/auth/i.test(r)) return { clave: true, t: 'La emisora no aceptó esa clave. Recuerda: la de locutor no es la del panel.' };
    if (/hello/i.test(r)) return { clave: true, t: 'Falta el usuario o la clave de locutor.' };
    if (/mount|taken|already|busy|connected/i.test(r)) return { t: 'Ya hay alguien al aire. Espera a que termine y vuelve a intentar.' };
    if (navigator.onLine === false) return { t: 'Este equipo está sin internet.' };
    return { t: abierto ? 'La emisora cortó la conexión' + (r ? ' («' + r + '»)' : '') + '. Vuelve a intentar.' : 'No se pudo llegar a la emisora. Revisa el internet y vuelve a intentar.' };
  }

  const leerClave = () => { const u = $('usuario').value.trim(), p = $('clave').value; return u && p ? { u, p } : null; };

  /** Entra y sale en un momento, sin mandar sonido: dice si la clave vale y no se oye nada. */
  function comprobar() {
    const c = leerClave(); if (!c) { avisoClave('Escribe tu usuario y tu clave de locutor.', 'mal'); return Promise.resolve(false); }
    const b = $('comprobar'); b.disabled = true; b.textContent = 'Comprobando…'; avisoClave('');
    return new Promise((ok) => {
      let abierto = false, listo = false, t = 0;
      const fin = (bien, texto, tono) => { if (listo) return; listo = true; clearTimeout(t); b.disabled = false; b.textContent = 'Comprobar la clave'; claveBien = bien; avisoClave(texto, tono); if (bien) claveBuena(c); pintar(); ok(bien); };
      let s; try { s = new WebSocket(direccion(), 'webcast'); } catch (e) { fin(false, 'No se pudo llegar a la emisora.', 'mal'); return; }
      t = setTimeout(() => { try { s.close(); } catch (e) {} fin(false, 'La emisora no contesta. Vuelve a intentar.', 'mal'); }, 9000);
      s.onopen = () => { abierto = true; s.send(saludo(c, 128)); setTimeout(() => { if (s.readyState === 1) { fin(true, 'Clave correcta. No salió nada al aire.', 'bien'); s.close(1000); } }, AFIANZAR); };
      s.onclose = (e) => { const m = motivo(e, abierto); fin(false, m.t, 'mal'); };
    });
  }
  /** La clave sirvió: se recuerda el usuario y el navegador ofrece guardar la clave (él, no la página). */
  function claveBuena(c) {
    O.usuario = c.u; recordar(); claveBien = true;
    if (window.PasswordCredential && navigator.credentials) { try { navigator.credentials.store(new window.PasswordCredential({ id: c.u, password: c.p, name: 'Locutor · Avivando el Fuego' })).catch(() => {}); } catch (e) {} }
  }

  let saliendo = false, tocoSalir = 0;
  async function salir() {
    const antes = tocoSalir; tocoSalir = Date.now(); if (tocoSalir - antes < 600 || acabando) return;   // dos toques seguidos son uno: el segundo cancelaría lo que pidió el primero
    if (fase === 'graba') return grabadora.terminar(); if (fase === 'lista' && grabadora.para() === 'grabar') { dejarPrueba(); return grabadora.empezar(); }
    if (fase !== 'lista') return pedirTerminar(); if (saliendo) return;
    saliendo = true; try { await alistarse(); } finally { saliendo = false; }
  }
  async function alistarse() {
    faltar(''); if (aplicacion.enOtra()) return aplicacion.avisarOtra();
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported(MIME)) return faltar(/iPhone|iPad/.test(navigator.userAgent) ? 'Este iPhone necesita iOS 18.4 o más nuevo para transmitir. Actualízalo o usa otro equipo.' : 'Este navegador no puede transmitir. Abre la cabina en Chrome.');
    motor();
    if (!$('titulo').value.trim()) return faltar('Ponle nombre a tu programa.', 'titulo');
    if (!leerClave()) return faltar('Falta tu clave de locutor.', $('usuario').value.trim() ? 'clave' : 'usuario');
    oir.parar(); ausencia.sostener(); const no = (q) => { ausencia.soltar(); return faltar(q); };
    if (!flujo) { if (!(await abrirMic())) return no('Primero hay que abrir el micrófono.'); audifonos.abierto(); }
    dejarPrueba();
    if (np && np.live && np.live.is_live) {              // puede ser un dato viejo: se vuelve a preguntar
      await mirarEmisora();
      if (np && np.live && np.live.is_live) return no('Ahora mismo hay alguien al aire. Si eras tú, espera medio minuto y vuelve a tocar.');
    }
    cerrarVoz(callado);
    if (oida || mudo) contar(); else esperarVoz();
  }
  /** No llegó a salir (lo canceló, o falló la clave): el micrófono queda como él lo tenía. */
  function comoEstaba() { cerrarVoz(false); if (callado && flujo) { soltarMic(); audifonos.cerrado(); } }
  /** Nadie sale al aire con el micrófono mudo sin saberlo: se espera a oír la voz y entonces sigue sola. */
  function esperarVoz(sigue = contar, asi = 'Salir así') {
    let t = 0; const parar = (fn) => () => { clearInterval(t); cerrarHoja(); fn(); }, no = () => { if (sigue === contar) ausencia.soltar(); };   // no salió: que el equipo no siga diciendo «Estás al aire»
    hoja('Di unas palabras', '<p>Todavía no entra tu voz por el micrófono. En cuanto te oiga, sigo sola.</p><p>¿Ya hablaste y no pasa nada? Elige otro micrófono.</p>',
      [['Elegir otro', parar(() => { no(); faltar('Elige otro micrófono y habla para probarlo.', 'cual'); }), '', true], [asi, parar(sigue)]]);
    t = setInterval(() => { if ($('hoja').hidden) { clearInterval(t); no(); } else if (oida) parar(sigue)(); }, 150);
  }
  let cuentaT = 0;
  function contar() {
    const entra = programa.entrada(); mesa.traer([entra, programa.despedida()]); let q = mudo ? 5 : 3; fase = 'conectando'; mesa.cerrar(); ver('mic'); pintar(); window.scrollTo(0, 0);
    const aviso = () => hoja('Sales al aire en', `<p class="cb-cuenta" id="cb-cuenta">${q + 1}</p><p>${entra ? '<b>Primero suena tu entrada.</b> ' + (mudo ? 'Tu micrófono está cerrado: lo abres cuando quieras hablar.' : invitados.dentro().length ? 'Cuando acabe se abren solos tu micrófono y el de quien te acompaña.' : 'Tu micrófono se abre solo cuando acabe.') : mudo ? '<b>Entras con el micrófono cerrado</b>, para empezar con música. Lo abres cuando quieras hablar.' : 'Respira. En cuanto llegue a cero te escuchan.'}</p>`,
      (mudo ? [['Abrir mi micrófono', () => { callado = false; cerrarVoz(false); aviso(); }]] : []).concat([['Todavía no', () => { if (Date.now() - tocoSalir < 600) return; clearTimeout(cuentaT); ausencia.soltar(); fase = 'lista'; comoEstaba(); cerrarHoja(); pintar(); }]])); aviso();
    const paso = () => { const n = $('cuenta'); if (n) n.textContent = q; if (q-- > 0) { cuentaT = setTimeout(paso, 1000); return; } focoAntes = $('mic'); cerrarHoja(); cred = leerClave(); desde = 0; intento = 0; cortadoEn = 0; maximo = 0; confirmada = false; sinConfirmar(); alistarEntrada(entra); entrar(); };
    paso();
  }
  /** Su música de entrada: el micrófono espera cerrado y se abre solo cuando acaba, salvo que él lo hubiera cerrado a propósito. */
  function alistarEntrada(m) { if (!m) return; const abre = !mudo; if (abre) cerrarVoz(true); entrando = { m, abre, ya: false, solas: false }; if (invitados.dentro().length) aSolas(); }
  /** Con invitados, mientras suena la entrada hablan solo entre ellos: la voz de nadie sale encima, y al acabar salen todos juntos. */
  function aSolas() { entrando.solas = true; if (!invitados.privado()) invitados.secreto(true); }
  /** La entrada acabó sin abrir su micrófono, porque él lo tenía cerrado: los invitados vuelven al programa. */
  function finEntrada() { const e = entrando; entrando = null; if (e && e.solas && !e.abre && invitados.privado()) invitados.secreto(false); }
  function ponerEntrada() { if (!entrando || entrando.ya) return; entrando.ya = true; mesa.cortina(entrando.m, 1); alFin = entrando.abre; mesa.alDia(); pintar(); }
  function entrar() {
    clearTimeout(reintentoT); reintentoT = 0;
    const kb = Number(O.kbps) || 128, yo = { ws: null, rec: null, abierto: false, seguro: false, fin: false, dado: 0, ido: 0, idoEn: 0 };
    con = yo; pintar();
    try { yo.ws = new WebSocket(direccion(), 'webcast'); } catch (e) { return cerrado(yo, null); }
    const plazo = setTimeout(() => { if (!yo.abierto) { try { yo.ws.close(); } catch (e) {} cerrado(yo, null); } }, 12000);
    yo.ws.onopen = () => {
      clearTimeout(plazo); yo.abierto = true;
      if (con !== yo) { yo.ws.close(1000); return; }
      yo.ws.send(saludo(cred, kb));
      yo.rec = new MediaRecorder(salida.stream, { mimeType: MIME, audioBitsPerSecond: kb * 1000 });
      yo.rec.ondataavailable = (e) => { if (e.data.size && yo.ws.readyState === 1) { yo.dado += e.data.size; yo.ws.send(e.data); } };
      yo.rec.start(1000); ponerEntrada();
      setTimeout(() => { if (con === yo && yo.ws.readyState === 1) alAire(yo); }, AFIANZAR);
    };
    yo.ws.onclose = (e) => { clearTimeout(plazo); cerrado(yo, e); };
  }
  function alAire(yo) {
    yo.seguro = true; const volvio = fase === 'volviendo';
    fase = 'aire'; cortadoEn = 0; sinConfirmar(); if (!desde) desde = Date.now(); if (!ausencia.sosteniendo()) ausencia.sostener();
    claveBuena(cred); avisoClave('');
    mandarDatos();
    if (!volvio) { programa.empezo(); empezarCopia(); recordarPrograma(); O.emisiones = [{ en: Date.now(), t: O.titulo, h: O.habla }].concat(O.emisiones || []).slice(0, 80); recordar(); try { history.pushState({ afCabina: 1 }, ''); } catch (e) {} }
    despierta(); mesa.alDia(); pintar(); setTimeout(mirarEmisora, 4000); efectos.son.alistarFondo();
    if (document.hidden && !fuera) { fuera = { en: Date.now(), reloj: ctx.currentTime, cayo: false }; ausencia.sale(); }   // se fue durante la cuenta atrás: también hay que acompañarla
  }
  function cerrado(yo, e) {
    if (yo.fin) return; yo.fin = true;
    if (yo.rec && yo.rec.state !== 'inactive') { try { yo.rec.stop(); } catch (x) {} }
    if (con !== yo) return;
    con = null; if (cedida) return;
    const m = motivo(e, yo.abierto);
    if (!desde || m.clave) {                             // no llegó a salir, o la clave dejó de valer
      const estaba = !!desde; terminada(estaba ? m.t : '');
      if (m.clave) { claveBien = false; avisoClave(m.t, 'mal'); }
      faltar(m.t, m.clave ? 'clave' : ''); return;
    }
    // Estaba al aire: vuelve sola. Mientras tanto la emisora pone su programación.
    if (fuera) fuera.cayo = true;
    fase = 'volviendo'; confirmada = false; sinConfirmar(); if (!cortadoEn) { cortadoEn = Date.now(); intento = 0; }
    if (Date.now() - cortadoEn > RENDIRSE && !fuera) { terminada('Se perdió la conexión y no se pudo volver.'); return; }
    reintentoT = setTimeout(entrar, ESPERAS[Math.min(intento++, ESPERAS.length - 1)]);
    pintar();
  }
  window.addEventListener('online', () => { if (fase === 'volviendo' && !con && !cedida) { clearTimeout(reintentoT); entrar(); } invitados.mira(); });
  /** El módem puede quedarse sin internet con el wifi puesto: nada se cierra y lo que se manda no sale. A los veinte segundos sin que salga nada, se entra de nuevo. */
  let ticEn = 0;
  function mirarSalida() {
    const ahora = Date.now(), salto = ahora - ticEn > 3000, yo = con; ticEn = ahora; if (fase !== 'aire' || !yo || !yo.ws) return; const queda = yo.ws.bufferedAmount, ido = yo.dado - queda;
    if (salto || !yo.idoEn || ido > yo.ido || !queda) { yo.ido = ido; yo.idoEn = ahora; } else if (ahora - yo.idoEn > (window.AF_ATASCO || 20000)) { try { yo.ws.close(); } catch (e) {} cerrado(yo, null); }
  }

  /** Lleva un buen rato fuera y ya no queda música: se suelta la emisora, que sigue con su programación, sin dar por terminado el programa. */
  function ceder() {
    clearTimeout(reintentoT); reintentoT = 0; const yo = con; con = null; cedida = true; cortadoEn = 0; fase = 'volviendo'; confirmada = false; sinConfirmar();
    if (yo) { yo.fin = true; if (yo.rec && yo.rec.state !== 'inactive') { try { yo.rec.stop(); } catch (e) {} } try { yo.ws.close(1000); } catch (e) {} } pintar();
  }
  /** Regresó: vuelve al aire solo, con el micrófono cerrado. */
  function retomar() { cedida = false; intento = 0; cerrarVoz(true); entrar(); }

  function pedirTerminar() {
    if (fase === 'conectando') { if (!$('hoja').hidden) cerrarHoja(); terminada(''); return; } if (despide) { despideYa(); return; }
    const d = programa.despedida(), ya = () => { cerrarHoja(); terminarYa(900); };
    hoja('¿Terminar la transmisión?', d ? '<p>Con <b>Despedirme</b> se cierra tu micrófono, suena tu música de despedida y el programa termina solo.</p>' : '<p>La radio sigue sola con su programación.</p>', [['Seguir al aire', cerrarHoja, '', true]].concat(d ? [['Terminar ya', ya], ['Despedirme', () => { cerrarHoja(); despedirse(() => terminarYa(1300)); }, 'fuerte']] : [['Sí, terminar', ya, 'fuerte']]));
  }
  /** Se baja todo y, cuando ya se mandó lo último, se suelta la emisora. */
  function terminarYa(ms) { if (acabando) return; acabando = true; suave(bus, 0, 0.25); setTimeout(() => { acabando = false; terminada('fin'); suave(bus, 1); }, ms); }
  /** Cierra las voces y pone su música de despedida; cuando acaba, «fin». Si abre el micrófono o pone otra cosa, es que sigue. */
  function despedirse(fin) {
    const m = programa.despedida(); if (!m) { fin(); return; } tocoSalir = Date.now();
    if (invitados.dentro().length && !invitados.privado()) invitados.secreto(true); cerrarVoz(true); mesa.cortina(m, 2); despide = fin; mesa.alDia(); pintar();
  }
  const despideYa = () => { const fin = despide; despide = null; fin(); };
  function terminada(porque) {
    bitacora.porque(porque === 'fin' ? '' : porque); despide = entrando = null; if (invitados.privado()) invitados.secreto(false);
    clearTimeout(reintentoT); clearTimeout(cuentaT); reintentoT = 0;
    const duro = desde ? (Date.now() - desde) / 1000 : 0, yo = con; con = null; cred = null; if (duro && O.emisiones && O.emisiones[0]) { O.emisiones[0].fin = Date.now(); recordar(); }
    if (yo) { yo.fin = true; if (yo.rec && yo.rec.state !== 'inactive') { try { yo.rec.stop(); } catch (e) {} } try { yo.ws.close(1000); } catch (e) {} }
    cedida = false; ausencia.soltar(); fase = 'lista'; desde = 0; if (duro) callado = false; comoEstaba(); if (duro) { mesa.callar(); efectos.acabo(); otra.quitar(); } else mesa.sinCortinas(); programa.acabo();
    if (candado) { candado.release().catch(() => {}); candado = null; }
    const copia = cerrarCopia();
    try { if (history.state && history.state.afCabina) history.back(); } catch (e) {}
    pintar(); mirarEmisora();
    if (!duro) return;
    copia.then((c) => {
      resumenCopia = c;
      hoja(porque === 'fin' ? 'Programa terminado' : 'Se cortó el programa',
        `<p>${porque === 'fin' ? 'Gracias por servir. La radio ya sigue con su programación.' : porque}${duro > 15 ? ' Lo que salió al aire queda guardado en «Mis programas».' : ''}</p><dl class="cb-dl"><dt>Al aire</dt><dd>${reloj(duro)}</dd>${maximo ? `<dt>Máximo de oyentes</dt><dd>${maximo}</dd>` : ''}${c ? `<dt>Tu copia</dt><dd>${megas(c.peso)}</dd>` : ''}</dl>`,
        (c ? [['Descargar la copia', () => { const a = document.createElement('a'); a.href = c.url; a.download = c.nombre; document.body.appendChild(a); a.click(); a.remove(); }, 'queda']] : []).concat([['Ver mis programas', () => { cerrarHoja(); programas.abrir(); }]], duro > 15 ? [['Ver el reporte', verReporte]] : [], [['Listo', cerrarHoja, 'fuerte']]));
    });
  }

  /** El reporte del programa que acaba de terminar. Si todavía no llegó a la web, se ve la lista. */
  function verReporte() { cerrarHoja(); const ida = bitacora.reporte(); ver('reportes'); ida.then((k) => { if (k && cb.dataset.vista === 'reportes') marcos.irA('reportes', '/' + k); }); }

  /* ---------------- lo que ven los oyentes ---------------- */
  let anunciado = null, visto = '', vistoT = 0;
  const mandar = (d) => { visto = d.title + '|' + d.artist; vistoT = 0; if (con && con.ws && con.ws.readyState === 1) con.ws.send(JSON.stringify({ type: 'metadata', data: d })); };
  function mandarDatos() {
    const t = $('titulo').value.trim(), h = $('habla').value.trim();
    O.titulo = t; O.habla = h; recordar(); anunciado = { title: t || 'En vivo', artist: h || CFG.station }; mandar(anunciado);
  }
  /** Con el micrófono apagado y una canción sonando, los oyentes ven la canción; al volver a hablar, el programa. */
  function revisarDatos() {
    if (fase !== 'aire' || !anunciado) return; const m = O.anuncia !== false && mudo && mesa.cancion(), d = m && !m.e ? { title: m.t, artist: m.f ? CFG.station : m.a || CFG.station } : anunciado;
    if (d.title + '|' + d.artist === visto) vistoT = 0; else if (!vistoT) vistoT = Date.now(); else if (Date.now() - vistoT > 1400) mandar(d);
  }
  function recordarPrograma() {
    const t = $('titulo').value.trim(), h = $('habla').value.trim(); if (!t) return;
    O.recientes = [{ t, h }].concat((O.recientes || []).filter((x) => x.t !== t)).slice(0, 5); recordar(); recientes();
  }
  const recientes = () => { programa.fichas(); programa.pintarArmado(); programa.difunde(); };

  /* ---------------- la copia en este equipo ---------------- */
  let copia = null;
  function empezarCopia() {
    if (!O.copia) return;
    try { const r = new MediaRecorder(salida.stream, { mimeType: MIME, audioBitsPerSecond: 128000 }), partes = []; r.ondataavailable = (e) => { if (e.data.size) partes.push(e.data); }; r.start(5000); copia = { r, partes, t: $('titulo').value.trim(), d: new Date() }; } catch (e) { copia = null; }
  }
  function cerrarCopia() {
    const c = copia; copia = null; if (!c) return Promise.resolve(null);
    if (resumenCopia) { URL.revokeObjectURL(resumenCopia.url); resumenCopia = null; }
    return new Promise((ok) => {
      const fin = () => { const b = new Blob(c.partes, { type: 'audio/webm' }), d = c.d, z = (n) => String(n).padStart(2, '0'); ok(b.size ? { url: URL.createObjectURL(b), peso: b.size, nombre: (c.t || 'Programa').replace(/[\\/:*?"<>|]+/g, ' ').trim() + ' ' + d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + '.' + z(d.getMinutes()) + '.webm' } : null); };
      if (c.r.state === 'inactive') fin(); else { c.r.onstop = fin; try { c.r.stop(); } catch (e) { fin(); } }
    });
  }

  /* ---------------- qué dice la emisora ---------------- */
  let miraT = 0, npEn = 0, oyeDesde = 0;   // «oyeDesde»: desde cuándo oye la radio desde aquí
  const sinConfirmar = () => { sinVer = 0; dudosa = false; };
  /** La emisora no confirma que esté al aire. Una sola respuesta puede venir atrasada, y al entrar tarda más en enterarse: por eso no se dice a la primera. */
  const duda = () => { if (fase === 'aire' && ++sinVer >= (confirmada ? 3 : 9)) { confirmada = false; dudosa = true; pintarSuena(); } };
  /** Cuando él mismo oye la radio desde la Cabina, la emisora lo cuenta como uno más: se le dice, y en los reportes no se apunta. */
  const conmigo = () => !!oyeDesde && Date.now() - oyeDesde > 20000, oyen = () => (np && np.listeners ? np.listeners.current || 0 : 0), otrosOyen = () => Math.max(0, oyen() - (conmigo() ? 1 : 0));
  const cuantosOyen = () => { const n = oyen(), yo = conmigo() && n > 0; return n === 1 ? (yo ? '1 oyente: tú' : '1 oyente') : n + ' oyentes' + (yo ? ', contigo' : ''); };
  function mirarEmisora() {
    clearTimeout(miraT);
    return fetch('/api/nowplaying/' + CFG.shortcode, { cache: 'no-store', signal: window.AbortSignal && AbortSignal.timeout ? AbortSignal.timeout(9000) : undefined }).then((r) => (r.ok ? r.json() : Promise.reject())).then((d) => {
      np = d; npEn = Date.now(); const vivo = !!(d.live && d.live.is_live);
      if (fase === 'aire') { maximo = Math.max(maximo, otrosOyen()); if (vivo) { confirmada = true; sinConfirmar(); } else duda(); }
      $('oyentes').innerHTML = I.gente + ' ' + cuantosOyen(); $('oyentes').hidden = false;
      pintarSuena();
    }).catch(() => { np = null; duda(); pintarSuena(); }).then(() => { miraT = setTimeout(mirarEmisora, fase === 'aire' && (!confirmada || sinVer) ? 4000 : 12000); });
  }
  function pintarSuena() {
    const s = np && np.now_playing && np.now_playing.song, l = $('suena');
    if (fase === 'graba') l.textContent = 'La radio sigue con lo suyo: esto no sale al aire.';
    else if (fase === 'aire') l.textContent = confirmada ? (!sigueFuera ? 'Estás en toda la radio. Si sales de aquí, tu música sigue.' : movil || MANZANA ? 'Estás en toda la radio. Puedes leer en otra aplicación: sigues al aire.' : 'La emisora confirma: estás en toda la radio. Puedes mirar otras páginas.') : dudosa ? 'No puedo confirmar que te oigan. Revisa tu internet: si se corta, vuelvo a entrar sola.' : 'Entrando… los oyentes te oirán en unos segundos.';
    else if (fase === 'volviendo') l.textContent = cedida ? 'Suena la programación. Al volver entras otra vez.' : 'Se cortó la conexión. Volviendo a entrar sola…';
    else if (fase === 'conectando') l.textContent = 'Entrando a la emisora…';
    else if (!np) l.textContent = navigator.onLine === false ? 'Este equipo está sin internet.' : 'No se pudo consultar la emisora. Reintentando…';
    else if (np.live && np.live.is_live) l.textContent = 'Ahora mismo hay alguien al aire: ' + (limpiarTitulo(s && s.title) || 'programa en vivo');
    else {
      const q = Math.round((np.now_playing && np.now_playing.remaining || 0) - (Date.now() - npEn) / 1000);
      poner(l, 'En la radio suena ' + (limpiarTitulo(s && s.title) || 'la programación') + (q > 0 ? ' · le quedan ' + Math.floor(q / 60) + ':' + String(q % 60).padStart(2, '0') : ''));
    }
  }

  /* ---------------- la pantalla encendida y no irse sin querer ---------------- */
  async function despierta() { try { if (navigator.wakeLock && fase !== 'lista' && !candado) { candado = await navigator.wakeLock.request('screen'); candado.addEventListener('release', () => { candado = null; }); } } catch (e) {} }
  document.addEventListener('visibilitychange', () => {
    if (fase === 'graba') grabadora[document.hidden ? 'sale' : 'vuelve']();
    if (document.hidden) { if ((fase === 'aire' || fase === 'volviendo') && ctx) { fuera = { en: Date.now(), reloj: ctx.currentTime, cayo: false }; ausencia.sale(); } return; }
    const f = fuera; fuera = null; despierta(); if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {}); if (fase === 'lista') mirarEmisora(); else if (f) volvio(f);
  });
  const cuanto = (s) => (s < 60 ? Math.round(s) + ' segundos' : Math.floor(s / 60) + ' min ' + Math.round(s % 60) + ' s');
  /** Al volver a la página al aire: se le cuenta qué oyeron los demás mientras no estaba, y su micrófono se conecta otra vez si el teléfono lo cortó. */
  /** Si el micrófono no volvió solo, se abre otra vez. */
  function revisarMic() { if (flujo && !mudo) setTimeout(() => { if (fase !== 'lista' && flujo && !mudo && !abriendo && !document.hidden && (deMano ? Date.now() - conSenal > 1200 || flujo.getAudioTracks()[0].muted : !hayVoz())) abrirMic(true); }, 1300); }
  function volvio(f) {
    const s = (Date.now() - f.en) / 1000, q = ausencia.vuelve() || { canciones: [], nada: 0 }, parado = s - (ctx.currentTime - f.reloj), m = q.canciones, pone = 'la radio siguió con su programación.';
    const seCorto = MANZANA && !mudo && q.sinVoz > 3000 ? (enVentana() ? ' Tu voz se cortó al salir: para que siga, abre la Cabina en Safari, no desde su ícono.' : ' Tu voz se cortó ' + cuanto(q.sinVoz / 1000) + ': otra aplicación usó el sonido, o no abriste la Cabina en Safari.') : '';
    revisarMic();
    if (q.cedida) { contarle('Volviste al aire' + (efectos.son.fondo() ? ' con un fondo suave' : '') + '. Mientras no estabas, ' + pone + ' Abre tu micrófono para hablar.', true); return; }
    if (f.cayo) { contarle((fase === 'aire' ? 'Estás otra vez al aire.' : 'Entrando otra vez al aire.') + ' Se fue la conexión un momento y ' + pone, true); return; }
    if (parado > 7) { contarle('Sigues al aire. Tu teléfono detuvo la Cabina ' + cuanto(parado) + ' y en ese rato ' + pone + seCorto, true); return; }
    if (s < 3 || (!movil && !m.length && !q.fondo && !f.cerro)) return;
    contarle('Sigues al aire. ' + (m.length ? 'Mientras no estabas siguió tu música: «' + m[m.length - 1] + '».' : q.fondo ? 'Mientras no estabas sonó un fondo suave. Se va cuando hables.' : seCorto ? '' : 'Nada se cortó.') + (mudo ? ' Tu micrófono está cerrado.' : seCorto), true);
  }
  window.addEventListener('beforeunload', (e) => { if (fase === 'aire' || fase === 'volviendo' || fase === 'graba' || grabadora.subiendo() || emisora.sube() || invitados.dentro().length) { e.preventDefault(); e.returnValue = ''; } });
  window.addEventListener('popstate', () => { if (atras.atras()) return; if (fase === 'aire' || fase === 'volviendo') { try { history.pushState({ afCabina: 1 }, ''); } catch (e) {} pedirTerminar(); } });

  /* ---------------- la música y los separadores (mesa.js) ---------------- */
  const atras = montarAtras(), tapar = (si) => document.documentElement.classList.toggle('cb-tapado', si || !$('hoja').hidden || mesa.abierta() || grabadora.abierta() || programas.abierta() || invitados.abierta() || emisora.abierta());
  const anota = (que, datos) => bitacora.anota(que, datos);
  const mesa = montarMesa({ anota, $, I, CFG, O, recordar, motor, limpiarTitulo, movil, tapar, atras, almacen: () => emisora.almacen, ver: (v) => ver(v), alAire: () => fase !== 'lista', hablaLuego: () => alFin && presente(),
    sinFonos: () => fase !== 'lista' && !!flujo && !mudo && !audifonos.oye(), sinMusica: () => acaboMusica(), hablando: () => !mudo, despide: () => !!despide, sigue: () => seguirAlAire(), noSono: (m) => contarle('«' + m.t + '», tu música de ' + (m.e === 1 ? 'entrada' : 'despedida') + ', no se pudo tocar.'), renombrada: (id, t) => programa.renombrar(id, t), olvidadas: (ids) => programa.olvidar(ids),
    empieza: (m) => { if (!m || m.e !== 2) seguirAlAire(); if (entrando && entrando.ya && (!m || m.e !== 1)) finEntrada(); efectos.son.pararFondo(); if (fase === 'lista') oir.parar(); setTimeout(sostenAqui, 60); }, oir: () => oir,
    cerrada: () => hoja('Se cerró tu sesión del panel', '<p>Por eso no suena la música de la radio. Ábrela, entra como siempre y vuelve aquí: ' + (fase === 'graba' ? 'tu grabación' : 'tu programa') + ' sigue.</p><p>Mientras tanto puedes poner música <b>de este equipo</b>.</p>', [['Ahora no', cerrarHoja, '', true], ['Abrir el panel', () => { window.open('/login', '_blank', 'noopener'); cerrarHoja(); }, 'fuerte']]) });
  const vibrar = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };

  const audifonos = montarAudifonos({ $, O, recordar, motor, suave, hoja, cerrarHoja, abrirMic, avisar: (t) => decirAviso(t, true), pintar: () => pintar(),
    yo: () => ({ fase, mudo, flujo, crudo: anCrudo, senal: conSenal, mics: aparatos, ocupado: !!grabando || !!abriendo || buscando }) });

  const efectos = montarEfectos({ anota, $, O, recordar, motor, movil, mesa: () => mesa, pintar: () => pintar(), yo: () => ({ aire: fase !== 'lista', graba: fase === 'graba', abierto: !!flujo, oye: audifonos.oye() }) });

  const ausencia = montarAusencia({ movil: deMano, foto: CFG.logo, otraVez: () => sostenAqui(), mirar: () => { if (Date.now() - medido > 150) escucho(); else { mirarCrudo(Date.now()); hablanEllos = invitados.medir(); } },   // escondida, el reloj de la página va a saltos: el ayudante mide por ella
    mesa: () => mesa, pausar: () => grabadora.alternar(), son: () => efectos.son, sinPrueba: () => efectos.dejarPrueba(), ceder, retomar,
    yo: () => ({ aire: fase === 'aire' || fase === 'volviendo', graba: fase === 'graba', pausa: fase === 'graba' && grabadora.enPausa(), mudo, abierto: !deMano && !mudo && (!!flujo || Date.now() - perdidoEn < 10000), parado: !!ctx && ctx.state !== 'running', voz: hayVoz() || invitados.acompanan(), habla: Math.max(flujo && !mudo ? hablando : 0, otra.cuando(), invitados.cuando()), otra: otra.puesta(), suena: !!mesa.cancion() || !!mesa.separador() || efectos.son.suenan() > 0 || otra.suena(), cancion: mesa.cancion() }) });

  const otra = montarOtra({ $, O, movil, motor, piezas: () => piezas, avisar: (t) => decirAviso(t, true), pintar: () => pintar(), anota });
  const WEB = window.AF_WEB || CFG.webOrigin;
  const marcos = montarMarcos({ $, web: WEB, ver: (v) => ver(v), seVe: (k) => (window.innerWidth < 900 || enOtro() ? cb.dataset.vista : k === 'guion' ? cb.dataset.centro : cb.dataset.derecha) === k, sinLeer, hola: (k) => { if (k === 'mensajes') invitados.mira(); }, pantalla: (si) => { cb.dataset.pantalla = String(si); medirHueco(); }, trae: (que, datos) => emisora.trae(que, datos),
    yo: () => { const m = mesa.cancion(), q = mesa.queda(); return { alAire: fase === 'aire' || fase === 'volviendo', desde: desde || null, microfono: !flujo ? 'apagado' : mudo ? 'cerrado' : 'abierto', cancion: m ? m.t : null, quedan: m && q ? Math.round(q) : null }; } });
  function sinLeer(n) { nuevos = n; cb.querySelectorAll('.cb-cuantos').forEach((e) => { e.hidden = !n; poner(e, n > 99 ? '99+' : String(n)); }); $('ver-mens').setAttribute('aria-label', n ? 'Mensajes, ' + n + ' sin leer' : 'Mensajes'); titulo(); }
  let nuevos = 0;

  /* ---------------- grabar y lo guardado (grabadora.js y programas.js) ---------------- */
  const presta = { $, I, CFG, O, recordar, motor, movil, limpiarTitulo, hoja, cerrarHoja, tapar, atras, faltar: (t) => faltar(t), contarle: (t, bien) => contarle(t, !!bien), pintar: () => pintar(), mesa: () => mesa, efectos: () => efectos, audifonos, casa: () => oido, oir: () => oir, escuchar: () => escuchar(), sinVolumen: MANZANA, usa: (id) => programa.usa(id) };
  const programas = montarProgramas(Object.assign({ hizo: (...a) => bitacora.hizo(...a), grabadora: () => grabadora, zona: () => (np && np.station && np.station.timezone) || 'America/Chicago', aire: () => fase !== 'lista' && fase !== 'graba', grabar: () => { ver('mic'); grabadora.elegir('grabar'); window.scrollTo(0, 0); } }, presta));
  let casiGraba = false; const grabadora = montarGrabadora(Object.assign({ hayEntrada: () => !!programa.entrada(), entrada: () => (O.entradaGraba === false ? null : programa.entrada()), cambiaEntrada: () => { O.entradaGraba = O.entradaGraba === false; recordar(); }, alistarEntrada, ponerEntrada, hayDespedida: () => !!programa.despedida(), despedirse, despide: () => !!despide, despideYa: () => { suave(bus, 0, 0.25); setTimeout(() => { if (despide) despideYa(); suave(bus, 1); }, 350); },
    traer: () => mesa.traer([programa.entrada(), programa.despedida()]), pronto: (si) => { casiGraba = si; if (si) oir.parar(); invitados.cambio(); }, guardada: (x) => bitacora.guardada(x), programas: () => programas, abrirMic: (q) => abrirMic(q), voz: (si) => cerrarVoz(si), habla: () => { callado = false; }, despierta: () => despierta(), sigueFuera: () => sigueFuera, esperarVoz: (fn) => esperarVoz(fn, 'Grabar así'), nodo: () => limite, chorro: () => salida.stream,
    yo: () => ({ aire: fase === 'aire' || fase === 'volviendo', mudo, callado, flujo, oida, conSenal }), fase: (f) => { if (f === 'lista' && invitados.privado()) invitados.secreto(false); fase = f; ultimoDicho = 0; if (f === 'graba') { programa.empezo(); if (sigueFuera) ausencia.sostener(); } else if (f === 'lista') { despide = entrando = null; programa.acabo(); ausencia.soltar(); otra.quitar(); } if (f === 'graba') ver('mic'); invitados.cambio(); }, suelta: () => { callado = false; comoEstaba(); if (candado) { candado.release().catch(() => {}); candado = null; } } }, presta));

  /* ---------------- los invitados y el diario de cada programa (invitados.js, bitacora.js) ---------------- */
  const invitados = montarInvitados(Object.assign({ cb, web: WEB, correo: (...a) => marcos.correo(...a), nodos: () => piezas, anota, hizo: (...a) => bitacora.hizo(...a), silenciar: (si) => { const e = si ? entrando : null, f = alFin; cerrarVoz(si); if (e) { entrando = e; alFin = f; mesa.alDia(); pintar(); } }, aMensajes: () => ver('mensajes'),
    yo: () => ({ fase, mudo, flujo, pausa: fase === 'graba' && grabadora.enPausa(), pronto: fase === 'conectando' ? 'aire' : casiGraba ? 'graba' : '', titulo: O.titulo || '', habla: (O.habla || '').trim(), nivel: nivelVoz, hace: lleva(), queda: programa.queda(), plazo: programa.plazo() }),
    ecoDe: () => { if (!flujo || abriendo || !quitaEco()) return; const s = flujo.getAudioTracks()[0].getSettings(); if (s.echoCancellation === false) abrirMic(true); },
    /** Dos notas suaves, solo en sus audífonos: al aire no suenan si no los lleva puestos. */
    timbre: () => { vibrar([90, 60, 90]); if (!ctx || ctx.state !== 'running' || (fase !== 'lista' && !audifonos.oye())) return; [[784, 0], [1047, 0.16]].forEach(([f, t]) => { const o = ctx.createOscillator(), g = ctx.createGain(), q = ctx.currentTime + t; o.frequency.value = f; g.gain.setValueAtTime(0, q); g.gain.linearRampToValueAtTime(0.16, q + 0.015); g.gain.exponentialRampToValueAtTime(0.001, q + 0.5); o.connect(g); g.connect(oido); o.start(q); o.stop(q + 0.55); }); },
    hablan: (l) => $('inv-on').toggleAttribute('data-habla', l.length > 0) }, presta));
  const bitacora = montarBitacora({ movil, correo: (...a) => marcos.correo(...a), empieza: () => invitados.empieza(), cuentas: () => invitados.cuentas(),
    mira: () => ({ fase, desde, cedida, flujo: !!flujo, mudo, pausa: fase === 'graba' && grabadora.enPausa(), fuera: !sigueFuera && !!fuera, cancion: mesa.cancion(), fondo: efectos.son.suenan() ? efectos.son.fondo() : null, efecto: efectos.activa() === 'natural' ? '' : efectos.nombre(), titulo: anunciado && fase !== 'graba' ? anunciado.title : O.titulo, habla: O.habla,
      habla1: !!flujo && !mudo && Date.now() - hablando < 900, suena: !!mesa.cancion() || (!!efectos.son.fondo() && efectos.son.suenan() > 0) || otra.suena(), ellos: hablanEllos, oyentes: np && np.listeners ? otrosOyen() : null }) });

  /* ---------------- cuánto dura, la entrada y la despedida, avisar y guardarlo armado (programa.js) ---------------- */
  const lleva = () => (fase === 'graba' ? Math.round(grabadora.dura() * 1000) : desde ? Date.now() - desde : null);
  const programa = montarPrograma(Object.assign({ cb, web: WEB, correo: (...a) => marcos.correo(...a), hizo: (...a) => bitacora.hizo(...a), cambio: () => invitados.cambio(), acompanado: () => invitados.dentro().length > 0, yo: () => ({ fase, confirmada, lleva: lleva() || 0 }) }, presta));

  /* ---------------- administrar la radio (emisora.js) ---------------- */
  const emisora = montarEmisora(Object.assign({ pide: programas.pide, enviar: programas.enviar, buscar: programas.buscar, entrar: programas.entrar, misProgramas: (k) => programas.abrir(k), oirPrograma: programas.oirlo, aReportes: () => ver('reportes'), hizo: (...a) => bitacora.hizo(...a),
    zona: () => (np && np.station && np.station.timezone) || 'America/Chicago', np: () => np, oyentes: () => (oyen() ? cuantosOyen() : ''), yo: () => ({ fase }), seVe: () => cb.dataset.vista === 'radio' }, presta));

  /* ---------------- lo que se escucha aquí: la radio, un programa guardado, una canción antes de ponerla (oir.js) ---------------- */
  let conFonos = false;   // dijo que lleva audífonos
  const vivoYa = () => fase === 'aire' || fase === 'volviendo', oir = montarOir(Object.assign({ radio, sesion: () => sesion(), np: () => np, yo: () => ({ fase }),
    conBoton: () => cb.dataset.pantalla !== 'true' && (window.innerWidth >= 900 || ['mic', 'radio'].includes(cb.dataset.vista)),
    calla: () => { if (fase !== 'lista') return; mesa.pausar(); efectos.son.pararFondo(); }, cambia: () => { if (!oir.radio() || !oir.suena()) oyeDesde = 0; else if (!oyeDesde) oyeDesde = Date.now(); mesa.oido(); programas.oido(); emisora.oido(); pintarEscucha(); } }, presta));
  /** Con el micrófono abierto y sin audífonos, la radio de los parlantes volvería a entrar en el programa: se pregunta antes. */
  function escuchar() {
    if (oir.radio() && oir.suena()) { oir.parar(); return; } if (fase === 'lista' || !flujo || mudo || audifonos.oye() || conFonos) { oir.oirRadio(); return; }
    hoja('¿Tienes puestos tus audífonos?', '<p>Tu micrófono está abierto. Si la radio suena por los parlantes, el micrófono la recoge y tu programa se oye repetido.</p>',
      [['Ahora no', cerrarHoja], ['Silenciarme y escuchar', () => { cerrarHoja(); cerrarVoz(true); oir.oirRadio(); }], ['Sí, los tengo', () => { cerrarHoja(); conFonos = true; oir.oirRadio(); }, 'fuerte']]);
  }
  function pintarEscucha() {
    const b = $('escucha'), si = oir.radio() && oir.suena(), vivo = vivoYa(), va = String(si); b.hidden = !oir.hayRadio() || fase === 'graba' || fase === 'conectando' || !!oir.va();   // con un programa sonando, manda su barra
    if (b.dataset.va !== va) { b.dataset.va = va; b.setAttribute('aria-pressed', va); b.firstChild.innerHTML = si ? I.pausa : I.play; } poner(b.lastChild, si ? oir.comoVa() || 'Dejar de escuchar' : vivo ? 'Oír cómo sale' : 'Escuchar la radio');
    const calla = vivo && si && !oir.comoVa(); if (directo && directo.calla !== calla) { directo.calla = calla; suave(directo, calla ? 0 : 1, 0.12); }   // al aire se oye una cosa o la otra, nunca las dos a la vez
  }
  /** Fuera del aire, lo que está sonando por la mezcla: así no se corta al apagar la pantalla (ausencia.js). */
  function deAqui() {
    if (fase !== 'lista') return null; const g = grabadora.oyendo(), m = mesa.cancion(); if (g) return { t: g.t, a: 'Tu grabación', alterna: g.alterna }; if (m) return { t: m.t, a: m.a, foto: m.art, alterna: mesa.alternar, otra: mesa.otra };
    const f = efectos.son.suenan() ? efectos.son.fondo() : null; return f ? { t: f.n, a: 'Fondo', alterna: () => efectos.son.pararFondo() } : null;
  }
  function sostenAqui() { if (fase !== 'lista') return; sesion(); ausencia.deAqui(deAqui(), oir.activo()); }
  $('escucha').onclick = () => escuchar();

  /* ======================================================================
     LA PANTALLA
     ====================================================================== */
  const poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  function decir(t, tono) { const d = $('dice'); poner(d, t); d.dataset.tono = tono || ''; }
  function avisoClave(t, tono) { const d = $('entrada-dice'); d.hidden = !t; poner(d, t); d.dataset.tono = tono || ''; }
  /* En el teléfono se ve una parte a la vez; en la computadora, todas. */
  const PARTE = { mic: 'mic', cual: 'mic', titulo: 'programa', clave: 'programa', usuario: 'programa' };
  const DE = { efectos: 'sonidos', voz: 'sonidos', separadores: 'sonidos', programa: 'mic' };   // en el teléfono, cinco botones para ocho partes
  let ladoSon = 'efectos';
  function ver(v) {
    if (v === 'sonidos') v = ladoSon; else if (DE[v] === 'sonidos') ladoSon = v; const b = DE[v] || v; if (v === 'guion' || v === 'musica') columna('centro', v); else if (v === 'mensajes' || b === 'sonidos') columna('derecha', v === 'mensajes' ? v : 'sonidos');
    if (cb.dataset.vista !== v) { cb.dataset.vista = v; cb.querySelectorAll('[data-ver]').forEach((x) => { if (x.dataset.ver === b) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); }); if (window.innerWidth < 900) window.scrollTo(0, 0); }
    cb.querySelectorAll('.cb-lados button').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.lado === ladoSon)));
    cb.querySelectorAll('[data-espacio]').forEach((x) => { const si = x.dataset.espacio === (enOtro() ? v : 'mic'); if (si) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    if (v === 'separadores') mesa.precargar(); if (v === 'efectos') { motor(); efectos.son.preparar(); } if (v === 'radio') emisora.abrir(); enMarcos(); oir.pintar();
  }
  /** En la pantalla grande, el centro es la música o el guion, y la derecha los sonidos o los mensajes. */
  function columna(cual, v) { cb.dataset[cual] = v; cb.querySelectorAll('[data-' + cual + ']').forEach((x) => { if (x !== cb) x.setAttribute('aria-pressed', String(x.dataset[cual] === v)); }); enMarcos(); }
  /** «La radio» y «Reportes» son espacios aparte: en la computadora ocupan las columnas, y el micrófono se queda a la izquierda. */
  function enOtro() { return cb.dataset.vista === 'radio' || cb.dataset.vista === 'reportes'; }
  const enMarcos = () => { marcos.mostrar(window.innerWidth < 900 || enOtro() ? [cb.dataset.vista] : [cb.dataset.centro, cb.dataset.derecha]); medirHueco(); };
  /** En el teléfono, el guion y los mensajes ocupan lo que queda entre la cabecera y la barra; con el teclado abierto, todo lo que se ve. */
  function medirHueco() {
    const v = window.visualViewport, alto = window.innerHeight, teclado = window.innerWidth < 900 && !!v && v.scale < 1.1 && alto - v.height > 130 && ['guion', 'mensajes', 'reportes'].includes(cb.dataset.vista); cb.dataset.teclado = String(teclado);
    const arriba = teclado ? v.offsetTop : cb.querySelector('.cb-alto').getBoundingClientRect().bottom + window.scrollY, abajo = teclado ? alto - v.offsetTop - v.height : alto - cb.querySelector('.cb-mando').parentNode.getBoundingClientRect().top;
    cb.style.setProperty('--arriba', Math.round(cb.dataset.pantalla === 'true' && !teclado ? 0 : arriba) + 'px'); cb.style.setProperty('--abajo', Math.round(Math.max(0, abajo)) + 'px');
  }
  function faltar(t, campo) {
    const f = $('falta'); f.hidden = !t; f.dataset.bien = 'false'; poner(f, t);
    if (campo) { ver(window.innerWidth < 900 ? PARTE[campo] : 'mic');   // en la computadora «mic» enseña todas las columnas
      const c = $(campo); c.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); setTimeout(() => c.focus({ preventScroll: true }), quieto ? 0 : 350); }
  }
  let contarT = 0;
  /** Una noticia en la barra, a la vista en todas las partes. */
  function contarle(t, bien) { faltar(t); $('falta').dataset.bien = String(bien); clearTimeout(contarT); contarT = setTimeout(() => { if ($('falta').textContent === t) faltar(''); }, bien ? 8000 : 25000); }
  let focoAntes = null;
  /** botones: [texto, lo que hace, tipo, si ahí empieza el teclado]. En lo que no tiene vuelta atrás, el teclado empieza en la salida segura: la barra espaciadora también pone y pausa la música. */
  function hoja(titulo, html, botones) {
    let aqui = null; if ($('hoja').hidden) focoAntes = document.activeElement;
    $('hoja-t').textContent = titulo; $('hoja-c').innerHTML = html; const b = $('hoja-b'); b.textContent = '';
    (botones || [['Entendido', cerrarHoja, 'fuerte']]).forEach(([t, fn, tipo, primero]) => { const x = document.createElement('button'); if (primero) aqui = x; x.type = 'button'; x.textContent = t; x.className = tipo === 'fuerte' ? 'cb-fuerte' : 'cb-suave'; x.onclick = fn; b.appendChild(x); });
    $('hoja').hidden = false; document.documentElement.classList.add('cb-tapado'); (aqui || b.lastChild).focus({ preventScroll: true });
  }
  function cerrarHoja() { $('hoja').hidden = true; tapar(false); if (focoAntes && focoAntes.focus) focoAntes.focus({ preventScroll: true }); }

  function pintar() {
    sesion(); const aire = fase === 'aire', vivo = aire || fase === 'volviendo', graba = fase === 'graba', parada = graba && grabadora.enPausa(), para = grabadora.para() === 'grabar';
    if (cb.dataset.fase !== fase) { cb.dataset.fase = fase; mesa.alDia(); } cb.dataset.pausa = String(parada); $('para').hidden = fase !== 'lista'; cb.dataset.mic = flujo ? (mudo ? 'mudo' : 'abierto') : 'cerrado';
    document.documentElement.classList.toggle('cb-vivo', vivo);
    poner($('luz'), { lista: 'Fuera del aire', conectando: 'Entrando…', aire: 'Al aire', volviendo: 'Volviendo…', graba: parada ? 'En pausa' : 'Grabando' }[fase]);
    $('reloj').hidden = !vivo && !graba;
    const m = $('mic'); m.querySelector('.cb-i').innerHTML = (flujo ? mudo : callado) ? I.micno : I.mic;
    const etiqueta = abriendo ? 'Abriendo…' : !flujo ? (perdido && fase !== 'lista' ? 'Buscando tu micrófono…' : callado || fase !== 'lista' ? 'Abrir micrófono' : 'Probar micrófono') : vivo || graba ? (mudo ? 'Hablar' : 'Silenciar') : 'Cerrar';
    poner(m.querySelector('b'), etiqueta);
    $('prueba').hidden = !flujo || fase !== 'lista' || para; $('listos').hidden = fase !== 'lista' || para;
    poner($('m-donde'), vivo ? 'Sale al aire' : graba ? 'Queda en tu grabación' : 'Fuera del aire solo la oyes tú'); $('m-donde').classList.toggle('cb-sale', vivo || graba);
    if (!grabando) rotulo(repaso ? 'Parar la prueba' : 'Grabar 6 segundos y oírme');
    const a = $('aire'); a.classList.toggle('cb-fin', fase !== 'lista');
    poner(a.querySelector('b'), fase === 'lista' ? (para ? 'Empezar a grabar' : 'Salir al aire') : fase === 'conectando' ? 'Cancelar' : despide ? 'Terminar ya' : 'Terminar');
    poner(a.querySelector('small'), fase === 'lista' ? (para ? 'No sale al aire' : 'Te escucharán en toda la radio') : fase === 'conectando' ? 'Todavía no te oyen' : despide ? 'Suena tu despedida' : graba ? 'Para oírla y guardarla' : 'La radio sigue con su programación');
    $('cambiar').hidden = !aire; $('p-entrada').hidden = vivo; $('entrada-bien').hidden = !claveBien;
    ['kbps', 'copia'].forEach((i) => { $(i).disabled = vivo; });
    cb.querySelectorAll('[data-modo]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.modo === O.modo)));
    recientes(); pintarSuena(); audifonos.pintar(); efectos.pintar(); pintarEscucha(); oir.pintar(); pintarLlave();
    titulo(); const t = $('titulo').value.trim(), h = $('habla').value.trim(); poner($('a-prog'), t ? [t, h].filter(Boolean).join(' · ') : 'Nombre, quién habla y tu clave'); marcos.estado();
  }
  const titulo = () => { const q = invitados.esperan(), t = (q.length ? q[0].nombre + ' quiere entrar · ' : '') + (nuevos ? '(' + nuevos + ') ' : '') + (fase === 'aire' || fase === 'volviendo' ? '● AL AIRE · Cabina' : fase === 'graba' ? '● Grabando · Cabina' : 'Cabina · Avivando el Fuego Radio'); if (document.title !== t) document.title = t; };
  /** El botón de silenciar (en la barra y en la lista de canciones) y los avisos de encima. Dice cómo está y qué pasa al tocarlo. */
  function pintarLlave() {
    const f = faltan(), avisa = f != null && f <= 10;
    if (avisa) { if (!avisadoEn) { avisadoEn = Date.now(); vibrar([60, 80, 60]); } if (f <= 3.6) avisarEnOido(f); if (abreEn && Date.now() >= abreEn) { abrirSolo(); return; } } else if (avisadoEn) { avisadoEn = 0; callarTics(); }
    cb.querySelectorAll('[data-abre]').forEach((x) => { x.hidden = !avisa; if (avisa) poner(x.firstChild, 'Tu micrófono se abre en ' + Math.max(1, Math.ceil(f))); });
    const graba = fase === 'graba', vivo = fase === 'aire' || fase === 'volviendo' || graba, q = mesa.queda(), sigue = mudo && (q > 0 || !!mesa.cancion());
    const nadie = mudo ? '' : !flujo ? (abriendo ? '' : 'sin') : !conSenal && Date.now() - abiertoEn > 2500 ? 'nada' : '';   // abierto, pero no entra nada
    cb.querySelectorAll('[data-llave]').forEach((b) => {
      b.hidden = !vivo; const e = String(mudo); if (b.dataset.cerrado !== e) { b.dataset.cerrado = e; b.firstChild.innerHTML = mudo ? I.micno : I.mic; }
      const priv = invitados.privado(); b.toggleAttribute('data-nadie', !!nadie && !priv); poner(b.querySelector('b'), priv ? 'Hablan en privado' : mudo ? 'Micrófono cerrado' : nadie === 'sin' ? 'Sin micrófono' : nadie ? 'No entra tu voz' : graba ? 'Tu voz se graba' : 'Te oyen'); poner(b.querySelector('small'), priv ? 'Toca para volver al programa' : mudo ? 'Toca para hablar' : nadie === 'sin' ? 'Conéctalo: vuelve solo' : nadie ? 'Revisa tu micrófono' : 'Toca para silenciar tu voz');
    });
    const a = $('alfin'), v = $('voz-on'), voz = efectos.activa(); v.hidden = voz === 'natural' || voz === 'locutor'; a.hidden = !vivo || !mudo || avisa || !!despide || !(sigue || alFin); a.setAttribute('aria-pressed', String(alFin));
    poner(a, (alFin ? 'Hablas al terminar' : 'Hablar al terminar') + (v.hidden ? ' la canción' : '') + (alFin && q ? ' · ' + Math.floor(q / 60) + ':' + String(Math.floor(q % 60)).padStart(2, '0') : ''));
    if (!v.hidden) { const n = efectos.nombre(), t = /^voz/i.test(n) ? n : 'Voz: ' + n; if (v.dataset.t !== t) { v.dataset.t = t; v.innerHTML = t + I.quitar; v.setAttribute('aria-label', t + '. Quitar el efecto'); } }
    if (despide && q) poner($('aire').querySelector('small'), 'Tu despedida acaba en ' + Math.floor(q / 60) + ':' + String(Math.floor(q % 60)).padStart(2, '0'));
    const so = $('son-on'), fo = efectos.son.fondo(); so.hidden = !fo && !efectos.son.largo(); if (!so.hidden) { const t = fo ? 'Fondo: ' + fo.n : 'Parar sonidos'; if (so.dataset.t !== t) { so.dataset.t = t; so.innerHTML = t + I.quitar; so.setAttribute('aria-label', fo ? t + '. Quitar' : t); } }
    const gi = $('inv-on'), dn = invitados.dentro(); gi.hidden = !dn.length || cb.dataset.vista === 'mic' || window.innerWidth >= 900; if (!gi.hidden) { poner(gi.firstChild, Array.from(dn[0].nombre)[0].toUpperCase()); poner(gi.lastChild, dn.length > 1 ? dn[0].nombre + ' y ' + (dn.length - 1) + ' más' : dn[0].nombre); }
    const avisos = Number(!$('llega').hidden) + Number(!$('secreto').hidden); $('otra-on').hidden = !otra.puesta(); $('chips').hidden = a.hidden && v.hidden && so.hidden && gi.hidden && !otra.puesta(); cb.dataset.extra = avisos ? '3' : String(Math.min(3, (avisa ? 2 : Number(!$('chips').hidden)) + Number(!$('mini').hidden) + Number(!$('oye').hidden)));
  }
  setInterval(() => {
    bitacora.tic(); mirarSalida(); programa.tic(); programa.difunde(); pintarLlave(); ausencia.rotular(); sostenAqui(); marcos.estado(); const h = new Date(); poner($('hora'), (h.getHours() % 12 || 12) + ':' + String(h.getMinutes()).padStart(2, '0') + (h.getHours() < 12 ? ' a. m.' : ' p. m.')); revisarDatos(); if (fase === 'lista') { pintarSuena(); listos(); programa.pintarArmado(); }
    if (desde || fase === 'graba') { const r = reloj(desde ? (Date.now() - desde) / 1000 : grabadora.dura()); const q = programa.queda(); poner($('reloj'), r); poner($('vivito'), q == null || q > 300000 ? r : $('queda').firstChild.textContent); if (!desde) grabadora.pintar(); }
    const s = $('senal'), atraso = con && con.ws ? con.ws.bufferedAmount : 0; s.hidden = fase !== 'aire';
    if (fase === 'aire') { const lento = atraso > O.kbps * 125 * 4; poner(s, dudosa ? 'Sin confirmar' : lento ? 'Internet lento: puede cortarse' : 'Conexión buena'); s.dataset.tono = lento || dudosa ? 'mal' : 'bien'; }
  }, 500);

  /** Lo que ya está listo para salir al aire. */
  function listos() {
    let puesta = !!$('clave').value; try { puesta = puesta || $('clave').matches(':-webkit-autofill'); } catch (e) {}
    const e = { mic: (!!flujo && oida) || callado, titulo: !!$('titulo').value.trim(), clave: claveBien || (puesta && !!$('usuario').value.trim()) };
    cb.querySelectorAll('[data-ir]').forEach((b) => { const si = String(e[b.dataset.ir]); if (b.dataset.si !== si) { b.dataset.si = si; b.setAttribute('aria-label', b.textContent + (e[b.dataset.ir] ? ': listo' : ': falta')); } });
  }

  /* ---------------- los toques ---------------- */
  /** Cierra o abre lo que va a los oyentes, y nada más: ni la transmisión, ni la música, ni los audífonos. */
  function cerrarVoz(si) { if (!si && invitados.privado()) { invitados.secreto(false); if (!mudo) return; } alFin = false; entrando = null; if (!si) despide = null; abreEn = avisadoEn = 0; callarTics(); mudo = si; if (!si) abiertoEn = Date.now(); if (ctx) suave(llave, si ? 0 : 1, 0.012); const porParlante = !si && vivoYa() && !!flujo && oir.radio() && oir.suena() && !audifonos.oye() && !conFonos; if (porParlante) oir.parar(); ultimoDicho = 0; mesa.alDia(); pintar(); if (!si && deMano) revisarMic(); if (porParlante) decirAviso('Quité la radio para que no se metiera por tu micrófono. Con audífonos puedes volver a ponerla.', true); }
  /* «Hablar al terminar la canción»: nunca se abre por sorpresa. Diez segundos antes sale el aviso, con las dos salidas; los
     últimos tres suenan bajito en los audífonos. Si la música para de golpe, primero se cuentan cinco segundos. */
  const presente = () => !document.hidden || audifonos.oye();   // ve la página, o al menos la está oyendo
  const faltan = () => { if (!alFin || !mudo || !presente()) return null; if (abreEn) return Math.max(0, (abreEn - Date.now()) / 1000); const q = mesa.queda(); return q > 0 ? q : null; };
  function abrirSolo() { cerrarVoz(false); decirAviso(fase === 'graba' ? 'Tu micrófono está abierto: tu voz ya se graba.' : 'Tu micrófono está abierto: ya te oyen.', true); vibrar([220]); }
  /** Se estaba despidiendo y puso otra cosa: el programa no se cierra. */
  function seguirAlAire() { if (!despide) return; despide = null; pintar(); }
  function acaboMusica() {
    if (despide) { if (efectos.son.fondo()) seguirAlAire(); else despideYa(); return; }
    if (!alFin) { finEntrada(); return; }
    if (!presente()) { alFin = false; entrando = null; if (fuera) fuera.cerro = true; pintarLlave(); return; }
    if (entrando || (avisadoEn && Date.now() - avisadoEn > 3500)) abrirSolo(); else { abreEn = Date.now() + 5000; avisadoEn = avisadoEn || Date.now(); pintarLlave(); }
  }
  function callarTics() { if (tics) { try { tics.disconnect(); } catch (e) {} tics = null; } }
  function avisarEnOido(f) {
    if (tics || !oido || !audifonos.oye()) return; tics = ctx.createGain(); tics.gain.value = 0.14; tics.connect(oido);
    [3, 2, 1].forEach((k) => { const t = ctx.currentTime + f - k; if (t < ctx.currentTime) return; const o = ctx.createOscillator(), e = ctx.createGain(); o.frequency.value = k > 1 ? 880 : 1320; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + 0.01); e.gain.exponentialRampToValueAtTime(0.001, t + 0.16); o.connect(e); e.connect(tics); o.start(t); o.stop(t + 0.18); });
  }
  cb.querySelectorAll('[data-abre-ya]').forEach((b) => { b.onclick = () => cerrarVoz(false); });
  cb.querySelectorAll('[data-abre-no]').forEach((b) => { b.onclick = () => { cerrarVoz(true); decirAviso('Tu micrófono sigue cerrado. Ábrelo cuando quieras.', true); }; });
  const silenciar = () => { if (flujo) cerrarVoz(!mudo); else $('mic').click(); };
  cb.querySelectorAll('[data-llave]').forEach((b) => { b.onclick = silenciar; });
  $('inv-on').onclick = () => ver('mic'); cb.querySelectorAll('[data-espacio]').forEach((b) => { b.onclick = () => ver(b.dataset.espacio); });
  $('alfin').onclick = () => { alFin = !alFin; mesa.alDia(); pintarLlave(); };
  $('otra-on').onclick = () => otra.quitar(); $('voz-on').onclick = () => efectos.quitar(); $('son-on').onclick = () => { if (efectos.son.largo() && !efectos.son.fondo()) efectos.son.pararTodo(); else efectos.son.pararFondo(); }; $('e-probar').onclick = () => grabarme();
  $('mic').onclick = async () => {
    if (!flujo) { if (await abrirMic()) { callado = false; if (fase === 'graba') cerrarVoz(false); pintar(); decir('Habla para probar: el fuego se mueve con tu voz.', 'bien'); audifonos.abierto(); } return; }
    if (fase === 'lista') { soltarMic(); audifonos.cerrado(); callado = true; decir('Micrófono cerrado: si sales así, no te oyen.'); pintar(); return; }
    silenciar();
  };
  $('aire').onclick = salir;
  $('grabarme').onclick = grabarme;
  $('entrada').addEventListener('submit', (e) => { e.preventDefault(); comprobar(); });
  $('ver').onclick = (e) => { const c = $('clave'), ver = c.type === 'password'; c.type = ver ? 'text' : 'password'; e.currentTarget.setAttribute('aria-pressed', String(ver)); e.currentTarget.setAttribute('aria-label', ver ? 'Ocultar la clave' : 'Mostrar la clave'); };
  ['usuario', 'clave'].forEach((i) => $(i).addEventListener('input', () => { claveBien = false; $('entrada-bien').hidden = true; avisoClave(i === 'usuario' && /@/.test($('usuario').value) ? 'Ese parece el usuario del panel. Aquí va el de locutor.' : '', 'ojo'); faltar(''); }));
  $('titulo').addEventListener('input', () => { O.titulo = $('titulo').value; recordar(); faltar(''); recientes(); });
  $('habla').addEventListener('input', () => { O.habla = $('habla').value; recordar(); programa.pintarArmado(); });
  $('cambiar').onclick = () => { mandarDatos(); recordarPrograma(); if (O.emisiones && O.emisiones[0]) { Object.assign(O.emisiones[0], { t: O.titulo, h: O.habla }); recordar(); } const b = $('cambiar'); b.textContent = 'Cambiado'; setTimeout(() => { b.textContent = 'Cambiar lo que ven los oyentes'; }, 1800); };
  $('cual').onchange = (e) => { mic = e.target.value; perdido = null; avisoHasta = 0; insiste = sinSonido.has(e.target.selectedOptions[0].textContent.replace(/ (\(el de este equipo\)|· programa, no micrófono)$/, '')); if (flujo) abrirMic(); };
  cb.querySelectorAll('[data-modo]').forEach((b) => { b.onclick = () => { O.modo = b.dataset.modo; recordar(); cadena(); pintar(); if (flujo) abrirMic(); }; });
  $('vol').oninput = (e) => { O.vol = Number(e.target.value); recordar(); if (ctx) suave(ganMic, O.vol / 100); };
  $('kbps').onchange = (e) => { O.kbps = Number(e.target.value); recordar(); };
  $('copia').onchange = (e) => { O.copia = e.target.checked; recordar(); };
  $('anuncia').onchange = (e) => { O.anuncia = e.target.checked; recordar(); };
  cb.querySelectorAll('[data-ver]').forEach((b) => { b.onclick = () => ver(b.dataset.ver); }); cb.querySelectorAll('.cb-lados button').forEach((b) => { b.onclick = () => ver(b.dataset.lado); });
  ['centro', 'derecha'].forEach((k) => cb.querySelectorAll('.cb-pest [data-' + k + ']').forEach((b) => { b.onclick = () => columna(k, b.dataset[k]); }));
  cb.querySelector('.cb-alto a').addEventListener('click', (e) => { if (window.innerWidth < 900 && ['programa', 'radio', 'reportes'].includes(cb.dataset.vista)) { e.preventDefault(); ver('mic'); } });
  if (window.ResizeObserver) { const o = new ResizeObserver(medirHueco), izq = cb.querySelector('.cb-izq'); o.observe(cb.querySelector('.cb-barra')); o.observe(cb.querySelector('.cb-alto')); new ResizeObserver(() => cb.style.setProperty('--izq', izq.offsetHeight + 'px')).observe(izq); }
  window.addEventListener('resize', enMarcos); if (window.visualViewport) ['resize', 'scroll'].forEach((k) => window.visualViewport.addEventListener(k, medirHueco));
  cb.querySelectorAll('[data-ir]').forEach((b) => { b.onclick = () => { if (b.dataset.ir === 'mic') { ver('mic'); if (!flujo) $('mic').click(); } else faltar('', b.dataset.ir); }; });
  cb.addEventListener('click', (e) => { const h = e.target.closest('[data-hoja]'); if (h) { const [t, c] = HOJAS(CFG, movil)[h.dataset.hoja]; hoja(t, c); } else if (e.target.id === 'cb-hoja' && fase !== 'conectando') cerrarHoja(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !$('hoja').hidden && fase !== 'conectando') { cerrarHoja(); return; }
    if (e.key === 'Tab' && !$('hoja').hidden) {   // con una pregunta abierta, el teclado no se va a los botones de atrás
      const l = [...$('hoja').querySelectorAll('button, a[href], input, select, textarea')].filter((x) => !x.disabled && x.offsetParent), i = l.indexOf(document.activeElement); if (!l.length) return;
      if (i < 0 || i === (e.shiftKey ? 0 : l.length - 1)) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); } return;
    }
    if ($('hoja').hidden && (grabadora.tecla(e) || programas.tecla(e) || invitados.tecla(e) || emisora.tecla(e))) return; if (grabadora.abierta() || programas.abierta() || invitados.abierta() || emisora.abierta()) return;
    const escribe = /^(input|select|textarea)$/i.test(document.activeElement.tagName) && document.activeElement.type !== 'range';
    const suelta = !e.ctrlKey && !e.metaKey && !e.altKey && !escribe && $('hoja').hidden;
    if ((e.key === 'm' || e.key === 'M') && suelta && !e.repeat && flujo && fase !== 'lista') { silenciar(); return; }
    if ((e.key === 'p' || e.key === 'P') && suelta && !e.repeat && fase === 'graba') { grabadora.alternar(); return; }
    if ((e.key === 'e' || e.key === 'E') && suelta && flujo) { efectos.tecla(true); return; }
    if (e.shiftKey && suelta && !e.repeat && !mesa.abierta() && /^Digit[1-9]$/.test(e.code)) { e.preventDefault(); efectos.son.favorito(Number(e.code.slice(5)) - 1); return; }
    if (!e.ctrlKey && !e.metaKey && !e.altKey && $('hoja').hidden && (mesa.abierta() || !escribe) && mesa.tecla(e)) return;
    if (mesa.abierta()) return;
    if ((e.key === 'o' || e.key === 'O') && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(input|select|textarea)$/i.test(document.activeElement.tagName) && $('hoja').hidden) audifonos.alternar();
  });

  document.addEventListener('keyup', (e) => { if (e.key === 'e' || e.key === 'E') efectos.tecla(false); }); window.addEventListener('blur', () => efectos.tecla(false));

  /* ---------------- empezar ---------------- */
  listar();   // con el permiso ya dado, la lista dice de una vez cuál micrófono se va a usar
  $('titulo').value = O.titulo || ''; $('habla').value = O.habla || ''; $('vol').value = O.vol; $('kbps').value = String(O.kbps); $('copia').checked = O.copia !== false; $('anuncia').checked = O.anuncia !== false;
  if (O.usuario) {
    // Ya entró alguna vez: con su usuario puesto, el navegador rellena la clave de ESA cuenta y no la del panel.
    $('usuario').value = O.usuario; $('usuario').autocomplete = 'username'; $('clave').autocomplete = 'current-password';
  }
  if (location.pathname.indexOf('/dj') > 0 && location.hostname !== CFG.officialHost && /sslip\.io$/.test(location.hostname)) decir('Estás en la dirección antigua. Mejor abre la cabina en ' + CFG.officialHost + '.', 'ojo');
  const aplicacion = montarAplicacion({ $, WEB, hoja, cerrarHoja, avisar: (t) => contarle(t, true), alAire: () => fase === 'aire' || fase === 'volviendo' });
  if (MANZANA && enVentana()) contarle('La abriste desde su ícono. Para seguir hablando mientras usas otras aplicaciones, ábrela en Safari.', true);
  columna('centro', 'musica'); columna('derecha', 'sonidos'); pintar(); programa.pintar(); mirarEmisora(); setTimeout(() => { marcos.abrir('mensajes'); invitados.mira(); }, 1200);   // abierto desde el principio, para saber si alguien escribió o si un invitado espera
  // Para revisar desde la consola.
  window.__afCabina = { fase: () => fase, mudo: () => mudo, confirmada: () => confirmada, nivel: () => pico, sale: () => sube, mesa: () => mesa._(), efectos: () => efectos._(), parar: () => efectos.son.pararTodo(0.1), audifonos: () => audifonos._(), ausencia: () => ausencia._(), marcos: () => marcos._(), grabadora: () => grabadora._(), programas: () => programas._(), invitados: () => invitados._(), diario: () => bitacora._(), radio: () => emisora._(), oir: () => oir._(), programa: () => Object.assign(programa._(), { entrando: entrando && Object.assign({}, entrando), despide: !!despide, alFin }), directo: () => (directo ? directo.gain.value : null), opciones: () => Object.assign({}, O) };
}
