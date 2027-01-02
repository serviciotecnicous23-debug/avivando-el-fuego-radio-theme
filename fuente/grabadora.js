/* ============================================================================
   LA GRABADORA · grabar sin salir al aire, con lo mismo que se transmite (v35)
   Toma el sonido justo donde lo toma la emisora (voz con sus efectos, música, separadores y sonidos), así que lo que se
   oye es lo que queda. Nada pasa por la emisora hasta que él toca «Guardar en la radio».
   · Cada tres segundos lo grabado queda escrito en este equipo: si se cierra la página o se acaba la batería, está ahí.
   · Lo grabado no se toca: una pausa, «quitar 5 segundos» o un recorte solo cambian qué tramos cuentan. Por eso se pueden
     devolver. El archivo se arma al guardar.
   · Un teléfono corta el micrófono al salir de la página: la grabación se pone en pausa sola y sigue donde iba.
   ========================================================================== */

import { paso, formatoDe, compresor, medidor, dbDe, volumenDe, sinSilencios, rehacer, enM4A, enOGG } from './archivo.js';

const TROZO = 3, CORTA = 90, TOPE = 3 * 3600;             // segundos: lo que se escribe de una vez, hasta dónde se propone «Jingle» y el máximo
const META = -14;                                          // volumen final, en LUFS: el de los separadores que ya suenan en la radio
const OYENTE = `const N=2048,P=1/480;class G extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(N*2);this.i=0;this.g=0;this.a=0;this.f=0;this.port.onmessage=(e)=>{this.a=e.data?1:0;this.f=1}}
sacar(){const n=this.i;if(!n)return;const d=new Float32Array(n*2);d.set(this.b.subarray(0,n));d.set(this.b.subarray(N,N+n),n);this.i=0;this.port.postMessage(d,[d.buffer])}
process(e){const L=e[0][0];if(!L)return true;const R=e[0][1]||L;for(let k=0;k<L.length;k++){if(this.g<this.a)this.g=Math.min(1,this.g+P);else if(this.g>this.a)this.g=Math.max(0,this.g-P);if(!this.a&&!this.g)continue;this.b[this.i]=L[k]*this.g;this.b[N+this.i]=R[k]*this.g;if(++this.i===N)this.sacar()}
if(this.f&&!this.a&&!this.g){this.f=0;this.sacar();this.port.postMessage('fin')}return true}}registerProcessor('af-graba',G)`;

export const PARTE_PARA = (I) => `
      <div class="cb-para" id="cb-para" role="group" aria-label="Qué vas a hacer"><button type="button" data-para="vivo" aria-pressed="true">${I.antena}En vivo</button><button type="button" data-para="grabar" aria-pressed="false">${I.punto}Grabar</button><button type="button" id="cb-para-mis">${I.disco}Programas</button></div>`;
export const PARTE_PAUSA = (I) => `
        <div class="cb-pausa" id="cb-pausa" role="group" aria-label="Grabación en pausa" hidden><p>¿Te equivocaste? Quita lo último y sigue desde ahí.</p><div><button type="button" id="cb-g-oir">${I.play}Oír el final</button><button type="button" id="cb-g-dev" hidden>Devolver</button><button type="button" data-quita="5">Quitar 5 segundos</button><button type="button" data-quita="15">Quitar 15 segundos</button></div></div>`;
export const BOTON_PAUSA = '<button type="button" class="cb-llave cb-graba" id="cb-g-pausa" hidden><i></i><span><b></b><small></small></span></button>';
export const PARTE_FICHA = (I) => `
  <div class="cb-hoja cb-grande cb-ficha" id="cb-ficha" hidden role="dialog" aria-modal="true" aria-labelledby="cb-f-t"><div class="cb-papel">
    <div class="cb-bib-alto"><h2 id="cb-f-t">Tu grabación</h2><button type="button" class="cb-redondo" id="cb-f-x" aria-label="Cerrar">${I.quitar}</button></div>
    <div class="cb-f-cuerpo" id="cb-f-cuerpo">
      <div class="cb-onda" id="cb-f-onda"><canvas id="cb-f-pinta" aria-hidden="true"></canvas><i id="cb-f-aqui"></i>
        <button type="button" class="cb-tope" id="cb-f-de" role="slider" aria-label="Dónde empieza"></button><button type="button" class="cb-tope" id="cb-f-a" role="slider" aria-label="Dónde termina"></button></div>
      <div class="cb-f-toca"><button type="button" class="cb-redondo" id="cb-f-oye" aria-label="Oír la grabación">${I.play}</button><p><b id="cb-f-va">0:00</b><small id="cb-f-dura"></small></p><button type="button" class="cb-suave" id="cb-f-desde">Que empiece aquí</button><button type="button" class="cb-suave" id="cb-f-hasta">Que termine aquí</button></div>
      <div class="cb-dos" role="group" aria-label="Qué es"><button type="button" data-tipo="jingle">Jingle<small>Corto, entre canciones</small></button><button type="button" data-tipo="programa">Programa<small>Para poner a una hora</small></button></div>
      <label>Nombre<input id="cb-f-nombre" type="text" maxlength="80" autocomplete="off"></label>
      <div id="cb-f-jingle"><label class="cb-si"><input id="cb-f-suena" type="checkbox"><span>Que suene en la radio, entre canciones</span></label><label class="cb-si"><input id="cb-f-mano" type="checkbox"><span>Tenerlo a mano en mis separadores</span></label></div>
      <label class="cb-si"><input id="cb-f-silen" type="checkbox"><span>Quitar el silencio del principio y del final</span></label>
      <label class="cb-si"><input id="cb-f-pareja" type="checkbox"><span>Dejar el volumen parejo con lo demás de la radio</span></label>
      <div class="cb-f-otros"><button type="button" class="cb-enlace" id="cb-f-baja">Descargar</button><button type="button" class="cb-enlace" id="cb-f-otra">Grabar otra vez</button><button type="button" class="cb-enlace" id="cb-f-borra">Borrar</button></div>
    </div>
    <div class="cb-f-pie"><p id="cb-f-dice" role="status" hidden></p><i class="cb-progreso" id="cb-f-prog" hidden><b></b></i><div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-f-guarda">Guardar en la radio</button></div></div>
  </div></div>`;

/* ---------------- lo que queda escrito en este equipo ---------------- */
function almacen() {
  const mem = { piezas: new Map(), trozos: new Map() }; let db = null, sinDisco = false;
  const abre = () => db || (db = new Promise((si, no) => {
    const r = indexedDB.open('af-grabaciones', 1); r.onerror = () => no(r.error); r.onblocked = () => no(new Error('ocupada'));
    r.onupgradeneeded = () => { r.result.createObjectStore('piezas', { keyPath: 'id' }); r.result.createObjectStore('trozos', { keyPath: ['id', 'k'] }); };
    r.onsuccess = () => { const d = r.result; d.onclose = () => { db = null; }; d.onversionchange = () => { d.close(); db = null; }; si(d); };
  }).catch((e) => { db = null; throw e; }));
  const caja = async (que, modo, fn) => { const d = await abre(); return new Promise((si, no) => { const t = d.transaction(que, modo), q = fn(t); t.oncomplete = () => si(q && q.result); t.onabort = t.onerror = () => no(t.error || new Error('no se guardó')); }); };
  const rango = (id) => IDBKeyRange.bound([id, 0], [id, 1e9]);
  return {
    sinDisco: () => sinDisco,
    pieza: (p) => (sinDisco ? Promise.resolve(mem.piezas.set(p.id, p)) : caja(['piezas'], 'readwrite', (t) => t.objectStore('piezas').put(p))).catch((e) => { sinDisco = true; mem.piezas.set(p.id, p); throw e; }),
    trozo: (x, p) => { if (sinDisco) { mem.trozos.set(x.id + ':' + x.k, x); return Promise.resolve(); } return caja(['piezas', 'trozos'], 'readwrite', (t) => { t.objectStore('trozos').put(x); return t.objectStore('piezas').put(p); }); },
    enMemoria(x) { mem.trozos.set(x.id + ':' + x.k, x); },
    async piezas() { let l = []; try { l = await caja(['piezas'], 'readonly', (t) => t.objectStore('piezas').getAll()); } catch (e) {} return l.filter((p) => !mem.piezas.has(p.id)).concat([...mem.piezas.values()]); },
    async trozos(id) { let l = []; try { l = await caja(['trozos'], 'readonly', (t) => t.objectStore('trozos').getAll(rango(id))); } catch (e) {} const m = [...mem.trozos.values()].filter((x) => x.id === id && !l.some((y) => y.k === x.k)); return l.concat(m).sort((a, b) => a.k - b.k); },
    async borrar(id) { mem.piezas.delete(id); [...mem.trozos.keys()].forEach((k) => { if (k.indexOf(id + ':') === 0) mem.trozos.delete(k); }); try { await caja(['piezas', 'trozos'], 'readwrite', (t) => { t.objectStore('trozos').delete(rango(id)); return t.objectStore('piezas').delete(id); }); } catch (e) {} }
  };
}

const corto = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
const cuantos = (t) => t.reduce((n, [d, h]) => n + h - d, 0);
/** Los tramos que quedan al tomar solo de «a» a «b», contando lo que ya se había quitado. */
function recortar(tramos, a, b) { const r = []; let o = 0; for (const [d, h] of tramos) { const x = Math.max(a - o, 0), y = Math.min(b - o, h - d); if (y > x) r.push([d + x, d + y]); o += h - d; } return r; }
/** Los que van seguidos se juntan: así se sabe dónde hay un corte de verdad. */
const seguidos = (t) => t.reduce((r, [d, h]) => { const u = r[r.length - 1]; if (h > d) { if (u && u[1] === d) u[1] = h; else r.push([d, h]); } return r; }, []);

/**
 * c: $, I, O, recordar, motor, movil, hoja, cerrarHoja, tapar, atras, faltar, contarle, pintar, mesa(), efectos(), audifonos, programas(), abrirMic, voz(si cerrada),
 *    yo() → { mudo, callado, flujo, oida, conSenal }, nodo() → donde se toma el sonido, chorro() → lo mismo como señal, casa(), fase(f), despierta(), suelta(), esperarVoz(fn)
 */
export function montarGrabadora(c) {
  const { $, I, O, recordar } = c, disco = almacen(), poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  let va = null, para = 'vivo', segundo = null, piezas = []; const listos = new WeakSet();

  /* ======================================================================
     GRABAR
     ====================================================================== */
  let empezando = false;
  async function empezar() { if (empezando || va) return; empezando = true; try { await alistar(); } finally { empezando = false; } }
  async function alistar() {
    c.faltar(''); const q = await preparar();
    if (!q) return c.faltar(/iPhone|iPad/.test(navigator.userAgent) ? 'Para grabar aquí, este iPhone necesita una versión más nueva de iOS. Actualízalo o usa otro equipo.' : 'Este navegador no puede grabar aquí. Abre la cabina en Chrome o en Edge.');
    const y = c.yo(); if (!y.flujo && !y.callado) { if (!(await c.abrirMic())) return c.faltar('Primero hay que abrir el micrófono.'); c.audifonos.abierto(); }
    c.voz(!c.yo().flujo || c.yo().callado); if (c.yo().oida || c.yo().mudo) contar(q); else c.esperarVoz(() => contar(q));
  }
  /** Con audífonos de alta calidad o por Bluetooth el equipo trabaja a un ritmo que nadie comprime: entonces se pasa por un segundo motor, a 48 000. */
  async function preparar() {
    const ctx = c.motor(), f = await formatoDe(ctx.sampleRate); if (f) return { ctx, f, hz: ctx.sampleRate }; const g = await formatoDe(48000); if (!g) return null;
    try { segundo = segundo || new AudioContext({ sampleRate: 48000 }); return { ctx: segundo, f: g, hz: 48000, puente: true }; } catch (e) { return null; }
  }
  function contar(donde) {
    let q = 3, t = 0; c.mesa().cerrar(); c.traer(); const entra = c.entrada(), fin = () => { clearTimeout(t); c.pronto(false); c.cerrarHoja(); }, mudo = c.yo().mudo; c.pronto(true);
    c.hoja('Empieza a grabar en', '<p class="cb-cuenta" id="cb-cuenta">3</p><p>Esto <b>no sale al aire</b>. ' + (entra ? 'Primero suena tu entrada' + (mudo ? ', con tu micrófono cerrado.' : ' y tu micrófono se abre solo cuando acabe.') : mudo ? 'Tu micrófono está cerrado: se graban la música y los sonidos, <b>pero no tu voz</b>.' : 'Se graba lo mismo que oyes: tu voz, la música y los sonidos.') + '</p>', (mudo ? [['Abrir mi micrófono', () => { fin(); c.habla(); empezar(); }]] : []).concat(c.hayEntrada() ? [[entra ? 'Sin la entrada' : 'Con mi entrada', () => { fin(); c.cambiaEntrada(); empezar(); }]] : [], [['Todavía no', fin]]));
    const sigue = () => { if ($('hoja').hidden) { c.pronto(false); return; } const n = $('cuenta'); if (n) n.textContent = q; if (q-- > 0) t = setTimeout(sigue, 1000); else { fin(); c.alistarEntrada(entra); arrancar(donde); } }; sigue();
  }
  async function arrancar({ ctx, f, hz, puente }) {
    const d = new Date(); c.faltar(''); c.motor(); if (puente) ctx.resume().catch(() => {});
    try { if (!listos.has(ctx)) { const u = URL.createObjectURL(new Blob([OYENTE], { type: 'text/javascript' })); await ctx.audioWorklet.addModule(u); URL.revokeObjectURL(u); listos.add(ctx); } } catch (e) { return c.faltar('No se pudo encender la grabadora. Cierra la página, vuelve a abrirla e intenta otra vez.'); }
    const g = va = { p: { id: 'g' + d.getTime().toString(36), creada: d.getTime(), late: Date.now(), estado: 'graba', f, hz, desc: null, tramos: [[0, 0]], n: 0, titulo: '', tipo: '' }, tam: [], van: 0, latio: 0, k: 0, buf: [], pausa: false, quitado: [], cola: Promise.resolve(), cancion: false, fin: null, mal: '' };
    g.mide = medidor(f, hz); g.cada = Math.round(TROZO / paso(f, hz)); encender(g);
    g.nodo = new AudioWorkletNode(ctx, 'af-graba', { numberOfInputs: 1, numberOfOutputs: 1, channelCount: 2, channelCountMode: 'explicit', channelInterpretation: 'speakers' });
    g.nodo.port.onmessage = (e) => { if (e.data === 'fin') { if (g.fin) g.fin(); return; } if (g.cerrado) return; g.mide.poner(e.data); try { g.com.poner(e.data); } catch (x) { fallo(g, x); } };
    g.nada = ctx.createGain(); g.nada.gain.value = 0; g.de = puente ? ctx.createMediaStreamSource(c.chorro()) : c.nodo(); g.de.connect(g.nodo); g.nodo.connect(g.nada); g.nada.connect(ctx.destination);   // conectado a nada audible, pero conectado: si no, algunos navegadores no lo mueven
    c.fase('graba'); g.nodo.port.postMessage(1); c.ponerEntrada(); c.atras.abrir(porAtras); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
    disco.pieza(g.p).catch(() => sinSitio(g)); c.despierta(); c.pintar();
  }
  /** El botón de atrás del teléfono no se lleva la grabación: pregunta. */
  const porAtras = () => { terminar(); return false; };
  const encender = (g) => { g.com = compresor(g.p.f, g.p.hz, (b, x) => { if (x && !g.p.desc) g.p.desc = x; g.tam.push(b.length); g.buf.push(b); if (g.buf.length >= g.cada) escribir(g); }, (e) => fallo(g, e)); };
  function fallo(g, e) { if (g.mal || va !== g) return; g.mal = String(e && e.message || e); pausar().then(() => c.contarle('La grabación se detuvo sola. Lo grabado está a salvo: toca «Terminar» para oírlo.')); }
  function sinSitio(g) { if (g.avisado) return; g.avisado = true; c.contarle('Este equipo no tiene sitio para ir guardando. Sigue, pero no cierres la página hasta guardarla en la radio.'); }

  /** Lo que falta por escribir en el equipo. La medida de cada cuadro va con él. */
  function escribir(g) {
    const n = g.buf.length; if (!n) return g.cola; while (g.mide.pico.length < g.van + n) { g.mide.pico.push(0); g.mide.fuerza.push(0); }
    const d = g.van, x = { id: g.p.id, k: g.k++, d, b: new Blob(g.buf), tam: Uint16Array.from(g.tam.slice(d, d + n)), pico: Uint8Array.from(g.mide.pico.slice(d, d + n)), fuerza: Float32Array.from(g.mide.fuerza.slice(d, d + n)) };
    g.buf = []; g.van += n; g.p.n = g.van; g.p.late = Date.now(); if (!g.lista) g.p.tramos[g.p.tramos.length - 1][1] = g.van;
    const p = Object.assign({}, g.p, { tramos: g.p.tramos.map((t) => t.slice()) }); g.cola = g.cola.then(() => disco.trozo(x, p)).catch(() => { disco.enMemoria(x); sinSitio(g); }); return g.cola;
  }
  /** Lo que lleva grabado y cuenta, en segundos. */
  const dura = () => { if (!va) return 0; const t = va.p.tramos, u = va.pausa ? 0 : va.mide.pico.length - t[t.length - 1][1]; return (cuantos(t) + Math.max(0, u)) * paso(va.p.f, va.p.hz); };

  async function pausar() {
    const g = va; if (!g) return; if (g.pausa) { while (va === g && !g.lista) await new Promise((ok) => setTimeout(ok, 40)); return; } g.pausa = true; g.cancion = !!c.mesa().cancion(); if (g.cancion) c.mesa().alternar(); c.pintar(); pintar();
    await new Promise((ok) => { g.fin = ok; g.nodo.port.postMessage(0); setTimeout(ok, 400); }); g.fin = null; g.cerrado = true;   // lo que llegue tarde, tras una llamada, ya no entra
    try { await g.com.acabar(); } catch (e) {} g.mide.pico.length = g.mide.fuerza.length = Math.min(g.mide.pico.length, g.tam.length); escribir(g); g.p.tramos[g.p.tramos.length - 1][1] = g.van; g.p.tramos = seguidos(g.p.tramos); if (!g.p.tramos.length) g.p.tramos = [[0, 0]]; g.quitado = [];
    await g.cola; g.lista = true; pintar(); if (!$('pausa').hidden) $('pausa').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  let reanudando = false;
  async function seguir() { if (reanudando) return; reanudando = true; pintar(); try { await reanudar(); } finally { reanudando = false; pintar(); } }
  async function reanudar() {
    const g = va; if (!g || !g.pausa || !g.lista) return; parar(); c.faltar(''); const y = c.yo();
    if (!y.mudo && (!y.flujo || Date.now() - y.conSenal > 1500)) { if (!(await c.abrirMic(true))) { if (va !== g) return; c.voz(true); c.pintar(); return c.faltar('El micrófono no abre. Tócalo para intentar otra vez, o toca «Seguir» y graba solo con música.'); } }
    if (va !== g) return; const n = g.tam.length, m = g.mide = medidor(g.p.f, g.p.hz); m.pico = new Array(n).fill(0); m.fuerza = new Array(n).fill(0); encender(g);
    g.p.tramos.push([n, n]); g.pausa = g.lista = g.cerrado = false; g.mal = ''; g.quitado = []; c.motor(); g.nodo.port.postMessage(1); if (g.cancion && !c.mesa().cancion()) c.mesa().alternar(); g.cancion = false; c.despierta(); c.pintar(); pintar();
  }
  /** Quita lo último que se grabó. No se borra nada: esos cuadros dejan de contar, y «Devolver» los pone otra vez. */
  function quitar(s) {
    const g = va; if (!g || !g.lista) return; parar(); const n = Math.round(s / paso(g.p.f, g.p.hz)), t = g.p.tramos, hay = cuantos(t); g.quitado.push(t); g.p.tramos = recortar(t, 0, Math.max(0, hay - n)); if (!g.p.tramos.length) g.p.tramos = [[0, 0]];
    disco.pieza(Object.assign({}, g.p)).catch(() => {}); pintar(); c.pintar();
  }
  function devolver() { const g = va; if (!g || !g.quitado.length) return; parar(); g.p.tramos = g.quitado.pop(); disco.pieza(Object.assign({}, g.p)).catch(() => {}); pintar(); c.pintar(); }

  async function terminar() {
    const g = va; if (!g) return; if (c.despide()) { c.despideYa(); return; } await pausar(); if (va !== g) return; const s = dura(), ya = () => { c.cerrarHoja(); cerrar(g); };
    if (s > 60) { c.hoja('¿Terminar la grabación?', `<p>Llevas <b>${corto(s)}</b>. Ya está guardada en este equipo.</p>${c.hayDespedida() ? '<p>Con <b>Despedirme</b> se graba tu música de despedida y termina sola.</p>' : ''}`, [['Seguir grabando', () => { c.cerrarHoja(); seguir(); }]].concat(c.hayDespedida() ? [['Terminar ya', ya], ['Despedirme', () => { c.cerrarHoja(); despedida(g); }, 'fuerte']] : [['Sí, terminar', ya, 'fuerte']])); return; }
    cerrar(g);
  }
  /** Sigue grabando, ya sin su voz, hasta que acabe su música de despedida. */
  async function despedida(g) { c.voz(true); await seguir(); if (va === g && !g.pausa) c.despedirse(async () => { if (va !== g) return; await pausar(); if (va === g) cerrar(g); }); }
  async function cerrar(g) {
    parar(); va = null; c.atras.cerrar(porAtras); try { g.de.disconnect(g.nodo); g.nodo.disconnect(); g.nada.disconnect(); } catch (e) {} g.com.cerrar();
    const s = cuantos(g.p.tramos) * paso(g.p.f, g.p.hz); c.mesa().callar(); c.efectos().acabo(); c.suelta(); c.fase('lista'); c.pintar(); pintar();
    if (s < 0.5) { await disco.borrar(g.p.id); c.contarle('No quedó nada grabado.'); return; }
    g.p.estado = 'lista'; g.p.tipo = s <= CORTA ? 'jingle' : 'programa'; await disco.pieza(g.p).catch(() => {}); await refrescar(); abrir(g.p);
  }
  /** Salió de la página: en Android se pierde el micrófono, así que se pone en pausa. En la computadora y en el iPhone sigue, mientras no se lo quiten. */
  function sale() { if (!va || va.pausa || c.sigueFuera()) return; va.sola = true; pausar(); }
  function vuelve() { if (!va || !va.sola) return; va.sola = false; c.contarle(va.corto ? 'Otra aplicación usó el sonido y la grabación quedó en pausa. Lo que dijiste después no se grabó: toca «Seguir grabando».' : 'La grabación se puso en pausa al salir. No se perdió nada: toca «Seguir grabando».', true); va.corto = false; }
  /** El micrófono se cortó mientras hablaba (una llamada, un cable suelto): se para ahí, sin grabar un vacío. */
  function corte() { if (!va || va.pausa) return; va.sola = va.corto = document.hidden; pausar(); c.contarle('El micrófono se cortó y la grabación quedó en pausa. Lo grabado está a salvo: revísalo y toca «Seguir grabando».'); }

  /* ---------------- oír lo grabado: solo llega a sus audífonos, con el volumen que va a quedar ---------------- */
  let oye = null;
  function parar() { const o = oye; if (!o) return; oye = null; clearInterval(o.t); o.a.pause(); try { o.g.disconnect(); o.l.disconnect(); } catch (e) {} URL.revokeObjectURL(o.u); pintar(); }
  function tocar(blob, de, a, db, alir) {
    parar(); const ctx = c.motor(), x = new Audio(URL.createObjectURL(blob)), g = ctx.createGain(), l = ctx.createDynamicsCompressor(); l.threshold.value = -2; l.knee.value = 0; l.ratio.value = 20; l.attack.value = 0.002; l.release.value = 0.1; g.gain.value = Math.pow(10, (db || 0) / 20);
    ctx.createMediaElementSource(x).connect(g); g.connect(l); l.connect(c.casa()); const o = oye = { a: x, g, l, u: x.src, t: 0 }; const fin = () => { if (oye === o) { parar(); if (alir) alir(null); } };
    x.onended = x.onerror = fin; x.onloadedmetadata = () => { if (de > 0) x.currentTime = de; }; o.t = setInterval(() => { if (oye !== o) return; if (x.currentTime >= a - 0.02 && x.currentTime > de) fin(); else if (alir) alir(x.currentTime); }, 40); x.play().catch(fin); pintar(); return o;
  }

  /* ---------------- leer una grabación del equipo ---------------- */
  async function leer(p) {
    let l = await disco.trozos(p.id); if (!l.length && p.n > 0) { await new Promise((ok) => setTimeout(ok, 400)); l = await disco.trozos(p.id); if (!l.length) throw new Error('no se pudo leer'); } const tam = [], pico = [], fuerza = [], ini = []; for (const t of l) { ini.push(tam.length); for (let i = 0; i < t.tam.length; i++) { tam.push(t.tam[i]); pico.push(t.pico[i]); fuerza.push(t.fuerza[i]); } }
    let tramos = seguidos(p.tramos.map(([d, h]) => [Math.min(d, tam.length), Math.min(h, tam.length)])); if (!tramos.length && tam.length) tramos = p.tramos = [[0, tam.length]]; const toma = (x) => [].concat(...tramos.map(([d, h]) => x.slice(d, h))); let cerca = -1, bytes = null, off = null;
    /** Los bytes de los cuadros «d» a «h», de a uno. */
    async function* cuadros(d, h) { let k = Math.max(0, ini.findIndex((x, i) => d < (i + 1 < ini.length ? ini[i + 1] : tam.length))); for (let i = d; i < h; i++) { while (k + 1 < ini.length && i >= ini[k + 1]) k++; if (cerca !== k) { bytes = new Uint8Array(await l[k].b.arrayBuffer()); off = [0]; for (const n of l[k].tam) off.push(off[off.length - 1] + n); cerca = k; } const j = i - ini[k]; yield bytes.subarray(off[j], off[j + 1]); } }
    /** El mismo tramo como trozos del disco, sin leerlos. */
    function partes(t) { const r = []; for (const [d, h] of t) l.forEach((x, k) => { const a = Math.max(d, ini[k]), b = Math.min(h, ini[k] + x.tam.length); if (b <= a) return; let o = 0, e = 0; for (let i = 0; i < b - ini[k]; i++) { if (i < a - ini[k]) o += x.tam[i]; e += x.tam[i]; } r.push(x.b.slice(o, e)); }); return r; }
    return { p, tam, tramos, pico: toma(pico), fuerza: toma(fuerza), cuadros, partes, seg: paso(p.f, p.hz) };
  }
  const etiquetas = (p) => ({ titulo: p.titulo || propone(p), artista: p.tipo === 'programa' && O.habla || 'Avivando el Fuego Radio', album: p.tipo === 'jingle' ? 'Jingles' : 'Programas', fecha: new Date(p.creada - new Date(p.creada).getTimezoneOffset() * 60000).toISOString().slice(0, 10) });
  /** Envuelve unos tramos tal como están, sin volver a comprimir. */
  async function envolver(z, t, d) { const { f, hz, desc } = z.p; if (f === 'm4a') return enM4A({ hz, desc, tam: [].concat(...t.map(([a, b]) => z.tam.slice(a, b))), partes: z.partes(t), d }); const l = []; for (const [a, b] of t) for await (const q of z.cuadros(a, b)) l.push(q.slice()); return enOGG({ hz, desc, cuadros: l, d }); }
  /** El archivo que va a la radio. Si no hay nada que cambiarle, sale en un momento; si no, se vuelve a comprimir de una pasada. */
  async function armar(z, a, b, db, alir) {
    const t = recortar(z.tramos, a, b), d = etiquetas(z.p), { f, hz, desc } = z.p; if (Math.abs(db) < 1.2) return envolver(z, t, d);
    const r = await rehacer({ f, hz, desc, tramos: t, gana: Math.pow(10, db / 20), cuadros: z.cuadros, alir }); return f === 'm4a' ? enM4A({ hz, desc: r.desc || desc, tam: r.tam, partes: r.datos, d }) : enOGG({ hz, desc: r.desc || desc, cuadros: r.datos, d });
  }
  const propone = (p) => { const d = new Date(p.creada), dia = d.toLocaleDateString('es-US', { day: 'numeric', month: 'long' }); return p.tipo === 'jingle' ? 'Jingle del ' + dia + ', ' + d.toLocaleTimeString('es-US', { hour: 'numeric', minute: '2-digit' }).replace(/\u202f/g, ' ') : (O.titulo && O.titulo.trim()) || 'Programa del ' + dia; };

  /* ======================================================================
     LA FICHA: oír, recortar, ponerle nombre y guardarla
     ====================================================================== */
  let z = null, a = 0, b = 0, aqui = 0, trabajos = new Map(), entero = null, desde = 0;
  $('ficha').addEventListener('click', (e) => { if (Date.now() - desde < 450) { desde = Date.now(); e.stopPropagation(); e.preventDefault(); } }, true);   // el segundo toque a «Terminar» no cae en lo que acaba de aparecer
  async function abrir(p) {
    if (!p.tipo) p.tipo = cuantos(p.tramos) * paso(p.f, p.hz) <= CORTA ? 'jingle' : 'programa';
    let y; try { y = await leer(p); } catch (e) { return c.contarle('No se pudo leer esa grabación. Sigue en este equipo: cierra la página, vuelve a abrirla e intenta otra vez.'); } z = y; entero = null; if (!z.pico.length) { z = null; c.contarle('Esa grabación está vacía.'); await disco.borrar(p.id); refrescar(); return; }
    if (p.silencio == null) p.silencio = true; if (p.pareja == null) p.pareja = true; if (p.mano == null) p.mano = true; aqui = 0;
    if (p.corte) [a, b] = p.corte; else ajustar(); $('f-nombre').value = p.titulo || propone(p); $('ficha').hidden = false; desde = Date.now(); c.tapar(true); c.atras.abrir(dejarla); $('f-cuerpo').scrollTop = 0; fichar(); requestAnimationFrame(dibujar); $('f-x').focus({ preventScroll: true });
  }
  const ajustar = () => { [a, b] = z.p.silencio ? sinSilencios(z.pico, z.seg) : [0, z.pico.length]; };
  const gana = () => { if (!z.p.pareja) return 0; const v = volumenDe(z.fuerza, z.seg, a, b); return v < -60 ? 0 : Math.max(-12, Math.min(18, META - v)); };
  function cerrarFicha() { if ($('ficha').hidden) return; parar(); if (z) { z.p.titulo = $('f-nombre').value.trim(); const t = trabajos.get(z.p.id); if (!t || t.mal) disco.pieza(z.p).catch(() => {}); } z = null; entero = null; $('ficha').hidden = true; c.tapar(false); c.atras.cerrar(dejarla); }
  /** La cierra él sin guardarla: que sepa que todavía no está en la radio. */
  function dejarla() { const t = z && trabajos.get(z.p.id); cerrarFicha(); if (!t || t.mal) c.contarle('Quedó solo en este equipo. Para que suene en la radio, ábrela en «Mis programas» y guárdala.', true); }

  function fichar() {
    if (!z) return; const p = z.p, t = trabajos.get(p.id), s = (b - a) * z.seg; poner($('f-dura'), ' de ' + corto(s)); poner($('f-va'), corto(Math.max(0, aqui - a) * z.seg));
    $('f-silen').checked = p.silencio; $('f-pareja').checked = p.pareja; $('f-suena').checked = !!p.suena; $('f-mano').checked = !!p.mano; $('f-jingle').hidden = p.tipo !== 'jingle'; $('f-mano').parentNode.hidden = !c.mesa().hayHueco(); $('ficha').querySelectorAll('[data-tipo]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.tipo === p.tipo)));
    $('f-oye').innerHTML = oye ? I.pausa : I.play; const n = z.pico.length; [['f-de', a], ['f-a', b]].forEach(([i, v]) => { const e = $(i); e.style.left = v / n * 100 + '%'; e.setAttribute('aria-valuemin', 0); e.setAttribute('aria-valuemax', Math.round(n * z.seg)); e.setAttribute('aria-valuenow', Math.round(v * z.seg)); e.setAttribute('aria-valuetext', corto(v * z.seg)); }); $('f-aqui').style.left = Math.max(a, aqui) / n * 100 + '%';
    const ocupada = !!t && !t.mal; $('f-cuerpo').dataset.ocupada = String(ocupada); const g = $('f-guarda'); g.disabled = ocupada; poner(g, ocupada ? 'Guardando…' : t ? 'Intentar otra vez' : 'Guardar en la radio'); const d = $('f-dice'); d.hidden = !t; if (t) { poner(d, t.t); d.dataset.tono = t.mal ? 'mal' : ''; } $('f-prog').hidden = !ocupada; if (ocupada) $('f-prog').firstChild.style.transform = `scaleX(${t.n || 0})`;
  }
  function dibujar() {
    if (!z) return; const l = $('f-pinta'), w = l.clientWidth, h = l.clientHeight, r = Math.min(window.devicePixelRatio || 1, 2), x = l.getContext('2d'); l.width = w * r; l.height = h * r; x.setTransform(r, 0, 0, r, 0, 0);
    const n = z.pico.length, barras = Math.max(1, Math.floor(w / 4)), cada = n / barras; for (let i = 0; i < barras; i++) { let m = 0; for (let j = Math.floor(i * cada); j < Math.max(Math.floor(i * cada) + 1, Math.floor((i + 1) * cada)) && j < n; j++) if (z.pico[j] > m) m = z.pico[j]; const q = Math.max(2, Math.pow(Math.max(0, (dbDe(m) + 48) / 48), 1.3) * (h - 8)), en = (i + 0.5) * cada; x.fillStyle = en >= a && en <= b ? '#ffb347' : 'rgba(251,238,214,.2)'; x.fillRect(i * 4 + 0.5, (h - q) / 2, 3, q); }
  }
  const tocado = () => { z.p.corte = [a, b]; aqui = Math.max(a, Math.min(b, aqui)); fichar(); dibujar(); };
  function mover(cual, v) { const min = Math.max(1, Math.round(0.4 / z.seg)); v = Math.round(Math.max(0, Math.min(z.pico.length, v))); if (cual === 'f-de') a = Math.min(v, b - min); else b = Math.max(v, a + min); a = Math.max(0, a); parar(); tocado(); }
  ['f-de', 'f-a'].forEach((i) => { const e = $(i);
    e.addEventListener('pointerdown', (ev) => { if (!z || ev.button) return; ev.preventDefault(); e.focus({ preventScroll: true }); try { e.setPointerCapture(ev.pointerId); } catch (x) {} const r = $('f-onda').getBoundingClientRect(), m = (q) => mover(i, (q.clientX - r.left) / r.width * z.pico.length), fin = () => { e.removeEventListener('pointermove', m); }; e.addEventListener('pointermove', m); e.addEventListener('pointerup', fin, { once: true }); e.addEventListener('pointercancel', fin, { once: true }); });
    e.addEventListener('keydown', (ev) => { const s = { ArrowLeft: -0.1, ArrowRight: 0.1, PageDown: -2, PageUp: 2 }[ev.key]; if (!z || !s) return; ev.preventDefault(); mover(i, (i === 'f-de' ? a : b) + s / z.seg); }); });
  $('f-onda').addEventListener('click', (e) => { if (!z || e.target.closest('.cb-tope')) return; const r = $('f-onda').getBoundingClientRect(); aqui = Math.max(a, Math.min(b, (e.clientX - r.left) / r.width * z.pico.length)); const s = !!oye; parar(); fichar(); if (s) oirFicha(); });
  async function oirFicha() { if (!z) return; if (oye) { parar(); fichar(); return; } const y = z; if (!entero) entero = await envolver(y, y.tramos, {}); if (z !== y) return; if (aqui < a || aqui >= b - 2) aqui = a; tocar(entero, aqui * y.seg, b * y.seg, gana(), (t) => { if (z !== y) return; aqui = t == null ? a : t / y.seg; fichar(); }); fichar(); }
  $('f-oye').onclick = oirFicha; $('f-desde').onclick = () => z && mover('f-de', aqui); $('f-hasta').onclick = () => z && mover('f-a', aqui);
  $('f-silen').onchange = (e) => { z.p.silencio = e.target.checked; parar(); ajustar(); tocado(); if (e.target.checked) z.p.corte = null; }; $('f-pareja').onchange = (e) => { z.p.pareja = e.target.checked; parar(); fichar(); }; $('f-suena').onchange = (e) => { z.p.suena = e.target.checked; }; $('f-mano').onchange = (e) => { z.p.mano = e.target.checked; };
  $('ficha').querySelectorAll('[data-tipo]').forEach((x) => { x.onclick = () => { const n = $('f-nombre'), era = propone(z.p); z.p.tipo = x.dataset.tipo; if (!n.value.trim() || n.value === era) n.value = propone(z.p); fichar(); }; });
  $('f-nombre').oninput = (e) => { if (z) z.p.titulo = e.target.value.trim(); }; $('f-x').onclick = () => dejarla(); window.addEventListener('resize', () => { if (z) dibujar(); });
  $('f-guarda').onclick = () => { z.p.titulo = $('f-nombre').value.trim() || propone(z.p); guardar(z, a, b, gana()); };
  $('f-baja').onclick = async () => { const y = z, g = gana(), A = a, B = b; z.p.titulo = $('f-nombre').value.trim() || propone(z.p); poner($('f-baja'), 'Preparando…'); try { const q = await armar(y, A, B, g), e = document.createElement('a'); e.href = URL.createObjectURL(q); e.download = y.p.titulo.replace(/[\\/:*?"<>|]+/g, ' ').trim() + (y.p.f === 'm4a' ? '.m4a' : '.ogg'); document.body.appendChild(e); e.click(); e.remove(); setTimeout(() => URL.revokeObjectURL(e.href), 60000); } catch (e) { c.contarle('No se pudo preparar el archivo. Intenta otra vez.'); } poner($('f-baja'), 'Descargar'); };
  const preguntaBorrar = (p, fn) => c.hoja('¿Borrar esta grabación?', '<p>Solo está en este equipo. Si la borras, no se puede recuperar.</p>', [['Sí, borrar', async () => { c.cerrarHoja(); if (z && z.p.id === p.id) { const d = disco; cerrarFicha(); await d.borrar(p.id); } else await disco.borrar(p.id); await refrescar(); if (fn) fn(); }], ['No borrar', c.cerrarHoja, 'fuerte']]);
  $('f-borra').onclick = () => preguntaBorrar(z.p); $('f-otra').onclick = () => preguntaBorrar(z.p, () => { elegir('grabar'); empezar(); });

  /* ---------------- guardarla en la radio: sigue aunque cierre la ficha ---------------- */
  async function guardar(y, A, B, db) {
    const p = y.p; if (trabajos.has(p.id) && !trabajos.get(p.id).mal) return; const t = { t: 'Preparando el sonido…', n: 0, mal: false }; trabajos.set(p.id, t); disco.pieza(p).catch(() => {}); parar(); let falta = ''; const dice = (x, n) => { t.t = x; t.n = n; if (z && z.p.id === p.id) fichar(); c.programas().pintar(); }; dice(t.t, 0);
    try {
      if (!t.blob) t.blob = await armar(y, A, B, db, (n) => dice('Preparando el sonido… ' + Math.round(n * 100) + ' %', n * 0.3)); const q = c.programas(), s = (B - A) * y.seg;
      const m = await q.subir({ blob: t.blob, tipo: p.tipo, titulo: p.titulo, artista: etiquetas(p).artista, creada: p.creada, ext: p.f, segundos: s, alir: (n, x) => dice(x || 'Subiendo a la radio… ' + Math.round(n * 100) + ' %', 0.3 + n * 0.7) });
      c.guardada({ creada: p.creada, id: m.id, s });
      if (p.tipo === 'jingle') { if (p.suena) await q.entreCanciones(m, true).catch(() => { falta = ' Falta ponerlo entre canciones: toca «Suena entre canciones».'; }); if (p.mano) c.mesa().ponerSep({ id: m.id, t: p.titulo, a: 'Tuyo', s: Math.round(s), k: '' }); }
      const abierta = z && z.p.id === p.id; if (abierta) cerrarFicha(); await disco.borrar(p.id); trabajos.delete(p.id); await refrescar(); q.guardado(m, p, abierta && !c.yo().aire, falta);   // primero se cierra la ficha: al cerrarse apunta la grabación, y la volvería a dejar aquí
    } catch (e) { t.mal = true; dice(e && e.cerrada ? 'Para guardarla, entra al panel de la radio en este navegador y toca «Intentar otra vez». La grabación sigue a salvo aquí.' : navigator.onLine === false ? 'Este equipo está sin internet. La grabación sigue a salvo aquí.' : 'No se pudo guardar en la radio. Sigue a salvo en este equipo: intenta otra vez.', 0); if (e && e.cerrada) c.programas().entrar(); }
  }

  /* ---------------- lo que está en este equipo sin guardar ---------------- */
  let luego = 0;
  async function refrescar() {
    const l = await disco.piezas(), ahora = Date.now(); let rota = false; for (const p of l) if (p.estado === 'graba' && !(va && va.p.id === p.id)) { if (ahora - p.late < 20000) { clearTimeout(luego); luego = setTimeout(refrescar, 21000); continue; } p.estado = 'lista'; p.cortada = rota = true; await disco.pieza(p).catch(() => {}); }
    if (rota) c.contarle('La página se cerró mientras grababas. No se perdió: está en «Mis programas», sin guardar.', true);
    piezas = l.filter((p) => p.estado === 'lista').sort((x, y) => y.creada - x.creada); c.programas().pintar(); pintar(); return piezas;
  }

  /* ---------------- el interruptor y la barra ---------------- */
  function elegir(v) { para = v; document.getElementById('cb').dataset.para = v; $('para').querySelectorAll('[data-para]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.para === v))); c.faltar(''); c.pintar(); }
  $('para').querySelectorAll('[data-para]').forEach((x) => { x.onclick = () => elegir(x.dataset.para); });
  function pintar() {
    const g = va, q = $('g-pausa'); q.hidden = !g; $('pausa').hidden = !g || !g.pausa || !g.lista; if (!g) return; const e = String(g.pausa); if (q.dataset.cerrado !== e) { q.dataset.cerrado = e; q.firstChild.innerHTML = g.pausa ? I.punto : I.pausa; }
    poner(q.querySelector('b'), g.pausa ? 'Seguir' : 'Grabando'); poner(q.querySelector('small'), g.pausa ? 'Llevas ' + corto(Math.floor(dura())) : 'Toca para pausar'); q.disabled = reanudando || (g.pausa && !g.lista); $('g-dev').hidden = !g.quitado.length; const o = $('g-oir'); if (o.dataset.va !== String(!!oye)) { o.dataset.va = String(!!oye); o.innerHTML = (oye ? I.pausa : I.play) + (oye ? 'Parar' : 'Oír el final'); }
  }
  $('g-pausa').onclick = () => alternar(); $('g-dev').onclick = devolver; $('pausa').querySelectorAll('[data-quita]').forEach((x) => { x.onclick = () => quitar(Number(x.dataset.quita)); });
  $('g-oir').onclick = async () => { const g = va; if (!g || !g.lista) return; if (oye) { parar(); return; } const y = await leer(g.p), n = y.pico.length, d = Math.max(0, n - Math.round(8 / y.seg)), q = await envolver(y, recortar(y.tramos, d, n), {}); if (va === g && g.pausa) tocar(q, 0, 1e9, 0); };
  setInterval(() => { if (va && !va.pausa) { if (dura() > TOPE) { const g = va; c.contarle('Llegaste a tres horas: la grabación se cerró sola. Está a salvo.', true); pausar().then(() => { if (va === g) cerrar(g); }); } } if (va && va.lista && Date.now() - va.latio > 8000) { va.latio = va.p.late = Date.now(); disco.pieza(Object.assign({}, va.p)).catch(() => {}); } }, 1000);   // en pausa también se sabe que sigue viva

  refrescar(); pintar();
  const alternar = () => (va && va.pausa ? seguir() : pausar());
  return { empezar, terminar, alternar, sale, vuelve, corte, refrescar, dura, abrir: (id) => { const p = piezas.find((x) => x.id === id); if (p) abrir(p); }, borrar: preguntaBorrar, para: () => para, elegir, graba: () => !!va, enPausa: () => !!va && va.pausa, abierta: () => !$('ficha').hidden, oyendo: () => (oye && z ? { t: $('f-nombre').value.trim() || 'Tu grabación', alterna: oirFicha } : null), subiendo: () => [...trabajos.values()].some((t) => !t.mal), tecla: (e) => { if (e.key !== 'Escape' || $('ficha').hidden) return false; dejarla(); return true; },
    piezas: () => piezas.map((p) => ({ id: p.id, t: p.titulo || propone(p), creada: p.creada, s: (p.corte ? p.corte[1] - p.corte[0] : cuantos(p.tramos)) * paso(p.f, p.hz), cortada: !!p.cortada, trabajo: trabajos.get(p.id) || null })), pintar,
    _: () => ({ para, va: va && { f: va.p.f, hz: va.p.hz, n: va.tam.length, pausa: va.pausa, lista: va.lista, tramos: va.p.tramos, mal: va.mal }, z: z && { a, b, n: z.pico.length, gana: gana(), volumen: volumenDe(z.fuerza, z.seg, a, b) }, piezas: piezas.length, sinDisco: disco.sinDisco() }) };
}
