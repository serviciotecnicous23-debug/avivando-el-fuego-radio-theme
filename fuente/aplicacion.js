/* ============================================================================
   LA CABINA COMO APLICACIÓN · con su ícono y su propia ventana (v37)
   Para dejar instalar una página, el navegador le pide una «ficha» con su nombre y su ícono. AzuraCast se la pone a la página de
   la radio y a esta no: por eso no ofrecía nada. Aquí se le pone la suya.
   En el iPhone no: abierta como aplicación desde su ícono, el teléfono le cierra el micrófono en cuanto se sale de ella; en
   Safari, no. Ahí solo se explica cómo dejar el ícono para que abra en Safari.
   ========================================================================== */
export const MANZANA = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
/** ¿Está abierta con su ícono, en una ventana sin barra de direcciones? */
export const enVentana = () => navigator.standalone === true || !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const AQUI = location.pathname.replace(/(\/dj).*$/, '$1'), NOMBRE = 'Cabina · Avivando el Fuego';

export const PARTE_APP = `
        <div class="cb-app" id="cb-app" hidden><button class="cb-suave" type="button" id="cb-app-poner">${MANZANA ? 'Dejar la Cabina en mi pantalla de inicio' : 'Poner la Cabina como aplicación'}</button>
        <p class="cb-nota">${MANZANA ? 'Un ícono para abrirla de un toque.' : 'Con su ícono y su propia ventana, como los demás programas.'}</p></div>`;

const pon = (etiqueta, datos) => { const e = document.createElement(etiqueta); Object.assign(e, datos); document.head.appendChild(e); return e; };
const carga = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = src; setTimeout(() => ok(false), 4000); });

/** c: $, WEB (la web del ministerio, donde están los íconos), hoja, avisar, alAire() */
export function montarAplicacion({ $, WEB, hoja, cerrarHoja, avisar, alAire }) {
  const pintar = () => { $('app').hidden = enVentana(); };

  /** Los íconos propios están en la web del ministerio. Si no responde, sirve el de la radio, que ya viene en la página. */
  async function ficha() {
    const suyo = (n) => WEB + '/icons/cabina/' + n, hay = await carga(suyo('cabina-192.png')), deLaRadio = (document.querySelector('link[rel="icon"][sizes="192x192"]') || {}).href;
    if (hay) { document.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]').forEach((l) => l.remove()); pon('link', { rel: 'icon', type: 'image/png', href: suyo('cabina-192.png') }); pon('link', { rel: 'apple-touch-icon', href: suyo('cabina-180.png') }); }
    pon('meta', { name: 'apple-mobile-web-app-title', content: 'Cabina' });
    if (MANZANA || document.querySelector('link[rel="manifest"]')) return;
    const icono = (src, t, p) => ({ src, sizes: t + 'x' + t, type: 'image/png', purpose: p || 'any' }), B = location.origin + AQUI, color = (document.querySelector('meta[name="theme-color"]') || {}).content || '#12061f';
    const icons = hay ? [icono(suyo('cabina-192.png'), 192), icono(suyo('cabina-512.png'), 512), icono(suyo('cabina-holgada-512.png'), 512, 'maskable')] : deLaRadio ? [icono(deLaRadio, 192)] : [];
    if (!icons.length) return;
    pon('link', { rel: 'manifest', href: 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify({ id: B, start_url: B, scope: B, name: NOMBRE, short_name: 'Cabina', description: 'Para transmitir y grabar programas de la radio.', lang: 'es', display: 'standalone', background_color: color, theme_color: color, categories: ['music'], launch_handler: { client_mode: 'focus-existing' }, icons })) });
  }

  const PASOS = {
    iphone: ['La Cabina en tu iPhone', `<ol class="cb-lista">${/CriOS|EdgiOS|FxiOS/.test(navigator.userAgent) ? '<li>Abre esta misma página en <b>Safari</b>.</li>' : ''}<li>Toca <b>Compartir</b> (si no lo ves, está en los tres puntos) y luego <b>Agregar a inicio</b>.</li><li>Si aparece «Abrir como app web», <b>apágalo</b>. Después toca <b>Agregar</b>.</li></ol><p>Así el ícono la abre en Safari, y ahí tu voz sigue saliendo cuando pasas a otra aplicación.</p>`],
    edge: ['La Cabina como aplicación', '<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Entra en <b>Más herramientas</b> y luego en <b>Aplicaciones</b>.</li><li>Toca la opción que empieza con <b>Instalar</b>.</li></ol>'],
    chrome: ['La Cabina como aplicación', '<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Entra en la opción que termina en <b>guardar y compartir</b>.</li><li>Toca la que empieza con <b>Instalar</b>.</li></ol>'],
    android: ['La Cabina como aplicación', '<ol class="cb-lista"><li>Arriba a la derecha, toca los tres puntos.</li><li>Toca <b>Agregar a la pantalla principal</b> y luego <b>Instalar</b>.</li></ol>'],
    otro: ['La Cabina como aplicación', '<p>Este navegador no la deja instalar. Ábrela en Edge o en Chrome y vuelve a tocar aquí.</p>']
  };
  async function poner() {
    const p = window.__afInstallPrompt;
    if (p && !MANZANA) { window.__afInstallPrompt = null; try { await p.prompt(); await p.userChoice; } catch (e) {} pintar(); return; }
    const u = navigator.userAgent, ya = MANZANA ? '' : '<p>Si ya la pusiste, ábrela con su ícono.' + (/Android/.test(u) ? '' : ' Si dice «Abrir en…» en vez de «Instalar», es por la aplicación de la radio: quítala, pon la Cabina y vuelve a ponerla.') + '</p>', [t, h] = PASOS[MANZANA ? 'iphone' : /Android/.test(u) ? 'android' : /Edg\//.test(u) ? 'edge' : /Chrome\//.test(u) ? 'chrome' : 'otro'];
    hoja(t, h + (h.includes('<ol') ? ya : ''), [['Entendido', cerrarHoja, 'fuerte']]);
  }
  window.addEventListener('appinstalled', () => { pintar(); avisar('La Cabina ya está en tu equipo. Ábrela con su ícono.'); });

  /* Con un ícono a la mano es fácil abrirla dos veces. La que está al aire lo va diciendo; las demás lo avisan y no dejan salir otra vez. */
  let otraEn = 0; const OTRA = 'Ya estás al aire', enOtra = () => Date.now() - otraEn < 15000, avisarOtra = () => hoja(OTRA, '<p>La Cabina está abierta y transmitiendo en otra ventana. Vuelve a esa para seguir.</p>', [['Entendido', cerrarHoja, 'fuerte']]);
  if (window.BroadcastChannel) {
    const k = new BroadcastChannel('af:cabina'); let iba = false;
    k.onmessage = (e) => {
      if (e.data === 'quien') { if (alAire()) k.postMessage('yo'); } else if (e.data === 'yo') { const nueva = !enOtra(); otraEn = Date.now(); if (nueva && !alAire()) avisarOtra(); }
      else if (e.data === 'ya') { otraEn = 0; if (!$('hoja').hidden && $('hoja-t').textContent === OTRA) cerrarHoja(); }
    };
    k.postMessage('quien'); setInterval(() => { const va = alAire(); if (va || iba) k.postMessage(va ? 'yo' : 'ya'); iba = va; }, 3000);
  }

  $('app-poner').onclick = poner; pintar(); ficha();
  return { enOtra, avisarOtra };
}
