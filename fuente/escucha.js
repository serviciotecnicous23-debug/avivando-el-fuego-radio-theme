/* ============================================================================
   QUIÉN OYE · la página de la radio avisa a los reportes de Luis (v36)
   Mientras suena, una vez por minuto le dice a la web del ministerio cuánto lleva sonando y la zona horaria del aparato, que
   dice el país. No manda ningún nombre y la web no guarda la dirección de internet: solo la huella de una clave al azar que
   guarda este navegador. Quien entró con su cuenta y oye la radio dentro de la web lleva un pase firmado que le da la web;
   quien escribió por «Escríbenos», la clave de su conversación. Si la web no contesta, la radio suena igual.
   ========================================================================== */
const CLAVE = 'af:oyente', CONVERSACION = 'af:escribenos', CADA = 60000, AL_EMPEZAR = 4, AGUANTA = 90000, LETRAS = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const azar = (n) => { const a = new Uint8Array(n); (window.crypto || window.msCrypto).getRandomValues(a); return Array.from(a, (x) => LETRAS[x % LETRAS.length]).join(''); };

/** Qué aparato es, sin la versión ni el modelo. */
export function aparatoDe(ua, dedos) {
  const ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && dedos > 1), android = /Android/.test(ua);
  return { tipo: ipad || (android && !/Mobile/.test(ua)) ? 'tableta' : android || /iPhone|iPod/.test(ua) ? 'telefono' : 'computadora',
    sistema: ipad ? 'iPad' : /iPhone|iPod/.test(ua) ? 'iPhone' : android ? 'Android' : /CrOS/.test(ua) ? 'ChromeOS' : /Windows/.test(ua) ? 'Windows' : /Macintosh/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '' };
}

/** c: api (dirección), quiere() → está puesta, suena() → de verdad se oye, en() → 'radio' | 'web' | 'app' */
export function montarEscucha(c) {
  const mem = {}, lee = (k) => { try { return localStorage.getItem(k) || mem[k] || ''; } catch (e) { return mem[k] || ''; } };
  let yo = lee(CLAVE), pase = '', rato = '', s = 0, antes = 0, mando = 0, falta = 0, conto = false, sirve = !navigator.webdriver && !!window.fetch, mandados = 0;
  if (!/^[A-Za-z0-9_-]{32}$/.test(yo)) yo = '';
  const mio = () => { if (!yo) { yo = azar(32); mem[CLAVE] = yo; try { localStorage.setItem(CLAVE, yo); } catch (e) {} } return yo; };
  const aparato = aparatoDe(navigator.userAgent, navigator.maxTouchPoints || 0); let zona = ''; try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}

  function manda(fin, yendose) {
    mando = Date.now(); const d = { aparato: mio(), rato, s: Math.round(s), zona, tipo: aparato.tipo, sistema: aparato.sistema, en: c.en(), fin: !!fin }; if (pase) d.pase = pase;
    // Como texto el navegador lo manda sin preguntar antes, también al cerrar la página. La clave de la conversación, una vez por rato.
    const clave = !yendose && !conto ? lee(CONVERSACION) : '', h = { 'Content-Type': 'text/plain' }; if (clave) h['X-Conversacion'] = clave; const r0 = rato;
    try { fetch(c.api, { method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store', keepalive: !clave, headers: h, body: JSON.stringify(d) }).then((r) => { if (r.ok) { mandados++; if (clave && r0 === rato) conto = true; } else if (r.status === 404 || r.status === 403) sirve = false; }, () => {}); } catch (e) {}
  }
  function acaba(yendose) { if (rato && mando) manda(true, yendose); rato = ''; s = mando = falta = 0; conto = false; }
  function tic() {
    if (!sirve) return; const ahora = Date.now();
    if (c.suena()) { if (rato) s += Math.min(CADA * 1.5, ahora - antes) / 1000; else { rato = azar(16); s = 0; } falta = 0; if (mando ? ahora - mando >= CADA : s >= AL_EMPEZAR) manda(); }
    else if (rato) { if (!falta) falta = ahora; if (!c.quiere() || ahora - falta > AGUANTA) acaba(); }
    antes = ahora;
  }
  setInterval(tic, 1000); window.addEventListener('pagehide', () => { if (sirve) { tic(); acaba(true); } });
  return { pase: (x) => { const nuevo = typeof x === 'string' && x.length <= 200 ? x : ''; if (nuevo && nuevo !== pase) { pase = nuevo; if (rato && mando) manda(); } }, _: () => ({ rato, s, mando, mandados, conto, sirve, pase: !!pase, aparato, zona }) };
}
