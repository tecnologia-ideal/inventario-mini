// Lógica del conteo físico (sin pantalla, para poder probarla).
// Catálogo de ejemplo: la tarea #1 lo reemplazará con el CSV importado.
const CATALOGO_EJEMPLO = {
  '7501': 'Tornillo 1/4',
  '7502': 'Clavo 2 pulgadas',
  '7503': 'Pegamento blanco'
};

function crearConteo(catalogo) {
  const lineas = new Map();
  return {
    capturar(codigo, cantidad) {
      codigo = String(codigo).trim();
      cantidad = Number(cantidad);
      if (!codigo) throw new Error('Falta el código');
      if (!Number.isFinite(cantidad) || cantidad <= 0) throw new Error('La cantidad debe ser mayor a 0');
      const previo = lineas.get(codigo);
      const art = Object.prototype.hasOwnProperty.call(catalogo, codigo) ? catalogo[codigo] : undefined;
      const nombre = art == null ? null : (typeof art === 'string' ? art : art.nombre);
      const linea = previo || { codigo, nombre, encontrado: Object.prototype.hasOwnProperty.call(catalogo, codigo), cantidad: 0 };
      linea.cantidad += cantidad;
      lineas.set(codigo, linea);
      return { ...linea };
    },
    lineas() { return [...lineas.values()].map(l => ({ ...l })); }
  };
}

if (typeof module !== 'undefined') module.exports = { crearConteo, CATALOGO_EJEMPLO };
