/* ============================================================================
   MIS PROGRAMAS · lo que ya salió al aire, lo que él graba y a qué hora suena (v35)
   Todo vive en la radio, en la carpeta «10_Programas»: «En_vivo» (lo guarda sola la emisora), «Grabados» y «Jingles».
   Se usa la sesión del panel que ya está abierta en este navegador; la clave de esa sesión se pide a la propia emisora
   cuando hace falta y no se guarda.
   Ponerle hora a un programa es crearle su lista en la emisora, que entra justo a esa hora y suena una sola vez. Esa lista
   nace apagada, se comprueba que su horario quedó y solo entonces se enciende: una que interrumpe y no tiene horario
   cortaría la radio sin parar. Por lo mismo, al quitarle la última hora la lista se borra.
   ========================================================================== */

export const MARCA = 'Programado desde la Cabina';
const MEDIAS = MARCA + ' (sin terminar)';          // mientras se arma; si algo falla, la próxima vez se borra
const RAIZ = '10_Programas', DONDE = { programa: RAIZ + '/Grabados', jingle: RAIZ + '/Jingles' }, PEDAZO = 1572864;
const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const FILTROS = [['', 'Todo'], ['vivo', 'En vivo'], ['programa', 'Programas'], ['jingle', 'Jingles'], ['hora', 'Con horario']];

export const BOTON_MIS = (I) => `
      <button class="cb-a-prog cb-a-mis" type="button" id="cb-a-mis"><i class="cb-nota-i">${I.disco}</i><span><b>Mis programas</b><small id="cb-a-mis-t"></small></span>${I.atras}</button>`;
export const PARTE_MIS = (I) => `
  <div class="cb-hoja cb-grande cb-mis" id="cb-mis" hidden role="dialog" aria-modal="true" aria-labelledby="cb-mis-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-mis-t">Mis programas</h2><button type="button" class="cb-redondo" id="cb-mis-x" aria-label="Cerrar">${I.quitar}</button>
      <div class="cb-fichas" id="cb-mis-f" role="group" aria-label="Qué ver"></div></div>
    <div id="cb-mis-dice" role="status"></div>
    <ul id="cb-mis-l"></ul>
    <div class="cb-bib-pie"><p id="cb-mis-cuenta"></p><button type="button" class="cb-fuerte" id="cb-mis-graba">Grabar uno nuevo</button></div>
  </div></div>
  <div class="cb-hoja" id="cb-ponle" hidden role="dialog" aria-modal="true" aria-labelledby="cb-ponle-t"><div class="cb-papel">
    <h2 id="cb-ponle-t">¿Cuándo sale?</h2><p id="cb-ponle-n"></p><label id="cb-ponle-nl" hidden>Nombre, como lo leen los oyentes<input id="cb-ponle-nn" type="text" maxlength="80" autocomplete="off"></label><ul id="cb-ponle-ya"></ul>
    <div class="cb-tres" role="group" aria-label="Cada cuánto"><button type="button" data-cada="vez">Una vez</button><button type="button" data-cada="semana">Cada semana</button><button type="button" data-cada="dia">Cada día</button></div>
    <label id="cb-ponle-fl">Qué día<input id="cb-ponle-f" type="date"></label>
    <div class="cb-dias" id="cb-ponle-d" role="group" aria-label="Qué días"></div>
    <label>A qué hora<input id="cb-ponle-h" type="time"></label>
    <p class="cb-frase" id="cb-ponle-dice" role="status"></p>
    <div class="cb-botones"><button type="button" class="cb-suave" id="cb-ponle-no">Cerrar</button><button type="button" class="cb-fuerte" id="cb-ponle-si">Programar</button></div>
  </div></div>`;

const z2 = (n) => String(n).padStart(2, '0'), filas = (x) => (Array.isArray(x) ? x : (x && x.rows) || []), pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));
const simple = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50) || 'grabacion';
const hora12 = (h, m) => (h % 12 || 12) + ':' + z2(m) + (h < 12 ? ' a. m.' : ' p. m.'), deNumero = (n) => hora12(Math.floor(n / 100), n % 100);
const minutos = (n) => Math.floor(n / 100) * 60 + n % 100, aNumero = (m) => Math.floor(m / 60) * 100 + m % 60;
const largo = (s) => (s < 90 ? Math.round(s) + ' s' : s < 3600 ? Math.round(s / 60) + ' min' : Math.floor(s / 3600) + ' h ' + Math.round(s / 60) % 60 + ' min');
const corto = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + z2(s % 60); };
const punto = (t) => t.replace(/\.?$/, '.');   // «p. m.» ya trae el suyo
const juntos = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1]);
export { DIAS, enRadio, deNumero, aNumero, minutos, hora12, largo, corto, simple, punto, filas, juntos as enLista, semana, sumar, toca, cuenta };   // los mismos para «La radio» (emisora.js)

/** Los días del calendario se cuentan sin horas, para que el cambio de horario no estorbe: «2027-01-09». */
const dia = (y, m, d) => y + '-' + z2(m) + '-' + z2(d), deDia = (t) => { const [y, m, d] = t.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const sumar = (t, n) => { const d = deDia(t); d.setUTCDate(d.getUTCDate() + n); return dia(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); };
const semana = (t) => (deDia(t).getUTCDay() + 6) % 7 + 1;                                       // 1 lunes … 7 domingo, como los cuenta la emisora
const decirDia = (t, hoy) => (t === hoy ? 'hoy' : t === sumar(hoy, 1) ? 'mañana' : 'el ' + DIAS[semana(t) - 1] + ' ' + fecha(t, hoy));
const fecha = (t, hoy) => { const [y, m, d] = t.split('-').map(Number); return d + ' de ' + MESES[m - 1] + (hoy && Math.abs(deDia(hoy) - deDia(t)) > 26e9 ? ' de ' + y : ''); };   // el año solo se dice si queda lejos
/** Qué hora es en la emisora: { d: «2027-01-02», m: minutos desde medianoche }. */
function enRadio(tz, cuando = new Date()) { const p = {}; try { new Intl.DateTimeFormat('en-US', { timeZone: tz || undefined, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(cuando).forEach((x) => { p[x.type] = x.value; }); } catch (e) { return enRadio('', cuando); } return { d: p.year + '-' + p.month + '-' + p.day, m: Number(p.hour) % 24 * 60 + Number(p.minute) }; }

/** El nombre que trae una grabación en vivo es su hora («stream_20270101-162919»): se dice en palabras. */
const DIRECTO = /stream[\s_]+(\d{4})(\d\d)(\d\d)[-\s_](\d\d)(\d\d)(\d\d)/i;
export function nombreDirecto(t) { const m = DIRECTO.exec(t || ''); return m ? 'En vivo del ' + Number(m[3]) + ' de ' + MESES[Number(m[2]) - 1] + ', ' + hora12(Number(m[4]), Number(m[5])) : ''; }

/* ---------------- los horarios ---------------- */
/** La primera vez que toca desde ahora: { d, m } o nada. */
function proxima(x, ahora) {
  const m = minutos(x.start_time); let d = ahora.m < m ? ahora.d : sumar(ahora.d, 1); if (x.start_date && x.start_date > d) d = x.start_date;
  for (let i = 0; i < 8; i++, d = sumar(d, 1)) { if (x.end_date && d > x.end_date) return null; if (!x.days || !x.days.length || x.days.map(Number).includes(semana(d))) return { d, m }; } return null;
}
const unaVez = (x) => !!x.start_date && x.start_date === x.end_date;
/** «Cada sábado, 7:00 p. m.» */
export function enPalabras(x, hoy) {
  const h = deNumero(x.start_time), l = (x.days || []).map(Number).sort(); if (unaVez(x)) { const t = decirDia(x.start_date, hoy).replace(/^el /, ''); return t.charAt(0).toUpperCase() + t.slice(1) + ', ' + h; }
  return (!l.length || l.length === 7 ? 'Cada día' : l.join('') === '12345' ? 'De lunes a viernes' : 'Cada ' + juntos(l.map((n) => DIAS[n - 1]))) + ', ' + h;
}
/** Los días, contados desde 1970: así se suman y se comparan sin pensar en horas. */
const cuenta = (t) => Math.round(deDia(t) / 864e5), deCuenta = (n) => new Date(n * 864e5).toISOString().slice(0, 10), isoDe = (n) => (n + 3) % 7 + 1, diasDe = (x) => (x.days && x.days.length ? x.days.map(Number) : [1, 2, 3, 4, 5, 6, 7]);
const toca = (x, n) => (!x.start_date || n >= cuenta(x.start_date)) && (!x.end_date || n <= cuenta(x.end_date)) && diasDe(x).includes(isoDe(n));
/**
 * Los días en que «x» le quita el sitio a «y». Vale lo que dura de verdad cada programa (segundos), también si pasa de medianoche,
 * con dos minutos de gracia: la emisora pone uno detrás del otro. Lo que ya pasó no cuenta.
 */
function choques(y, sy, x, sx, ahora) {
  const p = minutos(y.start_time), q = minutos(x.start_time), n = Math.max(1, sy / 60 - 2), k = Math.max(1, sx / 60 - 2), h = cuenta(ahora.d), r = new Set();
  for (let i = h - 1; i < h + 400; i++) if (toca(y, i)) for (let j = -1; j < 2; j++) { const d = j * 1440 + q - p; if ((d >= 0 ? d < n : -d < k) && toca(x, i + j) && ((i - h) * 1440 + p > ahora.m || (i + j - h) * 1440 + q > ahora.m)) r.add(i); } return [...r];
}
/** Lo que le queda a un horario cuando otro ocupa esos días. Si el otro sale una sola vez, solo pierde esa fecha. */
function sinEsos(y, l, x, ahora) {
  if (!l.length) return [y]; if (unaVez(y)) return []; if (!unaVez(x)) { const no = l.map(isoDe), d = diasDe(y).filter((n) => !no.includes(n)); return d.length ? [{ ...y, days: d }] : []; }
  let r = [y]; for (const n of l) { const z = r.pop(), f = deCuenta(n); r.push({ ...z, end_date: sumar(f, -1) }); if (z.end_date && z.end_date <= f) break; r.push({ ...z, id: undefined, start_date: sumar(f, 1) }); }
  r = r.filter((z) => proxima(z, ahora)); if (r.length) r[0].id = y.id; return r;
}

export function montarProgramas(c) {
  const { $, I, O, recordar } = c, API = '/api/station/' + c.CFG.shortcode + '/', poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  const hacer = (e, clase, texto) => { const x = document.createElement(e); if (clase) x.className = clase; if (texto != null) x.textContent = texto; if (e === 'button') x.type = 'button'; return x; };
  let estado = 'nada', items = [], listas = [], filtro = '', abre = '', llave = '', aviso = null, pend = null, pasaT = 0, tope = 40;

  /* ======================================================================
     HABLAR CON LA EMISORA
     ====================================================================== */
  /** La emisora solo acepta cambios con la llave de la sesión, que viene escrita en sus propias páginas. */
  async function pedirLlave() { const r = await fetch('/profile', { credentials: 'same-origin' }), m = /"apiCsrf"\s*:\s*"([A-Za-z0-9]+)"/.exec(await r.text()); if (!m) throw Object.assign(new Error('sesión'), { cerrada: true }); return (llave = m[1]); }
  async function pide(ruta, o = {}, otra) {
    const h = { Accept: 'application/json' }, cambia = !!o.method; let body = o.cuerpo; if (o.json) { h['Content-Type'] = 'application/json'; body = JSON.stringify(o.json); } if (cambia) h['X-API-CSRF'] = llave || (await pedirLlave());
    const r = await fetch(API + ruta, { method: o.method || 'GET', headers: h, body, cache: 'no-store' });
    if (r.status === 401 || r.status === 403) { if (cambia && !otra) { llave = ''; return pide(ruta, o, true); } throw Object.assign(new Error('sesión'), { cerrada: true }); }
    if (!r.ok) { const d = await r.json().catch(() => null); throw Object.assign(new Error((d && (d.formatted_message || d.message)) || String(r.status)), { estado: r.status }); }
    return o.crudo ? r : r.status === 204 ? null : r.json().catch(() => null);
  }

  /** Sube el archivo por pedazos, uno tras otro. Si se va el internet espera a que vuelva y sigue donde iba. */
  async function enviar(blob, carpeta, nombre, alir) {
    const n = Math.max(1, Math.ceil(blob.size / PEDAZO)), marca = 'cabina-' + Date.now().toString(36) + '-' + blob.size; let i = 1, mal = 0, vueltas = 0;
    while (i <= n) {
      const q = blob.slice((i - 1) * PEDAZO, Math.min(blob.size, i * PEDAZO)), f = new FormData(), d = { currentDirectory: carpeta, flowChunkNumber: i, flowChunkSize: PEDAZO, flowCurrentChunkSize: q.size, flowTotalSize: blob.size, flowTotalChunks: n, flowIdentifier: marca, flowFilename: nombre, flowRelativePath: nombre };
      Object.keys(d).forEach((k) => f.append(k, d[k])); f.append('file_data', q, nombre);
      try {
        const r = await pide('files/upload', { method: 'POST', cuerpo: f, crudo: true });
        if (i === n) { if (r.status === 204) { if (++vueltas > 2) throw Object.assign(new Error('faltan partes'), { fijo: true }); i = 1; continue; } const j = await r.json().catch(() => null); if (!j || j.success === false) throw Object.assign(new Error((j && j.message) || 'la radio no lo aceptó'), { fijo: true }); }
        alir(i++ / n); mal = 0;
      } catch (e) {
        if (e.cerrada || e.fijo || (navigator.onLine !== false && ++mal > 5)) throw e; if (navigator.onLine === false) { alir((i - 1) / n, 'Sin internet: sigo en cuanto vuelva…'); const t = Date.now(); while (navigator.onLine === false) { if (Date.now() - t > 900000) throw e; await pausa(1000); } } else await pausa(1200 * mal);
      }
    }
  }
  const buscar = async (carpeta, nombre) => filas(await pide('files/list?currentDirectory=' + encodeURIComponent(carpeta) + '&flushCache=true&sort=timestamp&sortOrder=desc&per_page=50')).find((x) => String(x.path).split('/').pop() === nombre && x.media && x.media.id);
  /** Guarda una grabación en la radio y no la da por buena hasta verla allí, entera. */
  async function subir({ blob, tipo, titulo, artista, creada, ext, segundos, alir }) {
    const d = new Date(creada), nombre = '' + d.getFullYear() + z2(d.getMonth() + 1) + z2(d.getDate()) + '-' + z2(d.getHours()) + z2(d.getMinutes()) + z2(d.getSeconds()) + '_' + simple(titulo) + '.' + ext, donde = DONDE[tipo]; await enviar(blob, donde, nombre, alir); alir(1, 'Comprobando que llegó entera…');
    let x = null; for (let i = 0; i < 7 && !x; i++) { if (i) await pausa(900 * i); x = await buscar(donde, nombre).catch((e) => { if (e.cerrada) throw e; return null; }); }
    if (!x) throw new Error('no aparece en la radio'); if (x.size && Math.abs(x.size - blob.size) > 4096 && Math.abs((x.media.length || 0) - segundos) > 3) throw new Error('llegó incompleta');
    if (x.media.title !== titulo) await pide('file/' + x.media.id, { method: 'PUT', json: artista ? { title: titulo, artist: artista } : { title: titulo } }).catch(() => {}); estado = 'nada'; c.mesa().refrescar(); c.hizo('grabo', 'Guardó en la radio ' + (tipo === 'jingle' ? 'el jingle' : 'la grabación') + ' «' + titulo + '»', { t: titulo, s: Math.round(segundos) }); return { id: x.media.id, t: titulo, s: segundos, tipo, listas: [] };
  }

  /* ---------------- traer la lista ---------------- */
  const deLaCabina = (l) => l.description === MARCA, vale = (x, h) => !x.end_date || x.end_date >= h, hoy = () => enRadio(c.zona()).d;
  /** Lo que él puso de nombre cuando salió al aire, desde este equipo. Si se cortó y volvió, es el mismo programa. */
  const delAire = (cuando) => (O.emisiones || []).find((q) => cuando > q.en - 240000 && cuando < Math.max(q.en + 240000, q.fin || 0));
  function armar(f, b) {
    const r = [], vivos = new Map(), crudo = (x) => !x || !x.title || DIRECTO.test(x.title);
    const nombre = (x, cuando) => { const e = crudo(x) && cuando && delAire(cuando); return !crudo(x) ? x.title : e && e.t ? e.t + (cuando - e.en > 240000 ? ' (sigue)' : '') : ''; };
    filas(b).forEach((x) => { const q = x.recording, en = Date.parse(x.timestampStart), fin = x.timestampEnd ? Date.parse(x.timestampEnd) : 0, s = fin ? (fin - en) / 1000 : 0; if (!q) { if (!fin || Date.now() - fin < 600000) r.push({ k: 'b' + x.id, tipo: 'vivo', t: fin ? 'Tu programa de hace un momento' : 'En vivo ahora', en, s, espera: fin ? 'La radio lo está guardando. Aparece aquí en un minuto.' : 'Se está grabando en la radio.' }); return; }
      const sale = API + 'streamer/' + x.streamer.id + '/broadcast/' + x.id; vivos.set(q.path.split('/').pop(), r.push({ k: 'b' + x.id, tipo: 'vivo', en, s, b: x.id, dj: x.streamer.id, peso: q.size, listas: [], t: nombre(null, en), toca: sale + '/download', ruta: q.path }) - 1); });
    filas(f).forEach((x) => {
      const p = String(x.path || ''), l = p.split('/'); if (l[0].toLowerCase() !== RAIZ.toLowerCase()) return; const a = l[l.length - 1], m = /(\d{4})(\d\d)(\d\d)[-_](\d\d)(\d\d)/.exec(a), tipo = /^jingles$/i.test(l[1]) ? 'jingle' : /^en_vivo$/i.test(l[1]) ? 'vivo' : 'programa', j = vivos.get(a), v = j == null ? null : r[j];
      const o = v || { k: 'm' + x.id, tipo, en: m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]).getTime() : (x.uploaded_at || x.mtime || 0) * 1000 }; if (!v) r.push(o);
      Object.assign(o, { id: x.id, s: x.length || o.s || 0, ruta: p, a: x.artist || '', crudo: o.tipo === 'vivo' && crudo(x), t: nombre(x, o.en) || o.t, toca: API + 'file/' + x.id + '/play', listas: (x.playlists || []).filter((q) => !q.folder).map((q) => q.id), deCarpeta: (x.playlists || []).filter((q) => q.folder).map((q) => q.id) });
    });
    r.forEach((o) => { const d = enRadio(c.zona(), new Date(o.en)); o.dia = d.d; o.min = d.m; if (!o.t) { o.t = o.tipo === 'vivo' ? 'En vivo del ' + fecha(d.d, hoy()) : 'Grabación del ' + fecha(d.d, hoy()); o.sinNombre = true; } }); return r.sort((p, q) => q.en - p.en);
  }
  /** La emisora guarda lo que sale en vivo con su hora por nombre. Aquí se le pone el del programa, para que se vea igual en cualquier equipo. */
  async function nombrar() { for (const o of items.slice()) { const e = o.id && o.crudo && delAire(o.en); if (!e || !e.t) continue; o.crudo = false; try { await pide('file/' + o.id, { method: 'PUT', json: { title: o.t, artist: e.h || c.CFG.station } }); e.ok = 1; recordar(); } catch (x) {} } }
  const horas = (o) => listas.filter((l) => l.is_enabled && deLaCabina(l) && (o.listas || []).includes(l.id)), separadores = () => listas.find((l) => l.is_enabled && l.is_jingle && /separador|jingle/i.test(l.name)) || listas.find((l) => l.is_enabled && l.is_jingle);
  async function cargar(callado) {
    if (estado === 'cargando') return pend; const antes = estado; estado = 'cargando'; if (!callado || antes !== 'lista') pintar();
    pend = (async () => { try { const [f, b, l] = await Promise.all([pide('files?searchPhrase=' + RAIZ), pide('streamers/broadcasts?per_page=200'), pide('playlists')]); listas = filas(l); items = armar(f, b); estado = 'lista'; limpiar(); nombrar(); } catch (e) { estado = callado && antes === 'lista' && !e.cerrada ? 'lista' : e.cerrada ? 'cerrada' : 'error'; } pintar(); })(); return pend;
  }
  /** Sus horarios, en palabras. Si un día se le quitó para poner otro, sigue siendo el mismo horario, «menos» ese día. */
  function horario(o) {
    const a = enRadio(c.zona()), r = []; horas(o).forEach((l) => (l.schedule_items || []).filter((x) => vale(x, a.d)).forEach((x) => { const t = enPalabras(x, a.d), g = !unaVez(x) && r.find((q) => q.l === l && q.t === t); if (g) g.xs.push(x); else r.push({ l, t, xs: [x], no: '' }); }));
    r.forEach((g) => { const x = g.xs[0], no = [], fin = Math.max(...g.xs.map((y) => (y.start_date ? cuenta(y.start_date) : 0))); if (!unaVez(x)) for (let n = cuenta(a.d) + (a.m >= minutos(x.start_time) ? 1 : 0); n < fin && no.length < 3; n++) if (diasDe(x).includes(isoDe(n)) && !g.xs.some((y) => toca(y, n))) no.push(decirDia(deCuenta(n), a.d)); if (no.length) g.no = ', menos ' + juntos(no); }); return r;
  }
  /** Las que eran para una sola fecha y ya pasaron, las que se quedaron sin programa o a medias: se borran solas. */
  function limpiar() {
    if (trabaja) return; const h = sumar(hoy(), -1); listas.filter((l) => l.description === MEDIAS || (deLaCabina(l) && (l.num_songs === 0 || (Array.isArray(l.schedule_items) && l.schedule_items.every((x) => x.end_date && x.end_date < h))))).forEach((l) => { listas = listas.filter((x) => x !== l); pide('playlist/' + l.id, { method: 'DELETE' }).catch(() => {}); });
  }

  /* ======================================================================
     PONERLE HORA
     ====================================================================== */
  let trabaja = 0;
  const LISTA = (t, x) => ({ name: t, description: MEDIAS, type: 'default', source: 'songs', order: 'sequential', is_enabled: false, is_jingle: false, weight: 3, include_in_requests: false, include_in_on_demand: false, avoid_duplicates: false, backend_options: ['interrupt', 'single_track'], schedule_items: x });
  const soloHorario = (l) => l.map(({ id, start_time, end_time, start_date, end_date, days }) => ({ ...(id ? { id } : {}), start_time, end_time, start_date: start_date || null, end_date: end_date || null, days: (days || []).map(Number), loop_once: false }));
  async function programar(o, x) {
    trabaja++; try {
      if (!o.id) throw new Error('La radio todavía lo está guardando. Espera unos minutos y vuelve a intentar.');
      if (o.sinNombre || o.crudo) { const e = delAire(o.en); await pide('file/' + o.id, { method: 'PUT', json: { title: o.t, artist: o.a && !DIRECTO.test(o.a) ? o.a : (e && e.h) || c.CFG.station } }); o.sinNombre = o.crudo = false; }
      const ya = horas(o)[0], a = enRadio(c.zona());
      if (ya) { const l = await pide('playlist/' + ya.id), q = (l.schedule_items || []).flatMap((y) => sinEsos(y, choques(y, o.s, x, o.s, a), x, a)).concat([x]); await pide('playlist/' + ya.id, { method: 'PUT', json: { schedule_items: soloHorario(q), backend_options: ['interrupt', 'single_track'], is_enabled: true } }); await quedo(ya.id, q.length); return; }
      const n = await pide('playlists', { method: 'POST', json: LISTA(o.t, soloHorario([x])) }); let id = n && (n.id || (n.data && n.data.id)); if (!id) { const q = filas(await pide('playlists')).filter((l) => l.description === MEDIAS && l.name === o.t && !Number(l.num_songs)).pop(); id = q && q.id; } if (!id) throw new Error('La radio no creó el horario.');
      try { await quedo(id, 1); await pide('file/' + o.id, { method: 'PUT', json: { playlists: o.listas.concat([id]) } }); await pide('playlist/' + id, { method: 'PUT', json: { is_enabled: true, description: MARCA } }); const l = await quedo(id, 1); if (!l.is_enabled || !Number(l.num_songs)) throw new Error('La radio no guardó el horario.'); }
      catch (e) { await pide('playlist/' + id, { method: 'DELETE' }).catch(() => {}); throw e; }
    } finally { trabaja--; }
  }
  async function quedo(id, n) { const l = await pide('playlist/' + id); if ((l.schedule_items || []).length < n) throw new Error('La radio no guardó la hora.'); return l; }
  /** Cambia los horarios de una lista. Sin ninguno no puede quedar, porque interrumpe: entonces se borra. */
  async function cambiarHoras(l, fn) { trabaja++; try { const v = await pide('playlist/' + l.id), q = fn(v.schedule_items || []); if (q.length) await pide('playlist/' + l.id, { method: 'PUT', json: { schedule_items: soloHorario(q) } }); else await pide('playlist/' + l.id, { method: 'DELETE' }); } catch (e) { if (e.estado !== 404) throw e; } finally { trabaja--; } }
  async function entreCanciones(o, si) { const l = separadores() || (await pide('playlists').then((q) => { listas = filas(q); return separadores(); })); if (!l) throw new Error('No encuentro la lista de separadores.'); const q = (o.listas || []).filter((i) => i !== l.id); if (si) q.push(l.id); await pide('file/' + o.id, { method: 'PUT', json: { playlists: q } }); o.listas = q; }

  let de = null, cada = 'semana', dias = [6], ocupado = false, choque = null;
  function abrirHora(o) {
    de = o; const a = enRadio(c.zona()); choque = null; ocupado = false; cada = 'semana'; dias = [semana(a.d)]; $('ponle-f').min = a.d; $('ponle-f').value = sumar(a.d, 1); if (!$('ponle-h').value) $('ponle-h').value = '19:00'; $('ponle-nl').hidden = !o.sinNombre; $('ponle-nn').value = ''; $('ponle-nn').placeholder = o.t; $('ponle').hidden = false; c.tapar(true); c.atras.abrir(cerrarHora); pintarHora(); $('ponle').querySelector('.cb-papel').scrollTop = 0; $('ponle-no').focus({ preventScroll: true });
  }
  function cerrarHora() { if ($('ponle').hidden) return; $('ponle').hidden = true; de = null; c.tapar(false); c.atras.cerrar(cerrarHora); }
  /** Lo que eligió, como lo entiende la emisora. Dura lo que el programa, para que la Programación de la radio lo diga bien. */
  function elegido() {
    const [h, m] = ($('ponle-h').value || '').split(':').map(Number), f = $('ponle-f').value; if (isNaN(h) || isNaN(m)) return { falta: 'Elige la hora.' }; if (cada === 'vez' && !f) return { falta: 'Elige el día.' }; if (cada === 'semana' && !dias.length) return { falta: 'Elige al menos un día de la semana.' };
    const a = enRadio(c.zona()), va = h * 60 + m, dura = Math.min(1435, Math.max(5, Math.ceil((de.s / 60 + 1) / 5) * 5)), x = { start_time: aNumero(va), end_time: aNumero((va + dura) % 1440), start_date: null, end_date: null, days: cada === 'semana' ? dias.slice().sort() : [] };
    if (cada === 'vez') { if (f < a.d || (f === a.d && va <= a.m)) return { falta: 'Esa hora ya pasó. Elige otra.' }; x.start_date = x.end_date = f; }
    else if ((a.m - va + 1440) % 1440 <= dura) x.start_date = a.m >= va ? sumar(a.d, 1) : a.d;   // si justo ahora es esa hora, empieza la próxima vez y no de golpe
    return { x };
  }
  function pintarHora() {
    if (!de) return; const h = hoy(), ul = $('ponle-ya'), l = horario(de); poner($('ponle-n'), '«' + de.t + '» · ' + largo(de.s)); ul.textContent = ''; ul.hidden = !l.length;
    l.forEach((g) => { const li = hacer('li'), b = hacer('button', 'cb-redondo'), no = g.xs.map((x) => x.id); b.innerHTML = I.quitar; b.setAttribute('aria-label', 'Quitar ' + g.t); b.disabled = ocupado; b.onclick = () => hazlo(async () => { await cambiarHoras(g.l, (q) => q.filter((x) => !no.includes(x.id))); c.hizo('quito', 'Quitó una hora de «' + de.t + '»: ' + g.t, { t: de.t }); return 'Listo: ya no sale a esa hora.'; }); li.append(hacer('span', '', g.t + g.no), b); ul.appendChild(li); });
    $('ponle').querySelectorAll('[data-cada]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cada === cada))); $('ponle-fl').hidden = cada !== 'vez'; $('ponle-d').hidden = cada !== 'semana'; $('ponle-d').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(dias.includes(Number(b.dataset.d)))));
    const e = elegido(), d = $('ponle-dice'), s = $('ponle-si'); s.disabled = ocupado || !!e.falta; poner(s, ocupado ? 'Guardando…' : choque ? (e.x && unaVez(e.x) && !unaVez(choque[0].y[0]) ? 'Cambiar ese día' : 'Cambiarlo por este') : l.length ? 'Agregar esta hora' : 'Programar'); if (ocupado) return;
    if (choque) { poner(d, decirChoque(e.x)); d.dataset.tono = 'ojo'; return; } d.dataset.tono = e.falta ? 'ojo' : ''; if (e.falta) { poner(d, e.falta); return; }
    const a = enRadio(c.zona()), p = proxima(e.x, a), otra = new Date().getTimezoneOffset() !== desfase() ? ', hora de la radio' : '', cu = cada === 'vez' ? decirDia(e.x.start_date, a.d) : cada === 'dia' ? 'todos los días' : e.x.days.join('') === '12345' ? 'de lunes a viernes' : 'cada ' + juntos(e.x.days.map((n) => DIAS[n - 1]));
    poner(d, punto('Sale ' + cu + ' a las ' + deNumero(e.x.start_time) + otra) + (cada !== 'vez' && p ? ' La próxima: ' + decirDia(p.d, a.d) + '.' : '') + ' Si a esa hora estás en vivo, sale cuando termines.');
  }
  /** Los otros programas a los que esta hora les quita el sitio. */
  function chocan(o, x) { const a = enRadio(c.zona()), r = []; for (const l of listas) { if (!l.is_enabled || !deLaCabina(l) || (o.listas || []).includes(l.id)) continue; const s = (items.find((q) => (q.listas || []).includes(l.id)) || {}).s || Number(l.total_length) || 3600, y = (l.schedule_items || []).filter((q) => vale(q, a.d) && choques(q, s, x, o.s, a).length); if (y.length) r.push({ l, s, y }); } return r; }
  function decirChoque(x) {
    const a = enRadio(c.zona()), bajo = (t) => t.replace(/^./, (q) => q.toLowerCase()), uno = '«' + choque[0].l.name + '»', { s, y } = choque[0]; if (choque.length > 1) return 'A esa hora ya salen ' + juntos(choque.map((q) => '«' + q.l.name + '»')) + '. Si lo cambias, ' + (unaVez(x) ? 'ese día sale este en su lugar.' : 'este ocupa su lugar.');
    if (unaVez(y[0])) return uno + ' ya está para ' + punto(bajo(enPalabras(y[0], a.d))) + ' Si lo cambias, no sale.'; if (unaVez(x)) return 'A esa hora ya sale ' + uno + '. Si lo cambias, ese día sale este y después ' + uno + ' sigue como siempre.';
    const no = [...new Set(y.flatMap((q) => choques(q, s, x, de.s, a).map(isoDe)))].sort(), quedan = choque[0].l.schedule_items.some((q) => vale(q, a.d) && sinEsos(q, choques(q, s, x, de.s, a), x, a).length);
    return 'A esa hora ya sale ' + uno + ', ' + punto(bajo(enPalabras(y[0], a.d))) + ' Si lo cambias, ' + (!quedan ? 'se queda sin hora' : 'ya no sale a esa hora' + (no.length > 6 ? '' : ' los ' + juntos(no.map((n) => DIAS[n - 1].replace(/o$/, 'os'))))) + '.';
  }
  function desfase() { const n = new Date(), a = enRadio(c.zona(), n), u = deDia(a.d).getTime() + a.m * 60000; return Math.round((Math.floor(n / 60000) * 60000 - u) / 60000); }
  async function hazlo(fn) { ocupado = true; pintarHora(); let t = '', mal = false; try { t = await fn(); } catch (e) { mal = true; if (e.cerrada) { entrar(); t = 'Entra al panel de la radio y vuelve a intentar.'; } else t = /^(La radio|No encuentro)/.test(e.message) ? e.message : 'No se pudo guardar en la radio. Revisa el internet e intenta otra vez.'; } const k = de && de.k; await cargar(true); ocupado = false; choque = null; if (k) de = items.find((o) => o.k === k) || de; pintarHora(); if (de) { poner($('ponle-dice'), t); $('ponle-dice').dataset.tono = mal ? 'mal' : 'bien'; } return !mal; }
  function ponerHora() {
    const e = elegido(); if (e.falta || !de) return; const o = de, x = e.x, a = enRadio(c.zona()), mios = horas(o).flatMap((l) => l.schedule_items || []).filter((y) => vale(y, a.d) && choques(y, o.s, x, o.s, a).length);
    const ya = mios.length > 0 && (unaVez(x) || diasDe(x).every((d) => mios.some((y) => !unaVez(y) && diasDe(y).includes(d)))); if (!choque) { const l = chocan(o, x); if (l.length) { choque = l; pintarHora(); return; } if (ya) { poner($('ponle-dice'), 'Este programa ya sale a esa hora.'); $('ponle-dice').dataset.tono = 'ojo'; return; } }
    const q = choque || [], n = $('ponle-nn').value.trim(); if (o.sinNombre && n) o.t = n;
    hazlo(async () => { if (!ya) await programar(o, x); for (const { l, s } of q) await cambiarHoras(l, (h) => h.flatMap((y) => sinEsos(y, choques(y, s, x, o.s, a), x, a))); c.hizo('programo', 'Programó «' + o.t + '»: ' + enPalabras(x, hoy()), { t: o.t }); return punto('Listo. ' + enPalabras(x, hoy())); }).then((bien) => { if (bien) { cerrarHora(); dice(punto('«' + o.t + '» quedó programado: ' + enPalabras(x, hoy()).replace(/^./, (t) => t.toLowerCase()))); } });
  }
  DIAS.forEach((n, i) => { const b = hacer('button', '', n.slice(0, 2).replace(/^./, (x) => x.toUpperCase())); b.dataset.d = i + 1; b.setAttribute('aria-label', n); b.onclick = () => { dias = dias.includes(i + 1) ? dias.filter((x) => x !== i + 1) : dias.concat([i + 1]); choque = null; pintarHora(); }; $('ponle-d').appendChild(b); });
  $('ponle').querySelectorAll('[data-cada]').forEach((b) => { b.onclick = () => { cada = b.dataset.cada; choque = null; pintarHora(); }; }); ['ponle-f', 'ponle-h'].forEach((i) => { $(i).oninput = $(i).onchange = () => { choque = null; pintarHora(); }; });
  $('ponle-no').onclick = cerrarHora; $('ponle-si').onclick = ponerHora; $('ponle').addEventListener('click', (e) => { if (e.target.id === 'cb-ponle') cerrarHora(); });

  /* ======================================================================
     OÍR: lo lleva oir.js, aparte de la mezcla. Sigue con la pantalla apagada y al cerrar esta ventana, y recuerda por dónde iba
     ====================================================================== */
  const parar = () => c.oir().parar(), suya = (o) => { const v = c.oir().va(); return v && v.k === o.k ? v : null; };
  const tocar = (o) => c.oir().tocar({ k: o.k, t: o.t, a: o.a && !DIRECTO.test(o.a) ? o.a : o.tipo === 'vivo' ? 'En vivo' : '', u: o.toca, s: o.s, sigue: true,
    falla: () => pide('playlists').then(() => dice('No se pudo oír «' + o.t + '». Intenta otra vez.', true), (e) => { if (e.cerrada) { estado = 'cerrada'; pintar(); if ($('mis').hidden) entrar(); } else dice('No se pudo oír «' + o.t + '». Revisa el internet.', true); }) });
  /** Cambió lo que está oyendo: la lista se vuelve a pintar solo si empezó, se pausó o es otro. */
  let visto = ''; function oido() { const v = c.oir().va(), t = v ? v.k + '|' + v.pausa : ''; if (t === visto) return; visto = t; if (!$('mis').hidden) pintar(); }
  let mueve = false; const avanza = () => { if ($('mis').hidden) return; const v = c.oir().va(), li = v && $('mis-l').querySelector('.cb-mi-oye'); if (!li) return; const d = v.dura || 1; if (!mueve) li.querySelector('input').value = Math.round(v.en / d * 1000); poner(li.querySelector('small'), corto(v.en) + ' de ' + corto(d)); }; setInterval(avanza, 250);

  /* ======================================================================
     LA VENTANA
     ====================================================================== */
  function dice(t, mal) { aviso = { t, mal }; clearTimeout(pasaT); pasaT = setTimeout(() => { aviso = null; pintar(); }, 9000); pintar(); if ($('mis').hidden) c.contarle(t, !mal); }
  function entrar() { c.hoja('Entra al panel de la radio', '<p>Tu sesión del panel está cerrada en este navegador. Ábrela, entra como siempre y vuelve aquí: lo que tienes se queda como está.</p>', [['Ahora no', c.cerrarHoja], ['Abrir el panel', () => { window.open('/login', '_blank', 'noopener'); c.cerrarHoja(); }, 'fuerte']]); }
  function abrir(k) { if (k) { abre = k; filtro = ''; } if ($('mis').hidden) { $('mis').hidden = false; c.tapar(true); c.atras.abrir(cerrar); $('mis-x').focus({ preventScroll: true }); } tope = 40; c.grabadora().refrescar(); cargar(estado === 'lista' && !k); if (k && estado !== 'lista') $('mis-l').scrollTop = 0; }
  function cerrar() { if ($('mis').hidden) return; $('mis').hidden = true; c.tapar(false); c.atras.cerrar(cerrar); }
  const boton = (t, fn, clase) => { const b = hacer('button', clase || 'cb-suave', t); b.onclick = fn; return b; };
  const sub = (o) => [o.sinNombre ? '' : o.tipo === 'vivo' ? 'En vivo' : o.tipo === 'jingle' ? 'Jingle' : 'Grabado', (o.dia === hoy() ? 'hoy, ' : o.sinNombre ? DIAS[semana(o.dia) - 1] + ', ' : DIAS[semana(o.dia) - 1] + ' ' + fecha(o.dia, hoy()) + ', ') + hora12(Math.floor(o.min / 60), o.min % 60), o.s ? largo(o.s) : ''].filter(Boolean).join(' · ');

  /* Mandar un programa por WhatsApp, por correo o por lo que tenga el equipo: va el archivo, así que lo oye quien lo reciba sin entrar a nada.
     Primero se trae, y eso puede tardar: si el toque ya caducó, el botón pasa a «Enviar» y con ese otro toque se abre la ventana del equipo. */
  const MANDA = (() => { try { return !!navigator.share && !!navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.mp3', { type: 'audio/mpeg' })] }); } catch (e) { return false; } })();
  const TIPOS = { mp3: 'audio/mpeg', m4a: 'audio/mp4', mp4: 'audio/mp4', aac: 'audio/aac', ogg: 'audio/ogg', opus: 'audio/ogg', flac: 'audio/flac', wav: 'audio/wav', webm: 'audio/webm' };
  const extension = (o) => (o.ruta.split('.').pop() || 'mp3').toLowerCase(), archivo = (o) => o.t.replace(/[\\/:*?"<>|]+/g, ' ').trim() + '.' + extension(o);
  let manda = null; const diceManda = (o) => (!manda || manda.k !== o.k ? 'Compartir' : manda.f ? 'Enviar' : 'Trayéndolo… ' + Math.round(manda.n * 100) + ' %');
  function pintarManda(o) { const li = [...$('mis-l').children].find((x) => x.dataset.k === o.k), b = li && li.querySelector('[data-manda]'); if (!b) return; poner(b, diceManda(o)); b.disabled = !!manda && manda.k === o.k && !manda.f; b.classList.toggle('cb-fuerte', !!manda && manda.k === o.k && !!manda.f); b.classList.toggle('cb-suave', !(manda && manda.k === o.k && manda.f)); }
  async function compartir(o) {
    if (manda && manda.k === o.k) { if (manda.f) mandar(o); return; } const yo = manda = { k: o.k, n: 0, f: null }; pintarManda(o);
    try {
      const r = await fetch(o.toca, { credentials: 'same-origin' }); if (!r.ok) throw new Error(r.status); const total = Number(r.headers.get('content-length')) || 0, trozos = []; let van = 0;
      if (r.body) { const l = r.body.getReader(); for (;;) { const { done, value } = await l.read(); if (done) break; if (manda !== yo) { l.cancel().catch(() => {}); return; } trozos.push(value); van += value.length; yo.n = total ? Math.min(0.99, van / total) : 0; pintarManda(o); } } else trozos.push(await r.blob());
      if (manda !== yo) return; yo.f = new File(trozos, archivo(o), { type: TIPOS[extension(o)] || 'audio/mpeg' });
    } catch (e) { if (manda === yo) manda = null; pintarManda(o); dice('No se pudo traer «' + o.t + '». Revisa el internet.', true); return; }
    const a = navigator.userActivation; if (a && a.isActive) mandar(o); else { pintarManda(o); dice('Ya está listo. Toca «Enviar» y elige a quién.'); }
  }
  async function mandar(o) {
    const f = manda.f; try { if (!navigator.canShare({ files: [f] })) throw new Error('no'); await navigator.share({ files: [f], title: o.t }); c.hizo('comparte', 'Compartió «' + o.t + '»', { t: o.t }); }
    catch (e) {
      if (e && e.name === 'AbortError') { manda = null; pintarManda(o); return; } if (e && e.name === 'InvalidStateError') return; if (e && e.name === 'NotAllowedError' && !manda.otra) { manda.otra = true; pintarManda(o); dice('Ya está listo. Toca «Enviar» y elige a quién.'); return; }
      const a = hacer('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); dice('Este equipo no deja enviar un archivo tan grande desde aquí. Se descargó: envíalo desde tus archivos.');
    }
    manda = null; pintarManda(o);
  }

  function renglon(o) {
    const li = hacer('li'), alto = hacer('div', 'cb-mi'), va = suya(o), x = hacer('button', 'cb-mi-t'); li.dataset.k = o.k; li.dataset.tipo = o.tipo; x.append(hacer('b', '', o.t), hacer('small', '', sub(o)));
    if (o.espera) { li.classList.add('cb-espera'); x.append(hacer('small', '', o.espera)); x.disabled = true; alto.append(x); li.append(alto); return li; }
    const p = hacer('button', 'cb-redondo cb-oir'), m = hacer('button', 'cb-redondo cb-mi-m'), si = abre === o.k, abrirlo = () => { abre = si ? '' : o.k; pintar(); }; p.innerHTML = va && !va.pausa ? I.pausa : I.play; p.setAttribute('aria-label', (va && !va.pausa ? 'Pausar «' : 'Oír «') + o.t + '»'); p.onclick = () => tocar(o);
    x.setAttribute('aria-expanded', String(si)); x.onclick = abrirlo; m.innerHTML = I.puntos; m.setAttribute('aria-label', 'Más opciones de «' + o.t + '»'); m.setAttribute('aria-expanded', String(si)); m.onclick = abrirlo; alto.append(p, x, m); li.append(alto);
    if (va) { const q = hacer('div', 'cb-mi-oye'), r = hacer('input'); r.type = 'range'; r.min = 0; r.max = 1000; r.value = 0; r.setAttribute('aria-label', 'Por dónde va'); r.oninput = () => { mueve = true; }; r.onchange = () => { mueve = false; const v = suya(o); if (v) c.oir().ir(r.value / 1000 * v.dura); }; q.append(r, hacer('small', '', '0:00')); li.append(q); }
    const f = hacer('div', 'cb-mi-f');
    if (o.tipo === 'jingle') {
      const l = separadores(), en = !!l && (o.listas.includes(l.id) || (o.deCarpeta || []).includes(l.id)), b = boton('Suena entre canciones', () => hacerlo(b, async () => { await entreCanciones(o, !en); c.hizo('lista', '«' + o.t + '» ' + (en ? 'ya no suena' : 'suena') + ' entre canciones', { t: o.t }); return en ? '«' + o.t + '» ya no suena entre canciones.' : '«' + o.t + '» va a sonar entre canciones.'; })), mano = c.mesa().tieneSep(o.id), s = boton('En mis separadores', () => { if (mano) c.mesa().quitarSep(o.id); else if (!c.mesa().ponerSep({ id: o.id, t: o.t, a: 'Tuyo', s: Math.round(o.s), k: '' })) { dice('Ya tienes 12 separadores a mano. Quita uno para poner este.', true); return; } pintar(); });
      b.setAttribute('aria-pressed', String(en)); s.setAttribute('aria-pressed', String(mano)); f.append(b, s);
    } else {
      const l = horario(o), b = boton('', () => abrirHora(o)); b.innerHTML = I.hora; b.append(hacer('span', '', l.length ? juntos(l.slice(0, 2).map((g, i) => (i ? g.t.toLowerCase() : g.t))) + (l.length > 2 ? ' y más' : '') : 'Programar')); b.setAttribute('aria-label', l.length ? 'Cambiar el horario de «' + o.t + '»' : 'Programar «' + o.t + '»'); b.setAttribute('aria-pressed', String(!!l.length)); f.append(b);
    }
    li.append(f);
    if (si) { const q = hacer('div', 'cb-mi-mas'), id = o.id ? { id: o.id, t: o.t, a: o.a && !DIRECTO.test(o.a) ? o.a : o.tipo === 'vivo' ? 'En vivo' : '', s: o.s } : null; if (id) q.append(boton('Cambiar el nombre', () => renombrar(o)), boton('Poner en mi fila', () => { c.mesa().meter(id); dice('«' + o.t + '» está en tu fila de música.'); })); if (MANDA) { const s = boton(diceManda(o), () => compartir(o), manda && manda.k === o.k && manda.f ? 'cb-fuerte' : 'cb-suave'); s.dataset.manda = ''; s.disabled = !!manda && manda.k === o.k && !manda.f; q.append(s); } const d = hacer('a', 'cb-suave', 'Descargar'); d.href = o.toca; d.download = archivo(o); q.append(d, boton('Borrar', () => borrar(o))); li.append(q); }
    return li;
  }
  /** Lo que está en este equipo y todavía no en la radio. */
  function renglonLocal(p) {
    const li = hacer('li', 'cb-local'), alto = hacer('div', 'cb-mi'), x = hacer('button', 'cb-mi-t'), t = p.trabajo; x.append(hacer('b', '', p.t), hacer('small', '', t ? t.t : 'Solo en este equipo · ' + largo(p.s) + (p.cortada ? ' · se cerró la página mientras grababas' : ''))); x.onclick = () => c.grabadora().abrir(p.id);
    alto.append(x, boton(t && !t.mal ? 'Ver' : 'Abrir', x.onclick, 'cb-fuerte')); li.append(alto); if (t && !t.mal) { const i = hacer('i', 'cb-progreso'), b = hacer('b'); b.style.transform = `scaleX(${t.n || 0})`; i.append(b); li.append(i); } return li;
  }
  async function hacerlo(b, fn) { b.disabled = true; try { const t = await fn(); await cargar(true); dice(t); } catch (e) { b.disabled = false; if (e.cerrada) entrar(); else dice('No se pudo cambiar en la radio. Intenta otra vez.', true); } }
  function renombrar(o) {
    c.hoja('Cambiar el nombre', '<label>Nombre<input id="cb-nuevo" type="text" maxlength="80" autocomplete="off"></label><p class="cb-nota">Es lo que se lee en la radio cuando suena.</p>', [['Cancelar', c.cerrarHoja], ['Guardar', () => { const t = $('nuevo').value.trim(); if (!t) return; c.cerrarHoja(); hacerlo({}, async () => { await pide('file/' + o.id, { method: 'PUT', json: { title: t } }); for (const l of horas(o)) await pide('playlist/' + l.id, { method: 'PUT', json: { name: t } }); c.mesa().renombrar(o.id, t); return 'Ahora se llama «' + t + '».'; }); }, 'fuerte']]); const i = $('nuevo'); i.value = o.t; i.focus({ preventScroll: true }); i.select(); i.onkeydown = (e) => { if (e.key === 'Enter') $('hoja-b').lastChild.click(); };
  }
  function borrar(o) {
    const l = horario(o), p = hacer('p', '', 'Se borra de la radio y no se puede recuperar.' + (l.length ? punto(' También deja de salir: ' + juntos(l.map((g) => g.t.toLowerCase()))) : ''));
    c.hoja('¿Borrar «' + o.t + '»?', p.outerHTML, [['Sí, borrar', () => { c.cerrarHoja(); if (suya(o)) parar(); hacerlo({}, async () => { for (const q of horas(o)) await pide('playlist/' + q.id, { method: 'DELETE' }); if (o.id) await pide('file/' + o.id, { method: 'DELETE' }); if (o.b) await pide('streamer/' + o.dj + '/broadcast/' + o.b, { method: 'DELETE' }); if (o.id) c.mesa().olvidar(o.id); c.hizo('borro', 'Borró «' + o.t + '» de la radio', { t: o.t }); abre = ''; return '«' + o.t + '» se borró.'; }); }], ['No borrar', c.cerrarHoja, 'fuerte']]);
  }
  function pintar() {
    const loc = c.grabadora() ? c.grabadora().piezas() : []; const a = $('a-mis-t'), sube = loc.find((p) => p.trabajo && !p.trabajo.mal); poner(a, sube ? sube.trabajo.t : loc.length ? (loc.length === 1 ? 'Tienes una grabación sin guardar' : 'Tienes ' + loc.length + ' grabaciones sin guardar') : 'Los que ya salieron y los que grabas'); $('a-mis').dataset.falta = $('para-mis').dataset.falta = sube ? 'sube' : String(!!loc.length);
    if ($('mis').hidden) return; const ul = $('mis-l'), f = $('mis-f'), d = $('mis-dice'), y = ul.scrollTop, lista = estado === 'lista' || (estado === 'cargando' && items.length), foco = document.activeElement && ul.contains(document.activeElement) ? [document.activeElement.closest('li').dataset.k, document.activeElement.className] : null; $('mis-graba').hidden = c.aire() || c.grabadora().graba();
    d.textContent = ''; if (aviso) { const p = hacer('p', 'cb-aviso', aviso.t); p.dataset.tono = aviso.mal ? 'mal' : 'bien'; d.append(p); }
    if (!lista) { d.append(hacer('p', '', estado === 'cerrada' ? 'Para ver lo que está guardado en la radio, entra una vez al panel en este navegador y vuelve aquí.' : estado === 'error' ? 'No se pudo traer la lista. Revisa el internet y vuelve a intentar.' : 'Trayendo tus programas de la radio…')); if (estado === 'cerrada') { const q = hacer('a', 'cb-fuerte', 'Entrar al panel'); q.href = '/login'; q.target = '_blank'; q.rel = 'noopener'; d.append(q, boton('Ya entré', () => cargar())); } else if (estado === 'error') d.append(boton('Intentar otra vez', () => cargar())); }
    const con = (o) => horario(o).length > 0 || (o.tipo === 'jingle' && separadores() && (o.listas || []).includes(separadores().id)), pasa = (o, k) => !k || (k === 'hora' ? con(o) : o.tipo === k), ve = lista ? items.filter((o) => pasa(o, filtro)) : []; f.textContent = ''; f.hidden = !lista || !items.length;
    FILTROS.forEach(([k, t]) => { const n = items.filter((o) => pasa(o, k)).length + (k ? 0 : loc.length); if (k && !n && filtro !== k) return; const b = boton(t + ' ' + n, () => { filtro = k; tope = 40; ul.scrollTop = 0; pintar(); }, ''); b.setAttribute('aria-pressed', String(filtro === k)); f.append(b); });
    ul.textContent = ''; if (!filtro) loc.forEach((p) => ul.append(renglonLocal(p))); ve.slice(0, tope).forEach((o) => ul.append(renglon(o))); if (ve.length > tope) { const li = hacer('li'); li.append(boton('Ver más', () => { tope += 40; pintar(); })); ul.append(li); } if (lista && !ve.length && !loc.length) ul.append(hacer('li', 'cb-vacio', filtro ? 'Aquí no hay ninguno todavía.' : 'Todavía no hay programas. Los que salgan en vivo se guardan aquí solos, y los que grabes también.'));
    poner($('mis-cuenta'), lista ? (loc.length && !filtro ? (loc.length === 1 ? 'Una está solo en este equipo.' : loc.length + ' están solo en este equipo.') + (items.length ? ' Lo demás, en la radio, en «' + RAIZ + '»' : '') : 'Están en la radio, en la carpeta «' + RAIZ + '»') : ''); ul.scrollTop = y; avanza(); if (foco) { const l = [...ul.children].find((q) => q.dataset.k === foco[0]), b = l && [...l.querySelectorAll('button')].find((q) => q.className === foco[1]); if (b) b.focus({ preventScroll: true }); }
  }
  $('a-mis').onclick = $('para-mis').onclick = () => abrir(); $('mis-x').onclick = cerrar; $('mis').addEventListener('click', (e) => { if (e.target.id === 'cb-mis') cerrar(); }); $('mis-graba').onclick = () => { cerrar(); c.grabar(); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('mis').hidden && estado === 'cerrada') cargar(); });
  setInterval(() => { if (!$('mis').hidden && !document.hidden && estado === 'lista' && items.some((o) => o.espera) && $('ponle').hidden && !c.oir().va()) cargar(true); }, 20000);

  /** Recién guardada: si tenía la ficha abierta, se le enseña en la lista; si estaba en otra cosa, se le cuenta. */
  setTimeout(() => { if ((O.emisiones || []).some((e) => e.t && !e.ok && Date.now() - e.en > 900000 && Date.now() - e.en < 3 * 864e5) && estado === 'nada') cargar(true); }, 8000);   // lo último que salió en vivo, si aún no lleva su nombre
  function guardado(m, p, ver, falta) { const t = '«' + p.titulo + '» quedó guardado en la radio.' + (falta || ''); if (ver) { abrir('m' + m.id); cargar().then(() => dice(t, !!falta)); } else { c.contarle(t, !falta); if (!$('mis').hidden) cargar(true); } }
  /** Desde un reporte: abre la lista en ese programa y lo pone a sonar. */
  async function oirlo(id) { abrir(); if (estado !== 'lista') { if (estado === 'cargando') await pend; else await cargar(); } const o = items.find((x) => x.id === id); if (!o) throw Object.assign(new Error('no'), { motivo: 'no' }); abre = o.k; if (!suya(o) || suya(o).pausa) tocar(o); else pintar(); const li = [...$('mis-l').children].find((x) => x.dataset.k === o.k); if (li) li.scrollIntoView({ block: 'center' }); return true; }
  return { abrir, cerrar, pide, enviar, buscar, oirlo, abierta: () => !$('mis').hidden || !$('ponle').hidden, subir, entreCanciones, guardado, entrar, pintar, oido, tecla: (e) => { if (e.key !== 'Escape') return false; if (!$('ponle').hidden) { cerrarHora(); return true; } if (!$('mis').hidden) { cerrar(); return true; } return false; },
    _: () => ({ estado, items: items.map((o) => ({ k: o.k, tipo: o.tipo, t: o.t, id: o.id || null, s: Math.round(o.s), horas: horas(o).length })), filtro, oye: (c.oir().va() || { k: '' }).k }) };
}
