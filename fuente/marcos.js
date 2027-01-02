/* ============================================================================
   GUION, MENSAJES Y REPORTES · tres páginas de la web del ministerio dentro de la Cabina (v33; los reportes, v36)
   La web guarda el guion, recibe lo que escriben los oyentes y hace los reportes; aquí solo se les hace sitio.
   · Cada marco se crea una vez y después se esconde sin perder su tamaño: al volver, el guion está donde él iba.
   · Por postMessage se cuentan lo justo: si está al aire, qué suena y cuánto le queda, y cuándo habla (para el
     teleprónter). Del otro lado llegan los mensajes sin leer y el pedido de pantalla completa.
   · El botón del micrófono y la música se quedan siempre a la vista.
   · El marco de los mensajes lleva además el correo de la Cabina: el diario de cada programa y el enlace de los invitados.
   · Los reportes le piden a la Cabina lo que solo sabe la emisora (qué sonó, las grabaciones de cada transmisión).
   ========================================================================== */
const TARDA = 15000;
const TITULO = { guion: 'Guion', mensajes: 'Mensajes de los oyentes', reportes: 'Reportes' }, TODOS = ['guion', 'mensajes', 'reportes'];
const marco = (k, dice) => `<section class="cb-marco" id="cb-p-${k}" data-marco="${k}" aria-label="${TITULO[k]}" aria-hidden="true"><div class="cb-marco-dice"><p>${dice}</p><button type="button" class="cb-suave" data-otra-vez="${k}" hidden>Intentar otra vez</button></div></section>`;
export const PARTE_GUION = () => marco('guion', 'Abriendo tu guion…');
export const PARTE_MENSAJES = () => marco('mensajes', 'Abriendo los mensajes…');
export const PARTE_REPORTES = () => marco('reportes', 'Abriendo tus reportes…');

/** c: $, web (de dónde salen las páginas), yo() → lo que pasa en la Cabina, ver(parte), sinLeer(n), pantalla(si), trae(que, datos) → lo de la emisora */
export function montarMarcos(c) {
  const { $ } = c, M = { guion: null, mensajes: null, reportes: null }; let quiereVoz = false, habla = false, desdeVoz = 0, ultimaVoz = 0, dichaEn = 0, dicho = '', dichoEn = 0;
  const NOMBRE = { guion: 'tu guion', mensajes: 'los mensajes', reportes: 'tus reportes' };

  function abrir(k) {
    const m = M[k]; if (m && !m.fallo) return; const z = $('p-' + k), d = z.querySelector('.cb-marco-dice'); if (m) m.f.remove();
    const f = document.createElement('iframe'), yo = M[k] = { f, hola: false, fallo: false, t: 0 }; f.title = TITULO[k];
    f.allow = 'clipboard-read; clipboard-write; fullscreen; screen-wake-lock'; f.src = c.web + '/cabina/' + k + '?incrustado=cabina'; d.hidden = false; d.firstChild.textContent = 'Abriendo ' + NOMBRE[k] + '…'; d.lastChild.hidden = true;
    const mal = () => { if (yo.hola || M[k] !== yo) return; yo.fallo = true; d.hidden = false; d.firstChild.textContent = navigator.onLine === false ? 'Este equipo está sin internet.' : 'No se pudo abrir ' + NOMBRE[k] + '.'; d.lastChild.hidden = false; };
    yo.t = setTimeout(() => { if (!yo.cargo) mal(); }, TARDA);
    // Cargó algo: puede ser la entrada de la web, que no saluda y no hay que taparla. Sin internet también «carga», y eso se sabe preguntando.
    f.onload = () => { fetch(f.src, { mode: 'no-cors', credentials: 'omit' }).then(() => { yo.cargo = true; yo.fallo = false; d.hidden = true; if (k === 'mensajes') setTimeout(() => { if (M[k] === yo && !yo.hola) { yo.sinHola = true; repartir(); } }, 2500); }, () => { clearTimeout(yo.t); mal(); }); }; z.append(f);
  }
  /** Abre ese marco en otra de sus páginas. */
  function irA(k, ruta) { abrir(k); const m = M[k]; m.hola = m.cargo = false; m.f.src = c.web + '/cabina/' + k + ruta + '?incrustado=cabina'; }
  const decir = (k, d) => { const m = M[k]; if (m && (m.hola || d.tipo === 'guarda')) try { m.f.contentWindow.postMessage(Object.assign({ af: 'cabina' }, d), c.web); } catch (e) {} };

  window.addEventListener('message', (e) => {
    if (e.origin !== c.web || !e.data) return; const k = e.data.af, m = M[k]; if (!m || e.source !== m.f.contentWindow) return; const d = e.data;
    if (d.tipo === 'hola') { m.hola = true; m.fallo = false; clearTimeout(m.t); $('p-' + k).querySelector('.cb-marco-dice').hidden = true; decir(k, { tipo: 'hola' }); decir(k, estadoDe()); decir(k, { tipo: 'visible', si: c.seVe(k) }); if (k === 'mensajes') repartir(); if (c.hola) c.hola(k); }
    else if (k === 'mensajes' && d.tipo === 'guardado') { const x = cartas.get(d.id); if (!x) return; cartas.delete(d.id); clearTimeout(x.t); if (d.ok) x.si(d.datos); else x.no({ motivo: d.motivo || 'no' }); }
    else if (k === 'reportes' && d.tipo === 'pide') c.trae(String(d.que || ''), d.datos || {}).then((datos) => decir(k, { tipo: 'trae', id: d.id, ok: true, datos }), (e) => decir(k, { tipo: 'trae', id: d.id, ok: false, motivo: e && e.cerrada ? 'cerrada' : e && e.motivo || (navigator.onLine === false ? 'red' : 'no') }));
    else if (k === 'guion' && d.tipo === 'voz') { quiereVoz = !!d.quiero; if (quiereVoz) decir(k, { tipo: 'voz', hablando: habla }); }
    else if (k === 'guion' && d.tipo === 'pantalla') c.pantalla(!!d.completa);
    else if (k === 'mensajes' && d.tipo === 'sin-leer') c.sinLeer(Math.max(0, Math.min(999, Number(d.cuantos) || 0)));
    else if (k === 'mensajes' && d.tipo === 'ir' && d.parte === 'guion') { abrir('guion'); c.ver('guion'); }
  });
  TODOS.forEach((k) => { $('p-' + k).querySelector('[data-otra-vez]').onclick = () => abrir(k); });

  /* ---------------- el correo: lo lleva el marco de los mensajes, que tiene la sesión de quien transmite ---------------- */
  const cartas = new Map(); let carta = 0;
  function correo(que, datos, espera) {
    abrir('mensajes'); return new Promise((si, no) => {
      const id = ++carta, x = { si, no, que, datos, ida: false }; cartas.set(id, x); repartir();
      x.t = setTimeout(() => { cartas.delete(id); const m = M.mensajes; no({ motivo: m && m.cargo && !m.hola ? 'sesion' : 'red' }); }, espera || 25000);   // cargó y no saluda: es la entrada de la web
    });
  }
  /** Sin la sesión abierta el marco no saluda, pero contesta: así se sabe enseguida que hay que entrar. */
  function repartir() { const m = M.mensajes; if (m && (m.hola || m.sinHola)) cartas.forEach((x, id) => { if (x.ida) return; x.ida = true; decir('mensajes', { tipo: 'guarda', id, que: x.que, datos: x.datos }); }); }

  const estadoDe = () => Object.assign({ tipo: 'estado' }, c.yo());
  /** Dos veces por segundo: cuenta lo que cambió, y con música cada cinco segundos lo que le queda. */
  function estado() {
    if (!M.guion && !M.mensajes && !M.reportes) return; const y = c.yo(), s = [y.alAire, y.desde, y.microfono, y.cancion].join('|'), ahora = Date.now();
    if (s === dicho && !(y.cancion && ahora - dichoEn > 5000)) return; dicho = s; dichoEn = ahora; const d = estadoDe(); TODOS.forEach((k) => decir(k, d));
  }
  /** Diez veces por segundo. Un golpe suelto no cuenta como hablar, y una pausa corta no cuenta como callarse. */
  function voz(si) {
    if (!quiereVoz) return; const ahora = Date.now(); if (si) { desdeVoz = desdeVoz || ahora; ultimaVoz = ahora; } else if (!habla) desdeVoz = 0;
    const antes = habla; if (!habla && desdeVoz && ahora - desdeVoz >= 150) habla = true; else if (habla && ahora - ultimaVoz >= 700) { habla = false; desdeVoz = 0; }
    if (habla !== antes || (habla && ahora - dichaEn > 1000)) { dichaEn = ahora; decir('guion', { tipo: 'voz', hablando: habla }); }
  }
  /** Se muestra una parte o la otra. */
  function mostrar(vistas) { for (const k of TODOS) { const si = vistas.includes(k), z = $('p-' + k); if (si) abrir(k); if (z.dataset.si === String(si)) continue; z.dataset.si = String(si); z.setAttribute('aria-hidden', String(!si)); decir(k, { tipo: 'visible', si }); } }

  return { abrir, irA, mostrar, estado, voz, correo, sesion: () => { const m = M.mensajes; return !!(m && m.hola); }, _: () => ({ guion: !!M.guion, mensajes: !!M.mensajes, reportes: !!(M.reportes && M.reportes.hola), cartas: cartas.size, holaG: !!(M.guion && M.guion.hola), holaM: !!(M.mensajes && M.mensajes.hola), habla, quiereVoz }) };
}
