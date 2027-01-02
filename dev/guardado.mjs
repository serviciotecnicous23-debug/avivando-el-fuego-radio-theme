// La parte de la emisora de mentira que guarda: archivos, listas con horario y transmisiones grabadas.
// Contesta con las formas de AzuraCast 0.24.3 y es igual de estricta: sin la llave de la sesión no deja cambiar nada,
// una lista que interrumpe y no tiene horario queda anotada en «peligros», y las subidas llegan por pedazos.
// Control (/_control): ?fallan=N (las próximas N subidas dan error) · ?lentas=ms · ?sinpartes=1 (la última contesta que faltan) · ?sinid=1 (crear una lista no dice su número) · ?tropieza=N (deja pasar N cambios y luego fallan todos, hasta ?tropieza=-1)
import { writeFileSync } from "node:fs"; import path from "node:path";
const A = "/api/station/avivando_el_fuego/", LLAVE = "pruebaXY12";

/** Cuánto dura y cómo se llama un M4A o un OGG, leído de sus propios bytes: si está mal armado, aquí se nota. */
export function leerSonido(b) {
  const caja = (a, z, t) => { for (let o = a; o + 8 <= z;) { const n = b.readUInt32BE(o); if (b.toString("latin1", o + 4, o + 8) === t) return [o + 8, o + n]; if (n < 8) break; o += n; } return null; };
  if (b.toString("latin1", 4, 8) === "ftyp") {
    let c = caja(0, b.length, "moov"); const moov = c; for (const t of ["trak", "mdia"]) c = c && caja(c[0], c[1], t); const h = c && caja(c[0], c[1], "mdhd"); if (!h) return null;
    const u = caja(moov[0], moov[1], "udta"), m = u && caja(u[0], u[1], "meta"), l = m && caja(m[0] + 4, m[1], "ilst"), dato = (t) => { const x = l && caja(l[0], l[1], t); return x ? b.toString("utf8", x[0] + 16, x[1]) : ""; };
    return { s: b.readUInt32BE(h[0] + 16) / b.readUInt32BE(h[0] + 12), t: dato("\u00a9nam"), a: dato("\u00a9ART"), tipo: "audio/mp4" };
  }
  if (b.toString("latin1", 0, 4) === "OggS") { const o = b.lastIndexOf("OggS"), x = b.toString("utf8", 0, 2000), d = (k) => (new RegExp(k + "=([^\\0-\\x1f]+)").exec(x) || [])[1] || ""; return { s: Number(b.readBigUInt64LE(o + 6)) / 48000, t: d("TITLE"), a: d("ARTIST"), tipo: "audio/ogg" }; }
  return { s: 20, t: "", a: "", tipo: "audio/mpeg" };
}

export function emisoraQueGuarda({ CANCIONES, LISTAS, PISTA, SAL }) {
  const listas = LISTAS.map(([id, name, is_enabled]) => ({ id, name, description: "", is_enabled, is_jingle: id === 5, type: "default", backend_options: [], schedule_items: [] })), archivos = new Map(), pedazos = new Map(), peligros = [], cambios = [];
  let num = 900, fallan = 0, lentas = 0, sinpartes = 0, sinid = 0, tropieza = -1; const ayer = new Date(Date.now() - 86400000), iso = (d) => d.toISOString().replace("Z", "000Z"), z = (n) => String(n).padStart(2, "0"), tz = (d) => Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(d).map((x) => [x.type, x.value]));
  const sello = (d) => { const p = tz(d); return `stream_${p.year}${p.month}${p.day}-${z(Number(p.hour) % 24)}${p.minute}${p.second}.mp3`; };
  const transmisiones = [{ id: 22, desde: ayer, hasta: new Date(+ayer + 1764000), archivo: "luis/" + sello(ayer) }, { id: 21, desde: new Date(+ayer - 86400000), hasta: new Date(+ayer - 84000000), archivo: null }];
  const meter = (x) => { const m = { id: ++num, title: "", artist: "", album: "", length: 20, art: null, size: 1000, mtime: Math.floor(Date.now() / 1000), uploaded_at: Math.floor(Date.now() / 1000), playlists: [], ...x }; CANCIONES.push(m); return m; };
  const v0 = transmisiones[0], grabada = meter({ title: path.basename(v0.archivo, ".mp3").replace("_", " "), path: "10_Programas/En_vivo/" + v0.archivo, length: 1764, size: 42349757 });
  const fila = (l) => ({ ...l, short_name: l.name.toLowerCase().replace(/\W+/g, "_"), num_songs: CANCIONES.filter((m) => m.playlists.some((p) => p.id === l.id)).length, total_length: Math.round(CANCIONES.filter((m) => m.playlists.some((p) => p.id === l.id)).reduce((n, m) => n + m.length, 0)), links: {} });
  const vigilar = () => listas.forEach((l) => { if (l.is_enabled && (l.backend_options || []).includes("interrupt") && !l.schedule_items.length && fila(l).num_songs) peligros.push("lista " + l.id + " encendida, interrumpe y sin horario"); });
  const horario = (x) => (x || []).map((i) => { for (const k of ["start_time", "end_time", "start_date", "end_date", "days"]) if (!(k in i)) throw Object.assign(new Error("schedule_items sin " + k), { s: 400 }); return { id: i.id || ++num, ...i }; });
  const cuerpo = (q) => new Promise((ok) => { const l = []; q.on("data", (c) => l.push(c)); q.on("end", () => ok(Buffer.concat(l))); });

  async function atiende(u, q, r, di, panel) {
    const json = (s, o) => di(s, "application/json", JSON.stringify(o)), P = u.pathname;
    if (P === "/profile") { if (!panel) { r.writeHead(302, { location: "/login" }); r.end(); return true; } di(200, "text/html", `<html><body><div id="v" data-x></div><script>var g={"apiCsrf":"${LLAVE}","locale":"es"}</script></body></html>`); return true; }
    if (P === "/login") { di(200, "text/html", "<html><body><h1>Entrar</h1></body></html>"); return true; }
    if (!P.startsWith(A)) return false; const ruta = P.slice(A.length); if (!/^(files|file|playlists?|streamers?)(\/|$)/.test(ruta)) return false;
    if (!panel) return json(403, { code: 403, message: "You must be logged in to access this page." }), true;
    if (q.method !== "GET" && q.headers["x-api-csrf"] !== LLAVE) return json(403, { code: 403, type: "PermissionDeniedException", message: "You do not have permission to access this portion of the site." }), true;
    try {
      if (q.method !== "GET" && tropieza >= 0 && tropieza-- < 1) { tropieza = 0; return json(500, { code: 500, message: "Error de prueba" }), true; }
      if (q.method !== "GET") cambios.push(q.method + " " + ruta); let m;
      if (ruta === "playlists") { if (q.method === "POST") { const d = JSON.parse(await cuerpo(q)), l = { id: ++num, backend_options: [], ...d, schedule_items: horario(d.schedule_items) }; listas.push(l); vigilar(); return json(200, sinid ? { success: true, message: "Record created successfully." } : fila(l)), true; } return json(200, listas.map(fila)), true; }
      if ((m = /^playlist\/(\d+)$/.exec(ruta))) {
        const l = listas.find((x) => x.id === Number(m[1])); if (!l) return json(404, { code: 404, message: "Record not found" }), true;
        if (q.method === "PUT") { const d = JSON.parse(await cuerpo(q)); if (d.schedule_items) d.schedule_items = horario(d.schedule_items); Object.assign(l, d); vigilar(); return json(200, { success: true, message: "Changes saved successfully." }), true; }
        if (q.method === "DELETE") { listas.splice(listas.indexOf(l), 1); CANCIONES.forEach((c) => { c.playlists = c.playlists.filter((p) => p.id !== l.id); }); return json(200, { success: true, message: "Record deleted successfully." }), true; } return json(200, fila(l)), true;
      }
      if (ruta === "files") { const b = (u.searchParams.get("searchPhrase") || "").toLowerCase(); return json(200, CANCIONES.filter((x) => !b || [x.title, x.artist, x.path].join(" ").toLowerCase().includes(b)).map((x) => ({ ...x, playlists: x.playlists.map((p) => ({ folder: null, count: 1, ...p, ...(listas.find((l) => l.id === p.id) ? { name: listas.find((l) => l.id === p.id).name } : {}) })) }))), true; }
      if (ruta === "files/list") { const d = u.searchParams.get("currentDirectory") || ""; return json(200, CANCIONES.filter((x) => path.posix.dirname(x.path) === d).map((x) => ({ path: x.path, path_short: path.basename(x.path), type: "media", timestamp: x.mtime, size: x.size, media: x, links: { download: A + "files/download?file=" + encodeURIComponent(x.path) } }))), true; }
      if (ruta === "files/upload") {
        const b = await cuerpo(q); if (lentas) await new Promise((k) => setTimeout(k, lentas)); if (fallan > 0) { fallan--; return json(500, { code: 500, message: "Error de prueba" }), true; }
        const f = await new Response(b, { headers: { "content-type": q.headers["content-type"] } }).formData(), g = (k) => f.get(k), d = Buffer.from(await g("file_data").arrayBuffer()), id = g("flowIdentifier"), n = Number(g("flowChunkNumber")), t = Number(g("flowTotalChunks"));
        if (d.length !== Number(g("flowCurrentChunkSize"))) return json(500, { code: 500, message: "File size does not match" }), true; if (!pedazos.has(id)) pedazos.set(id, new Map()); pedazos.get(id).set(n, d); if (n !== t) { r.writeHead(200); r.end(); return true; }
        const todo = [...pedazos.get(id)].sort((x, y) => x[0] - y[0]).map((x) => x[1]), junto = Buffer.concat(todo); if (sinpartes || todo.length !== t || junto.length !== Number(g("flowTotalSize"))) { sinpartes = 0; r.writeHead(204); r.end(); return true; }
        pedazos.delete(id); const nombre = g("flowFilename").toLowerCase().replace(/ /g, "_").replace(/[^a-z0-9._-]/g, ""), s = leerSonido(junto); if (!s) return json(200, { code: 500, success: false, message: "No se pudo procesar" }), true;
        writeFileSync(path.join(SAL, nombre), junto); const ruta2 = g("currentDirectory") + "/" + nombre, ya = CANCIONES.findIndex((x) => x.path === ruta2); if (ya >= 0) CANCIONES.splice(ya, 1); const c = meter({ path: ruta2, title: s.t || nombre, artist: s.a, length: s.s, size: junto.length }); archivos.set(c.id, { b: junto, t: s.tipo }); return json(200, { success: true, message: "Record created successfully." }), true;
      }
      if ((m = /^file\/(\d+)$/.exec(ruta))) {
        const c = CANCIONES.find((x) => x.id === Number(m[1])); if (!c) return json(404, { code: 404, message: "Record not found" }), true;
        if (q.method === "PUT") { const d = JSON.parse(await cuerpo(q)); for (const k of ["title", "artist", "path"]) if (k in d) c[k] = d[k]; if (d.playlists) c.playlists = d.playlists.map((i) => ({ id: Number(i.id || i) })).concat(c.playlists.filter((p) => p.folder)); vigilar(); return json(200, { success: true, message: "Changes saved successfully." }), true; }
        if (q.method === "DELETE") { CANCIONES.splice(CANCIONES.indexOf(c), 1); return json(200, { success: true, message: "Record deleted successfully." }), true; } return json(200, c), true;
      }
      if (ruta === "streamers/broadcasts") { const l = transmisiones.map((t) => ({ id: t.id, timestampStart: iso(t.desde), timestampEnd: t.hasta ? iso(t.hasta) : null, streamer: { id: 1, streamer_username: "luis", display_name: "Luis" }, recording: t.archivo ? { path: t.archivo, size: 42349757, downloadUrl: "" } : null, links: {} })).sort((x, y) => (x.timestampStart < y.timestampStart ? 1 : -1)); return json(200, u.searchParams.has("per_page") ? { page: 1, rows: l, total: l.length } : l), true; }
      if ((m = /^streamer\/1\/broadcast\/(\d+)$/.exec(ruta)) && q.method === "DELETE") { const i = transmisiones.findIndex((t) => t.id === Number(m[1])); if (i >= 0) transmisiones.splice(i, 1); return json(200, { success: true }), true; }
      if ((m = /^file\/(\d+)\/play$/.exec(ruta)) && archivos.has(Number(m[1]))) { sirve(q, r, archivos.get(Number(m[1])).b, archivos.get(Number(m[1])).t); return true; }
      if (/^streamer\/1\/broadcast\/\d+\/download$/.test(ruta)) { sirve(q, r, PISTA, "audio/mpeg"); return true; }
    } catch (e) { return json(e.s || 500, { code: e.s || 500, message: String(e.message || e) }), true; }
    return false;
  }
  function sirve(q, r, b, t) { const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ""), a = m ? Number(m[1]) : 0, f = m && m[2] ? Number(m[2]) : b.length - 1; r.writeHead(m ? 206 : 200, { "content-type": t, "content-length": f - a + 1, "accept-ranges": "bytes", ...(m ? { "content-range": `bytes ${a}-${f}/${b.length}` } : {}) }); r.end(b.subarray(a, f + 1)); }
  return {
    atiende, control(p) { if (p.has("tropieza")) tropieza = Number(p.get("tropieza")); if (p.has("fallan")) fallan = Number(p.get("fallan")); if (p.has("lentas")) lentas = Number(p.get("lentas")); if (p.has("sinpartes")) sinpartes = 1; if (p.has("sinid")) sinid = Number(p.get("sinid")); if (p.has("guardando")) transmisiones.unshift({ id: ++num, desde: new Date(Date.now() - 600000), hasta: new Date(Date.now() - 30000), archivo: null }); },
    estado: () => ({ listas: listas.filter((l) => l.description).map(fila), nuevas: CANCIONES.filter((c) => /^10_/.test(c.path)).map((c) => ({ id: c.id, path: c.path, title: c.title, artist: c.artist, length: c.length, size: c.size, playlists: c.playlists.map((p) => p.id) })), peligros, cambios, grabada: grabada.id })
  };
}
