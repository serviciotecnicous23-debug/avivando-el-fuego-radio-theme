// La parte de la emisora de mentira que guarda: archivos, listas con horario y transmisiones grabadas.
// Contesta con las formas de AzuraCast 0.24.3 y es igual de estricta: sin la llave de la sesión no deja cambiar nada,
// una lista que interrumpe y no tiene horario queda anotada en «peligros», y las subidas llegan por pedazos.
// También administra: la cola, poner una canción después o ya, saltar, reiniciar y el historial («La radio» de la Cabina). Desde que alguien mira la cola, lo que suena es lo de aquí.
// Control (/_control): ?apagada=1|0 (la radio no suena) · ?fallan=N (las próximas N subidas dan error) · ?lentas=ms · ?sinpartes=1 (la última contesta que faltan) · ?sinid=1 (crear una lista no dice su número) · ?tropieza=N (deja pasar N cambios y luego fallan todos, hasta ?tropieza=-1)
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
  const listas = LISTAS.map(([id, name, is_enabled]) => ({ id, name, description: "", is_enabled, is_jingle: id === 5, type: id === 5 ? "once_per_x_songs" : "default", source: "songs", order: "shuffle", play_per_songs: id === 5 ? 3 : 0, play_per_minutes: 0, weight: 3, backend_options: [], schedule_items: [] })), archivos = new Map(), pedazos = new Map(), peligros = [], cambios = [];
  let num = 900, fallan = 0, lentas = 0, sinpartes = 0, sinid = 0, tropieza = -1; const ayer = new Date(Date.now() - 86400000), iso = (d) => d.toISOString().replace("Z", "000Z"), z = (n) => String(n).padStart(2, "0"), tz = (d) => Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(d).map((x) => [x.type, x.value]));
  const sello = (d) => { const p = tz(d); return `stream_${p.year}${p.month}${p.day}-${z(Number(p.hour) % 24)}${p.minute}${p.second}.mp3`; };
  const transmisiones = [{ id: 22, desde: ayer, hasta: new Date(+ayer + 1764000), archivo: "luis/" + sello(ayer) }, { id: 21, desde: new Date(+ayer - 86400000), hasta: new Date(+ayer - 84000000), archivo: null }];
  const meter = (x) => { const m = { id: ++num, title: "", artist: "", album: "", length: 20, art: null, size: 1000, mtime: Math.floor(Date.now() / 1000), uploaded_at: Math.floor(Date.now() / 1000), playlists: [], ...x }; CANCIONES.push(m); return m; };
  const v0 = transmisiones[0], grabada = meter({ title: path.basename(v0.archivo, ".mp3").replace("_", " "), path: "10_Programas/En_vivo/" + v0.archivo, length: 1764, size: 42349757 });
  const fila = (l) => ({ ...l, short_name: l.name.toLowerCase().replace(/\W+/g, "_"), num_songs: CANCIONES.filter((m) => m.playlists.some((p) => p.id === l.id)).length, total_length: Math.round(CANCIONES.filter((m) => m.playlists.some((p) => p.id === l.id)).reduce((n, m) => n + m.length, 0)), links: {} });
  const vigilar = () => listas.forEach((l) => { if (l.is_enabled && (l.backend_options || []).includes("interrupt") && !l.schedule_items.length && fila(l).num_songs) peligros.push("lista " + l.id + " encendida, interrumpe y sin horario"); });
  const horario = (x) => (x || []).map((i) => { for (const k of ["start_time", "end_time", "start_date", "end_date", "days"]) if (!(k in i)) throw Object.assign(new Error("schedule_items sin " + k), { s: 400 }); return { id: i.id || ++num, ...i }; });
  const cuerpo = (q) => new Promise((ok) => { const l = []; q.on("data", (c) => l.push(c)); q.on("end", () => ok(Buffer.concat(l))); });

  /* ---------------- el AutoDJ de mentira ---------------- */
  let va = null, cola = [], enviada = null, apagada = false, envivo = false; const seg = () => Math.floor(Date.now() / 1000), deLista = (id) => CANCIONES.filter((c) => c.playlists.some((p) => p.id === id));
  const cantar = (m) => ({ id: "s" + m.id, text: [m.artist, m.title].filter(Boolean).join(" - "), artist: m.artist || "", title: m.title, album: "", genre: "", isrc: "", lyrics: "", art: "", custom_fields: {} });
  const ahoraHM = () => { const p = tz(new Date()); return Number(p.hour) % 24 * 100 + Number(p.minute); }, toca = (x) => !x.schedule_items.length || x.schedule_items.some((i) => i.start_time <= ahoraHM() && ahoraHM() <= i.end_time);
  const elige = () => { const l = listas.filter((x) => x.is_enabled && !x.is_jingle && x.type !== "once_per_x_songs" && toca(x) && deLista(x.id).length), x = l[Math.floor(Math.random() * l.length)], c = x && deLista(x.id); return x && { id: ++num, m: c[Math.floor(Math.random() * c.length)], de: x.name }; };
  const llena = () => { cola = cola.filter((x) => !x.de || listas.some((l) => l.name === x.de && l.is_enabled)); while (cola.length < 2) { const x = elige(); if (!x) break; cola.push(x); } };
  const avanza = () => { va = enviada ? { m: enviada.m, de: enviada.de, en: seg() } : null; llena(); enviada = cola.shift() || null; llena(); };
  const alDia = () => { if (!va) { avanza(); avanza(); } if (va && seg() - va.en >= va.m.length) avanza(); };
  const filaCola = (x, i) => ({ cued_at: seg(), played_at: va ? va.en + Math.round(va.m.length) + i * 240 : null, duration: x.m.length, playlist: x.de || "", playlist_chain: null, playlist_source: x.de ? "songs" : null, is_request: false, song: cantar(x.m), sent_to_autodj: x === enviada, is_played: false, autodj_custom_uri: null, log: [], links: { self: "https://radio/api/station/1/queue/" + x.id } });
  /** La parrilla de verdad (1-ene-2027): adoración, alabanza y prédicas a sus horas; lo demás, entre canciones. */
  function parrilla() {
    const h = (...l) => l.map(([a, b]) => ({ id: ++num, start_time: a, end_time: b, start_date: null, end_date: null, days: [], loop_once: false, prevent_requests: false, reset_queue_at_start: false, reset_queue_recursive: false, play_only_via_groups: false })), de = (id, x) => Object.assign(listas.find((l) => l.id === id), x);
    de(3, { schedule_items: h([0, 459], [1000, 1259], [1600, 1759], [2200, 2359]) }); de(2, { schedule_items: h([600, 959], [1400, 1559], [1800, 2059]) }); de(4, { type: "once_per_hour", schedule_items: h([500, 559], [1300, 1359], [2100, 2159]) }); de(6, { type: "once_per_x_songs", play_per_songs: 9 }); de(9, { type: "once_per_x_songs", play_per_songs: 14 });
    [4, 6].forEach((id) => { for (let k = 1; k < 20; k++) meter({ title: (id === 4 ? "Prédica " : "Audio ") + k, artist: "Ministerio", path: (id === 4 ? "04_Predicas/" : "08_Especiales/") + k + ".mp3", length: id === 4 ? 3300 : 180, playlists: [{ id }] }); });
  }
  async function administra(ruta, q, json, u) {
    let m; const yo = ruta.split("?")[0]; if (!/^(queue|files\/batch|backend\/|restart$|status$|history$|playlist\/\d+\/queue)/.test(yo)) return false; alDia();
    if (yo === "status") return json(200, { backendRunning: !apagada, frontendRunning: !apagada, stationHasStarted: true, stationNeedsRestart: false }), true;
    if (yo === "restart") { apagada = true; setTimeout(() => { apagada = false; avanza(); }, 3000); return json(200, { success: true, message: "Station restarted." }), true; }
    if (yo === "backend/skip") { if (!envivo) avanza(); return json(200, { success: true, message: "Song skipped." }), true; }
    if (yo === "queue") return json(200, [enviada, ...cola].filter(Boolean).map(filaCola)), true;
    if ((m = /^queue\/(\d+)$/.exec(yo)) && q.method === "DELETE") { const i = cola.findIndex((x) => x.id === Number(m[1])); if (i >= 0) cola.splice(i, 1); llena(); return json(200, { success: true, message: "Record deleted successfully." }), true; }
    if ((m = /^playlist\/(\d+)\/queue$/.exec(yo))) return json(200, deLista(Number(m[1])).slice(3).map((c) => ({ spm_id: c.id + 5000, last_played: 0, id: c.id, song_id: "s" + c.id, artist: c.artist, title: c.title }))), true;
    if (yo === "history") {
      const a = Date.parse(u.searchParams.get("start")) / 1000 || seg() - 86400, z0 = Math.min(seg(), Date.parse(u.searchParams.get("end")) / 1000 || seg()), l = []; let t = Math.ceil(a / 300) * 300, k = 7;
      for (; t < z0 && l.length < 3000; t += 300) { k = (k * 31 + t) % 9973; const c = CANCIONES[k % 200], j = k % 5 === 0, o = 3 + (k % 9), h = new Date(t * 1000).getUTCHours(); l.push({ sh_id: t, played_at: t, duration: j ? 12 : Math.round(c.length), playlist: j ? "Separadores profesionales Avivando" : c.playlists[0] ? (listas.find((x) => x.id === c.playlists[0].id) || {}).name || "" : "", streamer: "", is_request: false, song: cantar(j ? CANCIONES[10] : c), listeners_start: o + (h % 6), listeners_end: o + (h % 6) + (k % 5) - 2, delta_total: (k % 5) - 2, is_visible: !j }); }
      return json(200, l.reverse()), true;
    }
    if (yo === "files/batch" && q.method === "PUT") {
      const d = JSON.parse(await cuerpo(q)), f = (d.files || []).map((p) => CANCIONES.find((c) => c.path === p)).filter(Boolean), eco = (x) => json(200, { success: true, errors: [], files: d.files || [], directories: [], record: null, ...x });
      if (d.do === "queue") { f.forEach((c) => cola.unshift({ id: ++num, m: c, de: "" })); return eco(), true; }   // cada una entra delante de la anterior: suenan al revés
      if (d.do === "immediate") { if (!envivo && f[0]) setTimeout(() => { va = { m: f[0], de: "", en: seg() }; }, 900); return eco(), true; }
      if (d.do === "playlist") { f.forEach((c) => { c.playlists = (d.playlists || []).map((i) => ({ id: Number(i) })).concat(c.playlists.filter((p) => p.folder)); }); vigilar(); return eco(), true; }
      return json(500, { code: 500, message: "Invalid batch action" }), true;
    }
    return false;
  }

  async function atiende(u, q, r, di, panel) {
    const json = (s, o) => di(s, "application/json", JSON.stringify(o)), P = u.pathname;
    if (P === "/profile") { if (!panel) { r.writeHead(302, { location: "/login" }); r.end(); return true; } di(200, "text/html", `<html><body><div id="v" data-x></div><script>var g={"apiCsrf":"${LLAVE}","locale":"es"}</script></body></html>`); return true; }
    if (P === "/login") { di(200, "text/html", "<html><body><h1>Entrar</h1></body></html>"); return true; }
    if (!P.startsWith(A)) return false; const ruta = P.slice(A.length); if (!/^(files|file|playlists?|streamers?|queue|backend|restart|status|history)(\/|$)/.test(ruta)) return false;
    if (!panel) return json(403, { code: 403, message: "You must be logged in to access this page." }), true;
    if (q.method !== "GET" && q.headers["x-api-csrf"] !== LLAVE) return json(403, { code: 403, type: "PermissionDeniedException", message: "You do not have permission to access this portion of the site." }), true;
    try {
      if (q.method !== "GET" && tropieza >= 0 && tropieza-- < 1) { tropieza = 0; return json(500, { code: 500, message: "Error de prueba" }), true; }
      if (q.method !== "GET") cambios.push(q.method + " " + ruta); let m;
      if (await administra(ruta, q, json, u)) return true;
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
    atiende, enVivo: (si) => { envivo = si; }, suena: () => { if (!va) return null; alDia(); const s = (x) => x && { cued_at: seg(), played_at: va.en + Math.round(va.m.length), duration: x.m.length, playlist: x.de || "", is_request: false, song: cantar(x.m) }; return { now_playing: { sh_id: va.en, played_at: va.en, duration: Math.round(va.m.length), playlist: va.de || "", streamer: "", is_request: false, song: cantar(va.m), elapsed: seg() - va.en, remaining: Math.round(va.m.length) - seg() + va.en }, playing_next: s(enviada) }; },
    control(p) { if (p.has("parrilla")) parrilla(); if (p.has("apagada")) apagada = p.get("apagada") === "1"; if (p.has("tropieza")) tropieza = Number(p.get("tropieza")); if (p.has("fallan")) fallan = Number(p.get("fallan")); if (p.has("lentas")) lentas = Number(p.get("lentas")); if (p.has("sinpartes")) sinpartes = 1; if (p.has("sinid")) sinid = Number(p.get("sinid")); if (p.has("guardando")) transmisiones.unshift({ id: ++num, desde: new Date(Date.now() - 600000), hasta: new Date(Date.now() - 30000), archivo: null }); },
    estado: () => ({ todas: listas.map((l) => ({ ...fila(l), canciones: deLista(l.id).slice(0, 400).map((c) => c.id) })), suena: va && va.m.title, enviada: enviada && enviada.m.title, cola: cola.map((x) => x.m.title), listas: listas.filter((l) => l.description).map(fila), nuevas: CANCIONES.filter((c) => /^10_/.test(c.path)).map((c) => ({ id: c.id, path: c.path, title: c.title, artist: c.artist, length: c.length, size: c.size, playlists: c.playlists.map((p) => p.id) })), peligros, cambios, grabada: grabada.id })
  };
}
