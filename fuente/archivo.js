/* ============================================================================
   EL ARCHIVO · de lo que suena a un M4A que abre en cualquier parte (v35)
   El navegador comprime (WebCodecs: AAC, y Opus donde no lo haya) y aquí se mide y se envuelve, sin
   programas de otros ni servidores que conviertan. Todo va por cuadros de unos 21 milésimas: recortar es
   dejar cuadros fuera, y cada cuadro lleva su pico y su fuerza para dibujar la onda, quitar los silencios
   de las puntas y emparejar el volumen sin volver a oírlo todo.
   ========================================================================== */

export const FORMATOS = {
  m4a: { codec: 'mp4a.40.2', mime: 'audio/mp4', cuadro: 1024, kbps: 192 },
  ogg: { codec: 'opus', mime: 'audio/ogg', cuadro: 960, kbps: 160 }   // siempre a 48 000
};
/** Cuánto dura un cuadro, en segundos. */
export const paso = (f, hz) => (f === 'ogg' ? 0.02 : FORMATOS[f].cuadro / hz);

/** El primer formato que este navegador sabe comprimir, o nada. */
export async function formatoDe(hz) {
  if (!window.AudioEncoder || !window.AudioWorkletNode) return null;
  for (const f of ['m4a', 'ogg']) { try { if ((await AudioEncoder.isConfigSupported(ajuste(f, hz))).supported) return f; } catch (e) {} }
  return null;
}
const ajuste = (f, hz) => ({ codec: FORMATOS[f].codec, sampleRate: hz, numberOfChannels: 2, bitrate: FORMATOS[f].kbps * 1000 });

/** Recibe sonido (izquierda y derecha seguidas, en el mismo bloque) y entrega cuadros comprimidos. */
export function compresor(f, hz, alSalir, alFallar) {
  let n = 0;
  const e = new AudioEncoder({ error: alFallar, output: (c, m) => {
    const d = m && m.decoderConfig && m.decoderConfig.description, b = new Uint8Array(c.byteLength); c.copyTo(b);
    alSalir(b, d ? new Uint8Array(d.buffer ? d.buffer.slice(d.byteOffset, d.byteOffset + d.byteLength) : d.slice(0)) : null);
  } });
  e.configure(ajuste(f, hz));
  return {
    poner(d) { const k = d.length / 2, a = new AudioData({ format: 'f32-planar', sampleRate: hz, numberOfChannels: 2, numberOfFrames: k, timestamp: Math.round(n / hz * 1e6), data: d }); n += k; e.encode(a); a.close(); },
    cola: () => e.encodeQueueSize, turno: () => new Promise((ok) => { e.addEventListener('dequeue', ok, { once: true }); setTimeout(ok, 400); }),
    acabar: () => e.flush().then(() => { try { e.close(); } catch (x) {} }), cerrar: () => { try { e.close(); } catch (x) {} }
  };
}

/* ---------------- medir: el pico y la fuerza de cada cuadro ---------------- */
/** Los dos filtros con los que se mide el volumen como lo oye una persona (BS.1770). */
function oidoK(hz) {
  let K = Math.tan(Math.PI * 1681.974450955533 / hz); const Q = 0.7071752369554196, V = Math.pow(10, 3.999843853973347 / 20), W = Math.pow(V, 0.4996667741545416), a = 1 + K / Q + K * K;
  const p = [(V + W * K / Q + K * K) / a, 2 * (K * K - V) / a, (V - W * K / Q + K * K) / a, 2 * (K * K - 1) / a, (1 - K / Q + K * K) / a];
  K = Math.tan(Math.PI * 38.13547087602444 / hz); const q = 0.5003270373238773, b = 1 + K / q + K * K; const r = [1, -2, 1, 2 * (K * K - 1) / b, (1 - K / q + K * K) / b];
  const z = new Float64Array(4);
  return (x) => { let y = p[0] * x + z[0]; z[0] = p[1] * x - p[3] * y + z[1]; z[1] = p[2] * x - p[4] * y; x = y; y = r[0] * x + z[2]; z[2] = r[1] * x - r[3] * y + z[3]; z[3] = r[2] * x - r[4] * y; return y; };
}
/** Va midiendo lo que se le da y junta un valor por cuadro: pico de 0 a 255 (cada paso, un tercio de decibelio) y fuerza. */
export function medidor(f, hz) {
  const L = oidoK(hz), R = oidoK(hz), largo = paso(f, hz) * hz; let pico = 0, suma = 0, k = 0, tope = largo, van = 0;
  const m = { pico: [], fuerza: [], ahora: 0, poner(d) {
    const n = d.length / 2; for (let i = 0; i < n; i++) {
      const l = d[i], r = d[n + i], x = Math.max(l < 0 ? -l : l, r < 0 ? -r : r); if (x > pico) pico = x; const a = L(l), b = R(r); suma += a * a + b * b; k++; van++;
      if (van >= tope) { m.pico.push(pasoDe(pico)); m.fuerza.push(suma / k); m.ahora = pico; pico = suma = k = 0; tope += largo; }
    }
  } };
  return m;
}
const pasoDe = (x) => (x < 1e-4 ? 0 : Math.min(255, Math.max(1, Math.round(255 + 60 * Math.log10(x)))));
/** De un valor guardado a decibelios (255 = 0 dB). */
export const dbDe = (p) => (p ? (p - 255) / 3 : -90);

/** El volumen de un tramo, en LUFS: bloques de 0,4 s, sin contar los silencios. */
export function volumenDe(fuerza, seg, d = 0, h = fuerza.length) {
  const B = Math.max(1, Math.round(0.4 / seg)), S = Math.max(1, Math.round(0.1 / seg)), l = [], lufs = (e) => -0.691 + 10 * Math.log10(e || 1e-12);
  if (h - d < B) { let s = 0; for (let i = d; i < h; i++) s += fuerza[i]; return lufs(s / Math.max(1, h - d)); }
  for (let i = d; i + B <= h; i += S) { let s = 0; for (let j = 0; j < B; j++) s += fuerza[i + j]; l.push(s / B); }
  const media = (x) => x.reduce((a, b) => a + b, 0) / x.length, oye = l.filter((e) => lufs(e) > -70); if (!oye.length) return -90;
  const piso = lufs(media(oye)) - 10, q = oye.filter((e) => lufs(e) > piso); return lufs(media(q.length ? q : oye));
}
/** Dónde empieza y dónde acaba lo que se oye, con un poco de aire a cada lado. */
export function sinSilencios(pico, seg) {
  let alto = 0; for (const p of pico) if (p > alto) alto = p; if (dbDe(alto) < -50) return [0, pico.length];
  const piso = Math.max(255 - 3 * 46, alto - 3 * 38), hay = (i) => pico[i] > piso && (pico[i + 1] > piso || pico[i - 1] > piso); let a = 0, b = pico.length - 1;
  while (a < b && !hay(a)) a++; while (b > a && !hay(b)) b--;
  return [Math.max(0, a - Math.round(0.12 / seg)), Math.min(pico.length, b + 1 + Math.round(0.35 / seg))];
}

/* ---------------- emparejar: abrir, subir o bajar sin que sature, y volver a comprimir ---------------- */
/** Sujeta los picos mirando 5 milésimas adelante: nunca pasan del techo y no se nota. */
function techo(hz, tope) {
  const N = Math.round(hz * 0.005), sube = 1 - Math.exp(-1 / (hz * 0.12)), l = new Float32Array(N), r = new Float32Array(N), g = new Float32Array(N).fill(1), min = new Float32Array(N).fill(1); let i = 0, suma = N, va = 1, bajo = 1, hasta = -1, n = 0;
  return (L, R, k, sL, sR, o) => { for (let j = 0; j < k; j++) {
    const a = Math.max(Math.abs(L[j]), Math.abs(R[j])), q = a > tope ? tope / a : 1; min[i] = q;
    if (q <= bajo) { bajo = q; hasta = n + N; } else if (n >= hasta) { bajo = 1; for (let x = 0; x < N; x++) if (min[x] < bajo) bajo = min[x]; hasta = bajo < 1 ? n + 1 : n + N; }
    va = bajo < va ? bajo : va + (bajo - va) * sube; suma += va - g[i]; g[i] = va; const m = suma / N; sL[o + j] = l[i] * m; sR[o + j] = r[i] * m; l[i] = L[j]; r[i] = R[j]; i = (i + 1) % N; n++;
  } };
}
/**
 * Pasa unos tramos por la ganancia y los comprime otra vez, de una pasada y sin guardar el sonido abierto. Cada tramo entra
 * con dos cuadros de antes, que el que abre necesita para empezar limpio y que aquí se tiran; en cada corte hay un fundido
 * de 8 milésimas. «cuadros(d, h)» entrega los bytes de a uno; «alir» cuenta cuánto lleva (0 a 1).
 */
export async function rehacer({ f, hz, desc, tramos, gana, cuadros, alir, sigue }) {
  if (f === 'ogg') hz = 48000;
  const C = Math.round(paso(f, hz) * hz), us = paso(f, hz) * 1e6, N = Math.round(hz * 0.005), M = Math.round(hz * 0.008), lim = techo(hz, 0.89), sal = { datos: [], tam: [], desc }, tomas = []; let k = 0, total = 0, junto = [], mal = null, puesto = 0, salta = N, v = 0, visto = 0, n = 0;
  for (const [d, h] of tramos) { const a = Math.min(d, 2); tomas.push({ d: (k + a) * C, h: (k + a + h - d) * C }); k += a + h - d; total += (h - d) * C; }
  const fallo = (e) => { mal = mal || e; }, com = compresor(f, hz, (b, x) => { sal.tam.push(b.length); junto.push(b); if (x) sal.desc = x; if (f === 'm4a' && junto.length > 1500) { sal.datos.push(new Blob(junto)); junto = []; } }, fallo);
  const sacar = (L, R, q) => { const l = new Float32Array(q), r = new Float32Array(q); lim(L, R, q, l, r, 0); const a = Math.min(salta, q), z = Math.min(q - a, total - puesto); salta -= a; if (z <= 0) return; const s = new Float32Array(z * 2); s.set(l.subarray(a, a + z)); s.set(r.subarray(a, a + z), z); puesto += z; com.poner(s); };
  const abre = new AudioDecoder({ error: fallo, output: (a) => {
    try {
      const q = a.numberOfFrames, p = Math.round(a.timestamp * hz / 1e6), L = new Float32Array(q), R = new Float32Array(q); a.copyTo(L, { planeIndex: 0, format: 'f32-planar' }); a.copyTo(R, { planeIndex: a.numberOfChannels > 1 ? 1 : 0, format: 'f32-planar' });
      while (v < tomas.length && tomas[v].h <= p) v++;
      for (let j = v; j < tomas.length && tomas[j].d < p + q; j++) {
        const t = tomas[j], i0 = Math.max(0, t.d - p), i1 = Math.min(q, t.h - p), w = t.h - t.d; if (i1 <= i0) continue;
        for (let i = i0; i < i1; i++) { const x = p + i - t.d, g = x < M || w - x <= M ? Math.min(1, (x + 1) / M, (w - x) / M) * gana : gana; L[i] *= g; R[i] *= g; } sacar(L.subarray(i0, i1), R.subarray(i0, i1), i1 - i0);
      }
    } catch (e) { fallo(e); } finally { a.close(); }
  } });
  abre.configure({ codec: FORMATOS[f].codec, sampleRate: hz, numberOfChannels: 2, ...(desc ? { description: desc } : {}) });
  for (const [d, h] of tramos) for await (const b of cuadros(d - Math.min(d, 2), h)) {
    if (mal || (sigue && !sigue())) break; abre.decode(new EncodedAudioChunk({ type: 'key', timestamp: Math.round(n * us), duration: Math.round(us), data: b })); n++;
    if (abre.decodeQueueSize > 40) await new Promise((ok) => { abre.addEventListener('dequeue', ok, { once: true }); setTimeout(ok, 400); }); while (com.cola() > 40 && !mal) await com.turno();
    if (alir && performance.now() - visto > 120) { visto = performance.now(); alir(n / k); await new Promise((ok) => setTimeout(ok)); }
  }
  if (!mal) try { await abre.flush(); } catch (e) { fallo(e); } try { abre.close(); } catch (e) {}
  if (mal || (sigue && !sigue())) { com.cerrar(); throw mal || new Error('parado'); }
  while (puesto < total) sacar(new Float32Array(1024), new Float32Array(1024), 1024);   // lo que quedó esperando en el techo
  await com.acabar(); if (mal) throw mal; sal.datos = sal.datos.concat(junto); return sal;
}

/* ---------------- envolver ---------------- */
const txt = (s) => Uint8Array.from(s, (c) => c.charCodeAt(0) & 255), utf = (s) => new TextEncoder().encode(s), u8 = (...n) => Uint8Array.from(n);
const u16 = (...l) => { const b = new Uint8Array(l.length * 2), v = new DataView(b.buffer); l.forEach((n, i) => v.setUint16(i * 2, n)); return b; };
const u32 = (...l) => lista32(l), lista32 = (l) => { const b = new Uint8Array(l.length * 4), v = new DataView(b.buffer); for (let i = 0; i < l.length; i++) v.setUint32(i * 4, l[i]); return b; };
const junta = (...p) => { const r = new Uint8Array(p.reduce((s, x) => s + x.length, 0)); let o = 0; for (const x of p) { r.set(x, o); o += x.length; } return r; };
const caja = (t, ...p) => { const d = junta(...p); return junta(u32(d.length + 8), txt(t), d); };
const MATRIZ = [0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000], POR = 48;   // POR: cuántos cuadros van juntos, para que se pueda saltar

/** «partes» son los cuadros ya seguidos, en los trozos que sean (bytes o Blob). «d»: título, artista, álbum y fecha. */
export function enM4A({ hz, desc, tam, partes, d = {} }) {
  const n = tam.length, seg = n * 1024 / hz, ms = Math.round(seg * 1000), pesa = tam.reduce((a, b) => a + b, 0), bps = Math.round(pesa * 8 / Math.max(seg, 0.1));
  const de = (t, x) => junta(u8(t, 128, 128, 128, x.length), x);
  const esds = caja('esds', u32(0), de(3, junta(u16(1), u8(0), de(4, junta(u8(0x40, 0x15, 0, 0, 0), u32(Math.round(bps * 1.3), bps), de(5, desc))), de(6, u8(2)))));
  const grupos = Math.ceil(n / POR), resto = n % POR, tres = []; if (grupos - (resto ? 1 : 0) > 0) tres.push(1, POR, 1); if (resto) tres.push(grupos, resto, 1);
  const dato = (k, t) => (t ? caja(k, caja('data', u32(1, 0), utf(t))) : u8()), etiquetas = caja('udta', caja('meta', u32(0), caja('hdlr', u32(0, 0), txt('mdirappl'), u32(0, 0), u8(0)), caja('ilst', dato('\u00a9nam', d.titulo), dato('\u00a9ART', d.artista), dato('\u00a9alb', d.album), dato('\u00a9day', d.fecha))));
  const moov = (base) => {
    const pos = new Array(grupos); let o = base; for (let g = 0, i = 0; g < grupos; g++) { pos[g] = o; for (let j = 0; j < POR && i < n; j++) o += tam[i++]; }
    return caja('moov', caja('mvhd', u32(0, 0, 0, 1000, ms, 0x10000), u16(0x100, 0), u32(0, 0, ...MATRIZ, 0, 0, 0, 0, 0, 0, 2)),
      caja('trak', caja('tkhd', u32(7, 0, 0, 1, 0, ms, 0, 0), u16(0, 0, 0x100, 0), u32(...MATRIZ, 0, 0)),
        caja('mdia', caja('mdhd', u32(0, 0, 0, hz, n * 1024), u16(0x55c4, 0)), caja('hdlr', u32(0, 0), txt('soun'), u32(0, 0, 0), txt('Sonido\0')),
          caja('minf', caja('smhd', u32(0, 0)), caja('dinf', caja('dref', u32(0, 1), caja('url ', u32(1)))),
            caja('stbl', caja('stsd', u32(0, 1), caja('mp4a', u8(0, 0, 0, 0, 0, 0), u16(1), u32(0, 0), u16(2, 16, 0, 0), u32(hz * 65536), esds)),
              caja('stts', u32(0, 1, n, 1024)), caja('stsc', u32(0, tres.length / 3, ...tres)), caja('stsz', u32(0, 0, n), lista32(tam)), caja('stco', u32(0, grupos), lista32(pos)))))), etiquetas);
  };
  const ftyp = caja('ftyp', txt('M4A '), u32(0), txt('M4A mp42isom')), cabeza = ftyp.length + moov(0).length + 8;
  return new Blob([ftyp, moov(cabeza), u32(pesa + 8), txt('mdat'), ...partes], { type: 'audio/mp4' });
}

const CRC = (() => { const t = new Uint32Array(256); for (let i = 0; i < 256; i++) { let r = i << 24; for (let j = 0; j < 8; j++) r = r & 0x80000000 ? (r << 1) ^ 0x04c11db7 : r << 1; t[i] = r >>> 0; } return t; })();
/** Opus necesita los bytes de cada cuadro: «cuadros» es la lista entera. */
export function enOGG({ hz, desc, cuadros, d = {} }) {
  const serie = (Date.now() & 0x7fffffff) >>> 0, hojas = []; let num = 0;
  const hoja = (tipo, gran, l) => {
    const lazos = []; for (const p of l) { let n = p.length; while (n >= 255) { lazos.push(255); n -= 255; } lazos.push(n); }
    const b = new Uint8Array(27 + lazos.length + l.reduce((a, p) => a + p.length, 0)), v = new DataView(b.buffer); b.set(txt('OggS')); b[5] = tipo; v.setUint32(6, gran >>> 0, true); v.setUint32(10, Math.floor(gran / 4294967296), true); v.setUint32(14, serie, true); v.setUint32(18, num++, true); b[26] = lazos.length; b.set(lazos, 27);
    let o = 27 + lazos.length; for (const p of l) { b.set(p, o); o += p.length; } let c = 0; for (let i = 0; i < b.length; i++) c = ((c << 8) ^ CRC[((c >>> 24) ^ b[i]) & 255]) >>> 0; v.setUint32(22, c, true); hojas.push(b);
  };
  const le32 = (n) => u8(n & 255, (n >> 8) & 255, (n >> 16) & 255, (n >> 24) & 255), pre = desc && desc.length >= 19 ? desc[10] | (desc[11] << 8) : 312, con = (s) => { const b = utf(s); return junta(le32(b.length), b); };
  const notas = [['TITLE', d.titulo], ['ARTIST', d.artista], ['ALBUM', d.album], ['DATE', d.fecha]].filter((x) => x[1]).map((x) => con(x[0] + '=' + x[1]));
  hoja(2, 0, [junta(txt('OpusHead'), u8(1, 2, pre & 255, pre >> 8), le32(hz), u8(0, 0, 0))]); hoja(0, 0, [junta(txt('OpusTags'), con('Cabina'), le32(notas.length), ...notas)]);
  let l = [], k = 0, n = 0; cuadros.forEach((p, i) => { const s = Math.floor(p.length / 255) + 1; if (k + s > 250 || l.length >= 50) { hoja(0, n * 960, l); l = []; k = 0; } l.push(p); k += s; n++; if (i === cuadros.length - 1) hoja(4, n * 960, l); });
  return new Blob(hojas, { type: 'audio/ogg' });
}
