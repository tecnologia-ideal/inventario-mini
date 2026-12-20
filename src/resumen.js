// Resumen del historial de conteos: total contado por código de artículo.
function totalPorCodigo(lineas) {
  // Sin prototipo: códigos como "constructor" o "__proto__" son claves normales.
  const totales = Object.create(null);
  for (const { codigo, cantidad } of lineas) {
    totales[codigo] = (totales[codigo] || 0) + cantidad;
  }
  return totales;
}
if (typeof module !== 'undefined') module.exports = { totalPorCodigo };
