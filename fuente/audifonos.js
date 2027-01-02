/* ============================================================================
   TUS AUDÍFONOS · oír al momento lo mismo que sale al aire: la voz con la música
   Por la radio uno se oye entre 20 segundos y un minuto tarde: así no se puede hablar.
   Si la voz sale por una bocina, el micrófono la vuelve a tomar y en la radio se oye un eco o un pitido. Por eso:
   · la voz se toma ANTES del botón de silenciar: cerrar el micrófono es para los oyentes, uno se sigue oyendo;
   · fuera del aire suenan tres toques suaves y, si el micrófono los oye, no se enciende;
   · al aire no suena nada de prueba: se pregunta;
   · si se desconectan los audífonos se calla al instante, y si aun así empieza un pitido, se apaga solo.
   Mientras uno se oye, el quita-eco del navegador va apagado: tomaría la propia voz por eco y la cortaría.
   ========================================================================== */

const RITMO = 0.17, TOQUES = [1875, 2344, 2812];   // un acorde suave, en notas donde la voz casi no tiene fuerza
const FONOS = /head(phone|set)|aud[ií]fono|auricular|earphone|earbud|airpods|\bbuds\b/i;
const SIN_CABLE = /bluetooth|hands-?free|manos libres|airpods|\bbuds\b/i;
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

export const PARTE_AUDIFONOS = (I) => `
      <div class="cb-oidos">
        <button type="button" id="cb-oirme" role="switch" aria-checked="false">${I.gente}<span><b>Oírme en mis audífonos</b><small></small></span><em aria-hidden="true"></em></button>
        <div class="cb-oidos-mas" id="cb-oidos-mas" hidden>
          <label class="cb-volumen">${I.bocina}<input id="cb-voido" type="range" min="0" max="100" step="2" aria-label="Volumen de mis audífonos"></label>
          <p class="cb-nota">Solo cambia lo que oyes tú. <button type="button" class="cb-enlace" id="cb-oido-no">¿No te oyes?</button></p>
        </div>
      </div>`;

/** «Headphones (DGM20 USB Microphone) (352f:0105)» → «Audífonos · DGM20 USB Microphone» */
export function nombreSalida(t) {
  t = t.replace(/^(predeterminado|default|comunicaciones|communications)\s*-\s*/i, '').replace(/\s*\([0-9a-f]{4}:[0-9a-f]{4}\)\s*$/i, '');
  const m = /^(.+?)\s*\((.+)\)$/.exec(t), a = m ? m[1] : t, b = m ? m[2].replace(/\s*(high definition )?audio( device)?$/i, '') : '';
  if (/nvidia|hdmi|displayport|amd|intel.*(display|pantalla)/i.test(m ? m[2] : '')) return 'Pantalla ' + a;
  const q = FONOS.test(a) ? 'Audífonos' : /^(speakers?|altavoz|altavoces|bocinas?|parlantes?)/i.test(a) ? 'Parlantes' : a;
  return q + (b ? ' · ' + b : '');
}

export function montarAudifonos({ $, O, recordar, motor, suave, hoja, cerrarHoja, avisar, pintar, abrirMic, yo }) {
  let ctx = null, casa = null, oido = null, sube = null;
  let si = false, probando = false, bocina = false, seguros = '', previa = '', medida = '', fuga = 0, salidas = [];
  const vol = () => (O.volOido == null ? 100 : O.volOido), poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };

  /** Todo lo que se oye en este equipo pasa por aquí, con el mismo limitador de la emisora para que suene igual. Nada de esto sale al aire. */
  function conectar(x) {
    ctx = x.ctx; casa = x.G(1); oido = x.G(0); sube = x.G(vol() / 100); const l = x.limitador();
    x.voz.connect(oido); oido.connect(casa); casa.connect(l); l.connect(sube); sube.connect(ctx.destination);
    ponerSalida(); return casa;
  }

  /* ---------------- por dónde suena: la computadora puede tener parlantes, pantalla y audífonos ---------------- */
  function leer(l) {
    l = l.filter((d) => d.kind === 'audiooutput' && d.label); const base = l.find((d) => d.deviceId === 'default');
    salidas = l.filter((d) => d.deviceId && !/^(default|communications)$/.test(d.deviceId)).map((d) => ({ id: d.deviceId, t: d.label, n: nombreSalida(d.label), base: !!base && base.label.endsWith(d.label) }));
    ponerSalida();
  }
  const donde = () => salidas.find((s) => s.id === O.salida) || salidas.find((s) => s.base) || { id: '', t: '', n: '' };
  const varias = () => salidas.length > 1 && !!(ctx && ctx.setSinkId);
  const huella = () => [O.salida || ''].concat(yo().mics.map((a) => a.id), salidas.map((s) => s.id)).join('|');
  async function ponerSalida() {
    if (!ctx || !ctx.setSinkId) return;
    const id = salidas.some((s) => s.id === O.salida) ? O.salida : ''; if (ctx.sinkId === id) return;
    try { await ctx.setSinkId(id); } catch (e) { if (id) { try { await ctx.setSinkId(''); } catch (x) {} } }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  }
  /** La prueba grabada suena por el mismo sitio. */
  const por = (a) => { if (a.setSinkId && salidas.some((s) => s.id === O.salida)) a.setSinkId(O.salida).catch(() => {}); };
  function llenar(s, luego) {
    const pon = (v, t) => { const o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o); }, base = salidas.find((x) => x.base);
    pon('', base ? base.n + ' (la de este equipo)' : 'La de este equipo'); salidas.forEach((x) => { if (x !== base) pon(x.id, x.n); });
    s.value = salidas.some((x) => x.id === O.salida && x !== base) ? O.salida : '';
    s.onchange = async () => { O.salida = s.value; recordar(); seguros = ''; if (si) suave(oido, 0, 0.005); await ponerSalida(); luego(); };
  }

  /* ---------------- encender y apagar ---------------- */
  const conEco = () => { const f = yo().flujo, e = f && f.getAudioTracks()[0].getSettings().echoCancellation; return !!e && e !== 'false'; };   // true, o «all» si quita todo lo que suena en la computadora
  const sinEco = () => probando || si || (!!O.oirme && !bocina);
  const devolverEco = () => { if (yo().flujo && O.modo !== 'mesa' && !conEco() && !sinEco()) abrirMic(true); };

  async function alternar(sola) {
    if (probando || yo().ocupado) return;
    if (si) { O.oirme = false; recordar(); apagar(); return; }
    O.oirme = true; recordar(); probando = true; bocina = false; motor(); pintar();
    let como = '';
    try {
      if ((!yo().flujo || conEco()) && !(await abrirMic(!!yo().flujo))) return;
      como = yo().fase === 'lista' ? await probar() : seguros === huella() || FONOS.test(donde().t) ? 'bien' : 'aire';
    } finally { probando = false; pintar(); }
    if (como === 'bien') prender();
    else if (como === 'bocina') { bocina = true; devolverEco(); if (sola) avisar('Eso suena por la bocina. Conecta tus audífonos para oírte.'); else hojaDe('bocina'); }
    else if (como === 'aire') hojaDe('aire');
    else if (!sola) avisar('Todavía no entra tu voz. Mira que el micrófono no esté en silencio y toca «Oírme» otra vez.');
  }
  function prender() {
    if (!yo().flujo) return;
    si = true; bocina = false; seguros = huella(); calla = pita = falsas = tregua = 0; niveles.length = 0; suave(oido, 1, 0.04); pintar(); setTimeout(pintar, 1600);
  }
  function apagar() { si = false; if (oido) suave(oido, 0, 0.008); pintar(); if (yo().fase === 'lista') devolverEco(); }

  /** Tres toques suaves. Si el micrófono oye al menos dos, finos, recién llegados y a su ritmo exacto, están saliendo por una bocina.
      Mirarlos así (y no solo por lo fuerte) es lo que evita confundirlos con alguien que habla encima. */
  async function probar() {
    for (let i = 0; i < 12 && !yo().senal; i++) await dormir(100);
    if (!yo().senal) return 'sordo';
    const a = yo().crudo, d = new Float32Array(a.frequencyBinCount), hz = ctx.sampleRate / a.fftSize, k = TOQUES.map((f) => Math.round(f / hz)), t0 = ctx.currentTime + 0.14, tomas = [];
    a.smoothingTimeConstant = 0;
    k.forEach((n, j) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), t = t0 + j * RITMO;
      o.frequency.value = n * hz; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.012); g.gain.setValueAtTime(0.13, t + 0.09); g.gain.exponentialRampToValueAtTime(0.0004, t + 0.27);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.3);
    });
    for (const fin = performance.now() + 1250; performance.now() < fin; await dormir(15)) {
      a.getFloatFrequencyData(d); tomas.push({ t: ctx.currentTime, nota: k.map((n) => Math.max(d[n - 1], d[n], d[n + 1])), lado: k.map((n) => Math.max(d[n - 5], d[n + 5])) });
    }
    if (tomas.length < 20) return 'sordo';
    const medio = (l) => l.sort((x, y) => x - y)[l.length >> 1], tope = O.fuga && O.fuga.con === huella() ? Math.min(-40, O.fuga.db + 8) : -66;   // unos audífonos abiertos también se oyen un poco
    let oidas = 0; fuga = -99;
    for (let ida = 0; ida < 0.6; ida += 0.015) {   // lo que tarda el toque en salir y volver
      const l = k.map((_, j) => {
        const t = t0 + j * RITMO + ida, en = tomas.filter((m) => m.t >= t + 0.02 && m.t <= t + 0.1), an = tomas.filter((m) => m.t >= t - 0.075 && m.t <= t - 0.01);
        if (!en.length || !an.length) return 0;
        const v = medio(en.map((m) => m.nota[j]));
        return v > tope && v - medio(en.map((m) => m.lado[j])) > 8 && v - medio(an.map((m) => m.nota[j])) > 8 ? v : 0;
      }).filter(Boolean);
      if (l.length > oidas) { oidas = l.length; fuga = Math.min(...l); medida = oidas + ' de 3, ' + Math.round(fuga) + ' dB, ' + Math.round(ida * 1000) + ' ms'; }
    }
    if (!oidas) medida = 'ninguno';
    return oidas > 1 ? 'bocina' : 'bien';
  }

  function hojaDe(caso) {
    const deja = () => { cerrarHoja(); O.oirme = false; recordar(); };
    const otra = () => { cerrarHoja(); if (si) { si = false; suave(oido, 0, 0.008); } alternar(); }, fuerza = () => { cerrarHoja(); bocina = false; if (conEco()) abrirMic(true).then(prender); else prender(); };
    const [t, texto, botones] = {
      bocina: ['Eso sonó por la bocina', '<p>Tu micrófono oyó los tres toques. Si tu voz sale por una bocina, en la radio se oye un eco o un pitido.</p><p><b>Conecta tus audífonos</b> y prueba otra vez.</p>', [['Ahora no', deja], ['Sí, son audífonos', () => { O.fuga = { con: huella(), db: Math.round(fuga) }; recordar(); fuerza(); }], ['Probar otra vez', otra, 'fuerte']]],
      aire: ['¿Tienes puestos los audífonos?', yo().fase === 'graba' ? '<p>Estás grabando. Si tu voz sale por una bocina, la grabación queda con eco.</p>' : '<p>Estás al aire. Si tu voz sale por una bocina, en la radio se oye un eco.</p>', [['Todavía no', () => { deja(); devolverEco(); }], ['Sí, oírme', fuerza, 'fuerte']]],
      nada: ['Si no te oyes', '<ul class="cb-lista"><li>Mira que los audífonos estén bien conectados y que este equipo tenga volumen.</li><li>Habla: el círculo de fuego se tiene que mover.</li>' + (yo().fase === 'lista' ? '<li>Toca «Probar»: suenan tres toques suaves.</li>' : '') + '</ul>', yo().fase === 'lista' ? [['Cerrar', cerrarHoja], ['Probar', otra, 'fuerte']] : [['Entendido', cerrarHoja, 'fuerte']]]
    }[caso];
    hoja(t, texto + (varias() ? '<label>Por dónde escucho<select id="cb-salida"></select></label><p class="cb-nota">¿Los enchufaste en el propio micrófono? Elige el que lleva su nombre.</p>' : ''), botones);
    if ($('salida')) llenar($('salida'), () => { if (caso !== 'aire' || FONOS.test(donde().t)) otra(); });   // elegida la salida, se comprueba sola
  }

  /* ---------------- cuidar que no haga eco ---------------- */
  /** Se conectó o se quitó un aparato: silencio ya, y después se mira qué cambió. */
  function antes() { if (!previa) previa = huella(); if (si) suave(oido, 0, 0.005); }
  function cambio() {
    const otro = previa !== huella(); previa = ''; ponerSalida();
    if (!otro) { if (si) suave(oido, 1, 0.05); return; }
    const estaba = si; si = false; seguros = ''; bocina = false; pintar();
    if (yo().fase === 'lista') { if (O.oirme && yo().flujo) setTimeout(() => { if (!si && O.oirme) alternar(true); }, 700); }
    else if (estaba) { avisar('Cambiaron tus audífonos. Cuando los tengas puestos, toca «Oírme».'); bocina = true; devolverEco(); }
  }
  /** La voz baja mucho en cada pausa; un acople es parejo y no baja nunca (o es un solo tono fuerte). Si parece acople, se calla
      medio segundo: si entonces aparecen las pausas, era la bocina y se queda apagado; si sigue igual de parejo, alguien canta
      o toca, se vuelve a encender y se tarda más en volver a dudar. */
  const banda = new Float32Array(512), niveles = []; let pita = 0, tono = 0, calla = 0, medio = 0, hondo = 0, tregua = 0, falsas = 0;
  function vigilar(ahora) {
    if (!si) { niveles.length = 0; return; }
    const a = yo().crudo; a.smoothingTimeConstant = 0; a.getFloatFrequencyData(banda);
    let k = 8, todo = 1e-12, solo = 0; for (let i = 8; i < 420; i++) { todo += Math.pow(10, banda[i] / 10); if (banda[i] > banda[k]) k = i; }
    const n = 10 * Math.log10(todo);
    if (calla) {
      if (ahora - calla > 150) hondo = Math.min(hondo, n);
      if (ahora - calla < 560) return;
      calla = 0; niveles.length = 0; pita = -30;
      if (hondo > medio - 10) { tregua = ahora + Math.min(90000, 4000 * Math.pow(3, falsas++)); suave(oido, 1, 0.05); return; }
      si = false; bocina = true; seguros = ''; pintar(); avisar('Tu voz estaba saliendo por la bocina y la apagué. Conecta tus audífonos.'); devolverEco(); return;
    }
    niveles.push(n); if (niveles.length > 12) niveles.shift(); medio = niveles.reduce((x, y) => x + y, 0) / niveles.length;
    for (let i = k - 2; i <= k + 2; i++) solo += Math.pow(10, banda[i] / 10);
    pita = banda[k] > -34 && solo > 0.8 * todo && Math.abs(k - tono) < 2 ? pita + 1 : Math.min(pita, 0); tono = k;
    const parejo = ahora > tregua && niveles.length === 12 && medio > -42 && Math.max(...niveles) - Math.min(...niveles) < 8;
    if (pita >= 4 || parejo) { if (!parejo) medio = n; calla = ahora; hondo = 0; suave(oido, 0, 0.004); }
  }

  /* ---------------- la pantalla ---------------- */
  const tarde = () => SIN_CABLE.test(donde().t) || (!!ctx && (ctx.baseLatency || 0) + (ctx.outputLatency || 0) > 0.15);
  function pintarOido() {
    const b = $('oirme'), e = yo(); b.setAttribute('aria-checked', String(si)); b.dataset.prueba = String(probando);
    poner(b.querySelector('b'), probando ? 'Un momento…' : si ? 'Te estás oyendo' : 'Oírme en mis audífonos');
    poner(b.querySelector('small'), probando ? (e.fase === 'lista' ? 'Suenan tres toques suaves' : 'Preparando el micrófono') : !si ? 'Tu voz con la música, al momento' : e.mudo ? (e.fase === 'graba' ? 'Solo tú: tu voz no se graba' : 'Solo tú: los oyentes no te escuchan') : tarde() ? 'Sin cable te llega un poco tarde' : e.fase === 'graba' ? 'Igual que queda grabado' : 'Igual que sale al aire');
    $('oidos-mas').hidden = !si && vol() === 100; $('oido-no').hidden = !si;
  }
  $('oirme').onclick = () => alternar(); $('oido-no').onclick = () => hojaDe('nada');
  $('voido').value = vol(); $('voido').oninput = (e) => { O.volOido = Number(e.target.value); recordar(); if (sube) suave(sube, O.volOido / 100, 0.03); };

  let anOigo = null, muestra = null;
  return { conectar, leer, por, oye: () => si, sinEco, alternar, antes, cambio, vigilar, pintar: pintarOido, revisar: ponerSalida,
    abierto: () => { if (O.oirme && !si && yo().fase === 'lista') alternar(true); },
    cerrado: () => { si = false; if (oido) suave(oido, 0, 0.008); },
    _: () => {   // para revisar desde la consola: qué está oyendo de verdad quien transmite
      if (casa && !anOigo) { anOigo = ctx.createAnalyser(); anOigo.fftSize = 2048; sube.connect(anOigo); muestra = new Float32Array(2048); }
      let p = 0; if (anOigo) { anOigo.getFloatTimeDomainData(muestra); for (const v of muestra) p = Math.max(p, Math.abs(v)); }
      return { si, probando, bocina, eco: conEco(), oye: p, medida, sale: donde().n, salidas: salidas.map((s) => s.n) };
    } };
}
