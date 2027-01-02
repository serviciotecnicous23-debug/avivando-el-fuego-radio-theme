/* ============================================================================
   EL BOTÓN DE ATRÁS · cierra la última ventana abierta (v35)
   Una sola entrada en el historial para todas: si una ventana se cierra y otra se abre en el mismo momento, se aprovecha la
   misma y el navegador no se cruza. Lo que se abre da una función que lo cierra; si esa función devuelve «false», se queda.
   ========================================================================== */
export function montarAtras() {
  const pila = []; let puesta = false, propias = 0;
  const poner = () => { if (puesta) return; try { history.pushState({ af: 1 }, ''); puesta = true; } catch (e) {} };
  return {
    abrir(fn) { pila.push(fn); poner(); },
    cerrar(fn) {
      const i = pila.lastIndexOf(fn); if (i < 0) return; pila.splice(i, 1);
      setTimeout(() => { if (pila.length || !puesta) return; puesta = false; let es = false; try { es = history.state && history.state.af; } catch (e) {} if (!es) return; propias++; setTimeout(() => { propias = 0; }, 700); history.back(); }, 0);
    },
    /** El navegador volvió atrás. Devuelve si ya se hizo cargo. */
    atras() { if (propias) { propias--; return true; } if (!pila.length) { puesta = false; return false; } puesta = false; const fn = pila.pop(); if (fn() === false) pila.push(fn); if (pila.length) poner(); return true; },
    hay: () => pila.length
  };
}
