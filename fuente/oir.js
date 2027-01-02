/* ============================================================================
   LO QUE ESCUCHAS AQUÍ · la radio, un programa guardado o una canción antes de ponerla (v39)
   Suena en un reproductor normal del navegador, aparte de la mezcla de la Cabina. Por eso:
   · sigue con la pantalla apagada y en otra aplicación (a la mezcla, el teléfono la duerme en cuanto se apaga la pantalla);
   · nunca puede salir al aire, llegarle a un invitado ni quedar en lo que se graba.
   Suena una sola cosa a la vez y la lleva una barra que se ve en toda la Cabina. Los botones de la pantalla bloqueada, de los
   audífonos y del carro la paran, la siguen y la adelantan.
   La radio usa el mismo motor que la página de los oyentes (tema.js, Radio): vuelve sola si se corta y ya sabe qué señal entiende
   cada navegador. Un programa largo sigue donde se quedó, aunque se cierre la página.
   ========================================================================== */
const SALTO = 15, GUARDA = 90;   // lo que adelanta un toque, y desde cuántos segundos vale la pena recordar por dónde iba
const reloj = (s) => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };

export const PARTE_OYE = (I) => `
        <div class="cb-oye" id="cb-oye" role="group" aria-label="Lo que estás escuchando" hidden>
          <button type="button" class="cb-redondo" id="cb-oye-va" aria-label="Pausar">${I.pausa}</button>
          <p><b id="cb-oye-t"></b><small id="cb-oye-s"></small></p>
          <button type="button" class="cb-redondo" id="cb-oye-x" aria-label="Dejar de escuchar">${I.quitar}</button>
        </div>`;

/** c: lo que presta la Cabina, y además radio(aviso) → { play, pause, sonando, estado, audio } (el motor de la radio), sesion(), np(), yo() → { fase },
    calla() (la música de la fila se hace a un lado), conBoton() → a la vista está el botón de la radio y no hace falta la barra, cambia() */
export function montarOir(c) {
  const { $, I, O, recordar, CFG, limpiarTitulo } = c, poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  let a = null, q = null, dicho = '', mio = false, vueltaT = 0;
  const radio = c.radio ? c.radio(() => { if (q && q.radio) cambio(); }) : null;

  /** Un solo reproductor para toda la visita: el iPhone deja volver a sonar solo al que ya sonó con un toque. */
  function aparato() {
    if (a) return a; a = new Audio(); a.preload = 'auto'; a.setAttribute('playsinline', '');
    const mia = (fn) => () => { if (q && !q.radio && a.getAttribute('src')) fn(); };
    ['play', 'playing', 'pause', 'waiting', 'loadedmetadata', 'seeked'].forEach((n) => a.addEventListener(n, mia(cambio)));
    a.addEventListener('pause', mia(anotar)); a.addEventListener('timeupdate', mia(() => { if (Date.now() - vueltaT > 5000) { vueltaT = Date.now(); anotar(); lugar(); } }));
    a.addEventListener('ended', mia(() => { const o = q; olvidar(o.k); parar(); if (o.acaba) o.acaba(); }));
    a.addEventListener('error', mia(() => { const o = q; parar(); if (o.falla) o.falla(); }));
    return a;
  }
  const suena = () => !!q && (q.radio ? radio.sonando() : !!a && !a.paused && !a.ended);

  /* ---------------- poner, parar y adelantar ---------------- */
  /** x: { k (quién es), t, a, foto, u (la dirección), s (cuánto dura), sigue (recordar por dónde iba), falla(), acaba() }. Un segundo toque a lo mismo lo pone en pausa. */
  function tocar(x) {
    if (q && q.k === x.k) { alternar(); return; } parar(); q = Object.assign({}, x); c.calla(); c.sesion(); const e = aparato(), va = x.sigue && O.oidos && O.oidos[x.k];
    c.audifonos.por(e); e.volume = (O.volOido == null ? 100 : O.volOido) / 100; e.src = x.u; vueltaT = Date.now();
    if (va && va.s < (x.s || 1e9) - 20) e.addEventListener('loadedmetadata', () => { if (q && q.k === x.k && va.s < e.duration - 10) e.currentTime = va.s; }, { once: true });
    const p = e.play(); if (p) p.catch(() => cambio()); cambio();
  }
  function alternar() {
    if (!q) return; if (q.radio) { if (radio.sonando()) radio.pause(); else ponerRadio(); } else if (a.paused) { c.calla(); c.sesion(); const p = a.play(); if (p) p.catch(() => cambio()); } else a.pause(); cambio();
  }
  function parar() { const o = q; if (!o) return; if (!o.radio) anotar(); q = null; if (o.radio) radio.pause(); else { a.pause(); a.removeAttribute('src'); try { a.load(); } catch (e) {} } c.sesion(); cambio(); }
  function ir(s) { if (!q || q.radio) return; const d = isFinite(a.duration) && a.duration ? a.duration : q.s || 0; a.currentTime = Math.max(0, d ? Math.min(s, d - 0.5) : s); cambio(); }

  /** La radio tal como sale: la programación, o su programa cuando está al aire. */
  function oirRadio() { if (!radio) return; if (q && q.radio) { alternar(); return; } parar(); q = { k: 'radio', radio: true }; c.calla(); ponerRadio(); cambio(); }
  function ponerRadio() { c.sesion(); const e = radio.audio(); c.audifonos.por(e); volumen(); radio.play(); }
  function volumen(v) { if (v != null) { O.volRadio = v; recordar(); } if (radio) radio.audio().volume = (O.volRadio == null ? 100 : O.volRadio) / 100; }

  /* ---------------- por dónde iba ---------------- */
  const olvidar = (k) => { if (O.oidos && O.oidos[k]) { delete O.oidos[k]; recordar(); } };
  function anotar() {
    if (!q || !q.sigue || !(a.duration > 0)) return; const s = Math.floor(a.currentTime); if (s < GUARDA || s > a.duration - 30) { if (s > a.duration - 30) olvidar(q.k); return; }
    const o = O.oidos = O.oidos || {}; o[q.k] = { s, en: Date.now() }; Object.keys(o).sort((x, y) => o[y].en - o[x].en).slice(20).forEach((k) => delete o[k]); recordar();
  }

  /* ---------------- la pantalla bloqueada, los audífonos y el carro ---------------- */
  const sonando = () => { const s = c.np(), n = s && s.now_playing && s.now_playing.song; return { t: limpiarTitulo(n && n.title) || CFG.station, a: limpiarTitulo(n && n.artist), foto: n && n.art }; };
  const manda = (s, h) => ['play', 'pause', 'stop', 'seekbackward', 'seekforward', 'seekto', 'previoustrack', 'nexttrack'].forEach((k) => { try { s.setActionHandler(k, h[k] || null); } catch (e) {} });
  /** Al aire y grabando, esos botones son de la transmisión (ausencia.js). */
  function rotular() {
    const s = navigator.mediaSession; if (!s) return; if (!q || c.yo().fase !== 'lista') { if (mio) { mio = false; dicho = ''; if (c.yo().fase === 'lista') { manda(s, {}); try { s.metadata = null; s.playbackState = 'none'; if (s.setPositionState) s.setPositionState(); } catch (e) {} } } return; }
    const d = q.radio ? sonando() : q, clave = [q.k, d.t, d.a, d.foto].join('|'); mio = true;
    if (clave !== dicho) {
      dicho = clave; try { const art = d.foto || CFG.logo; s.metadata = new MediaMetadata({ title: d.t, artist: d.a || CFG.station, album: q.radio ? 'En vivo' : 'Cabina · Avivando el Fuego', artwork: [96, 192, 512].map((n) => ({ src: art, sizes: n + 'x' + n })) }); } catch (e) {}
      const seguir = () => { if (!suena()) alternar(); }, pausar = () => { if (suena()) alternar(); };
      manda(s, q.radio ? { play: seguir, pause: pausar, stop: pausar } : { play: seguir, pause: pausar, stop: parar, seekbackward: (e) => ir(a.currentTime - (e && e.seekOffset || SALTO)), seekforward: (e) => ir(a.currentTime + (e && e.seekOffset || SALTO)), seekto: (e) => { if (e && e.seekTime != null) ir(e.seekTime); } });
      if (q.radio && s.setPositionState) try { s.setPositionState(); } catch (e) {}
    }
    try { s.playbackState = suena() ? 'playing' : 'paused'; } catch (e) {} lugar();
  }
  function lugar() { const s = navigator.mediaSession; if (!mio || !q || q.radio || !s || !s.setPositionState || !(a.duration > 0) || !isFinite(a.duration)) return; try { s.setPositionState({ duration: a.duration, position: Math.min(a.currentTime, a.duration), playbackRate: a.playbackRate || 1 }); } catch (e) {} }

  /* ---------------- la barra ---------------- */
  const COMO = { connecting: 'Conectando…', buffering: 'Cargando…', reconnecting: 'Se cortó. Vuelve sola…', offline: 'Sin internet. Vuelve sola.', tap: 'Toca para seguir', paused: 'En pausa', idle: 'En pausa' };
  /** Cómo va la radio, en palabras. Vacío si suena bien. */
  const comoVa = () => (radio ? COMO[radio.estado()] || '' : '');
  function pintar() {
    rotular(); const z = $('oye'), no = !q || (q.radio && c.conBoton()); if (z.hidden !== no) z.hidden = no; if (no) return; const s = suena(), b = $('oye-va'), vivo = /^(aire|volviendo)$/.test(c.yo().fase);
    if (b.dataset.va !== String(s)) { b.dataset.va = String(s); b.innerHTML = s ? I.pausa : I.play; b.setAttribute('aria-label', s ? 'Pausar' : 'Seguir escuchando'); }
    if (q.radio) { const n = sonando(); poner($('oye-t'), vivo ? 'Así sale tu programa' : 'La radio'); poner($('oye-s'), comoVa() || (vivo ? 'Entre 20 segundos y un minuto detrás' : '«' + n.t + '»')); return; }
    const d = isFinite(a.duration) && a.duration ? a.duration : q.s || 0; poner($('oye-t'), q.t); poner($('oye-s'), (s && a.readyState < 2 ? 'Cargando…' : reloj(a.currentTime) + (d ? ' de ' + reloj(d) : '')) + ' · solo tú');
  }
  function cambio() { pintar(); c.cambia(); }
  $('oye-va').onclick = alternar; $('oye-x').onclick = parar; setInterval(() => { if (q || mio) pintar(); }, 500);
  window.addEventListener('pagehide', () => { if (q && !q.radio) anotar(); });

  return { tocar, alternar, parar, ir, oirRadio, volumen, comoVa, suena, pintar, activo: () => !!q, es: (k) => !!q && q.k === k, radio: () => !!q && !!q.radio, hayRadio: () => !!radio,
    va: () => (q && !q.radio ? { k: q.k, pausa: a.paused, en: a.currentTime, dura: isFinite(a.duration) && a.duration ? a.duration : q.s || 0 } : null),
    _: () => ({ k: q ? q.k : '', suena: suena(), estado: radio ? radio.estado() : '', en: q ? (q.radio ? radio.audio() : a).currentTime : 0, dicho, mio, volumen: q && !q.radio ? a.volume : radio && q ? radio.audio().volume : null }) };
}
