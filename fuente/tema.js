/* ============================================================================
   AVIVANDO EL FUEGO — Tema AzuraCast (público) · v26
   v21 · las letras siempre gruesas: van dibujadas aquí dentro (letras.js), sin pedirle la letra a
   Google; antes, si no llegaba a tiempo, el teléfono ponía la suya, fina, y no la corregía. Si el
   teléfono suelta el fuego (memoria), quedan las letras y el fuego vuelve solo. Al volver a una
   radio que llevaba rato abierta, mira si hay una versión nueva y se pone al día (nunca mientras
   suena). «EN VIVO» se guarda para cuando alguien transmite de verdad: lo dice arriba, con su
   nombre y su programa. Y la página para transmitir (/public/…/dj) es ahora la Cabina (cabina.js).
   v20 · dentro de la web del ministerio (ministerioavivandoelfuego.com/radio) la radio se
   ve IGUAL que en su página: los mismos cuatro botones (antes ahí solo quedaba
   "Compartir"). La radio saluda a la web y, si la web contesta, "Juegos" y "Ministerio"
   abren esas páginas en la propia web sin cortar la radio; "Instalar app" abre esta
   página aparte con la guía ya abierta (#instalar), porque dentro de un marco el teléfono
   instalaría la web y no la radio.
   v19.1 · «Ahora suena» siempre con los datos limpios: AzuraCast los vuelve a escribir
   con cada canción (título en bruto y una sola carátula) y el tema los repone al instante.
   v19 · la radio que no se rinde y que se ve en el carro: suena en UN solo <audio>
   propio que vive toda la visita (AzuraCast destruía el suyo y creaba otro al fallar
   la red, y en el iPhone uno nuevo no puede sonar sin un toque, ni con la pantalla
   bloqueada ni en CarPlay). Si la señal se cae vuelve a conectar sola (1, 2, 4, 8, 15
   y cada 30 s, sin límite); si una llamada o un aviso la pausa, sigue sola; y en
   «Ahora suena» (pantalla bloqueada y CarPlay) van la canción, el artista y la
   carátula desde el primer segundo, con play y pausa que funcionan desde el carro.
   v18 · los juegos siempre desde la radio oficial: en otra dirección (la antigua,
   40.160.2.176.sslip.io) el navegador no guarda la sesión dentro del marco, así que
   "Juegos" lleva a radio.ministerioavivandoelfuego.com con el panel abierto (#juegos).
   v17 · botón "Juegos": los juegos del ministerio se abren DENTRO de la radio
   (un panel con la web en un marco), con la misma cuenta de la web y la radio
   sonando; desde el panel se pausa o se sigue la radio. "Atrás" lo cierra.
   v16 · "Compartir" manda el enlace propio de la radio
   (radio.ministerioavivandoelfuego.com), no el del ministerio: la radio es una casa
   aparte que lleva al ministerio, no una página del ministerio.
   v15 · el botón "Ministerio" lleva a la bienvenida del ministerio
   (/bienvenida?desde=radio): quién está detrás de la radio y el primer paso.
   v14 · la radio como app: play grande, calidad con nombres claros,
   "A continuación", temporizador para dormir, compartir, un solo
   "Instalar app" y barra del teléfono morada.
   LA MISMA PÁGINA del v8 (fondo morado, visualizador, botones, reproductor,
   modales) — solo cambian LAS LETRAS del logo: en lugar de la geometría 3D
   de Three.js, tipografía monumental (Anton) pintada en FUEGO por un shader
   (la técnica nueva). Las letras arden solas con un soplo que las recorre,
   y si pasas la mano/dedo, arden más donde tocas.
     · Más liviano que v8 (sin Three.js) y más nítido.
     · Audio intocable · Media Session · FPS limitado · pausa en oculto.
   Va en: AzuraCast Admin → Branding → "Custom JS for Public Pages".
   ========================================================================== */
import { dibujarMascara, letrasSVG } from './letras.js';
import { montarCabina } from './cabina.js';
import { montarEscribenos } from './escribenos.js';
import { montarEscucha } from './escucha.js';

(function () {
  'use strict';
  if (window.__afThemeV14) return;
  window.__afThemeV14 = true;
  // La versión que lleva puesta esta página. Al publicar, subirla: así se ponen al día las radios abiertas.
  window.__afVersion = AF_VERSION;

  var CFG = {
    // El botón "Ministerio" abre la bienvenida, que reconoce la llegada desde la radio.
    ministryUrl: 'https://ministerioavivandoelfuego.com/bienvenida?desde=radio',
    // Para compartir: el enlace oficial y propio de la radio (abre esta misma página).
    shareUrl: 'https://radio.ministerioavivandoelfuego.com',
    // Los juegos del ministerio, dentro de la radio (la web reconoce ?incrustado=radio).
    gamesUrl: 'https://ministerioavivandoelfuego.com/juegos?incrustado=radio',
    // La radio oficial: es el mismo sitio que la web, así que la sesión vale dentro del marco.
    // En cualquier otra dirección, "Juegos" lleva aquí con el panel abierto.
    radioUrl: 'https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego',
    officialHost: 'radio.ministerioavivandoelfuego.com',
    // v20 · La web del ministerio, que muestra esta página dentro de /radio, y las páginas suyas
    // que abren "Juegos" y "Ministerio" cuando la radio está ahí dentro.
    webOrigin: 'https://ministerioavivandoelfuego.com',
    webGames: '/juegos',
    webMinistry: '/bienvenida?desde=radio',
    shortcode: 'avivando_el_fuego',
    // v19 · los servidores de la señal, en orden (el de esta página primero; el otro, de respaldo).
    servers: ['https://radio.ministerioavivandoelfuego.com', 'https://40.160.2.176.sslip.io'],
    // La carátula de la radio para «Ahora suena» cuando la canción no trae la suya.
    logo: 'https://radio.ministerioavivandoelfuego.com/static/uploads/avivando_el_fuego/radio-logo-woodfire-20260520.jpg',
    themeColor: '#13062a',
    title: 'Avivando el Fuego Radio · 24/7',
    djPort: 8005,
    station: 'Avivando el Fuego Radio',
    tagline: 'Radio cristiana · Adoración y fuego 24/7',
    word1: 'AVIVANDO', word2: 'EL FUEGO'
  };
  // Solo en el banco de pruebas (dev/preview.html): los juegos de la web local. «localhost» hace
  // de radio oficial y 127.0.0.1 de dirección antigua (otro sitio para el navegador).
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    CFG.gamesUrl = 'http://localhost:5073/juegos?incrustado=radio';
    CFG.radioUrl = 'http://localhost:' + (location.port || '8137') + '/dev/preview.html';
    CFG.officialHost = 'localhost';
    // v20 · la web local que tiene a la radio dentro (en cualquier puerto de localhost)
    CFG.webOrigin = (function () {
      var o = '';
      try { var a = location.ancestorOrigins; if (a && a.length) o = a[0]; } catch (e) {}
      if (!o) { try { o = new URL(document.referrer).origin; } catch (e) {} }
      return /^http:\/\/(([a-z0-9-]+\.)?localhost|127\.0\.0\.1)(:\d+)?$/.test(o) ? o : 'http://localhost:5073';
    })();
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); window.__afInstallPrompt = e;
    var b = document.getElementById('af-cta-install'); if (b) b.classList.add('ready');
  });

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || /[?&]afmobile=1/.test(location.search);
  var FORCE = /[?&]afforce=1/.test(location.search);   // solo dev
  // Páginas de cuenta (entrar, recuperar clave, instalación): sin encabezado de fuego,
  // visualizador ni botón de instalar, para que el formulario quede a la vista.
  var ACCOUNT_PAGE = /^\/(login|forgot|recover|setup|register)(\/|$)/.test(location.pathname);
  if (ACCOUNT_PAGE) document.documentElement.classList.add('af-account');
  var SIN_DATOS = 'Volvemos en un momento';
  // v21 · Siempre en español, tenga el teléfono el idioma que tenga: AzuraCast le pasa el idioma a cada
  // pieza al montarla, y aquí se le cambia antes. La hora, como la usan nuestros oyentes (7:00 p. m.).
  if (!ACCOUNT_PAGE) (function () {
    var montar = window.vueComponent;
    function enEspanol(fn) {
      return typeof fn !== 'function' ? fn : function (donde, datos) {
        try {
          datos.locale = 'es_ES'; datos.localeShort = 'es'; datos.localeWithDashes = 'es-US';
          var r = datos.componentProps && datos.componentProps.player; if (r && !r.offlineText) r.offlineText = SIN_DATOS;
        } catch (e) {}
        return fn.apply(this, arguments);
      };
    }
    try { Object.defineProperty(window, 'vueComponent', { configurable: true, get: function () { return montar; }, set: function (fn) { montar = enEspanol(fn); } }); if (montar) window.vueComponent = montar; } catch (e) {}
  })();

  // v21 · La página para transmitir: la Cabina. Con ?original=1 queda la mesa de AzuraCast tal cual.
  var DJ_PAGE = /^\/public\/[^/]+\/dj\/?$/.test(location.pathname) || /[?&]cabina=1/.test(location.search);
  var DJ_ORIGINAL = DJ_PAGE && /[?&]original=1/.test(location.search);
  var CABINA = DJ_PAGE && !DJ_ORIGINAL;
  // v22 · Cada página pública, a lo suyo: la radio, los trozos para poner en otra web (sin encabezado) y las
  // demás (con el encabezado chico). La programación tiene su hoja en la radio: la página suelta lleva a ella.
  var RESTO = location.pathname.replace(/^\/public\/[^/]+\/?/, '').replace(/\/$/, '');
  var WIDGET = !ACCOUNT_PAGE && /^(embed|history|embed-requests)$/.test(RESTO);
  var SEGUNDA = !ACCOUNT_PAGE && /^(podcasts?|ondemand)(\/|$)/.test(RESTO);
  if (WIDGET) document.documentElement.classList.add('af-widget');
  else if (SEGUNDA) document.documentElement.classList.add('af-segunda');
  else if (!ACCOUNT_PAGE && !DJ_PAGE) document.documentElement.classList.add('af-radio');
  if (RESTO === 'schedule') { location.replace('/public/' + CFG.shortcode + '#programacion'); return; }
  if (CABINA) {
    document.documentElement.classList.add('af-cabina');
    // AzuraCast monta su mesa en #webdj y pide el micrófono al abrir: se le cambia el nombre antes de
    // que la monte, y así el permiso se pide cuando Luis toca «Probar micrófono».
    var apartar = function () { var w = document.getElementById('webdj'); if (w) { w.id = 'webdj-original'; w.hidden = true; } return !!w; };
    if (!apartar()) { var vigia = new MutationObserver(function () { if (apartar()) vigia.disconnect(); }); vigia.observe(document.documentElement, { childList: true, subtree: true }); }
  }
  // Dentro de un marco (la web del ministerio la muestra en ministerioavivandoelfuego.com/radio).
  // v20 · Ahí la radio se ve igual que aquí; solo cambia a dónde llevan algunos botones (en bind()).
  var EMBEDDED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  if (EMBEDDED) document.documentElement.classList.add('af-embedded');
  // Abierta como app instalada: no se ofrece instalarla otra vez. Dentro de un marco no cuenta:
  // si la web está instalada como app, la radio de adentro sigue sin estarlo.
  var STANDALONE = !EMBEDDED && ((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true);
  if (STANDALONE) document.documentElement.classList.add('af-standalone');
  // v20 · ¿Es la web del ministerio la que tiene a la radio dentro? La radio la saluda y la web
  // contesta. Solo si contesta, "Juegos" y "Ministerio" le piden a la web que abra esas páginas
  // (la radio sigue sonando debajo); si no (otra página, o una web sin este cambio), hacen lo suyo.
  var EN_LA_WEB = false, escucha = null, elPase = '';
  if (EMBEDDED) {
    window.addEventListener('message', function (e) {
      if (e.source !== window.parent || e.origin !== CFG.webOrigin) return;
      var d = e.data;
      if (d && d.af === 'web' && d.tipo === 'hola') EN_LA_WEB = true;
      else if (d && d.af === 'web' && d.tipo === 'pase') { elPase = d.pase; if (escucha) escucha.pase(elPase); }   // v36 · de parte de quién se oye
    });
    try { window.parent.postMessage({ af: 'radio', tipo: 'hola' }, CFG.webOrigin); } catch (e) {}
  }
  function irEnLaWeb(ruta) {
    if (!EN_LA_WEB) return false;
    try { window.parent.postMessage({ af: 'radio', tipo: 'ir', ruta: ruta }, CFG.webOrigin); return true; } catch (e) { return false; }
  }
  // Abre una dirección en otra pestaña: desde un marco, sin sacar a nadie de la página de afuera.
  function abrirAparte(url) { try { window.open(url, '_blank', 'noopener'); } catch (e) {} }
  // Barra del teléfono morada (AzuraCast trae azul) y título sin "AzuraCast".
  (function () {
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) { meta = document.createElement('meta'); meta.name = 'theme-color'; document.head.appendChild(meta); }
    meta.content = CFG.themeColor;
    if (!ACCOUNT_PAGE) document.title = DJ_PAGE ? 'Cabina · Avivando el Fuego Radio' : CFG.title;
    // La página está en español: que el teléfono no ofrezca traducirla.
    document.documentElement.lang = 'es';
  })();

  /* ======================================================================
     LAS LETRAS · tipografía en fuego (shader; la palabra es la máscara)
     ====================================================================== */
  var FireText = (function () {
    var canvas, gl, prog, tex, raf = 0, running = false, born = 0, lastDraw = 0;
    var uTime, uTrail, uAspect, uBoost;
    var stage, trail = [], lastMove = 0, boost = 0.75, boostT = 0.75;
    var N = 12, flat = new Float32Array(N * 3);
    var frameMin = 1000 / 30;
    var perdido = false;

    var VERT = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
    var FRAG = [
      'precision highp float;',
      'varying vec2 vUv;',
      'uniform sampler2D uMask;',
      'uniform float uTime;',
      'uniform float uAspect;',
      'uniform float uBoost;',
      'uniform vec3 uTrail[' + N + '];',
      'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
      'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);',
      ' float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),d=hash(i+vec2(1.,1.));',
      ' return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}',
      'float fbm(vec2 p){float v=0.0,a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+1.7;a*=0.5;}return v;}',
      'float M(vec2 uv){return texture2D(uMask,vec2(uv.x,1.0-uv.y)).a;}',
      'void main(){',
      ' vec2 uv=vUv;',
      ' float t=uTime;',
      ' float m=M(uv);',
      // rastro de calor (cursor/dedo) — suma de gaussianas con decaimiento
      ' float th=0.0;',
      ' for(int i=0;i<' + N + ';i++){vec3 p=uTrail[i];vec2 d=(uv-p.xy)*vec2(uAspect,1.0);th+=p.z*exp(-dot(d,d)*120.0);}',
      ' th=clamp(th,0.0,1.6)*uBoost;',
      // turbulencia ascendente
      ' float n=fbm(vec2(uv.x*6.0, uv.y*3.0 - t*1.1));',
      ' float n2=fbm(vec2(uv.x*12.0+7.0, uv.y*6.0 - t*1.9));',
      // las letras arden solas (brasa viva) y más donde pasa la mano
      ' float smolder=m*(0.44+0.18*n2+0.07*sin(t*1.3+uv.x*9.0));',
      ' float ign=m*th*(0.95+0.6*n);',
      // llamas: la máscara muestreada desde abajo asciende con el calor
      ' float up=(0.06+th*0.16)*n + 0.02*n2;',
      ' float lick=M(uv+vec2((n-0.5)*0.05,-up));',
      ' float lick2=M(uv+vec2((n2-0.5)*0.09,-up*1.9));',
      ' float fl=(lick*0.85+lick2*0.38)*n*(0.30+th*1.1);',
      ' float cloud=th*0.20*n;',
      ' float heat=clamp(smolder+ign+fl+cloud,0.0,1.55);',
      // rampa para fondo morado: granate → rojo → naranja → oro → blanco
      ' vec3 col=vec3(0.0);',
      ' col=mix(col,vec3(0.30,0.02,0.02),smoothstep(0.03,0.19,heat));',
      ' col=mix(col,vec3(0.82,0.11,0.01),smoothstep(0.16,0.42,heat));',
      ' col=mix(col,vec3(1.0,0.36,0.02),smoothstep(0.38,0.66,heat));',
      ' col=mix(col,vec3(1.0,0.71,0.16),smoothstep(0.62,0.94,heat));',
      ' col=mix(col,vec3(1.0,0.97,0.83),smoothstep(0.94,1.30,heat));',
      // chispas ascendentes
      ' float sp=step(0.9955,hash(floor(vec2(uv.x*130.0,(uv.y - t*0.5)*80.0))))*smoothstep(0.10,0.5,heat);',
      ' col+=sp*vec3(1.0,0.8,0.42)*0.9;',
      ' float alpha=clamp(heat*1.6+sp,0.0,1.0);',
      ' gl_FragColor=vec4(col,alpha);',
      '}'
    ].join('\n');

    function compile(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn('[af13]', gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    // Todo lo que vive en la tarjeta gráfica: se prepara al empezar y otra vez si el teléfono lo soltó.
    function preparar() {
      var vs = compile(gl.VERTEX_SHADER, VERT), fs = compile(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) return false;
      prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      var aPos = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      uTime = gl.getUniformLocation(prog, 'uTime');
      uTrail = gl.getUniformLocation(prog, 'uTrail');
      uAspect = gl.getUniformLocation(prog, 'uAspect');
      uBoost = gl.getUniformLocation(prog, 'uBoost');
      tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dibujarMascara());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(gl.getUniformLocation(prog, 'uMask'), 0);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      return true;
    }
    function init(mount) {
      stage = mount;
      canvas = document.createElement('canvas'); canvas.id = 'af-firetext-canvas';
      gl = canvas.getContext('webgl', { premultipliedAlpha: false, alpha: true, antialias: true });
      if (!gl || !preparar()) { gl = null; return false; }
      mount.appendChild(canvas);
      resize(); window.addEventListener('resize', resize, { passive: true });
      // El teléfono puede soltar la tarjeta gráfica (memoria, pestaña dormida): quedan las letras
      // dibujadas y, cuando la devuelve, vuelve el fuego.
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); perdido = true; pause(); stage.classList.remove('af-arde'); });
      canvas.addEventListener('webglcontextrestored', function () { perdido = false; if (!preparar()) return; resize(); if (reduceMotion) still(); else if (!document.hidden) play(); });
      function feed(cx, cy) {
        var r = stage.getBoundingClientRect();
        var x = (cx - r.left) / r.width, y = 1 - (cy - r.top) / r.height;
        if (x < -0.1 || x > 1.1 || y < -0.1 || y > 1.1) return;
        trail.unshift({ x: x, y: y, s: 1.0 });
        if (trail.length > N) trail.length = N;
        lastMove = performance.now();
      }
      window.addEventListener('pointermove', function (e) { feed(e.clientX, e.clientY); }, { passive: true });
      window.addEventListener('touchmove', function (e) { var t0 = e.touches[0]; if (t0) feed(t0.clientX, t0.clientY); }, { passive: true });
      return true;
    }
    function resize() {
      if (!canvas) return;
      // en teléfono la nitidez manda: respetamos el pixel ratio real (tope 3)
      var dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 3 : 2);
      var w = canvas.clientWidth || 700, h = canvas.clientHeight || 350;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (uAspect) { gl.useProgram(prog); gl.uniform1f(uAspect, w / h); }
    }
    function frame(now) {
      if (!running) return;
      if (FORCE) raf = setTimeout(function () { frame(performance.now()); }, 50);
      else raf = requestAnimationFrame(frame);
      if (!FORCE && now - lastDraw < frameMin) return;
      lastDraw = now;
      if (!born) born = now;
      var t = (now - born) / 1000;
      boost += (boostT - boost) * 0.06;
      // soplo fantasma: el fuego respira solo si nadie toca (y en móvil)
      if (now - lastMove > 2200) {
        trail.unshift({ x: 0.5 + 0.38 * Math.sin(t * 0.5), y: 0.62 + 0.18 * Math.sin(t * 0.33 + 1.7), s: 0.6 });
        if (trail.length > N) trail.length = N;
      }
      for (var i = 0; i < N; i++) {
        var p = trail[i];
        if (p) { p.s *= 0.945; flat[i * 3] = p.x; flat[i * 3 + 1] = p.y; flat[i * 3 + 2] = p.s; }
        else { flat[i * 3 + 2] = 0; }
      }
      gl.uniform1f(uTime, t);
      gl.uniform1f(uBoost, boost);
      gl.uniform3fv(uTrail, flat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      stage.classList.add('af-arde');
    }
    function play() { if (running || !gl || perdido) return; running = true; lastDraw = 0; if (FORCE) raf = setTimeout(function () { frame(performance.now()); }, 30); else raf = requestAnimationFrame(frame); }
    function pause() { if (FORCE) return; running = false; if (raf) { cancelAnimationFrame(raf); clearTimeout(raf); } raf = 0; }
    function still() { if (!gl || perdido) return; gl.uniform1f(uTime, 6.0); gl.uniform1f(uBoost, 0.9); flat[0] = 0.5; flat[1] = 0.6; flat[2] = 0.9; gl.uniform3fv(uTrail, flat); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); stage.classList.add('af-arde'); }
    return {
      mount: function (el) {
        // Las letras gruesas están desde el primer instante; el fuego se enciende encima.
        el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'Avivando el Fuego');
        el.innerHTML = letrasSVG('grande');
        var bien = false; try { bien = init(el); } catch (e) {}
        if (!bien) return;
        if (reduceMotion) still(); else play();
      },
      play: function () { if (!reduceMotion) play(); },
      pause: pause,
      setIntensity: function (v) { boostT = 0.55 + Math.max(0, Math.min(1, v)) * 0.75; }
    };
  })();

  /* ======================================================================
     VISUALIZADOR sintético (jamás toca el audio) — igual que v8
     ====================================================================== */
  var Viz = (function () {
    var BARS = 28, bars = [], wrap, raf = 0, running = false, synthT = 0;
    function build(mount) { wrap = document.createElement('div'); wrap.id = 'af-viz'; for (var i = 0; i < BARS; i++) { var b = document.createElement('span'); b.className = 'af-viz-bar'; wrap.appendChild(b); bars.push(b); } mount.appendChild(wrap); }
    function tick() {
      if (!running) return; var sum = 0;
      synthT += 0.06;
      for (var i = 0; i < BARS; i++) { var s = 0.45 + 0.4 * Math.sin(synthT + i * 0.5) * Math.sin(synthT * 0.7 + i); s = 0.15 + Math.abs(s) * 0.85; bars[i].style.transform = 'scaleY(' + s.toFixed(3) + ')'; sum += s; }
      FireText.setIntensity(sum / BARS || 0);
      if (FORCE) raf = setTimeout(tick, 90); else raf = requestAnimationFrame(tick);
    }
    return { mount: function (el) { build(el); }, play: function () { if (running) return; running = true; tick(); }, pause: function () { if (FORCE) return; running = false; if (raf) { cancelAnimationFrame(raf); clearTimeout(raf); } raf = 0; } };
  })();

  /* ======================================================================
     DOM — idéntico al v8 (la página que te gusta)
     ====================================================================== */
  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

  var ICON_FLAME = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2c1 3 4 5.5 4 9.5a4 4 0 0 1-8 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 0-8z"/></svg>';
  var ICON_SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>';
  var ICON_DOWNLOAD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12"/><path d="M8 12l4 4 4-4"/><path d="M5 20h14"/></svg>';
  var ICON_GAMES = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="13.5" r="1"/></svg>';
  var ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  var HERO_HTML =
    '<header id="af-hero">' +
      '<span id="af-live" role="status"><i></i><b>AL AIRE · 24/7</b></span>' +
      '<div id="af-firetext"></div>' +
      '<p id="af-tagline">' + CFG.tagline.replace(/ 24\/7$/, '') + '</p>' +
      '<p id="af-envivo" hidden></p>' +
      '<div id="af-viz-mount"></div>' +
      '<div id="af-hero-actions">' +
        '<button id="af-cta-games" type="button">' + ICON_GAMES + '<span>Juegos</span></button>' +
        '<a id="af-cta-ministry" href="' + CFG.ministryUrl + '" target="_blank" rel="noopener">' + ICON_FLAME + '<span>Ministerio</span></a>' +
        '<button id="af-cta-share" type="button">' + ICON_SHARE + '<span>Compartir</span></button>' +
        '<button id="af-cta-install" type="button">' + ICON_DOWNLOAD + '<span>Instalar app</span></button>' +
      '</div>' +
    '</header>';

  var MODAL_NP =
    '<div id="af-np" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-np">&times;</button>' +
      '<span class="af-np-live"><i></i><b>AL AIRE</b></span>' +
      '<img id="af-np-art" alt=""/><h3 id="af-np-title">—</h3><p id="af-np-artist"></p>' +
      '<div id="af-np-grid">' +
        '<div><span>Estación</span><b>' + CFG.station + '</b></div>' +
        '<div><span>Señal</span><b class="af-on">Transmitiendo 24/7</b></div>' +
      '</div>' +
    '</div></div>';

  var MODAL_INSTALL =
    '<div id="af-inst" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-inst">&times;</button>' +
      '<h3>Llévate la radio como app</h3><p class="af-muted">Sin tienda, sin descargas pesadas. Queda como una app más en tu pantalla.</p>' +
      '<div id="af-tabs"><button class="af-tab" data-tab="ios">iPhone</button><button class="af-tab" data-tab="android">Android</button><button class="af-tab" data-tab="desktop">PC</button></div>' +
      '<div class="af-pane" data-pane="ios"><ol><li>Abre esta página en <strong>Safari</strong>.</li><li>Toca <strong>Compartir</strong> (cuadro con flecha ↑).</li><li>Elige <strong>Añadir a pantalla de inicio</strong>.</li><li>Toca <strong>Añadir</strong>.</li></ol></div>' +
      '<div class="af-pane" data-pane="android"><ol><li>Abre esta página en <strong>Chrome</strong>.</li><li>Menú <strong>⋮</strong> arriba a la derecha.</li><li><strong>Instalar app</strong> / Añadir a pantalla principal.</li><li>Confirma con <strong>Instalar</strong>.</li></ol></div>' +
      '<div class="af-pane" data-pane="desktop"><ol><li>Mira la <strong>barra de direcciones</strong>.</li><li>Icono <strong>Instalar</strong> (monitor con flecha).</li><li>O menú <strong>⋮ → Instalar</strong>.</li><li>Confirma.</li></ol></div>' +
    '</div></div>';

  // Temporizador para dormir (v14).
  var MODAL_TIMER =
    '<div id="af-timer" class="af-overlay"><div class="af-sheet"><button class="af-x" data-close="af-timer" aria-label="Cerrar">&times;</button>' +
      '<h3>Apagar la radio en…</h3><p class="af-muted">Para dormirte escuchando: la radio se apaga sola.</p>' +
      '<div id="af-timer-opts">' +
        '<button class="af-opt" type="button" data-min="15">15 min</button>' +
        '<button class="af-opt" type="button" data-min="30">30 min</button>' +
        '<button class="af-opt" type="button" data-min="60">1 hora</button>' +
        '<button class="af-opt" type="button" data-min="90">1 h 30</button>' +
      '</div>' +
      '<button id="af-timer-cancel" type="button" hidden>Quitar el temporizador</button>' +
    '</div></div>';

  var TOAST_HTML = '<div id="af-toast" role="status" aria-live="polite"></div>';

  // v17 · El panel de los juegos (el marco con la web se crea la primera vez que se abre).
  var GAMES_HTML =
    '<section id="af-games" role="dialog" aria-modal="true" aria-label="Juegos del ministerio" hidden>' +
      '<div id="af-games-bar">' +
        '<button id="af-games-play" type="button" aria-label="Pausar o seguir la radio"><i></i></button>' +
        '<p id="af-games-np"><span>La radio sigue sonando</span><b></b></p>' +
        '<a id="af-games-ministry" href="' + CFG.ministryUrl + '" target="_blank" rel="noopener">' + ICON_FLAME + '<span>Ministerio</span></a>' +
        '<button id="af-games-x" type="button" aria-label="Volver a la radio">&times;</button>' +
      '</div>' +
      '<div id="af-games-frame"></div>' +
    '</section>';

  /* ======================================================================
     v19 · LA RADIO QUE NO SE RINDE
     Regla central (la misma de la app): mientras el oyente QUIERE escuchar (tocó play y
     no tocó pausa), la radio no se rinde. Todo suena en UN solo <audio> que se crea con el
     primer toque y vive toda la visita: así el iPhone lo deja volver a sonar solo, aunque la
     pantalla esté bloqueada o se escuche en el carro. Cada reconexión va al directo (nunca
     audio viejo) y alterna entre el servidor de esta página y el de respaldo.
     Los botones de AzuraCast (play, calidad, volumen y silencio) mandan aquí: su propio
     <audio> nunca se usa.
     ====================================================================== */
  var Radio = (function () {
    var ESPERAS = [1000, 2000, 4000, 8000, 15000, 30000];  // la última se repite sin límite
    var SIN_AVANCE = 12000;       // la señal congelada más de esto se da por perdida
    var CONEXION_MAXIMA = 15000;  // un intento que no suena en este tiempo se da por fallido
    var ESTABLE = 20000;          // sonando sin cortes este tiempo, la cuenta de intentos vuelve a 0
    // v23 · La misma señal en tres formas. Edge 159 (dic-2026) recibe el MP3 en directo y nunca lo empieza: si a este
    // navegador le llegan datos y no los entiende, la radio pasa sola a la siguiente forma, y lo recuerda.
    var OYE = '/listen/' + CFG.shortcode + '/', HLS = '/hls/' + CFG.shortcode + '/';
    var FORMAS = {
      normal: [['mp3', OYE + 'radio.mp3'], ['hls', HLS + 'aac_hifi.m3u8'], ['aac', OYE + 'ligero.aac']],
      ligero: [['aac', OYE + 'ligero.aac'], ['hls', HLS + 'aac_lofi.m3u8'], ['mp3', OYE + 'radio.mp3']]
    };
    // Datos que llegan este tiempo sin que el navegador los entienda. En el teléfono, más: con poca señal tarda sin estar mal.
    var SIN_ENTENDER = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) || navigator.maxTouchPoints > 1 ? 7000 : 2500;
    var noSirven = {}, entiendeT = 0;   // 2 = no la entiende (se recuerda) · 1 = falló ahora mismo (se vuelve a probar)
    (function () {
      try { var g = JSON.parse(localStorage.getItem('af:senal') || 'null'); if (g && g.ua === navigator.userAgent) g.no.forEach(function (f) { noSirven[f] = 2; }); } catch (e) {}
      if (/\bEdg\/159\./.test(navigator.userAgent)) noSirven.mp3 = 2;   // ya se sabe: ni intentarlo
    })();
    var audio = null, quiere = false, estado = 'idle', intento = 0, indice = 0;
    var reintentoT = 0, plazoT = 0, estableT = 0, vigiaT = 0;
    var ultimoAvance = 0, ultimaPosicion = -1, pausaPropiaHasta = 0;
    var calidad = calidadGuardada();
    var avisos = [];

    function calidadGuardada() {
      try { var g = localStorage.getItem('af:calidad'); if (g === 'normal' || g === 'ligero') return g; } catch (e) {}
      // Sin elección: poca señal o «ahorro de datos» en el teléfono → la ligera.
      var c = navigator.connection;
      if (c && (c.saveData || /(^|-)(2g|3g)$/.test(String(c.effectiveType || '')))) return 'ligero';
      return 'normal';
    }
    function servidores() {
      var lista = [], todos = [/^https:/.test(location.protocol) && location.hostname !== 'localhost' ? location.origin : null].concat(CFG.servers);
      for (var i = 0; i < todos.length; i++) if (todos[i] && lista.indexOf(todos[i]) < 0) lista.push(todos[i]);
      return lista;
    }
    /** La primera forma de la señal que le sirve a este navegador. */
    function forma() {
      var l = FORMAS[calidad];
      for (var i = 0; i < l.length; i++) if (!noSirven[l[i][0]]) return l[i];
      noSirven = {}; return l[0];
    }
    /** Esta forma no suena aquí: a la siguiente, sin esperar. Si no queda ninguna, cuenta como un corte. */
    function otraForma(cuanto) {
      if (!quiere) return;
      noSirven[forma()[0]] = cuanto;
      for (var i = 0, l = FORMAS[calidad]; i < l.length; i++) if (!noSirven[l[i][0]]) { conectar(); return; }
      fallo();
    }
    function direccion() {
      var s = servidores(), f = forma(), base = s[indice % s.length] + f[1];
      // HLS va con la dirección limpia: con un añadido, la emisora no cuenta a ese oyente. Su lista nunca se guarda.
      if (f[0] === 'hls') return base;
      // Una dirección nueva en cada conexión: el navegador no puede usar lo guardado (siempre al directo).
      return base + '?af=' + Date.now();
    }
    function poner(nuevo) { if (estado === nuevo) return; estado = nuevo; avisar(); }
    function avisar() { for (var i = 0; i < avisos.length; i++) { try { avisos[i](estado); } catch (e) {} } }
    function espera() { return ESPERAS[Math.min(Math.max(intento, 1) - 1, ESPERAS.length - 1)]; }

    function crearAudio() {
      if (audio) return audio;
      audio = new Audio();
      audio.preload = 'none';
      audio.setAttribute('playsinline', '');
      audio.addEventListener('playing', alSonar);
      audio.addEventListener('timeupdate', alAvanzar);
      audio.addEventListener('waiting', alEsperar);
      audio.addEventListener('stalled', alEsperar);
      audio.addEventListener('progress', function () {
        if (!entiendeT && audio.readyState === 0) entiendeT = setTimeout(function () { if (audio.readyState === 0) otraForma(2); }, SIN_ENTENDER);
      });
      audio.addEventListener('error', function () {
        if (!audio.getAttribute('src')) return;
        if (quiere && forma()[0] === 'hls') otraForma(1); else fallo();
      });
      // Un directo no termina: si «terminó», se cortó la conexión.
      audio.addEventListener('ended', function () { fallo(); });
      audio.addEventListener('pause', alPausar);
      aplicarVolumen();
      return audio;
    }

    function conectar() {
      clearTimeout(reintentoT); clearTimeout(plazoT); clearTimeout(entiendeT); reintentoT = entiendeT = 0;
      if (!quiere) return;
      crearAudio();
      if (navigator.onLine === false) { poner('offline'); return; }
      poner(intento ? 'reconnecting' : 'connecting');
      pausaPropiaHasta = Date.now() + 1500;
      try { audio.pause(); } catch (e) {}
      audio.src = direccion();
      ultimoAvance = Date.now(); ultimaPosicion = -1;
      var p = null;
      try { p = audio.play(); } catch (e) {}
      if (p && p.catch) p.catch(function (err) {
        if (!quiere) return;
        var nombre = err && err.name;
        if (nombre === 'AbortError') return;          // otro intento la reemplazó
        if (nombre === 'NotAllowedError') { poner('tap'); return; }  // el navegador pide un toque
        fallo();
      });
      plazoT = setTimeout(fallo, CONEXION_MAXIMA);
      vigilar();
    }

    function alSonar() {
      clearTimeout(plazoT);
      ultimoAvance = Date.now();
      poner('playing');
      recordarForma();
      clearTimeout(estableT);
      if (intento) estableT = setTimeout(function () { intento = 0; avisar(); }, ESTABLE);
    }
    function recordarForma() {
      var no = []; for (var f in noSirven) if (noSirven[f] === 2) no.push(f);
      try { if (no.length) localStorage.setItem('af:senal', JSON.stringify({ ua: navigator.userAgent, no: no })); } catch (e) {}
    }
    function alAvanzar() {
      var t = audio.currentTime;
      if (t === ultimaPosicion) return;
      ultimaPosicion = t; ultimoAvance = Date.now();
      if (quiere && (estado === 'buffering' || estado === 'reconnecting' || estado === 'connecting') && !audio.paused) poner('playing');
    }
    // Un tropiezo de un instante no se anuncia: solo si dura.
    var esperaT = 0;
    function alEsperar() {
      if (esperaT || !quiere || estado !== 'playing' || audio.readyState > 2) return;
      esperaT = setTimeout(function () { esperaT = 0; if (quiere && estado === 'playing' && audio.readyState < 3) poner('buffering'); }, 450);
    }
    function vigilar() {
      clearInterval(vigiaT);
      vigiaT = setInterval(function () {
        if (!quiere) { clearInterval(vigiaT); vigiaT = 0; return; }
        if ((estado === 'playing' || estado === 'buffering') && Date.now() - ultimoAvance > SIN_AVANCE) fallo();
      }, 2000);
    }

    /** La señal se perdió: se vuelve a conectar sola, con esperas crecientes y alternando servidores. */
    function fallo() {
      if (!quiere) return;
      if (estado === 'reconnecting' && reintentoT) return;  // un fallo = un intento, aunque llegue avisado dos veces
      clearTimeout(plazoT); clearTimeout(estableT); clearTimeout(entiendeT);
      for (var f in noSirven) if (noSirven[f] === 1) delete noSirven[f];
      intento++; indice++;
      if (navigator.onLine === false) { poner('offline'); return; }  // al volver internet conecta enseguida
      poner('reconnecting');
      reintentoT = setTimeout(conectar, espera());
    }

    /** Una llamada, Siri o un aviso pausó la radio (no fue el oyente): sigue sola en cuanto se pueda. */
    function alPausar() {
      if (!quiere || Date.now() < pausaPropiaHasta) return;
      if (estado === 'reconnecting' && reintentoT) return;
      clearTimeout(plazoT);
      intento++;
      poner('reconnecting');
      reintentoT = setTimeout(conectar, intento <= 1 ? 1500 : espera());
    }

    function play() {
      quiere = true; intento = 0; indice = 0;
      crearAudio();
      conectar();     // dentro del toque del oyente: desde ahora este <audio> puede volver a sonar solo
      if (!prestada) { Sesion.manejar(); Sesion.actualizar(); }
    }
    function pause() {
      quiere = false;
      clearTimeout(reintentoT); clearTimeout(plazoT); clearTimeout(estableT); clearTimeout(entiendeT); clearInterval(vigiaT);
      reintentoT = plazoT = estableT = vigiaT = 0;
      if (audio) {
        pausaPropiaHasta = Date.now() + 1500;
        try { audio.pause(); } catch (e) {}
        // Un directo pausado se suelta: al volver, se conecta al directo (nunca audio viejo) y no gasta datos.
        audio.removeAttribute('src');
        try { audio.load(); } catch (e) {}
      }
      poner(audio ? 'paused' : 'idle');
    }
    function toggle() { if (quiere && estado !== 'tap') pause(); else play(); }

    function ponerCalidad(nueva) {
      if (nueva !== 'normal' && nueva !== 'ligero') return;
      try { localStorage.setItem('af:calidad', nueva); } catch (e) {}
      if (nueva === calidad) return;
      calidad = nueva; indice = 0;
      if (quiere) { intento = 0; conectar(); }  // salta a la otra señal ya
      avisar();
    }

    /** El volumen y el silencio son los de los controles de AzuraCast. */
    function aplicarVolumen() {
      if (!audio || prestada) return;
      var r = document.querySelector('.radio-control-volume-slider input[type="range"]');
      if (r) { var v = Number(r.value) / (Number(r.max) || 100); if (isFinite(v)) audio.volume = Math.max(0, Math.min(1, v)); }
      var m = document.querySelector('.radio-control-volume button');
      if (m) { var l = String(m.getAttribute('aria-label') || m.getAttribute('title') || '').toLowerCase(); audio.muted = !!l && !/^(silenciar|mute)/.test(l); }
    }

    function cerrarMenu(desde) {
      var caja = desde.closest && desde.closest('.dropdown'); if (!caja) return;
      var t = caja.querySelector('.dropdown-toggle'), m = caja.querySelector('.dropdown-menu');
      if (t) { t.classList.remove('show'); t.setAttribute('aria-expanded', 'false'); }
      if (m) m.classList.remove('show');
    }

    var TEXTOS = {
      connecting: 'Conectando con la radio…',
      buffering: 'Cargando la señal…',
      offline: 'Sin internet · vuelve a sonar sola cuando regrese la señal',
      tap: 'Toca ▶ para seguir escuchando'
    };
    /** El botón de play, el aviso de estado y la calidad elegida, a la vista. */
    function pintar() {
      var html = document.documentElement, sonando = quiere && estado !== 'tap';
      html.classList.toggle('af-sonando', sonando);
      html.classList.toggle('af-ocupado', sonando && estado !== 'playing');
      var b = document.querySelector('.radio-control-play-button');
      if (b) {
        var etiqueta = sonando ? 'Pausar la radio' : 'Escuchar la radio';
        var dice = !sonando ? 'Escuchar' : estado === 'playing' ? 'Detener' : estado === 'offline' ? 'Sin internet' : estado === 'reconnecting' ? 'Volviendo…' : 'Conectando…';
        if (b.getAttribute('data-af') !== dice) b.setAttribute('data-af', dice);
        if (b.getAttribute('aria-label') !== etiqueta) { b.setAttribute('aria-label', etiqueta); b.setAttribute('title', etiqueta); }
      }
      var caja = document.getElementById('af-estado');
      var controles = document.querySelector('.radio-controls');
      if (!caja && controles) { caja = el('<p id="af-estado" role="status" aria-live="polite" hidden></p>'); controles.insertAdjacentElement('afterend', caja); }
      if (caja) {
        var texto = !quiere ? '' : estado === 'reconnecting'
          ? (intento > 2 ? 'Se cortó la señal · reconectando sola (intento ' + intento + ')…' : 'Se cortó la señal · volviendo a conectar…')
          : (TEXTOS[estado] || '');
        if (caja.textContent !== texto) caja.textContent = texto;
        caja.hidden = !texto;
      }
      // La calidad elegida en el botón de la lista (AzuraCast vuelve a pintar el suyo).
      var t = document.querySelector('.radio-control-select-stream .dropdown-toggle');
      if (t && t.firstChild && t.firstChild.nodeType === 3) {
        var nombre = calidad === 'ligero' ? 'Ahorra datos' : 'Calidad normal';
        if (t.firstChild.nodeValue !== nombre) t.firstChild.nodeValue = nombre;
      }
    }

    function instalar() {
      // Fase de captura: los botones de AzuraCast nunca llegan a su reproductor.
      document.addEventListener('click', function (e) {
        var t = e.target;
        if (!t || !t.closest) return;
        if (t.closest('.radio-control-play-button')) { e.preventDefault(); e.stopImmediatePropagation(); toggle(); return; }
        var item = t.closest('.radio-control-select-stream .dropdown-item');
        if (item) {
          e.preventDefault(); e.stopImmediatePropagation();
          ponerCalidad(/ahorra|ligero|64\s?kbps|\.aac/i.test(item.textContent || '') ? 'ligero' : 'normal');
          cerrarMenu(item); pintar();
          return;
        }
        if (t.closest('.radio-control-volume button')) setTimeout(aplicarVolumen, 0);
      }, true);
      document.addEventListener('input', function (e) { if (e.target && e.target.closest && e.target.closest('.radio-control-volume-slider')) aplicarVolumen(); }, true);
      seguir();
      avisos.push(function () { pintar(); Sesion.actualizar(); });
    }
    function seguir() {
      // Volvió internet: se conecta ya, sin esperar el resto de la espera.
      window.addEventListener('online', function () { if (quiere && estado !== 'playing') { intento = Math.max(intento, 1); conectar(); } });
      window.addEventListener('offline', function () { if (quiere && estado !== 'playing') { clearTimeout(reintentoT); reintentoT = 0; poner('offline'); } });
      // El oyente vuelve a la radio: si debía sonar y no suena, conecta de inmediato.
      function alVolver() {
        if (document.hidden || !quiere) return;
        if (estado === 'reconnecting' || estado === 'offline' || (audio && audio.paused && estado !== 'tap') ||
            ((estado === 'playing' || estado === 'buffering') && Date.now() - ultimoAvance > SIN_AVANCE)) { intento = Math.max(intento, 1); conectar(); }
      }
      document.addEventListener('visibilitychange', alVolver);
      window.addEventListener('pageshow', alVolver);
      window.addEventListener('focus', alVolver);
    }
    /** v39 · La Cabina oye la radio con este mismo motor. El botón, el volumen y la pantalla bloqueada los lleva ella (oir.js). */
    var prestada = false;
    function prestar(alCambiar) {
      prestada = true; seguir(); avisos.push(alCambiar);
      return { play: play, pause: pause, audio: crearAudio, sonando: function () { return quiere && estado !== 'tap'; }, estado: function () { return estado; } };
    }

    return {
      instalar: instalar, prestar: prestar, play: play, pause: pause, toggle: toggle, pintar: pintar, ponerCalidad: ponerCalidad,
      estado: function () { return estado; },
      sonando: function () { return quiere && estado !== 'tap'; },
      calidad: function () { return calidad; },
      // Solo para revisar desde la consola (y las pruebas del tema).
      _audio: function () { return audio; },
      _intento: function () { return intento; },
      _forma: function () { return forma()[0]; }
    };
  })();

  /* ======================================================================
     v19 · «AHORA SUENA» EN LA PANTALLA BLOQUEADA Y EN CARPLAY
     La canción, el artista y la carátula van desde el primer segundo (antes esperaban un
     reloj de 4 s que el iPhone congela con la pantalla apagada) y se renuevan con cada
     canción. Play, pausa y stop del carro, los audífonos o el volante mandan a la radio.
     ====================================================================== */
  // Los títulos que llegan de YouTube traen ruido: «|Kairos Live| Video Oficial |».
  function limpiarTitulo(texto) {
    return String(texto || '')
      .replace(/\|/g, ' ')
      .replace(/[([]?\s*(video\s*oficial|official\s*(music\s*)?video|videoclip|lyric\s*video|v[ií]deo\s*l[ií]rico|con\s*letra|letra|audio\s*oficial|official\s*audio|hd|4k)\s*[)\]]?/gi, ' ')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[\s\-–—·]+|[\s\-–—·]+$/g, '')
      .trim();
  }
  var Sesion = (function () {
    var ms = 'mediaSession' in navigator ? navigator.mediaSession : null;
    var ultima = '', desdeApi = null, consultaT = 0;
    function manejar() {
      if (!ms) return;
      function h(accion, fn) { try { ms.setActionHandler(accion, fn); } catch (e) {} }
      h('play', function () { Radio.play(); });
      h('pause', function () { Radio.pause(); });
      h('stop', function () { Radio.pause(); });
      // Es un directo: no hay adelantar, retroceder ni canción anterior o siguiente.
      ['seekbackward', 'seekforward', 'seekto', 'previoustrack', 'nexttrack'].forEach(function (a) { h(a, null); });
    }
    function lo() {
      var d = readNP();
      if (desdeApi && (!d.title || desdeApi.at > Date.now() - 30000)) d = { title: desdeApi.title || d.title, artist: desdeApi.artist || d.artist, art: desdeApi.art || d.art };
      return d;
    }
    function actualizar() {
      if (!ms) return;
      var d = lo();
      var titulo = limpiarTitulo(d.title) || CFG.station;
      var artista = limpiarTitulo(d.artist) || (d.title ? CFG.station : CFG.tagline);
      var arte = d.art || CFG.logo;
      var clave = titulo + '|' + artista + '|' + arte;
      // AzuraCast vuelve a escribir «Ahora suena» con cada dato que le llega (el título en bruto, sin artista
      // de respaldo y una sola carátula): si lo que hay no es lo nuestro, se repone al instante.
      var actual = ms.metadata;
      var nuestro = !!actual && actual.title === titulo && actual.artist === artista && !!actual.artwork && actual.artwork.length === 6;
      if ((clave !== ultima || !nuestro) && typeof window.MediaMetadata === 'function') {
        try {
          ms.metadata = new window.MediaMetadata({
            title: titulo, artist: artista, album: CFG.station,
            artwork: [96, 128, 192, 256, 384, 512].map(function (s) { return { src: arte, sizes: s + 'x' + s }; })
          });
          ultima = clave;
        } catch (e) {}
      }
      try { ms.playbackState = Radio.sonando() ? 'playing' : (Radio.estado() === 'idle' ? 'none' : 'paused'); } catch (e) {}
      // Mientras suena, la canción se pregunta también al servidor (la página puede estar dormida).
      clearTimeout(consultaT);
      if (Radio.sonando()) consultaT = setTimeout(consultar, 20000);
    }
    function consultar() {
      if (!window.fetch || !Radio.sonando()) return;
      fetch('/api/nowplaying/' + CFG.shortcode, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
        var s = d && d.now_playing && d.now_playing.song;
        if (s) desdeApi = { title: s.title || s.text || '', artist: s.artist || '', art: s.art || '', at: Date.now() };
      }).catch(function () {}).then(actualizar);
    }
    return { manejar: manejar, actualizar: actualizar, consultar: consultar };
  })();

  if (!ACCOUNT_PAGE && !DJ_PAGE) Radio.instalar();
  // Para revisar desde la consola: __afRadio.estado(), __afRadio._audio()…
  window.__afRadio = Radio;

  function detectPlatform() { var u = navigator.userAgent; if (/iPhone|iPad|iPod/i.test(u)) return 'ios'; if (/Android/i.test(u)) return 'android'; return 'desktop'; }

  /* ======================================================================
     v22 · LA PROGRAMACIÓN, clara y a la hora de quien la mira
     Sale de la programación pública de la emisora: los bloques seguidos con lo mismo se juntan.
     ====================================================================== */
  var ICON_CAL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/></svg>';
  var Programa = (function () {
    var hecha = 0;
    // Las listas de la emisora se llaman como le sirven a quien la administra: aquí, como se le dicen al oyente.
    function nombre(x) {
      var n = String(x.title || x.name || '').trim();
      if (x.type === 'streamer') return /@/.test(n) || !n ? 'Programa en vivo' : n;
      if (/^pr[eé]dicas programadas/i.test(n)) return 'Prédicas';   // solo las listas de siempre: un programa grabado sale con su propio nombre
      if (/^adoraci[oó]n (y ministraci[oó]n|profunda)/i.test(n)) return 'Adoración y ministración';
      if (/^alabanza y coros/i.test(n)) return 'Alabanza y coros';
      return n;
    }
    function hora(ms) { return new Date(ms).toLocaleTimeString('es-US', { hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace(/\u202f/g, ' '); }
    function dia(ms) {
      var d = new Date(ms), h = new Date(), m = new Date(Date.now() + 86400000);
      return d.toDateString() === h.toDateString() ? 'Hoy' : d.toDateString() === m.toDateString() ? 'Mañana' : d.toLocaleDateString('es-US', { weekday: 'long' }).replace(/^./, function (c) { return c.toUpperCase(); });
    }
    function bloques(l) {
      var b = [];
      l.slice().sort(function (x, y) { return x.start_timestamp - y.start_timestamp; }).forEach(function (x) {
        var a = x.start_timestamp * 1000, f = Math.ceil(x.end_timestamp / 300) * 300000, n = nombre(x), u = b[b.length - 1];   // terminan en :59
        if (u && u.n === n && a <= u.f + 60000) { u.f = Math.max(u.f, f); return; }
        b.push({ n: n, a: a, f: f, vivo: x.type === 'streamer' });
      });
      return b;
    }
    function pintarLista(l) {
      var ol = document.getElementById('af-prog-lista'), ahora = Date.now(), ultimo = ''; if (!ol) return; ol.textContent = '';
      bloques(l).filter(function (x) { return x.f > ahora; }).forEach(function (x) {
        var va = x.a <= ahora + 60000, d = va ? 'Ahora' : dia(x.a);
        if (d !== ultimo) { var c = document.createElement('li'); c.className = 'af-dia'; c.textContent = d; ol.appendChild(c); ultimo = d; }
        var li = document.createElement('li'), t = document.createElement('b'), h = document.createElement('span');
        li.className = 'af-bloque' + (va ? ' on' : '') + (x.vivo ? ' vivo' : ''); t.textContent = x.n; h.textContent = (va ? 'Hasta las ' : hora(x.a) + ' a ') + hora(x.f); li.appendChild(t); li.appendChild(h);
        if (va) { var r = document.createElement('i'); r.style.width = Math.min(100, Math.max(3, (ahora - x.a) / (x.f - x.a) * 100)) + '%'; li.appendChild(r); }
        ol.appendChild(li);
      });
      if (!ol.children.length) aviso('Música cristiana las 24 horas.');
    }
    function aviso(t) { var ol = document.getElementById('af-prog-lista'); if (!ol) return; ol.textContent = ''; var li = document.createElement('li'); li.className = 'af-dia'; li.textContent = t; ol.appendChild(li); }
    function abrir() {
      openOverlay('af-prog');
      if (Date.now() - hecha < 60000) return;
      if (!hecha) aviso('Buscando la programación…');
      fetch('/api/station/' + CFG.shortcode + '/schedule?rows=60', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (l) { hecha = Date.now(); pintarLista(l); })
        .catch(function () { hecha = 0; aviso('No se pudo cargar la programación. Ciérrala y vuelve a tocar.'); });
    }
    return { abrir: abrir };
  })();
  var MODAL_PROG = '<div id="af-prog" class="af-overlay"><div class="af-sheet af-sheet-left"><button class="af-x" data-close="af-prog" aria-label="Cerrar">&times;</button><h3>Programación</h3><p class="af-prog-nota">A la hora de tu teléfono</p><ol id="af-prog-lista"></ol></div></div>';

  var escribenos = null;   // v33 · el chat del oyente
  function inject() {
    if (ACCOUNT_PAGE || DJ_ORIGINAL || document.getElementById('af-hero')) return;
    var target = document.querySelector('main') || document.querySelector('.public-page') || document.body;
    if (WIDGET) { setupMediaSession(); setInterval(function () { Radio.pintar(); Sesion.actualizar(); }, 1500); return; }
    if (CABINA) { montarCabina({ CFG: CFG, letras: letrasSVG('chico'), donde: target, limpiarTitulo: limpiarTitulo, movil: isMobile, radio: Radio.prestar }); return; }
    target.insertAdjacentElement('afterbegin', el(HERO_HTML)); document.body.appendChild(el(MODAL_PROG));
    if (SEGUNDA) document.getElementById('af-hero').appendChild(el('<a id="af-volver" href="/public/' + CFG.shortcode + '">Volver a la radio</a>'));
    document.body.appendChild(el(MODAL_NP)); document.body.appendChild(el(MODAL_INSTALL)); document.body.appendChild(el(MODAL_TIMER)); document.body.appendChild(el(TOAST_HTML));
    if (!EMBEDDED) document.body.appendChild(el(GAMES_HTML));
    FireText.mount(document.getElementById('af-firetext'));
    Viz.mount(document.getElementById('af-viz-mount')); if (!reduceMotion) Viz.play();
    var p = detectPlatform();
    var dt = document.querySelector('.af-tab[data-tab="' + p + '"]'); var dp = document.querySelector('.af-pane[data-pane="' + p + '"]');
    if (dt) dt.classList.add('active'); if (dp) dp.classList.add('active');
    escribenos = montarEscribenos({ api: (window.AF_WEB || CFG.webOrigin) + '/api/radio/escribenos', aviso: toast, sonando: function () { return Radio.sonando(); }, tocar: function () { Radio.toggle(); } });
    escucha = montarEscucha({ api: (window.AF_WEB || CFG.webOrigin) + '/api/radio/escucha', quiere: function () { return Radio.sonando(); }, suena: function () { return Radio.estado() === 'playing'; }, en: function () { return /\bAvivandoApp\b/.test(navigator.userAgent) ? 'app' : EN_LA_WEB ? 'web' : 'radio'; } });
    if (elPase) escucha.pase(elPase);
    bind(); setupMediaSession(); setupExtras();
    // v18 · llegada con #juegos (desde la dirección antigua o un enlace): el panel ya abierto.
    if (!EMBEDDED && location.hash === '#juegos' && location.hostname === CFG.officialHost) {
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
      Games.open();
    }
    // v20 · llegada con #instalar ("Instalar app" de la radio dentro de la web): la guía ya abierta.
    if (location.hash === '#escribenos') { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} escribenos.abrir(); }
    if (location.hash === '#programacion') { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} Programa.abrir(); }
    if (!EMBEDDED && location.hash === '#instalar') {
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
      if (!STANDALONE) openOverlay('af-inst');
    }
  }

  function readNP() { function txt(s) { var n = document.querySelector(s); return n ? (n.innerText || '').trim() : ''; } var img = document.querySelector('img.album_art'); var t = txt('.now-playing-title'); if (t === SIN_DATOS) t = ''; return { title: t, artist: txt('.now-playing-artist'), art: img ? img.src : '' }; }
  function fillNP() { var d = readNP(); document.getElementById('af-np-art').src = d.art || ''; document.getElementById('af-np-title').textContent = d.title || '—'; document.getElementById('af-np-artist').textContent = d.artist || ''; }

  // v19 · «Ahora suena» lo lleva Sesion (arriba): aquí solo se toman los botones del sistema (después de
  // que AzuraCast puso el suyo, que detenía la radio y dejaba muerto el play del carro) y se pinta lo actual.
  function setupMediaSession() { Sesion.manejar(); Sesion.actualizar(); Radio.pintar(); }

  function openOverlay(id) { var o = document.getElementById(id); if (!o) return; if (id === 'af-np') { fillNP(); if (window.__afNPT) clearInterval(window.__afNPT); window.__afNPT = setInterval(fillNP, 1500); } o.classList.add('show'); document.body.style.overflow = 'hidden'; }
  function closeOverlay(id) { var o = document.getElementById(id); if (!o) return; o.classList.remove('show'); document.body.style.overflow = ''; if (id === 'af-np' && window.__afNPT) { clearInterval(window.__afNPT); window.__afNPT = null; } }
  function openInstall() { if (window.__afInstallPrompt) { window.__afInstallPrompt.prompt(); window.__afInstallPrompt.userChoice.then(function () { window.__afInstallPrompt = null; }); } openOverlay('af-inst'); }
  function bind() {
    document.addEventListener('click', function (e) {
      var art = e.target.closest && e.target.closest('a.album-art'); if (art) { e.preventDefault(); openOverlay('af-np'); return; }
      // v20 · Dentro de un marco, "Instalar app" abre esta página aparte con la guía: ahí sí se instala la radio.
      if (e.target.closest && e.target.closest('#af-cta-install')) { e.preventDefault(); if (EMBEDDED) { abrirAparte(CFG.radioUrl + '#instalar'); return; } openInstall(); return; }
      if (e.target.closest && e.target.closest('#af-cta-share')) { e.preventDefault(); share(); return; }
      // v20 · En la web, sus juegos (la radio sigue sonando); en otro marco, la radio aparte con el panel abierto.
      if (e.target.closest && e.target.closest('#af-cta-games')) { e.preventDefault(); if (irEnLaWeb(CFG.webGames)) return; if (EMBEDDED) { abrirAparte(CFG.radioUrl + '#juegos'); return; } Games.open(); return; }
      // v20 · En la web, la bienvenida se abre ahí mismo; si no, el enlace abre otra pestaña como siempre.
      if (e.target.closest && e.target.closest('#af-cta-ministry') && irEnLaWeb(CFG.webMinistry)) { e.preventDefault(); return; }
      if (e.target.closest && e.target.closest('#af-games-x')) { e.preventDefault(); Games.close(true); return; }
      if (e.target.closest && e.target.closest('#af-games-play')) { e.preventDefault(); var pb = document.querySelector('.radio-control-play-button'); if (pb) pb.click(); setTimeout(Games.sync, 250); return; }
      if (e.target.closest && e.target.closest('#af-prog-chip')) { e.preventDefault(); Programa.abrir(); return; }
      if (e.target.closest && e.target.closest('#af-timer-chip')) { e.preventDefault(); var cancel = document.getElementById('af-timer-cancel'); if (cancel) cancel.hidden = !Timer.end; openOverlay('af-timer'); return; }
      var opt = e.target.closest && e.target.closest('.af-opt'); if (opt) { setTimer(parseInt(opt.getAttribute('data-min'), 10)); return; }
      if (e.target.closest && e.target.closest('#af-timer-cancel')) { cancelTimer(false); return; }
      var c = e.target.getAttribute && e.target.getAttribute('data-close'); if (c) { closeOverlay(c); return; }
      if (e.target.classList && e.target.classList.contains('af-overlay')) { closeOverlay(e.target.id); return; }
      var tab = e.target.getAttribute && e.target.getAttribute('data-tab');
      if (tab) { document.querySelectorAll('.af-tab').forEach(function (t) { t.classList.remove('active'); }); document.querySelectorAll('.af-pane').forEach(function (p) { p.classList.remove('active'); }); e.target.classList.add('active'); var pn = document.querySelector('.af-pane[data-pane="' + tab + '"]'); if (pn) pn.classList.add('active'); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeOverlay('af-np'); closeOverlay('af-inst'); closeOverlay('af-timer'); } });
  }

  /* ======================================================================
     v17 · LOS JUEGOS DENTRO DE LA RADIO
     La web del ministerio se carga en un marco encima de la página: la radio
     (el <audio> de AzuraCast) sigue sonando debajo. Como radio.ministerioavivandoelfuego.com
     y ministerioavivandoelfuego.com son el mismo sitio, la sesión de la web vale
     dentro del marco: se entra o se crea la cuenta sin salir de la radio.
     ====================================================================== */
  var Games = (function () {
    var panel = null, abierto = false, iv = 0;
    function sync() {
      if (!panel) return;
      var playing = isPlaying(); var b = document.getElementById('af-games-play');
      if (b) { b.classList.toggle('on', playing); b.setAttribute('aria-label', playing ? 'Pausar la radio' : 'Seguir la radio'); }
      var d = readNP(); var np = document.getElementById('af-games-np');
      if (np) { np.querySelector('span').textContent = playing ? 'La radio sigue sonando' : 'La radio está en pausa'; np.querySelector('b').textContent = d.title ? d.title + (d.artist ? ' · ' + d.artist : '') : ''; }
    }
    function open() {
      // v18 · fuera de la radio oficial (por ejemplo, la dirección antigua) el navegador no guarda la
      // sesión de la web dentro del marco: se entraría, pero sin cuenta ni avance. Se va a la oficial.
      if (location.hostname !== CFG.officialHost) { location.href = CFG.radioUrl + '#juegos'; return; }
      panel = panel || document.getElementById('af-games'); if (!panel || abierto) return;
      var box = document.getElementById('af-games-frame');
      if (!box.firstChild) {
        var f = document.createElement('iframe');
        f.src = CFG.gamesUrl; f.title = 'Juegos del ministerio';
        f.setAttribute('allow', 'fullscreen; autoplay; gamepad; screen-wake-lock; clipboard-write');
        f.setAttribute('allowfullscreen', '');
        box.appendChild(f);
      }
      panel.hidden = false; abierto = true; document.documentElement.classList.add('af-games-open');
      // "Atrás" del teléfono cierra el panel en vez de salir de la radio
      try { history.pushState({ afGames: 1 }, ''); } catch (e) {}
      sync(); clearInterval(iv); iv = setInterval(sync, 2000);
    }
    function close(fromButton) {
      if (!panel || !abierto) return;
      panel.hidden = true; abierto = false; document.documentElement.classList.remove('af-games-open');
      clearInterval(iv); iv = 0;
      if (fromButton) { try { if (history.state && history.state.afGames) history.back(); } catch (e) {} }
    }
    window.addEventListener('popstate', function () { if (abierto) close(false); });
    return { open: open, close: close, sync: sync };
  })();

  /* ======================================================================
     v14 · EXTRAS DE APP: calidad con nombres claros, "A continuación",
     temporizador para dormir, compartir y avisos.
     ====================================================================== */
  // Los puntos de montaje se llaman "/radio.mp3 (192kbps MP3)": se muestran con palabras.
  var LABELS = [
    [/ligero|ahorra|\.aac|64\s?kbps/i, 'Ahorra datos · 64 kbps'],
    [/radio\.mp3|192\s?kbps/i, 'Calidad normal · 192 kbps']
  ];
  function relabelStreams() {
    var boxes = document.querySelectorAll('.radio-control-select-stream');
    for (var b = 0; b < boxes.length; b++) {
      var walker = document.createTreeWalker(boxes[b], NodeFilter.SHOW_TEXT, null), n;
      while ((n = walker.nextNode())) {
        var t = (n.nodeValue || '').trim(); if (!t) continue;
        for (var i = 0; i < LABELS.length; i++) {
          if (LABELS[i][0].test(t)) { if (t !== LABELS[i][1]) n.nodeValue = LABELS[i][1]; break; }
        }
      }
    }
  }

  var toastT = 0;
  function toast(msg) { var t = document.getElementById('af-toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 3400); }

  function copyLink() {
    var shown = CFG.shareUrl.replace(/^https?:\/\//, '');
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(CFG.shareUrl).then(function () { toast('Enlace copiado: ' + shown); }, function () { toast('Comparte: ' + shown); }); }
    else toast('Comparte: ' + shown);
  }
  function share() {
    var data = { title: CFG.station, text: 'Escucha ' + CFG.station + ' en vivo, las 24 horas.', url: CFG.shareUrl };
    if (navigator.share) { navigator.share(data).catch(function (err) { if (!err || err.name !== 'AbortError') copyLink(); }); return; }
    copyLink();
  }

  // "A continuación" y el botón del temporizador viven en la zona de abajo de la tarjeta.
  // AzuraCast (Vue) puede volver a pintarla: se comprueban cada vez que cambia algo.
  function ensureExtras() {
    if (escribenos) escribenos.poner();
    var area = document.querySelector('.public-page .card .card-body.buttons');
    if (!area) return;
    if (!document.getElementById('af-next')) {
      area.insertAdjacentElement('afterbegin', el('<p id="af-next" hidden><span>A continuación</span><b></b></p>'));
      lastNext = ''; fetchNext();
    }
    if (!document.getElementById('af-timer-chip')) {
      area.appendChild(el('<button id="af-timer-chip" type="button">' + ICON_MOON + '<span>Temporizador</span></button>'));
      updateTimerChip();
    }
    if (!document.getElementById('af-prog-chip')) area.appendChild(el('<button id="af-prog-chip" type="button">' + ICON_CAL + '<span>Programación</span></button>'));
    var hs = area.querySelector('a:not([href$=".pls"]) span'); if (hs && hs.textContent !== 'Historial') hs.textContent = 'Historial';
  }
  var lastNext = '';
  function fetchNext() {
    if (document.hidden || !window.fetch) return;
    fetch('/api/nowplaying/' + CFG.shortcode, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      EnVivo.poner(d);
      var s = d && !(d.live && d.live.is_live) && d.playing_next && d.playing_next.song; var box = document.getElementById('af-next'); if (!box) return;
      var text = s ? (s.title ? s.title + (s.artist ? ' · ' + s.artist : '') : (s.text || '')) : '';
      if (text && text !== lastNext) { box.querySelector('b').textContent = text; lastNext = text; }
      box.hidden = !text;
    }).catch(function () {});
  }

  // v21 · Cuando alguien transmite de verdad, la radio lo dice: arriba, en la pestaña y en la tarjeta.
  var EnVivo = (function () {
    var antes = '';
    function poner(d) {
      var v = d && d.live && d.live.is_live, c = v && d.now_playing && d.now_playing.song || {};
      // Un correo no se muestra nunca como nombre (la cuenta de locutor lo traía de fábrica).
      var quien = v && !/@/.test(d.live.streamer_name || '') ? limpiarTitulo(d.live.streamer_name) : '';
      var que = v ? limpiarTitulo(c.title) : '', con = v ? limpiarTitulo(c.artist) : '';
      if (/^en vivo\b/i.test(que) || que === CFG.station) que = '';
      var clave = v ? 'v|' + quien + '|' + que + '|' + con : '';
      if (clave === antes) return; antes = clave;
      document.documentElement.classList.toggle('af-envivo', !!v);
      var chip = document.querySelector('#af-live b'), linea = document.getElementById('af-envivo'), np = document.querySelector('.af-np-live b');
      if (chip) chip.textContent = v ? 'EN VIVO AHORA' : 'AL AIRE · 24/7';
      if (np) np.textContent = v ? 'EN VIVO AHORA' : 'AL AIRE';
      if (linea) {
        linea.textContent = ''; linea.hidden = !v;
        if (v) { var b = document.createElement('b'); b.textContent = que || 'Estamos en vivo'; linea.appendChild(b); var c2 = con || quien; if (c2) { var sp = document.createElement('span'); sp.textContent = 'con ' + c2; linea.appendChild(sp); } }
      }
      document.title = v ? '● En vivo: ' + (que || quien || con || CFG.station) : CFG.title;
    }
    return { poner: poner };
  })();

  // v21 · La radio que se quedó abierta (una pestaña o la aplicación instalada) se pone al día sola:
  // al volver a ella mira qué versión hay publicada y, si es otra, vuelve a cargar. Nunca mientras
  // suena ni con una ventana abierta: espera a la próxima vuelta.
  (function () {
    if (ACCOUNT_PAGE || DJ_PAGE || !window.fetch) return;
    var ultima = Date.now(), pendiente = false;
    function libre() { return !Radio.sonando() && !(escribenos && escribenos.ocupado()) && !document.querySelector('.af-overlay.show') && !document.documentElement.classList.contains('af-games-open'); }
    function alDia() { if (pendiente && libre() && !document.hidden) { pendiente = false; location.reload(); } }
    function mirar(rato) {
      if (document.hidden) return;
      if (pendiente) { alDia(); return; }
      if (Date.now() - ultima < rato) return;
      ultima = Date.now();
      fetch(location.pathname + location.search, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
        var m = /__afVersion\s*=\s*["']([^"']+)["']/.exec(t);
        if (m && m[1] !== window.__afVersion) { pendiente = true; alDia(); }
      }).catch(function () {});
    }
    document.addEventListener('visibilitychange', function () { mirar(20 * 60000); });
    window.addEventListener('pageshow', function (e) { mirar(e.persisted ? 60000 : 20 * 60000); });
    window.__afMirarVersion = mirar;
  })();

  // Temporizador para dormir: al cumplirse, pulsa "Detener" del reproductor de AzuraCast.
  var Timer = { end: 0, iv: 0 };
  // v19 · el estado es el del reproductor propio (el botón de AzuraCast ya no lo sabe).
  function isPlaying() { return Radio.sonando(); }
  // Si AzuraCast llegara a crear su propio <audio> (por ejemplo con ?autoplay), se calla: nunca suenan dos.
  function callarAzuracast() {
    var suyos = document.querySelectorAll('audio');
    for (var i = 0; i < suyos.length; i++) {
      var a = suyos[i]; if (!a.getAttribute('src')) continue;
      var sonaba = !a.paused;
      try { a.pause(); } catch (e) {}
      a.removeAttribute('src'); try { a.load(); } catch (e) {}
      if (sonaba && !Radio.sonando()) Radio.play();
    }
  }
  function stopRadio() { if (Radio.sonando()) Radio.pause(); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function minutesLabel(min) { return min < 60 ? min + ' min' : Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + (min % 60) : ''); }
  function updateTimerChip() {
    var chip = document.getElementById('af-timer-chip'); if (!chip) return;
    var label = chip.querySelector('span'); var left = Timer.end - Date.now();
    if (!Timer.end || left <= 0) { label.textContent = 'Temporizador'; chip.classList.remove('on'); chip.setAttribute('aria-label', 'Temporizador para apagar la radio'); return; }
    var m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
    label.textContent = 'Se apaga en ' + m + ':' + pad2(s); chip.classList.add('on');
    chip.setAttribute('aria-label', 'La radio se apaga en ' + (m + 1) + ' minutos. Toca para cambiarlo');
  }
  function tickTimer() { if (Timer.end && Date.now() >= Timer.end) { cancelTimer(true); stopRadio(); toast('La radio se apagó. ¡Que descanses!'); return; } updateTimerChip(); }
  function setTimer(min) { if (!min) return; Timer.end = Date.now() + min * 60000; clearInterval(Timer.iv); Timer.iv = setInterval(tickTimer, 1000); updateTimerChip(); closeOverlay('af-timer'); toast('La radio se apagará en ' + minutesLabel(min) + '.'); }
  function cancelTimer(silent) { Timer.end = 0; clearInterval(Timer.iv); Timer.iv = 0; updateTimerChip(); if (!silent) { closeOverlay('af-timer'); toast('Temporizador quitado.'); } }

  function setupExtras() {
    relabelStreams(); ensureExtras();
    var pending = false;
    var mo = new MutationObserver(function () { if (pending) return; pending = true; setTimeout(function () { pending = false; relabelStreams(); ensureExtras(); callarAzuracast(); Radio.pintar(); Sesion.actualizar(); }, 60); });
    mo.observe(document.querySelector('.public-page') || document.body, { childList: true, subtree: true, characterData: true });
    setInterval(fetchNext, 30000);
    // Con la pantalla apagada el navegador puede frenar los relojes: al volver, si ya pasó
    // la hora del temporizador, la radio se apaga enseguida.
    window.addEventListener('pageshow', tickTimer); window.addEventListener('focus', tickTimer);
  }

  document.addEventListener('visibilitychange', function () { if (ACCOUNT_PAGE || DJ_PAGE) return; if (document.hidden) { FireText.pause(); Viz.pause(); } else { FireText.play(); if (!reduceMotion) Viz.play(); fetchNext(); tickTimer(); } });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject); else inject();
})();
