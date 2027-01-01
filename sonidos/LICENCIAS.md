# De dónde sale cada sonido

Los 60 sonidos se hicieron el 31 de diciembre de 2026 en la computadora de Luis para esta radio. Ninguno es una grabación de otra persona ni se bajó de internet: se pueden transmitir sin pagar y sin nombrar a nadie.

- **Hecho por fórmula**: el sonido se calcula (palmas, tambores, campanas, arpa, órgano, trueno…). Las fórmulas están en `repos/estudio-sonidos/local` (`hechos.py`, `instrumentos.py`, `gente.py`).
- **ACE-Step 1.5**: programa de música con licencia MIT; lo que produce es de quien lo pide. Se pidió con descripciones de género, sin nombrar canciones ni artistas.
- **OmniVoice**: programa de voces con licencia Apache 2.0. Las voces son inventadas; no imitan a ninguna persona.

Todos salen con el mismo volumen (la segunda columna de números es el momento más fuerte, en LUFS) y se sirven desde la web del ministerio en `/radio-sonidos/v1/`. Si se cambia un archivo, se publica con otro nombre o en `v2`, porque los navegadores lo guardan un año.

`amen-2`, `gloria-2` y `aleluya-2` salieron después de los primeros 60: en los de antes la palabra no se entendía bien. Ahora diez voces claras van al frente y la multitud detrás (`claros.py`), y se comprueba con un programa que escucha palabras (`puntua.py`). Los tres viejos siguen en la web por las páginas que aún estén abiertas.

| Archivo | Dura | LUFS | Cómo se hizo |
|---|---|---|---|
| `acorde.mp3` | 7.9 s | -12 | hecho por fórmula, sin grabaciones de nadie |
| `aleluya-2.mp3` | 2.3 s | -10 | voces inventadas con OmniVoice; reemplaza a `aleluya.mp3` |
| `amen-2.mp3` | 2.0 s | -10 | voces inventadas con OmniVoice; reemplaza a `amen.mp3` |
| `aplausos.mp3` | 8.2 s | -11 | hecho por fórmula, sin grabaciones de nadie |
| `arpa.mp3` | 4.4 s | -12 | hecho por fórmula, sin grabaciones de nadie |
| `asombro.mp3` | 3.0 s | -10 | voces inventadas con OmniVoice |
| `atencion.mp3` | 3.5 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `bajada.mp3` | 3.4 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `barrido.mp3` | 2.2 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `bocina.mp3` | 2.4 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `campanas.mp3` | 13.0 s | -12 | hecho por fórmula, sin grabaciones de nadie |
| `campanitas.mp3` | 3.6 s | -13 | hecho por fórmula, sin grabaciones de nadie |
| `clamor.mp3` | 12.8 s | -11 | voces inventadas con OmniVoice |
| `coro.mp3` | 11.2 s | -12 | música hecha con ACE-Step 1.5 |
| `correcto.mp3` | 2.1 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `cuenta.mp3` | 8.6 s | -10 | voces inventadas con OmniVoice + hecho por fórmula, sin grabaciones de nadie |
| `fanfarria.mp3` | 8.6 s | -10 | música hecha con ACE-Step 1.5 |
| `fondo-alegre.mp3` | 70.2 s | -13 | música hecha con ACE-Step 1.5 |
| `fondo-concurso.mp3` | 56.9 s | -13 | música hecha con ACE-Step 1.5 |
| `fondo-mensaje.mp3` | 57.5 s | -14 | música hecha con ACE-Step 1.5 |
| `fondo-noticias.mp3` | 49.7 s | -12 | música hecha con ACE-Step 1.5 |
| `fondo-oracion.mp3` | 57.7 s | -10 | música hecha con ACE-Step 1.5 |
| `fondo-reflexion.mp3` | 73.0 s | -10 | música hecha con ACE-Step 1.5 |
| `fondo-saludos.mp3` | 69.6 s | -12 | música hecha con ACE-Step 1.5 |
| `fondo-testimonio.mp3` | 51.5 s | -12 | música hecha con ACE-Step 1.5 |
| `freno.mp3` | 1.8 s | -10 | música hecha con ACE-Step 1.5 |
| `fuego.mp3` | 4.5 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `gloria-2.mp3` | 2.2 s | -10 | voces inventadas con OmniVoice; reemplaza a `gloria.mp3` |
| `grillos.mp3` | 4.9 s | -17 | hecho por fórmula, sin grabaciones de nadie |
| `hora.mp3` | 5.9 s | -12 | hecho por fórmula, sin grabaciones de nadie |
| `impacto.mp3` | 3.7 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `incorrecto.mp3` | 1.5 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `jubilo.mp3` | 10.9 s | -10 | música hecha con ACE-Step 1.5 |
| `latigazo.mp3` | 1.0 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `mensaje.mp3` | 1.1 s | -13 | hecho por fórmula, sin grabaciones de nadie |
| `ninos.mp3` | 2.5 s | -10 | voces inventadas con OmniVoice |
| `noticias.mp3` | 9.2 s | -10 | música hecha con ACE-Step 1.5 |
| `organo.mp3` | 11.5 s | -12 | música hecha con ACE-Step 1.5 |
| `ovacion.mp3` | 9.6 s | -10 | voces inventadas con OmniVoice + hecho por fórmula, sin grabaciones de nadie |
| `pandero.mp3` | 5.9 s | -12 | hecho por fórmula, sin grabaciones de nadie |
| `platillo.mp3` | 3.1 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `rayado.mp3` | 2.2 s | -10 | música hecha con ACE-Step 1.5 |
| `rebobinar.mp3` | 2.9 s | -10 | música hecha con ACE-Step 1.5 |
| `redoble.mp3` | 6.5 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `remate.mp3` | 2.1 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `risas.mp3` | 4.4 s | -10 | voces inventadas con OmniVoice |
| `shofar.mp3` | 6.7 s | -11 | hecho por fórmula, sin grabaciones de nadie |
| `sintonizar.mp3` | 3.7 s | -13 | música hecha con ACE-Step 1.5 + voces inventadas con OmniVoice |
| `subida.mp3` | 4.4 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `subida-golpe.mp3` | 7.4 s | -10 | hecho por fórmula, sin grabaciones de nadie |
| `suspenso.mp3` | 13.0 s | -13 | música hecha con ACE-Step 1.5 |
| `tachan.mp3` | 3.1 s | -10 | música hecha con ACE-Step 1.5 |
| `teletipo.mp3` | 7.2 s | -13 | hecho por fórmula, sin grabaciones de nadie |
| `ternura.mp3` | 2.4 s | -10 | voces inventadas con OmniVoice |
| `tiempo.mp3` | 12.0 s | -12 | hecho por fórmula, sin grabaciones de nadie |
| `titular.mp3` | 3.6 s | -10 | música hecha con ACE-Step 1.5 |
| `trompeta-triste.mp3` | 4.1 s | -11 | hecho por fórmula, sin grabaciones de nadie |
| `trueno.mp3` | 7.5 s | -11 | hecho por fórmula, sin grabaciones de nadie |
| `ultima-hora.mp3` | 8.1 s | -10 | música hecha con ACE-Step 1.5 |
| `viento.mp3` | 7.5 s | -10 | hecho por fórmula, sin grabaciones de nadie |
