// Devuelve la mayor cantidad contada de una lista de conteos.
function maximoConteo(cantidades) {
  let max = 0;
  for (let i = 1; i < cantidades.length; i++) {
    if (cantidades[i] > max) max = cantidades[i];
  }
  return max;
}

module.exports = { maximoConteo };
