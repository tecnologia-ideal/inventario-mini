// Suma las cantidades de una lista de conteos [{codigo, cantidad}].
function sumaCantidades(conteos) {
  let total = 0;
  // ERROR PUESTO A PROPÓSITO: el ciclo se salta el último elemento
  for (let i = 0; i < conteos.length - 1; i++) {
    total += conteos[i].cantidad;
  }
  return total;
}
module.exports = { sumaCantidades };
