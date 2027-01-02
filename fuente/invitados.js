/* ============================================================================
   LOS INVITADOS · lo que Luis ve y toca (v36). La conexión y las voces están en juntos.js.
   · «Invitar a alguien» da un enlace que dura siete días; sirve en vivo, al grabar y solo para conversar antes.
   · Quien llega espera. El aviso sale en todas las partes de la Cabina y nadie entra sin que él lo diga.
   · Cada invitado tiene su ficha: se ve si habla, se le cierra el micrófono al aire con un toque, y al tocarla, su volumen y los
     avisos que solo ve él.
   · «Hablar entre ustedes» saca las voces del aire, no la música.
   Los nombres los escriben los invitados: siempre van como texto, nunca como código.
   ========================================================================== */
import { montarJuntos } from './juntos.js';

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const AVISOS = ['Vas tú', 'Espera un momento', 'Queda un minuto', 'Ve terminando', 'Acércate al micrófono', 'Habla más suave'];
const IC = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const DOS = IC('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M18.500 8v6M15.500 11h6"/>'), CAMARA = IC('<rect x="3" y="6.500" width="12.500" height="11" rx="2.500"/><path d="M15.500 11l5.500-3.200v8.400L15.500 13z"/>');
const MANO = IC('<path d="M8 13V5.500a1.500 1.500 0 0 1 3 0V11V4a1.500 1.500 0 0 1 3 0v7V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.300L3 14.500a1.500 1.500 0 0 1 2.600-1.500L8 16"/>'), SECRETO = IC('<path d="M4 5.500h10.500v7.500H9l-3 2.800V13H4zM17 9.500h3v7h-1.500v2.300L16 16.500h-4.500V15"/>');

export const PARTE_INVITADOS = (I) => `
      <section class="cb-inv" id="cb-inv" aria-label="Invitados" hidden><ul id="cb-inv-l"></ul>
        <div class="cb-inv-b"><button type="button" id="cb-inv-priv" aria-pressed="false">${SECRETO}<span>Hablar entre ustedes</span></button><button type="button" id="cb-inv-cam" aria-pressed="false">${CAMARA}<span>Que te vean</span></button></div>
      </section>`;
export const BOTON_INVITAR = (I) => `
      <button class="cb-a-prog cb-a-inv" type="button" id="cb-a-inv"><i class="cb-nota-i">${DOS}</i><span><b>Invitar a alguien</b><small id="cb-a-inv-t"></small></span>${I.atras}</button>`;
/** En la barra: quién quiere entrar, y que no se le olvide que hablan en privado. */
export const BARRA_INVITADOS = `
        <div class="cb-abre cb-llega" id="cb-llega" role="group" aria-label="Alguien quiere entrar" hidden><span></span><button type="button" id="cb-llega-si">Dejar entrar</button><button type="button" id="cb-llega-no" data-abre-no>Ahora no</button></div>
        <div class="cb-abre cb-secreto" id="cb-secreto" role="status" hidden><span></span><button type="button" id="cb-secreto-no">Volver al programa</button></div>`;
export const PARTE_INVITA = (I) => `
  <div class="cb-hoja" id="cb-invita" hidden role="dialog" aria-modal="true" aria-labelledby="cb-invita-t"><div class="cb-papel">
    <h2 id="cb-invita-t">Invitar a alguien</h2>
    <p>Mándale este enlace. Lo abre en su teléfono o su computadora, escribe su nombre y espera a que tú lo dejes entrar. No necesita cuenta.</p>
    <p class="cb-invita-e" id="cb-invita-e" role="status"></p>
    <div class="cb-dos" id="cb-invita-b"><a id="cb-invita-w" target="_blank" rel="noopener">WhatsApp</a><button type="button" id="cb-invita-c">Copiar el enlace</button></div>
    <button type="button" class="cb-suave cb-ancho" id="cb-invita-o">Mandarlo por otro lado</button>
    <p class="cb-nota" id="cb-invita-n"></p>
    <p class="cb-aviso" id="cb-invita-otra" data-tono="ojo" hidden>Tus invitados están llegando a tu otra Cabina abierta. <button type="button" class="cb-enlace">Recibirlos aquí</button></p>
    <ul class="cb-lista"><li>Sirve <b>en vivo</b> y también para <b>grabar</b>. Fuera del aire conversan sin que nadie los oiga.</li><li>Caben hasta cuatro personas a la vez.</li><li>Con <b>audífonos</b>, los dos se oyen mejor y sin eco.</li></ul>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-invita-x">Listo</button></div>
  </div></div>
  <div class="cb-hoja" id="cb-uno" hidden role="dialog" aria-modal="true" aria-labelledby="cb-uno-t"><div class="cb-papel">
    <h2><i class="cb-cara" id="cb-uno-i" aria-hidden="true"></i><span id="cb-uno-t"></span></h2><p id="cb-uno-d" role="status"></p>
    <label>Su volumen<input id="cb-uno-v" type="range" min="0" max="200" step="5"></label>
    <div class="cb-dos"><button type="button" id="cb-uno-m"></button><button type="button" id="cb-uno-s">Sacar del programa<small>Puede volver a tocar el enlace</small></button></div>
    <p><b>Avísale sin que se oiga</b></p><div class="cb-avisos" id="cb-uno-a">${AVISOS.map((t) => `<button type="button">${t}</button>`).join('')}</div>
    <div class="cb-botones"><button type="button" class="cb-fuerte" id="cb-uno-x">Listo</button></div>
  </div></div>`;

const lista = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1]);

/** c: lo que presta la Cabina (presta), y además web, correo(que, datos), nodos(), yo(), anota(que, datos), hizo(que, texto), timbre(), ecoDe(), silenciar(si), aMensajes() */
export function montarInvitados(c) {
  const { $, I, hoja, cerrarHoja, tapar, atras, motor } = c, poner = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  let uno = '', pidiendo = false, antes = null, avisoFono = false, negados = new Set();
  const juntos = montarJuntos({
    web: c.web, motor, nodos: c.nodos, yo: c.yo, anota: c.anota, cambio: () => pide(),
    /** Se fue el último mientras hablaban en privado: se acaba el privado, pero su micrófono no se abre solo. */
    solo: (g) => { antes = null; juntos.ponPrivado(false); if (c.yo().fase === 'lista') return; c.silenciar(true); c.contarle(g.nombre + ' salió. Tu micrófono sigue cerrado: tócalo para hablar.'); }, hablan: (l) => anillos(l),
    llego: (g) => { c.timbre(); if (!c.yo().flujo && !juntos.dentro().length) motor(); pide(); },
    lleno: () => c.contarle('Ya hay cuatro invitados. Saca a uno para que entre otro.'),
    seFue: (g) => c.contarle(g.nombre + ' salió del programa.', true),
    mano: (g) => { c.timbre(); c.contarle(g.nombre + ' pide la palabra.', true); },
    sordo: (g) => c.contarle('El micrófono de ' + g.nombre + ' dejó de dar sonido. Su página le dice cómo conectarlo otra vez.'),
    vencida: () => c.contarle('El enlace de tus invitados ya no sirve. Toca «Invitar a alguien» para tener otro.')
  });

  /* ---------------- el enlace ---------------- */
  /** Al abrir la Cabina: si ya hay una invitación sin vencer, se atiende sola. */
  // (quien lo abra lee «Pastor Luis te invita…»: el nombre de «Quién habla»; sin él, el de su cuenta)
  let dicho = ''; const quien = () => $('habla').value.trim().slice(0, 40), conNombre = (x) => { dicho = quien(); return dicho ? Object.assign(x, { quien: dicho }) : x; };
  let mirando = false; const mira = () => { if (mirando || juntos.invitacion()) return; mirando = true; c.correo('invitacion', { ver: true }, 60000).then((x) => { if (x && x.codigo && !juntos.invitacion()) juntos.pon(x); }, () => {}).then(() => { mirando = false; }); };
  async function traer(cambiar) {
    if (pidiendo) return; pidiendo = true; pintarInvita('Preparando tu enlace…');
    try { juntos.pon(await c.correo('invitacion', conNombre(cambiar ? { cambiar: true } : {}), 9000)); pidiendo = false; pintarInvita(); if (cambiar) c.hizo('invito', 'Cambió el enlace de los invitados'); }
    catch (e) { pidiendo = false; pintarInvita(e && e.motivo === 'sesion' ? 'Para tener tu enlace, entra primero con tu cuenta del ministerio en «Mensajes».' : e && e.motivo === 'no' ? 'Tu cuenta no puede invitar. Entra en «Mensajes» con la cuenta del ministerio.' : 'No se pudo preparar el enlace. Revisa el internet y vuelve a intentar.', e && /sesion|no/.test(e.motivo) ? 'sesion' : 'red'); }
  }
  function pintarInvita(dice, falla) {
    const x = juntos.invitacion(), hay = !!x && !dice, e = $('invita-e'), b = $('invita-c'), o = $('invita-o'), n = $('invita-n'), w = $('invita-w');
    e.dataset.tono = falla ? 'mal' : hay ? 'bien' : ''; const v = dice || (hay ? x.enlace.replace(/^https?:\/\//, '') : ''); if (e.textContent !== v) { e.textContent = v; if (hay) { const k = v.indexOf('/') + 1; e.textContent = v.slice(0, k); e.append(document.createElement('wbr'), v.slice(k)); } } b.disabled = !hay && !falla; w.hidden = !hay; $('invita-b').dataset.uno = String(!hay);
    poner(b, falla === 'sesion' ? 'Ir a «Mensajes»' : falla ? 'Intentar otra vez' : 'Copiar el enlace'); b.dataset.falla = falla || ''; o.hidden = !hay || !navigator.share; n.hidden = !hay; if (!hay) return;
    const t = 'Te invito a hablar conmigo en la Radio Avivando el Fuego. Abre este enlace, escribe tu nombre y entra: ' + x.enlace; w.href = 'https://wa.me/?text=' + encodeURIComponent(t); w.onclick = () => c.hizo('invito', 'Mandó el enlace para un invitado'); o.onclick = () => navigator.share({ text: t }).catch(() => {});
    const d = new Date(x.vence); n.textContent = 'Sirve hasta el ' + DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()] + '. '; const z = document.createElement('button'); z.type = 'button'; z.className = 'cb-enlace'; z.textContent = 'Cambiar el enlace'; z.onclick = cambiar; n.append(z);
  }
  function cambiar() {
    const l = juntos.dentro().map((g) => g.nombre);
    if (l.length) { hoja('Ahora hay alguien contigo', '<p></p><p>Mientras tanto nadie más entra sin que tú lo digas.</p>', [['Entendido', cerrarHoja, 'fuerte']]); $('hoja-c').firstChild.textContent = 'Si cambias el enlace, se le corta la conversación a ' + lista(l) + '. Cámbialo cuando terminen.'; return; }
    hoja('¿Cambiar el enlace?', '<p>El de ahora deja de servir: quien lo tenga ya no podrá entrar.</p>', [['Dejarlo así', cerrarHoja, '', true], ['Sí, cambiarlo', () => { cerrarHoja(); traer(true); }, 'fuerte']]);
  }
  function abrirInvita() { if (!$('invita').hidden) return; $('invita').hidden = false; tapar(true); atras.abrir(cierraInvita); pintarInvita(); $('invita-x').focus({ preventScroll: true }); if (!juntos.invitacion()) traer(); else if (juntos.invitacion().vence - Date.now() < 864e5 && !juntos.dentro().length) traer(true); else if (quien() && quien() !== dicho) c.correo('invitacion', conNombre({}), 20000).catch(() => { dicho = ''; }); }
  function cierraInvita() { if ($('invita').hidden) return; $('invita').hidden = true; atras.cerrar(cierraInvita); tapar(false); $('a-inv').focus({ preventScroll: true }); }
  $('a-inv').onclick = abrirInvita; $('invita-x').onclick = cierraInvita; $('invita-otra').lastElementChild.onclick = () => { avisada = false; juntos.traer(); };
  $('invita-c').onclick = async () => {
    const b = $('invita-c'), f = b.dataset.falla; if (f === 'sesion') { cierraInvita(); c.aMensajes(); return; } if (f) { traer(); return; } const u = juntos.invitacion().enlace; let bien = true;
    try { await navigator.clipboard.writeText(u); } catch (e) { const t = document.createElement('textarea'); t.value = u; t.style.cssText = 'position:fixed;opacity:0'; $('invita').append(t); t.select(); try { bien = document.execCommand('copy'); } catch (x) { bien = false; } t.remove(); }
    poner(b, bien ? 'Copiado' : 'No se pudo copiar'); if (bien) c.hizo('invito', 'Copió el enlace para un invitado'); setTimeout(() => poner(b, 'Copiar el enlace'), 1800);
  };

  /* ---------------- dejar entrar ---------------- */
  const esperan = () => juntos.gente().filter((g) => !g.dentro && !negados.has(g.id));
  function entrar(id) {
    motor(); const g = juntos.gente().find((x) => x.id === id); if (!g) return; juntos.deja(id); const y = c.yo();
    if (!y.flujo) c.contarle(g.nombre + ' ya está contigo. Abre tu micrófono para que te oiga.', true);
    else { c.ecoDe(); if (!avisoFono) { avisoFono = true; c.contarle((y.fase === 'aire' || y.fase === 'graba' ? g.nombre + ' ya está en el programa.' : g.nombre + ' ya está contigo. Pueden hablar: nadie más los oye.') + ' Con audífonos se oyen mejor.', true); } else c.contarle(g.nombre + ' ya está contigo.', true); }
  }
  $('llega-si').onclick = () => { const g = esperan()[0]; if (g) entrar(g.id); };
  $('llega-no').onclick = () => { const g = esperan()[0]; if (!g) return; negados.add(g.id); pide(); c.contarle(g.nombre + ' sigue esperando. Lo dejas pasar desde la lista de invitados.', true); };

  /* ---------------- hablar entre ellos ---------------- */
  /** Las voces salen del aire; la música sigue. Al volver, el micrófono de Luis queda como estaba. */
  function privado(si) { if (si === juntos.privado()) return; if (si) { antes = c.yo().mudo; juntos.ponPrivado(true); c.silenciar(true); } else { const m = antes; antes = null; juntos.ponPrivado(false); c.silenciar(!!m); } }
  $('inv-priv').onclick = () => privado(!juntos.privado()); $('secreto-no').onclick = () => privado(false);
  $('inv-cam').onclick = async () => { const b = $('inv-cam'); b.disabled = true; try { await juntos.ponCamara(!juntos.camara()); } catch (e) { c.contarle(e && /NotAllowed|Security/.test(e.name) ? 'El navegador no dio permiso para la cámara. Tu voz sigue igual.' : 'La cámara no se pudo abrir. Tu voz sigue igual.'); } b.disabled = false; pide(); };

  /* ---------------- cada uno ---------------- */
  function abrirUno(id) { uno = id; $('uno').hidden = false; tapar(true); atras.abrir(cierraUno); pintarUno(); $('uno-x').focus({ preventScroll: true }); }
  function cierraUno() { if ($('uno').hidden) return; uno = ''; $('uno').hidden = true; atras.cerrar(cierraUno); tapar(false); }
  const delAire = (g) => { const y = c.yo(), va = y.fase === 'aire' || y.fase === 'volviendo' || y.fase === 'graba'; return { va, graba: y.fase === 'graba', sale: va && g.aire && !juntos.privado() }; };
  function comoEsta(g) {
    const d = delAire(g); if (!g.directo && !g.porPagina) return 'Conectando el sonido…'; if (!g.pantalla && g.aparato === 'telefono') return 'Salió de la página un momento'; if (g.sordo) return 'Su micrófono dejó de dar sonido'; if (!g.mic) return 'Tiene su micrófono cerrado'; if (!g.aire) return d.va ? 'Cerrado: no sale' : 'Su micrófono está cerrado';
    if (juntos.privado()) return 'Solo lo oyes tú'; return d.sale ? (d.graba ? 'Su voz se graba' : 'Te oyen juntos') : 'Solo se oyen ustedes';
  }
  function pintarUno() {
    if (!uno) return; const g = juntos.gente().find((x) => x.id === uno); if (!g || !g.dentro) { cierraUno(); return; }
    poner($('uno-i'), letra(g.nombre)); poner($('uno-t'), g.nombre); const red = !g.directo ? (g.porPagina ? 'Su voz pasa por nuestra página y llega un poquito después.' : '') : g.pierde > 0.06 ? 'Su internet está fallando: puede oírse cortado.' : g.ms > 350 ? 'Su internet va lento: su voz llega un poco tarde.' : 'La conexión va bien.'; poner($('uno-d'), comoEsta(g) + '. ' + red);
    const v = $('uno-v'); if (document.activeElement !== v) v.value = g.vol; const m = $('uno-m'), t = g.aire ? 'Cerrar su micrófono' : 'Abrir su micrófono', s = g.aire ? 'Tú lo sigues oyendo' : 'Vuelve a salir'; if (m.dataset.t !== t) { m.dataset.t = t; m.textContent = t; const x = document.createElement('small'); x.textContent = s; m.append(x); } m.setAttribute('aria-pressed', String(!g.aire));
  }
  $('uno-x').onclick = cierraUno; $('uno-v').oninput = (e) => juntos.volumen(uno, Number(e.target.value)); $('uno-m').onclick = () => { const g = juntos.gente().find((x) => x.id === uno); if (g) juntos.aire(uno, !g.aire); pintarUno(); };
  $('uno-a').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.dataset.si) return; const t = b.textContent; juntos.recado(uno, t); b.dataset.si = 'true'; b.textContent = 'Enviado'; setTimeout(() => { b.textContent = t; delete b.dataset.si; }, 1600); };
  $('uno-s').onclick = () => { const id = uno, g = juntos.gente().find((x) => x.id === id); if (!g) return; cierraUno(); hoja('¿Sacar del programa?', '<p></p>', [['Dejarlo', cerrarHoja, '', true], ['Sí, sacar', () => { cerrarHoja(); juntos.saca(id); }, 'fuerte']]); $('hoja-c').firstChild.textContent = 'Se le va a cerrar la conversación a ' + g.nombre + '. Si vuelve a tocar el enlace, tú decides si entra.'; };

  /* ---------------- pintar ---------------- */
  const letra = (n) => (Array.from((n || '').trim())[0] || '·').toUpperCase(), fichas = new Map(); let pendiente = 0;
  const pide = () => { if (pendiente) return; pendiente = 1; const ya = () => { if (!pendiente) return; pendiente = 0; pintar(); }; if (!document.hidden) requestAnimationFrame(ya); setTimeout(ya, document.hidden ? 30 : 250); };   // (escondida, la página no da cuadros)
  function ficha(g) {
    const li = document.createElement('li'); li.innerHTML = `<button type="button" class="cb-inv-c"><i class="cb-cara" aria-hidden="true"></i><video muted playsinline autoplay hidden></video><span><b></b><small></small></span></button><em hidden aria-label="Pide la palabra">${MANO}</em><button type="button" class="cb-redondo cb-inv-m"></button><div hidden><button type="button" class="cb-fuerte">Dejar entrar</button><button type="button" class="cb-suave">No</button></div>`;
    const [cuerpo, mano, mic, espera] = li.children, [si, no] = espera.children; cuerpo.onclick = () => { if (g.dentro) abrirUno(g.id); }; mano.onclick = () => juntos.baja(g.id); mic.onclick = () => juntos.aire(g.id, !g.aire); si.onclick = () => entrar(g.id); no.onclick = () => juntos.saca(g.id);
    return { li, cuerpo, mano, mic, espera, video: cuerpo.children[1], cara: cuerpo.children[0], b: cuerpo.querySelector('b'), s: cuerpo.querySelector('small') };
  }
  /** En el teléfono van debajo del micrófono; en la computadora, en una franja arriba de la música. */
  const ancha = window.matchMedia('(min-width: 900px)'), marca = document.createComment(' invitados '); $('inv').before(marca);
  function coloca() { const i = $('inv'), m = c.cb.querySelector('.cb-cuerpo'); if (ancha.matches) { if (i.parentNode !== m) m.insertBefore(i, m.children[1] || null); } else if (i.previousSibling !== marca) marca.after(i); i.querySelectorAll('video').forEach((v) => { if (v.srcObject) v.play().catch(() => {}); }); }
  coloca(); ancha.addEventListener('change', () => { coloca(); pide(); });
  function pintar() {
    const l = juntos.gente(), y = c.yo(), va = y.fase === 'aire' || y.fase === 'volviendo' || y.fase === 'graba', dentro = juntos.dentro(), e = juntos.estado(), priv = juntos.privado(); negados.forEach((id) => { if (!l.some((g) => g.id === id)) negados.delete(id); });
    $('inv').hidden = !l.length; c.cb.dataset.invitados = String(dentro.length); c.cb.dataset.banda = String(!!l.length && ancha.matches); c.cb.dataset.imagen = String(dentro.some((g) => g.imagen)); const ul = $('inv-l'); ul.dataset.n = String(l.length);
    fichas.forEach((f, id) => { if (!l.some((g) => g.id === id)) { f.li.remove(); fichas.delete(id); } });
    l.sort((a, b) => b.dentro - a.dentro || a.n - b.n).forEach((g, i) => {
      let f = fichas.get(g.id); if (!f) { f = ficha(g); fichas.set(g.id, f); } if (ul.children[i] !== f.li) ul.insertBefore(f.li, ul.children[i] || null);
      poner(f.b, g.nombre); poner(f.cara, letra(g.nombre)); poner(f.s, g.dentro ? comoEsta(g) : 'Quiere entrar'); f.li.dataset.dentro = String(g.dentro); f.li.dataset.sale = String(g.dentro && delAire(g).sale); f.li.dataset.mal = String(g.dentro && (!g.directo && !g.porPagina || (g.directo && g.pierde > 0.06)));
      f.espera.hidden = g.dentro; f.mic.hidden = !g.dentro; f.mano.hidden = !g.mano; const m = String(g.aire); if (f.mic.dataset.si !== m) { f.mic.dataset.si = m; f.mic.innerHTML = g.aire ? I.mic : I.micno; } f.mic.setAttribute('aria-label', (g.aire ? 'Cerrar el micrófono de ' : 'Abrir el micrófono de ') + g.nombre); f.cuerpo.setAttribute('aria-label', g.nombre + '. ' + f.s.textContent); f.cuerpo.disabled = !g.dentro;
      const im = g.dentro && g.imagen; f.li.dataset.video = String(!!im); f.video.hidden = !im; f.cara.hidden = !!im; if (f.video.srcObject !== (im || null)) { f.video.srcObject = im || null; if (im) f.video.play().catch(() => {}); }
    });
    const b = $('inv-priv'); b.hidden = !va || !dentro.length || priv; $('inv-cam').hidden = !dentro.length; $('inv-cam').setAttribute('aria-pressed', String(!!juntos.camara())); poner($('inv-cam').querySelector('span'), juntos.camara() ? 'Apagar tu cámara' : 'Que te vean');
    // en la barra, a la vista desde cualquier parte
    const q = esperan(), ll = $('llega'); ll.hidden = !q.length || e.otra; if (q.length) poner(ll.firstChild, q.length > 1 ? q[0].nombre + ' y ' + (q.length - 1) + ' más quieren entrar' : q[0].nombre + ' quiere entrar');
    $('secreto').hidden = !priv; if (priv) poner($('secreto').firstChild, y.fase === 'graba' ? 'Solo entre ustedes: no se graba lo que dicen' : 'Solo entre ustedes: los oyentes no los oyen');
    $('invita-otra').hidden = !e.otra; const s = $('a-inv-t'), x = juntos.invitacion(); poner(s, e.otra ? 'Te esperan en tu otra Cabina abierta' : dentro.length ? 'Está contigo ' + lista(dentro.map((g) => g.nombre)) : x ? 'Tu enlace está listo. Nadie ha llegado todavía' : 'Hablan juntos, cada uno desde donde esté');
    pintarUno(); c.pintar(); if (e.otra && !avisada && $('invita').hidden) avisarOtra();
  }
  /** La computadora y el teléfono con la Cabina abierta: los invitados están en una sola. */
  let avisada = false; function avisarOtra() { if (c.yo().fase !== 'lista' || !document.hasFocus()) return; avisada = true; hoja('Tus invitados están en otra pantalla', '<p>Tienes la Cabina abierta en otro aparato y allá los recibes. ¿Quieres recibirlos aquí?</p>', [['Dejarlos allá', cerrarHoja], ['Traerlos aquí', () => { cerrarHoja(); avisada = false; juntos.traer(); }, 'fuerte']]); }
  const anillos = (l) => { fichas.forEach((f, id) => f.li.toggleAttribute('data-habla', l.includes(id))); const t = juntos.dentro().filter((g) => l.includes(g.id)).map((g) => g.nombre); c.hablan(t); };
  const tecla = (e) => { if (e.key !== 'Escape') return false; if (!$('uno').hidden) { cierraUno(); return true; } if (!$('invita').hidden) { cierraInvita(); return true; } return false; };
  ['uno', 'invita'].forEach((k) => $(k).addEventListener('click', (e) => { if (e.target === $(k)) (k === 'uno' ? cierraUno : cierraInvita)(); }));
  pide();

  return {
    mira, medir: juntos.medir, cambio: () => { juntos.cambio(); pide(); }, empieza: () => { negados.clear(); juntos.empieza(); }, cuentas: juntos.cuentas, privado: juntos.privado, secreto: privado, tecla, dentro: juntos.dentro, esperan,
    /** Alguno está al aire y habló hace poco: la radio no está en silencio aunque Luis no esté. */
    cuando: () => (juntos.privado() ? 0 : Math.max(0, ...juntos.dentro().filter((g) => g.aire).map((g) => g.habla || 0))),   // la última vez que se oyó a uno de los que salen al aire
    acompanan: () => !juntos.privado() && juntos.dentro().some((g) => g.aire && Date.now() - g.habla < 6000), nombres: () => lista(juntos.dentro().filter((g) => g.aire).map((g) => g.nombre)),
    abierta: () => !$('invita').hidden || !$('uno').hidden, abrir: abrirInvita, juntos, _: () => Object.assign(juntos._(), { invitacion: !!juntos.invitacion(), esperan: esperan().length })
  };
}
