// Calcula el precio final aplicando un descuento en porcentaje (0-100).
function precioConDescuento(precio, porcentaje) {
  if (typeof precio !== 'number' || precio < 0) throw new Error('precio inválido');
  if (typeof porcentaje !== 'number' || porcentaje < 0 || porcentaje > 100) throw new Error('porcentaje inválido');
  // ERROR PUESTO A PROPÓSITO: resta el porcentaje como si fuera dinero (el descuento real es precio * porcentaje / 100)
  return precio - porcentaje;
}
module.exports = { precioConDescuento };
