# Avivando el Fuego · Tema de la radio (AzuraCast) · v41

Radio: https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego
Cabina para transmitir: https://radio.ministerioavivandoelfuego.com/public/avivando_el_fuego/dj

## Dónde está cada cosa

- **fuente/** — lo que se edita: `tema.js` (la radio), `cabina.js` (la cabina para salir en vivo; con ella
  van `mesa.js`, la música y los separadores; `audifonos.js`, oírse; `efectos.js`, los efectos de voz; `catalogo.js` y `sonidos.js`, los sonidos; `ausencia.js`, que la radio no se
  calle si se sale de la página; `grabadora.js` y `programas.js`, grabar y «Mis programas»; `invitados.js`, `juntos.js`, `relevo.js` y `relevo.worklet.js`, el programa entre varios;
  `emisora.js`, «La radio»; `oir.js`, lo que se escucha desde la Cabina; `programa.js`, cuánto dura, la entrada, la despedida y guardarlo armado; `bitacora.js`, lo que va a los reportes; y `marcos.js`, el guion, los mensajes y los reportes), `escribenos.js` (el chat del oyente), `escucha.js` (avisa quién oye),
  `letras.js` (las letras gruesas, dibujadas; se generan con `dev/contornos.py`) y los estilos
  `tema.css`, `v21.css`, `v22.css`, `escribenos.css`, `cabina.css`, `grabar.css`, `juntos.css`, `emisora.css`, `oir.css` y `programa.css`.
- **sonidos/** — los 60 sonidos y fondos, y `LICENCIAS.md`, de dónde sale cada uno. Se sirven desde la web del ministerio.
- **armar.mjs** — junta `fuente/` en los dos archivos que se pegan en AzuraCast. Usa el esbuild de
  `../mi-web-proyecto-deps` (o el de la variable `ESBUILD`): `node armar.mjs`
- **avivando_custom.css / avivando_custom.js** — lo armado. No se editan a mano.
- **dev/banco.mjs** — banco de pruebas: las páginas públicas de verdad con el tema de esta carpeta y una
  emisora de mentira que recibe la transmisión de la cabina. `node dev/banco.mjs` y abrir
  http://localhost:8139/public/avivando_el_fuego/dj (usuario `luis`, clave `prueba`: solo sirven ahí).
- **dev/en-la-web.html** — la radio dentro de un marco, como en ministerioavivandoelfuego.com/radio.

## Cómo publicar

1. Subir `VERSION` en `armar.mjs`: así las radios que se quedaron abiertas se ponen al día solas.
2. `node armar.mjs` y probar con el banco.
3. En el panel, **Administración → Marca personalizada** (`/admin/branding`), guardar antes una copia de lo que hay.
4. Pegar completo `avivando_custom.css` en el CSS de las páginas públicas y `avivando_custom.js` en el
   JavaScript de las páginas públicas. **Guardar cambios.** No hace falta reiniciar: nadie deja de oír.
5. Abrir la radio y la cabina, y comprobar que lo publicado es igual a lo de aquí.

Para volver atrás: pegar los dos archivos de la versión anterior (están en el historial de Git).

## Cosas que conviene saber

- **La cabina** habla con la emisora igual que la mesa de AzuraCast (un WebSocket `webcast` en
  `/webdj/avivando_el_fuego/`). La mesa original sigue en `…/dj?original=1`.
- **La clave de locutor** no se guarda en la página: la recuerda el navegador si se le dice que sí.
- **Las letras** van dibujadas dentro del código. Antes dependían de una letra de Google: si no llegaba a
  tiempo, el teléfono ponía la suya (fina) y se quedaba así.
- **La radio mira sola si hay versión nueva** al volver a ella, y se recarga si no está sonando.
- **Identidad**: violetas `#13062a #2d1147 #4a2070`, fuego `#cc1100 #ff4500 #ff8800`, dorados `#ffaa00 #ffd76a`.
  Siempre oscura.

## La cabina completa (v26)

`/public/avivando_el_fuego/dj`. En el teléfono, cinco botones abajo (Micrófono, Música, Sonidos, Guion, Mensajes); «Tu programa» se abre desde Micrófono, y Separadores y Tu voz desde Sonidos. En la computadora, todo a la vista: el centro cambia entre Música y Guion, y la derecha entre Sonidos y Mensajes.

- **Micrófono** (`cabina.js`): en la computadora se pide siempre por su identificación (v25); «el del equipo» es un apodo y Edge puede entregar otro.
- **Música y separadores** (`mesa.js`): las canciones salen de `/api/station/avivando_el_fuego/files` y suenan desde `…/file/<id>/play`. Solo las da a quien tiene la sesión del panel abierta en ese navegador; si no, se le pide entrar (en otra pestaña) y al volver aparecen. No se guarda ninguna clave.
- La fila, los separadores elegidos y los volúmenes se recuerdan en `af:cabina` de ese navegador.
- Los oyentes ven el nombre de la canción cuando el micrófono está apagado; al volver a hablar, el del programa.
- «Oír antes» va directo a los audífonos: nunca pasa por la mezcla que recibe la emisora.
- Pruebas: `node dev/banco.mjs` da una emisora de mentira con canciones (`/_control?panel=0` cierra la sesión del panel).

## Oírse en los audífonos (v27)

`audifonos.js`. Por la radio uno se oye entre 20 segundos y un minuto tarde; «Oírme en mis audífonos» da la voz con la música al momento (unos 50 a 80 ms en la computadora), por el mismo limitador que la emisora. Todo lo que suena en el equipo pasa por `casa`; nada de eso sale al aire.

- **Que no haga eco.** Fuera del aire suenan tres toques suaves: si el micrófono oye al menos dos, finos y a su ritmo, están saliendo por una bocina y no se enciende. Al aire no suena nada: se pregunta. «Sí, son audífonos» se recuerda con el nivel medido, por si son abiertos.
- **Guardián**: si se desconecta un aparato, silencio al instante; si aparece un sonido parejo que no respira, se calla medio segundo y decide si era la bocina (se queda apagado) o alguien cantando (sigue).
- Mientras uno se oye, el quita-eco va apagado: tomaría la propia voz por eco y la cortaría.
- **Por dónde escucho** (solo computadora, en «¿No te oyes?»): parlantes, pantalla o los audífonos enchufados en el propio micrófono. Se recuerda en `af:cabina`.
- Desde la consola, `__afCabina.audifonos()` dice qué está oyendo y qué midió.

## La señal y los navegadores (v23)

- La misma señal sale en tres formas: MP3 (`/listen/…/radio.mp3`), HLS (`/hls/…/aac_hifi.m3u8`, 192 kbps) y AAC ligera (`/listen/…/ligero.aac`).
- **Edge 159 (diciembre de 2026) recibe el MP3 en directo y nunca lo empieza**: se queda en «Conectando…». Pasa con cualquier radio MP3, no solo con esta. La radio usa ahí la señal HLS.
- Si a otro navegador le llega a pasar, la radio lo nota sola (datos que llegan y el navegador no entiende), cambia de forma y lo recuerda en `af:senal` hasta que ese navegador se actualice.
- No quitar la señal HLS ni la ligera en el panel: son las que suenan cuando el MP3 falla.

## Silenciar, lo que sigue y los efectos (v28)

El orden del sonido: micrófono → voz pareja → efecto (`efectos.js`) → **se parte en dos**: por `llave` a los oyentes, y sin pasar por ella a los audífonos.

- **Silenciar** (`cerrarVoz` en `cabina.js`) solo cierra `llave`. No toca la transmisión, la música, los separadores ni los audífonos: quien transmite se sigue oyendo. El botón está siempre a la vista al aire (también dentro de la lista de canciones) y en el teclado es la M.
- **Hablar al terminar la canción**: con el micrófono cerrado y una canción sonando. Al acabar, el micrófono se abre solo y la próxima no arranca. Gana a «Repetir» y a «Seguir sola».
- **Entrar con el micrófono cerrado**: si se cierra antes de salir, se entra así, para empezar con música. Si la salida se cancela o falla la clave, queda como estaba.
- **Lo que suena y lo que sigue**: en el teléfono hay un reproductor pequeño encima del botón, en todas las partes. En la fila, «Que siga» pone esa canción después de la que suena.
- Si el micrófono está cerrado y no hay música, la Cabina avisa que la radio está en silencio.
- **Efectos de voz** (`VOCES`): un toque lo deja puesto; apretado, dura lo que se aprieta. Suave, Normal y Fuerte se recuerdan; entre programas solo se recuerda «Locutor». La E da eco mientras se aprieta. «Voz profunda» es un AudioWorklet cargado desde un Blob: si algún día la página manda una política de contenido (CSP), tiene que permitir `blob:`.
- **Sonidos**: ver «El tablero de sonidos (v33)».
- Los niveles están igualados midiendo, no a oído: `efectos-medir.mjs guardar` (en `herramientas-radio`) da la tabla y deja un WAV de cada uno en `oir/`.

## Sin sorpresas (v29)

- **«Hablar al terminar» avisa antes.** Diez segundos antes sale un aviso con «Abrir ya» y «Dejar cerrado», también dentro de la lista de canciones; los últimos tres segundos suenan bajito solo en los audífonos. Si la música para de golpe, primero se cuentan cinco segundos (`acaboMusica` en `cabina.js`).
- **Si no está mirando la página ni oyéndose en los audífonos, el micrófono no se abre**: sigue la próxima canción.
- **Al volver a la página** (`volvio`) se dice qué pasó: si lo siguieron oyendo, cuánto se cortó el micrófono o cuánto se paró la Cabina. Se mide con el reloj del sonido y con lo que entró por el micrófono. Si no volvió solo, se abre otra vez.
- **Teléfono bloqueado u otra aplicación**: en Android se corta la voz, pero la radio no; en el iPhone, con Safari, sigue también la voz (ver «La voz sigue al salir»). Desde Android 9, una aplicación que queda por detrás [no puede usar el micrófono](https://developer.android.com/about/versions/pie/android-9.0-changes-all), y Chrome trae apagada la opción de mantenerlo (`kAndroidEnableBackgroundMediaCapturing` en [media_switches.cc](https://chromium.googlesource.com/chromium/src/+/refs/heads/main/media/base/media_switches.cc), mirado el 31-dic-2026). En iPhone hay [reportes](https://bugs.webkit.org/show_bug.cgi?id=226620) de que se corta, sobre todo si se abrió desde un ícono de la pantalla de inicio. Por eso la Cabina lo avisa en el teléfono mientras habla (v30) y, al volver, mide y dice qué pasó.
- **«Probar antes»** (al aire): voces y sonidos van solo a los audífonos. La voz tiene dos caminos, `A` (oyentes) y `P` (prueba). Sin efecto, la voz sale idéntica, muestra por muestra (`prueba-antes.mjs`).

## El tablero de sonidos (v33)

- `catalogo.js` es la lista: grupo, nombre y lo especial de cada uno (`vuelta` para los que dan vueltas, `remate`, `frena`). El archivo se llama igual que el identificador.
- Los archivos están en `sonidos/` y se sirven en `https://ministerioavivandoelfuego.com/radio-sonidos/v1/` con permiso para la radio y caché de un año. **Si se cambia uno, va con otro nombre o en `v2`**; nunca se pisa.
- Se bajan al tocarlos y quedan guardados en el aparato (Cache API `af-sonidos`). Los propios de quien transmite («Míos») viven solo en su aparato (IndexedDB `af-cabina`).
- Por qué antes casi no se oían: la música sale a -11,5 LUFS y los sonidos de antes, hechos en el momento, quedaban por debajo, y más en la bocina de un teléfono. Ahora todos llegan a -10 LUFS en su momento más fuerte, medidos también como los oye un teléfono, y la música baja a menos de un tercio mientras suenan (`agachar` en `mesa.js`).
- Para volver a fabricarlos: `repos/estudio-sonidos/local` (`gente.py`, `instrumentos.py`, `hechos.py`, `fondos.py` y, al final, `maestro.py`).

## Salir de la página no corta la radio (v33)

- Android cierra el micrófono al bloquearse o cambiar de aplicación, y desde la página no se puede evitar. Lo que sí se evita es el silencio (`ausencia.js`): en cuanto deja de llegar voz y no suena nada, entra la fila de canciones y, si está vacía, un fondo suave.
- Para que el equipo no duerma la página hay un tono que no se oye, dando vueltas, y los botones de la pantalla bloqueada («Estás al aire»). Los relojes corren en un Worker, que no se frena.
- Con solo el fondo durante tres minutos, o sin nada que poner, la Cabina suelta la conexión y sigue la programación de la emisora. Al volver entra otra vez sola, con el micrófono cerrado.
- Medido en la emisora de prueba: menos de un segundo de silencio al salir. En teléfonos de verdad falta confirmarlo con Luis.

## La voz sigue al salir, y la Cabina como aplicación (v37)

- **En la computadora** el micrófono sigue abierto en otra pestaña, minimizada o detrás de otro programa. Medido en Edge con la página escondida de verdad (siete minutos en otra pestaña y siete minimizada): cero cortes, y el sonido fuerte de la otra página no llegó a la emisora. Lo que se corrigió en la v37 es lo de alrededor: el tono de sostén ahora cuenta como sonido para el navegador (por debajo de −72 dBFS lo trata como silencio y le frena los relojes a la página escondida), y estar callado un rato con un micrófono que da cero absoluto ya no se toma por haberlo perdido (`hayVoz` en `cabina.js`).
- **En el iPhone** hace falta decir para qué se usa el sonido (`sesion()`: `navigator.audioSession`). Sin eso, Safari para todo el Web Audio de la página en cuanto pasa al fondo, aunque el micrófono siga abierto ([AudioContext.cpp](https://github.com/WebKit/WebKit/blob/main/Source/WebCore/Modules/webaudio/AudioContext.cpp), `shouldOverrideBackgroundPlaybackRestriction`). Solo vale en Safari: abierta desde un ícono como aplicación, el iPhone [cierra el micrófono al salir](https://bugs.webkit.org/show_bug.cgi?id=236509). Y si otra aplicación pone sonido, el iPhone se lo da a ella hasta que termine; una página no lo puede cambiar.
- **En Android** todo sigue como en la v33. Para hablar mientras se lee otra cosa, la pantalla dividida.
- **Con invitados** la voz de cada uno cuenta como la suya mientras él no está: no entra nada encima, y el fondo que había entrado solo se va en cuanto alguno habla (v38). Se prueba con `juntos fuera tel|pc` y, grabando, con `juntos fueragraba tel|pc`.
- **El sonido de otra página** (`otra.js`) solo sale al aire si se pide, desde «Música», eligiendo una pestaña. Nunca se ofrece el equipo entero. Baja con la voz igual que la música y se quita solo al terminar.
- **El eco** se pide con «all» en la computadora: quita del micrófono todo lo que suena en ella, aunque sea de otro programa (Edge 141 en adelante; donde no existe vale como «sí»). Solo cuando ya se pedía quitar el eco.
- **Como aplicación** (`aplicacion.js`): AzuraCast le pone a la página de la radio la ficha que pide el navegador para instalarla, y a la Cabina no; por eso no se dejaba. Ahora se le pone la suya, con identidad propia (`…/dj`), y el botón está en «Más opciones». Los íconos los sirve la web del ministerio (`/icons/cabina/`); si no responde, sirve el de la radio.
- Pruebas: `aplicacion.mjs`, `instalable.mjs` y `fuera-de-verdad.mjs`. En un iPhone de verdad falta confirmarlo con Luis.

## Lo que se escucha desde la Cabina no se corta (v39)

- Una grabación, una canción antes de ponerla o la radio suenan en **un `<audio>` normal, fuera de la mezcla** (`oir.js`), una cosa a la vez. Antes salían por el AudioContext, y fuera del aire nada sostenía la página: al apagar la pantalla el teléfono lo paraba. Ahora siguen, se manejan desde la pantalla bloqueada y un programa largo vuelve a donde iba.
- Lo que sí tiene que pasar por la mezcla (la fila de canciones, el fondo, lo recién grabado) lo sostiene `ausencia.deAqui()` mientras suena, aunque no se esté al aire.
- **«Escuchar la radio»** usa el mismo motor que la página (el de `tema.js`, que en Edge toca por HLS). En vivo se oye entre 20 segundos y un minuto detrás. Nunca entra al programa: si él abre su micrófono sin audífonos, se avisa.
- Medido en el iPhone simulado (Safari, iOS 26) con la pantalla bloqueada: en la v38 el sonido avanzó 4 segundos de 79; en la v39, 64 de 66 con un programa, 67 de 69 con la fila y 57 de 64 con la radio. En un iPhone de verdad falta confirmarlo con Luis. Pruebas: `oir` y, en GitHub, la rama `prueba/iphone-escucha`.

## Tu programa: cuánto dura, la entrada y la despedida (v40)

- Todo es opcional y está en la tarjeta «Tu programa» (`programa.js`). Lo que no se elige no aparece, y salir al aire queda como siempre.
- **Cuánto dura**: un tiempo o una hora. Junto al reloj se ve lo que queda, con aviso a los cinco minutos, al último y al pasarse. **Nunca corta nada.** A los invitados también se les dice (`queda`, en el mensaje `estado` del protocolo).
- **Entrada y despedida**: canciones de la radio que suenan en el plato marcadas con `e: 1` o `e: 2` (`mesa.js`): entran ya, suenan una vez, no se guardan en la fila y los oyentes siguen viendo el nombre del programa. Se bajan antes de que hagan falta. Con la entrada, el micrófono espera cerrado y se abre solo al acabar; con la despedida se cierran todas las voces y el programa termina solo. Abrir el micrófono o poner otra canción cancela el cierre. Si el archivo ya no existe, lo dice y sigue como si no hubiera.
- **Con invitados** (v41): mientras suena la entrada hablan en privado, también quien llega a mitad, y al acabar salen todos juntos (`aSolas` y `finEntrada`, en `cabina.js`). Si el locutor entró con su micrófono cerrado, al acabar vuelven ellos y el suyo sigue cerrado. Si la música no arranca en siete segundos, lo dice y sigue.
- Al grabar funcionan igual; se puede grabar sin la entrada.
- **Avisar a todos**: nunca se manda solo. Dice a cuántas personas les llega y espera el sí. Lo manda la web (`correo('aviso')` de `marcos.js`), solo con una cuenta de la Administración, y el mismo aviso no sale dos veces en diez minutos.
- **Guardarlo armado**: nombre, quién habla, tiempo, entrada, despedida y fila, en este equipo (`O.armados`, hasta 12).
- **Compartir** un programa de «Mis programas»: manda el archivo con la ventana de compartir del equipo; si no lo admite (muy grande), lo descarga.
- Pruebas: `programa.mjs <dura|entrada|cerrado|despide|sigue|pronto|arma|graba|avisa|comparte|rota|borra>` y `juntos.mjs <plazo|entrada|entratarde|entrasola|entramudo|entragraba>`.

## Guion, mensajes y «Escríbenos» (v33)

- **Guion** y **Mensajes** son páginas de la web (`/cabina/guion` y `/cabina/mensajes`) en marcos que se crean una vez y después solo se esconden. Se hablan por `postMessage` (`marcos.js`): la Cabina cuenta si está al aire, qué suena y cuándo habla; la web, cuántos mensajes hay sin leer.
- **«Escríbenos»** (`escribenos.js`) está debajo de «Escuchar». Habla con `https://ministerioavivandoelfuego.com/api/radio/escribenos` sin cookies. La clave de la conversación la inventa el aparato del oyente, se guarda en `localStorage['af:escribenos']` y va en la cabecera `X-Conversacion`. Cada oyente ve solo lo suyo.
- `radio…/public/avivando_el_fuego#escribenos` abre la ventana al llegar.
- Pruebas en `repos/herramientas-radio`: `sonidos`, `ausente`, `marcos`, `marcos-real` y `escribenos`.

## Un programa entre varios (v36)

- Las voces van **directas** de un aparato a otro (WebRTC): siempre llama la Cabina, que mezcla y le manda a cada invitado el programa **sin su propia voz**. Con dos personas el retraso es de una décima de segundo, como una llamada. No sirve para cantar juntos.
- Si las redes no se dejan (un teléfono con datos, por ejemplo), al segundo y medio el sonido pasa **por la web** (`relevo.js` y `relevo.worklet.js`), un poco más tarde y sin imagen. Gasta de los 5 GB al mes de la web: por eso tiene un tope.
- El trato con la web, mensaje por mensaje, está en `docs/cabina-de-la-radio.md` del repositorio de la web («El programa entre varios»). **Primero se publica la web y después el tema.**
- En la mezcla, cada invitado pasa por quitagraves, compresor y volumen propio; entra al programa por su puerta (su micrófono) y a la mezcla de los demás. «Hablar entre ustedes» cierra las puertas de todos y deja la conversación en `intimo`, que no llega ni al programa ni a la grabación.
- Chrome solo entrega el sonido que llega de otro aparato si además está puesto en un `<audio>` callado: no quitarlo.
- `pintar()` nunca llama a `invitados.cambio()`: se llamarían el uno al otro sin fin.

## «La radio» (v36)

- `emisora.js` usa la interfaz de AzuraCast con la sesión del panel: `queue`, `files/batch` (`queue` e `immediate`), `backend/skip` y `playlist`. Las filas de la cola no traen número: sale de `links.self`.
- Nunca reinicia nada, y nunca pone la descripción «Programado desde la Cabina»: esa es de los programas.
- Antes de apagar una lista, cambiarle el horario o borrarla, calcula si algún rato del día se queda sin música y lo pregunta.
- Con alguien en vivo, saltar o poner una canción no se oye hasta que termine: lo dice.
- **El almacén** (v39): «Añadir música» está en «La radio» y donde se eligen las canciones del programa; lo que pone «De este equipo» se puede guardar en la radio. Va a la carpeta de las demás canciones de esa lista o, si no tiene, a `11_Musica_subida`. Al aire se pregunta antes, porque subir le quita internet a la voz.
- **Eliminar** (`DELETE file/{id}`) borra la canción del disco de la radio y no hay papelera. Son dos preguntas: la primera dice en qué listas suena, qué lista se queda vacía y deja guardar una copia; la segunda no enciende el botón hasta marcar que se entiende. No deja quedarse sin ninguna canción que suene. Lo que graba la Cabina (`10_Programas`) no sale aquí: se borra en «Mis programas».
- Pruebas: `emisora`, `almacen` y `vistas` (cada tamaño de pantalla).

## Reportes y quién oye (v36)

- `bitacora.js` anota lo que pasa en el programa (canciones, sonidos, pausas, invitados, oyentes, mensajes) y lo manda a la web al empezar, cada minuto y al terminar; si no hay señal, lo guarda en el equipo y lo manda después.
- `escucha.js` avisa a la web, sin nombre ni dirección, que ese aparato está oyendo. Si la web contesta que no existe, deja de avisar hasta la próxima visita.
- Pruebas en `repos/herramientas-radio`: `emisora`, `juntos`, `banda`, `reportes`, `reportes-antes` y `escucha`.
