// Compara lo contado (físico) contra las existencias teóricas.
// Cada fila: codigo, nombre, teorico, fisico, diferencia (fisico - teorico), estado.
function calcularDiferencias(catalogo, lineasContadas) {
  const contado = new Map(lineasContadas.map(l => [l.codigo, l.cantidad]));
  const filas = [];
  for (const [codigo, art] of Object.entries(catalogo)) {
    const teorico = typeof art === 'object' ? art.existencia : 0;
    const nombre = typeof art === 'object' ? art.nombre : art;
    const fisico = contado.get(codigo) || 0;
    filas.push({ codigo, nombre, teorico, fisico, diferencia: fisico - teorico,
      estado: fisico === teorico ? 'igual' : fisico < teorico ? 'faltante' : 'sobrante' });
  }
  for (const l of lineasContadas) {
    if (!Object.prototype.hasOwnProperty.call(catalogo, l.codigo)) {
      filas.push({ codigo: l.codigo, nombre: 'No encontrado', teorico: 0, fisico: l.cantidad,
        diferencia: l.cantidad, estado: 'no encontrado' });
    }
  }
  return filas;
}

if (typeof module !== 'undefined') module.exports = { calcularDiferencias };
