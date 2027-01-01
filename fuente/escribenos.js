/* ============================================================================
   ESCRÍBENOS · el chat del oyente con la radio (v33)
   Un botón debajo de «Escuchar» y una ventana que se abre ahí mismo, sin tocar el sonido ni tapar toda la pantalla.
   · Cada oyente ve solo lo suyo; Luis lo recibe todo en la Cabina. No hace falta cuenta: la clave la inventa esta
     página al mandar el primer mensaje, se guarda en el aparato y va en una cabecera, nunca en la dirección.
   · Pregunta si hay respuesta cada 6 s con la ventana abierta; cerrada, cada 30 s y solo si escribió hace poco; con
     la página escondida, nada.
   El servidor es la web del ministerio (/api/radio/escribenos); lo acordado está en docs/inventario.md.
   ========================================================================== */
const CLAVE = 'af:escribenos', MAS = 'af:escribenos:mas', HORAS3 = 3 * 3600000;
const TIPOS = [['saludo', 'Saludo', '¿Desde dónde nos escuchas?'], ['oracion', 'Oración', '¿Por qué quieres que oremos?'], ['testimonio', 'Testimonio', '¿Qué ha hecho Dios en tu vida?'], ['versiculo', 'Versículo', 'Un versículo para compartir'], ['pregunta', 'Pregunta', '¿Qué quieres preguntar?']];
const RESPUESTA = 'Escribe tu respuesta', NOMBRES = { saludo: 'Saludo', oracion: 'Oración', testimonio: 'Testimonio', versiculo: 'Versículo', pregunta: 'Pregunta', opinion: 'Tu respuesta' };
const URGE = 'Si tu vida o la de alguien está en peligro ahora, llama al <a href="tel:911">911</a> o al número de emergencias de tu país. En Estados Unidos puedes llamar al <a href="tel:988">988</a> a cualquier hora; para español, marca 2.';
const GLOBO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16v11H11l-4.500 4v-4H4zM8.500 11h.01M12 11h.01M15.500 11h.01"/></svg>';
const MANDA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.600 20.400 21.500 12 3.600 3.600l-.1 6.700L15 12 3.500 13.700z"/></svg>';
const TOCA = '<svg class="t" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l10.800-6.800a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/></svg><svg class="p" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.500" y="5" width="4" height="14" rx="1.200"/><rect x="13.500" y="5" width="4" height="14" rx="1.200"/></svg>';
const VENTANA = `<section id="af-chat" role="dialog" aria-label="Escríbenos" hidden>
  <header class="af-c-alto"><button type="button" class="af-c-radio" aria-label="Pausar o seguir la radio">${TOCA}</button><div><h3>Escríbenos</h3><p id="af-c-sub"></p></div><button type="button" class="af-c-x" aria-label="Cerrar y volver a la radio">&times;</button></header>
  <div class="af-c-preg" hidden><p><b>Pregunta del programa</b><span></span></p><button type="button">Responder</button></div>
  <div class="af-c-lista" tabindex="0" aria-label="Tu conversación con la radio"><p class="af-c-saludo"></p><div class="af-c-mens" aria-live="polite"></div><p class="af-c-fuera" hidden><button type="button" data-borra="pide">Borrar mi conversación</button></p></div>
  <form class="af-c-pie" novalidate>
    <div class="af-c-tipos" role="group" aria-label="Qué quieres mandar">${TIPOS.map(([k, n]) => `<button type="button" data-tipo="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
    <p class="af-c-urge" hidden>${URGE}</p>
    <p class="af-c-mal" role="alert" hidden></p>
    <div class="af-c-caja"><textarea rows="1" aria-label="Tu mensaje" autocomplete="off" autocapitalize="sentences"></textarea><button type="submit" aria-label="Enviar">${MANDA}</button></div>
    <p class="af-c-van" hidden></p>
    <div class="af-c-quien"><input name="nombre" type="text" maxlength="40" placeholder="Tu nombre (opcional)" aria-label="Tu nombre, opcional" autocomplete="given-name"><input name="lugar" type="text" maxlength="60" placeholder="Tu ciudad (opcional)" aria-label="Tu ciudad, opcional" autocomplete="off"></div>
    <p class="af-c-soy" hidden><span></span><button type="button">Cambiar</button></p>
    <label class="af-c-aire"><span>¿Lo leemos al aire?</span><select><option value="nombre">Sí, con mi nombre</option><option value="anonimo">Sí, sin decir quién soy</option><option value="no">No, solo para ustedes</option></select></label>
    <input class="af-c-web" name="web" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="af-c-nota">Solo lo lee el equipo de la radio. No escribas tu dirección ni datos de otras personas. Se borra solo a los 30 días.</p>
  </form>
</section>`;

/** c: api (dirección), aviso(texto), sonando(), tocar() */
export function montarEscribenos(c) {
  const H = document.documentElement, mem = {}, lee = (k) => { try { return localStorage.getItem(k) || mem[k] || ''; } catch (e) { return mem[k] || ''; } }, pon = (k, v) => { mem[k] = v; try { if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) {} };
  let clave = lee(CLAVE), mas = {}; try { mas = JSON.parse(lee(MAS) || '{}') || {}; } catch (e) {} const anota = (o) => { Object.assign(mas, o); pon(MAS, JSON.stringify(mas)); };
  let v = null, abierta = false, tipo = 'saludo', leer = {}, mens = new Map(), visto = 0, atendidos = new Set(), reloj = 0, pidiendo = false, mandando = false, maximo = 600, recibe = true, ayudas = {}, otroNombre = false, foco = null;
  const q = (s) => v.querySelector(s), chico = () => window.innerWidth < 760;

  function pedir(metodo, cuerpo, ruta) {
    const a = new AbortController(), t = setTimeout(() => a.abort(), 15000), h = {}; if (clave) h['X-Conversacion'] = clave; if (cuerpo) h['Content-Type'] = 'application/json';
    return fetch(c.api + (ruta || ''), { method: metodo, mode: 'cors', credentials: 'omit', cache: 'no-store', headers: h, body: cuerpo ? JSON.stringify(cuerpo) : undefined, signal: a.signal }).then((r) => (r.status === 204 ? Promise.resolve({}) : r.json().catch(() => ({}))).then((d) => { if (!r.ok) { const e = new Error(d.message || 'No se pudo. Prueba otra vez en un momento.'); e.suyo = true; throw e; } return d; })).finally(() => clearTimeout(t));
  }
  const ultimo = () => { let m = 0; mens.forEach((x) => { m = Math.max(m, x.id); }); return m; };
  const nuevas = () => { let n = 0; mens.forEach((x) => { if (!x.mio && x.id > (mas.visto || 0)) n++; }); return n; };
  function recibir(d, todo) {
    if (todo) mens = new Map(); const antes = nuevas(); (d.mensajes || []).forEach((m) => mens.set(m.id, m)); visto = d.vistoHasta || 0; atendidos = new Set(d.atendidos || []); if (d.maximo) maximo = d.maximo; recibe = d.abierto !== false;
    if (v) { q('.af-c-saludo').textContent = d.saludo || ''; const p = q('.af-c-preg'), habia = p.hidden ? '' : p.querySelector('span').textContent; p.hidden = !d.pregunta || !recibe; p.querySelector('span').textContent = d.pregunta || ''; if (!d.pregunta && tipo === 'opinion') elegir('saludo'); if (d.pregunta && d.pregunta !== habia && abierta) alFinal(); if (!mas.nombre && d.nombre) anota({ nombre: d.nombre, lugar: d.lugar || '' }); pintar(); }
    if (nuevas() > antes && !abierta) c.aviso('Te contestaron en la radio'); punto();
  }
  function mirar(todo) {
    clearTimeout(reloj); if (pidiendo || document.hidden) return programar(); pidiendo = true; const u = ultimo();
    pedir('GET', null, !todo && u ? '?desde=' + u : '').then((d) => { recibir(d, todo); if (abierta) fallo(''); }, (e) => { if (abierta && todo && !mens.size) fallo(navigator.onLine === false ? 'Este equipo está sin internet.' : e.suyo ? e.message : 'No se pudo abrir la conversación. Seguimos intentando.'); }).then(() => { pidiendo = false; programar(); });
  }
  function programar() { clearTimeout(reloj); if (document.hidden) return; const cada = abierta ? 6000 : clave && Date.now() - (mas.escribio || 0) < HORAS3 ? 30000 : 0; if (cada) reloj = setTimeout(mirar, cada); }

  /* ---------------- lo que se ve ---------------- */
  const hora = (t) => { const d = new Date(t), h = d.toLocaleTimeString('es-US', { hour: 'numeric', minute: '2-digit' }); return d.toDateString() === new Date().toDateString() ? h : d.toLocaleDateString('es-US', { day: 'numeric', month: 'short' }) + ', ' + h; };
  const fallo = (t) => { const e = q('.af-c-mal'); e.hidden = !t; e.textContent = t || ''; };
  const enElFinal = () => { const l = q('.af-c-lista'); return l.scrollHeight - l.scrollTop - l.clientHeight < 60; }, alFinal = () => { const l = q('.af-c-lista'); l.scrollTop = l.scrollHeight; };
  function pintar() {
    const abajo = enElFinal(), z = q('.af-c-mens'), l = [...mens.values()].sort((a, b) => a.id - b.id), huella = JSON.stringify([l.map((m) => m.id), visto, [...atendidos], ayudas]); q('.af-c-fuera').hidden = !l.length; q('.af-c-pie').hidden = !recibe;
    if (z.dataset.huella === huella) return; z.dataset.huella = huella; z.textContent = '';
    for (const m of l) {
      const g = document.createElement('div'), t = document.createElement('p'), s = document.createElement('small'); g.className = 'af-c-m ' + (m.mio ? 'mio' : 'suyo'); t.textContent = m.texto; s.textContent = m.mio ? [NOMBRES[m.tipo] || '', hora(m.cuando), atendidos.has(m.id) ? 'Atendido' : m.id <= visto ? 'Visto' : 'Enviado'].filter(Boolean).join(' · ') : 'La radio · ' + hora(m.cuando); g.append(t, s); z.append(g);
      if (ayudas[m.id]) { const a = document.createElement('p'); a.className = 'af-c-urge'; if (/988/.test(ayudas[m.id])) a.innerHTML = URGE; else a.textContent = ayudas[m.id]; z.append(a); }
    }
    if (abajo) alFinal();
  }
  function punto() { const b = document.getElementById('af-escribe'), n = abierta ? 0 : nuevas(); if (!b) return; b.classList.toggle('af-nuevo', !!n); const s = b.querySelector('small'), t = n ? 'Te contestaron. Toca para leer' : 'Saluda o pide oración'; if (s.textContent !== t) s.textContent = t; }
  function sub() { const e = document.getElementById('af-envivo'), p = H.classList.contains('af-envivo') && e && !e.hidden ? [e.querySelector('b'), e.querySelector('span')].map((x) => (x ? x.textContent.trim() : '')).filter(Boolean).join(' · ') : ''; const t = p ? 'En vivo: ' + p : c.sonando() ? 'La radio sigue sonando' : 'Te leemos en la radio', s = document.getElementById('af-c-sub'); if (s.textContent !== t) s.textContent = t; v.classList.toggle('af-c-suena', c.sonando()); }
  function elegir(k) {
    tipo = k; v.querySelectorAll('[data-tipo]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tipo === k))); const t = TIPOS.find((x) => x[0] === k); q('textarea').placeholder = t ? t[2] : RESPUESTA; q('.af-c-pie > .af-c-urge').hidden = k !== 'oracion'; q('select').value = leer[k] || (k === 'oracion' ? 'no' : 'nombre'); q('.af-c-preg').classList.toggle('on', k === 'opinion'); if (enElFinal()) requestAnimationFrame(alFinal);
  }
  function quien() { const si = mas.sabe && !otroNombre; q('.af-c-quien').hidden = !!si; q('.af-c-soy').hidden = !si; q('.af-c-soy span').textContent = [mas.nombre, mas.lugar].filter(Boolean).join(' · ') || 'Escribes sin nombre'; q('.af-c-soy button').textContent = mas.nombre ? 'Cambiar' : 'Poner mi nombre'; q('[name=nombre]').value = mas.nombre || ''; q('[name=lugar]').value = mas.lugar || ''; }
  function crece() { const t = q('textarea'); t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 132) + 'px'; const n = t.value.length, e = q('.af-c-van'); e.hidden = n < maximo - 100; e.textContent = n > maximo ? 'Te pasaste por ' + (n - maximo) + ' letras.' : 'Te quedan ' + (maximo - n) + ' letras.'; e.classList.toggle('mucho', n > maximo); }
  /** En el teléfono, con el teclado abierto, la ventana se queda encima de él. */
  function acomodar() { const w = window.visualViewport; if (!w || !abierta) return; const t = chico() && window.innerHeight - w.height > 130 && w.scale < 1.1; v.classList.toggle('af-c-teclado', t); v.style.setProperty('--abajo', t ? Math.max(0, window.innerHeight - w.height - w.offsetTop) + 'px' : '0px'); v.style.setProperty('--alto', t ? Math.round(w.height - 6) + 'px' : ''); if (t) alFinal(); }

  function mandar() {
    const t = q('textarea'), texto = t.value.trim(); if (mandando) return; if (!texto) { fallo('Escribe algo primero.'); t.focus(); return; } if (texto.length > maximo) return;
    if (!clave) { const b = crypto.getRandomValues(new Uint8Array(32)); clave = btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); pon(CLAVE, clave); }
    const nombre = q('[name=nombre]').value.trim(), lugar = q('[name=lugar]').value.trim(); mandando = true; v.classList.add('af-c-manda'); fallo('');
    pedir('POST', { texto, tipo, nombre, lugar, lectura: q('select').value, web: q('.af-c-web').value }).then((d) => {
      if (d.mensaje) { mens.set(d.mensaje.id, Object.assign({ mio: true, tipo, texto, cuando: new Date().toISOString() }, d.mensaje)); if (d.ayuda) ayudas[d.mensaje.id] = d.ayuda; } t.value = ''; anota({ escribio: Date.now(), nombre, lugar, sabe: true }); otroNombre = false; quien(); crece(); if (tipo === 'opinion') elegir('saludo'); pintar(); alFinal();
    }, (e) => fallo(e.suyo ? e.message : navigator.onLine === false ? 'Este equipo está sin internet. Lo que escribiste sigue aquí.' : 'No salió. Lo que escribiste sigue aquí: prueba otra vez.')).then(() => { mandando = false; v.classList.remove('af-c-manda'); programar(); });
  }
  function borrar(paso) {
    const p = q('.af-c-fuera'); if (paso === 'pide') { p.innerHTML = '¿Borrar todo lo que escribiste? <button type="button" data-borra="si">Sí, borrar</button> <button type="button" data-borra="no">No</button>'; alFinal(); return; }
    const otra = () => { p.innerHTML = '<button type="button" data-borra="pide">Borrar mi conversación</button>'; }; if (paso === 'no') return otra();
    pedir('DELETE').then(() => { clave = ''; pon(CLAVE, ''); mas = {}; pon(MAS, ''); mens = new Map(); ayudas = {}; otra(); quien(); pintar(); punto(); c.aviso('Tu conversación se borró'); }, (e) => { otra(); fallo(e.suyo ? e.message : 'No se pudo borrar. Prueba otra vez.'); });
  }

  function crear() {
    const d = document.createElement('div'); d.innerHTML = VENTANA; v = d.firstElementChild; document.body.append(v); const sombra = document.createElement('div'); sombra.id = 'af-c-sombra'; sombra.onclick = cerrar; v.before(sombra);
    v.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.classList.contains('af-c-x')) cerrar(); else if (b.classList.contains('af-c-radio')) { c.tocar(); setTimeout(sub, 300); } else if (b.dataset.tipo) { elegir(b.dataset.tipo); if (!chico()) q('textarea').focus(); } else if (b.dataset.borra) borrar(b.dataset.borra); else if (b.parentNode.classList.contains('af-c-preg')) { elegir('opinion'); q('textarea').focus(); } else if (b.parentNode.classList.contains('af-c-soy')) { otroNombre = true; quien(); q('[name=nombre]').focus(); } });
    q('form').addEventListener('submit', (e) => { e.preventDefault(); mandar(); }); q('textarea').addEventListener('input', () => { crece(); fallo(''); }); q('textarea').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && !chico()) { e.preventDefault(); mandar(); } }); q('select').addEventListener('change', () => { leer[tipo] = q('select').value; });
    v.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); cerrar(); } }); if (window.visualViewport) ['resize', 'scroll'].forEach((k) => window.visualViewport.addEventListener(k, acomodar)); elegir('saludo'); quien();
  }
  function abrir() { if (abierta) return; if (!v) crear(); foco = document.activeElement; abierta = true; const a = document.getElementById('af-toast'); if (a) a.classList.remove('show'); v.hidden = false; H.classList.add('af-chat-abierto'); sub(); pintar(); alFinal(); punto(); acomodar(); if (!chico()) q('textarea').focus(); else v.querySelector('.af-c-x').focus({ preventScroll: true }); marca(); mirar(true); }
  function cerrar() { if (!abierta) return; marca(); abierta = false; v.hidden = true; H.classList.remove('af-chat-abierto'); punto(); programar(); if (foco && foco.focus) foco.focus({ preventScroll: true }); }
  function marca() { const u = ultimo(); if (u > (mas.visto || 0)) anota({ visto: u }); }
  /** El botón va debajo de «Escuchar». Lo vuelve a poner si AzuraCast rehace su tarjeta. */
  function poner() {
    if (document.getElementById('af-escribe')) return; const b = document.querySelector('.public-page .radio-control-play-button'); if (!b) return; const n = document.createElement('button'); n.id = 'af-escribe'; n.type = 'button'; n.innerHTML = GLOBO + '<span><b>Escríbenos</b><small>Saluda o pide oración</small></span><i aria-hidden="true"></i>'; n.onclick = abrir; b.after(n); punto();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(reloj); return; } if (abierta || (clave && Date.now() - (mas.escribio || 0) < HORAS3)) mirar(); });
  setInterval(() => { if (abierta) { sub(); marca(); } }, 1000); if (clave) mirar(true);
  return { poner, abrir, cerrar, abierta: () => abierta, ocupado: () => abierta || !!(v && q('textarea').value.trim()) };
}
