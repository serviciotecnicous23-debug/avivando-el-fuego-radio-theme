/* ============================================================================
   LOS SONIDOS · grabaciones reales y piezas producidas, por grupos (v31)
   Hasta la v30 se hacían aquí con cuentas: sonaban pobres y casi no se oían junto a la música. Ahora son archivos
   ya terminados, todos con el mismo volumen medido, que viven en la web del ministerio. De dónde salió cada uno y su
   licencia: sonidos/LICENCIAS.md.
   · Un toque suena; otro toque lo para. Pueden sonar varios a la vez.
   · Mientras suena un efecto, la música baja sola. Los fondos dan vueltas sin corte y bajan con la voz.
   · «Míos»: los que Luis añade se guardan en ese equipo (IndexedDB), con el volumen ya emparejado.
   ========================================================================== */
import { BASE, GRUPOS, LISTA, DE_ENTRADA } from './catalogo.js';

const ESTRELLA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/></svg>';
const MAS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const TOPE_FAV = 12, TOPE_MIO = 30 * 1048576;

export const PARTE_SONIDOS = (I) => `
        <div class="cb-son-g" id="cb-son-g" role="group" aria-label="Grupos de sonidos"><button type="button" data-grupo="favoritos" aria-pressed="false">${ESTRELLA}Favoritos</button>${GRUPOS.map(([k, n, c]) => `<button type="button" data-grupo="${k}" data-k="${c}" aria-pressed="false">${n}</button>`).join('')}</div>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son"></div>
        <p class="cb-nota" id="cb-son-nota" role="status"></p>
        <div class="cb-son-pie"><button type="button" class="cb-suave" id="cb-son-elige" aria-pressed="false">${ESTRELLA}<span>Elegir favoritos</span></button><label class="cb-suave" id="cb-son-mas">${MAS}<span>Añadir los míos</span><input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.aac" multiple></label></div>
        <label class="cb-volumen">${I.bocina}<span>Efectos</span><input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los efectos"></label>
        <label class="cb-volumen">${I.nota}<span>Fondos</span><input id="cb-e-fon" type="range" min="0" max="100" step="2" aria-label="Volumen de los fondos"></label>`;

/** c: lo que presta la Cabina ($, O, recordar, motor, movil, pintar, decir) y la mesa: agachar(si), frenar(), calla() (para la canción si hay un fondo). */
export function montarSonidos(c) {
  const { $, O, recordar, motor, movil } = c, base = window.AF_SONIDOS || BASE;
  let ctx = null, G, ganSon, ganFon, baja, aire, prueba = false, grupo = '', elige = false, mios = [], vozAnt = null, vueltaT = 0;
  const hechos = new Map(), bajan = new Map(), pide = new Set(), vivos = new Map(), fallo = new Set();   // hechos: ya listos para sonar · vivos: los que suenan
  const favs = () => O.favs || DE_ENTRADA, TODOS = new Map(LISTA.map((s) => [s.id, s]));
  const de = (id) => TODOS.get(id) || mios.find((m) => m.id === id);
  const rampa = (g, v, s) => { const t = ctx.currentTime, x = g.gain, a = x.value; x.cancelScheduledValues(t); x.setValueAtTime(a, t); x.linearRampToValueAtTime(v, t + s); };
  const fuerza = (v) => Math.pow(v / 80, 1.5), volE = () => fuerza(O.volSon == null ? 80 : O.volSon), volF = () => 0.55 * fuerza(O.volFon == null ? 80 : O.volFon);

  function conectar(x, puerta) {
    ctx = x.ctx; G = x.G; aire = puerta; ganSon = G(volE()); ganFon = G(volF()); baja = G(1);
    ganSon.connect(aire); ganFon.connect(baja); baja.connect(aire); const sale = G(1); ganSon.connect(sale); baja.connect(sale); return sale;   // «sale» va a los audífonos
  }

  /* ---------------- traerlos ---------------- */
  const abrir = (b) => new Promise((si, no) => { const p = ctx.decodeAudioData(b, si, no); if (p && p.then) p.then(si, no); });
  async function bytes(s) {
    if (s.mio) return s.blob.arrayBuffer();
    const u = base + (s.archivo || s.id) + '.mp3'; let caja = null; try { caja = await caches.open('af-sonidos'); const r = await caja.match(u); if (r) return r.arrayBuffer(); } catch (e) {}
    const r = await fetch(u, { credentials: 'omit' }); if (!r.ok) throw new Error(String(r.status)); if (caja) caja.put(u, r.clone()).catch(() => {}); return r.arrayBuffer();
  }
  /** Deja un sonido listo en la memoria. Se guardan los últimos usados; los fondos pesan y solo queda uno. */
  function traer(id) {
    if (hechos.has(id)) { const b = hechos.get(id); hechos.delete(id); hechos.set(id, b); return Promise.resolve(b); }
    if (bajan.has(id)) return bajan.get(id);
    const s = de(id), p = bytes(s).then(abrir).then((b) => {
      bajan.delete(id); fallo.delete(id); hechos.set(id, b); const tope = movil ? 26 : 70; if (s.fondo) for (const k of hechos.keys()) if (k !== id && de(k) && de(k).fondo && !vivos.has(k)) hechos.delete(k);
      for (const k of hechos.keys()) { if (hechos.size <= tope) break; if (!vivos.has(k) && !favs().includes(k)) hechos.delete(k); } return b;
    }, (e) => { bajan.delete(id); throw e; });
    bajan.set(id, p); return p;
  }
  /** De a uno y sin prisa: los favoritos, los del grupo abierto y, en la computadora, todos los efectos. */
  let vaT = 0; function preparar() {
    if (!ctx || vaT) return; const q = favs().concat(delGrupo().map((s) => s.id), movil ? [] : LISTA.map((s) => s.id)).find((id) => { const s = de(id); return s && !s.fondo && !hechos.has(id) && !fallo.has(id); });
    if (q) { vaT = 1; traer(q).catch(() => { fallo.add(q); }).then(() => { vaT = 0; setTimeout(preparar, 30); }); }
  }

  /* ---------------- sonar ---------------- */
  async function tocar(id) {
    const s = de(id); if (!s) return; motor();
    if (vivos.has(id)) { if (s.remate && !vivos.get(id).cae) rematar(id); else parar(id); return; }
    if (pide.delete(id)) { uno(id); return; }
    if (s.frena && c.frenar && !prueba && c.frenar()) { destella(id, 1.5); return; }   // con una canción puesta, se frena esa misma
    if (!hechos.has(id)) {
      pide.add(id); fallo.delete(id); uno(id); const t = Date.now();
      try { await traer(id); } catch (e) { const era = pide.delete(id); fallo.add(id); uno(id); if (era) dice('«' + s.n + '» no se pudo bajar. Revisa tu internet y tócalo otra vez.', 'mal'); return; }
      if (!pide.delete(id)) return; if (Date.now() - t > (s.fondo ? 9000 : 2500)) { uno(id); dice('«' + s.n + '» ya está listo. Tócalo otra vez.'); return; }   // tarde: que no suene cuando ya no toca
    }
    sonar(s, hechos.get(id)); if (s.remate) traer(s.remate).catch(() => {});
  }
  function sonar(s, b) {
    if (!prueba && !s.fondo) c.anota('sonido', { t: s.n, g: s.mio ? 'Los míos' : (GRUPOS.find((x) => x[0] === s.g) || [])[1] });
    const n = ctx.createBufferSource(), g = G(s.fondo ? 0 : s.gana || 1), v = { n, g, s, t: 0 }; n.buffer = b; n.connect(g); g.connect(s.fondo ? ganFon : ganSon);
    if (s.vuelta || s.fondo) { const [a, z] = s.vuelta || [0, b.duration]; n.loop = true; n.loopStart = a; n.loopEnd = z; }
    if (s.fondo) { for (const [k, w] of vivos) if (w.s.fondo) parar(k, 1.4); if (!prueba) { c.calla(); O.ultFon = s.id; recordar(); } rampa(g, s.gana || 1, 0.9); n.start(0, s.vuelta ? s.vuelta[0] : 0); }
    else { n.start(); if (!n.loop) { v.t = setTimeout(() => fin(s.id, v), b.duration * 1000); v.cola = setTimeout(() => { v.cae = true; agacha(); }, Math.max(150, (b.duration - Math.min(1.2, b.duration * 0.3)) * 1000)); } }
    vivos.set(s.id, v); v.desde = Date.now(); v.dura = n.loop ? 0 : b.duration; agacha(); uno(s.id); c.pintar();
  }
  const fin = (id, v) => { if (vivos.get(id) !== v) return; vivos.delete(id); try { v.g.disconnect(); } catch (e) {} agacha(); uno(id); c.pintar(); };
  function parar(id, seg) {
    const v = vivos.get(id); if (!v) return; clearTimeout(v.t); clearTimeout(v.cola); const q = seg || (v.s.fondo ? 1.6 : 0.16); rampa(v.g, 0, q); vivos.delete(id); setTimeout(() => { try { v.n.stop(); v.g.disconnect(); } catch (e) {} }, q * 1000 + 60); agacha(); uno(id); c.pintar();
  }
  /** El redoble sigue hasta el segundo toque, y entonces entra su platillo. */
  function rematar(id) { const r = de(id).remate; parar(id, 0.12); traer(r).then((b) => sonar(Object.assign({}, de(r), { id }), b)).catch(() => {}); }
  const pararTodo = (seg) => { pide.clear(); for (const k of [...vivos.keys()]) parar(k, seg); pintarPads(); };
  const agacha = () => c.agachar(!prueba && [...vivos.values()].some((v) => !v.s.fondo && !v.cae));
  /** La Cabina la llama diez veces por segundo: el fondo se hace a un lado cuando él habla o suena un efecto. */
  function nivelar(voz) { if (!ctx) return; const q = (voz ? 0.42 : 1) * ([...vivos.values()].some((v) => !v.s.fondo && !v.cae) ? 0.5 : 1); if (q !== vozAnt) { baja.gain.setTargetAtTime(q, ctx.currentTime, vozAnt == null || q < vozAnt ? 0.12 : 0.6); vozAnt = q; } }
  const fondo = () => { for (const v of vivos.values()) if (v.s.fondo) return v.s; return null; };
  /** Un fondo que entra solo cuando él no está: el último que usó, o el de oración. */
  const suyo = () => (de(O.ultFon) && de(O.ultFon).fondo ? O.ultFon : 'fondo-oracion');
  async function acompana() { if (!fondo()) { const id = suyo(), b = await traer(id); if (!fondo()) sonar(de(id), b); } return fondo(); }
  const pararFondo = (seg) => { const f = fondo(); if (f) parar(f.id, seg || 1.6); };

  /* ---------------- el tablero ---------------- */
  function delGrupo() { return grupo === 'favoritos' ? favs().map(de).filter(Boolean) : grupo === 'mios' ? mios : LISTA.filter((s) => s.g === grupo); }
  const colorDe = (s) => (s.mio ? 'mio' : (GRUPOS.find((g) => g[0] === s.g) || [])[2]);
  const abajo = (s) => (pide.has(s.id) ? 'Cargando…' : fallo.has(s.id) ? 'No se pudo bajar' : vivos.has(s.id) && s.remate && !vivos.get(s.id).cae ? 'Toca: platillo' : vivos.has(s.id) && s.fondo ? 'Sonando' : s.d || '');
  function pintarPads() {
    const z = $('sonidos'), l = delGrupo(), f = favs(); z.textContent = ''; z.dataset.elige = String(elige);
    l.forEach((s, k) => {
      const b = document.createElement('button'), pon = (e, t) => { const x = document.createElement(e); if (t) x.textContent = t; b.append(x); return x; }; b.type = 'button'; b.className = 'cb-pad'; b.dataset.sonido = s.id; b.dataset.k = colorDe(s); if (s.fondo) b.dataset.fondo = '';
      pon('i'); pon('b', s.n); pon('small'); const e = pon('em'); e.innerHTML = ESTRELLA; e.hidden = !f.includes(s.id) || grupo === 'favoritos'; if (grupo === 'favoritos' && !movil && k < 9 && !elige) pon('kbd', '⇧' + (k + 1));
      b.onclick = () => (elige ? marcar(s.id) : tocar(s.id)); z.append(b);
      if (elige && s.mio) { const q = document.createElement('div'); q.className = 'cb-mio'; q.innerHTML = '<input type="text" maxlength="28" aria-label="Nombre"><label class="cb-si"><input type="checkbox"><span>Se repite, como fondo</span></label><button type="button" class="cb-suave">Quitar</button>'; const [t, r] = q.querySelectorAll('input'); t.value = s.n; r.checked = !!s.fondo; t.onchange = () => { s.n = t.value.trim() || s.n; guardar(s); }; r.onchange = () => { parar(s.id); s.fondo = r.checked; guardar(s); }; q.lastChild.onclick = () => quitar(s); z.append(q); }
      uno(s.id);
    });
    const n = grupo === 'mios' && !mios.length ? 'Aquí van los tuyos: tu cortina, la voz de un hermano, un efecto que te guste. Se guardan solo en este equipo.' : grupo === 'fondos' ? 'Suenan sin parar y bajan solos cuando hablas. Al poner una canción, el fondo se va.' : elige ? 'Toca los que quieras tener a mano. Hasta ' + TOPE_FAV + '.' : grupo === 'favoritos' && !l.length ? 'Toca «Elegir favoritos» y marca los que más uses.' : '';
    clearTimeout(diceT); nota(n); $('son-elige').setAttribute('aria-pressed', String(elige)); $('son-elige').lastChild.textContent = elige ? 'Listo' : grupo === 'mios' ? 'Cambiar o quitar' : 'Elegir favoritos'; document.querySelectorAll('#cb-son-g button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.grupo === grupo)));
  }
  let notaFija = '', diceT = 0;
  const nota = (t) => { notaFija = t; const p = $('son-nota'); p.dataset.tono = ''; p.textContent = t; p.hidden = !t; };
  const dice = (t, tono) => { const p = $('son-nota'); p.hidden = false; p.dataset.tono = tono || ''; p.textContent = t; clearTimeout(diceT); diceT = setTimeout(() => nota(notaFija), 6000); };
  function uno(id) {
    const b = $('sonidos').querySelector('[data-sonido="' + id + '"]'), s = de(id); if (!b || !s) return; const v = vivos.get(id), i = b.firstChild; b.setAttribute('aria-pressed', String(!!v)); b.toggleAttribute('data-espera', pide.has(id)); b.toggleAttribute('data-sigue', !!v && !v.dura); b.querySelector('small').textContent = abajo(s);
    i.style.transition = 'none'; i.style.transform = ''; if (v && v.dura) { const q = (Date.now() - v.desde) / 1000; i.style.transform = `scaleX(${Math.min(1, q / v.dura)})`; void i.offsetWidth; i.style.transition = 'transform ' + Math.max(0, v.dura - q) + 's linear'; i.style.transform = 'scaleX(1)'; }
  }
  const destella = (id, seg) => { const b = $('sonidos').querySelector('[data-sonido="' + id + '"]'); if (!b) return; b.setAttribute('aria-pressed', 'true'); setTimeout(() => uno(id), seg * 1000); };
  const ver = (g) => { grupo = g; O.grupoSon = g; recordar(); pintarPads(); preparar(); };
  function marcar(id) { const f = favs().slice(), k = f.indexOf(id); if (k >= 0) f.splice(k, 1); else if (f.length >= TOPE_FAV) { dice('Ya tienes ' + TOPE_FAV + '. Quita uno para poner otro.', 'ojo'); return; } else f.push(id); O.favs = f; recordar(); const t = $('sonidos').scrollTop; pintarPads(); $('sonidos').scrollTop = t; }

  /* ---------------- los míos ---------------- */
  const caja = (modo, fn) => new Promise((si, no) => {
    const r = indexedDB.open('af-cabina', 1); r.onupgradeneeded = () => r.result.createObjectStore('sonidos', { keyPath: 'id' }); r.onerror = () => no(r.error);
    r.onsuccess = () => { const db = r.result, t = db.transaction('sonidos', modo), q = fn(t.objectStore('sonidos')); t.oncomplete = () => { db.close(); si(q && q.result); }; t.onabort = t.onerror = () => { db.close(); no(t.error); }; };
  });
  const guardar = ({ id, n, d, fondo: f, gana, blob, cuando }) => caja('readwrite', (t) => t.put({ id, n, d, fondo: f, gana, blob, cuando, mio: true })).catch(() => dice('No se pudo guardar en este equipo.', 'mal'));
  async function quitar(s) { parar(s.id); mios = mios.filter((m) => m !== s); hechos.delete(s.id); if (O.favs) { O.favs = O.favs.filter((k) => k !== s.id); recordar(); } pintarPads(); await caja('readwrite', (t) => t.delete(s.id)).catch(() => {}); }
  /** El volumen de cada uno se empareja con los demás: se mide su parte más fuerte y nunca se pasa del tope. */
  function emparejar(b) {
    const d = b.getChannelData(0), e = b.numberOfChannels > 1 ? b.getChannelData(1) : d, w = Math.round(b.sampleRate * 0.4); let m = 0, p = 0;
    for (let i = 0; i < d.length; i += w >> 1) { let s = 0; const z = Math.min(d.length, i + w); for (let k = i; k < z; k++) { const x = d[k], y = e[k]; s += x * x + y * y; const a = Math.max(Math.abs(x), Math.abs(y)); if (a > p) p = a; } m = Math.max(m, s / (2 * w)); }
    return Math.min(6, 0.26 / (Math.sqrt(m) + 1e-6), 1.3 / (p + 1e-6));
  }
  async function anadir(archivos) {
    motor(); let bien = 0, ult = null;
    for (const f of archivos) {
      if (f.size > TOPE_MIO) { dice('«' + f.name + '» pesa demasiado: hasta 30 MB.', 'mal'); continue; } dice('Preparando «' + f.name + '»…');
      try { const b = await abrir(await f.arrayBuffer()), id = 'mio-' + Date.now().toString(36) + bien, t = (f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Mi sonido').slice(0, 28); ult = { id, n: t.charAt(0).toUpperCase() + t.slice(1), d: b.duration < 60 ? Math.max(1, Math.round(b.duration)) + ' s' : Math.round(b.duration / 60) + ' min', fondo: b.duration > 45, gana: emparejar(b), blob: f, cuando: Date.now(), mio: true }; await guardar(ult); mios.push(ult); hechos.set(id, b); bien++; }
      catch (e) { dice('«' + f.name + '» no se pudo abrir: no parece un archivo de sonido.', 'mal'); return; }
    }
    if (bien) { grupo = 'mios'; O.grupoSon = grupo; recordar(); pintarPads(); asoma(); dice(bien === 1 ? '«' + ult.n + '» quedó en «Míos».' : bien + ' sonidos quedaron en «Míos».'); }
  }
  caja('readonly', (t) => t.getAll()).then((l) => { mios = (l || []).sort((a, b) => a.cuando - b.cuando); pintarPads(); }).catch(() => {});

  /** El grupo abierto, a la vista en la fila de arriba. */
  function asoma() { const z = $('son-g'), b = z.querySelector('[aria-pressed=true]'); if (b) z.scrollTo({ left: b.offsetLeft - z.offsetLeft - (z.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' }); }
  document.querySelectorAll('#cb-son-g button').forEach((b) => { b.onclick = () => { ver(b.dataset.grupo); asoma(); }; });
  $('son-elige').onclick = () => { elige = !elige; pintarPads(); }; $('son-mas').querySelector('input').onchange = (e) => { const l = [...e.target.files]; e.target.value = ''; if (l.length) anadir(l); };
  $('e-vol').value = O.volSon == null ? 80 : O.volSon; $('e-vol').oninput = (e) => { O.volSon = Number(e.target.value); recordar(); if (ctx) ganSon.gain.setTargetAtTime(volE(), ctx.currentTime, 0.03); };
  $('e-fon').value = O.volFon == null ? 80 : O.volFon; $('e-fon').oninput = (e) => { O.volFon = Number(e.target.value); recordar(); if (ctx) ganFon.gain.setTargetAtTime(volF(), ctx.currentTime, 0.03); };
  grupo = ['favoritos', ...GRUPOS.map((g) => g[0])].includes(O.grupoSon) ? O.grupoSon : 'favoritos'; pintarPads();

  return { conectar, preparar, tocar, parar, pararTodo, pararFondo, nivelar, fondo, acompana, alistarFondo: () => traer(suyo()).catch(() => {}), suenan: () => (prueba ? 0 : vivos.size), largo: () => [...vivos.values()].some((v) => !v.dura || v.dura > 2.5),
    probar: (si) => { prueba = si; pararTodo(0.05); }, favorito: (k) => { const id = favs()[k]; if (id) tocar(id); }, _: () => ({ vivos: [...vivos.keys()], hechos: hechos.size, pide: [...pide], fallo: [...fallo], grupo, favs: favs(), mios: mios.map((m) => ({ id: m.id, n: m.n, gana: m.gana, fondo: m.fondo })), fondo: (fondo() || {}).id || '', volumen: ganSon ? ganSon.gain.value : 0, baja: baja ? baja.gain.value : 1 }) };
}
