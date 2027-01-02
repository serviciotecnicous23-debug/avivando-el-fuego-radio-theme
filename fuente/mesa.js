/* ============================================================================
   LA MESA · la música y los separadores de la cabina (v26)
   Toca las canciones que ya están en la radio y las de este equipo, en una fila que se ordena a gusto, y
   los separadores con un toque. Todo pasa por la misma mezcla que la voz: al aire lo oyen todos; fuera del
   aire, solo quien está en la cabina. «Oír antes» nunca sale al aire.
   Las canciones de la radio las da el panel a quien tiene su sesión abierta en este navegador: si no la
   tiene, se le pide entrar y quedan las de su equipo.
   ========================================================================== */

import { MARCA, nombreDirecto } from './programas.js';
import { BOTON_OTRA } from './otra.js';

const CRUCE = 1.4;       // segundos en que una canción se mezcla con la siguiente
const BAJADA = 3;        // «Bajar y parar»
const TOPE_SEP = 12;     // separadores a mano

const corto = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const largo = (s) => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : ''); };
const plano = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const may = (x) => x.charAt(0).toUpperCase() + x.slice(1);
// Los nombres de los separadores vienen sin tildes ni mayúsculas.
const TILDES = [[/\bespiritu santo\b/gi, 'Espíritu Santo'], [/\bespiritu\b/gi, 'Espíritu'], [/\bjesus\b/gi, 'Jesús'], [/\bdios\b/gi, 'Dios'], [/\babraham\b/gi, 'Abraham'], [/\bagnus dei\b/gi, 'Agnus Dei'], [/\btu eres\b/gi, 'tú eres'], [/\bllename\b/gi, 'lléname'], [/\bsubire\b/gi, 'subiré'], [/\brevelate\b/gi, 'revélate'], [/\bangelica\b/gi, 'Angélica'], [/\bsenor\b/gi, 'Señor'], [/\buncion\b/gi, 'unción'], [/\bcorazon\b/gi, 'corazón']];
const conTildes = (t) => may(TILDES.reduce((x, [r, v]) => x.replace(r, v), t));
const varias = (n) => n + (n === 1 ? ' canción' : ' canciones');
const GRUPOS = [[/alabanza/i, 'Alabanza'], [/adoraci/i, 'Adoración'], [/separador|jingle|cuña/i, 'Separadores'], [/ministerio/i, 'Del ministerio'], [/biblia/i, 'Biblia'], [/pr[eé]dica/i, 'Prédicas'], [/^mis grabaciones$/i, 'Mis grabaciones']];
const grupoDe = (n) => { const g = GRUPOS.find(([r]) => r.test(n)); return g ? g[1] : n; };

/** El botón que cierra solo la voz: el mismo en la barra de la cabina y en la lista de canciones. */
/** El aviso de que se va a abrir solo, con las dos salidas: abrirlo ya o dejarlo cerrado. */
export const ABRE = '<div class="cb-abre" data-abre role="group" aria-label="Tu micrófono se va a abrir solo" hidden><span></span><button type="button" data-abre-ya>Abrir ya</button><button type="button" data-abre-no>Dejar cerrado</button></div>';
export const LLAVE = '<button type="button" class="cb-llave" data-llave hidden><i></i><span><b></b><small></small></span></button>';

/** Lo que suena y lo que sigue, a mano desde cualquier parte de la cabina (en el teléfono). */
export const PARTE_MINI = (I) => `
        <div class="cb-mini" id="cb-mini" hidden>
          <button type="button" id="cb-mini-ver"><b id="cb-mini-que"></b><small id="cb-mini-luego"></small></button>
          <button type="button" class="cb-redondo" id="cb-mini-play" aria-label="Tocar la música">${I.play}</button>
          <button type="button" class="cb-redondo" id="cb-mini-otra" aria-label="Pasar a la que sigue">${I.sigue}</button>
        </div>`;

export const PARTE_MUSICA = (I) => `
    <section class="cb-tarjeta" id="cb-p-musica" data-parte="musica">
      <h2><i class="cb-nota-i">${I.nota}</i>Música<span class="cb-opcional" id="cb-m-donde"></span></h2>
      <div id="cb-plato" hidden>
        <div class="cb-m-que"><img id="cb-m-foto" alt="" width="64" height="64"><p><b id="cb-m-que"></b><small id="cb-m-quien"></small></p></div>
        <p class="cb-luego" id="cb-m-luego"></p>
        <div class="cb-m-tiempo"><span id="cb-m-va">0:00</span><input id="cb-m-avance" type="range" min="0" max="1000" value="0" aria-label="Avance de la canción"><span id="cb-m-falta">0:00</span></div>
        <div class="cb-mandos">
          <button type="button" id="cb-m-repite" aria-pressed="false"><i>${I.repite}</i>Repetir</button>
          <button type="button" id="cb-m-play"><i>${I.play}</i><span>Tocar</span></button>
          <button type="button" id="cb-m-sigue"><i>${I.sigue}</i>Siguiente</button>
          <button type="button" id="cb-m-parar"><i>${I.baja}</i>Bajar y parar</button>
        </div>
        <label class="cb-volumen">${I.bocina}<input id="cb-m-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de la música"></label>
      </div>
      <p class="cb-m-vacia" id="cb-m-vacia">Arma aquí la música de tu programa. Agrega canciones y tócalas cuando quieras.</p>
      <div class="cb-m-agrega">
        <button type="button" class="cb-fuerte" id="cb-m-radio">${I.nota}Canciones de la radio</button>
        <label class="cb-suave cb-archivo">De este equipo<input id="cb-archivos" type="file" accept="audio/*" multiple></label>
      </div>${BOTON_OTRA}
      <div class="cb-m-guarda" id="cb-m-guarda" hidden><span></span><button type="button" class="cb-suave">Guardar en la radio</button></div>
      <div class="cb-m-fila" id="cb-m-cabeza" hidden><h3>Tu fila</h3><span id="cb-m-total"></span><button type="button" class="cb-enlace" id="cb-m-vaciar">Vaciar</button></div>
      <ol id="cb-lista"></ol>
      <div class="cb-m-modos">
        <label class="cb-si"><input id="cb-m-baja" type="checkbox"><span>Bajar la música cuando hablo</span></label>
        <label class="cb-si"><input id="cb-m-sola" type="checkbox"><span>Seguir sola con la próxima</span></label>
      </div>
    </section>`;

export const PARTE_SEPARADORES = (I) => `
      <section class="cb-tarjeta" id="cb-p-separadores" data-parte="separadores">
        <h2><i class="cb-nota-i">${I.rayo}</i>Separadores<button type="button" class="cb-enlace" id="cb-s-elige">Elegir</button></h2>
        <div id="cb-pads"></div>
        <p class="cb-nota" id="cb-s-nota"></p>
        <label class="cb-volumen" id="cb-s-volumen">${I.bocina}<input id="cb-s-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los separadores"></label>
      </section>`;

export const PARTE_BIBLIOTECA = (I) => `
  <div class="cb-hoja cb-grande" id="cb-bib" hidden role="dialog" aria-modal="true" aria-labelledby="cb-bib-t"><div class="cb-papel">
    <div class="cb-bib-alto">
      <h2 id="cb-bib-t"></h2><button type="button" class="cb-redondo" id="cb-bib-x" aria-label="Cerrar">${I.quitar}</button>
      <div class="cb-busca">${I.lupa}<input id="cb-busca" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"></div>
      <div class="cb-bib-alm" id="cb-bib-alm"><button type="button" class="cb-suave" id="cb-bib-sube">${I.mas}Añadir música</button><button type="button" class="cb-suave" id="cb-bib-borra">${I.bote}Eliminar música</button></div>
      <div class="cb-fichas" id="cb-grupos"></div>
    </div>
    <div id="cb-bib-dice" role="status"></div>
    <ul id="cb-canciones"></ul>
    <div class="cb-bib-pie"><p id="cb-bib-cuenta" role="status"></p><button type="button" class="cb-fuerte" id="cb-bib-listo">Listo</button></div>
    <div class="cb-bib-aire">${ABRE}${LLAVE}</div>
  </div></div>`;

/** c: lo que la cabina presta ($, cb, I, CFG, O, recordar, motor, limpiarTitulo, movil, alAire, tapar). */
export function montarMesa(c) {
  const { $, I, CFG, O, recordar, motor, limpiarTitulo, movil } = c;
  const API = '/api/station/' + CFG.shortcode + '/';
  const fuente = (m) => (m.f ? m.u || (m.u = URL.createObjectURL(m.f)) : (m.e && guardados.get(m.id)) || API + 'file/' + m.id + '/play');
  const hacer = (e, clase, texto) => { const x = document.createElement(e); if (clase) x.className = clase; if (texto != null) x.textContent = texto; if (e === 'button') x.type = 'button'; return x; };
  const poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };

  /* ---------------- el sonido: dos platos que se mezclan y los separadores («oír antes» va aparte, en oir.js) ---------------- */
  let ctx = null, ganMus, agacha, ganSep, A, B, sep;
  let plato = null, bajando = false, acabada = false, nivel = 1, tocaSep = 0;
  const lista = (O.fila || []).slice(); let i = lista.length ? 0 : -1;
  const vol = (v, si) => (v == null ? si : v) / 100;
  const rampa = (g, v, s) => { const t = ctx.currentTime, x = g.gain; const a = x.value; x.cancelScheduledValues(t); x.setValueAtTime(a, t); x.linearRampToValueAtTime(v, t + s); };

  /** La cabina la llama al encender el sonido, siempre desde un toque: así el iPhone deja sonar los tres. */
  function conectar(x) {
    ctx = x.ctx; ganMus = x.G(vol(O.volMus, 60)); agacha = x.G(1); ganSep = x.G(vol(O.volSep, 80)); ganMus.connect(agacha);
    [agacha, ganSep].forEach((s) => { s.connect(x.maestro); s.connect(x.casa); });
    const nuevo = (destino, v) => { const a = new Audio(), g = x.G(v); a.preload = 'auto'; ctx.createMediaElementSource(a).connect(g); g.connect(destino); try { a.load(); } catch (e) {} return { a, g, m: null, src: '', t: 0, espera: false }; };
    A = nuevo(ganMus, 0); B = nuevo(ganMus, 0); sep = nuevo(ganSep, 1);
    [A, B].forEach((p) => {
      p.a.addEventListener('timeupdate', () => { if (p === plato && !p.a.loop && !p.a.paused && !bajando && sigueSola() && p.a.duration > 20 && p.a.duration - p.a.currentTime < CRUCE + 0.8) tocar(i + 1); });
      p.a.addEventListener('ended', () => { if (p === plato) acabo(); });
      p.a.addEventListener('error', () => { if (p === plato && p.src && p.m) fallo(p); });
      ['playing', 'pause', 'waiting'].forEach((n) => p.a.addEventListener(n, () => { if (p === plato) { p.espera = n === 'waiting'; pintar(); } }));
    });
    sep.a.addEventListener('ended', () => { tocaSep = 0; pintarPads(); });
    sep.a.addEventListener('error', () => { if (!tocaSep || !sep.src) return; tocaSep = 0; pintarPads(); sesion(); });
  }
  /** ¿Va a entrar sola la próxima? No, si el locutor pidió hablar cuando acabe esta. */
  const sigueSola = () => O.sola !== false && !!lista[i + 1] && !c.hablaLuego() && !paraAqui();
  /** Tras la despedida no entra otra; tras la entrada tampoco, si ya está hablando. */
  const paraAqui = () => { const m = plato && plato.m; return !!(m && m.e) && (m.e === 2 || c.hablando()); };
  const suena = () => !!(plato && plato.m && !plato.a.paused && !plato.a.ended);
  /** Se hace a un lado: fuera del aire se puso a oír otra cosa. */
  const pausar = () => { if (suena() && !bajando) alternar(); };

  function tocar(n) {
    const m = lista[n]; if (!m) return; motor(); pararPre(); c.empieza(m);
    const va = plato === A ? B : A, estaba = plato, cruza = suena(); clearTimeout(va.t); bajando = acabada = false;
    if (estaba) { clearTimeout(estaba.t); rampa(estaba.g, 0, cruza ? CRUCE : 0.04); estaba.t = setTimeout(() => { estaba.a.pause(); estaba.m = null; alistar(); }, cruza ? CRUCE * 1000 + 80 : 60); }
    plato = va; i = n; va.m = m; va.espera = true; barrer();
    const u = fuente(m); if (va.src !== u || va.a.error) { va.src = u; va.a.src = u; } else if (va.a.currentTime > 0.2) va.a.currentTime = 0;
    va.a.loop = repite(); rampa(va.g, 1, cruza ? 0.5 : 0.05);
    const p = va.a.play(); if (p) p.catch(() => { if (va === plato) pintar(); });
    pintarTodo(); if (!estaba) setTimeout(alistar, 1500);
  }
  const repite = () => !!O.repite && !c.hablaLuego() && !(plato && plato.m && plato.m.e);
  /** Cambió el botón de la voz o lo que pasa al terminar la canción. */
  function alDia() { if (plato) plato.a.loop = repite(); pintar(); }
  /** La próxima se va cargando en el plato libre, para que entre sin espera. */
  function alistar() {
    if (!ctx || !plato) return; const libre = plato === A ? B : A, m = lista[i + 1]; if (!m || !libre.a.paused) return;
    const u = fuente(m); if (libre.src !== u) { libre.src = u; libre.a.src = u; }
  }
  function alternar() {
    if (suena() && !bajando) { const p = plato; clearTimeout(p.t); rampa(p.g, 0, 0.12); p.t = setTimeout(() => p.a.pause(), 140); return; }
    if (plato && plato.m && plato.m === lista[i] && !plato.a.ended && !plato.a.error) { motor(); c.empieza(plato.m); clearTimeout(plato.t); bajando = false; rampa(plato.g, 1, 0.15); const p = plato.a.play(); if (p) p.catch(() => {}); pintar(); return; }
    tocar(Math.max(i, 0));
  }
  function bajarYParar() {
    if (!suena() || bajando) return; const p = plato; bajando = true; clearTimeout(p.t); rampa(p.g, 0, BAJADA);
    p.t = setTimeout(() => { p.a.pause(); p.m = null; bajando = false; if (lista[i + 1]) i++; barrer(); pintarTodo(); c.sinMusica(); }, BAJADA * 1000 + 60); pintar();
  }
  function acabo() { if (sigueSola()) { tocar(i + 1); return; } plato.m = null; if (lista[i + 1]) i++; else acabada = true; barrer(); pintarTodo(); c.sinMusica(); }
  function fallo(p) {
    const m = p.m; p.m = null; p.src = ''; aviso = '«' + m.t + '» no se pudo tocar.'; avisoHasta = Date.now() + 6000;
    if (m.id) sesion(); if (m.e) { c.noSono(m); const para = c.hablaLuego() || m.e === 2 || c.hablando(); if (lista[i + 1]) i++; barrer(); pintarTodo(); if (para || O.sola === false || !lista[i]) { c.sinMusica(); return; } setTimeout(() => { if (!suena()) tocar(i); }, 900); return; }
    pintarTodo(); if (c.hablaLuego()) { c.sinMusica(); return; } if (O.sola === false) return;
    setTimeout(() => { if (suena()) return; const k = bib.e === 'cerrada' ? lista.findIndex((x, j) => j > i && !x.id) : i + 1; if (k > 0 && lista[k]) tocar(k); }, 900);   // sin la sesión del panel, las de este equipo sí suenan
  }
  let aviso = '', avisoHasta = 0;
  /** Se acabó el programa: nada queda sonando. */
  function callar() { pararPre(); sinCortinas(); if (suena()) { clearTimeout(plato.t); bajando = false; rampa(plato.g, 0, 0.2); const p = plato; p.t = setTimeout(() => p.a.pause(), 230); } if (tocaSep) { tocaSep = 0; sep.a.pause(); pintarPads(); } }

  /** Lo llama la cabina diez veces por segundo: la música baja con la voz y con los separadores. */
  let tapada = false, conVoz = false;
  function nivelar(voz) {
    conVoz = voz; if (!ctx) return; const q = Math.min(voz && O.baja !== false ? 0.18 : 1, tocaSep ? 0.3 : 1, tapada ? 0.3 : 1);
    if (q !== nivel) { agacha.gain.setTargetAtTime(q, ctx.currentTime, q < nivel ? (tapada ? 0.03 : 0.09) : 0.5); nivel = q; }
    const s = vol(O.volSep, 80) * (voz && O.baja !== false ? 0.5 : 1); if (s !== nivelSep) { ganSep.gain.setTargetAtTime(s, ctx.currentTime, 0.1); nivelSep = s; }
  }
  let nivelSep = -1;
  /** Un efecto está sonando: la música se hace a un lado en ese mismo momento, para que se oiga. */
  const agachar = (si) => { if (tapada !== si) { tapada = si; nivelar(conVoz); } };
  /** Entra un fondo: la canción se va bajando y queda en pausa donde iba. */
  function hacerSitio() { if (!suena() || bajando) return; const p = plato; bajando = true; clearTimeout(p.t); rampa(p.g, 0, 1.3); p.t = setTimeout(() => { p.a.pause(); bajando = false; pintar(); c.sinMusica(); }, 1360); pintar(); }
  /** La canción que está sonando se frena como un disco y se para. Dice si había una. */
  function frenar() {
    if (!suena() || bajando) return false; const p = plato, a = p.a, t0 = performance.now(), D = 1500; bajando = true; clearTimeout(p.t); const tono = (si) => { a.preservesPitch = a.webkitPreservesPitch = a.mozPreservesPitch = si; }; tono(false);
    const t = ctx.currentTime, x = p.g.gain; x.cancelScheduledValues(t); x.setValueAtTime(x.value, t); x.setValueAtTime(1, t + D / 1000 - 0.35); x.linearRampToValueAtTime(0, t + D / 1000);
    const va = setInterval(() => { const u = (performance.now() - t0) / D; if (u < 1 && plato === p && bajando) { try { a.playbackRate = Math.max(0.07, Math.pow(1 - u, 1.25)); } catch (e) {} return; }
      clearInterval(va); try { a.playbackRate = 1; } catch (e) {} tono(true); if (u < 1) return; a.pause(); p.m = null; bajando = false; if (lista[i + 1]) i++; barrer(); pintarTodo(); c.sinMusica(); }, 16);
    pintar(); return true;
  }

  /** Él no está y no se oye nada: sigue su música, la que estaba en pausa o la próxima. Devuelve cuál, o nada si ya no le quedan. */
  function seguirla() { const m = lista[i]; if (suena() && !bajando) return m; if (!m || acabada || (m.id && bib.e === 'cerrada')) return null; alternar(); return m; }
  const otra = () => { if (lista[i + 1]) tocar(i + 1); };

  /* ---------------- la entrada (1) y la despedida (2) del programa: entran ya, suenan una vez y no se quedan en la fila ---------------- */
  let vigia = 0;
  function cortina(m, e) {
    motor(); sinCortinas(); const n = acabada || (suena() && !bajando) ? i + 1 : Math.max(i, 0), yo = Object.assign({}, m, { e }); lista.splice(n, 0, yo); tocar(n);
    clearTimeout(vigia); vigia = setTimeout(() => { if (plato && plato.m === yo && plato.a.currentTime < 0.3) { const p = plato; p.a.pause(); fallo(p); } }, 7000);   // no arrancó (internet lento): que nadie se quede callado esperándola
  }
  const sinCortinas = () => { for (let n = lista.length - 1; n >= 0; n--) if (lista[n].e) quitar(n); };
  /** Las que ya sonaron, fuera de la fila. */
  function barrer() {
    const yo = lista[i], sobra = lista.filter((m) => m.e && !(plato && plato.m === m)); if (!sobra.length) return;
    sobra.forEach((m) => lista.splice(lista.indexOf(m), 1)); i = lista.includes(yo) ? lista.indexOf(yo) : Math.min(i, lista.length - 1); if (!lista.length) acabada = false;
  }
  /** Se bajan antes de que hagan falta: así entran en su momento aunque el internet vaya lento o se cierre la sesión del panel. */
  const traer = (l) => l.forEach((m) => { if (m && m.id) bajar(m); });

  /* ---------------- la fila ---------------- */
  const guardable = () => lista.filter((m) => m.id && !m.e).slice(0, 80).map(({ id, t, a, s, art }) => ({ id, t, a, s, art })), guardar = () => { O.fila = guardable(); recordar(); };
  /** La de un programa guardado, en lugar de la que había. */
  function ponerFila(l) { for (let n = lista.length - 1; n >= 0; n--) quitar(n); l.forEach((m) => lista.push(Object.assign({}, m))); i = lista.length ? 0 : -1; acabada = false; guardar(); alistar(); pintarTodo(); }
  function agregar(m) {
    lista.push(m); if (i < 0) i = 0; else if (acabada && !suena()) { i = lista.length - 1; acabada = false; }
    guardar(); alistar(); pintarTodo();
  }
  function deEquipo(archivos) {
    for (const f of archivos) {
      if (f.type && !/^(audio|video)\//.test(f.type)) continue;
      const m = { f, t: limpiarTitulo(f.name.replace(/\.[^.]+$/, '')) || f.name, a: 'De este equipo', s: 0 }, a = new Audio();
      a.preload = 'metadata'; a.onloadedmetadata = () => { if (isFinite(a.duration)) { m.s = a.duration; pintarTodo(); } a.removeAttribute('src'); }; a.src = fuente(m); agregar(m);
    }
  }
  function quitar(n) {
    const m = lista[n]; if (!m) return;
    if (plato && plato.m === m) { const p = plato; clearTimeout(p.t); bajando = false; rampa(p.g, 0, 0.3); p.m = null; p.t = setTimeout(() => { p.a.pause(); if (!suena()) c.sinMusica(); }, 320); }
    lista.splice(n, 1); if (m.u) setTimeout(() => URL.revokeObjectURL(m.u), 800);
    if (n < i || i >= lista.length) i = lista.length ? Math.max(i - 1, 0) : -1; guardar(); pintarTodo();
  }
  function mover(de, a) { if (a < 0 || a >= lista.length || a === de) return; const yo = lista[i], [m] = lista.splice(de, 1); lista.splice(a, 0, m); i = lista.indexOf(yo); guardar(); alistar(); pintarFila(); }

  /** «Que siga»: la pone justo después de la que suena, sin tocar lo que está al aire. */
  const siga = (n) => mover(n, n < i ? i : i + 1);

  const deQue = (m) => (m.e === 1 ? 'Tu entrada' : m.e ? 'Tu despedida' : m.a); let arrastra = false;
  function arrastrar(ev, li, de) {
    if (ev.button) return; ev.preventDefault(); const mango = ev.currentTarget, todos = [...$('lista').children], alto = todos.length > 1 ? Math.abs(todos[1].offsetTop - todos[0].offsetTop) : li.offsetHeight, y0 = ev.clientY; let a = de;
    arrastra = true; try { mango.setPointerCapture(ev.pointerId); } catch (e) {} li.classList.add('cb-lleva');
    const mueve = (e) => {
      const dy = e.clientY - y0; li.style.transform = `translateY(${dy}px)`; a = Math.max(0, Math.min(todos.length - 1, de + Math.round(dy / alto)));
      todos.forEach((h, k) => { if (h !== li) h.style.transform = k > de && k <= a ? `translateY(${-alto}px)` : k < de && k >= a ? `translateY(${alto}px)` : ''; });
    };
    const suelta = () => { mango.removeEventListener('pointermove', mueve); arrastra = false; if (a !== de) mover(de, a); else pintarFila(); };
    mango.addEventListener('pointermove', mueve); mango.addEventListener('pointerup', suelta, { once: true }); mango.addEventListener('pointercancel', suelta, { once: true });
  }

  function pintarFila() {
    if (arrastra) return; const ol = $('lista'); ol.textContent = '';
    lista.forEach((m, n) => {
      const li = hacer('li', n === i ? 'on' : n < i ? 'ya' : ''), mango = hacer('button', 'cb-mango'), b = hacer('button', 'cb-cancion'), x = hacer('button', 'cb-x'), s = hacer('span'), q = n === i ? 'Ahora' : n === i + 1 ? 'Sigue' : '';
      mango.innerHTML = I.mango; mango.setAttribute('aria-label', 'Mover «' + m.t + '»: arrastra, o usa las flechas'); mango.onpointerdown = (e) => arrastrar(e, li, n);
      mango.onkeydown = (e) => { const d = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0; if (!d) return; e.preventDefault(); mover(n, n + d); const h = ol.children[Math.max(0, Math.min(lista.length - 1, n + d))]; if (h) h.firstChild.focus(); };
      const de = hacer('small', '', [deQue(m), m.s ? corto(m.s) : ''].filter(Boolean).join(' · ')); if (q) de.prepend(hacer('em', '', q)); s.append(hacer('b', '', m.t), de); b.append(s); b.setAttribute('aria-label', 'Tocar ya «' + m.t + '»'); b.onclick = () => tocar(n);
      x.innerHTML = I.quitar; x.setAttribute('aria-label', 'Quitar «' + m.t + '» de la fila'); x.onclick = () => { if (m.e === 2) c.sigue(); quitar(n); };
      li.append(mango, b); if (!q && lista.length > 2) { const g = hacer('button', 'cb-luego-b', 'Que siga'); g.setAttribute('aria-label', 'Que «' + m.t + '» sea la que sigue'); g.onclick = () => siga(n); li.append(g); } li.append(x); ol.appendChild(li);
    });
    const total = lista.reduce((t, m) => t + (m.s || 0), 0); $('m-cabeza').hidden = !lista.length; poner($('m-total'), varias(lista.length) + (total ? ' · ' + largo(total) : ''));
  }
  /** Lo que puso desde este equipo se va al cerrar la Cabina: se ofrece guardarlo en la radio. Al aire no se sube nada: le quitaría internet a su voz. */
  function pintarGuarda() {
    const solas = lista.filter((m) => m.f && !m.id), g = $('m-guarda'); g.hidden = !solas.length || c.alAire(); if (g.hidden) return;
    poner(g.firstChild, solas.length === 1 ? '«' + solas[0].t + '» es solo de este equipo: se va al cerrar la Cabina.' : solas.length + ' canciones son solo de este equipo: se van al cerrar la Cabina.'); g.lastChild.onclick = () => c.almacen().guardar(solas.map((m) => m.f), (h) => { solas.forEach((m) => { const r = h.get(m.f); if (r) Object.assign(m, { id: r.id, t: r.t, a: r.a }); }); guardar(); pintarTodo(); });
  }
  function pintar() {
    pintarGuarda(); const m = lista[i], va = suena(), n = lista[i + 1]; $('mini').hidden = !m || !(va || c.alAire()); $('plato').hidden = !m; $('m-vacia').hidden = !!m; if (!m) return;
    poner($('m-que'), m.t); poner($('m-quien'), Date.now() < avisoHasta ? aviso : va && plato.espera ? 'Cargando…' : bajando ? 'Bajando…' : deQue(m) || 'De la radio');
    const f = $('m-foto'), foto = m.art || '/static/img/generic_song.jpg'; if (f.dataset.de !== foto) { f.dataset.de = foto; f.src = foto; }
    const b = $('m-play'), si = va && !bajando; if (b.dataset.va !== String(si)) { b.dataset.va = String(si); b.firstChild.innerHTML = si ? I.pausa : I.play; poner(b.lastChild, si ? 'Pausa' : 'Tocar'); }
    $('m-sigue').disabled = !lista[i + 1]; $('m-parar').disabled = !si; $('m-repite').setAttribute('aria-pressed', String(!!O.repite));
    const luego = c.despide() ? 'Al terminar se cierra tu programa' : c.hablaLuego() ? 'Al terminar se abre tu micrófono' : O.repite && !m.e ? 'Se repite hasta que la pares' : !n ? 'No hay otra después' : O.sola === false || paraAqui() ? 'Al terminar se detiene. Después: ' + n.t : 'Sigue: ' + n.t; poner($('m-luego'), luego);
    const mb = $('mini-play'); if (mb.dataset.va !== String(si)) { mb.dataset.va = String(si); mb.innerHTML = si ? I.pausa : I.play; mb.setAttribute('aria-label', si ? 'Pausar la música' : 'Tocar la música'); } $('mini-otra').disabled = !n; poner($('mini-que'), m.t); miniLuego = luego;
    tiempo();
  }
  const pintarTodo = () => { pintarFila(); pintar(); };
  let mueveAvance = false, miniLuego = '';
  /** Los segundos que le quedan a la canción que suena (0 si no suena ninguna). */
  const queda = () => (suena() && isFinite(plato.a.duration) ? Math.max(0, plato.a.duration - plato.a.currentTime) : 0);
  function tiempo() {
    const m = lista[i]; if (m) {
      const a = plato && plato.m === m ? plato.a : null, d = a && isFinite(a.duration) && a.duration ? a.duration : m.s || 0, v = a ? a.currentTime : 0, q = $('m-avance');
      if (!mueveAvance) { q.value = d ? Math.round(v / d * 1000) : 0; poner($('m-va'), corto(v)); poner($('m-falta'), '-' + corto(d - v)); } q.disabled = !a; poner($('mini-luego'), (suena() ? 'Quedan ' + corto(d - v) : 'En pausa') + ' · ' + miniLuego);
      $('m-falta').dataset.tono = suena() && !O.repite && d - v < 20 ? 'ojo' : '';
    }
    if (tocaSep) { const b = $('pads').querySelector('[aria-pressed=true]'), a = sep.a; if (b && a.duration) { b.querySelector('i').style.transform = `scaleX(${a.currentTime / a.duration})`; poner(b.querySelector('small'), 'Quedan ' + Math.ceil(a.duration - a.currentTime) + ' s'); } }
  }
  setInterval(tiempo, 250);

  /* ---------------- los separadores ---------------- */
  const guardados = new Map();   // ya bajados: suenan en el mismo momento del toque
  const pads = () => (O.sep || []).slice(0, TOPE_SEP);
  function pintarPads() {
    const g = $('pads'), l = pads(); g.textContent = '';
    l.forEach((m, n) => {
      const b = hacer('button', 'cb-pad'); b.dataset.k = m.k || ''; b.setAttribute('aria-pressed', String(tocaSep === m.id));
      b.append(hacer('i'), hacer('b', '', m.t), hacer('small', '', [m.a, m.s ? Math.round(m.s) + ' s' : ''].filter(Boolean).join(' · '))); if (n < 9 && !movil) b.append(hacer('kbd', '', String(n + 1)));
      b.onclick = () => disparar(m); g.appendChild(b);
    });
    $('s-volumen').hidden = !l.length;
    poner($('s-nota'), l.length ? 'Toca uno y suena encima de la música. Tócalo otra vez para pararlo.' : bib.e === 'cerrada' ? 'Entra al panel en este navegador para traer los separadores de la radio.' : bib.e === 'lista' ? 'Elige los que quieras tener a mano.' : bib.e === 'error' ? 'No se pudieron traer. Toca «Elegir» para intentar otra vez.' : 'Trayendo los separadores de la radio…');
  }
  function disparar(m) {
    motor(); clearTimeout(sep.t);
    if (tocaSep === m.id) { tocaSep = 0; rampa(sep.g, 0, 0.25); sep.t = setTimeout(() => sep.a.pause(), 270); pintarPads(); return; }
    c.anota('separador', { t: m.t }); tocaSep = m.id; sep.g.gain.cancelScheduledValues(0); sep.g.gain.value = 1; sep.src = guardados.get(m.id) || fuente(m); sep.a.src = sep.src;
    const p = sep.a.play(); if (p) p.catch(() => {}); pintarPads(); setTimeout(precargar, 400);
  }
  let precarga = false; const vienen = new Set();
  async function bajar(m) { if (guardados.has(m.id) || vienen.has(m.id)) return; vienen.add(m.id); try { const r = await fetch(API + 'file/' + m.id + '/play'); if (r.ok) guardados.set(m.id, URL.createObjectURL(await r.blob())); } catch (e) {} vienen.delete(m.id); }
  async function precargar() {
    if (precarga || bib.e !== 'lista') return; precarga = true;
    for (const m of pads()) await bajar(m);
    precarga = false;
  }

  /* ---------------- las canciones que ya están en la radio ---------------- */
  const bib = { e: 'nada', todas: [], grupos: [], p: null };
  const pide = async (r) => { const x = await fetch(API + r, { headers: { Accept: 'application/json' } }); if (x.status === 401 || x.status === 403) throw Object.assign(new Error('sesión'), { cerrada: true }); if (!x.ok) throw new Error(String(x.status)); return x.json(); };
  const deSeparador = (t) => { const m = /^(.+?)\s*-\s*(.+?)\s*\((.+)\)$/.exec(t || ''); if (!m) return { t: limpiarTitulo(t) || 'Separador', a: '', k: '' }; const q = plano(m[2]); return { t: conTildes(m[3]), a: conTildes(m[1]), k: /fuego/.test(q) ? 'fuego' : /adorac/.test(q) ? 'adoracion' : /alabanza/.test(q) ? 'alabanza' : '' }; };
  function cargar() {
    if (bib.e === 'cargando' || bib.e === 'lista') return bib.p;
    bib.e = 'cargando'; pintarBib();
    return (bib.p = Promise.all([pide('files'), pide('playlists').catch(() => [])]).then(([f, l]) => {
      const vivas = new Set(l.filter((x) => x.is_enabled && x.description !== MARCA).map((x) => x.id)), orden = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });
      bib.todas = (Array.isArray(f) ? f : f.rows || []).map((x) => {
        const g = [...new Set((x.playlists || []).filter((p) => !vivas.size || vivas.has(p.id)).map((p) => grupoDe(p.name)).concat(/^10_programas\//i.test(x.path || '') ? ['Mis grabaciones'] : []))], propia = /^10_programas\//i.test(x.path || ''), mia = propia && (nombreDirecto(x.title) || x.title), s = g.includes('Separadores') ? deSeparador(x.title) : null;
        const t = mia || (s ? s.t : limpiarTitulo(x.title)) || String(x.path || '').split('/').pop().replace(/\.[^.]+$/, ''), a = mia ? (nombreDirecto(x.title) ? 'En vivo' : x.artist || 'Tuyo') : s ? s.a : limpiarTitulo(x.artist) || '';
        return { id: x.id, t, a, s: x.length || 0, art: x.art ? String(x.art).replace(/^https?:\/\/[^/]+/, '') : '', g, k: s ? s.k : '', n: s ? x.artist || '' : t, q: plano([t, a, x.title, x.artist, x.album].concat(g).join(' ')) };
      }).sort((p, q) => orden.compare(p.n, q.n));
      const cuantas = new Map(); bib.todas.forEach((m) => m.g.forEach((g) => cuantas.set(g, (cuantas.get(g) || 0) + 1)));
      bib.grupos = GRUPOS.map((x) => x[1]).filter((g) => cuantas.has(g)).concat([...cuantas.keys()].filter((g) => !GRUPOS.some((x) => x[1] === g))).map((g) => [g, cuantas.get(g)]);
      bib.e = 'lista'; if (!O.sep) { O.sep = bib.todas.filter((m) => m.g.includes('Separadores')).slice(0, 8).map(pad); recordar(); }
    }).catch((e) => { bib.e = e.cerrada ? 'cerrada' : 'error'; }).then(() => { pintarBib(); pintarPads(); }));
  }
  /* Lo que llega de «Mis programas»: a la fila, a los separadores, o que ya no está. */
  const meter = (m) => agregar({ id: m.id, t: m.t, a: m.a, s: m.s }), tieneSep = (id) => pads().some((x) => x.id === id), hayHueco = () => pads().length < TOPE_SEP;
  const quitarSep = (id) => { O.sep = pads().filter((x) => x.id !== id); recordar(); pintarPads(); };
  function ponerSep(m) { if (!O.sep && bib.e !== 'error' && bib.e !== 'cerrada') { Promise.resolve(cargar()).then(() => { O.sep = O.sep || []; ponerSep(m); }); return true; } if (tieneSep(m.id)) return true; if (!hayHueco()) return false; O.sep = pads().concat([pad(m)]); recordar(); pintarPads(); precargar(); return true; }
  const refrescar = () => { if (bib.e === 'lista') { bib.e = 'nada'; cargar(); } };
  function renombrar(id, t) { [...lista, ...pads()].forEach((m) => { if (m.id === id) m.t = t; }); guardar(); pintarTodo(); pintarPads(); refrescar(); c.renombrada(id, t); }
  function olvidar(q) { const ids = [].concat(q); O.sep = pads().filter((x) => !ids.includes(x.id)); recordar(); pintarPads(); for (let n = lista.length - 1; n >= 0; n--) if (ids.includes(lista[n].id)) quitar(n); refrescar(); c.olvidadas(ids); }
  /** Algo de la radio no se dejó tocar: ¿se cerró la sesión del panel? */
  function sesion() { pide('playlists').catch((e) => { if (!e.cerrada) return; const ya = bib.e === 'cerrada'; bib.e = 'cerrada'; pintarPads(); if (!c.alAire()) abrir('fila'); else if (!ya) c.cerrada(); }); }
  const otraVez = () => { if (bib.e === 'cerrada' || bib.e === 'error') { bib.e = 'nada'; cargar(); } };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && bib.e === 'cerrada') otraVez(); });   // vuelve de entrar al panel

  const pad = ({ id, t, a, s, k }) => ({ id, t, a, s, k });
  const conTeclado = () => { try { return document.activeElement.matches('button:focus-visible, a:focus-visible'); } catch (e) { return false; } };
  let modo = 'fila', grupo = '', texto = '', tope = 80, foco = null, una = null;
  /** Una sola, para la entrada o la despedida: la que toca es la que queda. */
  function elegir(titulo, id, fn) { una = { titulo, id, fn }; abrir('una'); }
  function abrir(m) {
    modo = m; grupo = m === 'fila' ? '' : 'Separadores'; texto = ''; tope = 80; $('busca').value = ''; if ($('bib').hidden) { foco = conTeclado() ? document.activeElement : null; c.atras.abrir(cerrar); } $('bib-alm').hidden = m === 'sep';
    poner($('bib-t'), m === 'sep' ? 'Elige tus separadores' : m === 'una' ? una.titulo : 'Canciones de la radio'); $('bib-borra').hidden = m === 'una'; poner($('bib-listo'), m === 'una' ? 'Dejarla como está' : 'Listo'); $('bib').hidden = false; c.tapar(true); $('canciones').scrollTop = 0;
    otraVez(); cargar(); pintarBib(); (movil ? $('bib-x') : $('busca')).focus({ preventScroll: true });
  }
  function cerrar() {
    if ($('bib').hidden) return; pararPre(); $('bib').hidden = true; c.tapar(false); c.atras.cerrar(cerrar); if (foco) foco.focus({ preventScroll: true }); else if (document.activeElement) document.activeElement.blur();
  }

  const esta = (m) => (modo === 'una' ? m.id === una.id : modo === 'sep' ? pads().some((x) => x.id === m.id) : lista.some((x) => x.id === m.id));
  function senalar(li, m) { const si = esta(m); li.classList.toggle('on', si); const s = li.querySelector('.cb-signo'); s.innerHTML = si ? I.bien : I.mas; li.querySelector('.cb-cancion').setAttribute('aria-label', (modo === 'una' ? (si ? 'Dejar ' : 'Elegir ') : modo === 'sep' ? (si ? 'Quitar ' : 'Poner ') : 'Agregar a la fila ') + '«' + m.t + '»'); }
  function renglon(m) {
    const li = hacer('li'), oir = hacer('button', 'cb-redondo cb-oir'), b = hacer('button', 'cb-cancion'), s = hacer('span');
    li.dataset.id = m.id; oir.innerHTML = oyendo(m.id) ? I.pausa : I.play; oir.setAttribute('aria-label', 'Oír antes «' + m.t + '», solo tú'); oir.onclick = () => preoir(m);
    s.append(hacer('b', '', m.t), hacer('small', '', [m.a, corto(m.s)].filter(Boolean).join(' · '))); b.append(s, hacer('i', 'cb-signo'));
    b.onclick = () => {
      if (modo === 'una') { const fn = una.fn; cerrar(); fn({ id: m.id, t: m.t, a: m.a, s: m.s, art: m.art }); return; }
      if (modo === 'fila') agregar({ id: m.id, t: m.t, a: m.a, s: m.s, art: m.art });
      else if (esta(m)) { O.sep = pads().filter((x) => x.id !== m.id); recordar(); pintarPads(); }
      else if (pads().length >= TOPE_SEP) { poner($('bib-cuenta'), `Caben ${TOPE_SEP}: quita uno para poner otro.`); return; }
      else { O.sep = pads().concat([pad(m)]); recordar(); pintarPads(); precargar(); }
      senalar(li, m); contar();
    };
    li.append(oir, b); senalar(li, m); return li;
  }
  function contar() {
    const n = lista.length, t = lista.reduce((x, m) => x + (m.s || 0), 0);
    poner($('bib-cuenta'), bib.e !== 'lista' ? '' : modo === 'una' ? 'Toca la que quieras. Con ▶ la oyes antes, solo tú.' : modo === 'sep' ? pads().length + ' de ' + TOPE_SEP + ' a mano' : n ? 'En tu fila: ' + varias(n) + ' · ' + largo(t) : 'Toca una canción para agregarla');
  }
  function pintarBib() {
    if ($('bib').hidden) return; const ul = $('canciones'), d = $('bib-dice'), g = $('grupos'), lista = bib.e === 'lista'; ul.textContent = ''; d.textContent = ''; g.textContent = '';
    $('busca').disabled = !lista; contar();
    if (!lista) {
      const p = hacer('p', '', bib.e === 'cerrada' ? 'Para usar las canciones que ya están en la radio, entra una vez al panel en este navegador. La cabina queda abierta: al volver, aparecen aquí.' : bib.e === 'error' ? 'No se pudo traer la lista. Revisa el internet y vuelve a intentar.' : 'Trayendo las canciones de la radio…'); d.appendChild(p);
      if (bib.e === 'cerrada') { const a = hacer('a', 'cb-fuerte', 'Entrar al panel'); a.href = '/login'; a.target = '_blank'; a.rel = 'noopener'; d.appendChild(a); }
      if (bib.e !== 'cargando') { const b = hacer('button', 'cb-suave', bib.e === 'cerrada' ? 'Ya entré' : 'Intentar otra vez'); b.onclick = () => { otraVez(); }; d.appendChild(b); }
      return;
    }
    if (modo === 'una' && grupo === 'Separadores' && !bib.grupos.some((x) => x[0] === grupo)) grupo = '';   // esta radio no tiene separadores
    [['', bib.todas.length]].concat(bib.grupos).forEach(([n, q]) => { const b = hacer('button', '', (n || 'Todas') + ' ' + q); b.setAttribute('aria-pressed', String(n === grupo)); b.onclick = () => { grupo = n; tope = 80; pintarBib(); ul.scrollTop = 0; }; g.appendChild(b); });
    const buscados = plano(texto).split(/\s+/).filter(Boolean), l = bib.todas.filter((m) => (!grupo || m.g.includes(grupo)) && buscados.every((x) => m.q.includes(x)));
    if (!l.length) d.appendChild(hacer('p', '', texto ? `No encuentro «${texto}»${grupo ? ' en ' + grupo : ''}. Prueba con otra palabra.` : 'No hay canciones aquí.'));
    l.slice(0, tope).forEach((m) => ul.appendChild(renglon(m))); ul.dataset.hay = String(l.length > tope);
  }
  $('canciones').addEventListener('scroll', (e) => { const u = e.currentTarget; if (u.dataset.hay === 'true' && u.scrollTop + u.clientHeight > u.scrollHeight - 500) { const y = u.scrollTop; tope += 80; pintarBib(); u.scrollTop = y; } }, { passive: true });

  function pintarOye() { $('canciones').querySelectorAll('li').forEach((li) => { const si = oyendo(li.dataset.id); li.firstChild.innerHTML = si ? I.pausa : I.play; li.firstChild.classList.toggle('on', si); }); }
  const oyendo = (id) => c.oir().es('c' + id) && c.oir().suena();
  function preoir(m) { const o = c.oir(); if (oyendo(m.id)) { o.parar(); return; } o.tocar({ k: 'c' + m.id, t: m.t, a: m.a, foto: m.art, u: fuente(m), s: m.s }); poner($('bib-cuenta'), c.sinFonos() ? 'Suena en tu equipo. Sin audífonos, silencia antes tu micrófono.' : 'Oyes «' + m.t + '». Esto no sale al aire.'); }
  /** Solo las canciones: la radio o un programa que esté oyendo siguen. */
  function pararPre() { const o = c.oir(), k = o.va(); if (k && k.k[0] === 'c') o.parar(); }
  /** Cambió lo que está oyendo. */
  function oido() { if ($('bib').hidden) return; const k = c.oir().va(); pintarOye(); if (!k || k.k[0] !== 'c') contar(); }

  /* ---------------- los toques ---------------- */
  $('m-vol').value = O.volMus == null ? 60 : O.volMus; $('s-vol').value = O.volSep == null ? 80 : O.volSep; $('m-baja').checked = O.baja !== false; $('m-sola').checked = O.sola !== false;
  $('m-play').onclick = alternar; $('m-sigue').onclick = () => tocar(i + 1); $('m-parar').onclick = bajarYParar;
  $('m-repite').onclick = () => { O.repite = !O.repite; recordar(); alDia(); };
  $('mini-play').onclick = alternar; $('mini-otra').onclick = () => tocar(i + 1); $('mini-ver').onclick = () => c.ver('musica');
  $('m-vol').oninput = (e) => { O.volMus = Number(e.target.value); recordar(); if (ctx) ganMus.gain.setTargetAtTime(O.volMus / 100, ctx.currentTime, 0.03); };
  $('s-vol').oninput = (e) => { O.volSep = Number(e.target.value); recordar(); };
  $('m-baja').onchange = (e) => { O.baja = e.target.checked; recordar(); }; $('m-sola').onchange = (e) => { O.sola = e.target.checked; recordar(); pintar(); };
  $('m-avance').oninput = (e) => { const a = plato && plato.a; if (!a || !isFinite(a.duration)) return; mueveAvance = true; const v = Number(e.target.value) / 1000 * a.duration; poner($('m-va'), corto(v)); poner($('m-falta'), '-' + corto(a.duration - v)); };
  $('m-avance').onchange = (e) => { const a = plato && plato.a; mueveAvance = false; if (a && isFinite(a.duration)) a.currentTime = Math.min(Number(e.target.value) / 1000 * a.duration, a.duration - 1); };
  $('m-vaciar').onclick = () => { const p = suena() ? plato.m : null; for (let n = lista.length - 1; n >= 0; n--) if (lista[n] !== p) quitar(n); if (!p) { i = -1; pintarTodo(); } };
  $('m-radio').onclick = () => abrir('fila'); $('s-elige').onclick = () => abrir('sep');
  $('archivos').onchange = (e) => { deEquipo(e.target.files); e.target.value = ''; };
  $('bib-x').onclick = $('bib-listo').onclick = cerrar; $('bib-sube').onclick = () => { cerrar(); c.almacen().subir(); }; $('bib-borra').onclick = () => { cerrar(); c.almacen().ver(true); }; $('bib').addEventListener('click', (e) => { if (e.target.id === 'cb-bib') cerrar(); });
  let buscaT = 0; $('busca').oninput = (e) => { clearTimeout(buscaT); const v = e.target.value.trim(); buscaT = setTimeout(() => { texto = v; tope = 80; pintarBib(); $('canciones').scrollTop = 0; }, 120); };
  $('busca').onkeydown = (e) => { if (e.key === 'Enter') e.target.blur(); };
  $('m-foto').onerror = (e) => { const f = e.target; if (f.src.indexOf('generic_song') < 0) f.src = '/static/img/generic_song.jpg'; };

  /** Teclas en la computadora: Espacio toca o pausa; del 1 al 9, los separadores. */
  function tecla(e) {
    if (!$('bib').hidden) { if (e.key === 'Escape') { cerrar(); return true; } return false; }
    if (e.repeat && /^[ 1-9]$/.test(e.key)) { if (e.key === ' ' && conTeclado()) return false; e.preventDefault(); return true; }   // dejarla apretada no es tocar muchas veces
    if (e.key === ' ' && lista.length && !conTeclado()) { e.preventDefault(); if (document.activeElement) document.activeElement.blur(); alternar(); return true; }
    const n = /^[1-9]$/.test(e.key) ? pads()[Number(e.key) - 1] : null; if (n) { disparar(n); return true; } return false;
  }

  pintarTodo(); pintarPads(); setTimeout(cargar, 700);
  return { conectar, nivelar, agachar, hacerSitio, frenar, seguirla, otra, alternar, pausar, oido, callar, alDia, queda, precargar, tecla, cerrar, abierta: () => !$('bib').hidden,
    meter, cortina, sinCortinas, traer, elegir, ponerFila, fila: guardable, solas: () => lista.filter((m) => !m.id).length, ponerSep, quitarSep, tieneSep, hayHueco, refrescar, renombrar, olvidar, cancion: () => (suena() && !bajando ? plato.m : null), separador: () => tocaSep,
    _: () => ({ lista: lista.map((m) => m.t), e: lista.map((m) => m.e || 0), i, suena: suena(), bib: bib.e, todas: bib.todas.length, va: plato ? plato.a.currentTime : 0, nivel, guardados: guardados.size, plato: plato === A ? 'A' : plato === B ? 'B' : '' }) };
}
