/* ============================================================================
   LA RADIO · administrar la emisora sin salir de la Cabina (v36)
   Qué suena y qué viene, poner otra, la programación de la semana y sus listas de música. Todo usa la sesión del panel que ya está
   abierta en este navegador (programas.js: pide, enviar).
   Lo que hay que saber de la emisora (AzuraCast 0.24):
   · «Que siga» la pone delante de lo que viene, pero no de la que ya va en camino: esa suena igual aunque se quite de la fila.
     Varias de una vez suenan al revés de como se mandan, y más de 15 pueden perderse: por eso el tope.
   · Con alguien al aire nada de esto se oye, aunque la emisora conteste que sí: espera a que termine.
   · Una lista que interrumpe y no tiene horas cortaría la radio sin parar: al ponerla «todo el día» se le quita esa opción.
   · Reiniciar corta a todos. Solo se ofrece si la radio no suena, y nunca con él al aire.
   · Eliminar una canción la borra del disco de la radio: no hay papelera. Por eso son dos preguntas, y en la segunda hay que marcar
     que se entiende. Lo que graba la Cabina no está en el almacén: se borra en «Mis programas».
   ========================================================================== */
import { MARCA, DIAS, enRadio, deNumero, aNumero, minutos, hora12, largo, corto, simple, punto, filas, enLista, semana, sumar, toca, cuenta } from './programas.js';

const CARPETA = '11_Musica_subida', PROPIAS = '10_Programas/', TOPE_COLA = 15, CORTOS = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'], SUENA = /\.(mp3|m4a|aac|ogg|opus|flac|wav)$/i;
const TRAZO = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC = { salta: TRAZO('<path d="M6 5.5v13l10-6.5zM19 5.5v13"/>'), sube: TRAZO('<path d="M12 16V4.5M7 9l5-4.500L17 9M4.500 15.500V19h15v-3.500"/>'), ve: TRAZO('<path d="M9 5l7 7-7 7"/>') };

export const PARTE_RADIO = (I) => `
    <section class="cb-emi" id="cb-p-radio" aria-label="La radio">
      <div id="cb-emi-dice" role="status"></div>
      <div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-va">
        <h2>Suena en la radio<span id="cb-emi-n" hidden></span></h2>
        <p class="cb-emi-s"><b id="cb-emi-t"></b><small id="cb-emi-a"></small></p>
        <i class="cb-progreso" aria-hidden="true"><b id="cb-emi-pr"></b></i><p class="cb-emi-r"><small id="cb-emi-r1"></small><small id="cb-emi-r2"></small></p>
        <button type="button" class="cb-emi-oye" id="cb-emi-oye" aria-pressed="false"><i>${I.play}</i><span><b>Escuchar la radio</b><small></small></span></button>
        <label class="cb-volumen" id="cb-emi-vol" hidden>${I.bocina}<input type="range" min="0" max="100" step="2" aria-label="Volumen de la radio, solo para ti"></label>
        <p class="cb-nota" id="cb-emi-vivo" hidden></p>
        <div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-salta">${IC.salta}Saltar esta</button><button type="button" class="cb-fuerte" id="cb-emi-pon">${I.lupa}Poner otra</button></div>
      </div>
      <div class="cb-tarjeta cb-emi-viene"><h2>Lo que viene</h2><ul id="cb-emi-cola"></ul><button type="button" class="cb-enlace" id="cb-emi-ya">Ver lo que ya sonó</button></div>
      </div><div class="cb-emi-col">
      <div class="cb-tarjeta cb-emi-pro"><h2>Programación</h2><div class="cb-fichas" id="cb-emi-dias" role="group" aria-label="Qué día"></div><ul id="cb-emi-prog"></ul><p class="cb-nota" id="cb-emi-resto"></p></div>
      <div class="cb-emi-sub"><div class="cb-tarjeta cb-emi-alm"><h2>Almacén de música<span id="cb-emi-cu" hidden></span></h2><p class="cb-nota">Lo que la radio tiene guardado para sonar. Lo que añadas se queda en ella.</p>
        <div class="cb-dos"><button type="button" class="cb-fuerte" id="cb-emi-sube">${IC.sube}Añadir música</button><button type="button" class="cb-suave" id="cb-emi-guar">Ver o eliminar</button></div></div>
      <div class="cb-tarjeta cb-emi-lis"><h2>Tus listas de música</h2><ul id="cb-emi-l"></ul><div class="cb-dos"><button type="button" class="cb-suave" id="cb-emi-nueva">${I.mas}Crear una lista</button></div>
        <button type="button" class="cb-enlace" id="cb-emi-reinicia">¿La radio no suena?</button></div></div>
      </div>
      <input type="file" id="cb-emi-file" accept="audio/*,.mp3,.m4a,.ogg,.opus,.flac,.wav" multiple hidden>
    </section>`;
export const HOJAS_RADIO = (I) => `
  <div class="cb-hoja cb-grande cb-eh" id="cb-el" hidden role="dialog" aria-modal="true" aria-labelledby="cb-el-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-el-t"></h2><button type="button" class="cb-redondo" id="cb-el-x" aria-label="Cerrar">${I.quitar}</button></div>
    <div class="cb-el-c" id="cb-el-c"></div>
    <div class="cb-bib-pie"><p id="cb-el-dice" role="status"></p><button type="button" class="cb-suave" id="cb-el-des" hidden>Deshacer</button><button type="button" class="cb-fuerte" id="cb-el-ok">Listo</button></div>
  </div></div>
  <div class="cb-hoja cb-grande cb-eh" id="cb-eb" hidden role="dialog" aria-modal="true" aria-labelledby="cb-eb-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-eb-t"></h2><button type="button" class="cb-redondo" id="cb-eb-x" aria-label="Cerrar">${I.quitar}</button>
      <div class="cb-busca">${I.lupa}<input id="cb-eb-q" type="search" placeholder="Busca una canción o un cantante" aria-label="Buscar una canción o un cantante" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"></div>
      <div class="cb-fichas" id="cb-eb-g" role="group" aria-label="De qué lista"></div></div>
    <ul id="cb-eb-l"></ul>
    <div class="cb-bib-pie"><p id="cb-eb-dice" role="status"></p><button type="button" class="cb-suave" id="cb-eb-var" aria-pressed="false" hidden>Elegir varias</button><button type="button" class="cb-fuerte" id="cb-eb-ok">Listo</button></div>
  </div></div>`;

const llana = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), espera = (ms) => new Promise((ok) => setTimeout(ok, ms));
const cuantas = (n) => (n === 1 ? '1 canción' : n + ' canciones');
const revuelve = (l) => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };

/** c: lo que presta la Cabina (presta), y además pide, enviar, entrar, zona(), np(), hizo(que, frase, datos), yo() → { fase }, misProgramas(), seVe(), oir() → lo que se escucha aquí (oir.js), escuchar() → pone o quita la radio */
export function montarEmisora(c) {
  const { $, I, hoja, cerrarHoja, tapar, atras, pide, limpiarTitulo } = c, poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  const hacer = (e, clase, texto) => { const x = document.createElement(e); if (clase) x.className = clase; if (texto != null) x.textContent = texto; if (e === 'button') x.type = 'button'; return x; };
  const boton = (t, fn, clase) => { const b = hacer('button', clase || 'cb-suave', t); b.onclick = fn; return b; };
  let e = 'nada', cola = [], listas = [], todas = null, apagada = false, dia = 0, aviso = null, pasaT = 0, traida = 0, ocupado = false;

  /* ======================================================================
     LO QUE SABE LA EMISORA
     ====================================================================== */
  const cancion = (s) => { const t = limpiarTitulo(s && (s.title || s.text) || ''), a = limpiarTitulo(s && s.artist || ''); return { t: t || a || 'Sin nombre', a: t ? a : '' }; };
  const aCola = (x) => Object.assign(cancion(x.song), { id: (/queue\/(\d+)/.exec(x.links && x.links.self || '') || [])[1], va: !!x.sent_to_autodj, s: Number(x.duration) || 0, en: Number(x.played_at) || 0, de: x.playlist || '', pedida: !!x.is_request });
  const nuestra = (l) => String(l.description || '').startsWith(MARCA), deMusica = () => listas.filter((l) => !nuestra(l) && l.source !== 'remote_url');
  async function traer(todo) {
    if (e === 'cargando') return; const antes = e; if (e !== 'lista') { e = 'cargando'; pintar(); }
    try { const [q, l, s] = await Promise.all([pide('queue'), todo || !listas.length ? pide('playlists') : null, pide('status').catch(() => null)]); cola = filas(q).map(aCola); if (l) listas = filas(l); apagada = !!s && s.backendRunning === false; e = 'lista'; traida = Date.now(); }
    catch (x) { e = x.cerrada ? 'cerrada' : antes === 'lista' ? 'lista' : 'error'; }
    pintar();
  }
  /** Todas las canciones, una sola vez: con la misma respuesta se busca, se arman las listas y se sabe cuántas hay. */
  async function canciones(otra) { if (todas && !otra) return todas; todas = filas(await pide('files')).filter((x) => x.id && x.path).map((x) => { const q = cancion(x); return { id: x.id, path: x.path, t: q.t, a: q.a, s: Number(x.length) || 0, en: Number(x.uploaded_at || x.mtime) || 0, l: (x.playlists || []).map((y) => y.id), deCarpeta: (x.playlists || []).filter((y) => y.folder).map((y) => y.id), q: llana([x.title, x.artist, x.album].join(' ')) }; }).sort((x, y) => x.t.localeCompare(y.t, 'es')); return todas; }

  /** Un cambio en la emisora: avisa en la ventana que esté abierta y vuelve a mirar cómo quedó. */
  const di = (t, mal) => (enHoja() && !buscando ? alPieL : buscando ? alPie : dice)(t, mal);
  async function haz(fn) {
    if (ocupado) return false; ocupado = true; let bien = false; pintar();
    try { const r = await fn(); bien = true; if (r) di(r); } catch (x) { if (x.cerrada) { c.entrar(); di('Entra al panel de la radio y vuelve a intentar.', true); } else di(x.mia ? x.message : navigator.onLine === false ? 'Este equipo está sin internet.' : 'La radio no hizo el cambio. Intenta otra vez.', true); }
    ocupado = false; await traer(true); setTimeout(() => { if (!abierta()) traer(); }, 9000); return bien;
  }
  const mia = (t) => Object.assign(new Error(t), { mia: true });
  /** En el teléfono se cuenta en la barra de abajo, que siempre se ve; en la computadora, arriba de este espacio. */
  function dice(t, mal) { if (window.innerWidth < 900 || !c.seVe()) { c.contarle(t, !mal); return; } aviso = { t, mal }; clearTimeout(pasaT); pasaT = setTimeout(() => { aviso = null; pintar(); }, 12000); pintar(); }
  const lote = async (json) => { const r = await pide('files/batch', { method: 'PUT', json }); if (r && r.success === false) throw new Error((r.errors || []).join(' ')); return r; };

  /* ======================================================================
     PONER MÚSICA
     ====================================================================== */
  const vivo = () => { const n = c.np(); return c.yo().fase === 'aire' || c.yo().fase === 'volviendo' ? 'yo' : n && n.live && n.live.is_live ? n.live.streamer_name || 'otra persona' : ''; };
  const suenaAhora = () => { const n = c.np(); return n && n.now_playing ? Object.assign(cancion(n.now_playing.song), { de: n.now_playing.playlist || '', en: n.now_playing.played_at || 0, s: n.now_playing.duration || 0 }) : null; };
  const detras = () => { const v = cola.find((x) => x.va), a = suenaAhora(); return v ? '«' + v.t + '»' : a && !vivo() ? '«' + a.t + '»' : ''; };
  function queSiga(m) {
    return haz(async () => { const d = vivo(); await lote({ do: 'queue', files: [m.path] }); c.hizo('cola', 'Puso «' + m.t + '» para que siguiera en la radio', { t: m.t }); return d === 'yo' ? '«' + m.t + '» suena cuando termines tu programa.' : d ? '«' + m.t + '» suena cuando termine el programa en vivo.' : '«' + m.t + '» suena después de ' + (detras() || 'la que está sonando') + '.'; });
  }
  function yaMismo(m) {
    const a = suenaAhora(); hoja('¿Ponerla ya?', '<p></p>', [['No', cerrarHoja, '', true], ['Sí, ponerla ya', () => { cerrarHoja(); haz(async () => { await lote({ do: 'immediate', files: [m.path] }); c.hizo('puso', 'Puso «' + m.t + '» en la radio al momento', { t: m.t }); return '«' + m.t + '» entra en unos segundos.'; }); }, 'fuerte']]);
    $('hoja-c').firstChild.textContent = (a ? 'Se corta «' + a.t + '» para todos los oyentes' : 'Se corta lo que suena para todos los oyentes') + ' y empieza «' + m.t + '».';
  }
  function saltar() {
    const a = suenaAhora(); hoja('¿Saltar esta canción?', '<p></p>', [['Dejarla', cerrarHoja, '', true], ['Sí, saltarla', () => { cerrarHoja(); haz(async () => { await pide('backend/skip', { method: 'POST' }); c.hizo('salto', a ? 'Saltó «' + a.t + '»' : 'Saltó la canción que sonaba', a ? { t: a.t } : {}); return 'Listo: en unos segundos empieza la que sigue.'; }); }, 'fuerte']]);
    $('hoja-c').firstChild.textContent = 'Se corta' + (a ? ' «' + a.t + '»' : '') + ' para todos los oyentes y empieza ' + (cola[0] ? '«' + cola[0].t + '».' : 'la que sigue.');
  }
  const quitarDeLaFila = (x) => haz(async () => { await pide('queue/' + x.id, { method: 'DELETE' }); c.hizo('quito', 'Quitó «' + x.t + '» de lo que venía en la radio', { t: x.t }); return '«' + x.t + '» ya no viene.'; });
  /** Una lista por un rato: se ponen sus canciones en la fila, sin tocar horarios. Cuando se acaban, la radio sigue sola con lo suyo. */
  const unRato = (l, min) => haz(async () => {
    const de = (await canciones()).filter((x) => x.l.includes(l.id)); if (!de.length) throw mia('Esa lista todavía no tiene canciones.'); let va = l.order === 'sequential' ? de.slice().sort((x, y) => x.path.localeCompare(y.path)) : revuelve(de); const r = []; let s = 0;
    if (l.order === 'sequential') { const q = filas(await pide('playlist/' + l.id + '/queue').catch(() => [])).map((x) => de.find((y) => y.id === (x.id || (x.media && x.media.id)))).filter(Boolean); if (q.length) va = q; }
    for (const x of va) { if (r.length >= TOPE_COLA || s >= min * 60) break; if (r.length && s + x.s > min * 60 + 420) continue; r.push(x); s += x.s; }
    await lote({ do: 'queue', files: r.map((x) => x.path).reverse() }); c.hizo('cola', 'Puso «' + l.name + '» por ' + largo(s) + ' en la radio', { lista: l.name, n: r.length }); const d = vivo(); return '«' + l.name + '» suena ' + largo(s) + ' (' + cuantas(r.length) + '), ' + (d ? 'cuando termine el programa en vivo.' : 'después de ' + (detras() || 'la que está sonando') + '.');
  });

  /* ======================================================================
     LAS LISTAS
     ====================================================================== */
  const hasta = (n) => deNumero(n % 100 === 59 ? (n + 41) % 2400 : n), enPunto = (m) => hora12(Math.floor(m / 60) % 24, m % 60);   // «23:59» es hasta las doce
  const horarioDe = (x) => { const d = (x.days || []).map(Number).sort(), t = d.join(''); return (!d.length || d.length === 7 ? 'todos los días' : t === '12345' ? 'de lunes a viernes' : t === '67' ? 'sábados y domingos' : enLista(d.map((n) => (d.length > 2 ? CORTOS : DIAS)[n - 1]))) + ', ' + deNumero(x.start_time) + ' a ' + hasta(x.end_time); };
  const cuando = (l) => { const h = l.schedule_items || [], m = { once_per_x_songs: 'cada ' + cuantas(l.play_per_songs || 0), once_per_x_minutes: 'cada ' + l.play_per_minutes + ' minutos', once_per_hour: 'una vez por hora' }[l.type]; return [m, h.length ? horarioDe(h[0]) + (h.length > 1 ? ' y ' + (h.length - 1) + ' más' : '') : m ? '' : 'todo el día'].filter(Boolean).join(' · '); };
  /** Los ratos de ese día en que no toca ninguna lista: [[desde, hasta]…], en minutos. */
  function callada(ls, n) {
    const on = ls.filter((l) => l.is_enabled && !l.is_jingle && Number(l.num_songs) && /^(default|once_per_hour)$/.test(l.type || 'default')), r = []; if (on.some((l) => (l.type || 'default') === 'default' && !(l.schedule_items || []).length)) return [];
    on.forEach((l) => (l.schedule_items || []).forEach((x) => { const p = minutos(x.start_time), q = minutos(x.end_time); if (toca(x, n)) r.push(q > p ? [p, q + 1] : [p, 1440]); if (q <= p && toca(x, n - 1)) r.push([0, q + 1]); }));
    const h = []; let fin = 0; r.sort((x, y) => x[0] - y[0]).forEach(([p, q]) => { if (p - fin > 3) h.push([fin, p]); fin = Math.max(fin, q); }); if (1440 - fin > 3) h.push([fin, 1440]); return h;
  }
  const ratos = (h) => (h.some(([p, q]) => q - p > 1435) ? 'en todo el día' : enLista(h.slice(0, 4).map(([p, q]) => 'de ' + enPunto(p) + ' a ' + enPunto(q))));
  /** Antes de un cambio: si dejaría la radio en silencio a alguna hora, lo dice y pregunta. */
  function conCuidado(l, queda, seguir) {
    const hoy = cuenta(enRadio(c.zona()).d), luego = listas.filter((x) => x !== l || queda).map((x) => (x === l ? { ...l, ...queda } : x)); let h = []; for (let i = 0; i < 8 && !h.length; i++) { const v = callada(listas, hoy + i); h = callada(luego, hoy + i).filter(([p, q]) => !v.some(([x, y]) => x <= p && y >= q)); }
    if (!h.length) return seguir(); return new Promise((ok) => { hoja('La radio se quedaría en silencio', '<p></p>', [['Hacerlo igual', () => { cerrarHoja(); ok(seguir()); }], ['Dejarla como está', () => { cerrarHoja(); ok(false); }, 'fuerte']]); $('hoja-c').firstChild.textContent = punto('Con ese cambio no suena nada ' + ratos(h)); });
  }
  const encender = (l, si) => { const seguir = () => haz(async () => { await pide('playlist/' + l.id, { method: 'PUT', json: { is_enabled: si } }); c.hizo('lista', (si ? 'Encendió' : 'Apagó') + ' la lista «' + l.name + '»', { lista: l.name, si }); return si ? '«' + l.name + '» ya entra en la radio.' : '«' + l.name + '» ya no suena.'; });
    if (si && !Number(l.num_songs)) { di('Primero agrégale canciones.', true); return; } if (si) seguir(); else conCuidado(l, { is_enabled: false }, seguir); };
  const palanca = (l) => { const b = hacer('button', 'cb-emi-sw'); b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', String(!!l.is_enabled)); b.setAttribute('aria-label', '«' + l.name + '» encendida'); b.append(hacer('i')); b.disabled = ocupado; b.onclick = () => encender(l, !l.is_enabled); return b; };

  /* ---------------- la ventana de una lista ---------------- */
  let una = 0, hora = null, topeL = 60; const enHoja = () => !$('el').hidden, laUna = () => listas.find((l) => l.id === una);
  /** La última que quitó de la lista, para ponerla otra vez si fue sin querer. Otro cambio, o cerrar la lista, la olvida. */
  let quitada = null; $('el-des').onclick = () => { const q = quitada; if (!q) return; haz(async () => { await meter(q.l, [q.x], true); c.hizo('agrego', 'Devolvió «' + q.x.t + '» a la lista «' + q.l.name + '»', { t: q.x.t, lista: q.l.name }); return '«' + q.x.t + '» está otra vez en esta lista.'; }); };
  function alPieL(t, mal) { const p = $('el-dice'); poner(p, t); p.dataset.tono = mal ? 'mal' : 'bien'; quitada = null; $('el-des').hidden = true; }
  function abrirLista(id) { una = id; hora = null; topeL = 60; alPieL(''); $('el').hidden = false; tapar(true); atras.abrir(cerrarLista); $('el-c').scrollTop = 0; pintarLista(); $('el-x').focus({ preventScroll: true }); canciones().then(pintarLista, () => {}); }
  function cerrarLista() { if ($('el').hidden) return; $('el').hidden = true; una = 0; quitada = null; $('el-des').hidden = true; pararOir(); tapar(false); atras.cerrar(cerrarLista); pintar(); }
  const guardarHoras = (l, h, frase) => conCuidado(l, { schedule_items: h }, () => haz(async () => {
    const json = { schedule_items: h.map((x) => ({ ...x, start_date: x.start_date || null, end_date: x.end_date || null, days: (x.days || []).map(Number) })) }; if (!h.length) json.backend_options = (l.backend_options || []).filter((x) => x !== 'interrupt');
    await pide('playlist/' + l.id, { method: 'PUT', json }); const v = await pide('playlist/' + l.id); if ((v.schedule_items || []).length !== h.length) throw mia('La radio no guardó las horas. Intenta otra vez.'); c.hizo('horario', 'Cambió las horas de «' + l.name + '»: ' + (h.length ? enLista(h.map(horarioDe)) : 'todo el día'), { lista: l.name }); return frase;
  }));
  /** Cada canción dice en qué listas está. Las que están en las mismas se cambian juntas. */
  async function meter(l, ms, si) {
    const g = new Map(); ms.filter((m) => !m.deCarpeta.includes(l.id)).forEach((m) => { const q = m.l.filter((x) => x !== l.id && !m.deCarpeta.includes(x)).concat(si ? [l.id] : []), k = q.sort().join(); if (!g.has(k)) g.set(k, { q, f: [] }); g.get(k).f.push(m); });
    for (const { q, f } of g.values()) { await lote({ do: 'playlist', files: f.map((m) => m.path), playlists: q }); f.forEach((m) => { m.l = q.concat(m.deCarpeta.filter((x) => !q.includes(x))); }); }
  }
  function pintarLista() {
    const l = laUna(); if (!l || $('el').hidden) { if (!l && enHoja()) cerrarLista(); return; } const z = $('el-c'), y = z.scrollTop, h = l.schedule_items || []; poner($('el-t'), l.name); z.textContent = '';
    const alto = hacer('p', 'cb-el-a'); alto.append(hacer('span', '', l.is_enabled ? 'Encendida: entra en la radio' : 'Apagada: no suena'), palanca(l)); z.append(alto);
    const r = hacer('div', 'cb-el-s'); r.append(hacer('h3', '', 'Ponerla ahora por un rato')); const d = hacer('div', 'cb-dos'); [[30, 'Media hora'], [60, 'Una hora']].forEach(([n, t]) => { const b = boton(t, () => unRato(l, n)); b.disabled = ocupado || !Number(l.num_songs); d.append(b); }); r.append(d); if (!l.is_jingle) z.append(r);
    const k = hacer('div', 'cb-el-s'); k.append(hacer('h3', '', 'Cuándo suena'));
    if (l.type !== 'default') k.append(hacer('p', 'cb-nota', punto('Suena ' + cuando(l))));
    else {
      const s = hacer('div', 'cb-tres cb-dos-t'); [['Todo el día', () => { if (h.length) hoja('¿Que suene todo el día?', '<p>Se le quitan sus horas y entra en la mezcla de siempre.</p>', [['No', cerrarHoja], ['Sí', () => { cerrarHoja(); hora = null; guardarHoras(l, [], 'Ahora suena todo el día.'); }, 'fuerte']]); else { hora = null; pintarLista(); } }, !h.length && !hora], ['A ciertas horas', () => { if (!h.length) { hora = hora || nuevaHora(); pintarLista(); } }, !!h.length || !!hora]].forEach(([t, fn, si]) => { const b = boton(t, fn, ''); b.setAttribute('aria-pressed', String(si)); s.append(b); }); k.append(s);
      if (h.length) { const u = hacer('ul', 'cb-el-h'); h.forEach((x, i) => { const li = hacer('li'), b = hacer('button', 'cb-redondo'); b.innerHTML = I.quitar; b.setAttribute('aria-label', 'Quitar ' + horarioDe(x)); b.disabled = ocupado; b.onclick = () => { if (h.length === 1) hoja('Es su única hora', '<p>Si la quitas, la lista suena todo el día. También puedes apagarla.</p>', [['Dejarla', cerrarHoja], ['Que suene todo el día', () => { cerrarHoja(); guardarHoras(l, [], 'Ahora suena todo el día.'); }]]); else guardarHoras(l, h.filter((_, j) => j !== i), 'Listo: ya no suena a esa hora.'); }; const t = horarioDe(x); li.append(hacer('span', '', t.charAt(0).toUpperCase() + t.slice(1)), b); u.append(li); }); k.append(u); }
      if (hora) k.append(formaHora(l, h)); else if (h.length) k.append(boton('Agregar otras horas', () => { hora = nuevaHora(); pintarLista(); }));
    }
    z.append(k);
    const m = todas ? todas.filter((x) => x.l.includes(l.id)) : null, q = hacer('div', 'cb-el-s'); q.append(hacer('h3', '', 'Canciones' + (m ? ' (' + m.length + ')' : ''))); const o = hacer('div', 'cb-dos'), ag = boton('', () => abrirBusca(l)), su = boton('', () => elegirArchivos(l.id)); ag.innerHTML = I.mas + 'Agregar'; su.innerHTML = IC.sube + 'Subir de mi equipo'; o.append(ag, su); q.append(o);
    const u = hacer('ul', 'cb-el-m'); if (!m) u.append(hacer('li', 'cb-vacio', 'Trayendo sus canciones…')); else if (!m.length) u.append(hacer('li', 'cb-vacio', 'Todavía no tiene canciones.')); else m.slice(0, topeL).forEach((x) => { const b = hacer('button', 'cb-redondo'); b.innerHTML = I.quitar; b.setAttribute('aria-label', 'Quitar «' + x.t + '» de la lista'); b.disabled = ocupado || x.deCarpeta.includes(l.id); b.onclick = () => haz(async () => { await meter(l, [x], false); c.hizo('quito', 'Quitó «' + x.t + '» de la lista «' + l.name + '»', { t: x.t, lista: l.name }); return '«' + x.t + '» ya no está en esta lista. Sigue guardada en la radio.'; }).then((si) => { if (si && una === l.id) { quitada = { l, x }; $('el-des').hidden = false; } }); u.append(renglon(x, b)); });
    q.append(u); if (m && m.length > topeL) q.append(boton('Ver más', () => { topeL += 100; pintarLista(); })); z.append(q);
    const f = hacer('p', 'cb-el-f'), n = boton('Cambiar el nombre', () => nombrar(l), 'cb-enlace'), x = boton('Borrar la lista', () => borrar(l), 'cb-enlace'); f.append(n, x); z.append(f); z.scrollTop = y;
  }
  const nuevaHora = () => ({ d: [1, 2, 3, 4, 5, 6, 7], de: '06:00', a: '08:00' });
  function formaHora(l, h) {
    const f = hacer('div', 'cb-el-n'), d = hacer('div', 'cb-dias'); d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Qué días'); DIAS.forEach((n, i) => { const b = boton(n.slice(0, 2).replace(/^./, (x) => x.toUpperCase()), () => { hora.d = hora.d.includes(i + 1) ? hora.d.filter((x) => x !== i + 1) : hora.d.concat([i + 1]); b.setAttribute('aria-pressed', String(hora.d.includes(i + 1))); dilo(); }, ''); b.setAttribute('aria-pressed', String(hora.d.includes(i + 1))); b.setAttribute('aria-label', n); d.append(b); });
    const g = hacer('div', 'cb-dos'), campo = (t, k) => { const q = hacer('label', '', t), i = hacer('input'); i.type = 'time'; i.value = hora[k]; i.oninput = i.onchange = () => { hora[k] = i.value; dilo(); }; q.append(i); return q; }; g.append(campo('Empieza', 'de'), campo('Termina', 'a'));
    const num = (t) => { const [p, q] = String(t || '').split(':').map(Number); return isNaN(p) || isNaN(q) ? null : p * 100 + q; }, elegida = () => ({ start_time: num(hora.de), end_time: num(hora.a), start_date: null, end_date: null, days: hora.d.length === 7 ? [] : hora.d.slice().sort() });
    const p = hacer('p', 'cb-frase'), b = hacer('div', 'cb-dos'), si = boton('Guardar', () => { const x = elegida(); guardarHoras(l, h.concat([x]), punto('Listo: suena ' + horarioDe(x))).then((bien) => { if (bien) { hora = null; pintarLista(); } }); }, 'cb-fuerte');
    const dilo = () => { const x = elegida(), falta = !hora.d.length ? 'Elige al menos un día.' : x.start_time == null || x.end_time == null ? 'Elige las dos horas.' : x.start_time === x.end_time ? 'Empieza y termina a la misma hora.' : ''; poner(p, falta || punto('Suena ' + horarioDe(x) + (x.end_time < x.start_time ? ' del día siguiente' : '')) + ' Si a esa hora ya suena otra, se turnan.'); p.dataset.tono = falta ? 'ojo' : ''; si.disabled = ocupado || !!falta; };
    b.append(boton('Cancelar', () => { hora = null; pintarLista(); }), si); f.append(d, g, p, b); dilo(); return f;
  }
  function preguntarNombre(titulo, antes, fn) { hoja(titulo, '<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label>', [['Cancelar', cerrarHoja], ['Guardar', () => { const t = $('nuevo').value.trim(); if (!t) return; cerrarHoja(); fn(t); }, 'fuerte']]); const i = $('nuevo'); i.value = antes; i.focus({ preventScroll: true }); }
  const nombrar = (l) => preguntarNombre('Cambiar el nombre', l.name, (t) => haz(async () => { await pide('playlist/' + l.id, { method: 'PUT', json: { name: t } }); c.hizo('lista', 'La lista «' + l.name + '» ahora se llama «' + t + '»', { lista: t }); return 'Ahora se llama «' + t + '».'; }));
  const crear = () => preguntarNombre('Crear una lista', '', (t) => haz(async () => {
    const r = await pide('playlists', { method: 'POST', json: { name: t, description: '', type: 'default', source: 'songs', order: 'shuffle', is_enabled: false, is_jingle: false, weight: 3, include_in_requests: false, include_in_on_demand: false, avoid_duplicates: true, backend_options: [], schedule_items: [] } }); c.hizo('lista', 'Creó la lista «' + t + '»', { lista: t }); await traer(true); const l = listas.find((x) => r && x.id === r.id) || listas.filter((x) => x.name === t).pop(); if (l) abrirLista(l.id); return '«' + t + '» está creada y apagada. Agrégale canciones y enciéndela.';
  }));
  const borrar = (l) => { hoja('¿Borrar esta lista?', '<p></p><p>No se puede deshacer. Las canciones no se borran: siguen guardadas en la radio.</p>', [['Sí, borrarla', () => { cerrarHoja(); conCuidado(l, null, () => haz(async () => { await pide('playlist/' + l.id, { method: 'DELETE' }); c.hizo('borro', 'Borró la lista «' + l.name + '»', { lista: l.name }); todas = null; cerrarLista(); return 'La lista «' + l.name + '» se borró.'; })); }], ['No borrarla', cerrarHoja, 'fuerte']]); $('hoja-c').firstChild.textContent = 'Se borra «' + l.name + '»' + (Number(l.num_songs) ? ', con ' + cuantas(Number(l.num_songs)) : '') + ' y sus horas.'; };

  /* ======================================================================
     BUSCAR UNA CANCIÓN: para ponerla, o para agregarla a una lista
     ====================================================================== */
  let buscando = false, paraLista = 0, lista = '', abre = 0, marcadas = new Set(), topeB = 80, almacen = false, varias = false;
  function alPie(t, mal) { const p = $('eb-dice'); poner(p, t); p.dataset.tono = mal ? 'mal' : 'bien'; }
  function abrirBusca(l, guardadas, borrando) {
    buscando = true; almacen = !!guardadas; varias = !!borrando; paraLista = l ? l.id : 0; lista = ''; abre = 0; marcadas.clear(); topeB = 80; $('eb-q').value = ''; poner($('eb-t'), l ? 'Agregar a «' + l.name + '»' : almacen ? 'Almacén de música' : 'Poner otra'); alPie(''); $('eb').hidden = false; tapar(true); atras.abrir(cerrarBusca); pintarBusca(); $('eb-l').scrollTop = 0; (c.movil ? $('eb-x') : $('eb-q')).focus({ preventScroll: true });
    canciones(!l).then(pintarBusca, (x) => { if (x.cerrada) { cerrarBusca(); c.entrar(); } else alPie('No se pudieron traer las canciones. Revisa el internet.', true); });
  }
  function cerrarBusca() { if ($('eb').hidden) return; $('eb').hidden = true; buscando = false; pararOir(); tapar(false); atras.cerrar(cerrarBusca); }
  function renglon(m, ...b) { const li = hacer('li'), o = hacer('button', 'cb-redondo cb-oir'), va = oyendo(m), t = hacer('span', 'cb-emi-c'); o.innerHTML = va ? I.pausa : I.play; if (va) o.classList.add('on'); o.setAttribute('aria-label', (va ? 'Parar «' : 'Oír solo tú «') + m.t + '»'); o.onclick = () => oir(m); t.append(hacer('b', '', m.t), hacer('small', '', [m.a, corto(m.s)].filter(Boolean).join(' · '))); li.append(o, t, ...b); return li; }
  function pintarBusca() {
    if (!buscando) return; const u = $('eb-l'), g = $('eb-g'), y = u.scrollTop; g.textContent = u.textContent = ''; if (!todas) { u.append(hacer('li', 'cb-vacio', 'Trayendo las canciones de la radio…')); return; } const d = listas.find((l) => l.id === paraLista), hay = almacen ? todas.filter((x) => !x.path.startsWith(PROPIAS)) : todas, cu = (id) => hay.filter((x) => x.l.includes(id)).length;
    [['', 'Todas', hay.length]].concat(almacen ? [['nuevas', 'Últimas', Math.min(40, hay.length)], ['sueltas', 'Sin lista', hay.filter((x) => !x.l.length).length]].filter((x) => x[2]) : []).concat(deMusica().filter((l) => l.id !== paraLista).map((l) => [l.id, l.name, cu(l.id)]).filter((x) => x[2])).forEach(([id, n, q]) => { const b = boton(n + ' ' + q, () => { lista = id; topeB = 80; u.scrollTop = 0; pintarBusca(); }, ''); b.setAttribute('aria-pressed', String(lista === id)); g.append(b); });
    const p = llana($('eb-q').value).split(/\s+/).filter(Boolean), de = lista === 'nuevas' ? hay.slice().sort((x, y) => y.en - x.en || y.id - x.id).slice(0, 40) : hay, l = de.filter((m) => (!lista || lista === 'nuevas' || (lista === 'sueltas' ? !m.l.length : m.l.includes(lista))) && p.every((x) => m.q.includes(x)));
    l.slice(0, topeB).forEach((m) => {
      if (varias) { const si = marcadas.has(m.id), b = hacer('button', 'cb-redondo cb-emi-mar cb-emi-fuera'); b.innerHTML = si ? I.bote : ''; b.setAttribute('aria-pressed', String(si)); b.setAttribute('aria-label', (si ? 'No eliminar' : 'Elegir') + ' «' + m.t + '»'); b.onclick = () => { if (si) marcadas.delete(m.id); else marcadas.add(m.id); pintarBusca(); }; u.append(renglon(m, b)); return; }
      if (d) { const ya = m.l.includes(d.id), si = marcadas.has(m.id), b = hacer('button', 'cb-redondo cb-emi-mar'); b.innerHTML = ya || si ? I.bien : I.mas; b.disabled = ya; b.setAttribute('aria-pressed', String(ya || si)); b.setAttribute('aria-label', ya ? 'Ya está en la lista' : (si ? 'Quitar' : 'Agregar') + ' «' + m.t + '»'); b.onclick = () => { if (si) marcadas.delete(m.id); else marcadas.add(m.id); pintarBusca(); }; u.append(renglon(m, b)); return; }
      const si = abre === m.id, li = renglon(m), q = li.children[1], t = boton('', () => { abre = si ? 0 : m.id; pintarBusca(); }, 'cb-emi-c'); t.append(...q.childNodes); t.setAttribute('aria-expanded', String(si)); q.replaceWith(t); u.append(li);
      if (si) { const f = hacer('div', 'cb-emi-o'), a = boton('Que siga', () => queSiga(m), 'cb-fuerte'), z = boton('Ponerla ya', () => yaMismo(m)); a.disabled = z.disabled = ocupado; f.append(a); if (!vivo()) f.append(z); li.append(f); li.dataset.elegida = 'true'; if (almacen) { const g = hacer('div', 'cb-emi-mas'), n = boton('Cambiar el nombre', () => renombrar(m)), k = copia(m, 'Descargar', 'cb-suave'), w = boton('', () => eliminar([m]), 'cb-suave cb-emi-borra'); w.innerHTML = I.bote + 'Eliminar de la radio'; n.disabled = w.disabled = ocupado; g.append(n, k, w); li.append(g); } }
    });
    if (l.length > topeB) { const li = hacer('li'); li.append(boton('Ver más', () => { topeB += 100; pintarBusca(); })); u.append(li); } if (!l.length) u.append(hacer('li', 'cb-vacio', 'No hay ninguna con ese nombre.')); u.scrollTop = y;
    const n = marcadas.size, ok = $('eb-ok'), v = $('eb-var'); poner(ok, d && n ? 'Agregar ' + n : varias && n ? 'Eliminar ' + n : 'Listo'); ok.classList.toggle('cb-peligro', varias && n > 0); v.hidden = !almacen; v.setAttribute('aria-pressed', String(varias)); poner(v, varias ? 'Dejar de elegir' : 'Elegir varias'); if (varias) alPie(n ? '' : 'Marca las que quieras eliminar.'); else if (almacen) { if (!$('eb-dice').textContent) alPie('Toca una para ver qué puedes hacer.'); } else if (d) alPie(n ? '' : 'Toca el + de las que quieras.'); else if (!$('eb-dice').textContent) alPie('Toca una para ponerla en la radio.');
  }
  $('eb-q').oninput = () => { topeB = 80; $('eb-l').scrollTop = 0; pintarBusca(); }; $('eb-x').onclick = cerrarBusca;
  $('eb-var').onclick = () => { varias = !varias; marcadas.clear(); abre = 0; alPie(''); pintarBusca(); };
  $('eb-ok').onclick = () => { if (varias && marcadas.size) { eliminar([...marcadas].map((id) => todas.find((x) => x.id === id)).filter(Boolean)); return; } const l = listas.find((x) => x.id === paraLista), m = [...marcadas].map((id) => todas.find((x) => x.id === id)).filter(Boolean); cerrarBusca(); if (l && m.length) haz(async () => { await meter(l, m, true); c.hizo('lista', 'Agregó ' + cuantas(m.length) + ' a la lista «' + l.name + '»', { lista: l.name, n: m.length }); return m.length === 1 ? '«' + m[0].t + '» ya está en la lista.' : 'Se agregaron ' + cuantas(m.length) + '.'; }); };

  /* ---------------- oír: solo él, nunca al aire (oir.js) ---------------- */
  const oyendo = (m) => c.oir().es('c' + m.id) && c.oir().suena();
  function pararOir() { const o = c.oir(), k = o.va(); if (k && k.k[0] === 'c') o.parar(); }
  function oir(m) { const o = c.oir(); if (oyendo(m)) { o.parar(); return; } o.tocar({ k: 'c' + m.id, t: m.t, a: m.a, u: '/api/station/' + c.CFG.shortcode + '/file/' + m.id + '/play', s: m.s }); }

  /* ======================================================================
     SUBIR MÚSICA
     ====================================================================== */
  let aCual = 0;
  /** La música de una lista suele estar junta: la nueva se guarda en la misma carpeta que las demás. */
  function carpetaDe(l, todo) { const n = new Map(); if (l) todo.filter((x) => x.l.includes(l.id)).forEach((x) => { const d = x.path.split('/').slice(0, -1).join('/'); if (d) n.set(d, (n.get(d) || 0) + 1); }); return [...n].sort((a, b) => b[1] - a[1]).map((x) => x[0])[0] || CARPETA; }
  function elegirArchivos(id) { aCual = id || 0; $('emi-file').value = ''; $('emi-file').click(); }
  /** El almacén entero. Desde «Música» puede que todavía no se sepa qué listas hay: se ven las canciones mientras llegan. */
  const verAlmacen = (borrando) => { abrirBusca(null, true, borrando); if (!listas.length) traer(true); };
  /** A qué lista va lo que se guarda. Con él al aire, subir le quitaría internet a su voz: se pregunta. */
  async function aQueLista(titulo, dice, si, fn) {
    if (!listas.length) { di('Mirando tus listas…'); await traer(true); c.faltar(''); if (e === 'cerrada') { c.entrar(); return; } if (!listas.length) { di('No se pudo mirar la radio. Revisa el internet e intenta otra vez.', true); return; } }
    if (c.yo().fase !== 'lista' && !avisado) { hoja(c.yo().fase === 'graba' ? 'Estás grabando' : 'Estás al aire', '<p>Subir música usa tu internet, y tu voz se puede cortar. Es mejor hacerlo cuando termines.</p>', [['Cuando termine', cerrarHoja, '', true], ['Subirla ahora', () => { avisado = true; cerrarHoja(); aQueLista(titulo, dice, si, fn); }]]); return; } avisado = false;
    const o = deMusica().filter((l) => !l.is_jingle).sort((x, y) => y.is_enabled - x.is_enabled); hoja(titulo, '<p></p><label>Lista<select id="cb-aqui"></select></label>', [['Cancelar', cerrarHoja], [si, () => { const id = Number($('aqui').value) || 0; cerrarHoja(); fn(id); }, 'fuerte']]); $('hoja-c').firstChild.textContent = dice; const s = $('aqui'); o.forEach((l) => { const x = hacer('option', '', l.name + (l.is_enabled ? '' : ' (apagada)')); x.value = l.id; s.append(x); }); const n = hacer('option', '', 'Ninguna por ahora'); n.value = 0; s.append(n);
  }
  let avisado = false; const subir = () => aQueLista('Añadir música a la radio', 'Queda guardada en la radio. Elige a qué lista va: así se sabe cuándo suena. Puedes añadir varias a la vez.', 'Elegir las canciones', elegirArchivos);
  /** Las que puso en su fila desde este equipo, guardadas también en la radio. fn recibe, de cada archivo, la canción que quedó. */
  const guardar = (f, fn) => aQueLista(f.length === 1 ? 'Guardarla en la radio' : 'Guardarlas en la radio', 'Queda' + (f.length === 1 ? '' : 'n') + ' en el almacén de la radio, para usarla' + (f.length === 1 ? '' : 's') + ' cuando quieras y desde cualquier equipo. Elige a qué lista va' + (f.length === 1 ? '' : 'n') + '.', 'Guardar', (id) => subirlas(f, id).then(fn));
  $('emi-file').onchange = () => { const f = [...$('emi-file').files]; if (f.length) subirlas(f, aCual); };
  let suben = 0;
  async function subirlas(f, aqui) {
    const hechas = new Map(), sirven = f.filter((x) => (/^audio\//.test(x.type) || SUENA.test(x.name)) && x.size < 314572800), l = listas.find((x) => x.id === aqui); if (!sirven.length) { di('Eso no es música que la radio pueda tocar. Prueba con un MP3.', true); return hechas; }
    suben++; await haz(async () => {
      const carpeta = carpetaDe(l, await canciones()), ids = Object.assign([], { nombres: new Set() }), mal = []; for (const [i, x] of sirven.entries()) { const de = sirven.length > 1 ? ' (' + (i + 1) + ' de ' + sirven.length + ')' : '', punto = x.name.lastIndexOf('.'), como = x.name.slice(0, punto).normalize('NFC').replace(/_+/g, ' ').replace(/\s+/g, ' ').trim() || 'Canción', ext = x.name.slice(punto).toLowerCase(), va = 'Subiendo «' + como.slice(0, 60) + '»' + de; let nombre = simple(como) + ext; for (let k = 2; todas.some((y) => y.path === carpeta + '/' + nombre) || ids.nombres.has(nombre); k++) nombre = simple(como) + '-' + k + ext; ids.nombres.add(nombre); di(va + '…');
        try { await c.enviar(x, carpeta, nombre, (n, t) => di(t || va + '… ' + Math.round(n * 100) + ' %')); let m = null; for (let k = 0; k < 6 && !m; k++) { if (k) await espera(700 * k); m = await c.buscar(carpeta, nombre); } if (!m) throw new Error('no aparece');
          const q = String(m.media.title || ''), l2 = como.split(/\s+[-–]\s+/); if (!q || simple(q.replace(/\.\w{2,5}$/, '')) === nombre.slice(0, -ext.length)) await pide('file/' + m.media.id, { method: 'PUT', json: l2.length > 1 ? { title: l2.slice(1).join(' - '), artist: l2[0] } : { title: como } }).catch(() => {}); ids.push(m.media.id); hechas.set(x, m.media.id); } catch (y) { if (y.cerrada) throw y; mal.push(x.name); } }
      if (!ids.length) throw mia('No se pudo subir. Revisa el internet e intenta otra vez.'); const nuevas = (await canciones(true)).filter((x) => ids.includes(x.id)); hechas.forEach((id, x) => hechas.set(x, nuevas.find((y) => y.id === id))); if (l) await meter(l, nuevas, true); c.mesa().refrescar(); c.hizo('subio', 'Subió ' + cuantas(ids.length) + (l ? ' a la lista «' + l.name + '»' : ''), { n: ids.length, lista: l ? l.name : '' }); return (ids.length === 1 ? '«' + (nuevas[0] ? nuevas[0].t : 'La canción') + '» ya está en la radio' : 'Ya están en la radio ' + cuantas(ids.length)) + (l ? ', en «' + l.name + '».' + (l.is_enabled ? '' : ' Esa lista está apagada: enciéndela para que suene.') : '.') + (mal.length ? ' No se pudo con ' + cuantas(mal.length) + '.' : '');
    }); suben--;
    return hechas;
  }

  /* ======================================================================
     EL ALMACÉN: cambiar el nombre, llevarse una copia o eliminarla para siempre
     ====================================================================== */
  const copia = (m, t, k) => { const a = hacer('a', k || 'cb-enlace', t); a.href = '/api/station/' + c.CFG.shortcode + '/file/' + m.id + '/play'; a.download = (simple(m.t) || 'cancion') + (/\.\w{2,5}$/.exec(m.path) || ['.mp3'])[0]; return a; };
  function renombrar(m) {
    hoja('Cambiar el nombre', '<label>Canción<input id="cb-nuevo" type="text" maxlength="120" autocomplete="off"></label><label>Quién la canta<input id="cb-nuevo2" type="text" maxlength="120" autocomplete="off"></label>', [['Cancelar', cerrarHoja], ['Guardar', () => { const t = $('nuevo').value.trim(), a = $('nuevo2').value.trim(); if (!t) return; cerrarHoja(); haz(async () => { await pide('file/' + m.id, { method: 'PUT', json: { title: t, artist: a } }); await canciones(true); c.mesa().renombrar(m.id, t); return 'Ahora se llama «' + t + '».'; }); }, 'fuerte']]); $('nuevo').value = m.t; $('nuevo2').value = m.a; $('nuevo').focus({ preventScroll: true });
  }
  function eliminar(ms) {
    if (!ms.length || ocupado) return; if (!listas.length) { di('Espera un momento: se está mirando la radio.', true); return; } const ids = new Set(ms.map((m) => m.id)), sola = ms.length === 1 ? ms[0] : null, quedan = todas.filter((m) => !ids.has(m.id)), igual = (x, m) => llana(x.t) === llana(m.t) && llana(x.a) === llana(m.a), gemela = (m) => quedan.some((x) => igual(x, m));
    const suenan = new Set(listas.filter((l) => l.is_enabled && !l.is_jingle).map((l) => l.id)); if (!quedan.some((m) => m.l.some((x) => suenan.has(x)))) { hoja('No se puede eliminar', '<p>La radio se quedaría sin música y en silencio. Añade otra primero.</p>', [['Entendido', cerrarHoja, 'fuerte']]); return; }
    const a = suenaAhora(), en = listas.filter((l) => ms.some((m) => m.l.includes(l.id))), vacias = en.filter((l) => !quedan.some((m) => m.l.includes(l.id))), nombres = (l) => enLista(l.map((x) => '«' + x.name + '»')), va = c.mesa().cancion(), no = sola ? 'No, dejarla' : 'No, dejarlas';
    const dice = [sola ? 'Se borra del almacén de la radio, no solo de una lista.' : 'Se borran del almacén de la radio, no solo de una lista: ' + enLista(ms.slice(0, 5).map((m) => '«' + m.t + '»').concat(ms.length > 5 ? [ms.length - 5 + ' más'] : [])) + '.',
      en.length ? (sola ? 'Ya no sonará en ' : 'Ya no sonarán en ') + nombres(en) + '.' : '', vacias.length ? (vacias.length === 1 ? 'La lista ' : 'Las listas ') + nombres(vacias) + (vacias.length === 1 ? ' se queda vacía.' : ' se quedan vacías.') : '',
      va && ids.has(va.id) ? '«' + va.t + '» está sonando en tu Cabina: se corta.' : a && !vivo() && ms.some((m) => igual(a, m) && !gemela(m)) ? '«' + a.t + '» está sonando ahora en la radio: termina, y no vuelve a sonar.' : '',
      sola && gemela(sola) ? 'Hay otra con el mismo nombre en la radio: esa se queda.' : ''].concat(ms.filter((m) => c.usa(m.id)).map((m) => (sola ? 'Es ' : '«' + m.t + '» es ') + c.usa(m.id) + ' en «Tu programa»: tendrás que elegir otra.')).filter(Boolean);
    const pon = (l, mas) => { const z = $('hoja-c'); z.prepend(...l.map((t) => hacer('p', '', t))); if (mas) z.append(mas); };
    const ya = () => { if (!$('seguro').checked) return; cerrarHoja(); haz(async () => {
      let n = 0; for (const m of ms) { if (ms.length > 1) di('Eliminando ' + (n + 1) + ' de ' + ms.length + '…'); if (!gemela(m)) for (const x of cola.filter((q) => q.id && !q.va && igual(q, m))) await pide('queue/' + x.id, { method: 'DELETE' }).catch(() => {}); try { await pide('file/' + m.id, { method: 'DELETE' }); } catch (x) { if (x.estado !== 404) { if (n) { todas = null; c.mesa().olvidar(ms.slice(0, n).map((y) => y.id)); marcadas.clear(); canciones().then(pintarBusca, () => {}); } throw x; } } n++; }
      c.mesa().olvidar([...ids]); marcadas.clear(); varias = false; abre = 0; await canciones(true); c.hizo('borro', 'Eliminó ' + (sola ? '«' + sola.t + '»' : cuantas(ms.length)) + ' de la radio para siempre', { t: sola ? sola.t : '', n: ms.length }); return sola ? '«' + sola.t + '» ya no está en la radio.' : 'Se eliminaron ' + cuantas(ms.length) + ' de la radio.';
    }); };
    hoja(sola ? '¿Eliminar «' + sola.t + '» de la radio?' : '¿Eliminar ' + cuantas(ms.length) + ' de la radio?', '', [[no, cerrarHoja, 'fuerte', true], ['Seguir', () => {
      hoja('Se elimina' + (sola ? '' : 'n') + ' para siempre', '<label class="cb-si cb-seguro"><input type="checkbox" id="cb-seguro"><span>Sí, sé que no se puede' + (sola ? '' : 'n') + ' recuperar</span></label>', [[no, cerrarHoja, 'fuerte', true], ['Eliminar para siempre', ya]]);
      pon([(sola ? '«' + sola.t + '» desaparece de la radio y nadie la puede recuperar, ni tú. Si después la quieres, hay que subirla otra vez.' : 'Esas ' + cuantas(ms.length) + ' desaparecen de la radio y nadie las puede recuperar, ni tú. Si después las quieres, hay que subirlas otra vez.')]); const b = $('hoja-b').lastChild; b.classList.add('cb-peligro'); b.disabled = true; $('seguro').onchange = (x) => { b.disabled = !x.target.checked; };
    }]]); pon(dice, sola ? copia(sola, 'Guardar antes una copia en este equipo') : null);
  }

  /* ======================================================================
     SI LA RADIO NO SUENA
     ====================================================================== */
  function reiniciar() {
    if (c.yo().fase !== 'lista') { hoja('Estás al aire', '<p>Para reiniciar la radio, termina primero tu programa.</p>', [['Entendido', cerrarHoja, 'fuerte']]); return; } const v = vivo();
    hoja('¿Reiniciar la radio?', '<p>Hazlo solo si se quedó en silencio. Se corta para todos los oyentes unos 20 segundos y vuelve sola con su programación.</p>' + (v ? '<p><b>Ahora mismo hay alguien transmitiendo en vivo: también se le corta.</b></p>' : ''), [['No, dejarla', cerrarHoja, '', true], ['Sí, reiniciarla', () => { cerrarHoja(); haz(async () => { dice('Reiniciando la radio…'); await pide('restart', { method: 'POST' }); c.hizo('reinicio', 'Reinició la radio'); await espera(4000); for (let k = 0; k < 12; k++) { const s = await pide('status').catch(() => null); if (s && s.backendRunning && s.frontendRunning) return 'La radio ya volvió. Dale unos segundos y debe sonar.'; await espera(2500); } throw mia('La radio todavía no responde. Espera un minuto y mira otra vez.'); }); }, 'fuerte']]);
  }

  /* ======================================================================
     LA PANTALLA
     ====================================================================== */
  const abierta = () => !$('el').hidden || !$('eb').hidden;
  const reloj = (en) => { const d = enRadio(c.zona(), new Date(en * 1000)); return hora12(Math.floor(d.m / 60), d.m % 60); };
  function va() {
    const a = suenaAhora(), v = vivo(), ahora = Date.now() / 1000; poner($('emi-t'), v === 'yo' ? 'Tú, en vivo' : a ? a.t : 'Mirando qué suena…'); poner($('emi-a'), v === 'yo' ? 'La programación espera a que termines' : a ? [a.a, v ? 'en vivo' : a.de ? 'de «' + a.de + '»' : ''].filter(Boolean).join(' · ') : '');
    const s = a && !v ? a.s : 0, p = s ? Math.max(0, Math.min(s, ahora - a.en)) : 0, b = $('emi-pr'); b.parentNode.hidden = !s; b.style.transform = `scaleX(${s ? p / s : 0})`; poner($('emi-r1'), s ? corto(p) : ''); poner($('emi-r2'), s ? corto(s) : ''); $('emi-r1').parentNode.hidden = !s;
    const n = $('emi-vivo'); n.hidden = !v; if (v) poner(n, v === 'yo' ? 'Lo que pongas aquí suena cuando termines. Para poner música en tu programa, usa «Música».' : 'Está transmitiendo ' + v + '. Lo que pongas aquí suena cuando termine.'); $('emi-salta').hidden = !!v; const o = c.oyentes(); $('emi-n').hidden = !o; poner($('emi-n'), o); $('emi-salta').disabled = $('emi-pon').disabled = ocupado || e !== 'lista'; pintarOye();
  }
  /** El botón de escuchar. Lo que cambie aquí tarda unos segundos en oírse: se dice, para que no crea que no pasó nada. */
  function pintarOye() {
    const o = c.oir(), b = $('emi-oye'), si = o.radio() && o.suena(), mio = vivo() === 'yo', f = String(si); b.hidden = !o.hayRadio() || c.yo().fase === 'graba' || c.yo().fase === 'conectando';
    if (b.dataset.va !== f) { b.dataset.va = f; b.setAttribute('aria-pressed', f); b.firstChild.innerHTML = si ? I.pausa : I.play; } poner(b.querySelector('b'), si ? 'Dejar de escuchar' : mio ? 'Oír cómo sale' : 'Escuchar la radio');
    poner(b.querySelector('small'), si ? o.comoVa() || (mio ? 'Así te oyen, entre 20 segundos y un minuto detrás' : 'Lo que cambies aquí lo oyes unos segundos después') : mio ? 'Tu programa, como lo oyen todos' : 'Como la oyen todos ahora mismo'); $('emi-vol').hidden = !si || c.sinVolumen;
  }
  let visto = ''; function oido() { pintarOye(); const k = c.oir().va(), t = k ? k.k + k.pausa : ''; if (t !== visto) { visto = t; pintarBusca(); pintarLista(); } }
  $('emi-oye').onclick = () => c.escuchar(); { const r = $('emi-vol').querySelector('input'); r.value = c.O.volRadio == null ? 100 : c.O.volRadio; r.oninput = () => c.oir().volumen(Number(r.value)); }
  function pintar() {
    const d = $('emi-dice'), z = $('p-radio'); z.dataset.e = e === 'cargando' && listas.length ? 'lista' : e; d.textContent = '';
    if (e === 'cerrada') { d.append(hacer('p', 'cb-aviso', 'Para administrar la radio, entra una vez al panel en este navegador y vuelve aquí.')); const a = hacer('a', 'cb-fuerte', 'Entrar al panel'); a.href = '/login'; a.target = '_blank'; a.rel = 'noopener'; d.append(a, boton('Ya entré', () => { e = 'nada'; traer(true); })); }
    else if (e === 'error') d.append(hacer('p', 'cb-aviso', 'No se pudo hablar con la radio. Revisa el internet.'), boton('Intentar otra vez', () => { e = 'nada'; traer(true); }));
    else if (e === 'cargando' && !listas.length) d.append(hacer('p', 'cb-aviso', 'Mirando cómo está la radio…')); else if (aviso) { const p = hacer('p', 'cb-aviso', aviso.t); p.dataset.tono = aviso.mal ? 'mal' : 'bien'; d.append(p); } else if (apagada) { const p = hacer('p', 'cb-aviso', 'La radio está apagada: no suena.'); p.dataset.tono = 'mal'; d.append(p, boton('Encenderla', reiniciar, 'cb-fuerte')); }
    const hay = todas && todas.filter((m) => !m.path.startsWith(PROPIAS)).length; $('emi-cu').hidden = !hay; poner($('emi-cu'), hay ? cuantas(hay) : '');
    va(); if (e === 'lista' || listas.length) { pintarCola(); pintarDias(); pintarListas(); } pintarLista(); pintarBusca();
  }
  function pintarCola() {
    const u = $('emi-cola'); u.textContent = ''; if (!cola.length) { u.append(hacer('li', 'cb-vacio', 'La radio está eligiendo lo que sigue.')); return; } const v = vivo();
    cola.forEach((x) => { const li = hacer('li'), t = hacer('span', 'cb-emi-c'); t.append(hacer('b', '', x.t), hacer('small', '', [x.a, x.de ? '«' + x.de + '»' : x.pedida ? 'la pidió un oyente' : 'la pusiste tú'].filter(Boolean).join(' · '))); li.append(hacer('time', '', x.va ? 'Enseguida' : x.en && !v ? reloj(x.en) : 'Después'), t); if (!x.va && x.id) { const b = hacer('button', 'cb-redondo'); b.innerHTML = I.quitar; b.disabled = ocupado; b.setAttribute('aria-label', 'Quitar «' + x.t + '»'); b.onclick = () => quitarDeLaFila(x); li.append(b); } u.append(li); });
  }
  function pintarDias() {
    const a = enRadio(c.zona()), g = $('emi-dias'), u = $('emi-prog'); if (g.dataset.de !== a.d + dia) { g.dataset.de = a.d + dia; g.textContent = ''; for (let i = 0; i < 7; i++) { const t = sumar(a.d, i), b = boton(i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : DIAS[semana(t) - 1].replace(/^./, (x) => x.toUpperCase()), () => { dia = i; pintarDias(); }, ''); b.setAttribute('aria-pressed', String(i === dia)); g.append(b); } }
    const n = cuenta(a.d) + dia, r = []; listas.filter((l) => l.is_enabled && !l.is_jingle && Number(l.num_songs)).forEach((l) => (l.schedule_items || []).forEach((x) => { const p = minutos(x.start_time), q = minutos(x.end_time); if (toca(x, n)) r.push({ l, p, q, x }); if (q < p && q > 0 && toca(x, n - 1)) r.push({ l, p: 0, q, x, sigue: true }); })); r.sort((x, y) => x.p - y.p || x.q - y.q); u.textContent = ''; const todas = r.length; if (dia === 0) for (let i = r.length - 1; i >= 0; i--) if (r[i].q > r[i].p && a.m >= r[i].q + 1) r.splice(i, 1);   // de hoy, lo que queda
    r.forEach(({ l, p, q, x, sigue }) => { const mio = nuestra(l), ya = dia === 0 && a.m >= p && (a.m < q || q < p), b = boton('', () => (mio ? c.misProgramas() : abrirLista(l.id)), 'cb-emi-p'), t = hacer('span', 'cb-emi-c'); t.append(hacer('b', '', l.name), hacer('small', '', (mio ? 'Tu programa' : sigue ? 'Sigue desde anoche, hasta las ' + hasta(aNumero(q)) : 'Hasta las ' + hasta(x.end_time)) + (ya ? ' · ahora' : ''))); b.append(hacer('time', '', sigue ? '12:00 a. m.' : deNumero(x.start_time)), t); b.insertAdjacentHTML('beforeend', IC.ve); const li = hacer('li'); if (ya) li.dataset.ya = 'true'; li.append(b); u.append(li); });
    if (!r.length) u.append(hacer('li', 'cb-vacio', todas ? 'Hoy ya no queda nada a una hora fija.' : 'Ese día no hay nada a una hora fija.')); const s = deMusica().filter((l) => l.is_enabled && Number(l.num_songs) && !(l.schedule_items || []).length), m = s.filter((l) => l.type === 'default' && !l.is_jingle).map((l) => '«' + l.name + '»'), k = s.filter((l) => l.type !== 'default' || l.is_jingle).map((l) => '«' + l.name + '» ' + cuando(l)); const no = callada(listas, n), z = $('emi-resto'); z.dataset.tono = no.length ? 'ojo' : ''; poner(z, [no.length ? punto('No hay ninguna lista ' + ratos(no)) + ' La radio se queda en silencio.' : m.length ? (todas ? 'El resto del día ' : 'Todo el día ') + (m.length > 1 ? 'se mezclan ' : 'suena ') + enLista(m) + '.' : '', k.length ? punto((no.length || m.length ? 'También ' : 'Entre canciones ') + (k.length > 1 ? 'suenan ' : 'suena ') + enLista(k)) : ''].filter(Boolean).join(' '));
  }
  function pintarListas() {
    const u = $('emi-l'); u.textContent = ''; deMusica().sort((x, y) => Number(y.is_enabled) - Number(x.is_enabled) || x.name.localeCompare(y.name, 'es')).forEach((l) => { const li = hacer('li'), b = boton('', () => abrirLista(l.id), 'cb-emi-n'), t = cuando(l); b.append(hacer('b', '', l.name), hacer('small', '', [cuantas(Number(l.num_songs) || 0), l.total_length ? largo(l.total_length) : '', l.is_enabled ? t : 'apagada'].filter(Boolean).join(' · '))); li.dataset.si = String(!!l.is_enabled); li.append(b, palanca(l)); u.append(li); });
  }
  $('emi-salta').onclick = saltar; $('emi-pon').onclick = () => abrirBusca(); $('emi-nueva').onclick = crear; $('emi-sube').onclick = subir; $('emi-guar').onclick = () => verAlmacen(); $('emi-reinicia').onclick = reiniciar; $('emi-ya').onclick = () => c.aReportes(); $('el-x').onclick = $('el-ok').onclick = cerrarLista;
  ['el', 'eb'].forEach((k) => $(k).addEventListener('click', (x) => { if (x.target === $(k)) (k === 'el' ? cerrarLista : cerrarBusca)(); }));
  setInterval(() => { if (document.hidden || !c.seVe()) return; va(); if (Date.now() - traida > 12000 && e === 'lista' && !ocupado && !abierta()) { traida = Date.now(); traer(Math.random() < 0.2); } }, 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && e === 'cerrada' && c.seVe()) { e = 'nada'; traer(true); } });

  /* ======================================================================
     LO QUE PIDEN LOS REPORTES
     ====================================================================== */
  const s10 = (t) => Math.floor(Date.parse(t) / 1000) || null, iso = (s) => new Date(s * 1000).toISOString();
  async function trae(que, d) {
    if (que === 'historial') return filas(await pide('history?start=' + encodeURIComponent(iso(Number(d.desde) || 0)) + '&end=' + encodeURIComponent(iso(Number(d.hasta) || Date.now() / 1000)))).map((x) => Object.assign(cancion(x.song), { cuando: x.played_at, dura: x.duration || 0, lista: x.playlist || '', locutor: x.streamer || '', antes: x.listeners_start || 0, despues: x.listeners_end || 0 }));
    if (que === 'transmisiones') {
      const [b, f] = await Promise.all([pide('streamers/broadcasts?per_page=300'), pide('files?searchPhrase=10_Programas').catch(() => [])]), por = new Map(filas(f).map((x) => [String(x.path).split('/').pop(), x]));
      return filas(b).map((x) => { const desde = s10(x.timestampStart), m = x.recording && por.get(x.recording.path.split('/').pop()), t = m && !/^stream[\s_]+\d/i.test(m.title || '') ? cancion(m) : null; return { id: x.id, desde, hasta: x.timestampEnd ? s10(x.timestampEnd) : null, t: t ? t.t : '', a: t ? t.a : '', s: x.streamer && x.streamer.display_name || '', archivo: m ? m.id : null, programa: null }; });
    }
    if (que === 'oir' && Number(d.archivo)) return c.oirPrograma(Number(d.archivo));
    throw Object.assign(new Error('no'), { motivo: 'no' });
  }

  return {
    oido, sube: () => suben > 0, almacen: { subir, guardar, ver: verAlmacen }, abrir: () => { dia = 0; if (e !== 'lista' || Date.now() - traida > 4000) traer(true); else pintar(); }, trae, abierta, tecla: (x) => { if (x.key !== 'Escape') return false; if (!$('eb').hidden) { cerrarBusca(); return true; } if (!$('el').hidden) { cerrarLista(); return true; } return false; },
    _: () => ({ e, cola, listas: listas.map((l) => ({ id: l.id, n: l.name, si: l.is_enabled, h: (l.schedule_items || []).length, c: l.num_songs, o: l.backend_options })), todas: todas ? todas.length : 0, aviso, ocupado, una })
  };
}
