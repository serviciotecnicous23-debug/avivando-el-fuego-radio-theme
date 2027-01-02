// Arma lo que se pega en AzuraCast (Marca) a partir de fuente/: un solo archivo de estilos y uno de código, sin comentarios.
//   node armar.mjs            usa el esbuild de ../mi-web-proyecto-deps (o el de la variable ESBUILD)
import { createRequire } from "node:module"; import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url"; import path from "node:path";
const aqui = path.dirname(fileURLToPath(import.meta.url)), req = createRequire(import.meta.url);
const es = req(process.env.ESBUILD || path.join(aqui, "../mi-web-proyecto-deps/node_modules/esbuild"));
const VERSION = "40";
const marca = (q) => `/* AVIVANDO EL FUEGO · Radio · v${VERSION} · ${q}. Se arma con armar.mjs desde fuente/ (repositorio avivando-el-fuego-radio-theme): no editar aquí. */\n`;
// Las piezas que corren en el hilo del sonido van como texto, ya apretadas: el navegador las carga aparte.
const sonido = { name: "sonido", setup: (b) => b.onLoad({ filter: /\.worklet\.js$/ }, (a) => ({ contents: es.transformSync(readFileSync(a.path, "utf8"), { minify: true, charset: "utf8", legalComments: "none" }).code, loader: "text" })) };
const js = (await es.build({ plugins: [sonido], entryPoints: [path.join(aqui, "fuente/tema.js")], bundle: true, write: false, format: "iife", minify: !process.env.CLARO, target: ["es2019", "safari14.1", "chrome87"], supported: { destructuring: true }, charset: "utf8", legalComments: "none", lineLimit: 220, define: { AF_VERSION: JSON.stringify(VERSION) } })).outputFiles[0].text.trim();
const junto = ["tema.css", "v21.css", "v22.css", "escribenos.css", "cabina.css", "grabar.css", "juntos.css", "emisora.css", "aplicacion.css", "oir.css", "programa.css"].map((f) => readFileSync(path.join(aqui, "fuente", f), "utf8")).join("\n");
const css = es.transformSync(junto, { loader: "css", minify: true, target: ["safari14.1", "chrome87"], charset: "utf8", legalComments: "none", lineLimit: 220 }).code.trim();
if (/<\/script/i.test(js) || /<\/style/i.test(css)) throw new Error("Hay una etiqueta de cierre dentro del código");
if (!new RegExp('__afVersion ?= ?"' + VERSION + '"').test(js)) throw new Error("La página no dice su versión");
for (const [n, t] of [["avivando_custom.js", marca("código") + js], ["avivando_custom.css", marca("estilos") + css]]) {
  writeFileSync(path.join(aqui, n), t); console.log(n, t.length, "letras", createHash("sha256").update(t).digest("hex"));
}
