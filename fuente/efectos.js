/* ============================================================================
   LOS EFECTOS · cómo suena la voz y los sonidos de un toque (v28)
   «Tu voz»: los de siempre en la radio (locutor, templo, eco, teléfono…). Un toque lo deja puesto; apretado,
   dura lo que se aprieta: así se usa el eco al final de una frase. Lo que sale al aire es lo mismo que se oye
   en los audífonos.
   «Sonidos»: ráfaga, golpe, campana… Se hacen aquí mismo, con cuentas: no se baja nada de ningún sitio, no
   dependen de la sesión del panel y no son de nadie más.
   ========================================================================== */

export const VOCES = [
  ['natural', 'Natural', 'Tu voz tal como es'],
  ['locutor', 'Locutor', 'Voz con más cuerpo'],
  ['templo', 'Templo', 'Iglesia grande'],
  ['eco', 'Eco', 'Repite lo último'],
  ['telefono', 'Teléfono', 'Como una llamada'],
  ['antigua', 'Radio antigua', 'Como las de antes'],
  ['profunda', 'Voz profunda', 'Grave y solemne']
];
export const SONIDOS = [
  ['rafaga', 'Ráfaga', 'Cambiar de tema', 'fuego'],
  ['golpe', 'Golpe', 'Un titular', 'fuego'],
  ['subida', 'Subida', 'Crear expectativa', 'fuego'],
  ['redoble', 'Redoble', 'Antes de anunciar', 'alabanza'],
  ['aplausos', 'Aplausos', 'Celebrar', 'alabanza'],
  ['campana', 'Campana', 'Llamar la atención', 'adoracion'],
  ['destello', 'Destello', 'Algo bonito', 'adoracion'],
  ['shofar', 'Shofar', 'Llamar a orar', 'alabanza']
];
const NIVELES = ['Suave', 'Normal', 'Fuerte'];

export const PARTE_EFECTOS = (I) => `
      <section class="cb-tarjeta" id="cb-p-efectos" data-parte="efectos">
        <h2><i class="cb-nota-i">${I.efecto}</i>Efectos</h2>
        <div class="cb-lados" role="group" aria-label="Qué efectos ver"><button type="button" data-lado="voz" aria-pressed="true">Tu voz</button><button type="button" data-lado="sonidos" aria-pressed="false">Sonidos</button></div>
        <div class="cb-antes-f"><label class="cb-si cb-antes" id="cb-e-prueba" hidden><input type="checkbox"><span><b>Probar antes</b><small></small></span></label><button class="cb-fuerte" type="button" id="cb-e-sacar" hidden>Sacar al aire</button></div>
        <div data-zona="voz">
        <h3 id="cb-e-voz">Tu voz</h3>
        <div class="cb-voces" id="cb-voces" role="group" aria-labelledby="cb-e-voz">${VOCES.map(([k, n, d]) => `<button type="button" data-voz="${k}" aria-pressed="false"><b>${n}</b><small>${d}</small></button>`).join('')}</div>
        <div class="cb-fuerza" id="cb-fuerza" role="group" aria-label="Cuánto se nota" hidden>${NIVELES.map((n, k) => `<button type="button" data-fuerza="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
        <p class="cb-nota" id="cb-e-dice"></p>
        <button class="cb-suave" type="button" id="cb-e-probar" data-grabarme hidden>Grabar 6 segundos y oírme</button>
        </div><div data-zona="sonidos">
        <h3 id="cb-e-son">Sonidos</h3>
        <div class="cb-sonidos" id="cb-sonidos" role="group" aria-labelledby="cb-e-son">${SONIDOS.map(([k, n, d, c]) => `<button type="button" class="cb-pad" data-sonido="${k}" data-k="${c}" aria-pressed="false"><i></i><b>${n}</b><small>${d}</small></button>`).join('')}</div>
        <label class="cb-volumen">${I.bocina}<input id="cb-e-vol" type="range" min="0" max="100" step="2" aria-label="Volumen de los sonidos"></label></div>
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
   LOS SONIDOS
   ====================================================================== */
const SR = 44100, PI2 = Math.PI * 2, azar = () => Math.random() * 2 - 1, nuevo = (s) => [new Float32Array(Math.round(s * SR)), new Float32Array(Math.round(s * SR))];
/** Un filtro que se puede ir moviendo: devuelve lo grave, lo del medio y lo agudo. */
const filtro = (q) => { let g = 0, m = 0; return (x, f) => { const k = 2 * Math.sin(Math.PI * Math.min(f, 9500) / SR); g += k * m; const a = x - g - q * m; m += k * a; return [g, m, a]; }; };
/** Un cuarto alrededor: sin esto suena a computadora. */
function cuarto(l, mezcla, cola) {
  l.forEach((b, c) => {
    const x = new Float32Array(b.length); [1557, 1617, 1491, 1422, 1277, 1356].forEach((d) => { d += c * 23; const m = new Float32Array(d); let p = 0, y = 0; for (let i = 0; i < b.length; i++) { const v = m[p]; y += (v - y) * 0.62; m[p] = b[i] * 0.5 + y * cola; x[i] += v; if (++p >= d) p = 0; } });
    [225, 556].forEach((d) => { d += c * 23; const m = new Float32Array(d); let p = 0; for (let i = 0; i < x.length; i++) { const v = m[p], y = v - x[i] * 0.5; m[p] = x[i] + y * 0.5; x[i] = y; if (++p >= d) p = 0; } });
    for (let i = 0; i < b.length; i++) b[i] += x[i] * mezcla;
  });
  return l;
}
const HACER = {
  rafaga() {
    const l = nuevo(1.5), n = SR * 1.05, a = filtro(0.35), b = filtro(0.7);
    for (let i = 0; i < n; i++) { const t = i / n, s = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 2.2), f = 170 * Math.pow(11, Math.sin(Math.PI * Math.pow(t, 0.9))), v = (a(azar(), f)[1] * 0.8 + b(azar(), f * 0.35)[1] * 0.7) * s, p = t; l[0][i] += v * Math.cos(p * Math.PI / 2); l[1][i] += v * Math.sin(p * Math.PI / 2); }
    return cuarto(l, 0.12, 0.7);
  },
  golpe() {
    const l = nuevo(3), g = filtro(0.9); let f = 0;
    for (let i = 0; i < l[0].length; i++) { const t = i / SR; f += PI2 * (36 + 120 * Math.exp(-t * 22)) / SR; const v = Math.tanh(2.2 * Math.sin(f) * Math.exp(-t * 2.6)) * 0.8 + g(azar() * Math.exp(-t * 26), 1700)[0] * 0.9 + azar() * Math.exp(-t * 320) * 0.5; l[0][i] = l[1][i] = v * Math.min(1, i / 40); }
    return cuarto(l, 0.17, 0.86);
  },
  subida() {
    const l = nuevo(3.6), n = SR * 2.7, a = filtro(0.3), b = filtro(0.3), h = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) { const t = i / n, s = Math.pow(t, 1.15) * (0.35 + 0.65 * t) * Math.min(1, (n - i) / 260), f = 220 * Math.pow(26, t); let o = 0; h.forEach((_, k) => { h[k] = (h[k] + 98 * Math.pow(4, t) * [1, 1.006, 1.5, 2.01][k] / SR) % 1; o += h[k] * 2 - 1; }); const v = o * 0.07 * (1 + 0.5 * Math.sin(PI2 * 9 * t * t * 2.7)); l[0][i] = (a(azar(), f)[1] * 0.6 + v) * s; l[1][i] = (b(azar(), f * 1.05)[1] * 0.6 + v) * s; }
    return cuarto(l, 0.16, 0.84);
  },
  campana() {
    const l = nuevo(4.6), T = 392; [[0.5, 0.55, 0.55], [1, 0.8, 0.9], [1.183, 0.6, 1.1], [1.506, 0.35, 1.4], [2, 1, 1.5], [2.514, 0.35, 2.4], [2.662, 0.3, 2.6], [3.011, 0.4, 3], [4.166, 0.28, 4.2], [5.43, 0.2, 6], [6.79, 0.13, 8]].forEach(([r, a, d], k) => { const w = PI2 * T * r / SR, q = PI2 * (T * r + 0.35 + k * 0.17) / SR; for (let i = 0; i < l[0].length; i++) { const e = a * Math.exp(-i / SR * d) * Math.min(1, i / 60); l[0][i] += Math.sin(w * i) * e; l[1][i] += (Math.sin(w * i) * 0.5 + Math.sin(q * i) * 0.5) * e; } });
    const f = filtro(0.8); for (let i = 0; i < 1500; i++) { const v = f(azar(), 3400)[1] * Math.exp(-i / 260) * 0.9; l[0][i] += v; l[1][i] += v; }
    return cuarto(l, 0.12, 0.86);
  },
  destello() {
    const l = nuevo(3); [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24].forEach((s, k) => { const f = 1046.5 * Math.pow(2, s / 12), p0 = Math.round(SR * (0.02 + k * 0.058)), p = 0.5 + 0.42 * Math.sin(k * 2.1), a = 0.55 + 0.45 * k / 10; for (let i = 0; i < SR * 1.5; i++) { const j = p0 + i; if (j >= l[0].length) break; const t = i / SR, v = a * Math.min(1, i / 50) * (Math.sin(PI2 * f * t) * Math.exp(-t * 4.5) + 0.3 * Math.sin(PI2 * f * 2.76 * t) * Math.exp(-t * 11)); l[0][j] += v * (1 - p); l[1][j] += v * p; } });
    return cuarto(l, 0.22, 0.86);
  },
  redoble() {
    const l = nuevo(4.8), fin = 2.7, toque = (t0, a, largo) => { const f = filtro(0.9), g = filtro(1.1), p = 0.5 + azar() * 0.1; for (let i = 0, j = Math.round(t0 * SR); i < SR * largo && j < l[0].length; i++, j++) { const t = i / SR, r = azar(), v = a * (f(r, 3300)[1] * 0.55 * Math.exp(-t * 34) + g(r, 1500)[1] * 0.35 * Math.exp(-t * 48) + Math.sin(PI2 * (185 + 90 * Math.exp(-t * 90)) * t) * 0.55 * Math.exp(-t * 30)); l[0][j] += v * (1 - p) * 1.4; l[1][j] += v * p * 1.4; } };
    for (let t = 0, k = 0; t < fin; k++) { toque(t, (0.42 + 0.95 * Math.pow(t / fin, 1.5)) * (k % 2 ? 0.86 : 1) * (0.9 + Math.random() * 0.2), 0.14); t += 0.0405 + azar() * 0.003; }
    toque(fin, 1.5, 0.3); const f = filtro(0.7), g = filtro(0.7); let w = 0; const tono = [3127, 4210, 5383, 6271, 7649, 8843];
    for (let i = 0, j = Math.round(fin * SR); j < l[0].length; i++, j++) { const t = i / SR, e = Math.exp(-t * 2.3) * Math.min(1, i / 30); w += PI2 * (45 + 110 * Math.exp(-t * 30)) / SR; let m = 0; tono.forEach((q, k) => { m += Math.sin(PI2 * q * t + 2.4 * Math.sin(PI2 * q * 0.37 * t + k)); }); const b = Math.sin(w) * Math.exp(-t * 9) * 1.1; l[0][j] += b + e * (f(azar(), 5600)[1] * 0.42 + m * 0.03); l[1][j] += b + e * (g(azar(), 6000)[1] * 0.42 + m * 0.03); }
    return cuarto(l, 0.09, 0.78);
  },
  aplausos() {
    const l = nuevo(5.4), palmas = []; for (let k = 0; k < 34; k++) { const c = 650 + Math.pow(Math.random(), 1.4) * 1700, f = filtro(0.45 + Math.random() * 0.5), g = filtro(1.2), h = filtro(1.3), n = 1150, x = new Float32Array(n), m = 110 + Math.random() * 190; let p = 0; for (let i = 0; i < n; i++) { const r = azar(); x[i] = h(g(f(r, c)[1] + r * 0.05, 4200)[0], 4600)[0] * Math.exp(-i / m) * Math.min(1, i / 12); p = Math.max(p, Math.abs(x[i])); } palmas.push(x.map((v) => v / p)); }
    for (let q = 0; q < 58; q++) {   // cada persona aplaude a su ritmo, empieza cuando quiere y se cansa a su hora
      const paso = 0.17 + Math.random() * 0.11, x = palmas[q % 34], lejos = Math.random(), a = 0.16 + 0.55 * Math.pow(1 - lejos, 2.4), p = Math.random(), hasta = 3.1 + Math.random() * 1.9;
      for (let t = 0.02 + Math.pow(Math.random(), 1.5) * 0.55; t < hasta; t += paso * (1 + azar() * 0.13)) { const v = a * (0.7 + Math.random() * 0.45) * Math.min(1, (hasta - t) / 1.1 + 0.12), j0 = Math.round(t * SR), d = Math.round(p * 14); for (let i = 0; i < 1150; i++) { const j = j0 + i; if (j + 14 >= l[0].length) break; l[0][j + d] += x[i] * v * (1 - p * 0.75); l[1][j + 14 - d] += x[i] * v * (0.25 + p * 0.75); } }
    }
    return cuarto(l, 0.1, 0.8);
  },
  shofar() {
    const l = nuevo(4.4), n = SR * 3.5, f1 = filtro(0.55), f2 = filtro(0.7), so = filtro(0.6), fase = new Float32Array(1); let w = 0, vib = 0, tiembla = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR, sube = 1 / (1 + Math.exp(-(t - 0.78) * 60)), alza = t > 3.12 ? Math.pow((t - 3.12) / 0.38, 2) * 0.1 : 0; vib += PI2 * 5.1 / SR; tiembla += (azar() - tiembla) * 0.0012;
      const f = 311 * (1 - 0.13 * Math.exp(-t * 26)) * (1 + sube * 0.4983) * (1 + alza) * (1 + tiembla * 0.22 + 0.0045 * Math.sin(vib) * Math.min(1, Math.max(0, t - 1.4)));
      const e = Math.min(1, t / 0.07) * (t < 0.78 ? 0.62 : 0.66 + 0.34 * Math.min(1, (t - 0.78) / 1.3)) * (1 - 0.5 * Math.exp(-Math.pow((t - 0.78) / 0.025, 2))) * Math.min(1, (3.5 - t) / 0.1); w += PI2 * f / SR; let v = 0;
      for (let k = 1; k <= 15 && k * f < 9000; k++) v += Math.sin(w * k) * Math.exp(-(k - 1) * (0.62 - 0.36 * e)) * (k === 1 ? 0.7 : 1);
      const x = Math.tanh(v * 0.9) * e; fase[0] = x; const y = x * 0.45 + f1(x, 980)[1] * 0.42 + f2(x, 2150)[1] * 0.22 + so(azar(), 1500)[1] * 0.035 * e; l[0][i] = y; l[1][i] = y;
    }
    return cuarto(l, 0.17, 0.88);
  }
};
const PESO = { rafaga: 0.13, golpe: 0.2, subida: 0.13, campana: 0.13, destello: 0.1, redoble: 0.13, aplausos: 0.14, shofar: 0.15 };   // para que ninguno grite más que otro
/** Hace el sonido una vez y lo deja con el mismo volumen que los demás. */
export function hacerSonido(ctx, id) {
  const l = HACER[id](); let p = 0, m = 0; const v = Math.round(SR * 0.3); l.forEach((b) => { let s = 0; for (let i = 0; i < b.length; i++) { const x = b[i]; p = Math.max(p, Math.abs(x)); s += x * x - (i >= v ? b[i - v] * b[i - v] : 0); m = Math.max(m, s / v); } });
  const g = Math.min(PESO[id] / Math.sqrt(m), 0.95 / p), b = ctx.createBuffer(2, l[0].length, SR), n = l[0].length;
  l.forEach((x, c) => { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = x[i] * g * Math.min(1, (n - i) / 4000); }); return b;
}

/* ======================================================================
   LOS BOTONES
   ====================================================================== */
export function montarEfectos({ $, O, recordar, motor, pintar, yo }) {
  let ctx = null, G, entra, ganSon, aire, paso, oreja, prueba = false, abreT = 0, sinGrave = false, suena = '', fuente = null, finT = 0;
  // Dos caminos para la voz: «A», el que oyen los oyentes, y «P», el de «Probar antes», que solo llega a los audífonos.
  const A = { id: O.voz === 'locutor' ? 'locutor' : 'natural', rama: null, grave: null }, P = { id: 'natural', rama: null, grave: null }, v = () => (prueba ? P : A);
  const hechos = new Map(), cada = (q, fn) => $('p-efectos').querySelectorAll(q).forEach(fn), nivel = (id) => { const n = (O.fuerza || {})[id]; return n == null ? 1 : n; };
  const rampa = (g, v, s) => { const t = ctx.currentTime, x = g.gain, a = x.value; x.cancelScheduledValues(t); x.setValueAtTime(a, t); x.linearRampToValueAtTime(v, t + s); };

  function conectar(x) {
    ctx = x.ctx; G = x.G; entra = G(1); A.seco = G(1); A.sale = G(1); ganSon = G((O.volEfe == null ? 80 : O.volEfe) / 100); aire = G(1); paso = G(1); oreja = G(1); P.seco = G(1); P.sale = G(0);
    entra.connect(A.seco); A.seco.connect(A.sale); A.sale.connect(paso); paso.connect(oreja); P.seco.connect(P.sale); P.sale.connect(oreja); ganSon.connect(aire); aire.connect(x.maestro);
    if (ctx.audioWorklet) traerGrave(ctx).then((n) => { A.grave = n; if (A.id === 'profunda') cambiar(A); }).catch(sin); else sin();
    if (A.id !== 'natural') cambiar(A); return { entra, sale: A.sale, oreja, sonidos: ganSon };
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
    if (si === prueba) return; motor(); clearTimeout(abreT); parar(0.03); prueba = si;
    if (si) { P.id = A.id; entra.connect(P.seco); if (!P.grave && !sinGrave) traerGrave(ctx).then((n) => { P.grave = n; if (prueba && P.id === 'profunda') cambiar(P); }).catch(() => {}); cambiar(P); rampa(aire, 0, 0.01); }
    else { P.id = 'natural'; cambiar(P); try { entra.disconnect(P.seco); } catch (e) {} abreT = setTimeout(() => rampa(aire, 1, 0.03), 260); }   // el sonido que se probaba termina de callarse antes de abrir
    rampa(P.sale, si ? 1 : 0, 0.04); rampa(paso, si ? 0 : 1, 0.04); pintarVoces(); pintar();
  }
  const sacar = () => { const id = P.id; probar(false); voz(id); };

  /** Un toque lo deja puesto (o lo quita); apretado, dura lo que se aprieta. Con el dedo se espera un instante, por si solo está bajando la página. */
  function apretar(b, id) {
    let t = 0, desde = 0, antes = '', ya = false;
    b.addEventListener('pointerdown', (e) => { if (e.button) return; motor(); antes = v().id; ya = false; desde = performance.now(); clearTimeout(t); t = setTimeout(() => { ya = true; voz(id); }, e.pointerType === 'mouse' ? 0 : 80); });
    const suelta = (e) => { if (!desde) return; clearTimeout(t); const largo = performance.now() - desde > 450; desde = 0; if (e.type === 'pointercancel') { if (ya) voz(antes); } else if (largo) voz(antes); else voz(antes === id ? 'natural' : id); };
    b.addEventListener('pointerup', suelta); b.addEventListener('pointercancel', suelta); b.addEventListener('contextmenu', (e) => e.preventDefault());
    b.addEventListener('click', (e) => { if (e.detail === 0) { motor(); voz(v().id === id ? 'natural' : id); } });   // con el teclado
  }
  // En el teléfono se ve un lado a la vez, para no tener que bajar; en la computadora, los dos.
  const lado = (l) => { document.getElementById('cb').dataset.lado = l; cada('[data-lado]:not(#cb)', (b) => b.setAttribute('aria-pressed', String(b.dataset.lado === l))); };
  cada('button[data-lado]', (b) => { b.onclick = () => lado(b.dataset.lado); }); lado('voz');
  let antesE = '';
  /** La tecla E: eco mientras se aprieta. */
  function tecla(baja) { if (baja) { if (antesE) return; antesE = v().id === 'eco' ? 'natural' : v().id; motor(); voz('eco'); } else if (antesE) { voz(antesE); antesE = ''; } }

  function pintarVoces() {
    const e = yo(), c = v(); cada('[data-voz]', (b) => b.setAttribute('aria-pressed', String(b.dataset.voz === c.id))); $('fuerza').hidden = c.id === 'natural'; cada('[data-fuerza]', (b) => b.setAttribute('aria-pressed', String(Number(b.dataset.fuerza) === nivel(c.id))));
    const q = $('e-prueba'), m = $('e-sacar'), dice = !prueba ? 'Solo lo oyes tú; los oyentes, no' : e.oye ? 'Probando: solo tú lo oyes' : 'Probando. Enciende «Oírme en mis audífonos»', rot = 'Sacar al aire: ' + nombre(P.id); q.hidden = !e.aire; q.firstChild.checked = prueba; q.dataset.si = String(prueba); $('p-efectos').dataset.prueba = String(prueba); if (q.querySelector('small').textContent !== dice) q.querySelector('small').textContent = dice;
    m.hidden = !prueba || P.id === A.id; m.setAttribute('aria-label', rot);
    const t = 'Un toque lo deja puesto. Apretado, dura lo que aprietes.' + (e.aire || e.oye ? '' : ' Para probarlos, enciende «Oírme en mis audífonos» o grábate.'), d = $('e-dice'); if (d.textContent !== t) d.textContent = t; $('e-probar').hidden = e.aire || !e.abierto;
  }

  /* ---------------- los sonidos ---------------- */
  const listo = (id) => { if (!hechos.has(id)) hechos.set(id, hacerSonido(ctx, id)); return hechos.get(id); };
  /** Se van haciendo de a uno, sin trabar la pantalla. */
  function preparar() { if (!ctx) return; const s = SONIDOS.find((x) => !hechos.has(x[0])); if (s) setTimeout(() => { listo(s[0]); preparar(); }, 60); }
  function parar(suave) { if (!fuente) return; const f = fuente; fuente = null; suena = ''; clearTimeout(finT); rampa(f.g, 0, suave || 0.12); setTimeout(() => { try { f.n.stop(); f.g.disconnect(); } catch (e) {} }, 200 + (suave || 0) * 1000); pintarSonidos(); }
  function tocar(id) {
    motor(); if (suena === id) { parar(); return; } parar(0.05); const b = listo(id), n = ctx.createBufferSource(), g = G(1), f = { n, g }; n.buffer = b; n.connect(g); g.connect(ganSon); n.start(); fuente = f; suena = id; finT = setTimeout(() => { if (fuente === f) { fuente = null; suena = ''; pintarSonidos(); } }, b.duration * 1000); pintarSonidos(b.duration);
  }
  function pintarSonidos(dura) { cada('[data-sonido]', (b) => { const si = b.dataset.sonido === suena, i = b.firstChild; b.setAttribute('aria-pressed', String(si)); i.style.transition = 'none'; i.style.transform = ''; if (si && dura) { void i.offsetWidth; i.style.transition = 'transform ' + dura + 's linear'; i.style.transform = 'scaleX(1)'; } }); }

  cada('[data-voz]', (b) => { if (b.dataset.voz === 'natural') b.onclick = () => voz('natural'); else apretar(b, b.dataset.voz); });
  cada('[data-fuerza]', (b) => { b.onclick = () => { O.fuerza = Object.assign({}, O.fuerza, { [v().id]: Number(b.dataset.fuerza) }); recordar(); cambiar(v()); pintarVoces(); }; });
  $('e-prueba').firstChild.onchange = (e) => probar(e.target.checked); $('e-sacar').onclick = sacar;
  cada('[data-sonido]', (b) => { b.onclick = () => tocar(b.dataset.sonido); });
  $('e-vol').value = O.volEfe == null ? 80 : O.volEfe; $('e-vol').oninput = (e) => { O.volEfe = Number(e.target.value); recordar(); if (ctx) ganSon.gain.setTargetAtTime(O.volEfe / 100, ctx.currentTime, 0.03); };
  function nombre(id) { return (VOCES.find((x) => x[0] === id) || [])[1]; }
  pintarVoces();
  return { conectar, preparar, tecla, pintar: pintarVoces, voz, parar, activa: () => A.id, nombre: () => nombre(A.id), quitar: () => { probar(false); voz('natural'); },
    acabo: () => { probar(false); parar(0.2); if (A.id !== 'locutor') voz('natural'); }, _: () => ({ activa: v().id, enAire: A.id, prueba, nivel: nivel(v().id), suena, hechos: hechos.size, grave: !!A.grave, aire: aire ? aire.gain.value : 1 }) };
}
