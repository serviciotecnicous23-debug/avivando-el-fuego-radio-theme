/* ============================================================================
   LOS EFECTOS · cómo suena la voz (v28) y, desde la v31, el tablero de sonidos (sonidos.js)
   «Tu voz»: los de siempre en la radio (locutor, templo, eco, teléfono…). Un toque lo deja puesto; apretado,
   dura lo que se aprieta: así se usa el eco al final de una frase. Lo que sale al aire es lo mismo que se oye
   en los audífonos.
   ========================================================================== */

import { PARTE_SONIDOS, montarSonidos } from './sonidos.js';

export const VOCES = [
  ['natural', 'Natural', 'Tu voz tal como es'],
  ['locutor', 'Locutor', 'Voz con más cuerpo'],
  ['templo', 'Templo', 'Iglesia grande'],
  ['eco', 'Eco', 'Repite lo último'],
  ['telefono', 'Teléfono', 'Como una llamada'],
  ['antigua', 'Radio antigua', 'Como las de antes'],
  ['profunda', 'Voz profunda', 'Grave y solemne']
];
const NIVELES = ['Suave', 'Normal', 'Fuerte'];

export const PARTE_EFECTOS = (I) => `
      <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hidden>Sacar al aire</button></div>
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2 id="cb-e-son"><i class="cb-nota-i">${I.efecto}</i>Sonidos</h2>${PARTE_SONIDOS(I)}
      </section>
      <section class="cb-tarjeta" id="cb-p-voz" data-parte="voz">
        <h2 id="cb-e-voz"><i class="cb-nota-i">${I.mic}</i>Tu voz</h2>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${VOCES.map(([k, n, d]) => `<button type="button" data-voz="${k}" aria-pressed="false"><b>${n}</b><small>${d}</small></button>`).join('')}</div>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${NIVELES.map((n, k) => `<button type="button" data-fuerza="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
      </section>`;

/* ======================================================================
   LA VOZ
   ====================================================================== */

/** Baja la voz sin hacerla más lenta: se lee más despacio y, cuando se atrasa 20 ms, se salta un ciclo entero de la voz
    (el que mejor empalma). Así no tiembla ni suena a robot. */
const GRAVE = `registerProcessor('af-grave',class extends AudioWorkletProcessor{
static get parameterDescriptors(){return[{name:'r',defaultValue:.8,automationRate:'k-rate'}]}
constructor(){super();this.b=new Float32Array(8192);this.w=0;this.d=40;this.v=0;this.x=0;this.n=Math.round(sampleRate*.008)}
lee(d){const p=this.w-d-3,i=Math.floor(p),f=p-i,b=this.b,a=b[(i-1)&8191],q=b[i&8191],c=b[(i+1)&8191],e=b[(i+2)&8191];return q+.5*f*(c-a+f*(2*a-5*q+4*c-e+f*(3*(q-c)+e-a)))}
salto(){const b=this.b,hi=Math.round(sampleRate*.019),lo=Math.round(sampleRate*.0045),L=this.n,p=this.w-Math.round(this.d);let m=-2,T=hi;
const ve=(t,s)=>{let x=0,y=1e-9,z=1e-9;for(let k=4;k<L;k+=s){const u=b[(p-k)&8191],v=b[(p+t-k)&8191];x+=u*v;y+=u*u;z+=v*v}return x/Math.sqrt(y*z)};
for(let t=lo;t<=hi;t+=4){const c=ve(t,4);if(c>m){m=c;T=t}}const z=T;m=-2;for(let t=z-4;t<=z+4;t++){const c=ve(t,1);if(c>m){m=c;T=t}}
this.v=this.d;this.d-=T;this.x=L}
process(en,sa,pa){const e=en[0],s=sa[0],r=pa.r[0],tope=sampleRate*.021;for(let i=0;i<s[0].length;i++){let x=0;for(let c=0;c<e.length;c++)x+=e[c][i];this.b[this.w&8191]=e.length?x/e.length:0;
let y=this.lee(this.d);if(this.x){const g=this.x/this.n;y=y*(1-g)+this.lee(this.v)*g;this.v+=1-r;this.x--}
this.d+=1-r;this.w++;if(this.d>tope&&!this.x)this.salto();for(let c=0;c<s.length;c++)s[c][i]=y}return true}});`;
const cargado = new WeakMap();
export async function traerGrave(ctx) {
  if (!cargado.has(ctx)) { const u = URL.createObjectURL(new Blob([GRAVE], { type: 'text/javascript' })); cargado.set(ctx, ctx.audioWorklet.addModule(u).finally(() => URL.revokeObjectURL(u))); }
  await cargado.get(ctx); return new AudioWorkletNode(ctx, 'af-grave', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [1] });
}

/** El eco de una iglesia: ruido que se apaga, y los agudos primero. */
function iglesia(ctx, seg) {
  const n = Math.round(seg * ctx.sampleRate), b = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const t = i / n, k = 0.5 * Math.pow(1 - t, 1.5) + 0.05; y += (Math.random() * 2 - 1 - y) * k; d[i] = y / Math.sqrt(k) * Math.pow(10, -3 * t) * Math.min(1, i / 500); } }
  return b;
}
/** El siseo y los chasquidos de un radio viejo. */
function chasquidos(ctx) {
  const n = ctx.sampleRate * 3, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * 0.1;
  for (let k = 0; k < 46; k++) { const p = Math.floor(Math.random() * (n - 300)), a = Math.pow(Math.random(), 3) * 1.6 + 0.25; for (let i = 0; i < 120; i++) d[p + i] += (Math.random() * 2 - 1) * a * Math.exp(-i / 16); }
  return b;
}
const curva = (k) => { const c = new Float32Array(1025); for (let i = 0; i < 1025; i++) c[i] = Math.tanh(k * (i / 512 - 1)) / Math.tanh(k); return c; };

/** Arma un efecto: entra por «e» y sale por «s». «seco»: si la voz limpia sigue sonando debajo. «cola»: lo que tarda en apagarse. */
export function armarVoz(ctx, id, n, grave) {
  const G = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; }, e = G(1), s = G(1), sueltos = [];
  const F = (tipo, f, q, g) => { const b = ctx.createBiquadFilter(); b.type = tipo; b.frequency.value = f; if (q != null) b.Q.value = q; if (g != null) b.gain.value = g; return b; };
  const serie = (...l) => { l.reduce((a, b) => (a.connect(b), b)); };
  const pareja = (u, r) => { const c = ctx.createDynamicsCompressor(); c.threshold.value = u; c.knee.value = 10; c.ratio.value = r; c.attack.value = 0.004; c.release.value = 0.16; return c; };
  const rompe = (k) => { const w = ctx.createWaveShaper(); w.curve = curva(k); w.oversample = '2x'; return w; };
  let seco = false, cola = 0.06;
  if (id === 'locutor') serie(e, F('lowshelf', 160, null, [3, 5, 7][n]), F('peaking', 390, 1, [-2, -3, -4][n]), F('peaking', 3300, 0.9, [2.5, 4, 5.5][n]), F('highshelf', 9500, null, [1, 2, 3][n]), pareja(-30, 4), G([0.8, 0.72, 0.64][n]), s);
  else if (id === 'templo') { seco = true; cola = 3.2; const d = ctx.createDelay(0.1), c = ctx.createConvolver(); d.delayTime.value = 0.022; c.buffer = iglesia(ctx, 3); serie(e, d, F('highpass', 220), F('lowpass', 5200), c, G([0.45, 0.85, 1.5][n]), s); }
  else if (id === 'eco') { seco = true; cola = 4; const d = ctx.createDelay(1), v = G([0.3, 0.42, 0.55][n]), a = F('lowpass', 3200), b = F('highpass', 240); d.delayTime.value = 0.33; serie(e, a, b, d, G([0.34, 0.5, 0.68][n]), s); d.connect(v); v.connect(a); }
  else if (id === 'telefono') serie(e, F('highpass', 430), F('highpass', 430), F('lowpass', 3000), F('lowpass', 3000), F('peaking', 1700, 1, 5), pareja(-26, 6), G([1.4, 2.2, 3.4][n]), rompe([1.2, 2, 3.2][n]), G([0.66, 0.39, 0.26][n]), s);
  else if (id === 'antigua') {
    const d = ctx.createDelay(0.05), o = ctx.createOscillator(), h = G(0.0005), r = ctx.createBufferSource(), j = G([0.1, 0.17, 0.28][n]), f = F('highpass', 520); d.delayTime.value = 0.008; o.frequency.value = 0.9; o.connect(h); h.connect(d.delayTime); o.start(); r.buffer = chasquidos(ctx); r.loop = true; r.start();
    serie(e, pareja(-28, 5), G([1.8, 2.8, 4.4][n]), rompe([1.6, 2.6, 4][n]), d, f, F('highpass', 520), F('lowpass', 2500), F('lowpass', 2500), F('peaking', 1150, 1.1, 4), G([0.56, 0.4, 0.31][n]), s); r.connect(j); j.connect(f); sueltos.push(o, r);
  } else if (id === 'profunda') { grave.parameters.get('r').value = [0.87, 0.8, 0.73][n]; serie(e, grave, F('lowshelf', 170, null, 3), F('peaking', 2600, 0.8, 3), G(0.8), s); cola = 0.08; }
  return { e, s, seco, cola, quitar: () => { sueltos.forEach((x) => { try { x.stop(); } catch (y) {} }); try { s.disconnect(); if (id === 'profunda') grave.disconnect(); } catch (y) {} } };
}

/* ======================================================================
   EL CONTROL
   ====================================================================== */
/** Lo que presta la mesa para los sonidos llega en «mesa»: agachar, frenar y calla. */
export function montarEfectos({ anota, $, O, recordar, motor, pintar, yo, movil, mesa }) {
  let ctx = null, G, entra, aire, paso, oreja, prueba = false, abreT = 0, sinGrave = false;
  // Dos caminos para la voz: «A», el que oyen los oyentes, y «P», el de «Probar antes», que solo llega a los audífonos.
  const A = { id: O.voz === 'locutor' ? 'locutor' : 'natural', rama: null, grave: null }, P = { id: 'natural', rama: null, grave: null }, v = () => (prueba ? P : A);
  const son = montarSonidos({ $, O, recordar, motor, movil, pintar, agachar: (si) => mesa().agachar(si), frenar: () => mesa().frenar(), calla: () => mesa().hacerSitio(), anota });
  const cada = (q, fn) => $('p-voz').querySelectorAll(q).forEach(fn), nivel = (id) => { const n = (O.fuerza || {})[id]; return n == null ? 1 : n; };
  const rampa = (g, v, s) => { const t = ctx.currentTime, x = g.gain, a = x.value; x.cancelScheduledValues(t); x.setValueAtTime(a, t); x.linearRampToValueAtTime(v, t + s); };

  function conectar(x) {
    ctx = x.ctx; G = x.G; entra = G(1); A.seco = G(1); A.sale = G(1); aire = G(1); paso = G(1); oreja = G(1); P.seco = G(1); P.sale = G(0);
    entra.connect(A.seco); A.seco.connect(A.sale); A.sale.connect(paso); paso.connect(oreja); P.seco.connect(P.sale); P.sale.connect(oreja); aire.connect(x.maestro); const sonidos = son.conectar(x, aire);
    if (ctx.audioWorklet) traerGrave(ctx).then((n) => { A.grave = n; if (A.id === 'profunda') cambiar(A); }).catch(sin); else sin();
    if (A.id !== 'natural') cambiar(A); return { entra, sale: A.sale, oreja, sonidos };
  }
  const sin = () => { sinGrave = true; cada('[data-voz=profunda]', (b) => { b.hidden = true; }); if (v().id === 'profunda') voz('natural'); };

  /** Cambia sin chasquidos: el que sale termina su cola, el que entra sube en 30 ms. */
  function cambiar(c) {
    if (!ctx) return; const r = c.rama; c.rama = null;
    if (r) { try { rampa(r.e, 0, 0.03); if (!r.seco) rampa(r.s, 0, 0.03); setTimeout(() => { if (!c.rama || c.rama.id !== 'profunda' || r.id !== 'profunda') r.quitar(); try { entra.disconnect(r.e); } catch (e) {} }, r.cola * 1000 + 60); } catch (e) {} }
    if (c.id !== 'natural' && (c.id !== 'profunda' || c.grave)) {
      if (r && r.id === 'profunda' && c.id === 'profunda') { c.rama = r; c.grave.parameters.get('r').value = [0.87, 0.8, 0.73][nivel(c.id)]; rampa(r.e, 1, 0.03); rampa(r.s, 1, 0.03); return; }
      c.rama = armarVoz(ctx, c.id, nivel(c.id), c.grave); c.rama.id = c.id; c.rama.e.gain.value = 0; entra.connect(c.rama.e); c.rama.s.connect(c.sale); rampa(c.rama.e, 1, 0.03);
    }
    rampa(c.seco, !c.rama || c.rama.seco ? 1 : 0, 0.03);
  }
  function voz(id) { const c = v(); if (id === c.id || (id === 'profunda' && sinGrave)) return; c.id = id; if (!prueba) { O.voz = id; recordar(); } cambiar(c); pintarVoces(); pintar(); }
  /** «Probar antes»: lo que se toque, voz o sonido, solo llega a los audífonos. Los oyentes siguen con lo que ya tenían. */
  function probar(si) {
    if (si === prueba) return; motor(); clearTimeout(abreT); son.probar(si); prueba = si;
    if (si) { P.id = A.id; entra.connect(P.seco); if (!P.grave && !sinGrave) traerGrave(ctx).then((n) => { P.grave = n; if (prueba && P.id === 'profunda') cambiar(P); }).catch(() => {}); cambiar(P); rampa(aire, 0, 0.01); }
    else { P.id = 'natural'; cambiar(P); try { entra.disconnect(P.seco); } catch (e) {} abreT = setTimeout(() => rampa(aire, 1, 0.03), 260); }   // el sonido que se probaba termina de callarse antes de abrir
    rampa(P.sale, si ? 1 : 0, 0.04); rampa(paso, si ? 0 : 1, 0.04); pintarVoces(); pintar();
  }
  const sacar = () => { const id = P.id; probar(false); voz(id); };

  /** Un toque lo deja puesto (o lo quita); apretado, dura lo que se aprieta. Con el dedo se espera un instante, por si solo está bajando la página. */
  function apretar(b, id) {
    let t = 0, desde = 0, antes = '', ya = false, x0 = 0, y0 = 0;
    b.addEventListener('pointerdown', (e) => { if (e.button) return; motor(); antes = v().id; ya = false; desde = performance.now(); x0 = e.clientX; y0 = e.clientY; clearTimeout(t); t = setTimeout(() => { ya = true; voz(id); }, e.pointerType === 'mouse' ? 0 : 80); });
    const suelta = (e) => { if (!desde) return; clearTimeout(t); const largo = performance.now() - desde > 450; desde = 0; if (e.type === 'pointercancel') { if (ya) voz(antes); } else if (largo) voz(antes); else voz(antes === id ? 'natural' : id); };
    b.addEventListener('pointermove', (e) => { if (desde && performance.now() - desde < 350 && Math.hypot(e.clientX - x0, e.clientY - y0) > 14) suelta({ type: 'pointercancel' }); });   // pasó el dedo por encima: no quería tocarlo
    b.addEventListener('pointerup', suelta); b.addEventListener('pointercancel', suelta); b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('click', (e) => { if (e.detail === 0) { motor(); voz(v().id === id ? 'natural' : id); } });   // con el teclado
  }
  let antesE = '';
  /** La tecla E: eco mientras se aprieta. */
  function tecla(baja) { if (baja) { if (antesE) return; antesE = v().id === 'eco' ? 'natural' : v().id; motor(); voz('eco'); } else if (antesE) { voz(antesE); antesE = ''; } }

  function pintarVoces() {
    const e = yo(), c = v(); cada('[data-voz]', (b) => b.setAttribute('aria-pressed', String(b.dataset.voz === c.id))); $('fuerza').hidden = c.id === 'natural'; cada('[data-fuerza]', (b) => b.setAttribute('aria-pressed', String(Number(b.dataset.fuerza) === nivel(c.id))));
    const q = $('e-prueba'), m = $('e-sacar'), dice = !prueba ? (e.graba ? 'Solo lo oyes tú; no se graba' : 'Solo lo oyes tú; los oyentes, no') : e.oye ? 'Probando: solo tú lo oyes' : 'Probando. Enciende «Oírme en mis audífonos»', pone = e.graba ? 'Ponerlo' : 'Sacar al aire', rot = pone + ': ' + nombre(P.id); q.hidden = !e.aire; q.firstChild.checked = prueba; q.dataset.si = String(prueba); $('p-efectos').dataset.prueba = $('p-voz').dataset.prueba = String(prueba); if (q.querySelector('small').textContent !== dice) q.querySelector('small').textContent = dice;
    m.hidden = !prueba || P.id === A.id; m.setAttribute('aria-label', rot); if (m.textContent !== pone) m.textContent = pone;
    const t = 'Un toque lo deja puesto. Apretado, dura lo que aprietes.' + (e.aire || e.oye ? '' : ' Para probarlos, enciende «Oírme en mis audífonos» o grábate.'), d = $('e-dice'); if (d.textContent !== t) d.textContent = t; $('e-probar').hidden = e.aire || !e.abierto;
  }

  cada('[data-voz]', (b) => { if (b.dataset.voz === 'natural') b.onclick = () => voz('natural'); else apretar(b, b.dataset.voz); });
  cada('[data-fuerza]', (b) => { b.onclick = () => { O.fuerza = Object.assign({}, O.fuerza, { [v().id]: Number(b.dataset.fuerza) }); recordar(); cambiar(v()); pintarVoces(); }; });
  $('e-prueba').firstChild.onchange = (e) => probar(e.target.checked); $('e-sacar').onclick = sacar;
  function nombre(id) { return (VOCES.find((x) => x[0] === id) || [])[1]; }
  pintarVoces();
  return { conectar, son, dejarPrueba: () => { if (prueba) probar(false); }, tecla, pintar: pintarVoces, voz, activa: () => A.id, nombre: () => nombre(A.id), quitar: () => { probar(false); voz('natural'); },
    acabo: () => { probar(false); son.pararTodo(0.3); if (A.id !== 'locutor') voz('natural'); }, _: () => ({ activa: v().id, enAire: A.id, prueba, nivel: nivel(v().id), son: son._(), grave: !!A.grave, aire: aire ? aire.gain.value : 1 }) };
}
