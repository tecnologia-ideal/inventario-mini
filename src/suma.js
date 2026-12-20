// Suma las cantidades de una lista de conteos [{codigo, cantidad}].
function sumaCantidades(conteos) {
  let total = 0;
  for (let i = 0; i < conteos.length; i++) {
    total += conteos[i].cantidad;
  }
  return total;
}
module.exports = { sumaCantidades };
