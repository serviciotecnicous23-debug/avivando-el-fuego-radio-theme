// Banco de pruebas: las páginas públicas de AzuraCast con el tema de ESTA carpeta y una emisora de mentira
// que recibe la transmisión de la Cabina. No toca la radio real (solo le pide sus páginas y dibujos).
//   node dev/banco.mjs [puerto]   →  http://localhost:8139/public/avivando_el_fuego  y  …/dj
// Locutor de prueba: usuario «luis», clave «prueba». Control: /_control?cortar=1 · ?envivo=1|0 · ?lenta=ms · ?estado=1 · ?cortaradio=quien · ?caida=quien · ?levanta=quien · y los de guardado.mjs  (quien: lo que lleve /listen/…&quien=)
import http from "node:http"; import { createRequire } from "node:module"; import { readFileSync, writeFileSync, appendFileSync, mkdirSync } from "node:fs";
import { emisoraQueGuarda } from "./guardado.mjs"; import path from "node:path"; import os from "node:os"; import { fileURLToPath } from "node:url";
const aqui = path.dirname(fileURLToPath(import.meta.url)), raiz = path.join(aqui, ".."), req = createRequire(import.meta.url);
const { WebSocketServer } = req(process.env.WS || path.join(raiz, "../mi-web-proyecto-deps/node_modules/ws"));
const PUERTO = Number(process.argv[2]) || 8139, REAL = "https://radio.ministerioavivandoelfuego.com", CLAVES = { luis: "prueba" };
const SAL = process.env.SALIDA || path.join(os.tmpdir(), "banco-radio"); mkdirSync(SAL, { recursive: true });
const PISTA = (() => { try { return readFileSync(process.env.PISTA || path.join(SAL, "../pista.mp3")); } catch { return Buffer.alloc(16000); } })(), vivos = new Set(), oyentes = [], caidas = new Set();
const LISTAS = [[7, "Adoracion Profunda", false], [3, "Adoracion y ministracion continua", true], [2, "Alabanza y coros renovados", true], [6, "Audios del ministerio y especiales", true], [9, "Biblia dramatizada y proverbios", true], [4, "Predicas programadas separadas", true], [5, "Separadores profesionales Avivando", true], [8, "todas", false]];
const CANCIONES = (() => { const l = [], de = (id) => ({ id, name: LISTAS.find((x) => x[0] === id)[1] }), pon = (t, a, s, ...p) => l.push({ id: l.length + 101, title: t, artist: a, album: "", length: s, path: "carpeta/" + t + ".mp3", art: null, playlists: p.concat(8).map(de) });
  ["claus - fuego (alegres alegres)", "juana - adoracion (agnus dei)", "camila - adoracion (eres hermoso)", "angelica - alabanza (digno eres de gloria)", "maxi - adoracion (padre nuestro)", "maxi - adoracion (torre fuerte)", "claus - fuego (coro pentecostal)", "claus - fuego (espiritu santo)", "claus - fuego (oh llename espiritu)", "malena - adoracion (de gloria en gloria)"].forEach((t, k) => pon(t, "jingle " + String(k + 1).padStart(2, "0"), 20 + k, 5));
  for (let k = 0; k < 140; k++) pon(["En Mi Casa Hay", "Grita Canta y Danza", "Hay Libertad", "Ven Amado", "Fiesta en el desierto (la la la)"][k % 5] + (k > 4 ? " " + k : ""), ["Alex Marquez Oficial & Denicher Pol", "Nuevo Pacto", "Art Aguilera", "Genesis Campos", "Montesanto"][k % 5], 190 + k * 3, 2);
  for (let k = 0; k < 140; k++) pon("Amor Sin Comparación - Hillsong en Español" + (k ? " " + k : ""), "", 300 + k, 3, 7);
  for (let k = 1; k < 30; k++) pon("Marcos " + String(k).padStart(2, "0") + " Biblia Dramatizada", "Biblia dramatizada", 330, 9); return l; })();
let panel = true; const tocadas = [], guarda = emisoraQueGuarda({ CANCIONES, LISTAS, PISTA, SAL });
const memo = new Map(); let envivo = null, forzado = null, abiertas = new Set(), sesiones = [], lenta = 0;
const traer = async (u) => { if (memo.has(u)) return memo.get(u); const r = await fetch(REAL + u); const d = { s: r.status, t: r.headers.get("content-type") || "", b: Buffer.from(await r.arrayBuffer()) }; if (r.ok) memo.set(u, d); return d; };
const tema = (h) => { const css = readFileSync(path.join(raiz, "avivando_custom.css"), "utf8"), js = readFileSync(path.join(raiz, "avivando_custom.js"), "utf8");
  h = h.replace(/<style>[\s\S]*?<\/style>/g, (m) => (/AVIVANDO EL FUEGO/.test(m) ? "<style>" + css + "</style>" : m));
  return h.replace(/<script>[\s\S]*?<\/script>/g, (m) => (/AVIVANDO EL FUEGO/.test(m) ? "<script>window.AF_SONIDOS=location.origin+'/radio-sonidos/v1/';window.AF_WEB=window.AF_WEB||location.origin;" + js + "</script>" : m)); };
const srv = http.createServer(async (q, r) => {
  const u = new URL(q.url, "http://x"); const di = (s, t, b) => { r.writeHead(s, { "content-type": t, "cache-control": "no-store" }); r.end(b); };
  try {
    if (u.pathname === "/_control") {
      if (u.searchParams.get("cortar")) for (const s of abiertas) s.terminate();
      if (u.searchParams.has("envivo")) forzado = u.searchParams.get("envivo") === "1" ? { t: "Culto de oración", h: "Pastor Luis", n: "Ministerio Avivando el Fuego" } : null;
      if (u.searchParams.has("cortaradio")) for (const x of [...vivos]) if (x.quien === u.searchParams.get("cortaradio")) x.destroy();
      if (u.searchParams.has("caida")) caidas.add(u.searchParams.get("caida"));
      if (u.searchParams.has("levanta")) caidas.delete(u.searchParams.get("levanta"));
      if (u.searchParams.has("panel")) panel = u.searchParams.get("panel") === "1";
      if (u.searchParams.has("lenta")) lenta = Number(u.searchParams.get("lenta")); guarda.control(u.searchParams);
      return di(200, "application/json", JSON.stringify({ sesiones, abiertas: abiertas.size, tocadas, oyentes, sonando: vivos.size, guardado: guarda.estado() }));
    }
    if (u.pathname.startsWith("/public/") && !/\.(webmanifest|pls|m3u)$/.test(u.pathname)) { if (lenta) await new Promise((k) => setTimeout(k, lenta)); const d = await traer(u.pathname); return di(d.s, "text/html; charset=utf-8", tema(d.b.toString("utf8"))); }
    if (u.pathname === "/api/live/nowplaying/sse") { // los datos van llegando solos, como en la emisora
      if (u.searchParams.get("sindatos")) return;
      r.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-store" }); let n = 0;
      const manda = async () => { const np = await (await fetch(`http://localhost:${PUERTO}/api/nowplaying/avivando_el_fuego`)).json(), data = { np, triggers: [], current_time: Math.floor(Date.now() / 1000) };
        r.write("data: " + JSON.stringify(n++ ? { channel: "station:avivando_el_fuego", pub: { data } } : { connect: { client: "banco", subs: { "station:avivando_el_fuego": { publications: [{ data }] } }, ping: 25, time: Date.now() } }) + "\n\n"); };
      await manda(); const t = setInterval(() => manda().catch(() => {}), 2500); r.on("close", () => clearInterval(t)); return;
    }
    if (u.pathname.startsWith("/api/nowplaying")) {
      const d = await traer(u.pathname); if (d.s !== 200 || !/json/.test(d.t)) return di(d.s, d.t, d.b);
      const j = JSON.parse(d.b), v = forzado || envivo; guarda.enVivo(!!v); const s = guarda.suena(); if (s) { Object.assign(j, s); j.listeners = { current: 5, unique: 5, total: 5 }; j.live = { is_live: false, streamer_name: "", broadcast_start: null, art: null }; }
      if (j.now_playing && v) { j.live = { is_live: true, streamer_name: v.n, broadcast_start: Math.floor(Date.now() / 1000), art: null }; Object.assign(j.now_playing.song, { title: v.t, artist: v.h, text: v.h + " - " + v.t }); j.listeners = { current: 7, unique: 7, total: 7 }; }
      return di(200, d.t, JSON.stringify(j));
    }
    if (await guarda.atiende(u, q, r, di, panel)) return;
    const API = /^\/api\/station\/avivando_el_fuego\/(files|playlists|file\/(\d+)\/play)$/.exec(u.pathname);
    if (API) { // las canciones de la radio, para quien entró al panel (?panel=0 cierra la sesión)
      if (!panel) return di(403, "application/json", JSON.stringify({ code: 403, message: "You must be logged in to access this page." }));
      if (API[1] === "playlists") return di(200, "application/json", JSON.stringify(LISTAS.map(([id, name, is_enabled]) => ({ id, name, is_enabled }))));
      if (API[1] === "files") return di(200, "application/json", JSON.stringify(CANCIONES));
      const b = PISTA, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ""), a = m ? Number(m[1]) : 0, z = m && m[2] ? Number(m[2]) : b.length - 1; tocadas.push(Number(API[2]));
      r.writeHead(m ? 206 : 200, { "content-type": "audio/mpeg", "content-length": z - a + 1, "accept-ranges": "bytes", ...(m ? { "content-range": `bytes ${a}-${z}/${b.length}` } : {}) }); return r.end(b.subarray(a, z + 1));
    }
    if (u.pathname.startsWith("/listen/")) { // un directo de mentira que se puede cortar: el mismo trozo una y otra vez
      const quien = u.searchParams.get("quien") || ""; if (caidas.has(quien)) return di(503, "text/plain", "sin señal"); r.quien = quien;
      r.writeHead(200, { "content-type": "audio/mpeg", "cache-control": "no-store", "access-control-allow-origin": "*" }); oyentes.push({ d: u.pathname, a: Date.now() }); vivos.add(r);
      let i = 0; const manda = () => { r.write(PISTA.subarray(i, i + 16000)); i = (i + 16000) % PISTA.length; }; manda(); manda(); manda(); const t = setInterval(manda, 900); r.on("close", () => { clearInterval(t); vivos.delete(r); }); return;
    }
    if (/^\/cabina\/(guion|mensajes)$/.test(u.pathname)) { const k = u.pathname.slice(8); return di(200, "text/html; charset=utf-8", `<!DOCTYPE html><meta name="viewport" content="width=device-width"><body style="margin:0;background:transparent;color:#fbeed6;font:18px/1.5 sans-serif;padding:16px"><h1 id="h">${k === "guion" ? "Guion de prueba" : "Mensajes de prueba"}</h1><input id="caja" style="width:90%;font-size:16px"><div id="largo">${"<p>Renglón del guion para leer al aire.</p>".repeat(60)}</div><script>window.__o=[];const q=(d)=>parent.postMessage(Object.assign({af:"${k}"},d),location.origin);window.q=q;addEventListener("message",(e)=>window.__o.push(e.data));q({tipo:"hola"});</script>`); }   // en vivo son páginas de la web del ministerio
    if (u.pathname.startsWith("/radio-sonidos/v1/")) { try { return di(200, "audio/mpeg", readFileSync(path.join(process.env.SONIDOS || path.join(raiz, "sonidos"), path.basename(u.pathname)))); } catch { return di(404, "text/plain", "no"); } }   // en vivo los da la web del ministerio
    if (/^\/(static|api)\//.test(u.pathname)) { const d = await traer(u.pathname + u.search); return di(d.s, d.t, d.b); }
    di(404, "text/plain", "no");
  } catch (e) { di(502, "text/plain", String(e)); }
});
const wss = new WebSocketServer({ noServer: true, handleProtocols: (p) => (p.has("webcast") ? "webcast" : false) });
srv.on("upgrade", (q, s, h) => { if (!/^\/webdj\/avivando_el_fuego\/$/.test(q.url)) return s.destroy(); wss.handleUpgrade(q, s, h, (w) => wss.emit("connection", w)); });
wss.on("connection", (w) => {
  let yo = null;
  w.on("message", (m, bin) => {
    if (!bin) {
      const d = JSON.parse(String(m));
      if (d.type === "hello") {
        if (!d.data.user || !d.data.password) return w.close(1002, "Invalid hello.");
        if (CLAVES[d.data.user] !== d.data.password) return setTimeout(() => w.close(1011, "Authentication failed."), 90);
        yo = { mime: d.data.mime, audio: d.data.audio, usuario: d.data.user, bytes: 0, trozos: 0, datos: [], archivo: path.join(SAL, `entrada-${sesiones.length + 1}.webm`), abre: Date.now() }; writeFileSync(yo.archivo, ""); sesiones.push(yo); abiertas.add(w);
      } else if (d.type === "metadata" && yo) { yo.datos.push(d.data); envivo = { t: d.data.title, h: d.data.artist, n: "Luis" }; }
    } else if (yo) { yo.bytes += m.length; yo.trozos++; appendFileSync(yo.archivo, m); }
  });
  w.on("close", (c) => { abiertas.delete(w); if (yo) { yo.cierre = c; yo.duro = Math.round((Date.now() - yo.abre) / 100) / 10; envivo = null; } });
});
srv.listen(PUERTO, () => console.log("banco en http://localhost:" + PUERTO + "/public/avivando_el_fuego · guarda en " + SAL));
