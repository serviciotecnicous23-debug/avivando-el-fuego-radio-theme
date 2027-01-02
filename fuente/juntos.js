/* ============================================================================
   EL PROGRAMA ENTRE VARIOS · la conexión y las voces (v36)
   Luis le pasa un enlace a alguien; esa persona habla desde donde esté y las dos voces salen juntas, en vivo o en una grabación.
   · La voz va directo de un aparato al otro (WebRTC). La web solo los junta (wss …/api/radio/juntos; mi-web-proyecto,
     shared/invitado.ts y server/invitado.ts) y, si las redes no se dejan, pasa el sonido ella (relevo.js).
   · Esta Cabina es la mesa de mezcla. Cada invitado recibe todo el programa menos su propia voz, para no oírse repetido:
        maestro (tu voz, la música, los sonidos) ─┬─> bus ─> límite ─> emisora, grabación y copia
                                                  └─> la mezcla de cada invitado <─ las voces de los demás invitados
        su voz ─> grave ─> pareja ─> volumen ─┬─> puerta ─> bus        (la puerta se cierra si él lo silencia, o en privado)
                                              ├─> casa                  (Luis siempre lo oye)
                                              └─> la mezcla de los otros
   · «Hablar entre ustedes»: las voces dejan de salir y siguen oyéndose entre ellos; la música sigue al aire.
   Siempre llama la Cabina. Lo que se dicen dentro de «r»: de aquí oferta, camino, estado, hablan, recado, mano; de allá soy,
   respuesta, camino, otra, mic, camara, mano, pantalla.
   ========================================================================== */
import { aprietaDesde, desempaca, empaca, loQueSabe, sueltaEn } from './relevo.js';

const CAMINOS = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }], bundlePolicy: 'max-bundle' };
const SIN_DIRECTO = 1500, TARDA = 12000;

/** Lo que pide esta Cabina al recibir una voz: con detalle y sin callarse en los silencios. */
function afina(sdp, pide) {
  const m = /a=rtpmap:(\d+) opus\/48000\/2/i.exec(sdp); if (!m) return sdp; const pt = m[1], linea = new RegExp('a=fmtp:' + pt + ' ([^\\r\\n]*)'), antes = linea.exec(sdp), todo = {};
  ((antes && antes[1]) || '').split(';').forEach((x) => { const [k, v] = x.trim().split('='); if (k) todo[k] = v; }); Object.assign(todo, pide);
  const nueva = 'a=fmtp:' + pt + ' ' + Object.keys(todo).map((k) => k + '=' + todo[k]).join(';');
  return antes ? sdp.replace(linea, nueva) : sdp.replace(new RegExp('(a=rtpmap:' + pt + ' [^\\r\\n]*)'), '$1\r\n' + nueva);
}
const VOZ = { maxaveragebitrate: 96000, useinbandfec: 1, usedtx: 0 };

/** c: web, motor(), nodos() → { ctx, bus, casa, maestro, intimo, musica, G, limitador } (null hasta encender el sonido), yo() → { fase, mudo, pausa, pronto ('aire' o 'graba': la cuenta atrás), titulo, habla, hace, nivel, flujo },
    cambio() (algo que se ve cambió), anota(que, datos) (al diario), llego(g) (alguien espera), seFue(g), mano(g), lleno(), vencida(), hablan([ids]) */
export function montarJuntos(c) {
  const G = new Map();                 // id → invitado
  const como = new Map(), sacados = new Set();   // cómo lo dejó Luis (cerrado, volumen), por si se le va la señal y vuelve; y a quién sacó estando sin conexión con la web
  const guarda = (g) => como.set(g.id, { aire: g.aire, vol: g.vol });
  let inv = null, ws = null, puesta = false, intento = 0, ultimo = 0, volver = 0, pagina = true, misabe = 0, otra = false, privado = false, camara = null, dichoHablan = '', hablanEn = 0;
  const equipo = Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => b.toString(16).padStart(2, '0')).join('');
  const url = () => c.web.replace(/^http/, 'ws') + '/api/radio/juntos';
  const manda = (m) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(m)); };
  const dile = (id, r) => manda({ t: 'r', a: id, r });
  const dentro = () => [...G.values()].filter((g) => g.dentro);

  /* ---------------- la conexión con la web ---------------- */
  /** «x»: { codigo, llave, enlace, vence }, o null para dejar de atender. */
  function pon(x) {
    if (x && inv && x.codigo === inv.codigo && ws) return; inv = x; otra = false; cortar(); if (x) conecta(); c.cambio();
  }
  function cortar() { clearTimeout(volver); const w = ws; ws = null; puesta = false; if (w) { w.onclose = w.onmessage = null; try { w.close(); } catch (e) {} } }
  async function conecta(toma) {
    clearTimeout(volver); if (!inv) return; misabe = await loQueSabe(); if (!inv || ws) return; let w; try { w = new WebSocket(url()); } catch (e) { return despues(); }
    ws = w; w.binaryType = 'arraybuffer'; ultimo = Date.now();
    w.onopen = () => manda({ t: 'hola', soy: 'cabina', codigo: inv.codigo, llave: inv.llave, equipo, toma: !!toma, dentro: dentro().map((g) => g.id) });
    w.onmessage = ({ data }) => { ultimo = Date.now(); if (ws !== w || data === '.') return; if (typeof data !== 'string') { trozo(new Uint8Array(data)); return; } let m; try { m = JSON.parse(data); } catch (e) { return; } llega(m); };
    w.onclose = (e) => { if (ws !== w) return; ws = null; puesta = false; if (!otra && inv) despues(e.code === 1012 ? 250 : 0); c.cambio(); };
  }
  const despues = (ms) => { clearTimeout(volver); volver = setTimeout(conecta, ms || Math.min(15000, 500 * Math.pow(1.8, intento++))); };
  function llega(m) {
    if (m.t === 'hola') { puesta = true; intento = 0; pagina = m.pagina; ocupada(true); dichoDe = ''; dentro().forEach((g) => { g.dicho = ''; }); c.cambio(); }
    else if (m.t === 'gente') gente(m.gente);
    else if (m.t === 'salio') fuera(m.id, 'se fue');
    else if (m.t === 'pagina') pagina = m.si;
    else if (m.t === 'r') { const g = G.get(m.de); if (g) recado(g, m.r || {}); }
    else if (m.t === 'no') {
      if (m.porque === 'hay-otra' || m.porque === 'otra') { otra = true; if (m.porque === 'otra') [...G.keys()].forEach((id) => fuera(id, '')); } else { inv = null; c.vencida(); } c.cambio();
    }
  }
  /** La computadora y el teléfono pueden tener la Cabina abierta a la vez: atiende la que está trabajando. */
  let dijeOcupada = null, dichoDe = ''; const trabajando = () => dentro().length > 0 || (c.yo().fase !== 'lista');
  function ocupada(ya) { const si = trabajando(); if (ya || si !== dijeOcupada) { dijeOcupada = si; manda({ t: 'ocupada', si }); } }

  /* ---------------- quién está ---------------- */
  function gente(l) {
    const estan = new Set(l.map((x) => x.id));
    l.forEach((x) => {
      let g = G.get(x.id); const nuevo = !g, era = como.get(x.id) || { aire: true, vol: 100 }; if (sacados.has(x.id)) { if (x.dentro) { manda({ t: 'saca', id: x.id }); return; } sacados.delete(x.id); }
      if (!g) { g = { id: x.id, desde: Date.now(), dentro: false, aire: era.aire, vol: era.vol, mic: true, mano: false, pantalla: true, camara: false, n: x.n, intentos: 0, habla: 0, hablo: 0, db: -99, directo: false, sin: 0, dicho: '', imagen: null, ms: 0 }; G.set(x.id, g); }
      Object.assign(g, { n: x.n, nombre: x.nombre, aparato: x.aparato, r: x.r, ausente: 0 });
      if (x.dentro && !g.dentro) entra(g); else if (nuevo) c.llego(g);
    });
    // (a uno que ya estaba dentro se le puede ir la conexión con la web sin que se corte su voz: se le espera)
    G.forEach((g) => { if (!estan.has(g.id)) { if (!g.dentro) G.delete(g.id); else if (!g.ausente) g.ausente = Date.now(); } });
    c.cambio();
  }
  function deja(id) { const g = G.get(id); if (!g || g.dentro) return; if (dentro().length >= 4) { c.lleno(); return; } sacados.delete(id); manda({ t: 'deja', id }); entra(g); c.cambio(); }
  function entra(g) { g.dentro = true; g.sin = Date.now(); c.motor(); voces(g); ocupada(); c.anota('invitado', { id: g.id, n: g.nombre, si: true }); if (!g.aire) c.anota('invitado-mic', { id: g.id, n: g.nombre, si: false }); if (g.pc) return; une(g); dichos(); }
  function saca(id) { if (puesta) manda({ t: 'saca', id }); else sacados.add(id); como.delete(id); fuera(id, ''); }
  function fuera(id, como) {
    const g = G.get(id); if (!g) return; G.delete(id); cierraPc(g);
    if (g.dentro) {
      c.anota('invitado', { id: g.id, n: g.nombre, si: false }); c.anota('invitado-habla', { id: g.id, n: g.nombre, s: Math.round(g.hablo / 1000) }); g.dentro = false; if (como) c.seFue(g);
      const s = g.son; if (s) { s.suave(s.vol, 0, 0.05); setTimeout(() => { [s.entra, s.grave, s.pareja, s.vol, s.puerta, s.fuera, s.mezcla, s.limite].forEach((x) => { try { x.disconnect(); } catch (e) {} }); G.forEach((o) => { if (o.son) try { s.vol.disconnect(o.son.mezcla); } catch (e) {} }); quitaPagina(g); try { c.nodos().maestro.disconnect(s.fuera); } catch (e) {} try { c.nodos().intimo.disconnect(s.mezcla); } catch (e) {} if (s.velo) s.velo.srcObject = null; }, 300); }
    }
    if (!dentro().length) { if (camara) ponCamara(false); if (privado) c.solo(g); } ocupada(); dichos(); c.cambio();   // se fue el último: nadie lo ve, y nadie lo oye sin que él lo decida
  }

  /* ---------------- las voces ---------------- */
  function voces(g) {
    if (g.son) return; const x = c.nodos(), { ctx } = x, s = g.son = { entra: x.G(1), grave: ctx.createBiquadFilter(), pareja: ctx.createDynamicsCompressor(), vol: x.G(g.vol / 100), puerta: x.G(0), fuera: x.G(1), mezcla: x.G(1), limite: x.limitador(), mide: ctx.createAnalyser(), porPagina: x.G(1), porDirecto: x.G(1), suave: (n, v, t = 0.03) => n.gain.setTargetAtTime(v, ctx.currentTime, t) };
    s.grave.type = 'highpass'; s.grave.frequency.value = 80; s.pareja.threshold.value = -26; s.pareja.knee.value = 14; s.pareja.ratio.value = 3; s.pareja.attack.value = 0.005; s.pareja.release.value = 0.25; s.mide.fftSize = 1024;
    s.porDirecto.connect(s.entra); s.porPagina.connect(s.entra); s.entra.connect(s.grave); s.grave.connect(s.pareja); s.pareja.connect(s.vol); s.vol.connect(s.mide); s.vol.connect(s.puerta); s.puerta.connect(x.bus); s.vol.connect(x.casa);
    x.maestro.connect(s.fuera); s.fuera.connect(s.mezcla); x.intimo.connect(s.mezcla); s.mezcla.connect(s.limite);
    G.forEach((o) => { if (o !== g && o.son && o.dentro) { s.vol.connect(o.son.mezcla); o.son.vol.connect(s.mezcla); } });
    s.sale = ctx.createMediaStreamDestination(); s.limite.connect(s.sale); puertas();
  }
  /** Quién sale en el programa: nadie si hablan en privado. Entonces la música se hace a un lado para ellos, no para los oyentes. */
  function puertas() {
    const x = c.nodos(), y = c.yo(); if (!x) return; dentro().forEach((g) => { const s = g.son; if (!s) return; s.suave(s.puerta, g.aire && !privado ? 1 : 0, 0.015); s.suave(s.fuera, privado ? 0.3 : 1, 0.2); });
    x.intimo.gain.setTargetAtTime(privado || (y.fase === 'lista' && y.mudo) ? 1 : 0, x.ctx.currentTime, 0.015); x.musica.gain.setTargetAtTime(privado ? 0.3 : 1, x.ctx.currentTime, 0.2);
  }
  function ponPrivado(si) { if (privado === si) return; privado = si; puertas(); c.anota('privado', { si }); dichos(); c.cambio(); }
  function aire(id, si) { const g = G.get(id); if (!g || g.aire === si) return; g.aire = si; guarda(g); puertas(); c.anota('invitado-mic', { id, n: g.nombre, si }); dichos(); c.cambio(); }
  function volumen(id, v) { const g = G.get(id); if (!g) return; g.vol = v; guarda(g); if (g.son) g.son.suave(g.son.vol, v / 100); }

  /* ---------------- el directo ---------------- */
  function cierraPc(g) { const p = g.pc; g.pc = null; g.directo = false; clearTimeout(g.reloj); g.reloj = 0; if (p) { p.onconnectionstatechange = p.ontrack = p.onicecandidate = null; try { p.close(); } catch (e) {} } if (g.src) { try { g.src.disconnect(); } catch (e) {} g.src = null; } g.cuadros = null; seVe(g); }
  /** Su cámara: el navegador abre siempre el camino de la imagen; que haya imagen lo dice él. */
  function seVe(g) { const i = g.camara && g.cuadros || null; if (g.imagen !== i) { g.imagen = i; c.cambio(); } }
  function une(g) {
    cierraPc(g); if (!g.dentro || !puesta) return; const n = g.intentos = (g.intentos % 9000) + 1, s = g.son; let p; try { p = new RTCPeerConnection(CAMINOS); } catch (e) { return; }
    g.pc = p; g.intento = n; g.espera = []; g.lista = false; g.naciste = Date.now();
    p.onicecandidate = (e) => { if (e.candidate && g.pc === p) dile(g.id, { k: 'camino', n, c: e.candidate.toJSON() }); };
    p.ontrack = ({ track }) => {
      const f = new MediaStream([track]);
      if (track.kind === 'audio') {
        // Chrome no le entrega a la mezcla el sonido de otro aparato si no está además en un reproductor, aunque sea callado.
        if (!s.velo) { s.velo = new Audio(); s.velo.muted = true; } s.velo.srcObject = f; s.velo.play().catch(() => {});
        if (g.src) try { g.src.disconnect(); } catch (e) {} g.src = c.nodos().ctx.createMediaStreamSource(f); g.src.connect(s.porDirecto);
      } else { g.cuadros = f; seVe(g); }
    };
    p.onconnectionstatechange = () => {
      if (g.pc !== p) return; const e = p.connectionState;
      if (e === 'connected') { clearTimeout(g.reloj); g.falla = 0; directo(g, true); }
      else if (e === 'disconnected') { directo(g, false); clearTimeout(g.reloj); g.reloj = setTimeout(() => { if (g.pc === p && p.connectionState !== 'connected') une(g); }, 2500); }
      else if (e === 'failed') { directo(g, false); otraVez(g); }
    };
    const a = p.addTransceiver(s.sale.stream.getAudioTracks()[0], { direction: 'sendrecv', streams: [s.sale.stream] }), v = p.addTransceiver('video', { direction: 'sendrecv' });
    g.video = v.sender; if (camara) v.sender.replaceTrack(camara.getVideoTracks()[0]).catch(() => {});
    p.createOffer().then((o) => p.setLocalDescription(o)).then(() => { if (g.pc === p) dile(g.id, { k: 'oferta', n, sdp: afina(p.localDescription.sdp, VOZ) }); }).catch(() => otraVez(g));
    limita(a.sender, 128000, 'high'); limita(v.sender, 450000, 'low');
    clearTimeout(g.reloj); g.reloj = setTimeout(() => { if (g.pc === p && p.connectionState !== 'connected') otraVez(g); }, TARDA);
  }
  /** No se logró: se vuelve a intentar, cada vez más despacio. Mientras tanto la voz pasa por la página. */
  function otraVez(g) { clearTimeout(g.reloj); g.falla = (g.falla || 0) + 1; g.reloj = setTimeout(() => { if (G.get(g.id) === g && g.dentro && !g.directo) une(g); }, Math.min(60000, 1000 * Math.pow(2, g.falla))); }
  async function limita(s, maxBitrate, priority) { try { const p = s.getParameters(); if (!p.encodings || !p.encodings.length) p.encodings = [{}]; Object.assign(p.encodings[0], { maxBitrate, priority, networkPriority: priority }); await s.setParameters(p); } catch (e) {} }
  function directo(g, si) { if (g.directo !== si) g.sin = Date.now(); g.directo = si; const s = g.son; if (s) s.suave(s.porPagina, si ? 0 : 1, 0.04); caminos(g); c.cambio(); }
  /** Su micrófono dejó de dar sonido (entró una llamada, se descargaron sus audífonos): su página se lo dice a él, y aquí se ve por qué no se oye. */
  function sordo(g, si) { if (g.sordo === !!si) return; g.sordo = !!si; if (g.dentro && g.sordo) c.sordo(g); }
  function recado(g, r) {
    if (r.k === 'respuesta' && g.pc && r.n === g.intento && g.pc.signalingState === 'have-local-offer') { const p = g.pc; p.setRemoteDescription({ type: 'answer', sdp: String(r.sdp) }).then(() => { g.lista = true; g.espera.splice(0).forEach((x) => p.addIceCandidate(x).catch(() => {})); }).catch(() => otraVez(g)); }
    else if (r.k === 'camino' && g.pc && r.n === g.intento) { if (g.lista) g.pc.addIceCandidate(r.c).catch(() => {}); else if (g.espera.length < 60) g.espera.push(r.c); }
    else if (r.k === 'otra') { if (g.dentro && Date.now() - (g.naciste || 0) > 2000) une(g); }
    else if (r.k === 'soy') { g.mic = r.mic !== false; sordo(g, r.sordo); g.mano = !!r.mano; g.camara = !!r.camara; seVe(g); g.dicho = ''; }
    else if (r.k === 'mic') { g.mic = !!r.si; sordo(g, r.sordo); }
    else if (r.k === 'mano') { g.mano = !!r.si; if (g.mano) c.mano(g); }
    else if (r.k === 'camara') { g.camara = !!r.si; seVe(g); }
    else if (r.k === 'pantalla') g.pantalla = !!r.si;
    else return; c.cambio();
  }

  /* ---------------- por la página ---------------- */
  function caminos(g) {
    const falta = g.dentro && !g.directo && Date.now() - g.sin > SIN_DIRECTO && puesta && pagina && g.r > 0 && misabe > 0; g.porPagina = falta;
    if (falta && !g.toma) { g.toma = 1; aprietaDesde(c.nodos().ctx, g.son.limite, ({ opus, datos }) => { if (ws && ws.readyState === 1 && ws.bufferedAmount < 12000) ws.send(empaca({ opus, n: g.n, cuenta: g.cuenta = (g.cuenta || 0) + 1, datos })); }).then((t) => { g.toma = t; caminos(g); }, () => { g.toma = null; }); }
    if (g.toma && g.toma.pon) g.toma.pon(!!falta, misabe === 2 && g.r === 2);
  }
  function quitaPagina(g) { if (g.toma && g.toma.quita) g.toma.quita(); if (g.suelta && g.suelta.quita) g.suelta.quita(); g.toma = g.suelta = null; }
  function trozo(b) {
    const t = desempaca(b); if (!t) return; let g = null; G.forEach((x) => { if (x.n === t.n && x.dentro) g = x; }); if (!g || !g.son) return; g.trozos = (g.trozos || 0) + 1; g.trozoEn = Date.now();
    if (!g.suelta) { g.suelta = 1; sueltaEn(c.nodos().ctx, g.son.porPagina).then((s) => { g.suelta = s; }, () => { g.suelta = null; }); } else if (g.suelta.llega) g.suelta.llega(t);
  }

  /* ---------------- lo que saben los invitados ---------------- */
  /** Cómo va el programa, a cada uno lo suyo. Solo se manda lo que cambió. */
  function dichos() {
    if (!puesta) return; const y = c.yo(), todos = dentro(), fase = y.fase === 'aire' || y.fase === 'volviendo' ? 'aire' : y.fase === 'graba' ? 'graba' : 'lista';
    todos.forEach((g) => {
      const d = { k: 'estado', r: misabe, fase, pausa: !!y.pausa, pronto: y.pronto || '', corte: y.fase === 'volviendo', privado: privado && fase !== 'lista', titulo: y.titulo, tu: g.aire && !privado, yo: { nombre: y.habla || '', micro: !!y.flujo && (!y.mudo || privado || fase === 'lista'), camara: !!camara }, gente: todos.filter((o) => o !== g).map((o) => ({ id: o.id, nombre: o.nombre, micro: o.mic && o.aire })) }, s = JSON.stringify(d) + y.plazo;
      if (s === g.dicho) return; g.dicho = s; dile(g.id, Object.assign(d, { hace: y.hace, queda: y.queda }));
    });
  }
  const muestra = new Float32Array(1024);
  /** Diez veces por segundo: qué tan fuerte habla cada uno. Devuelve si alguno de los que salen está hablando. */
  function medir() {
    const ahora = Date.now(); let alguno = false;
    G.forEach((g) => {
      if (!g.dentro || !g.son) return; g.son.mide.getFloatTimeDomainData(muestra); let s = 0; for (const v of muestra) s += v * v; g.db = 10 * Math.log10(s / muestra.length + 1e-10);
      const si = g.db > -40; if (si) { if (ahora - g.habla < 500) g.hablo += Math.min(200, ahora - g.habla); g.habla = ahora; } if (ahora - g.habla < 900 && g.aire && !privado) alguno = true;
    });
    if (ahora - hablanEn > 220 && G.size) { hablanEn = ahora; const y = c.yo(), l = dentro().filter((g) => ahora - g.habla < 350).map((g) => g.id); if (y.nivel > -40 && (!y.mudo || privado || y.fase === 'lista')) l.push('yo'); const t = l.join(); if (t !== dichoHablan) { dichoHablan = t; dentro().forEach((g) => dile(g.id, { k: 'hablan', l: l.filter((x) => x !== g.id) })); c.hablan(l); } }
    return alguno;
  }
  setInterval(() => {
    if (ws && ws.readyState === 1) { if (Date.now() - ultimo > 24000) { try { ws.close(); } catch (e) {} } else if (Date.now() - ultimo > 9000) ws.send('.'); }
    if (!G.size) return; ocupada(); dichos(); puertas();
    G.forEach((g) => { if (!g.dentro) return; caminos(g); if (g.ausente && !g.directo && Date.now() - g.ausente > 45000) fuera(g.id, 'se cortó'); else if (!g.pc && !g.reloj && puesta) une(g); if (g.directo && g.pc && Date.now() - (g.midio || 0) > 3000) { g.midio = Date.now(); retraso(g); } });
  }, 500);
  /** Cuánto tarda en llegar, para decírselo a Luis con palabras. */
  function retraso(g) { g.pc.getStats().then((r) => { let ida = 0, col = 0; r.forEach((x) => { if (x.type === 'candidate-pair' && x.nominated && x.currentRoundTripTime) ida = x.currentRoundTripTime / 2; if (x.type === 'inbound-rtp' && x.kind === 'audio' && x.jitterBufferEmittedCount) col = x.jitterBufferDelay / x.jitterBufferEmittedCount; if (x.type === 'inbound-rtp' && x.kind === 'audio') { const p = x.packetsLost || 0, t = (x.packetsReceived || 0) + p; if (g.cuentas && t > g.cuentas.t) g.pierde = (p - g.cuentas.p) / (t - g.cuentas.t); g.cuentas = { p, t }; } }); g.ms = Math.round((ida + col) * 1000); }).catch(() => {}); }

  /* ---------------- verse ---------------- */
  async function ponCamara(si) {
    if (!si) { if (camara) camara.getTracks().forEach((t) => t.stop()); camara = null; }
    else { camara = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 24, max: 24 } } }); camara.getVideoTracks()[0].onended = () => ponCamara(false); }
    dentro().forEach((g) => { if (g.video) g.video.replaceTrack(camara ? camara.getVideoTracks()[0] : null).catch(() => {}); }); dichos(); c.cambio(); return true;
  }

  return {
    pon, deja, saca, aire, volumen, ponPrivado, ponCamara, medir,
    traer: () => { otra = false; cortar(); conecta(true); c.cambio(); },
    baja: (id) => { const g = G.get(id); if (g) { g.mano = false; dile(id, { k: 'mano', si: false }); c.cambio(); } },
    recado: (id, x) => (id ? [id] : dentro().map((g) => g.id)).forEach((i) => dile(i, { k: 'recado', x })),
    cambio: () => { puertas(); dichos(); ocupada(); },
    /** Termina un programa: cuánto habló cada uno, para el diario. */
    cuentas: () => { dentro().forEach((g) => { c.anota('invitado-habla', { id: g.id, n: g.nombre, s: Math.round(g.hablo / 1000) }); g.hablo = 0; }); },
    empieza: () => { dentro().forEach((g) => { g.hablo = 0; c.anota('invitado', { id: g.id, n: g.nombre, si: true }); if (!g.aire) c.anota('invitado-mic', { id: g.id, n: g.nombre, si: false }); }); if (privado) c.anota('privado', { si: true }); },
    gente: () => [...G.values()], dentro, privado: () => privado, camara: () => camara, invitacion: () => inv,
    estado: () => ({ puesta, otra, pagina, misabe }),
    _: () => ({ puesta, otra, pagina, misabe, privado, equipo, gente: [...G.values()].map((g) => ({ id: g.id, n: g.n, nombre: g.nombre, r: g.r, dentro: g.dentro, directo: g.directo, porPagina: !!g.porPagina, trozos: g.trozos || 0, db: Math.round(g.db), ms: g.ms, aire: g.aire, mic: g.mic, mano: g.mano, imagen: !!g.imagen, estado: g.pc && g.pc.connectionState })) })
  };
}
