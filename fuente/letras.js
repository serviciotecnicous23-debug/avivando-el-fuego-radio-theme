/* Las letras del nombre, dibujadas con su propio contorno (tipografía Anton, licencia libre OFL).
   Antes se pedía la letra a Google en cada visita: si no llegaba a tiempo, el teléfono dibujaba el
   nombre con su letra normal (fina) y ya no lo corregía. Así no hay nada que esperar ni que falle.
   Para rehacerlas: dev/contornos.py <Anton-Regular.ttf> <salida.json>. */
export const ANCHO = 1408, ALTO = 704;
export const PALABRAS = [
  { e: 0.166016, x: 96.88, y: 333.20, d: 'M30 0 200 -1760H797L964 0H631L606 -284H394L372 0ZM419 -565H579L502 -1460H486ZM1190 0 973 -1761H1308L1437 -563L1552 -1761H1887L1670 0ZM1973 0V-1760H2313V0ZM2615 0 2398 -1761H2733L2862 -563L2977 -1761H3312L3095 0ZM3324 0 3494 -1760H4091L4258 0H3925L3900 -284H3688L3666 0ZM3713 -565H3873L3796 -1460H3780ZM4366 0V-1760H4728L4890 -917V-1760H5230V0H4886L4710 -880V0ZM5386 0V-1760H5870Q6060 -1760 6156 -1654Q6252 -1549 6252 -1346V-522Q6252 -272 6164 -136Q6077 0 5858 0ZM5740 -311H5801Q5898 -311 5898 -405V-1313Q5898 -1401 5874 -1426Q5851 -1452 5779 -1452H5740ZM6816 16Q6605 16 6494 -112Q6382 -239 6382 -480V-1316Q6382 -1542 6492 -1659Q6603 -1776 6816 -1776Q7029 -1776 7140 -1659Q7250 -1542 7250 -1316V-480Q7250 -239 7138 -112Q7027 16 6816 16ZM6819 -308Q6899 -308 6899 -463V-1322Q6899 -1452 6821 -1452Q6733 -1452 6733 -1319V-461Q6733 -379 6753 -344Q6773 -308 6819 -308Z' },
  { e: 0.124023, x: 285.05, y: 595.72, d: 'M78 0V-1760H782V-1420H436V-1077H768V-746H436V-343H805V0ZM921 0V-1760H1273V-300H1635V0ZM2215 0V-1760H2919V-1417H2569V-1137H2901V-798H2569V0ZM3439 16Q3219 16 3115 -108Q3011 -231 3011 -471V-1760H3353V-485Q3353 -441 3358 -400Q3363 -360 3381 -334Q3399 -308 3439 -308Q3480 -308 3498 -334Q3516 -359 3520 -400Q3525 -441 3525 -485V-1760H3867V-471Q3867 -231 3763 -108Q3659 16 3439 16ZM4002 0V-1760H4706V-1420H4360V-1077H4692V-746H4360V-343H4729V0ZM5208 16Q4831 16 4831 -524V-1283Q4831 -1776 5263 -1776Q5441 -1776 5536 -1704Q5631 -1633 5667 -1496Q5703 -1359 5703 -1162H5359V-1318Q5359 -1375 5344 -1414Q5328 -1452 5279 -1452Q5218 -1452 5198 -1411Q5179 -1370 5179 -1321V-468Q5179 -397 5198 -352Q5216 -308 5270 -308Q5326 -308 5344 -352Q5363 -397 5363 -470V-721H5269V-1025H5699V0H5558L5498 -148Q5406 16 5208 16ZM6258 16Q6047 16 5936 -112Q5824 -239 5824 -480V-1316Q5824 -1542 5934 -1659Q6045 -1776 6258 -1776Q6471 -1776 6582 -1659Q6692 -1542 6692 -1316V-480Q6692 -239 6580 -112Q6469 16 6258 16ZM6261 -308Q6341 -308 6341 -463V-1322Q6341 -1452 6263 -1452Q6175 -1452 6175 -1319V-461Q6175 -379 6195 -344Q6215 -308 6261 -308Z' }
];

/** La máscara de las letras (blanco sobre transparente) que el fuego usa de molde. */
export function dibujarMascara() {
  const c = document.createElement('canvas'); c.width = ANCHO; c.height = ALTO;
  const x = c.getContext('2d'); x.fillStyle = '#fff';
  for (const p of PALABRAS) { x.save(); x.translate(p.x, p.y); x.scale(p.e, p.e); x.fill(new Path2D(p.d)); x.restore(); }
  return c;
}

/** Las mismas letras en SVG: se ven desde el primer instante y quedan si el teléfono no puede con el fuego. */
export function letrasSVG(id) {
  const caja = '0 24 ' + ANCHO + ' 590';
  return '<svg class="af-letras" viewBox="' + (id === 'chico' ? caja : '0 0 ' + ANCHO + ' ' + ALTO) + '" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="af-g-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc24a"/><stop offset=".45" stop-color="#ff7a12"/><stop offset="1" stop-color="#d42a05"/></linearGradient></defs>' +
    PALABRAS.map((p) => '<path fill="url(#af-g-' + id + ')" transform="translate(' + p.x + ' ' + p.y + ') scale(' + p.e + ')" d="' + p.d + '"/>').join('') + '</svg>';
}
