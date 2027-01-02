/* ================================================================
   TU PROGRAMA (v40)
   Cuánto dura y cuánto le queda, con qué música empieza y termina, avisar que está en vivo y guardarlo armado para otra vez.
   Nada de esto hace falta para salir al aire: lo que no se elige no aparece, y la Cabina queda como estaba.
   ================================================================ */
const MIN = 60000, HORA = 3600000, TOPE_GUARDADOS = 12, TOPE_TITULO = 60, TOPE_TEXTO = 240;
const DURAS = [[0, 'Sin hora de terminar'], [15, '15 minutos'], [30, '30 minutos'], [45, '45 minutos'], [60, '1 hora'], [90, '1 hora y media'], [120, '2 horas'], [180, '3 horas'], ['hora', 'Hasta una hora…']];
const hacer = (e, clase, texto) => { const x = document.createElement(e); if (clase) x.className = clase; if (texto != null) x.textContent = texto; if (e === 'button') x.type = 'button'; return x; };
const poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
const corto = (s) => { s = Math.max(0, Math.round(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
const enReloj = (t) => { const d = new Date(t), h = d.getHours(); return (h % 12 || 12) + ':' + String(d.getMinutes()).padStart(2, '0') + (h < 12 ? ' a. m.' : ' p. m.'); };
const personas = (n) => n + (n === 1 ? ' persona' : ' personas');

/** Dentro de «Tu programa», debajo de quién habla. */
export const AJUSTES_PROGRAMA = (I) => `
        <div class="cb-ajustes">
          <label class="cb-aj"><span>Cuánto dura</span><select id="cb-dura">${DURAS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
          <label class="cb-aj" id="cb-hasta-l" hidden><span>Termina a las</span><input id="cb-hasta" type="time"></label>
          ${[['entrada', 'Al empezar suena'], ['despedida', 'Al terminar suena']].map(([k, t]) => `<div class="cb-aj"><button type="button" data-cortina="${k}"><span>${t}</span><b>Nada</b></button><button type="button" class="cb-x" data-sin-cortina="${k}" hidden>${I.quitar}</button></div>`).join('')}
        </div>
        <p class="cb-nota" id="cb-cortinas" hidden></p>
        <p class="cb-armado" id="cb-armado" hidden><button type="button" class="cb-enlace" id="cb-arma"></button><span id="cb-arma-ya" hidden>Guardado en este equipo</span><button type="button" class="cb-enlace" id="cb-desarma" hidden>Quitar</button></p>`;
/** Bajo el reloj, mientras está al aire o grabando. */
export const PARTE_QUEDA = '<button type="button" class="cb-queda" id="cb-queda" hidden><b></b><small></small></button>';
export const PARTE_DIFUNDE = (I) => `
      <div class="cb-difunde" id="cb-difunde" role="group" aria-label="Avisa que estás en vivo" hidden><button type="button" class="cb-suave" id="cb-dif-avisa">Avisar a todos</button><button type="button" class="cb-suave" id="cb-dif-pasa">Compartir</button><button type="button" class="cb-x" id="cb-dif-x" aria-label="Quitar estos dos botones">${I.quitar}</button></div>`;

export function montarPrograma(c) {
  const { $, O, recordar, hoja, cerrarHoja } = c, yo = c.yo;

  /* ======================================================================
     CUÁNTO LE QUEDA. Solo lo dice: nunca corta nada.
     ====================================================================== */
  let inicio = 0, mas = 0, sin = false, dicho = 0, tono = '';
  const corre = () => !!inicio && /^(aire|volviendo|graba)$/.test(yo().fase);
  /** La próxima vez que el reloj marque esa hora. Si faltan más de doce es una hora vieja, de otro programa: no se cuenta. */
  function aEsaHora() { const [h, m] = O.hasta.split(':').map(Number), d = new Date(inicio); d.setHours(h, m, 0, 0); if (d.getTime() < inicio - 5 * MIN) d.setDate(d.getDate() + 1); return d.getTime() - inicio > 12 * HORA ? 0 : d.getTime(); }
  /** Milisegundos que le quedan (menos de cero si ya se pasó); nada, si no dijo cuánto dura. */
  function queda() {
    if (sin || !corre()) return null; if (O.dura === 'hora') { const t = /^\d\d:\d\d$/.test(O.hasta || '') ? aEsaHora() : 0; return t ? t + mas - Date.now() : null; }
    const min = Number(O.dura) || 0; return min ? min * MIN + mas - yo().lleva : null;
  }
  function tic() {
    const q = queda(), e = $('queda'); e.hidden = q == null; if (q == null) { dicho = 0; if (tono) { tono = ''; c.cb.dataset.tiempo = ''; } return; }
    const s = q / 1000, ahora = s <= 0 ? 'pasa' : s <= 60 ? 'ya' : s <= 300 ? 'poco' : '', paso = s <= 0 ? 3 : s <= 60 ? 2 : s <= 300 ? 1 : 0; if (ahora !== tono) { tono = ahora; c.cb.dataset.tiempo = tono; }
    poner(e.firstChild, s <= 0 ? 'Te pasaste ' + corto(-s) : 'Quedan ' + corto(s)); poner(e.lastChild, yo().fase === 'graba' && O.dura !== 'hora' ? 'de ' + corto((Number(O.dura) * MIN + mas) / 1000) : (s <= 0 ? 'terminabas a las ' : 'terminas a las ') + enReloj(Date.now() + q));
    if (paso > dicho) c.contarle(paso === 3 ? 'Se cumplió tu tiempo. Termina cuando quieras: nada se corta solo.' : paso === 2 ? 'Te queda 1 minuto.' : 'Te quedan ' + Math.ceil(s / 60) + ' minutos.', true); dicho = paso;
  }
  const mover = (min) => { const q = queda(); if (q == null) return; mas += min * MIN + (q < 0 ? -q : 0); cerrarHoja(); tic(); c.cambio(); };
  $('queda').onclick = () => { const q = queda(); if (q == null) return; hoja('¿Necesitas más tiempo?', '<p>' + (yo().fase === 'graba' && O.dura !== 'hora' ? '' : (q < 0 ? 'Terminabas' : 'Terminas') + ' a las <b>' + enReloj(Date.now() + q) + '</b> ') + 'Es solo para guiarte: el programa no se corta solo.' + (c.acompanado() ? ' A tus invitados también les cambia.' : '') + '</p>', [['5 minutos más', () => mover(5)], ['15 minutos más', () => mover(15)], ['Sin hora de terminar', () => { sin = true; cerrarHoja(); tic(); c.cambio(); }], ['Así está bien', cerrarHoja, 'fuerte']]); };
  function cambioTiempo() { mas = 0; sin = false; recordar(); pintar(); tic(); c.cambio(); }
  /** La hora que dejó puesta sirve si falta entre un cuarto de hora y doce horas. Si no, se propone una en punto, a veinte minutos o más. */
  const sirve = () => { if (!/^\d\d:\d\d$/.test(O.hasta || '')) return false; const [h, m] = O.hasta.split(':').map(Number), d = new Date(Date.now()), falta = ((h * 60 + m - d.getHours() * 60 - d.getMinutes()) + 1440) % 1440; return falta >= 15 && falta <= 720; };
  $('dura').onchange = () => { const v = $('dura').value; O.dura = v === 'hora' ? v : Number(v) || 0; if (v === 'hora' && !sirve()) O.hasta = String(new Date(Date.now() + 80 * MIN).getHours()).padStart(2, '0') + ':00'; cambioTiempo(); };
  $('hasta').onchange = () => { if (!$('hasta').value) return; O.hasta = $('hasta').value; cambioTiempo(); };

  /* ======================================================================
     LA ENTRADA Y LA DESPEDIDA. Suenan en el plato, como una canción, y no se quedan en la fila (mesa.js).
     ====================================================================== */
  const hay = (k) => (O[k] && O[k].id ? O[k] : null), QUE = { entrada: 'Al empezar suena', despedida: 'Al terminar suena' };
  c.cb.querySelectorAll('[data-cortina]').forEach((b) => { const k = b.dataset.cortina; b.onclick = () => c.mesa().elegir(k === 'entrada' ? '¿Qué suena al empezar?' : '¿Qué suena al terminar?', hay(k) ? hay(k).id : 0, (m) => { O[k] = m; recordar(); pintar(); }); });
  c.cb.querySelectorAll('[data-sin-cortina]').forEach((b) => { const k = b.dataset.sinCortina; b.setAttribute('aria-label', 'Quitar: ' + QUE[k].toLowerCase()); b.onclick = () => { O[k] = null; recordar(); pintar(); c.cb.querySelector(`[data-cortina=${k}]`).focus({ preventScroll: true }); }; });

  /* ======================================================================
     AVISAR QUE ESTÁ EN VIVO. Nunca se manda solo: dice a cuántos les llega y espera su sí.
     ====================================================================== */
  const ENLACE = c.web + '/radio'; let fuera = false, avisados = 0;
  const nombre = () => $('titulo').value.trim(), quien = () => $('habla').value.trim();
  function pintarDifunde() { const y = yo(), si = y.fase === 'aire' && y.confirmada && !fuera, d = $('difunde'); if (d.hidden === si) d.hidden = !si; if (!si) return; const a = $('dif-avisa'); a.disabled = avisados > 0; poner(a, avisados ? 'Avisaste a ' + personas(avisados) : 'Avisar a todos'); }
  $('dif-x').onclick = () => { fuera = true; pintarDifunde(); };
  $('dif-avisa').onclick = async () => {
    hoja('Avisar que estás en vivo', `<label>Aviso<input id="cb-av-t" type="text" maxlength="${TOPE_TITULO}" autocomplete="off"></label><label>Qué dice<input id="cb-av-x" type="text" maxlength="${TOPE_TEXTO}" autocomplete="off"></label><p id="cb-av-dice" role="status">Mirando a cuántas personas les llega…</p>`, [['Ahora no', cerrarHoja, '', true], ['Avisar', mandar, 'fuerte']]);
    const t = nombre(), q = quien(), largo = 'Estamos en vivo: ' + t; $('av-t').value = t && largo.length <= TOPE_TITULO ? largo : 'Estamos en vivo'; $('av-x').value = (t && largo.length > TOPE_TITULO ? t + '. ' : '') + (q ? 'Con ' + q + '. ' : '') + 'Toca para escucharnos.';
    const b = $('hoja-b').lastChild, d = $('av-dice'); b.disabled = true; let r;
    try { r = await c.correo('alcance', {}, 12000); } catch (e) { if (!d.isConnected) return; poner(d, e && e.motivo === 'sesion' ? 'Entra primero a tu cuenta de la página, en «Mensajes». Después vuelve a tocar «Avisar a todos».' : e && e.motivo === 'no' ? 'Tu cuenta no puede mandar avisos: los manda la Administración.' : 'No se pudo preguntar. Revisa tu internet e intenta otra vez.'); return; }
    if (!d.isConnected) return; const a = (r && r.todos) || { personas: 0, conAvisos: 0 }, hace = O.avisoEn ? Math.round((Date.now() - O.avisoEn) / MIN) : 1e9;
    d.textContent = ''; d.append('Le llega a ', hacer('b', '', personas(a.personas)), ' en la campana de la página' + (a.conAvisos ? ', y a ' + a.conAvisos + ' también en su teléfono' : '') + '.'); if (hace < 180) d.append(hacer('span', 'cb-av-ya', 'Ya avisaste hace ' + (hace < 2 ? 'un momento' : hace < 60 ? hace + ' minutos' : hace < 120 ? 'una hora' : 'dos horas') + '.'));
    poner(b, hace < 180 ? 'Avisar otra vez' : 'Avisar a ' + personas(a.personas)); b.disabled = !a.personas;
  };
  async function mandar() {
    const t = $('av-t').value.trim(), x = $('av-x').value.trim(), b = $('hoja-b').lastChild; if (!t || !x) { ($('av-t').value.trim() ? $('av-x') : $('av-t')).focus(); return; } if (b.disabled) return; b.disabled = true; poner(b, 'Avisando…');
    try { const r = await c.correo('aviso', { titulo: t, texto: x }); avisados = Number(r && r.personas) || 1; O.avisoEn = Date.now(); recordar(); c.hizo('aviso', 'Avisó a ' + personas(avisados) + ' que estaba en vivo', { n: avisados }); if ($('av-t')) cerrarHoja(); c.contarle('Listo: ya le avisaste a ' + personas(avisados) + '.', true); pintarDifunde(); }
    catch (e) { const ya = e && e.motivo === 'no' ? 'Ese mismo aviso salió hace un momento. Espera diez minutos o cámbiale el texto.' : 'No se pudo mandar. Revisa tu internet e intenta otra vez.'; if (!$('av-dice')) { c.contarle(ya); return; } poner($('av-dice'), ya); b.disabled = false; poner(b, 'Intentar otra vez'); }
  }
  $('dif-pasa').onclick = () => {
    const t = 'Estamos en vivo en la Radio Avivando el Fuego' + (nombre() ? ': «' + nombre() + '»' : '') + (quien() ? ', con ' + quien() : '') + '. Escúchanos aquí: ' + ENLACE;
    const copiar = async () => { const b = [...$('hoja-b').children].find((x) => x.dataset.copia); try { await navigator.clipboard.writeText(t); poner(b, 'Copiado'); } catch (e) { const r = document.createRange(); r.selectNodeContents($('av-p')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); poner(b, 'Cópialo de arriba'); } };
    hoja('Compartir la radio', '<p>Este mensaje ya va con el enlace para oírte:</p><p class="cb-pasa" id="cb-av-p"></p>', [['Copiar', copiar], ['WhatsApp', () => { cerrarHoja(); window.open('https://wa.me/?text=' + encodeURIComponent(t), '_blank', 'noopener'); }, navigator.share ? '' : 'fuerte']].concat(navigator.share ? [['Compartir…', () => { cerrarHoja(); navigator.share({ text: t }).catch(() => {}); }, 'fuerte']] : []));
    $('av-p').textContent = t; $('hoja-b').firstChild.dataset.copia = '1';
  };

  /* ======================================================================
     GUARDARLO ARMADO: el nombre, quién habla, cuánto dura, la entrada, la despedida y la música
     ====================================================================== */
  const guardados = () => (Array.isArray(O.armados) ? O.armados : []), este = () => guardados().find((x) => x.t === nombre());
  const foto = () => ({ t: nombre(), h: quien(), dura: O.dura || 0, hasta: O.dura === 'hora' ? O.hasta || '' : '', entrada: hay('entrada'), despedida: hay('despedida'), fila: c.mesa().fila() });
  const numeros = (l) => (l || []).map((m) => m.id).join(), firma = (x) => JSON.stringify([x.h, x.dura, x.hasta, x.entrada && x.entrada.id, x.despedida && x.despedida.id, numeros(x.fila)]);
  const canciones = (n) => n + (n === 1 ? ' canción' : ' canciones');
  $('arma').onclick = () => {
    const x = foto(), solas = c.mesa().solas(); if (!x.t) return; if (!este() && guardados().length >= TOPE_GUARDADOS) { c.contarle('Ya tienes ' + TOPE_GUARDADOS + ' programas guardados. Abre uno que ya no uses y toca «Quitar».'); return; } O.armados = [x].concat(guardados().filter((y) => y.t !== x.t)); recordar(); pintar(); fichas();
    c.contarle('«' + x.t + '» quedó guardado en este equipo' + (x.fila.length ? ', con ' + canciones(x.fila.length) : '') + '. La próxima vez tócalo debajo de «Quién habla».' + (solas ? ' Lo que pusiste «De este equipo» no se guarda: añádelo antes a la radio.' : ''), !solas);
  };
  $('desarma').onclick = () => { const t = nombre(); O.armados = guardados().filter((x) => x.t !== t); recordar(); pintar(); fichas(); c.contarle('«' + t + '» ya no está guardado.', true); };
  function abrir(x) {
    $('titulo').value = x.t; $('habla').value = x.h || ''; Object.assign(O, { titulo: x.t, habla: x.h || '', dura: x.dura || 0, entrada: x.entrada || null, despedida: x.despedida || null }); if (x.hasta) O.hasta = x.hasta; recordar(); pintar(); fichas();
    const f = x.fila || [], mia = c.mesa().fila(), pon = () => { c.mesa().ponerFila(f); pintar(); }; if (!f.length || numeros(f) === numeros(mia)) return; if (!mia.length && !c.mesa().solas()) { pon(); return; }
    hoja('¿Poner también su música?', '<p></p>', [['Dejar la que tengo', cerrarHoja, '', true], ['Poner la suya', () => { cerrarHoja(); pon(); }, 'fuerte']]); $('hoja-c').firstChild.textContent = '«' + x.t + '» tiene guardadas ' + canciones(f.length) + '. Se cambian por lo que hay ahora en tu fila.';
  }
  /** Debajo de quién habla: primero los guardados y después los nombres que usó hace poco. El de ahora también, si ya no está como lo guardó: así lo vuelve a armar de un toque. */
  let comoEsta = false; const distinto = (x) => x.t !== nombre() || firma(x) !== firma(foto());
  function fichas() {
    const z = $('recientes'), t = nombre(), g = guardados().filter(distinto), l = (O.recientes || []).filter((x) => x.t !== t && !g.some((y) => y.t === x.t)).slice(0, 5); z.textContent = ''; z.hidden = !(g.length || l.length) || yo().fase !== 'lista';
    g.forEach((x) => { const b = hacer('button', 'cb-guardada', x.t); b.insertAdjacentHTML('afterbegin', c.I.estrella); b.setAttribute('aria-label', 'Abrir «' + x.t + '», guardado con su música'); b.onclick = () => abrir(x); z.append(b); });
    l.forEach((x) => { const b = hacer('button', '', x.t); b.onclick = () => { $('titulo').value = x.t; $('habla').value = x.h || ''; O.titulo = x.t; O.habla = x.h || ''; recordar(); fichas(); pintar(); }; z.append(b); });
  }

  function pintar() {
    $('dura').value = String(O.dura || 0); $('hasta-l').hidden = O.dura !== 'hora'; if (document.activeElement !== $('hasta')) $('hasta').value = O.hasta || '';
    for (const k of ['entrada', 'despedida']) { const m = hay(k), b = c.cb.querySelector(`[data-cortina=${k}]`); poner(b.lastChild, m ? m.t + (m.s ? ' · ' + corto(m.s) : '') : 'Nada'); b.dataset.hay = String(!!m); c.cb.querySelector(`[data-sin-cortina=${k}]`).hidden = !m; }
    const e = hay('entrada'), d = hay('despedida'); $('cortinas').hidden = !e && !d; poner($('cortinas'), [e ? 'Tu micrófono se abre solo cuando acaba la entrada.' : '', d ? 'Al terminar, toca «Despedirme»: suena y el programa se cierra solo.' : ''].filter(Boolean).join(' '));
    pintarArmado(); pintarDifunde();
  }
  function pintarArmado() {
    const t = nombre(), ya = este(), igual = !!ya && !distinto(ya); if (igual !== comoEsta) { comoEsta = igual; fichas(); } $('armado').hidden = !t || yo().fase !== 'lista';
    $('arma').hidden = !!igual; poner($('arma'), ya ? 'Guardar los cambios' : 'Guardar este programa para otra vez'); $('arma-ya').hidden = !igual; $('desarma').hidden = !ya;
  }

  return {
    pintar, fichas, tic, queda, pintarArmado, difunde: pintarDifunde, entrada: () => hay('entrada'), despedida: () => hay('despedida'),
    /** Cambia cuando cambia la hora de terminar: con eso se le vuelve a decir a los invitados. */
    plazo: () => (queda() == null ? '' : [O.dura, O.hasta, mas].join()),
    empezo: () => { inicio = Date.now(); mas = 0; sin = false; dicho = 0; fuera = false; avisados = 0; tic(); pintarDifunde(); }, acabo: () => { inicio = 0; tic(); pintarDifunde(); },
    /** Se eliminaron canciones de la radio: que no quede de entrada una que ya no existe. */
    olvidar: (ids) => { ['entrada', 'despedida'].forEach((k) => { if (hay(k) && ids.includes(O[k].id)) O[k] = null; }); O.armados = guardados().map((x) => Object.assign({}, x, { entrada: x.entrada && ids.includes(x.entrada.id) ? null : x.entrada, despedida: x.despedida && ids.includes(x.despedida.id) ? null : x.despedida, fila: (x.fila || []).filter((m) => !ids.includes(m.id)) })); recordar(); pintar(); },
    /** Una canción cambió de nombre: la entrada o la despedida lo llevan escrito. */
    renombrar: (id, t) => { ['entrada', 'despedida'].forEach((k) => { if (hay(k) && O[k].id === id) O[k].t = t; }); recordar(); pintar(); },
    usa: (id) => ['entrada', 'despedida'].filter((k) => hay(k) && O[k].id === id).map((k) => 'tu música de ' + k).join(' y '),
    _: () => ({ queda: queda(), tono, mas, sin, avisados, fuera, guardados: guardados().map((x) => x.t) }) };
}
