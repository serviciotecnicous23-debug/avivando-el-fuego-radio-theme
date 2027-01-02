# Inventario de la radio · 2 de enero de 2027

## Hecho
- **Transmitir en vivo**: la Cabina, para teléfono y computadora (v21), completa desde la v26: micrófono, canciones de la radio y del equipo en una fila, separadores con un toque y lo que ven los oyentes.
- **Oírse en los audífonos** mientras se transmite, con la música y sin el retraso de la radio (v27).
- **Silenciar solo la voz** sin cortar la transmisión, la música ni los audífonos; ver y cambiar lo que sigue desde cualquier parte; efectos de voz y sonidos con un toque (v28). Aviso antes de que el micrófono se abra solo, probar los efectos antes de sacarlos al aire y reporte al volver a la página (v29).
- **60 sonidos y fondos nuevos** por grupos, con favoritos y los propios; la música baja sola mientras suenan (v33).
- **Salir de la página no corta la radio**: sigue la música o un fondo, y al volver todo continúa (v33). En la computadora y en el iPhone con Safari sigue también la voz (v37).
- **La Cabina como aplicación**, con su ícono y su propia ventana, y **el sonido de otra página** al aire solo si se pide (v37).
- **Guion y mensajes** dentro de la Cabina, y **«Escríbenos»** para los oyentes, con conversaciones privadas (v33).
- **Grabar sin salir al aire** (v35): el mismo micrófono, la música, los separadores y los sonidos, con pausa, «Quitar 5 segundos», recorte y volumen parejo (−14 LUFS, el de los separadores de la radio). Se va escribiendo en el equipo cada 3 segundos y solo se borra de ahí cuando la radio confirma que la tiene entera.
- **«Mis programas»** (v35): lo que salió en vivo, lo grabado y los jingles, en la carpeta «10_Programas» de la música de la radio (`En_vivo`, `Grabados`, `Jingles`). Se oyen, se nombran, se descargan y se programan: una vez, cada semana o cada día.
- **Un programa entre varios** (v36): con un enlace, hasta cuatro invitados hablan y se ven con quien transmite, cada uno desde donde esté, en vivo o grabando, y se oyen entre ellos como en una llamada. Desde la Cabina se deja entrar, se abre y se cierra el micrófono de cada uno, se le cambia el volumen y se conversa en privado sin cortar la música.
- **«La radio»** (v36): desde la Cabina se ve lo que suena y lo que viene, se salta una canción, se pone otra, se añade música al almacén de la radio o se elimina de él para siempre (con dos confirmaciones, desde la v39), y se arman y se cambian las listas y sus horarios. Avisa si un cambio dejaría la radio en silencio.
- **«Escuchar la radio»** (v39): desde la Cabina se oye lo que está saliendo. Eso, las grabaciones y las canciones siguen sonando con la pantalla apagada o en otra aplicación.
- **El programa, armado** (v40): cuánto dura y cuánto le queda, música de entrada y de despedida que suenan solas, avisar a los hermanos que está en vivo, guardar el programa completo para la próxima vez y mandar uno ya hecho por WhatsApp.
- **«Reportes»** (v36): de cada programa, cuánto duró, quién habló, quién se conectó, quién escribió, qué sonó y qué pasó con la señal, minuto a minuto. También lo que hizo la radio sola cada día.
- **Los programas en vivo se graban solos** en el servidor (desde el 31-dic-2026).
- **Página de la radio**: letras de fuego que no dependen de nadie, tarjeta, programación, historial y temporizador (v22). Siempre en español.
- **«En vivo ahora»** en la página de la radio, con el programa y quién habla.
- **Reconexión sola**, pantalla bloqueada, CarPlay y Android Auto (v19).
- **La radio dentro de la web**, igual que en su página (v20).
- **Entrar al panel**, con los colores de la casa.
- **Programación de 24 horas**: adoración, alabanza y prédicas, igual todos los días.
- **«En vivo» en la web del ministerio** (31-dic-2026): cuando alguien transmite de verdad, la web lo dice en la radio, el inicio, el menú y la pantalla grande (`/api/radio/en-vivo` de la web pregunta a la emisora como mucho cada 15 segundos).
- **Copia de seguridad diaria** de la configuración: guarda las últimas 7, en el mismo servidor y sin la música.

## Falta
| Qué | Cómo está | Qué pide |
|---|---|---|
| Mensaje si la radio se queda sin señal | El de fábrica | Grabar uno y reiniciar la emisora |
| Copia de seguridad fuera del servidor | No hay | Elegir dónde |
| Horarios de locutores | Sin usar | Cuando haya más de un locutor |
| Pedidos de canciones | Apagados | Que Luis los quiera |
| Podcasts | Ninguno | Subir prédicas |
| Avisos automáticos al salir en vivo | Ninguno | Elegir a dónde avisan |

## Cómo se programa un programa
Cada programa con horario tiene su propia lista, con la descripción «Programado desde la Cabina», el orden en secuencia y las opciones *interrumpir* y *una sola pista*: entra en el primer minuto de su hora y suena una vez. La lista nace apagada, se comprueba que su horario quedó y solo entonces se enciende, porque **una lista que interrumpe y no tiene horario corta la radio sin parar**; por lo mismo, al quitarle la última hora se borra. Si alguien está en vivo a esa hora, sale cuando termina. No hace falta reiniciar la emisora.

## No se puede desde Marca
- La página de error de AzuraCast (una dirección que no existe) sale en inglés: es del servidor.
