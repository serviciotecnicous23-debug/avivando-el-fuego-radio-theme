/* ============================================================================
   MIENTRAS NO ESTÁS · la transmisión sigue aunque él salga de la página (v32; su voz también, v37)
   · En la computadora su micrófono sigue abierto en otra pestaña, minimizada o detrás de otro programa: solo lo cierra él.
   · En el iPhone, con la Cabina abierta en Safari, también sigue mientras lee en otra aplicación, siempre que la página diga para
     qué usa el sonido (sesion(), en cabina.js). Si otra aplicación pone sonido, el iPhone se lo quita hasta que termine, y desde
     su ícono de la pantalla de inicio se lo quita siempre. Eso una página no lo puede saltar.
   · En Android el teléfono cierra el micrófono a los pocos segundos de salir, salvo en la pantalla dividida.
   Cuando su voz se pierde, la radio no:
   · Al aire, un sonido que no se oye y los controles de la pantalla bloqueada le dicen al equipo que esta página está
     sonando, para que no la duerma ni le frene los relojes.
   · Si él no está y no se oye nada, en menos de un segundo sigue su música: la fila que preparó o, si no le quedan
     canciones, un fondo suave.
   · Si pasa un buen rato con el fondo solo, se cede el aire a la programación. Cuando él regresa se vuelve a entrar con ese
     fondo y el micrófono cerrado: ni silencio, ni que lo oigan sin que él lo sepa.
   · Si aun así el teléfono duerme la página, la emisora deja de recibir y a los pocos segundos pone su programación.
   Fuera del aire (v39), lo que suena por la mezcla también sigue con la pantalla apagada: una canción de la fila, un fondo o la
   grabación que está revisando. Los programas guardados y la radio no lo necesitan: suenan aparte (oir.js).
   ========================================================================== */
const RATO = 3 * 60000;   // lo que aguanta el fondo solo antes de ceder el aire
/** Diez segundos de un tono tan grave y tan bajito que nadie lo oye (20 vibraciones por segundo). Con menos de cinco segundos, el teléfono
    no lo cuenta como música; más bajito que esto, el navegador lo cuenta como silencio y a la página escondida le frena los relojes. */
function casiNada() {
  const n = 8000 * 10, v = new DataView(new ArrayBuffer(44 + n * 2)), t = (p, s) => { for (let i = 0; i < s.length; i++) v.setUint8(p + i, s.charCodeAt(i)); };
  t(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); t(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) v.setInt16(44 + i * 2, Math.round(66 * Math.sin(2 * Math.PI * 20 * i / 8000)), true); return new Blob([v.buffer], { type: 'audio/wav' });
}

/** «habla»: cuándo se oyó su voz por última vez. c: movil, foto, pausar(), yo() → { aire, graba, pausa, voz, habla, abierto, otra, parado, suena, mudo, cancion }, mirar(), mesa(), son(), sinPrueba(), ceder(), retomar() */
export function montarAusencia(c) {
  let velo = null, puesto = false, late = null, callada = 0, ocupado = 0, antes = 0, r = null, dicho = '', sueltaFondo = false;

  /* ---------------- que el teléfono no duerma la página ---------------- */
  /** Se llama la primera vez que se enciende el sonido, siempre desde un toque: el iPhone solo deja sonar después al que se alistó con uno. */
  function preparar() {
    if (velo) return; velo = new Audio(URL.createObjectURL(casiNada())); velo.loop = true; velo.addEventListener('pause', () => { if (puesto) setTimeout(() => { if (puesto && velo.paused) velo.play().catch(() => {}); }, 250); });
    try { velo.load(); } catch (e) {}
  }
  /** Se llama desde el toque de «Salir al aire»: los navegadores solo dejan sonar lo que empieza con un toque. */
  function sostener() { preparar(); aqui = null; va = false; dicho = ''; puesto = true; velo.play().catch(() => {}); rotular(); }
  const limpiar = () => { dicho = ''; const s = navigator.mediaSession; if (s) try { s.metadata = null; s.playbackState = 'none'; ['play', 'pause', 'nexttrack'].forEach((k) => s.setActionHandler(k, null)); } catch (e) {} };
  function soltar() { puesto = false; if (velo) velo.pause(); parar(); r = null; sueltaFondo = false; limpiar(); }

  /* ---------------- fuera del aire, lo que suena por la mezcla ---------------- */
  let aqui = null, va = false, quieta = 0;
  /** x: { t, a, foto, alterna(), otra() } de lo que suena, o nada. «ajeno»: los botones de la pantalla bloqueada los tiene oir.js. En pausa se quedan diez minutos a mano. */
  function deAqui(x, ajeno) {
    if (puesto) return; const s = navigator.mediaSession;
    if (ajeno) { if (va) velo.pause(); aqui = null; va = false; dicho = ''; return; }
    if (!x) { if (va) { va = false; velo.pause(); quieta = Date.now(); if (s) s.playbackState = 'paused'; } else if (aqui && Date.now() - quieta > 600000) { aqui = null; limpiar(); } return; }
    aqui = x; if (!va || velo.paused) { va = true; preparar(); velo.play().catch(() => {}); } if (!s) return; s.playbackState = 'playing'; const t = x.t + '|' + x.a + '|' + !!x.otra; if (t === dicho) return; dicho = t;
    try {
      s.metadata = new MediaMetadata({ title: x.t, artist: x.a || 'Avivando el Fuego Radio', album: 'Cabina · Avivando el Fuego', artwork: [{ src: x.foto || c.foto }] });
      const tecla = () => { if (aqui) aqui.alterna(); setTimeout(c.otraVez, 200); }; s.setActionHandler('play', tecla); s.setActionHandler('pause', tecla); s.setActionHandler('nexttrack', x.otra ? () => aqui && aqui.otra && aqui.otra() : null);
    } catch (e) {}
  }
  /** Lo que se ve en la pantalla bloqueada. Al aire sus botones mueven la música y nunca cortan la transmisión; al grabar, ponen la pausa. */
  function rotular() {
    const s = navigator.mediaSession; if (!s || !puesto) return; const y = c.yo(), t = y.pausa ? 'Grabación en pausa' : y.graba ? 'Estás grabando' : 'Estás al aire', q = y.pausa ? 'Toca para seguir' : y.cancion ? 'Suena «' + y.cancion.t + '»' : y.mudo ? 'Micrófono cerrado' : 'Tu micrófono está abierto'; if (t + q === dicho) return; dicho = t + q;
    try {
      s.metadata = new MediaMetadata({ title: t, artist: q, album: 'Avivando el Fuego Radio', artwork: [{ src: y.cancion && y.cancion.art || c.foto }] }); s.playbackState = 'playing';
      const tecla = () => { if (c.yo().graba) c.pausar(); else c.mesa().alternar(); velo.play().catch(() => {}); }; s.setActionHandler('play', tecla); s.setActionHandler('pause', tecla); s.setActionHandler('nexttrack', () => c.mesa().otra());
    } catch (e) {}
  }

  /* ---------------- mientras no está ---------------- */
  /* Escondida, una página cuenta el tiempo a saltos de un segundo o más; un ayudante aparte no. */
  function latir() { try { const u = URL.createObjectURL(new Blob(['setInterval(function(){postMessage(0)},200)'], { type: 'text/javascript' })), w = new Worker(u); w.onmessage = tic; late = () => { w.terminate(); URL.revokeObjectURL(u); }; } catch (e) { const t = setInterval(tic, 200); late = () => clearInterval(t); } }
  const parar = () => { if (late) { late(); late = null; } };
  /** Si todavía suena el fondo que entró solo la vez pasada, sigue siendo ese: se va cuando él hable. */
  function sale() { const q = sueltaFondo && c.son().fondo(); r = { en: Date.now(), nada: 0, sinVoz: 0, canciones: [], fondo: q ? q.n : '', fondoEn: q ? Date.now() : 0, cedida: false }; callada = 0; antes = Date.now(); sueltaFondo = false; if (!late) latir(); }
  function tic() {
    const ahora = Date.now(), y = c.yo(); if (!r || !y.aire) { parar(); return; } c.mirar(); rotular();
    const pasa = Math.min(ahora - antes, 2000); antes = ahora; if (!y.mudo && !y.voz) r.sinVoz += pasa; if (r.cedida || y.parado) return;   // parado: otra aplicación le quitó el sonido al teléfono, y nada de lo que se ponga saldría
    if (r.fondoEn && y.habla > r.fondoEn) { r.fondoEn = 0; r.fondo = ''; c.son().pararFondo(5); }                  // volvió su voz, o la de un invitado: el fondo que entró solo se va despacio
    if (y.suena || y.voz) { callada = 0; if (r.fondoEn && !y.voz && !y.abierto && c.son().fondo() && ahora - r.fondoEn > (window.AF_RATO || RATO)) { r.cedida = true; c.ceder(); c.son().pararFondo(0.1); } return; }
    r.nada += pasa; callada = callada || ahora; if (ahora - callada > (c.movil ? 100 : 1500) && ahora > ocupado) acompanar(ahora, y.abierto || y.otra);
  }
  /** «abierto»: está en la computadora con su micrófono abierto y lleva rato callado, o dejó puesta otra página que ya no suena. Puede seguir en cualquier momento: solo un fondo suave, ninguna canción. Con su micrófono abierto, además, el aire no se cede. */
  function acompanar(ahora, abierto) {
    ocupado = ahora + 4000; c.sinPrueba(); const m = !abierto && r.canciones.length < 40 && c.mesa().seguirla();
    if (m) { if (r.canciones[r.canciones.length - 1] !== m.t) r.canciones.push(m.t); ocupado = ahora + 1500; return; }
    const de = r; c.son().acompana().then((f) => { if (r !== de || !f) return; r.fondo = f.n; r.fondoEn = r.fondoEn || Date.now(); }, () => { if (r === de && !r.cedida && c.yo().aire && !c.yo().abierto) { r.cedida = true; c.ceder(); } });   // sin fondo que poner: se cede, salvo que su micrófono siga abierto
  }
  /** Volvió: dice qué pasó y, si se había cedido el aire, entra otra vez. */
  function vuelve() { parar(); const q = r; r = null; if (!q) return null; if (q.cedida) { const entra = () => { sueltaFondo = !!c.son().fondo(); c.retomar(); }; c.son().acompana().then(entra, entra); } else sueltaFondo = !!q.fondo && !!c.son().fondo(); return q; }
  /** Ya se oye su voz otra vez: el fondo que entró solo se va despacio. */
  function habla() { if (sueltaFondo) { sueltaFondo = false; c.son().pararFondo(5); } }

  return { preparar, sostener, soltar, sosteniendo: () => puesto, deAqui, sostiene: () => va, rotular, sale, vuelve, habla, _: () => ({ puesto, suena: !!velo && !velo.paused, r, sueltaFondo, dicho, aqui: va }) };
}
