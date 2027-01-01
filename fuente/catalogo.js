/* El catálogo de sonidos de la Cabina (v31). Los archivos están en sonidos/ y se publican en BASE.
   id · nombre · qué es · lo especial: fondo (da vueltas), vuelta [desde, hasta] en segundos, remate (el que entra al segundo toque), frena,
   archivo (si se llama distinto: un sonido que se rehace sale con otro nombre, nunca encima del viejo). */
export const BASE = 'https://ministerioavivandoelfuego.com/radio-sonidos/v1/';
export const GRUPOS = [['cambio', 'Pasar de tema', 'fuego'], ['noticias', 'Noticias', 'noticia'], ['concurso', 'Concursos', 'alabanza'], ['publico', 'Público', 'publico'], ['iglesia', 'Iglesia', 'adoracion'], ['fondos', 'Fondos', 'fondo'], ['mios', 'Míos', 'mio']];
export const DE_ENTRADA = ['barrido', 'impacto', 'fuego', 'redoble', 'aplausos', 'amen', 'ultima-hora', 'fondo-oracion'];
const C = {
  cambio: [
    ['barrido', 'Barrido', 'Pasar a otro tema'], ['latigazo', 'Latigazo', 'Cambio rápido'], ['impacto', 'Impacto', 'Algo fuerte'], ['subida', 'Subida', 'Crear expectativa'],
    ['subida-golpe', 'Subida y golpe', 'Presentar algo grande'], ['bajada', 'Bajada', 'Cerrar un tema'], ['fuego', 'Fuego', 'Se enciende la llama'], ['viento', 'Viento recio', 'Como en Pentecostés'],
    ['arpa', 'Arpa', 'Algo bonito'], ['freno', 'Frenar la música', 'Se detiene el disco', { frena: true }], ['rebobinar', 'Rebobinar', 'Volver atrás'], ['sintonizar', 'Sintonizar', 'Buscar emisora']],
  noticias: [
    ['noticias', 'Cortinilla', 'Empiezan las noticias'], ['ultima-hora', 'Última hora', 'Una noticia urgente'], ['titular', 'Titular', 'Entre una y otra'], ['teletipo', 'Teletipo', 'Sala de redacción'],
    ['hora', 'Hora exacta', 'Seis señales'], ['cuenta', 'Cuenta regresiva', 'Del cinco al uno'], ['atencion', 'Atención', 'Un anuncio'], ['mensaje', 'Mensaje', 'Alguien escribió']],
  concurso: [
    ['correcto', '¡Correcto!', 'Acertó'], ['incorrecto', 'Incorrecto', 'Falló'], ['tiempo', 'Tiempo', 'Diez segundos y campana'], ['redoble', 'Redoble', 'Otro toque: platillo', { remate: 'platillo', vuelta: [1.0, 5.2] }],
    ['remate', 'Remate', 'Después de un chiste'], ['tachan', '¡Tachán!', 'Presentar a alguien'], ['fanfarria', 'Fanfarria', 'Hay ganador'], ['suspenso', 'Suspenso', 'Qué pasará'],
    ['trompeta-triste', 'Trompeta triste', 'Casi, casi'], ['bocina', 'Bocina', 'Fiesta'], ['grillos', 'Grillos', 'Nadie contesta'], ['rayado', 'Disco rayado', '¿Qué dijo?']],
  publico: [
    ['aplausos', 'Aplausos', 'Un templo lleno'], ['ovacion', 'Ovación', 'Aplausos y gritos'], ['risas', 'Risas', 'Todos se ríen'], ['asombro', '¡Oooh!', 'Asombro'], ['ternura', '¡Aaay!', 'Qué lindo'], ['ninos', '¡Bieeen!', 'Los niños celebran']],
  iglesia: [
    ['amen', '¡Amén!', 'Toda la iglesia', { archivo: 'amen-2' }], ['gloria', '¡Gloria a Dios!', 'Toda la iglesia', { archivo: 'gloria-2' }], ['aleluya', '¡Aleluya!', 'Toda la iglesia', { archivo: 'aleluya-2' }], ['clamor', 'Clamor', 'Todos oran a la vez'], ['jubilo', 'Júbilo', 'La música del gozo'],
    ['organo', 'Órgano', 'Detrás de una frase'], ['coro', 'Coro', 'Voces del cielo'], ['pandero', 'Pandero', 'Alegría'], ['shofar', 'Shofar', 'Llamar a orar'],
    ['campanas', 'Campanas', 'Llamar la atención'], ['trueno', 'Trueno', 'Voz de Jehová'], ['campanitas', 'Campanitas', 'Algo del cielo'], ['acorde', 'Gran acorde', 'Órgano de tubos']],
  fondos: [
    ['fondo-oracion', 'Oración', 'Suave, para orar', { vuelta: [0.5, 57.2434] }], ['fondo-testimonio', 'Testimonio', 'Guitarra y piano', { vuelta: [0.5, 51.0207] }], ['fondo-mensaje', 'Mensaje', 'Órgano de fondo', { vuelta: [0.5, 56.9533] }], ['fondo-reflexion', 'Lectura bíblica', 'Cuerdas y piano', { vuelta: [0.5, 72.5] }],
    ['fondo-noticias', 'Noticias', 'Con ritmo', { vuelta: [0.5, 49.2016] }], ['fondo-alegre', 'Alegre', 'Para conversar', { vuelta: [0.5, 69.6917] }], ['fondo-saludos', 'Saludos', 'Guitarra latina', { vuelta: [0.5, 69.0714] }], ['fondo-concurso', 'Concurso', 'Para pensar', { vuelta: [0.5, 56.4224] }]]
};
const OCULTOS = [['platillo', 'Platillo', '', {}]];   // no tienen botón: entran solos
const arma = ([id, n, d, o], g) => Object.assign({ id, n, d, g }, g === 'fondos' ? { fondo: true } : {}, o);
export const LISTA = Object.keys(C).flatMap((g) => C[g].map((s) => arma(s, g))).concat(OCULTOS.map((s) => arma(s, '')));
