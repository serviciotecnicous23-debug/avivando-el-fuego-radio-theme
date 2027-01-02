/* ============================================================================
   EL DIARIO DE CADA PROGRAMA · de aquí salen los reportes (v36)
   Mientras está al aire o grabando se apunta qué pasó y cuándo: canciones, separadores, sonidos, el micrófono, los invitados, los
   cortes, cuántos oían, y cuánto de cada minuto fue voz, música o invitados. No se graba nada de lo que se dice.
   · Se escribe en este aparato cada pocos segundos: si se cierra la página o se acaba la batería, el reporte sale igual.
   · Se le manda a la web por el marco de los mensajes (marcos.js), al empezar, cada minuto y al terminar. Sin internet o sin haber
     entrado, espera aquí y sale la próxima vez.
   Casi todo se sabe mirando dos veces por segundo cómo está la Cabina; los separadores, los sonidos y los invitados avisan ellos.
   ========================================================================== */
const TOPE = { hechos: 4000, oyentes: 2000, minutos: 720 }, SEMANA = 7 * 864e5;

function almacen() {
  const mem = { programas: new Map(), hechos: new Map() }; let db = null;
  const abre = () => db || (db = new Promise((si, no) => {
    const r = indexedDB.open('af-diario', 1); r.onerror = () => no(r.error); r.onupgradeneeded = () => { ['programas', 'hechos'].forEach((k) => r.result.createObjectStore(k, { keyPath: 'clave' })); };
    r.onsuccess = () => { const d = r.result; d.onclose = () => { db = null; }; d.onversionchange = () => { d.close(); db = null; }; si(d); };
  }).catch((e) => { db = null; throw e; }));
  const caja = async (k, modo, fn) => { const d = await abre(); return new Promise((si, no) => { const t = d.transaction([k], modo), q = fn(t.objectStore(k)); t.oncomplete = () => si(q && q.result); t.onabort = t.onerror = () => no(t.error); }); };
  return {
    pon: (k, x) => caja(k, 'readwrite', (t) => t.put(x)).catch(() => { mem[k].set(x.clave, x); }),
    quita: (k, id) => { mem[k].delete(id); return caja(k, 'readwrite', (t) => t.delete(id)).catch(() => {}); },
    todos: async (k) => { let l = []; try { l = await caja(k, 'readonly', (t) => t.getAll()); } catch (e) {} return l.concat([...mem[k].values()]); }
  };
}
const nueva = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
const texto = (t) => String(t || '').slice(0, 160);

/** c: movil, correo(que, datos, ms) → promesa, mira() → cómo está la Cabina ahora, empieza(), cuentas() (los invitados) */
export function montarBitacora(c) {
  const disco = almacen(); let P = null, antes = null, visto = 0, escrito = 0, mandado = 0, muestraEn = 0, porque = '', vaciando = false, ultima = null;

  const ms = () => Date.now() - P.empezo;
  function anota(que, datos) { if (!P || P.hechos.length >= TOPE.hechos) return; P.hechos.push(datos ? [ms(), que, datos] : [ms(), que]); }
  /** Así viaja: los segundos, redondos. */
  const limpio = (p) => ({ clave: p.clave, tipo: p.tipo, titulo: p.titulo, habla: p.habla, empezo: p.empezo, termino: p.termino, hechos: p.hechos, oyentes: p.oyentes, minutos: Array.from(p.minutos, (m) => (m || [0, 0, 0]).map((n) => Math.min(60, Math.round(n)))), aparato: p.aparato, grabacion: p.grabacion });
  const guardar = () => { if (!P) return; escrito = Date.now(); P.late = escrito; disco.pon('programas', P); };
  async function mandar(p) { mandado = Date.now(); try { await c.correo('programa', limpio(p)); p.enviado = p.termino ? p.termino : 0; p.falla = 0; return true; } catch (e) { if (e && e.motivo === 'no') p.falla = (p.falla || 0) + 1; return false; } }

  function empezar(y, tipo) {
    P = { clave: nueva(), tipo, titulo: texto(y.titulo), habla: texto(y.habla), empezo: y.desde || Date.now(), termino: null, hechos: [], oyentes: [], minutos: [], aparato: c.movil ? 'telefono' : 'computadora', grabacion: null, late: Date.now(), enviado: 0 };
    antes = { mic: true, cancion: '', fondo: '', efecto: '', titulo: P.titulo + '|' + P.habla, caida: 0, fuera: 0, pausa: false }; porque = ''; visto = Date.now(); muestraEn = mandado = 0; anota('sale'); c.empieza(); guardar();
  }
  function terminar() {
    const p = P; c.cuentas(); cambios(Object.assign(c.mira(), { cancion: null, fondo: null, fase: p.tipo === 'vivo' ? 'aire' : 'graba', pausa: false })); anota('termina', porque ? { porque: texto(porque) } : null); p.termino = Date.now(); P = null; p.late = p.termino;
    if (p.termino - p.empezo < 3000) { disco.quita('programas', p.clave); return; } disco.pon('programas', p); ultima = { clave: p.clave, ida: mandar(p).then((bien) => { disco.pon('programas', p); return bien; }) };
  }
  /** Lo que es distinto de la última vez que se miró. */
  function cambios(y) {
    const a = antes, ahora = Date.now(), mic = y.flujo && !y.mudo; if (mic !== a.mic) { a.mic = mic; anota('mic', { si: mic }); }
    const m = y.cancion, k = m ? (m.id || '') + '|' + m.t : ''; if (k !== a.cancion) { if (a.cancion && !k) anota('cancion-fin'); a.cancion = k; if (m) { const d = { t: texto(m.t) }; if (m.a) d.a = texto(m.a); if (m.id && !m.f) d.id = String(m.id).slice(0, 40); if (m.s) d.s = Math.round(m.s); anota('cancion', d); } }
    const f = y.fondo ? y.fondo.n : ''; if (f !== a.fondo) { a.fondo = f; if (f) anota('fondo', { t: texto(f) }); else anota('fondo-fin'); }
    if (y.efecto !== a.efecto) { a.efecto = y.efecto; anota('voz', y.efecto ? { t: texto(y.efecto) } : {}); }
    const t = texto(y.titulo) + '|' + texto(y.habla); if (t !== a.titulo) { a.titulo = t; P.titulo = texto(y.titulo); P.habla = texto(y.habla); anota('titulo', { t: P.titulo, h: P.habla }); }
    if (y.fase === 'volviendo' && !a.caida) { a.caida = ahora; a.cedio = y.cedida; anota(y.cedida ? 'cede' : 'corte'); } else if (y.fase === 'aire' && a.caida) { const s = Math.round((ahora - a.caida) / 1000); a.caida = 0; if (a.cedio) anota('retoma'); else anota('vuelve', { s }); }
    if (y.fuera && !a.fuera) { a.fuera = ahora; anota('fuera'); } else if (!y.fuera && a.fuera) { anota('dentro', { s: Math.round((ahora - a.fuera) / 1000) }); a.fuera = 0; }
    if (y.pausa !== a.pausa) { a.pausa = y.pausa; anota(y.pausa ? 'pausa' : 'sigue'); }
  }
  /** Dos veces por segundo. Con la página escondida el navegador la llama menos: se cuenta lo que pasó de verdad. */
  function tic() {
    const ahora = Date.now(), y = c.mira(), vivo = y.fase === 'aire' || y.fase === 'volviendo'; if (!P) { if (y.fase === 'aire' || y.fase === 'graba') empezar(y, y.fase === 'graba' ? 'grabado' : 'vivo'); else return; }
    if (P.tipo === 'vivo' ? !vivo : y.fase !== 'graba') { terminar(); return; } cambios(y); const pasa = Math.min(3000, ahora - visto) / 1000, k = Math.floor(ms() / 60000); visto = ahora;
    if (k >= 0 && k < TOPE.minutos && !y.pausa && y.fase !== 'volviendo') { const q = P.minutos[k] || (P.minutos[k] = [0, 0, 0]); if (y.habla1) q[0] += pasa; if (y.suena) q[1] += pasa; if (y.ellos) q[2] += pasa; }
    /* cada medio minuto, y cuando cambia */ const mu = P.oyentes[P.oyentes.length - 1]; if (P.tipo === 'vivo' && y.oyentes != null && ahora - muestraEn > (mu && mu[1] !== y.oyentes ? 3000 : 30000) && P.oyentes.length < TOPE.oyentes) { muestraEn = ahora; P.oyentes.push([ms(), y.oyentes]); }
    if (ahora - escrito > 5000) guardar(); if (ahora - mandado > (mandado ? 60000 : 4000) && ms() > 4000) mandar(P);
  }

  /* ---------------- lo que se hace fuera de un programa ---------------- */
  let espera = 0; function hizo(que, frase, datos) { disco.pon('hechos', { clave: nueva(), cuando: Date.now(), que, texto: texto(frase), datos: datos || {} }); clearTimeout(espera); espera = setTimeout(vaciar, 2500); }
  /** Lo que quedó sin mandar: de una página que se cerró, sin internet o sin sesión. */
  async function vaciar() {
    if (vaciando) return; vaciando = true;
    try {
      const h = await disco.todos('hechos'); for (let i = 0; i < h.length; i += 100) { const l = h.slice(i, i + 100); try { await c.correo('hechos', { hechos: l }); } catch (e) { if (!e || e.motivo !== 'no') break; if (Date.now() - l[0].cuando < SEMANA) break; } for (const x of l) await disco.quita('hechos', x.clave); }
      for (const p of await disco.todos('programas')) {
        if (P && p.clave === P.clave) continue; if (!p.termino) { if (Date.now() - p.late < 120000) continue; p.termino = p.late; p.hechos.push([p.termino - p.empezo, 'termina', { porque: 'Se cerró la página' }]); if (p.termino - p.empezo < 3000) { await disco.quita('programas', p.clave); continue; } await disco.pon('programas', p); }
        if (p.enviado) { if (Date.now() - p.termino > SEMANA) await disco.quita('programas', p.clave); continue; } if (p.falla > 4) continue; const bien = await mandar(p); await disco.pon('programas', p); if (!bien) break;
      }
    } finally { vaciando = false; }
  }
  setTimeout(vaciar, 15000); setInterval(vaciar, 5 * 60000); window.addEventListener('online', () => setTimeout(vaciar, 4000)); window.addEventListener('pagehide', guardar);

  return {
    tic, anota, hizo,
    /** El del programa que acaba de terminar, cuando la web ya lo tiene: su clave, o nada si no llegó. */
    async reporte() { tic(); const u = ultima; return u && await Promise.race([u.ida, new Promise((ok) => setTimeout(ok, 7000))]) ? u.clave : ''; }, porque: (t) => { porque = t; }, clave: () => (P ? P.clave : ''),
    /** Ya guardó en la radio lo que grabó: su reporte sabe cuál es. */
    async guardada({ creada, id, s }) { const p = (await disco.todos('programas')).filter((x) => x.tipo === 'grabado' && Math.abs(x.empezo - creada) < 20000).sort((a, b) => Math.abs(a.empezo - creada) - Math.abs(b.empezo - creada))[0]; if (!p) return; p.grabacion = { id, s: Math.round(s) }; await mandar(p); await disco.pon('programas', p); },
    _: () => ({ programa: P && limpio(P), todos: () => disco.todos('programas'), hechos: () => disco.todos('hechos'), vaciar })
  };
}
