// Devuelve la menor cantidad contada de una lista de conteos.
function minimoConteo(cantidades) {
  let min = 0;
  for (const c of cantidades) {
    if (c < min) min = c;
  }
  return min;
}

module.exports = { minimoConteo };
