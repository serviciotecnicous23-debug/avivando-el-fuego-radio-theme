# Inventario de la radio · 31 de diciembre de 2026

## Hecho
- **Transmitir en vivo**: la Cabina, para teléfono y computadora (v21), completa desde la v26: micrófono, canciones de la radio y del equipo en una fila, separadores con un toque y lo que ven los oyentes.
- **Oírse en los audífonos** mientras se transmite, con la música y sin el retraso de la radio (v27).
- **Silenciar solo la voz** sin cortar la transmisión, la música ni los audífonos; ver y cambiar lo que sigue desde cualquier parte; efectos de voz y sonidos con un toque (v28). Aviso antes de que el micrófono se abra solo, probar los efectos antes de sacarlos al aire y reporte al volver a la página (v29).
- **60 sonidos y fondos nuevos** por grupos, con favoritos y los propios; la música baja sola mientras suenan (v33).
- **Salir de la página no corta la radio**: sigue la música o un fondo, y al volver todo continúa (v33).
- **Guion y mensajes** dentro de la Cabina, y **«Escríbenos»** para los oyentes, con conversaciones privadas (v33).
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
| Grabar los programas en vivo en el servidor | Apagado (la Cabina ya guarda una copia en el equipo de quien transmite) | Reiniciar la emisora: corta unos segundos |
| Mensaje si la radio se queda sin señal | El de fábrica | Grabar uno y reiniciar la emisora |
| Copia de seguridad fuera del servidor | No hay | Elegir dónde |
| Horarios de locutores | Sin usar | Cuando haya más de un locutor |
| Pedidos de canciones | Apagados | Que Luis los quiera |
| Podcasts | Ninguno | Subir prédicas |
| Avisos automáticos al salir en vivo | Ninguno | Elegir a dónde avisan |

## No se puede desde Marca
- La página de error de AzuraCast (una dirección que no existe) sale en inglés: es del servidor.
