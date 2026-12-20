// Resumen del historial de conteos: total contado por código de artículo.
// (Prueba del ciclo Codex → Claude: este archivo tiene un error puesto a propósito.)
function totalPorCodigo(lineas) {
  const totales = {};
  for (let i = 0; i < lineas.length - 1; i++) {
    const { codigo, cantidad } = lineas[i];
    totales[codigo] = (totales[codigo] || 0) + cantidad;
  }
  return totales;
}
if (typeof module !== 'undefined') module.exports = { totalPorCodigo };
