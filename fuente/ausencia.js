/* ============================================================================
   MIENTRAS NO ESTÁS · la transmisión sigue aunque él salga de la página (v32)
   Los teléfonos cortan el micrófono en cuanto se cambia de aplicación o se bloquea la pantalla: es una regla de Android y
   del iPhone, y una página no la puede saltar. Su voz se pierde en ese rato; la radio, no:
   · Al aire, un sonido casi mudo y los controles de la pantalla bloqueada le dicen al teléfono que esta página está
     sonando, para que no la duerma.
   · Si él no está y no se oye nada, en menos de un segundo sigue su música: la fila que preparó o, si no le quedan
     canciones, un fondo suave.
   · Si pasa un buen rato con el fondo solo, se cede el aire a la programación. Cuando él regresa se vuelve a entrar con ese
     fondo y el micrófono cerrado: ni silencio, ni que lo oigan sin que él lo sepa.
   · Si aun así el teléfono duerme la página, la emisora deja de recibir y a los pocos segundos pone su programación.
   ========================================================================== */
const RATO = 3 * 60000;   // lo que aguanta el fondo solo antes de ceder el aire
/** Diez segundos a un volumen que no se oye (un paso de 32 768): con menos de cinco, el teléfono no lo cuenta como música. */
function casiNada() {
  const n = 8000 * 10, v = new DataView(new ArrayBuffer(44 + n * 2)), t = (p, s) => { for (let i = 0; i < s.length; i++) v.setUint8(p + i, s.charCodeAt(i)); };
  t(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.round(Math.random() * 2 - 1), true); return new Blob([v.buffer], { type: 'audio/wav' });
}

/** c: movil, foto, yo() → { aire, voz, suena, mudo, cancion }, mirar(), mesa(), son(), sinPrueba(), ceder(), retomar() */
export function montarAusencia(c) {
  let velo = null, puesto = false, late = null, callada = 0, ocupado = 0, antes = 0, r = null, dicho = '', sueltaFondo = false;

  /* ---------------- que el teléfono no duerma la página ---------------- */
  /** Se llama desde el toque de «Salir al aire»: los navegadores solo dejan sonar lo que empieza con un toque. */
  function sostener() {
    if (!velo) { velo = new Audio(URL.createObjectURL(casiNada())); velo.loop = true; velo.addEventListener('pause', () => { if (puesto) setTimeout(() => { if (puesto && velo.paused) velo.play().catch(() => {}); }, 250); }); }
    puesto = true; velo.play().catch(() => {}); rotular();
  }
  function soltar() { puesto = false; if (velo) velo.pause(); parar(); r = null; sueltaFondo = false; dicho = ''; const s = navigator.mediaSession; if (s) try { s.metadata = null; s.playbackState = 'none'; ['play', 'pause', 'nexttrack'].forEach((k) => s.setActionHandler(k, null)); } catch (e) {} }
  /** Lo que se ve en la pantalla bloqueada. Sus botones mueven la música y nunca cortan la transmisión. */
  function rotular() {
    const s = navigator.mediaSession; if (!s || !puesto) return; const y = c.yo(), q = y.cancion ? 'Suena «' + y.cancion.t + '»' : y.mudo ? 'Micrófono cerrado' : 'Tu micrófono está abierto'; if (q === dicho) return; dicho = q;
    try {
      s.metadata = new MediaMetadata({ title: 'Estás al aire', artist: q, album: 'Avivando el Fuego Radio', artwork: [{ src: y.cancion && y.cancion.art || c.foto }] }); s.playbackState = 'playing';
      s.setActionHandler('play', () => c.mesa().alternar()); s.setActionHandler('pause', () => { c.mesa().alternar(); velo.play().catch(() => {}); }); s.setActionHandler('nexttrack', () => c.mesa().otra());
    } catch (e) {}
  }

  /* ---------------- mientras no está ---------------- */
  /* Escondida, una página cuenta el tiempo a saltos de un segundo o más; un ayudante aparte no. */
  function latir() { try { const u = URL.createObjectURL(new Blob(['setInterval(function(){postMessage(0)},200)'], { type: 'text/javascript' })), w = new Worker(u); w.onmessage = tic; late = () => { w.terminate(); URL.revokeObjectURL(u); }; } catch (e) { const t = setInterval(tic, 200); late = () => clearInterval(t); } }
  const parar = () => { if (late) { late(); late = null; } };
  function sale() { r = { en: Date.now(), nada: 0, canciones: [], fondo: '', fondoEn: 0, cedida: false }; callada = 0; antes = Date.now(); sueltaFondo = false; if (!late) latir(); }
  function tic() {
    const ahora = Date.now(), y = c.yo(); if (!r || !y.aire) { parar(); return; } c.mirar(); rotular();
    const pasa = Math.min(ahora - antes, 2000); antes = ahora; if (r.cedida) return;
    if (y.suena || y.voz) { callada = 0; if (r.fondoEn && !y.voz && c.son().fondo() && ahora - r.fondoEn > (window.AF_RATO || RATO)) { r.cedida = true; c.ceder(); c.son().pararFondo(0.1); } return; }
    r.nada += pasa; callada = callada || ahora; if (ahora - callada > (c.movil ? 100 : 1500) && ahora > ocupado) acompanar(ahora);
  }
  function acompanar(ahora) {
    ocupado = ahora + 4000; c.sinPrueba(); const m = r.canciones.length < 40 && c.mesa().seguirla();
    if (m) { if (r.canciones[r.canciones.length - 1] !== m.t) r.canciones.push(m.t); ocupado = ahora + 1500; return; }
    const de = r; c.son().acompana().then((f) => { if (r !== de || !f) return; r.fondo = f.n; r.fondoEn = r.fondoEn || Date.now(); }, () => { if (r === de && !r.cedida && c.yo().aire) { r.cedida = true; c.ceder(); } });
  }
  /** Volvió: dice qué pasó y, si se había cedido el aire, entra otra vez. */
  function vuelve() { parar(); const q = r; r = null; if (!q) return null; if (q.cedida) { const entra = () => { sueltaFondo = !!c.son().fondo(); c.retomar(); }; c.son().acompana().then(entra, entra); } else sueltaFondo = !!q.fondo && !!c.son().fondo(); return q; }
  /** Ya se oye su voz otra vez: el fondo que entró solo se va despacio. */
  function habla() { if (sueltaFondo) { sueltaFondo = false; c.son().pararFondo(5); } }

  return { sostener, soltar, rotular, sale, vuelve, habla, _: () => ({ puesto, suena: !!velo && !velo.paused, r, sueltaFondo, dicho }) };
}
