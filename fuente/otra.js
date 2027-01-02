/* ============================================================================
   EL SONIDO DE OTRA PÁGINA · solo si él lo pide (v36, en la computadora)
   Lo que suena en otras páginas nunca entra a la transmisión. Cuando sí quiere que lo oigan (una noticia, un video), lo pone
   desde aquí: el navegador le pregunta cuál pestaña, y el botón queda encendido mientras dure. Su voz va por encima, como con la
   música. Solo se ofrecen pestañas, nunca el equipo entero: así no sale al aire ningún aviso ni ningún otro programa.
   ========================================================================== */
export const BOTON_OTRA = '<button type="button" class="cb-suave cb-otra" id="cb-m-otra" aria-pressed="false" hidden>Pasar el sonido de otra página</button>';

/** c: $, O, movil, motor(), piezas(), avisar, pintar, anota */
export function montarOtra({ $, O, movil, motor, piezas, avisar, pintar, anota }) {
  let f = null, nodo = null, g = null, nivel = 1, pidiendo = false;
  const b = $('m-otra'), puede = !movil && /Chrome\//.test(navigator.userAgent) && !!(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);   // solo Edge y Chrome dan el sonido de una pestaña
  const rotulo = () => { b.hidden = !puede; b.setAttribute('aria-pressed', String(!!f)); b.textContent = f ? 'Quitar el sonido de la otra página' : 'Pasar el sonido de otra página'; };

  async function poner() {
    if (pidiendo) return; pidiendo = true; motor(); let s = null;
    try {   // el navegador obliga a pedir también la imagen: se pide diminuta, no se usa ni se guarda
      s = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'browser', width: 32, height: 32, frameRate: 1 }, audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, suppressLocalAudioPlayback: false }, systemAudio: 'exclude', monitorTypeSurfaces: 'exclude', selfBrowserSurface: 'exclude', surfaceSwitching: 'exclude' });
    } catch (e) { if (!/NotAllowed|Abort/.test(e.name)) avisar('El navegador no dejó pasar el sonido de otra página.'); } finally { pidiendo = false; }   // si él mismo canceló, no hay nada que decir
    if (!s) return; const a = s.getAudioTracks()[0];
    if (!a) { s.getTracks().forEach((t) => t.stop()); avisar('Esa página se compartió sin su sonido. Elige una pestaña y deja encendido «Compartir también el audio de la pestaña».'); return; }
    quitar(); const { ctx, maestro, G } = piezas(); f = s; g = G(0); nivel = 1; nodo = ctx.createMediaStreamSource(new MediaStream([a])); nodo.connect(g); g.connect(maestro); g.gain.setTargetAtTime(1, ctx.currentTime, 0.08);
    s.getTracks().forEach((t) => t.addEventListener('ended', () => { if (f === s) { quitar(); avisar('Se quitó el sonido de la otra página.'); } }));   // cerró esa pestaña o dejó de compartirla
    anota('otra', {}); rotulo(); pintar();
  }
  function quitar() { if (!f) return; const s = f, n = nodo, x = g; f = nodo = g = null; try { x.gain.setTargetAtTime(0, x.context.currentTime, 0.03); } catch (e) {} setTimeout(() => { try { n.disconnect(); x.disconnect(); } catch (e) {} s.getTracks().forEach((t) => t.stop()); }, 160); rotulo(); pintar(); }
  /** Baja cuando él habla, igual que la música. */
  function nivelar(voz) { const q = voz && O.baja !== false ? 0.18 : 1; if (!g || q === nivel) return; nivel = q; g.gain.setTargetAtTime(q, g.context.currentTime, q < 1 ? 0.09 : 0.5); }

  b.onclick = () => (f ? quitar() : poner()); rotulo();
  return { nivelar, quitar, suena: () => !!f, _: () => ({ f, nivel, g: g && g.gain.value }) };
}
