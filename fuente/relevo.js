/* ============================================================================
   EL SONIDO POR LA PÁGINA · cuando dos redes no se dejan hablar directo (v36)
   La voz del invitado y la mezcla que él oye van en trozos de 40 milésimas por la web del ministerio, sin guardarse. Es lo mismo
   que tiene la página del invitado (mi-web-proyecto, client/src/components/invitado/relevo.ts y shared/invitado.ts): si algo cambia
   aquí, cambia allá. Las dos piezas del hilo del sonido son el mismo archivo.
   ========================================================================== */
import PIEZAS from './relevo.worklet.js';

const MS = 40, OPUS_R = 48000, PROPIO_R = 24000;
const OPUS = { codec: 'opus', sampleRate: OPUS_R, numberOfChannels: 1, bitrate: 48000, opus: { frameDuration: MS * 1000 } };
let averiguado = null;
/** 0, no sabe; 1, con la compresión propia; 2, además con Opus. */
export const loQueSabe = () => averiguado || (averiguado = (async () => {
  if (typeof AudioWorkletNode !== 'function') return 0;
  try {
    if (!('userAgentData' in navigator) || typeof AudioEncoder !== 'function' || typeof AudioDecoder !== 'function') return 1;
    const [a, b] = await Promise.all([AudioEncoder.isConfigSupported(OPUS), AudioDecoder.isConfigSupported({ codec: 'opus', sampleRate: OPUS_R, numberOfChannels: 1 })]);
    return a.supported && b.supported ? 2 : 1;
  } catch (e) { return 1; }
})());

export const empaca = (t) => { const b = new Uint8Array(4 + t.datos.length); b.set([1, t.opus ? 1 : 0, t.n, t.cuenta & 255]); b.set(t.datos, 4); return b; };
export const desempaca = (b) => (b.length < 5 || b[0] !== 1 || b[1] > 1 ? null : { opus: b[1] === 1, n: b[2], cuenta: b[3], datos: b.subarray(4) });

/** Cambia el ritmo de un sonido que llega por pedazos, sin chasquidos en las uniones. */
const FASES = 256;
function muestreo(de, a) {
  const paso = de / a; if (paso === 1) return (x) => x;
  const corte = Math.min(1, a / de) * 0.9, L = Math.ceil(10 / corte), filtro = new Float32Array(2 * L * (FASES + 1));
  for (let f = 0; f <= FASES; f++) for (let k = 0; k < 2 * L; k++) { const u = k - L + 1 - f / FASES, s = Math.PI * corte * u; filtro[f * 2 * L + k] = Math.abs(u) < L ? corte * (s ? Math.sin(s) / s : 1) * (0.5 + 0.5 * Math.cos(Math.PI * u / L)) : 0; }
  let resto = new Float32Array(L - 1), en = L - 1;
  return (x) => {
    const b = new Float32Array(resto.length + x.length); b.set(resto); b.set(x, resto.length);
    const sale = new Float32Array(Math.max(0, Math.ceil((b.length - L - en) / paso)));
    for (let i = 0; i < sale.length; i++) { const p = en + i * paso, j = Math.floor(p), h = Math.round((p - j) * FASES) * 2 * L, d = j - L + 1; let s = 0; for (let k = 0; k < 2 * L; k++) s += b[d + k] * filtro[h + k]; sale[i] = s; }
    const sigue = en + sale.length * paso, corta = Math.floor(sigue) - L + 1; resto = b.slice(corta); en = sigue - corta; return sale;
  };
}
/* La compresión propia (ADPCM): media cifra por muestra. Cada trozo lleva su punto de partida y se entiende solo. */
const PASOS = Int32Array.from({ length: 89 }, (_, i) => Math.round(7 * Math.pow(1.1, i))), MUEVE = [-1, -1, -1, -1, 2, 4, 6, 8];
function avanza(e, c) { const p = PASOS[e.i], d = (p >> 3) + (c & 4 ? p : 0) + (c & 2 ? p >> 1 : 0) + (c & 1 ? p >> 2 : 0); e.v = Math.max(-32768, Math.min(32767, e.v + (c & 8 ? -d : d))); e.i = Math.max(0, Math.min(88, e.i + MUEVE[c & 7])); }
export function aprieta(x, e) {
  const b = new Uint8Array(3 + Math.ceil(x.length / 2)); new DataView(b.buffer).setInt16(0, e.v, true); b[2] = e.i;
  for (let k = 0; k < x.length; k++) {
    const p = PASOS[e.i]; let d = Math.max(-32768, Math.min(32767, Math.round(x[k] * 32767))) - e.v, c = 0;
    if (d < 0) { c = 8; d = -d; } if (d >= p) { c |= 4; d -= p; } if (d >= p >> 1) { c |= 2; d -= p >> 1; } if (d >= p >> 2) c |= 1;
    avanza(e, c); b[3 + (k >> 1)] |= k & 1 ? c << 4 : c;
  }
  return b;
}
export function suelta(b) {
  const e = { v: new DataView(b.buffer, b.byteOffset, b.byteLength).getInt16(0, true), i: Math.min(88, b[2]) }, x = new Float32Array((b.length - 3) * 2);
  for (let k = 0; k < x.length; k++) { const y = b[3 + (k >> 1)]; avanza(e, k & 1 ? y >> 4 : y & 15); x[k] = e.v / 32768; } return x;
}

let cargadas = null, de = null;
const piezas = (ctx) => { if (de !== ctx) { de = ctx; cargadas = ctx.audioWorklet.addModule(URL.createObjectURL(new Blob([PIEZAS], { type: 'text/javascript' }))); } return cargadas; };

/** Aprieta lo que entra por «nodoDe» y lo entrega en trozos mientras se le pida: { pon(si, conOpus), quita() } */
export async function aprietaDesde(ctx, nodoDe, sale) {
  await piezas(ctx); const nodo = new AudioWorkletNode(ctx, 'af-toma', { numberOfOutputs: 1, channelCount: 2, channelCountMode: 'max' }), punto = { v: 0, i: 0 };
  let va = false, conOpus = false, opus = null, falla = false, t = 0, ritmo = null, sobra = new Float32Array(0);
  const empieza = () => { ritmo = muestreo(ctx.sampleRate, conOpus && !falla ? OPUS_R : PROPIO_R); sobra = new Float32Array(0); };
  nodo.port.onmessage = ({ data }) => {
    if (!va || !ritmo) return; const ya = conOpus && !falla, largo = (ya ? OPUS_R : PROPIO_R) * MS / 1000, x = ritmo(data), y = new Float32Array(sobra.length + x.length); y.set(sobra); y.set(x, sobra.length); let i = 0;
    for (; i + largo <= y.length; i += largo) {
      const trozo = y.slice(i, i + largo); if (!ya) { sale({ opus: false, datos: aprieta(trozo, punto) }); continue; }
      if (!opus || opus.state !== 'configured') { opus = new AudioEncoder({ output: (c) => { const b = new Uint8Array(c.byteLength); c.copyTo(b); if (va) sale({ opus: true, datos: b }); }, error: () => { falla = true; empieza(); } }); opus.configure(OPUS); }
      const s = new AudioData({ format: 'f32-planar', sampleRate: OPUS_R, numberOfFrames: largo, numberOfChannels: 1, timestamp: t += MS * 1000, data: trozo }); opus.encode(s); s.close();
    }
    sobra = y.slice(i);
  };
  nodoDe.connect(nodo); nodo.connect(ctx.destination);   // (no suena: así trabaja en todos los navegadores)
  return {
    pon(si, o) { if (si === va && o === conOpus) return; conOpus = o; va = si; if (si) empieza(); nodo.port.postMessage(si); },
    quita() { va = false; nodo.port.onmessage = null; try { nodoDe.disconnect(nodo); } catch (e) {} nodo.disconnect(); if (opus && opus.state !== 'closed') opus.close(); }
  };
}
/** Lo que llega por la página, a sonar por «a»: { llega(trozo), quita() } */
export async function sueltaEn(ctx, a) {
  await piezas(ctx); const nodo = new AudioWorkletNode(ctx, 'af-suena', { numberOfInputs: 0, outputChannelCount: [1] }), ritmos = {}; let opus = null, t = 0; nodo.connect(a);
  const mete = (x, r) => { const y = (ritmos[r] || (ritmos[r] = muestreo(r, ctx.sampleRate)))(x); nodo.port.postMessage(y, [y.buffer]); };
  return {
    llega(p) {
      if (!p.opus) return mete(suelta(p.datos), PROPIO_R); if (typeof AudioDecoder !== 'function') return;
      if (!opus || opus.state !== 'configured') { opus = new AudioDecoder({ output: (s) => { const x = new Float32Array(s.numberOfFrames), r = s.sampleRate; s.copyTo(x, { planeIndex: 0, format: 'f32-planar' }); s.close(); mete(x, r); }, error: () => {} }); opus.configure({ codec: 'opus', sampleRate: OPUS_R, numberOfChannels: 1 }); }
      opus.decode(new EncodedAudioChunk({ type: 'key', timestamp: t += MS * 1000, data: p.datos }));
    },
    quita() { nodo.disconnect(); if (opus && opus.state !== 'closed') opus.close(); }
  };
}
